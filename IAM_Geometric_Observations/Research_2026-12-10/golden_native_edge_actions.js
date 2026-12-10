"use strict";
function edgeActions(ode,phase,fiber){
 const g=fiber(ode,phase),{Z,I,eq,neg,dp,conj,dot,phase:at,vertices,same,assert,encode,restore,moveBase,moveFiber3,fiberFlip}=g;
 const samePair=(a,b)=>same(a[0],b[0])&&same(a[1],b[1]),mod=(n,m)=>(n%m+m)%m;
 function coTransport(x,n){return moveFiber3(moveBase(x,mod(n,5),mod(n,3),mod(n,2)),-n)}
 function reverse(x){let [q,r]=restore(x);return encode(r,q)}
 function quarterTurn(x){let [q,r]=restore(x);return encode(r,q.map(neg))}
 return {...g,coTransport,reverse,quarterTurn,samePair};
}
function verifyEdgeActions(ode,phase,fiber){
 const g=edgeActions(ode,phase,fiber),{Z,eq,dot,neg,dp,phase:at,vertices,assert,encode,restore,reverse,quarterTurn,coTransport,samePair,fiberFlip}=g;
 let cotrans=0,reversals=0,squares=0,partnerSign=0;
 const V=vertices(),U=V.filter(q=>eq(q[0],Z)),key=x=>JSON.stringify(x);
 for(let q of V)for(let u of U){
  let r=dp(q,u),x=encode(q,r),y=reverse(x);
  assert(samePair(restore(y),[r,q])&&key(reverse(y))===key(x),'reverse edge');reversals++;
  let a=quarterTurn(x),b=quarterTurn(a),c=quarterTurn(b),d=quarterTurn(c);
  assert(samePair(restore(a),[r,q.map(neg)])&&samePair(restore(b),[q.map(neg),r.map(neg)])&&samePair(restore(c),[r.map(neg),q])&&key(d)===key(x),'oriented square');squares++;
  assert(key(reverse(fiberFlip(x)))===key(fiberFlip(quarterTurn(quarterTurn(reverse(x)))))||samePair(restore(reverse(fiberFlip(x))),[r.map(neg),q]),'reverse partner sign');partnerSign++;
  for(let n of [1,5,6,10,15,25,29,-1]){assert(samePair(restore(coTransport(x,n)),[at(q,n),at(r,n)]),'co-transport');cotrans++}
 }
 return {cotrans,reversals,squares,partnerSign};
}
if(require.main===module)console.log(JSON.stringify(verifyEdgeActions(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_fiber_address.js").nativeFiber),null,2));
module.exports={edgeActions,verifyEdgeActions};
