function jumpAudit(){
const L=[[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]],V=[[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]],O=[[-1,-1,0,1,1],[1,0,-1,0,0],[0,1,-1,0,0],[1,1,0,0,1],[-1,0,0,0,-1]],I=[[0,1,-1,1,1],[0,0,0,1,1],[0,0,-1,1,1],[1,2,-2,3,4],[0,-1,1,-1,-2]];
const big=a=>a.map(r=>r.map(BigInt)),tr=a=>a[0].map((_,j)=>a.map(r=>r[j])),id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
function det(a){if(!a.length)return 1n;return a[0].reduce((s,v,j)=>s+BigInt(j%2?-1:1)*v*det(a.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function inv(a){const x=big(a),d=det(x);if(d!==1n&&d!==-1n)throw Error("not unit");return x.map((r,i)=>r.map((v,j)=>BigInt((i+j)%2?-1:1)*det(x.filter((_,k)=>k!==j).map(r=>r.filter((_,k)=>k!==i)))/d))}
const A=big(L),B=big(V),Ai=inv(L),Bi=inv(V),H=big(O.slice(0,3)),R=big(O.slice(1,3)),Oi=big(I);
let rng=20261212n;const mask=(1n<<64n)-1n;
function rnd(){rng=(rng+0x9e3779b97f4a7c15n)&mask;let z=rng;z=((z^(z>>30n))*0xbf58476d1ce4e5b9n)&mask;z=((z^(z>>27n))*0x94d049bb133111ebn)&mask;return z^(z>>31n)}
function word(){return (rnd()<<192n)|(rnd()<<128n)|(rnd()<<64n)|rnd()}
const times=[500000n,4500000000n,21600000000n,388800000000000n,10n**30n+500000n],res=[];
for(const m of [2n,3n,1n<<64n,(1n<<256n)-189n]){
const red=x=>((x%m)+m)%m,mm=(a,b)=>a.map(r=>b[0].map((_,j)=>red(r.reduce((s,x,k)=>s+x*b[k][j],0n)))),eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
let powers=0;function pow(a,n){let out=id(a.length);while(n){if(n&1n){out=mm(out,a);powers++}n>>=1n;if(n){a=mm(a,a);powers++}}return out}
function jump(X,n){return mm(mm(pow(n<0n?Ai:A,n<0n?-n:n),X),tr(pow(n<0n?Bi:B,n<0n?-n:n)))}
let checks=0,aliases=0;const per=[];for(const n of times){const prior=powers;let a=0;for(let k=0;k<4;k++){const X=Array.from({length:4},()=>Array.from({length:5},()=>red(word())));const Y=jump(X,n);if(!eq(jump(Y,-n),X))throw Error("inverse");checks+=20;
if(!eq(jump(jump(X,n/3n),n-n/3n),Y))throw Error("composition");checks+=20;
const next=jump(Y,1n);const E=mm(Y,tr(H)),F=mm(mm(Ai,next),tr(R));if(!eq(mm(E.map((r,i)=>r.concat(F[i])),tr(Oi)),Y))throw Error("observation");checks+=20;
if(eq(Y,jump(X,n%360n)))a++;
}aliases+=a;per.push({ticks:n.toString(),matrixMultiplications:powers-prior,phaseOnlyAliases:a})}
res.push({modulus:m.toString(),checks,phaseOnlyAliases:aliases,per})}
return {results:res}
}
console.log(JSON.stringify(jumpAudit(),null,2));
