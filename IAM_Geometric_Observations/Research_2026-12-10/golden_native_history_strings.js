"use strict";
function history(ode,phase,fiber){
 const g=fiber(ode,phase),{Z,O,PHI,INV,I,eq,neg,dp,conj,same,vertices,assert,abs,restore5,fiber5}=g;
 const id=[I(2),Z,Z,Z],key=q=>q.map(x=>x.join(',')).join(';');
 const cls=w=>{let x=abs(w[0]);if(eq(x,I(2)))return 0;if(eq(x,Z))return 1;if(eq(x,O))return 2;if(eq(x,PHI)||eq(x,INV))return 3;throw Error('native scalar domain')};
 const M=[[0n,30n,0n,0n],[2n,4n,8n,16n],[0n,6n,12n,12n],[0n,10n,10n,10n]];
 function counts(n){assert(Number.isSafeInteger(n)&&n>=1,'positive length');let a=30n**BigInt(n),b=6n**BigInt(n),c=(-10n)**BigInt(n);return [a+25n*b+18n*c,a+5n*b-6n*c,a-5n*b,a+3n*c].map(x=>{assert(x%120n===0n&&x>=0n,'count integer');return x/120n})}
 const count=(w,n)=>n===0?(same(w,id)?1n:0n):counts(n)[cls(w)];
 const direction=k=>restore5({c:Math.floor(k/10),f:Math.floor(k/2)%5,e:k%2});
 const digit=u=>{let a=fiber5(u);return 10*a.c+2*a.f+a.e};
 function encode(word){
  let w=word.reduce((a,u)=>dp(a,u),id),r=w,k=0n;
  for(let j=0;j<word.length;j++){
   let d=digit(word[j]),n=word.length-j-1;
   for(let i=0;i<d;i++)k+=count(dp(conj(direction(i)),r),n);
   r=dp(conj(word[j]),r);
  }
  assert(same(r,id)&&k<count(w,word.length),'rank closure');return {w,n:word.length,k};
 }
 function decodeHistory({w,n,k}){
  assert(typeof k==='bigint'&&k>=0n&&k<count(w,n),'history index outside fiber');
  let word=[],r=w;
  while(n>0){
   n--;let found=false;
   for(let i=0;i<30;i++){
    let u=direction(i),v=dp(conj(u),r),b=count(v,n);
    if(k<b){word.push(u);r=v;found=true;break}k-=b;
   }assert(found,'history digit not found');
  }
  assert(same(r,id)&&k===0n,'history inverse closure');return word;
 }
 function append(x,u){
  // Preserve ordered history by decode and re-encode, not an incremental rank claim.
  return encode([...decodeHistory(x),u]);
 }
 return {...g,id,key,cls,M,counts,count,direction,digit,encode,decodeHistory,append};
}
function verifyHistory(ode,phase,fiber){
 const g=history(ode,phase,fiber),{Z,I,eq,dp,conj,same,vertices,assert,id,key,cls,M,counts,count,direction,encode,decodeHistory,append}=g;
 let V=vertices(),U=Array.from({length:30},(_,i)=>direction(i)),classes=[0,0,0,0],rowChecks=0,recurrences=0,brute=0,round=0,unique=0,large=0,appendChecks=0;
 for(let w of V){let c=cls(w),row=[0n,0n,0n,0n];classes[c]++;for(let u of U)row[cls(dp(conj(u),w))]++;assert(row.every((v,j)=>v===M[c][j]),'quotient row');rowChecks++}
 for(let n=1;n<=128;n++){let a=counts(n),b=counts(n+1);assert(b.every((v,i)=>v===M[i].reduce((s,k,j)=>s+k*a[j],0n)),'closed recurrence');assert(a.reduce((s,k,i)=>s+k*BigInt(classes[i]),0n)===30n**BigInt(n),'mass');recurrences+=2}
 let byEnd=new Map(V.map(w=>[key(w),0n]));for(let u of U)for(let v of U)for(let z of U){let w=dp(dp(u,v),z);byEnd.set(key(w),byEnd.get(key(w))+1n);brute++}
 for(let w of V)assert(byEnd.get(key(w))===count(w,3),'triple count');
 const sameWord=(a,b)=>a.length===b.length&&a.every((v,i)=>same(v,b[i]));
 let ranks=new Map(V.map(w=>[key(w),new Set()]));
 for(let u of U)for(let v of U){let x=encode([u,v]);assert(sameWord(decodeHistory(x),[u,v]),'pair round trip');round++;ranks.get(key(x.w)).add(x.k.toString())}
 for(let w of V){assert(BigInt(ranks.get(key(w)).size)===count(w,2),'pair rank coverage');unique++}
 // All triple ranks at representative endpoints of each scalar family, including both central signs.
 let reps=[id,id.map(g.neg),...Array.from({length:3},(_,j)=>V.find(w=>cls(w)===j+1))];
 for(let w of reps){for(let k=0n;k<count(w,3);k++){let x={w,n:3,k},word=decodeHistory(x),r=encode(word);assert(same(r.w,w)&&r.k===k,'triple rank round trip');round++}}
 let state=123456789n;function next(){state=(1664525n*state+1013904223n)%4294967296n;return Number(state%30n)}
 for(let n of [0,1,3,8,16,32,64,128]){for(let j=0;j<3;j++){let word=Array.from({length:n},()=>direction(next())),x=encode(word);assert(sameWord(decodeHistory(x),word),'long history round trip');large++;let y=append(x,direction(j));assert(sameWord(decodeHistory(y),[...word,direction(j)]),'append');appendChecks++}}
 let rejected=0;for(let k of [-1n,count(id,2)]){try{decodeHistory({w:id,n:2,k})}catch(e){assert(e.message==='history index outside fiber','wrong rejection');rejected++}}assert(rejected===2,'rank rejection');
 return {classes,rowChecks,recurrences,brute,tripleEndpointChecks:V.length,round,unique,large,appendChecks,rejected,counts3:counts(3).map(String),counts4:counts(4).map(String),counts128:counts(128).map(String)};
}
if(require.main===module)console.log(JSON.stringify(verifyHistory(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_fiber_address.js").nativeFiber),null,2));
module.exports={history,verifyHistory};
