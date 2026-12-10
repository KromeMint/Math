"use strict";
function invariantTransport(ode){
 const g=ode(),{Z,O,PHI,INV,I,add,sub,mul,sg,le,pow,assert}=g;
 const neg=x=>sub(Z,x),sum=a=>a.reduce(add,Z),min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a,eq=(a,b)=>sg(sub(a,b))===0;
 const dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),norm2=a=>dot(a,a),mv=(A,x)=>A.map(row=>dot(row,x));
 function grid(p){
  const w=pow(INV,p),pt=k=>mul(I(k),w);
  function bracket(ok,l,h){while(!ok(l))l*=2n;while(ok(h))h*=2n;while(h-l>1n){let m=l+(h-l)/2n;if(ok(m))l=m;else h=m}return [pt(l),pt(h)]}
  function ratio(a,d){assert(sg(d)>0,'positive denominator');let v=bracket(k=>le(mul(pt(k),d),a),-1n,1n);return eq(mul(v[0],d),a)?[v[0],v[0]]:v}
  function root(a,d=O){assert(sg(a)>=0&&sg(d)>0,'sqrt domain');if(eq(a,Z))return [Z,Z];if(eq(a,d))return [O,O];let v=bracket(k=>le(mul(mul(pt(k),pt(k)),d),a),0n,1n);return eq(mul(mul(v[0],v[0]),d),a)?[v[0],v[0]]:v}
  return {w,ratio,root};
 }
 function lie(F,P){
  let t=new Map();
  for(let [c,ix] of P)for(let j=0;j<ix.length;j++)for(let [d,ys] of F[ix[j]]){
   let k=[...ix.filter((_,n)=>n!==j),...ys].sort((a,b)=>a-b).join(',');
   t.set(k,add(t.get(k)||Z,mul(c,d)));
  }
  return [...t].filter(([_,v])=>sg(v)!==0);
 }
 const skew=A=>A.length>0&&A.every((r,i)=>r.length===A.length&&r.every((v,j)=>eq(add(v,A[j][i]),Z)));
 const linearField=A=>A.map(row=>row.map((c,j)=>[c,[j]]).filter(([c])=>sg(c)!==0));
 const spherePoly=d=>Array.from({length:d},(_,i)=>[O,[i,i]]);
 function skewStep(A,x,delta,h,N,p){
  assert(skew(A)&&A.length===x.length&&sg(delta)>=0&&N>=1,'skew step domain');
  let J=x,H=x,D=1n,G=grid(p);
  for(let k=1;k<=N;k++){J=mv(A,J).map(v=>mul(h,v));D*=BigInt(k);H=H.map((v,i)=>add(mul(I(k),v),J[i]))}
  let Jnext=mv(A,J).map(v=>mul(h,v)),Dn=I(D*BigInt(N+1)),defect=G.root(norm2(Jnext),mul(Dn,Dn))[1];
  let center=[],widths=[];
  for(let v of H){let q=G.ratio(v,I(D));center.push(q[0]);widths.push(sub(q[1],q[0]))}
  let rounding=G.root(norm2(widths))[1];
  return {center,radius:add(add(delta,defect),rounding),defect,rounding};
 }
 function evolveSkew(A,x,h,N,p,count){let delta=Z,defect=Z,rounding=Z;for(let k=0;k<count;k++){let s=skewStep(A,x,delta,h,N,p);x=s.center;delta=s.radius;defect=add(defect,s.defect);rounding=add(rounding,s.rounding)}assert(eq(delta,add(defect,rounding)),'additive budget');return {center:x,radius:delta,defect,rounding}}
 function sq([l,h]){let a=mul(l,l),b=mul(h,h);return [le(l,Z)&&le(Z,h)?Z:min(a,b),max(a,b)]}
 function sphereContract(box,C,p,passes=2){
  let G=grid(p),X=box.map(v=>v.slice());assert(sg(C)>=0,'negative sphere');
  for(let k=0;k<passes;k++)for(let i=0;i<X.length;i++){
   let B=X.filter((_,j)=>j!==i).map(sq),L=max(Z,sub(C,sum(B.map(v=>v[1])))),H=sub(C,sum(B.map(v=>v[0])));
   assert(le(L,H),'empty sphere intersection');let lo=G.root(L)[0],hi=G.root(H)[1];
   let a=max(X[i][0],neg(hi)),b=min(X[i][1],hi);assert(le(a,b),'empty sphere coordinate');
   if(sg(a)>=0)a=max(a,lo);else if(sg(b)<=0)b=min(b,neg(lo));
   assert(le(a,b),'empty signed coordinate');X[i]=[a,b];
  }
  return X;
 }
 function geometricInvariants(A,x){assert(skew(A),'skew required');let v=mv(A,x),a=mv(A,v),S=norm2(v),Q=norm2(a);assert(eq(dot(v,a),Z),'orthogonal velocity and acceleration');return {normSquared:norm2(x),speedSquared:S,accelerationSquared:Q,curvatureNumerator:Q,curvatureDenominator:mul(S,S)}}
 function quaternionGenerator(a,b){
  let [i,j,k]=a,[u,v,w]=b;
  return [[Z,neg(add(i,u)),neg(add(j,v)),neg(add(k,w))],[add(i,u),Z,sub(w,k),sub(j,v)],[add(j,v),sub(k,w),Z,sub(u,i)],[add(k,w),sub(v,j),sub(i,u),Z]];
 }
 return {...g,eq,neg,dot,norm2,lie,skew,linearField,spherePoly,skewStep,evolveSkew,sphereContract,geometricInvariants,quaternionGenerator,grid};
}
function verify(ode){
 const g=invariantTransport(ode),{Z,O,PHI,INV,I,add,sub,mul,neg,le,eq,pow,lie,linearField,spherePoly,skew,evolveSkew,sphereContract,geometricInvariants,quaternionGenerator,assert}=g;
 const S=10n**140n;let l=0n,r=3n*S;while(r-l>1n){let m=(l+r)/2n;if(m*m<=5n*S*S)l=m;else r=m}
 const num=x=>Number(2n*x[0]*S+x[1]*(S+l))/Number(2n*S);
 const term=(c,...ix)=>[I(c),ix],field=[[term(1,1,2)],[term(-2,0,2)],[term(1,0,1)]];
 assert(lie(field,spherePoly(3)).length===0,'Euler norm');assert(lie(field,[term(1,0,0),term(-1,2,2)]).length===0,'Euler second invariant');assert(lie(field,[term(1,0)]).length>0,'false invariant accepted');assert(lie([[term(1,0)],[term(-1,1)]],[term(1,0,1)]).length===0,'bilinear invariant');
 const A=[[Z,I(-1)],[O,Z]],Q=quaternionGenerator([O,Z,Z],[Z,O,Z]),G=quaternionGenerator([Z,O,INV],[O,O,O]);
 for(let M of [A,Q,G])assert(skew(M)&&lie(linearField(M),spherePoly(M.length)).length===0,'norm identity');
 assert(!skew([[O]]),'nonskew accepted');
 let tests=[],numeric=0,exact=0,geom=0,steps=0;const h=pow(INV,6);
 for(let [name,M,x,ref] of [['circle',A,[O,Z],u=>[Math.cos(u),Math.sin(u)]],['quaternion',Q,[O,Z,Z,Z],u=>[Math.cos(u)**2,Math.sin(u)*Math.cos(u),Math.sin(u)*Math.cos(u),Math.sin(u)**2]],['native golden axes',G,[O,Z,Z,Z],u=>{
   let a=Math.hypot(1,num(INV)),b=Math.sqrt(3),c=Math.cos(a*u),s=Math.sin(a*u)/a,d=Math.cos(b*u),v=Math.sin(b*u)/b,k=num(INV);
   return [c*d-s*v*(1+k),c*v+s*v*(1-k),c*v+s*d+s*v*k,c*v+k*s*d-s*v];
 }]]){
  let results={name};for(let [H,count,N,p,label] of [[h,8,12,64,'base'],[h,8,18,96,'refined'],[I(2),1,48,96,'largeStep']]){
   let R=evolveSkew(M,x,H,N,p,count),rr=num(R.radius),expected=ref(count*num(H));steps+=count;
   assert(Math.hypot(...R.center.map((v,i)=>num(v)-expected[i]))<=rr+3e-14,name+' Euclidean ref');numeric++;
   let iv=R.center.map(v=>[sub(v,R.radius),add(v,R.radius)]),X=sphereContract(iv,O,p);
   for(let i=0;i<X.length;i++){assert(le(iv[i][0],X[i][0])&&le(X[i][1],iv[i][1]),'contractor inclusion');exact++;assert(num(X[i][0])-3e-14<=expected[i]&&expected[i]<=num(X[i][1])+3e-14,'contracted ref');numeric++}
   let row={radius:rr,defect:num(R.defect),rounding:num(R.rounding),maxBoxBefore:Math.max(...iv.map(v=>num(sub(v[1],v[0])))),maxBoxAfter:Math.max(...X.map(v=>num(sub(v[1],v[0]))))};
   if(label==='base'){let prior=g.evolve(linearField(M),x,H,O,N,p,count);row.priorInfinityRadius=num(prior.radius)}
   results[label]=row;
  }
  let inv=geometricInvariants(M,x);assert(eq(inv.normSquared,O),'unit norm');geom++;
  if(name!=='native golden axes'){let v=name==='circle'?O:I(2);assert(eq(inv.speedSquared,v),'exact speed');assert(eq(inv.curvatureNumerator,mul(v,inv.curvatureDenominator)),'exact curvature');geom+=2}
  results.speedSquared=num(inv.speedSquared);results.curvatureSquared=num(inv.curvatureNumerator)/num(inv.curvatureDenominator);tests.push(results);
 }
 const w=pow(INV,8),box=[[sub(O,w),add(O,w)],[neg(w),w]],tight=sphereContract(box,O,96);
 assert(le(tight[0][0],O)&&le(O,tight[0][1])&&le(tight[1][0],Z)&&le(Z,tight[1][1]),'exact sphere anchor');exact++;
 assert(eq(tight[0][1],O)&&le(sub(tight[0][1],tight[0][0]),add(mul(w,w),pow(INV,96))),'radial contraction');exact++;
 const stationary=evolveSkew([[Z]],[PHI],I(2),8,96,5);assert(le(sub(stationary.center[0],stationary.radius),PHI)&&le(PHI,add(stationary.center[0],stationary.radius)),'stationary exact');exact++;
 const nonlinear=g.evolve(field,[O,O,Z],pow(INV,8),O,12,80,8),B=nonlinear.center.map(v=>[sub(v,nonlinear.radius),add(v,nonlinear.radius)]),C=sphereContract(B,I(2),80);
 for(let i=0;i<C.length;i++){assert(le(B[i][0],C[i][0])&&le(C[i][1],B[i][1]),'Euler contraction subset');exact++}
 const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(v=>[x,...v]));
 let vertices=[];
 for(let i=0;i<4;i++)for(let s of [-2,2])vertices.push(Array.from({length:4},(_,j)=>j===i?I(s):Z));
 for(let m=0;m<16;m++)vertices.push(Array.from({length:4},(_,j)=>I(m>>j&1?1:-1)));
 for(let p of perm([0,1,2,3])){let k=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(p[i]>p[j])k++;if(k%2)continue;for(let m=0;m<8;m++){let a=[Z,O,PHI,INV].map((v,i)=>i&&!(m>>(i-1)&1)?neg(v):v);vertices.push(p.map(i=>a[i]))}}
 assert(vertices.length===120&&new Set(vertices.map(q=>q.map(v=>v.join(',')).join(';'))).size===120,'vertices');
 let classes=new Map();
 for(let q of vertices){let v=geometricInvariants(G,q);assert(eq(v.normSquared,I(4)),'vertex norm');let key=v.speedSquared.join(',');classes.set(key,(classes.get(key)||0)+1)}
 return {numeric,exact,geom,steps,allVertex:vertices.length,polynomialInvariantChecks:4,linearInvariantChecks:3,tests,axisBox:{before:num(sub(box[0][1],box[0][0])),after:num(sub(tight[0][1],tight[0][0]))},nativeDoubledSpeedClasses:[...classes],nonlinearRadius:num(nonlinear.radius)};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE),null,2));
module.exports={invariantTransport,verify};
