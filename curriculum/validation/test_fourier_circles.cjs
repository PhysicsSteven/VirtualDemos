'use strict';
/* Fourier Circles (2026-12-26): the discrete Fourier transform of an outline, the chain of circles that redraws it, the three
   sine series, Otsu's threshold and the outline tracer for imported pictures. */
const assert=require('node:assert/strict'),{core}=require('./demo_source.cjs');
let n=0;const test=(name,fn)=>{fn();n++;console.log('PASS',name);};
const close=(a,b,r=1e-9,abs=1e-12)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=abs+r*Math.abs(b),`expected ${b}, got ${a}`);
const w=core('fourier-circles','FC_N,fcShape,fcResample,fcDft,fcPick,fcEval,fcMiss,fcWaveB,fcWaveF,fcWaveTerms,fcWaveSum,fcOtsu,fcTrace');

test('a circle of radius R traced once counterclockwise is one term, c1 = R e^(iφ), plus its center',()=>{
 const N=64,R=0.7,ph=0.4,cx=0.2,cy=-0.1,p=[];
 for(let j=0;j<N;j++){const a=2*Math.PI*j/N+ph;p.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}
 const c=w.fcDft(p),by=new Map(c.map((t)=>[t.n,t]));
 assert.equal(c.length,N);assert.equal(c[0].n,-N/2);assert.equal(c[N-1].n,N/2-1);
 close(by.get(0).re,cx,0,1e-12);close(by.get(0).im,cy,0,1e-12);
 close(by.get(1).r,R,0,1e-12);close(by.get(1).ph,ph,0,1e-12);
 for(const t of c)if(t.n!==0&&t.n!==1)close(t.r,0,0,1e-12);
 /* clockwise: the same circle lands on n = −1 */
 const q=p.map(([x,y])=>[x,2*cy-y]),d=w.fcDft(q).find((t)=>t.n===-1);close(d.r,R,0,1e-12);
});

test('every one of the N circles passes exactly through every sample, and Parseval holds',()=>{
 const pts=w.fcResample(w.fcShape('star'),w.FC_N),c=w.fcDft(pts),c0=c.find((t)=>t.n===0);
 const all=w.fcPick(c,w.FC_N,true);assert.equal(all.length,w.FC_N-1);
 for(const j of [0,17,128,300,511]){const z=w.fcEval([c0.re,c0.im],all,j/w.FC_N);close(z[0],pts[j][0],0,1e-10);close(z[1],pts[j][1],0,1e-10);}
 const m=w.fcMiss([c0.re,c0.im],all,pts);close(m.rms,0,0,1e-10);close(m.worst,0,0,1e-10);
 let e1=0,e2=0;for(const p of pts)e1+=p[0]*p[0]+p[1]*p[1];e1/=pts.length;for(const t of c)e2+=t.r*t.r;close(e2,e1,1e-10);
});

test('resampling spaces the points equally along the outline: a square of side 1.6 has steps of 6.4/N',()=>{
 const pts=w.fcResample(w.fcShape('square'),w.FC_N);
 for(let j=0;j<pts.length;j++){const a=pts[j],b=pts[(j+1)%pts.length];close(Math.hypot(b[0]-a[0],b[1]-a[1]),6.4/w.FC_N,1e-9);}
 /* the square's center is the n = 0 term, and only odd multiples of 4 plus 1 appear: n = 1, −3, 5, −7, … */
 const c=w.fcDft(pts);close(c.find((t)=>t.n===0).r,0,0,1e-12);
 for(const t of c)if(t.r>1e-9)assert.equal(((t.n-1)%4+4)%4,0,`unexpected n = ${t.n}`);
});

test('more circles never miss more when the biggest are kept, and slowest first is the partial sum by |n|',()=>{
 const pts=w.fcResample(w.fcShape('heart'),w.FC_N),c=w.fcDft(pts),z=c.find((t)=>t.n===0),c0=[z.re,z.im];
 let prev=Infinity;for(const K of [1,2,4,8,16,32,64,128,256]){const r=w.fcMiss(c0,w.fcPick(c,K,true),pts).rms;assert(r<=prev+1e-15);prev=r;}
 const s=w.fcPick(c,5,false).map((t)=>t.n);assert.equal(JSON.stringify(s),"[1,-1,2,-2,3]");
 const b=w.fcPick(c,3,true);assert(b[0].r>=b[1].r&&b[1].r>=b[2].r);
 /* with orthogonal terms the RMS miss is the root of the left out power */
 const K=8,used=new Set(w.fcPick(c,K,true).map((t)=>t.n));let rest=0;for(const t of c)if(t.n!==0&&!used.has(t.n))rest+=t.r*t.r;
 close(w.fcMiss(c0,w.fcPick(c,K,true),pts).rms,Math.sqrt(rest),1e-9);
});

test('the sine coefficients are the Fourier integrals of the three waves',()=>{
 for(const kind of ['square','saw','tri'])for(const k of [1,2,3,4,5,9]){
  const M=200000;let s=0;for(let i=0;i<M;i++){const t=2*Math.PI*(i+0.5)/M;s+=w.fcWaveF(kind,t)*Math.sin(k*t);}
  close(w.fcWaveB(kind,k),s*2/M,0,2e-5);
 }
 close(w.fcWaveB('square',3),4/(3*Math.PI));close(w.fcWaveB('tri',3),-8/(9*Math.PI*Math.PI));close(w.fcWaveB('saw',2),-1/Math.PI);
 assert.equal(w.fcWaveTerms('square',4).map((t)=>t.k).join(),"1,3,5,7");
 assert.equal(w.fcWaveTerms('saw',4).map((t)=>t.k).join(),"1,2,3,4");
});

test('the partial sums converge: triangle peak to 1, sawtooth to t/π, and the square wave overshoots by the Gibbs constant',()=>{
 /* 400 odd terms leave a tail of (8/π²) Σ 1/k² over odd k > 799, about 5e−4 */
 close(w.fcWaveSum(w.fcWaveTerms('tri',400),Math.PI/2),1,0,6e-4);
 close(w.fcWaveSum(w.fcWaveTerms('saw',4000),1),1/Math.PI,0,1e-3);
 /* largest value of the square wave partial sum: tends to (2/π) Si(π) = 1.178980 as the terms grow */
 const tm=w.fcWaveTerms('square',400);let mx=0;for(let i=1;i<20000;i++){const v=w.fcWaveSum(tm,Math.PI*i/20000/20);if(v>mx)mx=v;}
 close(mx,1.178980,0,5e-4);
});

test("Otsu's threshold splits two brightness groups, and the tracer walks once around the largest shape",()=>{
 const lum=new Uint8Array(1000);for(let i=0;i<1000;i++)lum[i]=i<300?40:200;const t=w.fcOtsu(lum);assert(t>=40&&t<200,`threshold ${t}`);
 /* a 10 × 6 filled rectangle and a smaller blob: the outline is the rectangle's 28 edge pixels, each one step from the next */
 const W=30,H=20,m=new Uint8Array(W*H);for(let y=3;y<9;y++)for(let x=5;x<15;x++)m[y*W+x]=1;for(let y=14;y<17;y++)for(let x=20;x<23;x++)m[y*W+x]=1;
 const o=w.fcTrace(m,W,H);assert.equal(o.length,28);
 const key=new Set(o.map((p)=>p.join(',')));assert.equal(key.size,28);
 for(let i=0;i<o.length;i++){const a=o[i],b=o[(i+1)%o.length];assert(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1]))===1);}
 for(const [x,y] of o)assert(x===5||x===14||y===3||y===8);
 /* a shape with a one pixel neck (two squares touching at a corner pixel) is walked all the way round, not cut short */
 const m2=new Uint8Array(W*H);for(let y=2;y<6;y++)for(let x=2;x<6;x++)m2[y*W+x]=1;for(let x=6;x<9;x++)m2[3*W+x]=1;for(let y=1;y<7;y++)for(let x=9;x<15;x++)m2[y*W+x]=1;
 const o2=w.fcTrace(m2,W,H),xs=o2.map((p)=>p[0]);assert(Math.max(...xs)===14&&Math.min(...xs)===2);
 assert.equal(w.fcTrace(new Uint8Array(W*H),W,H).length,0);
});

console.log(`${n} tests passed`);
