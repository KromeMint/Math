function clockAudit(){
const H=[180,90,60,30,15,6,5,3,2],P=H.map(h=>2*h),mod=(x,m)=>((x%m)+m)%m;
function assert(b,msg){if(!b)throw Error(msg)}
const n=500000,phase=P.map(()=>0);let checks=0;
for(let t=1;t<=n;t++)for(let j=0;j<P.length;j++){phase[j]++;if(phase[j]===P[j])phase[j]=0;assert(phase[j]===t%P[j],"clock "+j+" tick "+t);checks++}
const signatures=new Set(),service=new Set(),pair=new Set(),overlay=new Set();
for(let t=0;t<1080;t++){const r=P.map(p=>t%p),key=r.join(",");signatures.add(key);service.add([t%12,t%10].join(","));pair.add([t%180,t%120].join(","));overlay.add(key+"|"+Math.floor(t/360))}
assert(signatures.size===360&&service.size===60&&pair.size===360&&overlay.size===1080,"signature census");
function crt90_60(a,b){assert(mod(a-b,60)===0,"incompatible");return mod(a+180*mod((b-a)/60,2),360)}
for(let a=0;a<360;a++)for(let b=0;b<360;b++){const d=mod(b-a,360),r=crt90_60(mod(b%180-a%180,180),mod(b%120-a%120,120));assert(r===d,"lag")}
const huge=[500000n,250000n*86400n,4500000000n*86400n,10n**30n+500000n,-500000n];const samples=huge.map(t=>({tick:t.toString(),master360:Number(mod(t,360n)),overlay1080:Number(mod(t,1080n)),clocks:H.map(h=>{let r=Number(mod(t,BigInt(2*h)));return {H:h,signedPhase:r,sign:r<h?"+":"-",local:r%h}}),nativeH30:Number(mod(t,30n)),sheet90:Number(mod(t,90n)),sheet180:Number(mod(t,180n))}));
for(let t=0;t<30;t++){assert(mod(25*t,5)===0&&mod(25*t,6)===t%6,"H6 right");assert(mod(6*t,5)===t%5&&mod(6*t,6)===0,"H5 left")}
return {checks,lagPairs:360*360,distinct360:signatures.size,distinctH5H6:service.size,distinctH90H60:pair.size,distinct1080WithEpoch:overlay.size,samples}
}
function binaryAudit(){
const L=[[0,0,-1,-1],[0,0,-1,-2],[1,1,0,1],[1,2,1,1]],V=[[2,1,0,0,1],[0,0,0,0,-1],[1,0,0,0,0],[1,-1,-1,-1,-1],[0,1,1,2,2]];
const step=x=>{let y=new Uint32Array(20);for(let i=0;i<4;i++)for(let j=0;j<5;j++)for(let a=0;a<4;a++)if(L[i][a]&1)for(let b=0;b<5;b++)if(V[j][b]&1)y[i*5+j]^=x[a*5+b];return y};
const initial=Uint32Array.from({length:20},(_,i)=>1<<i);let x=initial;
const matrix=step(initial);let row=Array.from(matrix);let aug=row.map((r,i)=>[r,1<<i]);for(let j=0;j<20;j++){let k=aug.findIndex((r,i)=>i>=j&&((r[0]>>>j)&1));if(k<0)throw Error("singular");[aug[j],aug[k]]=[aug[k],aug[j]];for(let i=0;i<20;i++)if(i!==j&&((aug[i][0]>>>j)&1)){aug[i][0]^=aug[j][0];aug[i][1]^=aug[j][1]}}
const inverse=aug.map(r=>r[1]),fwd=Array.from(matrix);
const apply=(M,X)=>Uint32Array.from(M,r=>{let a=0;for(let k=0;k<20;k++)if((r>>>k)&1)a^=X[k];return a});
const same=(a,b)=>a.every((v,i)=>v===b[i]);
function pow(M,n){let acc=initial;for(let b=Uint32Array.from(M);n;n=Math.floor(n/2),b=apply(b,b))if(n%2)acc=apply(b,acc);return acc}
for(let t=1;t<=500000;t++){x=apply(fwd,x);if(t%10000===0&&!same(x,pow(fwd,t)))throw Error("binary checkpoint")}
const back=apply(pow(inverse,500000),x);if(!same(back,initial))throw Error("reverse");
return {steps:500000,parallelBasisStates:20,checkpointMatrixEntries:50*400,finalRecoveredEntries:400,allBasisStatesRecovered:true}
}
console.log(JSON.stringify({clocks:clockAudit(),binary:binaryAudit()},null,2));
