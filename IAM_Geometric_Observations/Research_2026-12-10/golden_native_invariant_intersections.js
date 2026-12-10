"use strict";
function nativeIntersection(ode,inv){
 const g=inv(ode),{Z,O,PHI,INV,I,add,sub,mul,neg,le,sg,eq,pow,dot,norm2,assert,grid}=g;
 const sum=a=>a.reduce(add,Z),min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
 const sq=([l,h])=>{let a=mul(l,l),b=mul(h,h);return [le(l,Z)&&le(Z,h)?Z:min(a,b),max(a,b)]};
 const meet=(a,b)=>{let r=[max(a[0],b[0]),min(a[1],b[1])];assert(le(r[0],r[1]),'empty intersection');return r};
 const shift=(a,c)=>a.map(v=>add(v,c)),rev=(a,c)=>[sub(c,a[1]),sub(c,a[0])],box=(x,r)=>x.map(v=>[sub(v,r),add(v,r)]);
 const half=(a,G)=>[G.ratio(a[0],I(2))[0],G.ratio(a[1],I(2))[1]];
 function magnitude(a,b,G){let lo=G.root(max(Z,b[0]))[0],hi=G.root(b[1])[1];let r=meet(a,[neg(hi),hi]);if(sg(r[0])>=0)r=meet(r,[lo,hi]);else if(sg(r[1])<=0)r=meet(r,[neg(hi),neg(lo)]);return r}
 function eulerContract(X,C,D,p,passes=3){
  let G=grid(p),q=X.map(sq);
  assert(le(g.abs(D),C),'inconsistent invariants');
  q[2]=meet(q[2],[max(Z,neg(D)),G.ratio(sub(C,D),I(2))[1]]);
  for(let k=0;k<passes;k++){
   q[2]=meet(q[2],shift(q[0],neg(D)));q[2]=meet(q[2],half(rev(q[1],sub(C,D)),G));
   q[0]=meet(q[0],shift(q[2],D));q[1]=meet(q[1],[sub(sub(C,D),mul(I(2),q[2][1])),sub(sub(C,D),mul(I(2),q[2][0]))]);
  }
  return X.map((a,i)=>magnitude(a,q[i],G));
 }
 const term=(c,...ix)=>[c,ix],F=[[term(O,1,2)],[term(I(-2),0,2)],[term(O,0,1)]];
 function reduceEuler(x){let C=norm2(x),D=sub(mul(x[0],x[0]),mul(x[2],x[2]));return {C,D,initial:[x[2],mul(x[0],x[1])],field:[[term(O,1)],[term(sub(C,mul(I(3),D)),0),term(I(-4),0,0,0)]]}}
 function recoverEuler(z,C,D,signs,p){
  let G=grid(p),Z2=sq(z),X2=shift(Z2,D),Y2=[sub(sub(C,D),mul(I(2),Z2[1])),sub(sub(C,D),mul(I(2),Z2[0]))];
  const root=(a,s)=>{assert(s===1||s===-1,'explicit branch');let u=[G.root(max(Z,a[0]))[0],G.root(a[1])[1]];return s===1?u:[neg(u[1]),neg(u[0])]};
  return [root(X2,signs[0]),root(Y2,signs[1]),z];
 }
 const ROWS=[[[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],[[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],[[0,2,1],[1,3,-1],[2,0,1],[3,1,1]],[[0,3,1],[1,2,1],[2,1,-1],[3,0,1]]];
 const hamilton=(a,b)=>ROWS.map(row=>sum(row.map(([i,j,s])=>s===1?mul(a[i],b[j]):neg(mul(a[i],b[j])))));
 function dp(a,b){return hamilton(a,b).map(v=>{assert(v[0]%2n===0n&&v[1]%2n===0n,'doubled product parity');return [v[0]/2n,v[1]/2n]})}
 const key=q=>q.map(v=>v.join(',')).join(';');
 function vertices(){let V=[],perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(v=>[x,...v]));
  for(let i=0;i<4;i++)for(let s of [-2,2])V.push(Array.from({length:4},(_,j)=>i===j?I(s):Z));
  for(let m=0;m<16;m++)V.push(Array.from({length:4},(_,j)=>I(m>>j&1?1:-1)));
  for(let p of perm([0,1,2,3])){let k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])k++;if(k%2)continue;for(let m=0;m<8;m++){let a=[Z,O,PHI,INV].map((v,i)=>i&&!(m>>(i-1)&1)?neg(v):v);V.push(p.map(i=>a[i]))}}
  assert(V.length===120&&new Set(V.map(key)).size===120,'vertex census');return V;
 }
 const a=[Z,Z,O,INV],b=[Z,O,O,O],g5=[neg(PHI),Z,O,INV],g6=[O,O,O,O],A=g.quaternionGenerator(a.slice(1),b.slice(1));
 const T=q=>dp(dp(g5,q),g6),K=q=>hamilton(hamilton(a,q),b),S=q=>g.geometricInvariants(A,q).speedSquared;
 function clockAudit(){
  const V=vertices(),map=new Map(V.map(q=>[key(q),q])),seen=new Set(),classes=new Map(),clocks=[];let edge=0,checks=0;
  let prod=mul(sub(I(3),PHI),I(3));
  for(let q of V){
   const r=T(q);assert(map.has(key(r)),'T closure');assert(eq(dot(q,K(q)),dot(r,K(r))),'cross invariant');
   assert(eq(S(q),S(r)),'speed invariant');assert(eq(norm2(q),I(4)),'norm');assert(K(K(q)).every((x,i)=>eq(x,mul(prod,q[i]))),'K squared');
   assert(eq(S(q),sub(mul(I(4),sub(I(6),PHI)),mul(I(2),dot(q,K(q))))),'speed formula');
   let s=S(q).join(',');classes.set(s,(classes.get(s)||0)+1);edge++;checks+=6;
  }
  for(let q of V){if(seen.has(key(q)))continue;let r=q,local=new Set(),s=S(q),cross=dot(q,K(q));
   for(let j=0;j<30;j++){let id=key(r);assert(!local.has(id)&&!seen.has(id),'orbit collision');local.add(id);seen.add(id);assert(eq(S(r),s),'orbit speed');if(j===15)assert(key(r)===key(q.map(neg)),'antipodal return');r=T(r)}
   assert(key(r)===key(q),'30 return');clocks.push({anchor:key(q),doubledSpeed:s.map(String),doubledCross:cross.map(String),size:local.size});
  }
  assert(clocks.length===4&&classes.size===4&&clocks.every(c=>c.size===30&&classes.get(c.doubledSpeed.join(','))===30)&&new Set(clocks.map(c=>c.doubledSpeed.join(','))).size===4,'class/orbit bijection');
  return {clocks,edge,checks};
 }
 return {...g,box,sq,meet,eulerContract,reduceEuler,recoverEuler,F,clockAudit};
}
function verify(ode,inv){
 const g=nativeIntersection(ode,inv),{Z,O,PHI,INV,I,add,sub,mul,neg,sg,le,eq,pow,norm2,box,meet,eulerContract,reduceEuler,recoverEuler,F,clockAudit,assert}=g;
 const S=10n**120n;let l=0n,r=3n*S;while(r-l>1n){let m=(l+r)/2n;if(m*m<=5n*S*S)l=m;else r=m}
 const num=x=>Number(2n*x[0]*S+x[1]*(S+l))/Number(2n*S);
 const inside=(iv,x)=>le(iv[0],x)&&le(x,iv[1]),subset=(a,b)=>le(b[0],a[0])&&le(a[1],b[1]),width=a=>num(sub(a[1],a[0]));
 let samples=0,strict=0,exact=0;
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){
  let x=[I(i),mul(I(j),INV),mul(I(k),PHI)],C=norm2(x),D=sub(mul(x[0],x[0]),mul(x[2],x[2])),B=box(x,pow(INV,5)),A=eulerContract(B,C,D,64);
  for(let u=0;u<3;u++){assert(inside(A[u],x[u])&&subset(A[u],B[u]),'known point preservation');exact++;if(!eq(sub(A[u][1],A[u][0]),sub(B[u][1],B[u][0])))strict++}samples++;
 }
 const h=pow(INV,10),R=O,N=12,p=80;
 let runs=[];
 for(let initial of [[O,O,Z],[O,Z,O],[PHI,O,INV]]){
  let red=reduceEuler(initial),full=initial,reduced=red.initial,df=Z,dr=Z,overlap=0,steps=8;
  for(let k=0;k<steps;k++){
   let A=g.step(F,full,df,h,R,N,p),B=g.step(red.field,reduced,dr,h,R,N,p);
   full=A.center;df=A.radius;reduced=B.center;dr=B.radius;
   let raw=box(full,df),tight=eulerContract(raw,red.C,red.D,p);
   for(let u=0;u<3;u++){assert(subset(tight[u],raw[u]),'trajectory contractor');exact++}
   let z=box(reduced,dr)[0];meet(z,tight[2]);overlap++;
   if([0,1].every(i=>sg(tight[i][0])>0||sg(tight[i][1])<0)){
    let signs=[0,1].map(i=>sg(tight[i][0])>0?1:-1),recon=recoverEuler(z,red.C,red.D,signs,p);
    for(let u=0;u<3;u++){meet(recon[u],tight[u]);overlap++}
   }
  }
  let raw=box(full,df),tight=eulerContract(raw,red.C,red.D,p),z=box(reduced,dr)[0];
  if(eq(red.D,Z)&&eq(red.C,I(2))){
   let t=8*num(h),v=[1/Math.cosh(Math.SQRT2*t),-Math.SQRT2*Math.tanh(Math.SQRT2*t),1/Math.cosh(Math.SQRT2*t)];
   for(let u=0;u<3;u++)assert(num(tight[u][0])-1e-14<=v[u]&&v[u]<=num(tight[u][1])+1e-14,'analytic Euler special case');
   assert(num(z[0])-1e-14<=v[2]&&v[2]<=num(z[1])+1e-14,'analytic reduced special case');
  }
  runs.push({initial:initial.map(num),C:num(red.C),D:num(red.D),fullRadius:num(df),reducedRadius:num(dr),fullZWidth:width(raw[2]),contractedZWidth:width(tight[2]),reducedZWidth:width(z),overlap});
 }
 let rejected=false;try{eulerContract(box([Z,Z,Z],O),O,I(2),64)}catch(e){rejected=e.message==='inconsistent invariants'}assert(rejected,'inconsistent constraints');
 return {samples,exact,strict,runs,rejected,clock:g.clockAudit()};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_invariant_transport.js").invariantTransport),null,2));
module.exports={nativeIntersection,verify};
