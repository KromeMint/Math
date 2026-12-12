function run(ode,phase){
const g=phase(ode),{vertices,decode,anchor,phase:at,dp,g5,g6,conj,neg,same,Z,eq,assert}=g;
const V=vertices(),U=V.filter(q=>eq(q[0],Z)),key=q=>q.map(x=>x.join(",")).join(";"),idx=q=>{const d=decode(q);return 30*d.clock+d.tick};
let h6=0,h5=0,commute=0,routeActions=0,acrossClock=0,central=0,relative=0;
const fibers=new Set();
for(const q of V){assert(same(dp(q,g6),at(q,25)),"H6 lag");h6++;assert(same(dp(g5,q),at(q,6)),"H5 lag");h5++;assert(same(at(dp(q,g6),1),dp(at(q,1),g6)),"H6 commute");commute++;
fibers.add(Array.from({length:6},(_,i)=>key(at(q,5*i))).sort().join("|"));
for(const u of U){let r=dp(q,u),s=dp(r,u);assert(same(s,q.map(neg)),"two pure steps");central++;assert(same(dp(dp(conj(u),u),q),q),"inverse");relative++;
if(decode(r).clock!==decode(q).clock)acrossClock++;routeActions++;}
}
assert(fibers.size===20,"H6 fibers");
const mask=(1n<<120n)-1n,low=Array.from({length:4},(_,i)=>1n<<BigInt(30*i)).reduce((a,b)=>a|b,0n),top=low<<29n;
const shift=x=>((x&~top)<<1n)|((x&top)>>29n);
let seed=0x98765432123456789n;function rnd(){seed^=seed<<13n;seed^=seed>>7n;seed^=seed<<17n;seed&=mask;return seed}
let reg=rnd(),moving=rnd(),expected=moving,station=Array.from({length:120},(_,i)=>Number(reg>>BigInt(i)&1n)),transit=Array.from({length:120},(_,i)=>Number(moving>>BigInt(i)&1n));let fixedChecks=0,movingChecks=0,writeChecks=0,wrong=0,changes=0;
const get=(x,i)=>Number(x>>BigInt(i)&1n),put=(x,i,v)=>(x&~(1n<<BigInt(i)))|(BigInt(v)<<BigInt(i));
for(let t=1;t<=500000;t++){
 if(t%997===0){let a=Number(rnd()%120n),b=Number(rnd()%120n);reg=put(reg,a,1-get(reg,a));station[a]^=1;moving=put(moving,b,1-get(moving,b));const orig=30*Math.floor(b/30)+(b%30-(t-1)%30+30)%30;transit[orig]^=1;changes+=2;}
 moving=shift(moving);
 if(t%1000===0||t===1||t===15||t===30){for(let i=0;i<120;i++){const j=30*Math.floor(i/30)+(i%30-t%30+30)%30;assert(get(reg,i)===station[i],"fixed");assert(get(moving,i)===transit[j],"moving");fixedChecks++;movingChecks++;if(get(moving,i)!==transit[i])wrong++;}}
}
return {vertices:V.length,H6Fibers:fibers.size,H6LagChecks:h6,H5LagChecks:h5,H6CommutationChecks:commute,pureTwoStepChecks:central,inverseChecks:relative,pureActions:routeActions,crossRepresentativeClockActions:acrossClock,ticks:500000,registeredReadChecks:fixedChecks,transitReadChecks:movingChecks,independentWrites:changes,wrongFixedReadOfMoving:wrong};
}
console.log(JSON.stringify(run(require("../Research_2026-12-10/golden_native_differential.js").nativeODE,require("../Research_2026-12-10/golden_native_phase_address.js").nativePhase),null,2));
