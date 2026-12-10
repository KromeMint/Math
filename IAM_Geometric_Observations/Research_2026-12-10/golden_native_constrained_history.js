"use strict";
function constrainedHistory(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,eq,abs,neg,dp,conj,same,assert}=g;
 const id=[I(2),Z,Z,Z],key=q=>q.map(v=>v.join(',')).join(';');
 function cls(w){let s=w[0],a=abs(s);if(eq(s,I(2)))return 0;if(eq(s,I(-2)))return 1;if(eq(a,Z))return 2;if(eq(a,O))return 3;if(eq(a,PHI)||eq(a,INV))return 4;throw Error('native scalar domain')}
 const M=[[0n,0n,30n,0n,0n],[0n,0n,30n,0n,0n],[1n,1n,4n,8n,16n],[0n,0n,6n,12n,12n],[0n,0n,10n,10n,10n]],sizes=[1n,1n,30n,40n,48n];
 const mv=(A,x)=>A.map(r=>r.reduce((s,v,j)=>s+v*x[j],0n));
 const weights=[[1n,25n,18n,76n],[1n,25n,18n,-44n],[1n,5n,-6n,0n],[1n,-5n,0n,4n],[1n,0n,3n,-4n]];
 const ew=weights.map((r,i)=>i<2?[1n,25n,18n,16n]:r);
 function mode(x,n,axis){
  if(n===0)return 1n;if(n===1)return x;
  let a=x,b=x*x-(axis?60n:30n),k=axis?56n:29n;
  // Power the order-two recurrence from (p2,p1), using binary powering.
  const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,v,i)=>s+v*b[i][j],0n)));
  let R=[[1n,0n],[0n,1n]],A=[[x,-k],[1n,0n]],m=BigInt(n)-2n;
  while(m){if(m&1n)R=mm(R,A);m>>=1n;if(m)A=mm(A,A)}
  return R[0][0]*b+R[0][1]*a;
 }
 function counts(n,axis=false){
  assert(Number.isSafeInteger(n)&&n>=0,'nonnegative length');
  if(n===0)return [1n,0n,0n,0n,0n];
  let p=[30n,6n,-10n,0n].map(x=>mode(x,n,axis));
  return (axis?ew:weights).map(r=>{let v=r.reduce((s,x,j)=>s+x*p[j],0n);assert(v>=0n&&v%120n===0n,'integral count');return v/120n});
 }
 function count(w,n,axis=false){return counts(n,axis)[cls(w)]}
 return {...g,id,key,cls,M,sizes,mv,mode,counts,count};
}
function verify(ode,phase){
 const g=constrainedHistory(ode,phase),{Z,I,eq,dp,neg,conj,vertices,same,assert,id,key,cls,M,sizes,mv,mode,counts}=g;
 const V=vertices(),U=V.filter(w=>eq(w[0],Z)),index=new Map(V.map((w,i)=>[key(w),i])),ui=new Map(U.map((w,i)=>[key(w),i])),minus=U.map(w=>ui.get(key(w.map(neg)))),one=index.get(key(id)),transition=V.map(w=>U.map(u=>index.get(key(dp(w,u)))));
 let rows=0,recurrences=0,countsChecked=0,dpTransitions=0,brute=0;
 for(let w of V){let r=[0n,0n,0n,0n,0n];for(let u of U)r[cls(dp(conj(u),w))]++;assert(r.every((v,i)=>v===M[cls(w)][i]),'quotient row');rows++}
 let samples=[];
 for(let axis of [false,true]){
  const a=axis?28n:29n;
  let f=counts(1,axis),h=counts(2,axis),v=mv(M,f);
  assert(h.every((x,i)=>x===v[i]-(i===0||axis&&i===1?30n:0n)),'second string');recurrences++;
  for(let n=1;n<=128;n++){
   let x=counts(n,axis);
   assert(x.reduce((s,v,i)=>s+v*sizes[i],0n)===30n*a**BigInt(n-1),'mass');recurrences++;
   if(n>=3){let prev=counts(n-1,axis),older=counts(n-2,axis),y=mv(M,prev);assert(x.every((v,i)=>v===y[i]-(axis?56n:29n)*older[i]),'recurrence');recurrences++}
  }
  // Independent full endpoint and last-direction state DP, no scalar-family reduction.
  let D=V.map(()=>U.map(()=>0n));for(let j=0;j<30;j++)D[transition[one][j]][j]++;
  for(let n=1;n<=8;n++){
   let x=counts(n,axis);
   for(let i=0;i<120;i++){assert(D[i].reduce((s,v)=>s+v,0n)===x[cls(V[i])],'last-direction DP');countsChecked++}
   if(n===8)break;
   let E=V.map(()=>U.map(()=>0n));
   for(let i=0;i<120;i++)for(let j=0;j<30;j++)if(D[i][j])for(let k=0;k<30;k++){
    if(k===minus[j]||axis&&k===j)continue;
    E[transition[i][k]][k]+=D[i][j];dpTransitions++;
   }D=E;
  }
  let independent=V.map(()=>0n);
  for(let i=0;i<30;i++)for(let j=0;j<30;j++)for(let k=0;k<30;k++){
   if(j===minus[i]||k===minus[j]||axis&&(i===j||j===k))continue;
   independent[transition[transition[transition[one][i]][j]][k]]++;brute++;
  }
  for(let i=0;i<120;i++)assert(independent[i]===counts(3,axis)[cls(V[i])],'triple brute');
  let x=counts(1024,axis);assert(x.reduce((s,v,i)=>s+v*sizes[i],0n)===30n*a**1023n,'large conservation');recurrences++;
  samples.push({axis,rows:[1,2,3,4,5,8].map(n=>({n,counts:counts(n,axis).map(String)})),largeDigits:x[0].toString().length});
 }
 return {rows,recurrences,countsChecked,dpTransitions,brute,samples};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={constrainedHistory,verify};
