"use strict";
function distributedMemory(ode,phase,fiber){
 const g=fiber(ode,phase),{Z,I,eq,dot,dp,conj,same,decode,anchor,phase:at,fiber3,restore3,assert,g6}=g;
 const mod=(n,m)=>(n%m+m)%m, mask30=(1n<<30n)-1n;
 function model(edge){
  const lanes=edge?120:4,N=30*lanes,mask=(1n<<BigInt(N))-1n;
  const low=Array.from({length:lanes},(_,j)=>1n<<BigInt(30*j)).reduce((a,b)=>a|b,0n);
  const top=low<<29n;
  function index(q,u){
   let d=decode(q);assert(same(at(anchor(d.clock),d.tick),q),'native base closure');
   if(!edge)return 30*d.clock+d.tick;
   let f=fiber3(u),j=mod(f.t+d.tick,3);
   return 30*(((d.clock*5+f.c)*2+f.e)*3+j)+d.tick;
  }
  function restore(i){
   assert(Number.isInteger(i)&&i>=0&&i<N,'site');
   let n=i%30,l=Math.floor(i/30);
   if(!edge)return [at(anchor(l),n)];
   let j=l%3;l=Math.floor(l/3);let e=l%2;l=Math.floor(l/2);let c=l%5,clock=Math.floor(l/5);
   return [at(anchor(clock),n),restore3({c,t:mod(j-n,3),e})];
  }
  function bit(q,u){return 1n<<BigInt(index(q,u))}
  function check(M){assert(typeof M==='bigint'&&M>=0n&&M<=mask,'invalid packed state')}
  function read(M,q,u){check(M);return (M&bit(q,u))!==0n?1:0}
  function batch(M,writes){
   check(M);let selected=0n,set=0n;
   for(let [q,u,v] of writes){assert(v===0||v===1,'binary payload');let b=bit(q,u);assert((selected&b)===0n,'duplicate destination');selected|=b;if(v)set|=b}
   return (M&~selected)|set;
  }
  function tick(M,n=1){
   check(M);assert(Number.isSafeInteger(n),'integer tick');n=mod(n,30);if(n===0)return M;
   const lowN=low*((1n<<BigInt(n))-1n),keep=mask^lowN,hi=lowN<<BigInt(30-n);
   // shift nonwrapping bits up and wrapped bits down, within each 30-bit ring.
   return ((M&~hi)<<BigInt(n))|((M&hi)>>BigInt(30-n));
  }
  function fiberAdvance(M,n=1){
   check(M);assert(edge,'edge model only');assert(Number.isSafeInteger(n),'integer fiber tick');n=mod(n,3);if(!n)return M;
   // Three adjacent 30-bit rings form each invariant fiber family/sign block.
   let r=0n;for(let j=0;j<3;j++){let laneMask=0n;for(let l=j;l<lanes;l+=3)laneMask|=mask30<<BigInt(l*30);
    let d=(mod(j+n,3)-j)*30,x=M&laneMask;r|=d>=0?x<<BigInt(d):x>>BigInt(-d)}
   return r;
  }
  return {N,lanes,mask,index,restore,bit,read,batch,tick,fiberAdvance};
 }
 return {...g,model};
}
function verifyDistributed(ode,phase,fiber){
 const g=distributedMemory(ode,phase,fiber),{Z,eq,vertices,dp,conj,g6,phase:at,assert,same,fiber3,restore3}=g;
 const V=vertices(),U=V.filter(q=>eq(q[0],Z));let reports=[];
 let seed=19n;function rnd(n){seed=(1664525n*seed+1013904223n)%4294967296n;return Number(seed%BigInt(n))}
 for(let edge of [false,true]){
  let m=g.model(edge),sites=edge?V.flatMap(q=>U.map(u=>[q,u])):V.map(q=>[q]),indices=new Set(),bijection=0,oneHot=0,transport=0,fiberChecks=0;
  let readbacks=0,transactions=0,commutation=0,retention=0;
  for(let s of sites){
   let i=m.index(...s),r=m.restore(i);assert(r.every((q,j)=>same(q,s[j])),'geometric round trip');indices.add(i);bijection++;
   let x=m.batch(0n,[[s[0],s[1],1]]);assert(x===1n<<BigInt(i)&&m.read(x,...s)===1,'one-hot write');oneHot++;
   let t=[at(s[0],1)];if(edge)t.push(dp(dp(conj(g6),s[1]),g6));
   assert(m.tick(x)===m.bit(...t),'common geometric transport');transport++;
   if(edge){let u=dp(dp(g6,s[1]),conj(g6));assert(m.fiberAdvance(x)===m.bit(s[0],u),'independent H3 fiber shift');fiberChecks++}
  }
  assert(indices.size===m.N,'capacity');
  // All sites populated; a separate indexed reference is exclusively a test oracle.
  let reference=Array.from({length:m.N},()=>rnd(1024)<512?1:0);
  let M=m.batch(0n,reference.map((v,i)=>{let s=m.restore(i);return [s[0],s[1],v]}));
  for(let t=0;t<60;t++){
   const prev=M;
   M=m.tick(M);
   assert(m.tick(M,-1)===prev,'reversible full-field tick');
   reference=reference.map((_,i)=>reference[30*Math.floor(i/30)+(i+29)%30]);
   for(let i=0;i<m.N;i++){assert(m.read(M,...m.restore(i))===reference[i],'dense persistence');retention++}
  }
  for(let t=0;t<80;t++){
   let sel=new Set();while(sel.size<4)sel.add(rnd(m.N));
   let writes=[...sel].map(i=>{let s=m.restore(i);return [s[0],s[1],1-reference[i]]});
   let sequential=M;for(let w of writes)sequential=m.batch(sequential,[w]);
   let B=m.batch(M,writes);assert(B===sequential,'four simultaneous vs successive');commutation++;
   let reverse=M;for(let w of writes.slice().reverse())reverse=m.batch(reverse,[w]);assert(reverse===B,'order independence');commutation++;
   M=B;for(let i of sel)reference[i]^=1;transactions++;
   for(let i=0;i<m.N;i++){assert(m.read(M,...m.restore(i))===reference[i],'dense isolation');readbacks++}
  }
  let denied=false;try{let s=m.restore(0);m.batch(M,[[s[0],s[1],0],[s[0],s[1],1]])}catch(e){denied=e.message==='duplicate destination'}assert(denied,'conflict rejection');
  assert(m.tick(m.mask)===m.mask&&m.tick(0n)===0n&&m.tick(M,30)===M,'full state invariants');
  if(edge){assert(m.fiberAdvance(M,3)===M&&m.tick(m.fiberAdvance(M))===m.fiberAdvance(m.tick(M)),'commuting independent shift')}
  reports.push({edge,positions:m.N,lanes:m.lanes,bijection,oneHot,transport,fiberChecks,readbacks,transactions,commutation,retention,denied});
 }
 return reports;
}
if(require.main===module)console.log(JSON.stringify(verifyDistributed(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_fiber_address.js").nativeFiber),null,2));
module.exports={distributedMemory,verifyDistributed};
