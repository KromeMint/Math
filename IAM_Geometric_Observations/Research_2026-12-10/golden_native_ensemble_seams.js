"use strict";
function ensemble(ode,phase,constrained,fast,fiber){
 const g=fast(ode,phase,constrained),f=fiber(ode,phase),{id,Z,dp,conj,same,assert,summary,fromSummary}=g;
 const direction=d=>f.restore5({c:Math.floor(d/10),f:Math.floor(d/2)%5,e:d%2});
 function profile(w,n,axis=false){
  assert(Number.isSafeInteger(n)&&n>=1,'positive ensemble length');
  let S=summary(n-1,axis);
  const first=(w,d)=>{let u=direction(d);return fromSummary(dp(conj(u),w),u,n-1,axis,S)};
  let F=Array.from({length:30},(_,d)=>first(w,d)),L=Array.from({length:30},(_,d)=>first(conj(w),d^1)),N=g.count(w,n,axis);
  assert(F.reduce((a,b)=>a+b,0n)===N&&L.reduce((a,b)=>a+b,0n)===N,'boundary mass');
  return {w,n,axis,N,F,L};
 }
 function seam(A,B){
  assert(A.axis===B.axis,'rule mismatch');
  let bad=A.L.reduce((s,v,d)=>s+v*(B.F[d^1]+(A.axis?B.F[d]:0n)),0n);
  return {w:dp(A.w,B.w),n:A.n+B.n,valid:A.N*B.N-bad,excluded:bad};
 }
 return {...g,direction,profile,seam};
}
function verifyEnsemble(ode,phase,constrained,fast,fiber){
 const g=ensemble(ode,phase,constrained,fast,fiber),{vertices,key,dp,assert,id,direction,profile,seam,same}=g;
 let V=vertices(),U=Array.from({length:30},(_,d)=>direction(d)),idx=new Map(V.map((q,i)=>[key(q),i])),i0=idx.get(key(id)),T=V.map(q=>U.map(u=>idx.get(key(dp(q,u)))));
 let boundaryChecks=0,seams=0,brute=0,totalChecks=0,sampled=[];
 for(let axis of [false,true]){
  let refs=[],profiles=[];
  for(let n=1;n<=3;n++){
   let r=V.map(()=>({F:Array(30).fill(0n),L:Array(30).fill(0n),N:0n}));function visit(i,w){if(w.length===n){let a=r[i];a.N++;a.F[w[0]]++;a.L[w.at(-1)]++;brute++;return}for(let d=0;d<30;d++){let a=w.at(-1);if(w.length&&(d===(a^1)||axis&&d===a))continue;visit(T[i][d],[...w,d])}}visit(i0,[]);
   let P=V.map(w=>profile(w,n,axis));for(let i=0;i<120;i++)for(let d=0;d<30;d++){assert(P[i].F[d]===r[i].F[d]&&P[i].L[d]===r[i].L[d],'boundary profile');boundaryChecks+=2}
   refs[n]=r;profiles[n]=P;
  }
  // Independent direct enumeration of length-four paths and their split products.
  let pairs=new Map();for(let a=0;a<30;a++)for(let b=0;b<30;b++)if(b!==(a^1)&&(!axis||b!==a)){
   let i=T[T[i0][a]][b];for(let c=0;c<30;c++)if(c!==(b^1)&&(!axis||c!==b))for(let d=0;d<30;d++)if(d!==(c^1)&&(!axis||d!==c)){
    let j=T[T[i0][c]][d],k=120*i+j;pairs.set(k,(pairs.get(k)||0n)+1n);
   }
  }
  let totals=V.map(()=>0n);for(let i=0;i<120;i++)for(let j=0;j<120;j++){
   let r=seam(profiles[2][i],profiles[2][j]);assert(r.valid===(pairs.get(120*i+j)||0n),'seam enumeration');seams++;
   totals[idx.get(key(r.w))]+=r.valid;
  }
  for(let i=0;i<120;i++){assert(totals[i]===g.count(V[i],4,axis),'ensemble convolution');totalChecks++}
  let A=profile(id,64,axis),B=profile(id,64,axis),S=seam(A,B);assert(S.valid>0n&&S.valid+S.excluded===A.N*B.N,'large seam');
  sampled.push({axis,digits:S.valid.toString().length,excludedFraction:Number(S.excluded*1000000n/(A.N*B.N))/1000000});
 }
 return {boundaryChecks,seams,brute,totalChecks,sampled};
}
if(require.main===module)console.log(JSON.stringify(verifyEnsemble(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_constrained_history.js").constrainedHistory,require("./golden_native_fast_boundary.js").fastBoundary,require("./golden_native_fiber_address.js").nativeFiber),null,2));
module.exports={ensemble,verifyEnsemble};
