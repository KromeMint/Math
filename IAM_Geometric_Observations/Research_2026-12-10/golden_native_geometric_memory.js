"use strict";
function geometricMemory(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,add,sub,mul,neg,sg,eq,dot,norm2,dp,conj,same,assert,pow,g5,g6}=g;
 const zero=[Z,Z,Z,Z],vadd=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,s)=>a.map(x=>mul(x,s));
 const pure=u=>eq(u[0],Z)&&eq(norm2(u),I(4));
 function frame(q,u,v){
  assert(eq(norm2(q),I(4))&&pure(u)&&pure(v)&&eq(dot(u,v),Z),'invalid memory frame');
  return [q,dp(q,u),dp(q,v),dp(q,dp(u,v))];
 }
 function read(M,E,j){
  assert(Number.isInteger(j)&&j>=0&&j<4,'channel range');let x=dot(M,E[j]);assert(x.every(z=>z%4n===0n),'not a native scalar projection');return x.map(z=>z/4n);
 }
 function store(E,values){assert(values.length===4,'four coefficients');return E.reduce((M,e,j)=>vadd(M,scale(e,values[j])),zero)}
 function write(M,E,j,value){return vadd(M,scale(E[j],sub(value,read(M,E,j))))}
 function writeBatch(M,E,updates){
  let used=new Set(),D=zero;
  for(let [j,value] of updates){assert(!used.has(j),'duplicate simultaneous channel');used.add(j);D=vadd(D,scale(E[j],sub(value,read(M,E,j))))}
  return vadd(M,D);
 }
 function encodePhase(n){
  assert(Number.isInteger(n)&&n>=0&&n<30,'phase range');let k=n%15;let x=pow(PHI,k);return n>=15?neg(x):x;
 }
 function decodePhase(x){
  let s=sg(x);assert(s!==0,'zero not a phase');let y=s<0?neg(x):x,l=0,r=15;
  while(l<r){let m=(l+r)>>1;if(sg(sub(pow(PHI,m),y))<0)l=m+1;else r=m}
  assert(l<15&&eq(pow(PHI,l),y),'not a phase code');return l+(s<0?15:0);
 }
 const transport=M=>dp(dp(g5,M),g6);
 const carry=(q,u,v)=>[transport(q),dp(dp(conj(g6),u),g6),dp(dp(conj(g6),v),g6)];
 return {...g,zero,vadd,scale,pure,frame,read,store,write,writeBatch,encodePhase,decodePhase,transport,carry};
}
function verifyMemory(ode,phase){
 const g=geometricMemory(ode,phase),{Z,O,PHI,INV,I,add,sub,mul,neg,eq,dot,norm2,dp,same,assert,vertices,pure,frame,read,store,write,writeBatch,encodePhase,decodePhase,transport,carry,scale,vadd}=g;
 const V=vertices(),U=V.filter(pure),key=q=>q.map(x=>x.join(',')).join(';'),keys=new Set(V.map(key)),perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(b=>[x,...b])):[[]],orders=perms([0,1,2,3]);
 let frames=0,gram=0,sequential=0,batch=0,transported=0,order=0,norm=0,phaseChecks=0,off=0,collision=0,invalid=0,partial=0;
 for(let q of V)for(let u of U)for(let v of U)if(eq(dot(u,v),Z)){
  let E=frame(q,u,v);assert(E.every(e=>keys.has(key(e))),'native frame closure');
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){assert(eq(dot(E[i],E[j]),I(i===j?4:0)),'orthogonal frame');gram++}
  let a=Array.from({length:4},(_,j)=>encodePhase((frames+7*j)%30)),b=Array.from({length:4},(_,j)=>[BigInt((frames+3*j)%31-15),BigInt((frames+5*j)%19-9)]);
  let initial=store(E,a),M=initial,expect=a.slice();
  for(let j=0;j<4;j++){M=write(M,E,j,b[j]);expect[j]=b[j];for(let k=0;k<4;k++){assert(eq(read(M,E,k),expect[k]),'sequential no interference');sequential++}}
  let P=writeBatch(initial,E,b.map((x,j)=>[j,x]));assert(same(P,M)&&same(P,store(E,b)),'batch vs sequential');batch++;
  for(let k=0;k<4;k++){assert(eq(read(P,E,k),b[k]),'batch read');batch++}
  let Q=writeBatch(initial,E,[[1,b[1]],[3,b[3]]]);for(let k=0;k<4;k++){assert(eq(read(Q,E,k),k%2?b[k]:a[k]),'partial batch');partial++}
  let sum=b.reduce((s,x)=>add(s,mul(x,x)),Z);assert(eq(norm2(P),mul(I(4),sum)),'norm identity');norm++;
  let F=frame(...carry(q,u,v)),C=transport(P);
  for(let k=0;k<4;k++){assert(same(F[k],transport(E[k]))&&eq(read(C,F,k),b[k]),'frame co-transport');transported++}
  if(!keys.has(key(P)))off++;
  if(frames%120===0){
   for(let seq of orders){let X=initial;for(let j of seq)X=write(X,E,j,b[j]);assert(same(X,P),'order independence');order++}
  }
  frames++;
 }
 let E=frame([I(2),Z,Z,Z],[Z,I(2),Z,Z],[Z,Z,I(2),Z]),C=store(E,[O,O,O,O]),F=[O,O,O,O];
 assert(same(C,scale(F,I(2))),'fifth direction dependence');collision++;
 // Two different five-channel payload assignments give exactly the same aggregate.
 let M=store(E,[O,O,O,O]),N=vadd(store(E,[Z,Z,Z,Z]),scale(F,I(2)));assert(same(M,N),'fifth channel collision');collision++;
 for(let j=0;j<4;j++)for(let n=0;n<30;n++){
  let a=[Z,Z,Z,Z];a[j]=encodePhase(n);let X=store(E,a);assert(decodePhase(read(X,E,j))===n,'phase code round trip');phaseChecks++;
 }
 // Four independent phase updates in one aggregate, then four reverse-order replacements.
 let X=store(E,[0,7,18,29].map(encodePhase));X=writeBatch(X,E,[4,13,25,2].map((n,j)=>[j,encodePhase(n)]));
 for(let j=3;j>=0;j--){assert(decodePhase(read(X,E,j))===[4,13,25,2][j],'phase batch');phaseChecks++;X=write(X,E,j,encodePhase([0,7,18,29][j]))}
 for(let j=0;j<4;j++){assert(decodePhase(read(X,E,j))===[0,7,18,29][j],'phase restore');phaseChecks++}
 for(let f of [()=>writeBatch(X,E,[[0,O],[0,PHI]]),()=>frame(E[0],E[1],E[1]),()=>decodePhase(Z),()=>read(X,E,4)]){let failed=false;try{f()}catch(e){failed=true}assert(failed,'invalid operation accepted');invalid++}
 return {frames,gram,sequential,batch,partial,transported,order,norm,phaseChecks,off,collision,invalid};
}
if(require.main===module)console.log(JSON.stringify(verifyMemory(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={geometricMemory,verifyMemory};
