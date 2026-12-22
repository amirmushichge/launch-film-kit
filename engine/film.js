// Turns brand.json + film.json into a plain list of shots and titles measured in frames.
export const FORMATS={'16:9':[1280,720],'9:16':[720,1280],'1:1':[720,720],'4:5':[720,900],'21:9':[1680,720]};
export function plan(brand,film,format){
 const f={fps:24,...film},bpm=f.bpm||120,fps=f.fps,size=FORMATS[format||f.format||'16:9'];if(!size)throw Error('unknown format '+(format||f.format)+', use one of '+Object.keys(FORMATS).join(', '));
 const beat=60/bpm*fps;let acc=0;const shots=(f.shots||[]).map((s,i)=>{const from=Math.round(acc*beat);acc+=s.beats||1;const to=Math.round(acc*beat);return{...s,i,from,to,n:to-from,beat:acc-(s.beats||1)}});
 const total=Math.round(acc*beat),find=v=>{if(typeof v!=='string')return Math.round((v||0)*beat);const m=v.match(/^(\w[\w-]*?)([+-][\d.]+)?$/),s=shots.find(s=>s.id===m?.[1]);if(!s)throw Error(`this points at "${v}", but no shot has that id. Shots: ${shots.map(s=>s.id).join(', ')}`);return s.from+Math.round((+m[2]||0)*beat)};
 const titles=(f.titles||[]).map((t,i)=>{const from=find(t.from);return{...t,i,from,to:t.to===undefined?total:find(t.to)}});
 const cues=(f.sound?.cues||[]).map(c=>({...c,from:find(c.at)})),shape=shots.map(s=>s.move?{...s,move:{...s.move,...s.move[format||f.format||'16:9']}}:s);
 return{...f,brand,cues,find,bpm,fps,beat,size,format:format||f.format||'16:9',shots:shape,titles,total,seconds:total/fps}}
export const palette=(brand,p)=>(p||['dark','key','light']).map(c=>{const v=brand.colors?.[c]||c;if(!/^#[0-9a-f]{3,8}$/i.test(v))throw Error(`colour "${c}" is not in brand.json`);return v});
