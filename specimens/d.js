// how the film lands: all matter draws together into one line, and the line is the mark
import b from'./b.js';const glass=b.glass;
export default {
line:{about:'Matter drawn into a line of light',palette:['#050506','#6b2a10','#ffb869','#fff1da'],look:{grain:.03,exp:1.05,glow:.22,vig:.25},cam:{dist:7,fov:30,focus:0,blur:.0},map:`float map(vec3 p){return 1.;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec2 p=plane(ro,rd).xy;vec2 w=n4(vec3(p*1.7+3.1,T*.5)).xy-.5;float th=uSym.z;vec4 f=flat_(p+w*th*.5);float d=f.x;vec3 c=vec3(0);float fl=n1(vec3(f.z*1.2-T*1.6,d*f.w/th*7.,f.y*5.+2.))*.6+n1(vec3(f.z*2.6-T*2.,d*f.w/th*19.,f.y*9.))*.4;float e=exp(-pow(d/(th*.75),2.))*pow(sat(fl*1.8-.42),2.4)*2.2;float core=exp(-pow(d/.011,2.))*smoothstep(.30,.03,th)*3.2+exp(-d/.05)*.10*smoothstep(.3,.03,th);c=mix(pal(1),pal(2),sat(e))*e*(.45+.55*smoothstep(.0,.3,th))+pal(3)*core;return c+pal(0);}`},
// the library glass, made into water on black
thread:{...glass,about:'A thread of falling water',palette:['#020608','#d6efe6'],look:{grain:.022,exp:1.15,glow:.16,vig:.2,ca:.1},
 map:`float map(vec3 p){Sy y=sym(p);float s=y.s-T*.5;return (y.c-uSym.z*(.62+.55*(n1(vec3(s*2.1,2.,1.))-.5)+.16*(n1(vec3(s*6.,cos(y.a)*.8,sin(y.a)*.8))-.5)))*.62;}`,
 shot:glass.shot.replace('vec3 bg=vec3(.006,.008,.011)+.045*vec3(.55,.8,1.)*exp(-7.*dot(rd.xy,rd.xy));','vec3 bg=pal(0);').replace('a*.55*g','a*.20*g')},
mark:{about:'The mark, flat. Its ground is pure black, as in the shot before it',palette:['#000000','#f4efe6'],look:{grain:.012,raw:1,glow:0,vig:0,ca:0},cam:{dist:7,fov:30,focus:0,blur:0},map:`float map(vec3 p){return 1.;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec2 p=plane(ro,rd).xy;return mix(pal(0),pal(1),step(flat_(p).x,uSym.z));}`},
};
