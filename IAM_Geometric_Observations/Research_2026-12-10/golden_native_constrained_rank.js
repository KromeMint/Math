"use strict";
function constrainedRank(ode,phase,constrained,fast,fiber){
 const g=fast(ode,phase,constrained),f=fiber(ode,phase),{id,key,same,dp,conj,assert,cls,summary,fromSummary}=g;
 const digit=u=>{let x=f.fiber5(u);return 10*x.c+2*x.f+x.e};
 const direction=d=>{assert(Number.isInteger(d)&&d>=0&&d<30,'direction digit');return f.restore5({c:Math.floor(d/10),f:Math.floor(d/2)%5,e:d%2})};
 const allowed=(p,d,axis)=>p===null||(d!==(p^1)&&(!axis||d!==p));
 const cache=new Map();
 function summaries(n,axis){
  let k=String(n)+":"+Number(axis);
  if(!cache.has(k)){if(cache.size>=8)cache.delete(cache.keys().next().value);cache.set(k,summary(n,axis))}
  return cache.get(k);
 }
 function count(w,n,p,axis){
  if(p===null)return g.count(w,n,axis);
  return fromSummary(w,direction(p),n,axis,summaries(n,axis));
 }
 function valid(x){
  assert(Number.isSafeInteger(x.n)&&x.n>=0&&typeof x.axis==='boolean'&&(x.p===null||Number.isInteger(x.p)&&x.p>=0&&x.p<30)&&typeof x.k==='bigint'&&x.k>=0n,'invalid record');
  // Validate exact carrier input via existing absolute geometric decoder.
  const a=g.decode(x.w);assert(same(g.phase(g.anchor(a.clock),a.tick),x.w),'invalid displacement');
  assert(x.k<count(x.w,x.n,x.p,x.axis),'rank outside constrained fiber');
 }
 function block(w,n,d,axis){let tail=dp(conj(direction(d)),w);return {tail,size:count(tail,n-1,d,axis)}}
 function offset(w,n,p,d,axis){
  assert(n>0&&allowed(p,d,axis),'forbidden boundary');
  let s=0n;for(let i=0;i<d;i++)if(allowed(p,i,axis))s+=block(w,n,i,axis).size;return s;
 }
 function locate(x){
  assert(x.n>0,'empty history');let k=x.k;
  for(let d=0;d<30;d++)if(allowed(x.p,d,x.axis)){
   let b=block(x.w,x.n,d,x.axis);
   if(k<b.size)return {d,rest:{w:b.tail,n:x.n-1,k,p:d,axis:x.axis}};
   k-=b.size;
  }throw Error('history block not found');
 }
 function encode(digits,p=null,axis=false){
  assert(p===null||Number.isInteger(p)&&p>=0&&p<30,'boundary digit');
  let w=id,k=0n,prev=p;
  for(let d of digits){assert(allowed(prev,d,axis),'forbidden history');w=dp(w,direction(d));prev=d}
  let r=w;prev=p;
  for(let i=0;i<digits.length;i++){let d=digits[i];k+=offset(r,digits.length-i,prev,d,axis);r=dp(conj(direction(d)),r);prev=d}
  assert(same(r,id),'encode closure');let x={w,n:digits.length,k,p,axis};valid(x);return x;
 }
 function decodeHistory(x){
  valid(x);let r=x,out=[];
  while(r.n){let a=locate(r);out.push(a.d);r=a.rest}
  assert(same(r.w,id)&&r.k===0n,'decode closure');return out;
 }
 function recondition(x,p){
  valid(x);assert(p===null||Number.isInteger(p)&&p>=0&&p<30,'boundary digit');
  if(x.p===p)return x;
  if(x.n===0)return {...x,p};
  let a=locate(x);assert(allowed(p,a.d,x.axis),'forbidden boundary');
  let y={...x,p,k:offset(x.w,x.n,p,a.d,x.axis)+a.rest.k};valid(y);return y;
 }
 function prepend(d,x,p=null){
  valid(x);let u=direction(d);assert(allowed(p,d,x.axis),'forbidden boundary');
  let tail=recondition(x,d),w=dp(u,x.w),n=x.n+1;
  let y={w,n,k:offset(w,n,p,d,x.axis)+tail.k,p,axis:x.axis};valid(y);return y;
 }
 function pop(x){valid(x);return locate(x)}
 function join(a,b){
  valid(a);valid(b);assert(a.axis===b.axis,'constraint mismatch');
  let word=decodeHistory(a),out=recondition(b,word.length?word[word.length-1]:a.p);
  for(let i=word.length-1;i>=0;i--)out=prepend(word[i],out,i?word[i-1]:a.p);
  assert(same(out.w,dp(a.w,b.w)),'join endpoint');return out;
 }
 function split(x,m){
  valid(x);assert(Number.isSafeInteger(m)&&m>=0&&m<=x.n,'split range');
  let a=[],r=x;for(let i=0;i<m;i++){let y=locate(r);a.push(y.d);r=y.rest}
  return [encode(a,x.p,x.axis),r];
 }
 return {...g,digit,direction,allowed,count,valid,encode,decodeHistory,recondition,prepend,pop,join,split};
}
function verifyRank(ode,phase,constrained,fast,fiber){
 const g=constrainedRank(ode,phase,constrained,fast,fiber),{id,key,same,dp,assert,vertices,cls,count,direction,digit,encode,decodeHistory,recondition,prepend,pop,join,split}=g;
 const equal=(a,b)=>a.n===b.n&&a.k===b.k&&a.p===b.p&&a.axis===b.axis&&same(a.w,b.w),wordEq=(a,b)=>a.join(',')===b.join(',');
 const V=vertices(),U=Array.from({length:30},(_,i)=>direction(i)),idx=new Map(V.map((w,i)=>[key(w),i])),one=idx.get(key(id)),T=V.map(w=>U.map(u=>idx.get(key(dp(w,u)))));
 let pairs=0,triples=0,tripleRanks=0,coverage=0,boundaries=0,rejects=0,rebase=0,pushPop=0,long=0,joins=0,splits=0;
 const permit=(p,d,axis)=>p===null||d!==(p^1)&&(!axis||d!==p);
 for(let axis of [false,true]){
  for(let p=0;p<30;p++)for(let d=0;d<30;d++){
   if(permit(p,d,axis)){let x=encode([d],p,axis);assert(wordEq(decodeHistory(x),[d]),'one step boundary');boundaries++}
   else{let fail=false;try{encode([d],p,axis)}catch(e){fail=e.message==='forbidden history'}assert(fail,'forbidden boundary accepted');rejects++}
  }
  let reps=new Set([one,idx.get(key(id.map(g.neg))),...Array.from({length:3},(_,j)=>V.findIndex(w=>cls(w)===j+2))]);
  for(let n of [2,3]){
   let ranks=V.map(()=>0n);
   function walk(word,i){
    if(word.length===n){
     let k=ranks[i]++;if(n===2)pairs++;else triples++;
     if(n===2||reps.has(i)||Number(k%31n)===0){
      let x=encode(word,null,axis);assert(same(x.w,V[i])&&x.k===k&&wordEq(decodeHistory(x),word),'independent lex rank');if(n===3)tripleRanks++;
     }return;
    }
    for(let d=0;d<30;d++)if(permit(word.length?word[word.length-1]:null,d,axis))walk([...word,d],T[i][d]);
   }walk([],one);
   for(let i=0;i<120;i++){assert(ranks[i]===count(V[i],n,null,axis),'independent rank coverage');coverage++}
  }
  let seed=171717n;function next(){seed=(1664525n*seed+1013904223n)%4294967296n;return Number(seed%30n)}
  for(let n of [0,1,4,8,16,32,64,128])for(let trial=0;trial<2;trial++){
   let p=trial===0?null:next(),prev=p,word=[];
   for(let j=0;j<n;j++){let d=next();while(!permit(prev,d,axis))d=(d+1)%30;word.push(d);prev=d}
   let x=encode(word,p,axis);assert(wordEq(decodeHistory(x),word),'long round trip');long++;
   for(let b of [null,0,7,19,29]){if(n===0||permit(b,word[0],axis)){assert(equal(recondition(x,b),encode(word,b,axis)),'recondition');rebase++}else{let fail=false;try{recondition(x,b)}catch(e){fail=e.message==='forbidden boundary'}assert(fail,'recondition must reject');rejects++}}
   for(let m of [...new Set([0,Math.floor(n/2),n])]){let [a,b]=split(x,m);assert(equal(a,encode(word.slice(0,m),p,axis))&&equal(b,encode(word.slice(m),m?word[m-1]:p,axis)),'split boundary');splits++;assert(equal(join(a,b),x),'join boundary');joins++}
   let r=x;for(let j=0;j<n;j++){let y=pop(r);assert(y.d===word[j]&&equal(prepend(y.d,y.rest,r.p),r),'pop prepend');r=y.rest;pushPop++}assert(r.n===0&&r.k===0n&&same(r.w,id),'empty tail');
  }
  let a=encode([0],null,axis),b=encode([1],null,axis),fail=false;try{join(a,b)}catch(e){fail=e.message==='forbidden boundary'}assert(fail,'invalid seam');rejects++;
  let bad={...a,k:count(a.w,a.n,a.p,a.axis)};fail=false;try{decodeHistory(bad)}catch(e){fail=e.message==='rank outside constrained fiber'}assert(fail,'invalid rank');rejects++;
 }
 return {pairs,triples,tripleRanks,coverage,boundaries,rejects,rebase,pushPop,long,joins,splits};
}
if(require.main===module)console.log(JSON.stringify(verifyRank(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_constrained_history.js").constrainedHistory,require("./golden_native_fast_boundary.js").fastBoundary,require("./golden_native_fiber_address.js").nativeFiber),null,2));
module.exports={constrainedRank,verifyRank};
