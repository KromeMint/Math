"use strict";
function boundedMemory(ode,phase,memory){
 const g=memory(ode,phase),{Z,O,PHI,INV,I,add,sub,mul,neg,eq,dot,dp,conj,same,pow,sg,assert,frame,store,read,carry,transport,pure}=g;
 const abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b;
 function code(n,k=7){assert(Number.isInteger(n)&&n>=0&&n<30,'phase range');let e=n%15-k,x=pow(e>=0?PHI:INV,Math.abs(e));return n>=15?neg(x):x}
 function decode(x,k=7){for(let i=0;i<30;i++)if(eq(x,code(i,k)))return i;throw Error('invalid phase code')}
 function fit(x,W){let m=1n<<BigInt(W-1);return x>=-m&&x<m}
 function width(x){let w=1;while(!fit(x,w)||!fit(-x,w))w++;return w}
 function bounds(E,k){
  let vals=Array.from({length:15},(_,n)=>code(n,k));
  return Array.from({length:4},(_,i)=>[0,1].map(c=>E.reduce((s,e)=>s+vals.reduce((m,v)=>max(m,abs(mul(e[i],v)[c])),0n),0n)));
 }
 function valid(M,E,k){return E.every((_,i)=>{try{decode(read(M,E,i),k);return true}catch(e){return false}})}
 function transact(M,E,mask,values,W=8,k=7,advance=false){
  // exact wide candidate computation; single atomic commit or hold.
  if(!M.every(x=>x.every(a=>fit(a,W)))||!valid(M,E,k))return {M,error:'state'};
  let P=M;
  try{
   for(let j=0;j<4;j++)if(mask>>j&1)P=g.write(P,E,j,code(values[j],k));
   if(advance)P=transport(P);
  }catch(e){return {M,error:'input'}}
  if(!P.every(x=>x.every(a=>fit(a,W))))return {M,error:'overflow'};
  return {M:P,error:null};
 }
 return {...g,code,decode,fit,width,bounds,transact};
}
function verifyBounded(ode,phase,memory){
 const g=boundedMemory(ode,phase,memory),{Z,I,eq,dot,neg,dp,pure,vertices,frame,store,read,transport,carry,code,decode,width,bounds,fit,transact,same,assert}=g;
 const V=vertices(),U=V.filter(pure),max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x;
 let maxima=Array(15).fill(0n),frames=0,checks=0,witnesses=[],worst=null;
 for(let q of V)for(let u of U)for(let v of U)if(eq(dot(u,v),Z)){
  let E=frame(q,u,v);
  for(let k=0;k<15;k++){let b=bounds(E,k).flat().reduce(max);if(b>maxima[k]){maxima[k]=b;if(k===7)worst={q,u,v,E,b}}}
  frames++;
 }
 let best=maxima.reduce((a,b)=>a<b?a:b),shift=maxima.indexOf(best),W=width(best);
 for(let q of V)for(let u of U)for(let v of U)if(eq(dot(u,v),Z)){
  let E=frame(q,u,v),F=frame(...carry(q,u,v)),b=bounds(E,shift);
  for(let i=0;i<4;i++)for(let c=0;c<2;c++){
   let a=E.map(e=>Array.from({length:30},(_,j)=>j).reduce((m,j)=>g.mul(e[i],code(j,shift))[c]>g.mul(e[i],code(m,shift))[c]?j:m,0));
   let M=store(E,a.map(n=>code(n,shift)));assert(M[i][c]===b[i][c]&&M.every(x=>x.every(z=>fit(z,W))),'tight bound witness');checks++;
   let next=transact(M,E,0,[],W,shift,true);assert(!next.error&&same(next.M,transport(M))&&F.every((_,j)=>decode(read(next.M,F,j),shift)===a[j]),'extreme transport');checks++;
  }
 }
 let sequences=0,readbacks=0,overflow=0,badInput=0;let seed=77n;const rnd=n=>{seed=(1664525n*seed+1013904223n)%4294967296n;return Number(seed%BigInt(n))};
 for(let i=0;i<120;i++){let q=V[i],u=U[i%30],vs=U.filter(v=>eq(dot(u,v),Z)),v=vs[i%vs.length],E=frame(q,u,v),a=Array.from({length:4},()=>rnd(30)),M=store(E,a.map(x=>code(x,shift)));
  for(let t=0;t<60;t++){let mask=rnd(16),vals=Array.from({length:4},()=>rnd(30)),advance=t%3!==0,r=transact(M,E,mask,vals,W,shift,advance);assert(!r.error,'valid transaction rejected');M=r.M;for(let j=0;j<4;j++)if(mask>>j&1)a[j]=vals[j];if(advance){[q,u,v]=carry(q,u,v);E=frame(q,u,v)}
   for(let j=0;j<4;j++){assert(decode(read(M,E,j),shift)===a[j],'bounded readback');readbacks++}sequences++;
  }
  let r=transact(M,E,1,[30],W,shift,false);assert(r.error==='input'&&same(r.M,M),'invalid atomic hold');badInput++;
 }
 // Deliberately narrower register: find a legal starting value and a legal write that exceeds it.
 for(let q of V){let E=frame(q,U[0],U.find(v=>eq(dot(U[0],v),Z))),M=store(E,Array(4).fill(code(shift,shift)));if(!M.every(x=>x.every(z=>fit(z,W-1))))continue;
  for(let j=0;j<4;j++){let r=transact(M,E,1<<j,Array(4).fill(shift===0?14:0),W-1,shift,false);if(r.error==='overflow'){assert(same(r.M,M),'overflow atomic hold');overflow++}}
  let vals=Array(4).fill(0);for(let i=0;i<4;i++)for(let c=0;c<2;c++){vals=E.map(e=>Array.from({length:30},(_,j)=>j).reduce((m,j)=>g.mul(e[i],code(j,shift))[c]>g.mul(e[i],code(m,shift))[c]?j:m,0));let r=transact(M,E,15,vals,W-1,shift,false);if(r.error==='overflow'){assert(same(r.M,M),'overflow atomic hold');overflow++}}
 }
 assert(overflow>0,'no overflow witness');
 return {frames,maxima:maxima.map(String),shift,W,originalWidth:width(maxima[0]),checks,sequences,readbacks,overflow,badInput};
}
if(require.main===module)console.log(JSON.stringify(verifyBounded(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase,require("./golden_native_geometric_memory.js").geometricMemory),null,2));
module.exports={boundedMemory,verifyBounded};
