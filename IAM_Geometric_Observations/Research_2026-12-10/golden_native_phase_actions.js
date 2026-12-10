"use strict";
function nativeAddressActions(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,add,sub,mul,neg,eq,dot,norm2,ham,dp,obs,anchor,decode,phase:at,same,assert,g5,g6,a,b}=g;
 const mod=(x,m)=>((x%m)+m)%m;
 function digits(n){n=mod(n,30);return [n%5,n%3,n%2]}
 function tick([f,s,e]){return mod(6*f+10*s+15*e,30)}
 function combine(A,B){return [mod(A[0]+B[0],5),mod(A[1]+B[1],3),mod(A[2]+B[2],2)]}
 function address(q){let d=decode(q);return {clock:d.clock,digits:digits(d.tick)}}
 function restore(x){return at(anchor(x.clock),tick(x.digits))}
 function R(q){
  let V=obs(q)[1],C=ham(V,b);C[0]=Z;
  let n=norm2(C);
  if(eq(n,mul(I(64),mul(INV,INV))))C=C.map(v=>mul(v,PHI));
  else assert(eq(n,I(64)),'non-native orthogonal norm');
  let u=C.map(v=>{assert(v.every(x=>x%4n===0n),'orthogonal coordinate divisibility');return v.map(x=>x/4n)});
  assert(eq(norm2(u),I(4)),'unit orthogonal direction');
  return dp(q,u);
 }
 function orthogonalOffsets(){return Array.from({length:4},(_,c)=>{let r=address(R(anchor(c)));return {clock:r.clock,digits:r.digits,tick:tick(r.digits)}})}
 function move(x,f,s,e){return {clock:x.clock,digits:combine(x.digits,[f,s,e])}}
 function orthogonalAddress(x,offsets){let o=offsets[x.clock];return {clock:o.clock,digits:combine(x.digits,o.digits)}}
 return {...g,mod,digits,tick,combine,address,restore,R,orthogonalOffsets,move,orthogonalAddress};
}
function verify(ode,phase){
 const g=nativeAddressActions(ode,phase),{assert,eq,I,dot,neg,dp,anchor,decode,phase:at,same,vertices,g5,g6,chi,address,restore,R,orthogonalOffsets,move,orthogonalAddress,digits,tick,combine}=g;
 const offsets=orthogonalOffsets();let closure=0,crt=0,action=0,orth=0,commute=0,independent=0;
 const id=x=>x.clock+':'+x.digits.join(',');
 let V=vertices(),addresses=new Set();
 for(let n=0;n<30;n++){assert(tick(digits(n))===n,'CRT bijection');crt++}
 for(let n=0;n<30;n++)for(let m=0;m<30;m++){assert(tick(combine(digits(n),digits(m)))===(n+m)%30,'CRT addition');crt++}
 for(let q of V){
  let x=address(q);addresses.add(id(x));assert(same(restore(x),q),'restore');closure++;
  for(let [y,d] of [[dp(g5,q),[1,0,0]],[dp(q,g6),[0,1,1]],[q.map(neg),[0,0,1]]]){
    assert(id(address(y))===id(move(x,...d))&&same(restore(move(x,...d)),y),'generator action');action++;
  }
  let r=R(q);assert(eq(dot(q,r),I(0))&&same(R(r),q)&&eq(chi(r),neg(chi(q))),'orthogonal invariant');orth+=3;
  assert(id(address(r))===id(orthogonalAddress(x,offsets))&&same(restore(orthogonalAddress(x,offsets)),r),'orthogonal address');orth++;
  for(let [left,right] of [[R(dp(g5,q)),dp(g5,r)],[R(dp(q,g6)),dp(r,g6)],[R(q.map(neg)),r.map(neg)]]){assert(same(left,right),'orthogonal commutation');commute++}
  for(let f=0;f<5;f++)for(let s=0;s<3;s++)for(let e=0;e<2;e++){
    let m=move(x,f,s,e),n=tick([f,s,e]);assert(same(restore(m),at(q,n)),'independent phase advance');independent++;
  }
 }
 assert(addresses.size===120,'full address coverage');
 return {closure,crt,action,orth,commute,independent,offsets};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={nativeAddressActions,verify};
