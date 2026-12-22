// Canvas helpers for painted layers: seeded random numbers, smooth curves, soft copies.
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const layer=(Q,W,H)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.scale(W/Q[0],H/Q[1]);x.lineCap='round';x.lineJoin='round';return x};
export const curve=(x,p,closed)=>{const n=p.length,g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];x.moveTo(p[0][0],p[0][1]);for(let i=0;i<(closed?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);x.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(closed)x.closePath()};
export const ease={linear:x=>x,out:x=>1-(1-x)**3,in:x=>x**3,inout:x=>x<.5?4*x**3:1-(-2*x+2)**3/2,snap:x=>x>=1?1:1-2**(-10*x)};
export const hex=c=>{c=c.replace('#','');if(c.length===3)c=[...c].map(a=>a+a).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255)};
export const lum=c=>{const f=v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
export const contrast=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
