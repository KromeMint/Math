"use strict";
function historyActions(ode,phase,fiber,history){
 const g=history(ode,phase,fiber),{id,dp,conj,same,assert,count,digit,direction,encode,decodeHistory}=g;
 function valid(x){assert(Number.isSafeInteger(x.n)&&x.n>=0&&typeof x.k==='bigint'&&x.k>=0n&&x.k<count(x.w,x.n),'invalid history')}
 function prepend(u,x){
  valid(x);let w=dp(u,x.w),k=x.k,n=x.n+1,d=digit(u);
  for(let i=0;i<d;i++)k+=count(dp(conj(direction(i)),w),x.n);
  let y={w,n,k};valid(y);return y;
 }
 function popFront(x){
  valid(x);assert(x.n>0,'empty history');
  let n=x.n-1,k=x.k;
  for(let i=0;i<30;i++){
   let u=direction(i),w=dp(conj(u),x.w),b=count(w,n);
   if(k<b)return {u,rest:{w,n,k}};
   k-=b;
  }throw Error('history block not found');
 }
 function join(a,b){
  valid(a);valid(b);let left=decodeHistory(a),out=b;
  for(let i=left.length-1;i>=0;i--)out=prepend(left[i],out);
  assert(same(out.w,dp(a.w,b.w)),'composition endpoint');return out;
 }
 function split(x,m){
  valid(x);assert(Number.isSafeInteger(m)&&m>=0&&m<=x.n,'split range');
  let left=[],right=x;
  for(let i=0;i<m;i++){let r=popFront(right);left.push(r.u);right=r.rest}
  return [encode(left),right];
 }
 return {...g,valid,prepend,popFront,join,split};
}
function verifyActions(ode,phase,fiber,history){
 const g=historyActions(ode,phase,fiber,history),{id,dp,conj,same,assert,count,direction,encode,decodeHistory,prepend,popFront,join,split}=g;
 const equal=(a,b)=>a.n===b.n&&a.k===b.k&&same(a.w,b.w);
 let pair=0,triple=0,joins=0,splits=0,longPop=0,empty=0;
 let z=encode([]),U=Array.from({length:30},(_,i)=>direction(i));
 for(let u of U){let x=prepend(u,z),y=popFront(x);assert(same(y.u,u)&&equal(y.rest,z),'one step');empty++}
 for(let u of U)for(let v of U){let tail=encode([v]),x=prepend(u,tail),y=popFront(x);assert(equal(x,encode([u,v]))&&same(y.u,u)&&equal(y.rest,tail),'pair prepend/pop');pair++}
 // Every triple, using previously established pair rank and independent endpoint product.
 for(let v of U)for(let t of U){let tail=encode([v,t]);for(let u of U){let x=prepend(u,tail),y=popFront(x);assert(same(x.w,dp(dp(u,v),t))&&same(y.u,u)&&equal(y.rest,tail),'triple prepend/pop');triple++}}
 let state=31337n;const next=()=>{state=(1103515245n*state+12345n)%2147483648n;return U[Number(state%30n)]};
 for(let n of [0,1,8,32,64,128]){let word=Array.from({length:n},next),x=encode(word);
  for(let m of [...new Set([0,Math.floor(n/2),n])]){let [a,b]=split(x,m);assert(equal(a,encode(word.slice(0,m)))&&equal(b,encode(word.slice(m))),'split');splits++;assert(equal(join(a,b),x),'join');joins++}
  let r=x;for(let u of word){let y=popFront(r);assert(same(y.u,u),'long pop');r=y.rest;longPop++}assert(equal(r,z),'empty closure');
 }
 let rejected=false;try{popFront(z)}catch(e){rejected=e.message==='empty history'}assert(rejected,'empty pop accepted');
 return {empty,pair,triple,joins,splits,longPop,rejected};
}
if(require.main===module)console.log(JSON.stringify(verifyActions(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_fiber_address.js").nativeFiber,require("./golden_native_history_strings.js").history),null,2));
module.exports={historyActions,verifyActions};
