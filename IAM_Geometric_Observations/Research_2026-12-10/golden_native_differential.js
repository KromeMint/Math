"use strict";
function nativeODE(){
 const Z=[0n,0n], O=[1n,0n], PHI=[0n,1n], INV=[-1n,1n];
 const I=n=>[BigInt(n),0n], add=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[0],-a[1]], sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]];
 const sg=a=>{let A=2n*a[0]+a[1],B=a[1],s=x=>x>0n?1:x<0n?-1:0;if(!B)return s(A);if(!A||s(A)===s(B))return s(B);return s(A*A-5n*B*B)*s(A)};
 const le=(a,b)=>sg(sub(a,b))<=0, abs=a=>sg(a)<0?neg(a):a, max=(a,b)=>le(a,b)?b:a, sum=a=>a.reduce(add,Z);
 const pow=(a,n)=>{let r=O;while(n){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
 const assert=(v,m)=>{if(!v)throw Error(m)};
 function pmul(a,b){let c=Array(a.length+b.length-1).fill(Z);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c}
 function accum(a,b,s){for(let j=0;j<b.length;j++)a[j]=add(a[j]||Z,mul(s,b[j]));return a}
 function floorRatio(a,d,w){
  assert(sg(d)>0,'denominator');let point=k=>mul(I(k),w), ok=k=>le(mul(point(k),d),a),l=-1n,r=1n;
  while(!ok(l))l*=2n;while(ok(r))r*=2n;
  while(r-l>1n){let m=l+(r-l)/2n;if(ok(m))l=m;else r=m}
  let p=point(l);return [p,sg(sub(a,mul(p,d)))===0?p:point(l+1n)];
 }
 // F is an array of rows; each term [golden coefficient, variable-index list].
 function step(F,x,delta,h,R,N,p){
  assert(F.length===x.length&&N>=1&&sg(h)>0&&sg(R)>0&&sg(delta)>=0,'domain');
  let d=x.length,Q=x.map(v=>add(abs(v),R)), B=Z,L=Z,m=1;
  for(let row of F){let b=Z,l=Z;for(let [c,idx] of row){m=Math.max(m,idx.length);let v=abs(c);for(let j of idx)v=mul(v,Q[j]);b=add(b,v);
    for(let j=0;j<idx.length;j++){let v=abs(c);for(let k=0;k<idx.length;k++)if(k!==j)v=mul(v,Q[idx[k]]);l=add(l,v)}
   }B=max(B,b);L=max(L,l)}
  let eta=sub(O,mul(h,L));
  assert(sg(eta)>0&&le(add(delta,mul(h,B)),R),'Picard tube rejected');
  let bin=[[1n]],fac=[1n];for(let k=1;k<=N;k++){bin[k]=Array.from({length:k+1},(_,j)=>(bin[k-1][j-1]||0n)+(bin[k-1][j]||0n));fac[k]=fac[k-1]*BigInt(k)}
  let J=x.map(v=>[v]);
  for(let k=0;k<N;k++){
   let next=F.map(row=>mul(h,sum(row.map(([c,idx])=>{
    let v=Array(k+1).fill(Z);v[0]=O;
    for(let j of idx){let u=Array(k+1).fill(Z);for(let a=0;a<=k;a++)for(let b=0;b<=a;b++)u[a]=add(u[a],mul(I(bin[a][b]),mul(v[b],J[j][a-b])));v=u}
    return mul(c,v[k]);
   }))));
   for(let j=0;j<d;j++)J[j].push(next[j]);
  }
  let D=I(fac[N]),H=J.map(row=>row.map((v,k)=>mul(v,I(fac[N]/fac[k]))));
  assert(H.every(row=>le(sum(row.slice(1).map(abs)),mul(D,R))),'polynomial outside tube');
  let Dm=pow(D,m),Dm1=pow(D,m-1),rho=Z,zeroChecks=0;
  for(let i=0;i<d;i++){
   let res=H[i].slice(1).map((v,j)=>mul(mul(v,I(j+1)),Dm1));
   for(let [c,idx] of F[i]){let P=[O];for(let j of idx)P=pmul(P,H[j]);accum(res,P,neg(mul(mul(h,c),pow(D,m-idx.length))))}
   for(let j=0;j<N;j++){assert(sg(res[j]||Z)===0,'jet cancellation failed');zeroChecks++}
   rho=max(rho,sum(res.slice(N).map(abs)));
  }
  // Integrated residual <= rho/((N+1)D^m). Include previous uncertainty.
  let den=mul(I(N+1),Dm),errNum=add(mul(delta,den),rho),errDen=mul(den,eta),w=pow(INV,p);
  let error=floorRatio(errNum,errDen,w)[1],out=[],round=Z;
  for(let row of H){let a=sum(row),q=floorRatio(a,D,w);out.push(q[0]);round=max(round,sub(q[1],q[0]))}
  return {center:out,radius:add(error,round),zeroChecks,eta,B,L,J};
 }
 function evolve(F,x,h,R,N,p,steps){let delta=Z,zeroChecks=0;for(let i=0;i<steps;i++){let s=step(F,x,delta,h,R,N,p);x=s.center;delta=s.radius;zeroChecks+=s.zeroChecks}return {center:x,radius:delta,zeroChecks}}
 return {Z,O,PHI,INV,I,add,sub,mul,sg,le,abs,pow,step,evolve,assert};
}
function verify(){
 const g=nativeODE(),{Z,O,PHI,INV,I,add,sub,mul,le,pow,evolve,assert}=g;
 const h=pow(INV,6),R=O,phi=(1+Math.sqrt(5))/2,t=phi**(-6),S=10n**110n;
 let a=0n,b=3n*S;while(b-a>1n){let m=(a+b)/2n;if(m*m<=5n*S*S)a=m;else b=m}
 const num=x=>Number(2n*x[0]*S+x[1]*(S+a))/Number(2n*S);
 const term=(c,...ix)=>[I(c),ix],x0=INV;
 const cases=[
 ['constant',[[term(0)]],[PHI],(t)=>[phi],(T)=>[PHI]],
 ['affine clock',[[term(1)]],[Z],(t)=>[t],(T)=>[T]],
 ['polynomial chain',[[term(1)],[term(2,0)],[term(3,1)]],[Z,Z,Z],(t)=>[t,t*t,t**3],T=>[T,pow(T,2),pow(T,3)]],
 ['exponential',[[term(1,0)]],[O],t=>[Math.exp(t)]],
 ['decay',[[term(-2,0)]],[O],t=>[Math.exp(-2*t)]],
 ['oscillator',[[term(1,1)],[term(-1,0)]],[O,Z],t=>[Math.cos(t),-Math.sin(t)]],
 ['logistic',[[term(1,0),term(-1,0,0)]],[x0],t=>[1/(1+(phi-1)*Math.exp(-t))]],
 ['Riccati',[[term(1,0,0)]],[pow(INV,2)],t=>[(phi**-2)/(1-t*phi**-2)]],
 ['nonautonomous cubic',[[term(1)],[term(1,0,0),term(1,0)]],[Z,Z],t=>[t,t**3/3+t*t/2]],
 ['quaternion two-axis',[[term(-1,1),term(-1,2)],[term(1,0),term(-1,3)],[term(1,0),term(-1,3)],[term(1,1),term(1,2)]],[O,Z,Z,Z],t=>[Math.cos(t)**2,Math.sin(t)*Math.cos(t),Math.sin(t)*Math.cos(t),Math.sin(t)**2]]
 ];
 let out=[],checks=0,exactChecks=0,zeroChecks=0;
 for(let [name,F,x,ref,ex] of cases){let rec={name};for(let N of [6,12,18]){let steps=8,r=evolve(F,x,h,R,N,64,steps),T=mul(I(steps),h),v=ref(steps*t),er=num(r.radius);
  for(let j=0;j<x.length;j++){let c=num(r.center[j]);assert(Math.abs(c-v[j])<=er+3e-14,name+' numerical reference');checks++;
   if(ex){let z=ex(T)[j];assert(le(sub(r.center[j],r.radius),z)&&le(z,add(r.center[j],r.radius)),name+' exact reference');exactChecks++}}
  zeroChecks+=r.zeroChecks;rec['radiusN'+N]=er;
 }out.push(rec)}
 // Reject a step whose a priori tube cannot be certified.
 let rejected=false;try{g.step([[term(1,0,0)]],[O],Z,O,R,12,64)}catch(e){rejected=e.message==='Picard tube rejected'}assert(rejected,'unsafe step accepted');
 return {checks,exactChecks,zeroChecks,rejected,stepsPerRun:8,results:out};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(verify(),null,2));
if(typeof module!=="undefined")module.exports={nativeODE,verify};
