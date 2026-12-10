"use strict";
function geometricSelector(ode,phase){
 const g=phase(ode),{Z,O,PHI,INV,I,add,sub,mul,eq,dot,assert}=g;
 // All coordinates are doubled; D=4 times unit inner product.
 function numerator(q,r){let d=dot(q,r),s=mul(d,d);
  return [add(d,I(4)),s,sub(s,I(4)),sub(s,mul(I(4),mul(PHI,PHI))),sub(s,mul(I(4),mul(INV,INV)))].reduce(mul,O)}
 function select(q,r){let a=numerator(q,r);if(eq(a,Z))return 0;if(eq(a,I(122880)))return 1;throw Error('not a native selector value')}
 function edge(q,u,r,v){return select(q,r)*select(u,v)}
 return {...g,numerator,select,edge};
}
function verifySelector(ode,phase){
 const g=geometricSelector(ode,phase),{Z,I,eq,vertices,same,select,edge,assert,dp,g5,g6,conj}=g,V=vertices(),U=V.filter(q=>eq(q[0],Z));
 let vertex=0,fiber=0,covariance=0,edgeChecks=0;
 for(let q of V)for(let r of V){let a=select(q,r);assert(a===Number(same(q,r)),'vertex delta');vertex++;assert(a===select(dp(dp(g5,q),g6),dp(dp(g5,r),g6)),'selector covariance');covariance++}
 for(let u of U)for(let v of U){assert(select(u,v)===Number(same(u,v)),'fiber delta');fiber++}
 // Every edge's diagonal and independent change of each coordinate.
 for(let i=0;i<V.length;i++)for(let j=0;j<U.length;j++){let q=V[i],u=U[j];assert(edge(q,u,q,u)===1&&edge(q,u,V[(i+1)%120],u)===0&&edge(q,u,q,U[(j+1)%30])===0,'edge factorization');edgeChecks+=3}
 return {vertex,fiber,covariance,edgeChecks};
}
if(require.main===module)console.log(JSON.stringify(verifySelector(require("./golden_native_differential.js").nativeODE,require("./golden_native_phase_address.js").nativePhase),null,2));
module.exports={geometricSelector,verifySelector};
