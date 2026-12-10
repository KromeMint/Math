"use strict";
function nativePhase(ode){
 const g=ode(),{Z,O,PHI,INV,I,add,sub,mul,sg,le,assert}=g;
 const neg=x=>sub(Z,x),sum=x=>x.reduce(add,Z),eq=(a,b)=>sg(sub(a,b))===0,dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm2=x=>dot(x,x);
 const ROWS=[[[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],[[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],[[0,2,1],[1,3,-1],[2,0,1],[3,1,1]],[[0,3,1],[1,2,1],[2,1,-1],[3,0,1]]];
 const ham=(a,b)=>ROWS.map(row=>sum(row.map(([i,j,s])=>s===1?mul(a[i],b[j]):neg(mul(a[i],b[j])))));
 const conj=q=>q.map((v,i)=>i?neg(v):v),same=(a,b)=>a.every((x,i)=>eq(x,b[i]));
 const dp=(a,b)=>ham(a,b).map(v=>{assert(v[0]%2n===0n&&v[1]%2n===0n,'doubled parity');return [v[0]/2n,v[1]/2n]});
 const a=[Z,Z,O,INV],b=[Z,O,O,O],g5=[neg(PHI),Z,O,INV],g6=[O,O,O,O],id=[I(2),Z,Z,Z];
 const anchor=k=>Array.from({length:4},(_,i)=>i===k?I(-2):Z);
 const chi=q=>dot(q,ham(ham(a,q),b));
 function family(q){const c=chi(q);
  if(eq(c,mul(I(-4),PHI)))return 0;if(eq(c,mul(I(4),PHI)))return 1;
  if(eq(c,add(I(-8),mul(I(4),PHI))))return 2;if(eq(c,sub(I(8),mul(I(4),PHI))))return 3;
  throw Error('not a native clock invariant');
 }
 function pwr(q,n){let r=id;while(n){if(n&1)r=dp(r,q);n>>=1;if(n)q=dp(q,q)}return r}
 function phase(r,n){n=Number((BigInt(n)%30n+30n)%30n);return dp(dp(pwr(g5,n%5),r),pwr(g6,n%6))}
 function obs(q){return [ham(ham(q,b),conj(q)),ham(ham(conj(q),a),q)]}
 function compare(axis,u,v){let A=norm2(axis),B=sub(mul(A,norm2(u)),mul(dot(axis,u),dot(axis,u))),C=sub(mul(A,dot(u,v)),mul(dot(axis,u),dot(axis,v))),s=sg(dot(axis,ham(u,v)));
  assert(sg(B)>0,'degenerate phase observation');return {B,C,s}}
 function five({B,C,s}){if(eq(C,B)&&s===0)return 0;
  if(eq(mul(I(2),C),mul(INV,B))&&s!==0)return s<0?1:4;
  if(eq(mul(I(2),C),mul(neg(PHI),B))&&s!==0)return s<0?2:3;
  throw Error('not a fivefold phase')}
 function three({B,C,s}){if(eq(C,B)&&s===0)return 0;if(eq(mul(I(2),C),neg(B))&&s!==0)return s<0?1:2;throw Error('not a threefold phase')}
 function relative(r,q){
  assert(family(r)===family(q),'different clocks');let [u,v]=obs(r),[U,V]=obs(q);
  let f=five(compare(a,u,U)),t=three(compare(b,v,V)),n=(6*f+10*t)%15,p=phase(r,n),s=dot(p,q);
  assert(eq(s,I(4))||eq(s,I(-4)),'not an antipodal lift');
  let tick=n+(sg(s)<0?15:0);return {f,t,tick};
 }
 function decode(q){let clock=family(q),r=anchor(clock);return {clock,...relative(r,q)}}
 function vertices(){let V=[],perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(v=>[x,...v]));
  for(let i=0;i<4;i++)for(let s of [-2,2])V.push(Array.from({length:4},(_,j)=>i===j?I(s):Z));
  for(let m=0;m<16;m++)V.push(Array.from({length:4},(_,j)=>I(m>>j&1?1:-1)));
  for(let p of perm([0,1,2,3])){let k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])k++;if(k%2)continue;for(let m=0;m<8;m++){let a=[Z,O,PHI,INV].map((v,i)=>i&&!(m>>(i-1)&1)?neg(v):v);V.push(p.map(i=>a[i]))}}
  assert(V.length===120,'vertex census');return V}
 return {...g,neg,eq,dot,norm2,ham,conj,same,dp,anchor,chi,family,phase,relative,decode,vertices,obs,compare,a,b,g5,g6};
}
function verify(ode){
 const g=nativePhase(ode),{I,Z,PHI,INV,add,mul,neg,eq,sg,dot,norm2,ham,dp,anchor,chi,family,phase,relative,decode,vertices,obs,compare,a,b,g5,g6,same,assert}=g;
 const key=q=>q.map(x=>x.join(',')).join(';'),V=vertices(),S=new Set(V.map(key)),visited=new Set();assert(S.size===120,'distinct vertices');
 let rows=[],absolute=0,relativeCount=0,antipodal=0,huge=0,observations=0,offClock=0;
 for(let c=0;c<4;c++){let r=anchor(c),q=r,orbit=[];
  for(let n=0;n<30;n++){assert(S.has(key(q))&&!visited.has(key(q)),'orbit distinct');visited.add(key(q));orbit.push(q);
   let d=decode(q);assert(d.clock===c&&d.tick===n&&d.f===n%5&&d.t===n%3,'absolute decode');assert(same(phase(r,d.tick),q),'absolute reconstruction');absolute++;
   assert(decode(q.map(neg)).tick===(n+15)%30,'antipodal');antipodal++;
   let hugeN=(2n**1024n)*30n+BigInt(n);assert(same(phase(r,hugeN),q)&&same(phase(r,-hugeN),phase(r,-n)),'large signed phase');huge+=2;
   let [u,v]=obs(r),[U,V]=obs(q);assert(sg(compare(a,u,U).B)>0&&sg(compare(b,v,V).B)>0,'nonzero observation');observations+=2;
   q=dp(dp(g5,q),g6);
  }
  assert(same(q,r),'return');
  for(let i=0;i<30;i++)for(let j=0;j<30;j++){let d=relative(orbit[i],orbit[j]);assert(d.tick===(j-i+30)%30,'relative decode');assert(same(phase(orbit[i],d.tick),orbit[j]),'relative reconstruction');relativeCount++}
  rows.push({clock:c,anchor:key(r),chi4:chi(r).map(String),states:orbit.length});
 }
 for(let r of V)for(let q of V)if(family(r)!==family(q)){let reject=false;try{relative(r,q)}catch(e){reject=e.message==='different clocks'}assert(reject,'different clock accepted');offClock++}
 return {absolute,relativeCount,antipodal,huge,observations,offClock,rows};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE),null,2));
module.exports={nativePhase,verify};
