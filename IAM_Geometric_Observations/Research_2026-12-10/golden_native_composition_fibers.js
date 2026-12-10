"use strict";
function nativeComposition(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,mul,neg,sg,eq,dot,norm2,conj,dp,same,assert}=g;
 const id=[I(2),Z,Z,Z],minusId=id.map(neg),pure=u=>eq(u[0],Z)&&eq(norm2(u),I(4)),central=w=>same(w,id)||same(w,minusId);
 const key=q=>q.map(v=>v.join(',')).join(';'),axis=j=>Array.from({length:4},(_,i)=>i===j+1?I(2):Z);
 function seed(w){
  assert(eq(norm2(w),I(4)),'unit domain');
  let x=w.slice(1),j=x.findIndex(t=>eq(t,Z)),u;
  if(j>=0)u=axis(j);
  else if(!eq(w[0],Z)){
   assert(x.every(t=>eq(g.abs(t),O)),'native noncentral scalar pattern');
   u=[Z,...[O,neg(PHI),INV].map((t,i)=>sg(x[i])<0?neg(t):t)];
  }else{
   let a=[x[1],x[2],x[0]],m=x.map((t,i)=>mul(t,a[i]));
   assert(m.some(t=>eq(g.abs(t),PHI)),'native pure pattern');
   u=[Z,...a.map((t,i)=>{let s=eq(g.abs(m[i]),PHI)?1:-1;return sg(m[i])===s?t:neg(t)})];
  }
  assert(pure(u)&&eq(dot(w,u),Z),'seed perpendicular');return u;
 }
 function order(w){let t=id;for(let n=1;n<=10;n++){t=dp(t,w);if(same(t,id))return n}throw Error('native order')}
 function family(w){
  assert(!central(w),'central case has full pure fiber');
  let z=seed(w),h=order(w)%2?w.map(neg):w,m=order(h);
  assert([4,6,10].includes(m),'centralizer order');
  return {seed:z,generator:h,period:m};
 }
 function factor(w,k=0){
  let f=family(w);assert(Number.isInteger(k),'integer phase');
  k=(k%f.period+f.period)%f.period;let h=id;
  for(let j=0;j<k;j++)h=dp(h,f.generator);
  let u=dp(f.seed,h),v=dp(u.map(neg),w);
  assert(pure(u)&&pure(v)&&same(dp(u,v),w),'factor closure');return [u,v];
 }
 function centralFactor(w,u){assert(central(w)&&pure(u),'central factor domain');return [u,dp(u.map(neg),w)]}
 function compose(u,v){assert(pure(u)&&pure(v),'pure composition domain');return dp(u,v)}
 return {...g,id,minusId,pure,central,key,seed,order,family,factor,centralFactor,compose};
}
function verify(ode,phase){
 const g=nativeComposition(ode,phase),{Z,eq,dot,dp,conj,same,vertices,assert,id,pure,central,key,family,factor,centralFactor,compose}=g;
 const V=vertices(),U=V.filter(pure),map=new Map(V.map(w=>[key(w),[]]));
 let pair=0,reverse=0,assoc=0,seedChecks=0,torsor=0,centChecks=0,centralizer=0,reversal=0,route=0,phaseCycles=0;let census={};
 for(let u of U)for(let v of U){let w=compose(u,v);assert(map.has(key(w)),'composition carrier');map.get(key(w)).push(key(u));pair++;assert(same(compose(v,u),conj(w)),'word reversal');reverse++}
 for(let u of U)for(let v of U)for(let z of U){assert(same(dp(dp(u,v),z),dp(u,dp(v,z))),'associativity');assoc++}
 for(let w of V){
  let actual=new Set(map.get(key(w))),produced=new Set();let n;
  if(central(w)){for(let u of U){let [a,b]=centralFactor(w,u);assert(same(dp(a,b),w),'central product');produced.add(key(a));centChecks++}n=30}
  else{
   let f=family(w),u0=f.seed;assert(eq(dot(w,u0),Z)&&pure(u0),'seed');seedChecks++;
   let C=V.filter(h=>same(dp(h,w),dp(w,h)));assert(C.length===f.period,'centralizer census');
   let h=id,S=new Set();for(let k=0;k<f.period;k++){S.add(key(h));let [u,v]=factor(w,k);produced.add(key(u));
    assert(same(dp(dp(u,w),conj(u)),conj(w)),'axis reversal');reversal++;
    assert(same(dp(u,v),w)&&pure(u)&&pure(v),'torsor factor');torsor++;
    let [u2,v2]=factor(w,k+1);assert(same(u2,dp(u,f.generator))&&same(v2,dp(v,f.generator)),'phase action');phaseCycles++;
    h=dp(h,f.generator);
   }
   assert(S.size===C.length&&C.every(x=>S.has(key(x)))&&same(h,id),'centralizer cyclic');centralizer++;n=f.period;
  }
  assert(produced.size===actual.size&&[...actual].every(x=>produced.has(x)),'full factor fiber');
  census[n]=(census[n]||0)+1;
  for(let q of V){let r=dp(q,w),[u,v]=central(w)?centralFactor(w,U[0]):factor(w,0),m=dp(q,u);
   assert(eq(dot(q,m),Z)&&eq(dot(m,r),Z)&&same(dp(m,v),r),'two step path');route++;
  }
 }
 return {pair,reverse,assoc,seedChecks,torsor,centChecks,centralizer,reversal,route,phaseCycles,census};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={nativeComposition,verify};
