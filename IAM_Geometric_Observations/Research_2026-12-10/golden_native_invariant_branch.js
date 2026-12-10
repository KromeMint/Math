"use strict";
function branchReduction(ode,inv,inter){
 const g=inter(ode,inv),{Z,O,I,add,sub,mul,neg,sg,le,eq,pow,grid,box,sq,meet,norm2,assert}=g;
 const term=(c,...ix)=>[c,ix], min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
 function reduce(x){
  const C=norm2(x),D=sub(mul(x[0],x[0]),mul(x[2],x[2]));
  assert(sg(D)!==0,'zero D separate chart');
  const positive=sg(D)>0,d=positive?D:neg(D),anchor=positive?0:2,coord=positive?2:0,s=sg(x[anchor]);
  assert(s!==0,'anchor sign');
  return {C,D,d,anchor,coord,s,initial:[x[coord],mul(x[anchor],x[1])],F:[[term(O,1)],[term(sub(C,mul(I(3),d)),0),term(I(-4),0,0,0)]]};
 }
 function reconstruct(r,U,p){
  let G=grid(p),u=U[0],v=U[1],q=sq(u),a2=q.map(x=>add(x,r.d));
  let lo=G.root(a2[0])[0],hi=G.root(a2[1])[1];assert(sg(lo)>0,'insufficient precision for nonzero anchor');
  let A=r.s>0?[lo,hi]:[neg(hi),neg(lo)],Y;
  let B=r.s>0?v:[neg(v[1]),neg(v[0])],iv=B.flatMap(x=>[lo,hi].map(d=>G.ratio(x,d)));
  Y=[iv.map(x=>x[0]).reduce(min),iv.map(x=>x[1]).reduce(max)];
  let out=[];out[r.anchor]=A;out[r.coord]=u;out[1]=Y;return out;
 }
 return {...g,reduce,reconstruct};
}
function verify(ode,inv,inter){
 const g=branchReduction(ode,inv,inter),{Z,O,I,INV,pow,box,sg,le,meet,assert}=g;
 const h=pow(INV,12),R=O,N=12,p=80;let comparisons=0,steps=0,turns=0,runs=[];
 for(let x of [[I(2),Z,O],[O,Z,I(2)],[I(-2),Z,O],[O,Z,I(-2)],[I(2),O,O],[O,O,I(2)]]){
  let r=g.reduce(x),u=r.initial,full=x,du=Z,df=Z,first=sg(x[1]);
  for(let k=0;k<12;k++){
   let a=g.step(r.F,u,du,h,R,N,p),b=g.step(g.F,full,df,h,R,N,p);
   u=a.center;du=a.radius;full=b.center;df=b.radius;steps+=2;
   let A=g.reconstruct(r,box(u,du),p),B=box(full,df);
   for(let j=0;j<3;j++){meet(A[j],B[j]);comparisons++}
   assert(r.s>0?sg(A[r.anchor][0])>0:sg(A[r.anchor][1])<0,'anchor branch changed');
   if(k===0&&first===0){assert(sg(A[1][1])<0||sg(A[1][0])>0,'turn sign unresolved');turns++}
  }
  runs.push({initial:x.map(a=>a.map(String)),anchor:r.anchor,sign:r.s});
 }
 return {comparisons,steps,turns,runs};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_invariant_transport.js").invariantTransport,require("./golden_native_invariant_intersections.js").nativeIntersection),null,2));
module.exports={branchReduction,verify};
