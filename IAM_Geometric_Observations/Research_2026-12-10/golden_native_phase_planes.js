"use strict";
function planeAudit(ode,phase){
 const g=phase(ode),{Z,O,I,PHI,add,sub,mul,neg,eq,dot,ham,anchor,vertices,family,decode,assert}=g;
 // Exact radical basis 1,u,v,uv; u^2=3-phi, v^2=3.
 const R=[sub(I(3),PHI),I(3)],zero=[Z,Z,Z,Z],one=[O,Z,Z,Z],U=[Z,O,Z,Z],V=[Z,Z,O,Z],C=[Z,Z,Z,O];
 const emb=x=>[x,Z,Z,Z],plus=(x,y)=>x.map((v,i)=>add(v,y[i])),minus=x=>x.map(neg),equal=(x,y)=>x.every((v,i)=>eq(v,y[i]));
 function product(x,y){let z=zero.slice();for(let i=0;i<4;i++)for(let j=0;j<4;j++){let t=mul(x[i],y[j]);if(i&j&1)t=mul(t,R[0]);if(i&j&2)t=mul(t,R[1]);z[i^j]=add(z[i^j],t)}return z}
 const scale=(x,t)=>product(x,emb(t)),sum=x=>x.reduce(plus,zero);
 const cmul=([a,b],[c,d])=>[plus(product(a,c),minus(product(b,d))),plus(product(a,d),product(b,c))];
 const cj=([a,b])=>[a,minus(b)],cp=(a,n)=>{let r=[one,zero];while(n){if(n&1)r=cmul(r,a);n>>=1;if(n)a=cmul(a,a)}return r};
 const pow=(a,n)=>{let r=one;while(n){if(n&1)r=product(r,a);n>>=1;if(n)a=product(a,a)}return r};
 const cdot=(a,b)=>sum(a.map((v,i)=>product(v,emb(b[i]))));
 const hamLeft=(a,x)=>{let out=[];for(let k=0;k<4;k++){let e=Array.from({length:4},(_,j)=>j===k?O:Z);out.push(ham(a,e))}return Array.from({length:4},(_,j)=>sum(x.map((v,k)=>scale(v,out[k][j]))))};
 function observation(r,q,s){
  let K=ham(ham(g.a,r),g.b),w=r.map((v,i)=>plus(scale(C,v),emb(s===1?K[i]:neg(K[i]))));
  let D=product(U,cdot(w,r)),N=[product(U,cdot(w,q)),cdot(hamLeft(g.a,w),q)];
  assert(!equal(D,zero),'zero plane radius');return {N,D};
 }
 function isRatio(N,D,P,E){return N.every((x,i)=>equal(product(x,E),product(P[i],D)))}
 // complex e^(i alpha5) and e^(i alpha6), represented as numerator/2.
 const f5=[emb(neg(PHI)),U],f6=[one,V];
 const gen=cmul(cp(f5,3),cp(cj(f6),7)),gd=emb(I(1024)); // denominator 2^10.
 let phaseChecks=0,unitChecks=0,masterChecks=0;
 for(let q of vertices()){
  const {clock,tick:n}=decode(q),r=anchor(clock);
  const P=observation(r,q,1),M=observation(r,q,-1);
  const f=cp(f5,n%5),h=cp(f6,n%6),den=emb(I(2n**BigInt(n%5+n%6)));
  assert(isRatio(P.N,P.D,cmul(f,cj(h)),den),'7-mode phase');assert(isRatio(M.N,M.D,cmul(f,h),den),'17-mode phase');phaseChecks+=2;
  for(let {N,D} of [P,M]){assert(equal(plus(product(N[0],N[0]),product(N[1],N[1])),product(D,D)),'unit complex phase');unitChecks++}
  const master=cmul(cp(P.N,5),cp(cj(M.N),2)),masterD=product(pow(P.D,5),pow(M.D,2));
  assert(isRatio(master,masterD,cp(gen,n),pow(gd,n)),'Bezout master phase');masterChecks++;
 }
 return {phaseChecks,unitChecks,masterChecks};
}
if(require.main===module)console.log(JSON.stringify(planeAudit(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={planeAudit};
