"use strict";
function dynamicMemory(ode,phase,memory){
 const g=memory(ode,phase),{Z,I,eq,neg,dp,conj,same,assert,frame,transport,carry,read,write,writeBatch,encodePhase,decodePhase,g5,g6}=g;
 function initialize(q,u,v,values){let E=frame(q,u,v);return {q,u,v,M:g.store(E,values.map(encodePhase))}}
 const readPhase=(s,j)=>decodePhase(read(s.M,frame(s.q,s.u,s.v),j));
 function update(s,j,n){return {...s,M:write(s.M,frame(s.q,s.u,s.v),j,encodePhase(n))}}
 function updateBatch(s,updates){return {...s,M:writeBatch(s.M,frame(s.q,s.u,s.v),updates.map(([j,n])=>[j,encodePhase(n)]))}}
 function tick(s){let [q,u,v]=carry(s.q,s.u,s.v);return {q,u,v,M:transport(s.M)}}
 function untick(s){let q=dp(dp(conj(g5),s.q),conj(g6)),u=dp(dp(g6,s.u),conj(g6)),v=dp(dp(g6,s.v),conj(g6)),M=dp(dp(conj(g5),s.M),conj(g6));return {q,u,v,M}}
 return {...g,initialize,readPhase,update,updateBatch,tick,untick};
}
function verifyDynamic(ode,phase,memory){
 const g=dynamicMemory(ode,phase,memory),{Z,I,eq,dot,neg,same,assert,vertices,pure,initialize,readPhase,update,updateBatch,tick,untick}=g;
 const V=vertices(),U=V.filter(pure),equal=(a,b)=>['q','u','v','M'].every(k=>same(a[k],b[k]));
 let reads=0,retention=0,reversible=0,cycles=0,batches=0,writes=0,commutation=0,antipodes=0;
 for(let i=0;i<V.length;i++){
  let u=U[i%30],choices=U.filter(v=>eq(dot(u,v),Z)),v=choices[i%choices.length],a=Array.from({length:4},(_,j)=>(i+7*j)%30),s=initialize(V[i],u,v,a),initial=s;
  // Exact phase persistence without writes over two full clock cycles.
  for(let t=1;t<=60;t++){let old=s;s=tick(s);assert(equal(untick(s),old),'reverse tick');reversible++;for(let j=0;j<4;j++){assert(readPhase(s,j)===a[j],'persistent read');retention++}
   if(t%30===15){assert(same(s.M,initial.M.map(neg))&&same(s.q,initial.q.map(neg))&&same(s.u,initial.u)&&same(s.v,initial.v),'antipodal memory transport');antipodes++}
   if(t%30===0){assert(equal(s,initial),'full memory cycle');cycles++}
  }
  // Interleave writes and motion; expected array is verification-only.
  for(let t=1;t<=30;t++){
   if(t%5===0){
    let b=Array.from({length:4},(_,j)=>(i+3*t+11*j)%30),list=b.map((n,j)=>[j,n]);
    assert(equal(tick(updateBatch(s,list)),updateBatch(tick(s),list)),'batch transport covariance');commutation++;
    s=updateBatch(s,list);a=b;batches++;
   }else{let j=(i+t)%4,n=(2*i+7*t)%30;assert(equal(tick(update(s,j,n)),update(tick(s),j,n)),'write transport covariance');commutation++;s=update(s,j,n);a[j]=n;writes++}
   s=tick(s);for(let j=0;j<4;j++){assert(readPhase(s,j)===a[j],'moving write read');reads++}
  }
 }
 return {initialFrames:V.length,reads,retention,reversible,cycles,batches,writes,commutation,antipodes};
}
if(require.main===module)console.log(JSON.stringify(verifyDynamic(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_geometric_memory.js").geometricMemory),null,2));
module.exports={dynamicMemory,verifyDynamic};
