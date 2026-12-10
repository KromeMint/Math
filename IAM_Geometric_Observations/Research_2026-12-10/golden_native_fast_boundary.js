"use strict";
function fastBoundary(ode,phase,constrained){
 const g=constrained(ode,phase),{id,same,dp,cls,assert}=g;
 const W=[[1n,25n,18n,76n],[1n,25n,18n,-44n],[1n,5n,-6n,0n],[1n,-5n,0n,4n],[1n,0n,3n,-4n]];
 const E=W.map((r,i)=>i<2?[1n,25n,18n,16n]:r);
 const modes=[30n,6n,-10n,0n];
 const mv=(A,x)=>A.map(r=>r.reduce((s,v,j)=>s+v*x[j],0n));
 const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0n)));
 function mode(l,n,axis){
  if(n===0)return [1n,0n];if(n===1)return [l,1n];
  let a=axis?2n:1n,c=axis?56n:29n,b=l*l-(axis?60n:30n);
  let x=[b,l,b+a*a,l],M=[[l,-c,0n,0n],[1n,0n,0n,0n],[l,-c,0n,a*a],[0n,0n,1n,0n]],k=BigInt(n-2);
  while(k){if(k&1n)x=mv(M,x);k>>=1n;if(k)M=mm(M,M)}
  return x.slice(2);
 }
 // Only two consecutive scalar vectors are returned; no endpoint/direction table.
 function summary(n,axis=false){
  assert(Number.isSafeInteger(n)&&n>=0,'length domain');
  let m=modes.map(l=>mode(l,n,axis)),weights=axis?E:W;
  return [0,1].map(j=>weights.map(row=>row.reduce((s,v,k)=>s+v*m[k][j],0n)));
 }
 function fromSummary(w,p,n,axis,S){
  if(n===0)return same(w,id)?1n:0n;
  let x=S[0][cls(w)]-(axis?2n:1n)*S[1][cls(dp(p,w))];
  assert(x>=0n&&x%120n===0n,'boundary integral');return x/120n;
 }
 function conditionedFast(w,p,n,axis=false){assert(g.eq(p[0],g.Z)&&g.eq(g.norm2(p),g.I(4)),'pure boundary');return fromSummary(w,p,n,axis,summary(n,axis))}
 return {...g,summary,fromSummary,conditionedFast};
}
function verifyFast(ode,phase,constrained,boundary){
 const g=fastBoundary(ode,phase,constrained),ref=boundary(ode,phase,constrained),{vertices,eq,Z,assert,dp,neg,sizes,cls,summary,fromSummary,conditionedFast}=g,V=vertices(),U=V.filter(w=>eq(w[0],Z));
 let checks=0,mass=0,long=0;
 for(let axis of [false,true])for(let n of [0,1,2,3,4,5,6]){
  let S=summary(n,axis);
  for(let p of U){let total=0n;for(let w of V){let a=fromSummary(w,p,n,axis,S);assert(a===ref.conditioned(w,p,n,axis),'full boundary comparison');checks++;total+=a}
   assert(total===(axis?28n:29n)**BigInt(n),'mass');mass++}
 }
 for(let axis of [false,true])for(let n of [17,64,128,1024]){
  let S=summary(n,axis),p=U[7],total=0n;
  for(let w of V)total+=fromSummary(w,p,n,axis,S);
  assert(total===(axis?28n:29n)**BigInt(n),'large mass');mass++;
  for(let w of [V[0],V[8],V[33],V[90]]){assert(conditionedFast(w,p,n,axis)===ref.conditioned(w,p,n,axis),'large boundary comparison');long++}
 }
 return {checks,mass,long};
}
if(require.main===module)console.log(JSON.stringify(verifyFast(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_constrained_history.js").constrainedHistory,require("./golden_native_boundary_history.js").boundaryHistory),null,2));
module.exports={fastBoundary,verifyFast};
