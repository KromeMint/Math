"use strict";
function boundaryHistory(ode,phase,constrained){
 const g=constrained(ode,phase),{Z,eq,neg,dp,conj,same,assert,id,counts,cls}=g;
 const mod=(n,m)=>(n%m+m)%m;
 function conditioned(w,p,n,axis=false){
  assert(eq(p[0],Z)&&eq(g.norm2(p),g.I(4))&&Number.isSafeInteger(n)&&n>=0,'boundary domain');
  let W=[w];for(let j=1;j<4;j++)W.push(dp(p,W[j-1]));
  // State index 0 means preceding direction +p, index 1 means -p.
  let H=W.map(v=>[same(v,id)?1n:0n,same(v,id)?1n:0n]);
  for(let k=1;k<=n;k++){
   let c=counts(k,axis);
   H=W.map((v,j)=>[0,1].map(s=>{
    let j1=mod(j+(s===0?1:-1),4);
    let a=c[cls(v)]-H[j1][1-s];
    if(axis)a-=H[mod(j-(s===0?1:-1),4)][s];
    assert(a>=0n,'negative boundary count');return a;
   }));
  }
  return H[0][0];
 }
 return {...g,conditioned};
}
function verifyBoundary(ode,phase,constrained){
 const g=boundaryHistory(ode,phase,constrained),{Z,I,eq,dp,neg,vertices,id,key,conditioned,assert}=g;
 const V=vertices(),U=V.filter(w=>eq(w[0],Z)),idx=new Map(V.map((w,i)=>[key(w),i])),ui=new Map(U.map((w,i)=>[key(w),i])),minus=U.map(w=>ui.get(key(w.map(neg)))),one=idx.get(key(id)),trans=V.map(w=>U.map(u=>idx.get(key(dp(w,u)))));
 let compared=0,conservation=0,long=0,sign=0,paths=0;
 for(let axis of [false,true])for(let prev of [0,7,18]){
  let D=V.map(()=>U.map(()=>0n));D[one][prev]=1n;
  for(let n=0;n<=6;n++){
   let total=0n;
   for(let i=0;i<120;i++){
    let a=conditioned(V[i],U[prev],n,axis);
    assert(a===D[i].reduce((s,v)=>s+v,0n),'conditioned DP mismatch');compared++;total+=a;
    if(axis){assert(a===conditioned(V[i],U[minus[prev]],n,axis),'axis sign invariance');sign++}
   }
   assert(total===(axis?28n:29n)**BigInt(n),'boundary mass');conservation++;
   if(n===6)break;let E=V.map(()=>U.map(()=>0n));
   for(let i=0;i<120;i++)for(let j=0;j<30;j++)if(D[i][j])for(let k=0;k<30;k++){
    if(k===minus[j]||axis&&k===j)continue;E[trans[i][k]][k]+=D[i][j];paths++;
   }D=E;
  }
 }
 for(let axis of [false,true]){
  let total=V.reduce((s,w)=>s+conditioned(w,U[0],64,axis),0n);
  assert(total===(axis?28n:29n)**64n,'long boundary mass');long++;
 }
 return {compared,conservation,long,sign,paths,unrestricted8:String((30n**8n+25n*6n**8n+18n*10n**8n)/120n)};
}
if(require.main===module)console.log(JSON.stringify(verifyBoundary(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_constrained_history.js").constrainedHistory),null,2));
module.exports={boundaryHistory,verifyBoundary};
