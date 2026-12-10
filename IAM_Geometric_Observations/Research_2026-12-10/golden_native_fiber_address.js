"use strict";
function nativeFiber(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,add,sub,mul,neg,sg,eq,dot,norm2,ham,conj,dp,phase:at,anchor,decode,vertices,same,assert,a,b,g5,g6}=g;
 const mod=(n,m)=>((n%m)+m)%m, ax=j=>Array.from({length:4},(_,k)=>k===j+1?I(2):Z);
 const rot=(u,h,n,m)=>{n=mod(n,m);for(let k=0;k<n;k++)u=dp(dp(h,u),conj(h));return u};
 const h5=(u,n)=>rot(u,g5,n,5),h3=(u,n)=>rot(u,g6,n,3);
 const flip=(u,e)=>e?u.map(neg):u;
 function fiber5(u){
  assert(eq(u[0],Z)&&eq(norm2(u),I(4)),'pure unit domain');
  let x=g.abs(dot(a,u)),c=eq(x,Z)?0:eq(x,I(2))?1:eq(x,mul(I(2),INV))?2:-1;
  assert(c>=0,'invalid axial family');
  let r=ax(c),{B,C,s}=g.compare(a,r,u),D=mul(B,B),E=sub(mul(I(2),mul(C,C)),D),t=sg(C)*s,f;
  if(eq(E,D)&&t===0)f=0;
  else if(eq(mul(I(2),E),neg(mul(PHI,D)))&&t!==0)f=t<0?1:4;
  else if(eq(mul(I(2),E),mul(INV,D))&&t!==0)f=t>0?2:3;
  else throw Error('invalid projective phase');
  let p=h5(r,f),e=same(p,u)?0:same(flip(p,1),u)?1:-1;
  assert(e>=0,'invalid fiber closure');return {c,f,e};
 }
 const restore5=({c,f,e})=>flip(h5(ax(c),f),e);
 function fiber3(u){
  assert(eq(u[0],Z)&&eq(norm2(u),I(4)),'pure unit domain');
  let j=u.slice(1).findIndex(v=>eq(g.abs(v),I(2))),c=0,t,e;
  if(j>=0){t=j;e=sg(u[j+1])<0?1:0;}
  else{
   j=u.slice(1).findIndex(v=>eq(g.abs(v),O));assert(j>=0,'missing unit magnitude');t=j;
   let r=h3(u,-t);e=sg(r[1])<0?1:0;r=flip(r,e);
   assert(eq(r[1],O)&&eq(g.abs(r[2]),PHI)&&eq(g.abs(r[3]),INV),'invalid threefold coordinates');
   c=1+2*Number(sg(r[2])<0)+Number(sg(r[3])<0);
  }
  let z={c,t,e};assert(same(restore3(z),u),'invalid fiber closure');return z;
 }
 function restore3({c,t,e}){
  let r=c===0?ax(0):[Z,O,c-1&2?neg(PHI):PHI,c-1&1?neg(INV):INV];
  return flip(h3(r,t),e);
 }
 function base(q){let d=decode(q);return {clock:d.clock,f:d.tick%5,t:d.tick%3,e:d.tick%2}}
 function restoreBase({clock,f,t,e}){return at(anchor(clock),BigInt(mod(6*f+10*t+15*e,30)))}
 function encode(q,r){
  let u=dp(conj(q),r);return {base:base(q),fiber:fiber5(u)};
 }
 function restore(x){let q=restoreBase(x.base),u=restore5(x.fiber);return [q,dp(q,u)]}
 function moveBase(x,df,dt,de){return {base:{clock:x.base.clock,f:mod(x.base.f+df,5),t:mod(x.base.t+dt,3),e:mod(x.base.e+de,2)},fiber:{...x.fiber}}}
 function moveFiber5(x,n){return {base:{...x.base},fiber:{...x.fiber,f:mod(x.fiber.f+n,5)}}}
 function moveFiber3(x,n){let y=fiber3(restore5(x.fiber));y.t=mod(y.t+n,3);return {base:{...x.base},fiber:fiber5(restore3(y))}}
 const fiberFlip=x=>({base:{...x.base},fiber:{...x.fiber,e:1-x.fiber.e}});
 return {...g,ax,h5,h3,flip,fiber5,restore5,fiber3,restore3,base,restoreBase,encode,restore,moveBase,moveFiber5,moveFiber3,fiberFlip};
}
function verify(ode,phase){
 const g=nativeFiber(ode,phase),{Z,I,eq,neg,dot,dp,conj,phase:at,vertices,same,assert,h5,h3,fiber5,restore5,fiber3,restore3,encode,restore,moveBase,moveFiber5,moveFiber3,fiberFlip}=g;
 const V=vertices(),U=V.filter(q=>eq(q[0],Z)),key=x=>JSON.stringify(x),vk=q=>q.map(x=>x.join(',')).join(';'),set=new Set(V.map(vk)),samePair=(a,b)=>same(a[0],b[0])&&same(a[1],b[1]);
 let charts=0,chartMoves=0,wordOrder=0,states=0,independent=0,action=0,coverage=0,sign=0;
 let A=new Set(),B=new Set(),S=new Set();
 for(let u of U){let a=fiber5(u),b=fiber3(u);A.add(key(a));B.add(key(b));
  assert(same(restore5(a),u)&&same(restore3(b),u),'fiber round trip');charts+=2;
  for(let n=0;n<5;n++){assert(same(restore5({...a,f:(a.f+n)%5}),h5(u,n)),'fivefold action');chartMoves++}
  for(let n=0;n<3;n++){assert(same(restore3({...b,t:(b.t+n)%3}),h3(u,n)),'threefold action');chartMoves++}
  assert(same(restore5({...a,e:1-a.e}),u.map(neg))&&same(restore3({...b,e:1-b.e}),u.map(neg)),'fiber antipode');sign+=2;
  assert(!same(h5(h3(u,1),1),h3(h5(u,1),1)),'noncommuting word');wordOrder++;
 }
 assert(A.size===30&&B.size===30,'both chart bijections');
 for(let q of V)for(let u of U){
  let r=dp(q,u),x=encode(q,r);S.add(key(x));
  assert(eq(dot(q,r),Z)&&set.has(vk(r))&&samePair(restore(x),[q,r]),'directed edge reconstruction');states++;
  let y=moveBase(x,1,1,1),q1=at(q,1),r1=dp(q1,u);
  assert(samePair(restore(y),[q1,r1]),'base transport');action++;
  for(let [fn,n,uf] of [[moveFiber5,1,h5],[moveFiber3,1,h3]]){
   let z=fn(x,n),u1=uf(u,n);
   assert(samePair(restore(z),[q,dp(q,u1)]),'fiber transport');action++;
   assert(key(fn(y,n))===key(moveBase(z,1,1,1)),'independent base fiber commute');independent++;
  }
  assert(samePair(restore(fiberFlip(x)),[q,r.map(neg)]),'partner antipode');sign++;
  assert(samePair(restore(moveBase(x,0,0,1)),[q.map(neg),r.map(neg)]),'common antipode');sign++;
 }
 for(let q of V)for(let r of V)if(eq(dot(q,r),Z)){let x=encode(q,r);assert(S.has(key(x))&&samePair(restore(x),[q,r]),'independent metric enumeration');coverage++}
 assert(S.size===3600&&coverage===3600,'edge census');
 return {charts,chartMoves,wordOrder,states,independent,action,coverage,sign,uniqueAddresses:S.size};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={nativeFiber,verify};
