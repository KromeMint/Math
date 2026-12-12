function bench(){
const L=[[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]],V=[[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]],O=[[-1,-1,0,1,1],[1,0,-1,0,0],[0,1,-1,0,0],[1,1,0,0,1],[-1,0,0,0,-1]],I=[[0,1,-1,1,1],[0,0,0,1,1],[0,0,-1,1,1],[1,2,-2,3,4],[0,-1,1,-1,-2]];
function assert(x,m){if(!x)throw Error(m)}
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
function mm(a,b){return a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)))}
const big=a=>a.map(r=>r.map(BigInt)),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
assert(JSON.stringify(mm(big(O),big(I)).map(r=>r.map(Number)))===JSON.stringify(id(5).map(r=>r.map(Number))),"O inverse");
function inverse(a){const n=a.length,z=a.map((r,i)=>r.map(BigInt).concat(id(n)[i])); // L unimodular: use adjugate by determinant
function det(b){if(b.length===0)return 1n;return b[0].reduce((s,x,j)=>s+BigInt(j%2?-1:1)*x*det(b.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
const d=det(big(a));assert(d===1n||d===-1n,"unit det");return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt((i+j)%2?-1:1)*det(big(a).filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d))}
const K=inverse(L);assert(mm(big(L),K).every((r,i)=>r.every((x,j)=>x===BigInt(i===j))),"L inverse");
let seed=20261212n;const mask=(1n<<64n)-1n;function rand(){seed=(seed*6364136223846793005n+1442695040888963407n)&mask;return seed}function word(){return (rand()<<192n)|(rand()<<128n)|(rand()<<64n)|rand()}
const out=[];
for(const m of [2n,3n,1n<<64n,(1n<<256n)-189n]){
const start=Date.now(),red=x=>{const r=x%m;return r<0n?r+m:r},mod=a=>a.map(r=>r.map(red)),mul=(a,b)=>mod(mm(a,b)),pow=(a,n)=>{let x=id(a.length);for(let b=big(a);n;n=Math.floor(n/2),b=mul(b,b))if(n%2)x=mul(x,b);return x},eq=(a,b)=>a.every((r,i)=>r.every((x,j)=>x===b[i][j]));
const initial=Array.from({length:4},()=>Array.from({length:5},()=>red(word()))),flat=a=>a.flat(),mat=a=>Array.from({length:4},(_,i)=>a.slice(5*i,5*i+5));
const signed=(a,s)=>a.map(r=>r.map(x=>red(s*x))),advance=(a,n)=>mul(mul(pow(L,n),a),tr(pow(V,n)));
function step(x,s){let a=new Array(20),y=new Array(20);for(let i=0;i<4;i++){const p=5*i,[u,v,w,z,t]=x.slice(p,p+5);a[p]=2n*u+v+t;a[p+1]=-t;a[p+2]=u;a[p+3]=u-v-w-z-t;a[p+4]=v+w+2n*z+2n*t}for(let j=0;j<5;j++){const u=a[j],v=a[j+5],w=a[j+10],z=a[j+15];y[j]=red(s*(-w-z));y[j+5]=red(s*(-w-2n*z));y[j+10]=red(s*(u+v+z));y[j+15]=red(s*(u+2n*v+w+z))}return y}
let passive=flat(initial),live=flat(initial),oracle=initial,last=0,sign=1n,events=0,readChecks=0,persistChecks=0,liveChecks=0,wrong=0;const checkpoints=[];
for(let t=1;t<=500000;t++){
 const eps=t%15===0?-1n:1n;sign*=eps;
 passive=step(passive,eps);
 // Eight additive writes on every 4096th step: four before, four after. All writes are explicit, no stored history.
 const sample=t%4096===0||t===500000;
 let opening,A,B;if(sample){opening=mat(live);A=Array.from({length:4},()=>Array(5).fill(0n));B=Array.from({length:4},()=>Array(5).fill(0n));for(let side of [A,B])for(let k=0;k<4;k++){const i=Number(rand()%4n),j=Number(rand()%5n);side[i][j]=red(side[i][j]+word());events++}
 live=live.map((x,i)=>red(x+flat(A)[i]));}
 live=step(live,eps);
 if(sample){live=live.map((x,i)=>red(x+flat(B)[i]));const Y=mat(live),R=big(O.slice(1,3)),H=big(O.slice(0,3)),E=mul(opening,tr(H)),Cpre=mul(mul(A,tr(big(V))),tr(R)),Cpost=mul(B,tr(R)),F=signed(mul(K,mod(mul(Y,tr(R)).map((r,i)=>r.map((x,j)=>x-Cpost[i][j])))),eps);const corrected=mod(F.map((r,i)=>r.map((x,j)=>x-Cpre[i][j]))),Z=E.map((r,i)=>r.concat(corrected[i]));assert(eq(mul(Z,tr(big(I))),opening),"live opening "+t);readChecks+=20;
 const raw=E.map((r,i)=>r.concat(signed(mul(K,mul(Y,tr(R))),eps)[i]));if(!eq(mul(raw,tr(big(I))),opening))wrong++;
 // independent event oracle: jump from prior write boundary, then independently apply writes.
 const n=t-last-1,sg=BigInt((Math.floor((t-1)/15)-Math.floor(last/15))%2?-1:1);
 oracle=signed(advance(oracle,n),sg);oracle=mod(oracle.map((r,i)=>r.map((x,j)=>x+A[i][j])));oracle=signed(advance(oracle,1),eps);oracle=mod(oracle.map((r,i)=>r.map((x,j)=>x+B[i][j])));assert(eq(mat(live),oracle),"live jump "+t);liveChecks+=20;last=t;
 }
 if(t===1||t===15||t===30||t===1080||t%10000===0){const expected=signed(advance(initial,t),sign);assert(eq(mat(passive),expected),"persistence "+t);persistChecks+=20;checkpoints.push(t)}
}
out.push({modulus:m.toString(),ticks:500000,passiveAndLiveSteps:1000000,checkpoints:checkpoints.length,persistChecks,liveChecks,readChecks,events,uncorrectedFailures:wrong,seconds:(Date.now()-start)/1000});
}
return {seed:"20261212",results:out}
}
console.log(JSON.stringify(bench(),null,2));
