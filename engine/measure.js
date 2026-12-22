// Numbers behind `kit.mjs check`. They catch what eyes skip and know nothing about beauty: look at the frames too.
export async function measure(f,film,own,brand){
 const{F}=f,out={film:{seconds:+F.seconds.toFixed(2),frames:F.total,shots:F.shots.length,bpm:F.bpm,format:F.format,symbol:F.symbol||'twist'},shots:[],titles:[],problems:[],notes:[]},bad=(where,msg,fix)=>out.problems.push({where,msg,fix}),note=(where,msg)=>out.notes.push({where,msg});
 const L=(p,i)=>(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/255,grid=[],seen={},motion=[];let prev=null;
 // the frame as 12 x 12 patches of brightness, for flashing
 const patches=r=>{const g=new Float32Array(144),n=new Float32Array(144);for(let y=0;y<r.h;y++)for(let x=0;x<r.w;x++){const c=Math.min(11,Math.floor(x/r.w*12))+12*Math.min(11,Math.floor(y/r.h*12));g[c]+=L(r.px,(y*r.w+x)*4);n[c]++}return g.map((v,i)=>v/n[i])};
 for(let n=0;n<F.total;n++){const r=f.probe(n);if(f.errors.length)return out;const s=F.shots[r.shot],{w,h,px:p}=r;grid.push({n,g:patches(r)});
  if(prev&&prev.shot===r.shot){let d=0;for(let i=0;i<p.length;i+=4)d+=Math.abs(p[i]-prev.px[i])+Math.abs(p[i+1]-prev.px[i+1])+Math.abs(p[i+2]-prev.px[i+2]);(motion[r.shot]=motion[r.shot]||[]).push(d/(p.length/4*3))}prev=r;
  if(!seen[r.shot]&&n>=s.from+Math.floor(s.n/2)){seen[r.shot]=1;const mean=[0,0,0];let v=0,fine=0,dark=0;for(let i=0;i<p.length;i+=4){mean[0]+=p[i];mean[1]+=p[i+1];mean[2]+=p[i+2]}for(let c=0;c<3;c++)mean[c]/=p.length/4;const m=(.2126*mean[0]+.7152*mean[1]+.0722*mean[2])/255;
   for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4,l=L(p,i);v+=(l-m)**2;dark+=l<.06;fine+=Math.abs(4*l-L(p,i-4)-L(p,i+4)-L(p,i-w*4)-L(p,i+w*4))}
   out.shots[r.shot]={n:r.shot+1,specimen:s.specimen,frames:s.n,mean:mean.map(Math.round),light:+m.toFixed(2),black:+(dark/(w*h)).toFixed(2),spread:+Math.sqrt(v/(w*h)).toFixed(3),detail:+(fine/(w*h)).toFixed(3)}}
  // the name: contrast against what is really behind it, and the safe area
  for(const t of r.titles){const T=F.titles[t.t],o=out.titles[t.t]=out.titles[t.t]||{text:t.text||'logo',frames:T.to-T.from,words:t.words,contrast:99,safe:true},X=t.x/f.Q[0],Y=t.y/f.Q[1],X2=(t.x+t.w)/f.Q[0],Y2=(t.y+t.h)/f.Q[1];if(X<.05||Y<.05||X2>.95||Y2>.95)o.safe=false;if(n%3||n<T.from+12)continue;
   const a=Math.max(0,Math.floor(X*w)-1),b=Math.min(w-1,Math.ceil(X2*w)+1),c0=Math.max(0,Math.floor(Y*h)-1),c1=Math.min(h-1,Math.ceil(Y2*h)+1),ink=f.hex(t.c||'#ffffff'),cs=[];for(let y=c0;y<=c1;y++)for(let x=a;x<=b;x++){const i=(y*w+x)*4;cs.push(f.contrast([p[i]/255,p[i+1]/255,p[i+2]/255],ink))}cs.sort((x,y)=>x-y);o.contrast=Math.min(o.contrast,+cs[Math.floor(cs.length*.72)].toFixed(1))}
  if(n%40===0)await new Promise(r=>setTimeout(r,0))}
 const sec=s=>s.n/F.fps;
 out.shots.forEach((s,i)=>{const m=motion[i]||[0],S=F.shots[i],at=`shot ${i+1} (${s.specimen})`,q=out.shots[i-1],last=i===F.shots.length-1;s.motion=+(m.reduce((a,b)=>a+b,0)/m.length).toFixed(2);
  if(s.motion<.3&&!S.still&&!S.end&&!last)bad(at,`almost still: ${s.motion}`,'let the matter itself move: flow, grow, breathe; or mark the shot "still": true if it must rest');
  if(s.motion>22)bad(at,`too much change between frames: ${s.motion}`,'slow the matter down or lower its contrast');
  if(s.spread<.035&&!S.still&&!S.end&&!last)bad(at,`the frame is flat: ${s.spread}`,'one stronger light, deeper blacks, or move closer');
  if(S.n<3)bad(at,`only ${S.n} frames long`,'a glimpse needs at least 3 frames');
  if(q&&s.specimen!==q.specimen&&!S.end){const d=Math.hypot(...s.mean.map((v,j)=>v-q.mean[j])),t=Math.abs(Math.log((s.detail+.004)/(q.detail+.004)));if(d<22&&t<.35)bad(at,'too close to the shot before it','neighbours should be far apart in scale, colour or brightness: change the order')}
  if(q&&s.specimen===q.specimen&&!S.end)bad(at,'the same matter twice in a row','put something from another scale between them')});
 // flashing, after WCAG 2.3.1: opposite swings of 10% brightness over a quarter of the frame, more than three pairs in a second
 const flips=[];for(let c=0;c<144;c++){let ext=grid[0].g[c],dir=0;for(const{n,g}of grid){const v=g[c],d=v-ext;if(Math.abs(d)>=.1&&Math.min(v,ext)<.8&&Math.sign(d)!==dir){(flips[n]=flips[n]||new Set()).add(c);dir=Math.sign(d);ext=v}else if((dir>0&&v>ext)||(dir<0&&v<ext))ext=v}}
 let worst=0,when=0;const fr=Object.keys(flips).map(Number);for(const a of fr){const cnt=new Uint8Array(144);for(const b of fr)if(b>=a&&b<a+F.fps)for(const c of flips[b])cnt[c]++;const s=[...cnt].sort((x,y)=>y-x)[36];if(s>worst){worst=s;when=a}}out.film.swingsPerSecond=worst;
 if(worst>6)bad(`from ${(when/F.fps).toFixed(1)} s`,`flashes: ${worst} strong brightness swings in one second, the limit is 6`,'in the burst, put dark shots next to dark ones, or make it shorter. This protects people with epilepsy, do not ship over the limit');
 // the name is the only thing that may be written
 let words=0;out.titles.forEach((t,i)=>{if(!t)return;const at=`title ${i+1} (${t.text})`;words+=t.words;if(t.contrast<4.5)bad(at,`hard to read: contrast ${t.contrast}`,'change the ink, or place it on a calmer part of the frame');if(!t.safe)bad(at,'leaves the safe area','keep 5% free on every side');const need=.6+t.words*.3;if(t.frames/F.fps<need)bad(at,`on screen for ${(t.frames/F.fps).toFixed(1)} s, a reader needs about ${need.toFixed(1)} s`,'hold it longer');if(/\.\s*$/.test(t.text))bad(at,'ends with a full stop','remove it')});
 if(words>4)bad('film',`${words} words on screen`,'this film shows and does not explain: keep the name, drop the rest');if(!out.titles.length)note('film','no name and no logo at the end');
 // the arc and whose film it is
 const kinds=new Set(F.shots.map(s=>s.specimen)),mine=[...kinds].filter(k=>k!=='symbols'&&own[k]).length,bright=out.shots.filter(s=>s.light>.5).length;out.film.kinds=kinds.size;out.film.own=mine;
 if(kinds.size<6)bad('film',`only ${kinds.size} kinds of matter`,'climb the ladder of scale: molecule, cell, tissue, stone, landscape, star');if(mine<3)note('film',`${mine} specimens made for this film: write at least three of your own, or it will look like everybody else's`);if(bright>out.shots.length*.4)note('film',`${bright} bright shots: bright works when most of the film is dark`);
 if(!film.idea)bad('film','no idea written down','fill in "idea" in film.json');if(!brand.belief)bad('brand','no belief written down','fill in "belief" in brand.json: one sentence that is true without the product');
 for(const[k,v]of Object.entries(brand.type||{})){if(!v.file)note(`font "${k}"`,'no font file in the brand folder, another computer will draw a different font');if(!v.licence)bad(`font "${k}"`,'no licence written down','add "licence" in brand.json: where it is from and that video use is allowed')}
 if(!brand.logo?.file)note('brand','no logo file: the line ends as a mark of its own, ask whether they have a logo');return out}
