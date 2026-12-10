"use strict";
function nativeArc() {
 const Z=[0n,0n], O=[1n,0n], P=[0n,1n], I=[-1n,1n];
 const int=n=>[BigInt(n),0n];
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const neg=a=>[-a[0],-a[1]], sub=(a,b)=>add(a,neg(b));
 const mul=(a,b)=>[a[0]*b[0]+a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]];
 const sign=a=>{let A=2n*a[0]+a[1],B=a[1],s=x=>x>0n?1:x<0n?-1:0;if(!B)return s(A);if(!A||s(A)===s(B))return s(B);return s(A*A-5n*B*B)*s(A)};
 const le=(a,b)=>sign(sub(a,b))<=0, min=(a,b)=>le(a,b)?a:b, max=(a,b)=>le(a,b)?b:a;
 const pow=(a,n)=>{let r=O;while(n>0){if(n%2)r=mul(r,a);a=mul(a,a);n=Math.floor(n/2)}return r};
 const exact=a=>[a,a], sum=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])], diff=(a,b)=>[sub(a[0],b[1]),sub(a[1],b[0])];
 const scale=(a,b)=>sign(b)>=0?[mul(a[0],b),mul(a[1],b)]:[mul(a[1],b),mul(a[0],b)];
 const square=a=>{let x=mul(a[0],a[0]),y=mul(a[1],a[1]);return [le(a[0],Z)&&le(Z,a[1])?Z:min(x,y),max(x,y)]};
 function grid(p){
  const w=pow(I,p), point=k=>mul(int(k),w);
  // Largest integer k satisfying a monotone predicate, known to have a finite crossing.
  function floor(pred){let l=-1n,h=1n;while(!pred(l))l*=2n;while(pred(h))h*=2n;while(h-l>1n){let m=l+(h-l)/2n;if(pred(m))l=m;else h=m}return l}
  function ratio(a,d){if(sign(d)<=0)throw Error('denominator');let k=floor(j=>le(mul(point(j),d),a));let l=point(k);return [l,le(a,mul(l,d))?l:point(k+1n)]}
  function sqrt(a,d=O){if(sign(a)<0||sign(d)<=0)throw Error('sqrt domain');let l=0n,h=1n;let ok=k=>le(mul(mul(point(k),point(k)),d),a);while(ok(h))h*=2n;while(h-l>1n){let m=(l+h)/2n;if(ok(m))l=m;else h=m}let x=point(l);return [x,le(a,mul(mul(x,x),d))?x:point(h)]}
  return {w,ratio,sqrt};
 }
 function poly(coeffs){return t=>coeffs.map(c=>exact(c.reduceRight((v,k)=>add(mul(v,t),k),Z)))}
 function harmonic(t,g,p,odd){if(!le(mul(t,t),O))throw Error('harmonic needs |t|<=1');let z=neg(mul(t,t)),H=O,T=O,D=1n,n=0;while(le(int(D),pow(P,p+3))){n++;let f=BigInt((2*n+odd)*(2*n+odd-1));T=mul(T,z);H=add(mul(int(f),H),T);D*=f}let lo=g.ratio(sub(H,O),int(D))[0],hi=g.ratio(add(H,O),int(D))[1];return odd?scale([lo,hi],t):[lo,hi]}
 function ellipse(a,b,p){let g=grid(p);return t=>[scale(harmonic(t,g,p,0),a),scale(harmonic(t,g,p,1),b)]}
 function arc(evaluate,a,b,M,depth,p){
  if(!le(a,b)||sign(M)<0||depth<0)throw Error('domain');
  let g=grid(p),count=0,zero=[Z,Z];
  function visit(a,b,A,B,d){
   if(d){let c=add(a,mul(I,sub(b,a))),C=evaluate(c);return sum(visit(a,c,A,C,d-1),visit(c,b,C,B,d-1))}
   count++;let q=zero;for(let j=0;j<A.length;j++)q=sum(q,square(diff(B[j],A[j])));
   let h=sub(b,a),extra=mul(mul(M,M),pow(h,4));
   return [g.sqrt(q[0])[0],g.sqrt(add(mul(int(12),q[1]),extra),int(12))[1]]
  }
  let iv=visit(a,b,evaluate(a),evaluate(b),depth);return {iv,count};
 }
 return {Z,O,P,I,int,add,sub,mul,le,pow,grid,poly,ellipse,arc};
}
function verify() {
 const n=nativeArc(),{Z,O,P,I,int,sub,le,poly,ellipse,arc}=n;
 const phi=(1+Math.sqrt(5))/2,real=x=>Number(x[0])+Number(x[1])*phi;
 // Floating conversion of large cancelling pair coefficients is unstable.
 // Independently evaluate pair via fixed-point sqrt(5) at 100 decimal places.
 const ten=10n**100n; let l=0n,h=3n*ten;
 while(h-l>1n){let m=(l+h)/2n;if(m*m<=5n*ten*ten)l=m;else h=m}
 const asNumber=x=>Number(2n*x[0]*ten+x[1]*(ten+l))/Number(2n*ten);
 const assert=(b,m)=>{if(!b)throw Error(m)};
 const simpson=(f,a,b)=>{let N=32768,d=(b-a)/N,s=f(a)+f(b);for(let j=1;j<N;j++)s+=(j%2?4:2)*f(a+j*d);return s*d/3};
 let cases=[
  ['line',poly([[Z,int(3)],[Z,int(4)]]),Z,O,Z,5,int(5)],
  ['stationary',poly([[P],[O]]),Z,O,Z,0,Z],
  ['turnaround',poly([[Z,Z,O]]),int(-1),O,int(2),2,int(2)],
  ['parabola',poly([[Z,O],[Z,Z,O]]),Z,O,int(2),Math.sqrt(5)/2+Math.asinh(2)/4,null],
  ['asymmetric cubic',poly([[Z,O,int(-1)],[Z,Z,P,n.mul(int(-1),P)]]),Z,O,int(12),simpson(t=>Math.hypot(1-2*t,phi*(2*t-3*t*t)),0,1),null],
  ['circle arc',ellipse(O,O,40),Z,O,O,1,O],
  ['eccentric ellipse arc',ellipse(int(5),O,40),Z,O,int(5),simpson(t=>Math.hypot(5*Math.sin(t),Math.cos(t)),0,1),null],
  ['degenerate ellipse arc',ellipse(O,Z,40),Z,O,O,1-Math.cos(1),null],
  ['four-dimensional harmonic',t=>{let a=ellipse(O,O,40)(t);return [a[0],a[1],a[0],a[1]]},Z,O,int(2),Math.sqrt(2),null]
 ];
 const out=[];let checks=0;
 for(let [name,f,a,b,M,ref,exactRef] of cases){
  let prior=null,first,last;
  for(let depth of [0,4,8]){
   let {iv,count}=arc(f,a,b,M,depth,32);
   assert(le(iv[0],iv[1]),name+' ordered');
   if(exactRef!==null)assert(le(iv[0],exactRef)&&le(exactRef,iv[1]),name+' exact');
   let lo=asNumber(iv[0]),hi=asNumber(iv[1]);
   assert(lo<=ref+1e-10&&ref<=hi+1e-10,name+' reference '+lo+' '+ref+' '+hi);
   if(prior){iv=[le(prior[0],iv[0])?iv[0]:prior[0],le(iv[1],prior[1])?iv[1]:prior[1]];assert(le(iv[0],iv[1]),name+' intersection')}
   prior=iv;let width=asNumber(sub(iv[1],iv[0]));if(depth===0)first=width;
   last={name,segments:count,lower:asNumber(iv[0]),upper:asNumber(iv[1]),width,initialWidth:first};checks++;
  }
  out.push(last);
 }
 return {checks,results:out};
}
if (typeof require !== "undefined" && require.main === module) console.log(JSON.stringify(verify(),null,2));
if (typeof module !== "undefined") module.exports={nativeArc,verify};
