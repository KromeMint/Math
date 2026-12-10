"use strict";
function nativeGeometry(ode){
 const g=ode(),{Z,O,INV,I,add,sub,mul,sg,le,abs,pow,step,assert}=g;
 const neg=a=>sub(Z,a),min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a;
 const sum=a=>a.reduce(add,Z),exact=a=>[a,a],iadd=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],isub=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])];
 const imul=(a,b)=>{let p=a.flatMap(x=>b.map(y=>mul(x,y)));return [p.reduce(min),p.reduce(max)]};
 const sq=a=>{let p=mul(a[0],a[0]),q=mul(a[1],a[1]);return [le(a[0],Z)&&le(Z,a[1])?Z:min(p,q),max(p,q)]};
 const isum=a=>a.reduce(iadd,exact(Z)),box=(x,r)=>x.map(v=>[sub(v,r),add(v,r)]);
 function grid(p){let w=pow(INV,p),point=k=>mul(I(k),w);
  function bracket(pred){let a=0n,b=1n;while(pred(point(b)))b*=2n;while(b-a>1n){let m=(a+b)/2n;if(pred(point(m)))a=m;else b=m}return [point(a),point(b)]}
  function root(a){assert(sg(a[1])>=0,'sqrt domain');let x=max(Z,a[0]);return [bracket(t=>le(mul(t,t),x))[0],bracket(t=>le(mul(t,t),a[1]))[1]]}
  function div(a,b){assert(sg(a[0])>=0&&sg(b[0])>0,'ratio domain');return [bracket(t=>le(mul(t,b[1]),a[0]))[0],bracket(t=>le(mul(t,b[0]),a[1]))[1]]}
  return {root,div};
 }
 function evalF(F,X){return F.map(row=>isum(row.map(([c,ix])=>ix.reduce((v,j)=>imul(v,X[j]),exact(c)))))}
 function derivative(F){return F.map(row=>Array.from({length:F.length},(_,j)=>row.flatMap(([c,ix])=>ix.flatMap((k,l)=>k===j?[[c,ix.filter((_,m)=>m!==l)]]:[]))))}
 function augment(F,coords){
  let pairs=[];for(let a=0;a<coords.length;a++)for(let b=a+1;b<coords.length;b++)pairs.push([coords[a],coords[b]]);
  let energy=coords.flatMap(i=>F[i].flatMap(([c,x])=>F[i].map(([d,y])=>[mul(c,d),[...x,...y]])));
  let areas=pairs.map(([i,j])=>[...F[j].map(([c,x])=>[c,[i,...x]]),...F[i].map(([c,x])=>[neg(c),[j,...x]])]);
  return {rows:[...F,energy,...areas],pairs};
 }
 function measure(F,x,coords,steps,R,N,p){
  let {rows,pairs}=augment(F,coords),d=x.length,r=Z,length=exact(Z),areas=pairs.map(()=>exact(Z)),g0=grid(p),cancellations=0;
  for(let h of steps){
   let old=box(x,r),s=step(rows,[...x,...Array(1+pairs.length).fill(Z)],r,h,R,N,p);
   let y=s.center.slice(0,d),b=box(y,s.radius),q=isum(coords.map(i=>sq(isub(b[i],old[i]))));
   let chord=g0.root(q),e=[max(Z,sub(s.center[d],s.radius)),add(s.center[d],s.radius)];
   let upper=g0.root(imul(exact(h),e))[1];
   assert(le(chord[0],upper),'length bounds inconsistent');
   length=iadd(length,[chord[0],upper]);
   for(let i=0;i<pairs.length;i++)areas[i]=iadd(areas[i],[sub(s.center[d+1+i],s.radius),add(s.center[d+1+i],s.radius)]);
   x=y;r=s.radius;cancellations+=s.zeroChecks;
  }
  return {center:x,radius:r,length,doubleAreas:areas,pairs,cancellations};
 }
 function curvatureSquared(F,x,r,coords,p){
  let X=box(x,r),V=evalF(F,X),DF=derivative(F),A=DF.map(row=>isum(row.map((f,j)=>imul(evalF([f],X)[0],V[j]))));
  let v=coords.map(i=>V[i]),a=coords.map(i=>A[i]),q=isum(v.map(sq));
  if(sg(q[0])<=0)return {status:sg(q[1])===0?'stationary':'unresolved speed'};
  let terms=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++)terms.push(sq(isub(imul(v[i],a[j]),imul(v[j],a[i]))));
  return {status:'certified',interval:grid(p).div(isum(terms),imul(imul(q,q),q))};
 }
 return {...g,measure,curvatureSquared};
}
function verify(ode){
 const g=nativeGeometry(ode),{Z,O,INV,I,add,sub,mul,le,pow,assert,measure,curvatureSquared}=g;
 const h=pow(INV,8),S=10n**120n;let a=0n,b=3n*S;while(b-a>1n){let m=(a+b)/2n;if(m*m<=5n*S*S)a=m;else b=m}
 const num=x=>Number(2n*x[0]*S+x[1]*(S+a))/Number(2n*S),T=mul(I(8),h),t=num(T);
 const term=(c,...ix)=>[I(c),ix],inIv=(iv,x)=>le(iv[0],x)&&le(x,iv[1]),near=(iv,x)=>num(iv[0])-1e-12<=x&&x<=num(iv[1])+1e-12;
 const cases=[
 {name:'line',F:[[term(3)],[term(4)]],x:[Z,Z],coords:[0,1],length:5*t,curv:0,area:0,exactL:mul(I(5),T),exactA:Z},
 {name:'stationary',F:[[],[]],x:[Z,Z],coords:[0,1],length:0,curv:null,area:0,exactL:Z,exactA:Z},
 {name:'circle',F:[[term(-1,1)],[term(1,0)]],x:[O,Z],coords:[0,1],length:t,curv:1,area:t,exactL:T,exactA:T,exactK:O},
 {name:'parabola',F:[[term(1)],[term(2,0)]],x:[Z,Z],coords:[0,1],length:t*Math.sqrt(1+4*t*t)/2+Math.asinh(2*t)/4,curv:4/(1+4*t*t)**3,area:t**3/3,areaNumerator:pow(T,3),areaDenominator:I(3)},
 {name:'reversal',F:[[term(1)],[term(2,0)]],x:[sub(Z,mul(I(4),h)),pow(mul(I(4),h),2)],coords:[1],length:t*t/2,curv:0,exactL:mul(I(32),pow(h,2))},
 {name:'quaternion',F:[[term(-1,1),term(-1,2)],[term(1,0),term(-1,3)],[term(1,0),term(-1,3)],[term(1,1),term(1,2)]],x:[O,Z,Z,Z],coords:[0,1,2,3],length:Math.SQRT2*t,curv:2,exactK:I(2)}
 ];
 let numerical=0,exact=0,cancellations=0,steps=0,out=[];
 for(let c of cases){let row={name:c.name};for(let refine of [false,true]){
  let hs=Array.from({length:8},()=>refine?[mul(h,INV),mul(h,pow(INV,2))]:[h]).flat();
  let r=measure(c.F,c.x,c.coords,hs,O,refine?12:8,refine?96:64);
  steps+=hs.length;cancellations+=r.cancellations;
  assert(near(r.length,c.length),c.name+' length');numerical++;
  if(c.exactL){assert(inIv(r.length,c.exactL),c.name+' exact length');exact++}
  if(c.area!==undefined){assert(near(r.doubleAreas[0],c.area),c.name+' area');numerical++}
  if(c.exactA){assert(inIv(r.doubleAreas[0],c.exactA),c.name+' exact area');exact++}
  if(c.areaNumerator){let iv=r.doubleAreas[0].map(x=>mul(x,c.areaDenominator));assert(inIv(iv,c.areaNumerator),'exact parabola area');exact++}
  if(c.name==='quaternion'){let idx=r.pairs.findIndex(([i,j])=>i===1&&j===2);assert(inIv(r.doubleAreas[idx],Z),'quaternion symmetric area');exact++}
  let k=curvatureSquared(c.F,r.center,r.radius,c.coords,refine?96:64);
  if(c.curv===null){assert(k.status==='stationary','stationary curvature');exact++}
  else{assert(k.status==='certified'&&near(k.interval,c.curv),c.name+' curvature');numerical++;if(c.exactK){assert(inIv(k.interval,c.exactK),'exact curvature');exact++}}
  row[refine?'refined':'base']={length:r.length.map(num),lengthWidth:num(sub(r.length[1],r.length[0])),radius:num(r.radius),curvature:k.interval?k.interval.map(num):k.status,doubleArea:r.doubleAreas[0]?.map(num)};
 }out.push(row)}
 // Explicitly test uncertain speed: a box around a possible reversal.
 let k=curvatureSquared([[term(1,0)]],[Z],O,[0],64);assert(k.status==='unresolved speed','uncertain speed must not divide');exact++;
 return {numerical,exact,cancellations,steps,time:t,results:out};
}
if(require.main===module)console.log(JSON.stringify(verify(require("./golden_native_differential.js").nativeODE),null,2));
module.exports={nativeGeometry,verify};
