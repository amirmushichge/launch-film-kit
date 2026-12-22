// Matter and symbols made for this film. How: docs/SPECIMENS.md
// The symbol "bend": a line that turns back on itself and goes on, as a river does. Arcs joined smoothly.
// sym: radius of a bend | turns = how far it turns back (1.57 half a circle, 2.1 almost closes) | thick | phase = shift along
const bend=`
// signed distance from the arc (minus is inside the bend), position along, angle inside the bend, up or down
vec4 bend(vec2 p,float R,float A){float D=2.*R*sin(A),h=-R*cos(A);p.x+=uSym.w;float n0=floor(p.x/D+.5);vec4 b=vec4(9.,0.,0.,1.);for(int i=-1;i<=1;i++){float n=n0+float(i),S=mod(n,2.)<.5?1.:-1.;vec2 q=vec2(p.x-n*D,p.y*S-h);float f=atan(q.x,q.y),e=length(q)-R;if(abs(f)<=A+.002&&abs(e)<abs(b.x))b=vec4(e,(n*2.*A+f)*R,f,S);}return b;}
#define ENDS(s) (max(abs(s)-uSym.x*(uSym.y+.95),0.)*uEnd)
Sy sym(vec3 p){vec4 b=bend(p.xy,uSym.x,uSym.y);vec2 q=vec2(b.x*b.w,p.z);return Sy(length(vec3(q,ENDS(b.y))),b.y,atan(q.y,q.x),0.,9.);}
vec3 axis(float s,float id){float R=uSym.x,A=uSym.y,n=floor(s/(2.*R*A)+.5),f=s/R-n*2.*A,S=mod(n,2.)<.5?1.:-1.;return vec3(n*2.*R*sin(A)+R*sin(f)-uSym.w,S*R*(cos(f)-cos(A)),0.);}
vec3 tang(vec3 p,Sy y){return normalize(axis(y.s+.01,0.)-axis(y.s-.01,0.));}
vec4 flat_(vec2 p){vec4 b=bend(p,uSym.x,uSym.y);return vec4(length(vec2(b.x,ENDS(b.y))),0.,b.y,sign(b.x*b.w));}
`;
const F1=`float map(vec3 p){return 1.;}`,own={symbol:'bend'};
export default {
symbols:{bend},

scars:{...own,about:'A river plain read by a laser from an aircraft: every bed the river has left',palette:['#02070c','#06343a','#1f7f78','#c9d3b4','#fff6e2'],look:{grain:.03,exp:1.15,glow:.06,vig:.4},cam:{dist:3,focus:0,blur:.004},map:F1+`
float wat;
float ht(vec2 p){vec2 w=vec2(fbm(vec3(p*1.4+3.1,1.),4),fbm(vec3(p*1.4+9.4,2.),4));float H=.34+.5*fbm(vec3(p*2.1+5.,3.),5);wat=0.;
 for(int j=5;j>=0;j--){float a=float(j),g=a*(.7+.16*T);vec2 q=p+w*(.10+.05*a)+vec2(.13*g,-.02*g);vec4 b=bend(q,uSym.x*(1.-.035*a),uSym.y-.13*a);float e=b.x,fd=smoothstep(uSym.y-.13*a,(uSym.y-.13*a)*.62,abs(b.z));
  float in_=smoothstep(.03,-.03,e)*smoothstep(-.95+.05*a,-.45,e)*fd;float x=e*(92.+11.*a)+w.x*7.+a*1.7+2.6*n1(vec3(b.y*1.3,a,e*4.));float tn=n1(vec3(e*7.,a*3.+1.,b.y*.7));float r=pow(.5+.5*sin(x),1.3)*(.35+.8*n1(vec3(x*.16,a*3.,b.y*1.1)));H=mix(H,.05+.62*tn+.26*r+.2*w.y,in_*.94);
  float W=uSym.z*(j==0?.30:.13+.05*h1(a*3.));float ch=smoothstep(W,W*.72,abs(e));H+=.16*exp(-pow((abs(e)-W*1.15)/.035,2.));H=mix(H,j==0?.02:.10+.05*w.x,ch*(j==0?1.:.85));if(j==0)wat=ch;}
 return H+.022*fbm(vec3(p*24.,4.),3)+.012*fbm(vec3(p*90.,9.),2);}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec2 p=plane(ro,rd).xy;float e=.006,h=ht(p),W=wat;vec2 g=vec2(ht(p+vec2(e,0.))-h,ht(p+vec2(0.,e))-h)/e;float li=sat(.42-dot(g,normalize(vec2(-.86,-.49)))*.075);
 vec3 c=ramp(sat(h*1.15-.03))*(.12+1.5*li*li);vec4 b=bend(p,uSym.x,uSym.y);float fl=n1(vec3(b.y*1.6-T*1.3,b.x*b.w*26.,3.))*n1(vec3(b.y*4.-T*2.2,b.x*b.w*60.,7.));return mix(c,pal(0)*.35+pal(2)*pow(fl,2.)*.55,W);}`},

ice:{...own,about:'Meltwater cutting a bend into a glacier',palette:['#011326','#04508c','#22a7cf','#bfe0ea','#ffffff'],look:{grain:.022,exp:.95,glow:.10,vig:.3},cam:{dist:3,focus:0,blur:.015},map:F1+`
float cutw(vec4 b){return uSym.z*(.62+.05*T)*(1.+.55*(n1(vec3(b.y*2.3,b.w*2.,1.))-.5)+.20*(n1(vec3(b.y*9.,b.w,5.))-.5));}
float ih(vec2 p){vec2 w=n4(vec3(p*2.2+3.7,1.)).xy-.5;vec4 b=bend(p+w*.10,uSym.x,uSym.y);float W=cutw(b),d=abs(b.x);float H=.15*smoothstep(W*.80,W*1.35,d)+.08*smoothstep(W*1.2,W*2.6,d+.1*w.x);
 H+=.10*fbm(vec3(p*3.+2.,2.),5)+.016*fbm(vec3(p*21.,4.),3)+.05*fbm(vec3(rot(.6)*p*vec2(3.,8.),9.),4);float cr=abs(n1(vec3((rot(.5)*p+w*.12)*vec2(.55,9.),6.))-.5);H-=.010*smoothstep(.035,.0,cr)*smoothstep(.45,.7,n1(vec3(p*1.7,8.)));H+=.05*fbm(vec3(p*9.,7.),4);return H;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec2 p=plane(ro,rd).xy;float e=.0045,h=ih(p);vec2 g=vec2(ih(p+vec2(e,0.))-h,ih(p+vec2(0.,e))-h)/e;vec2 w=n4(vec3(p*2.2+3.7,1.)).xy-.5;vec4 b=bend(p+w*.10,uSym.x,uSym.y);float W=cutw(b),d=abs(b.x);
 float li=sat(.55-dot(g,normalize(vec2(-.78,-.56)))*.42);vec3 snow=mix(pal(2)*.55,pal(4),sat(li*1.1-.08))*(.18+.85*li);snow=mix(snow,pal(2)*.7,.55*smoothstep(W*2.2,W*.9,d));
 float x=sat(d/W);float rp=n1(vec3(b.y*3.-T*2.4,b.x*b.w*9.,T*.8)),r2=n1(vec3(b.y*9.-T*5.+rp*2.,b.x*b.w*44.,T*1.3));float r3=n1(vec3(b.y*22.-T*11.,b.x*b.w*90.+rp*3.,T*2.));float ca=.5*rp+.5*r2;
 vec3 wa=mix(pal(0)*.7,pal(1),pow(x,1.4));wa=mix(wa,pal(2)*1.1,pow(x,5.));wa+=pal(2)*ca*ca*.55*(.15+x)+pal(3)*smoothstep(.62,.85,r3*.55+r2*.45)*smoothstep(.45,.8,rp)*.9;return mix(wa,snow,smoothstep(W*.92,W*1.06,d));}`},

gorge:{...own,about:'Sandstone opened by water, light falling in from above',palette:['#0a0210','#4a0f1e','#ae4a18','#f0a25c','#ffe0bc'],look:{grain:.03,exp:1.2,glow:.14,vig:.35},cam:{dist:3,focus:.25,blur:.014},heavy:4,map:`
float wid(vec3 p,float s){float z=p.z+.18*(n1(vec3(p.xy*1.5+4.,1.))-.5);return uSym.z*(.85+.12*T)*(1.15+.9*(n1(vec3(s*1.1,z*2.6,1.))-.5)+.30*(n1(vec3(s*2.6,z*8.,5.))-.5)-.38*smoothstep(0.,1.6,p.z));}
float map(vec3 p){vec4 b=bend(p.xy+.10*(n4(vec3(p.xy*1.3+2.3,p.z*1.1)).xy-.5),uSym.x,uSym.y);float top=-(p.z+.10*n1(vec3(p.xy*2.6,2.))+.02*n1(vec3(p.xy*14.,2.)));float W=wid(p,b.y);return min(max(top,W-abs(b.x)),1.9-p.z)*.5;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,120,.95);if(x<0.)return pal(0)*.2;vec3 p=ro+rd*x,n=nrm(p,.005);float dp=sat(p.z/1.8);float st=p.z+.18*(n1(vec3(p.xy*1.5+4.,1.))-.5)+.05*fbm(p*3.,3);float ba=n1(vec3(st*16.,1.,1.))*.55+n1(vec3(st*47.,3.,2.))*.38+n1(vec3(st*130.,3.,9.))*.22+.16*(n1(p*vec3(95.,95.,140.))-.5);
 float pit=smoothstep(.60,.80,n1(p*vec3(17.,17.,26.)+3.))*.55+smoothstep(.62,.85,n1(p*vec3(44.,44.,60.)))*.45;float jo=abs(n1(vec3(p.xy*3.1+st*.6,2.))-.5);pit=max(pit,smoothstep(.022,.0,jo)*.8);n=normalize(n+.35*(n4(p*31.).xyz-.5));vec3 L=normalize(vec3(-.58,-.41,-.75));float sh=shade_(p,L,2.2),o=ao(p,n,.45);vec3 al=mix(pal(2),pal(3),sat(ba*1.3-.2));float wall=smoothstep(.05,.22,p.z);
 vec3 c=al*sat(dot(n,L))*sh*(1.6-.6*wall)*.9;c+=al*pal(3)*(.20+.8*o)*exp(-dp*2.6)*wall*.85*(.4+.6*sat(-n.z+.6));c+=pal(1)*.35*o*(1.-dp)*al;c=mix(c,c*vec3(.016,.010,.022),1.-wall);c*=(.55+.75*ba)*(1.-.6*pit)*1.25;return c+pal(0)*.06;}`},

cells:{...own,about:'Cells that die so that a shape can appear, fluorescence',palette:['#040208','#2a1468','#a8286a','#ffc4a6'],look:{grain:.045,exp:1.2,glow:.20,vig:.3},cam:{dist:3,focus:0,blur:.05},map:F1+`
vec3 layer_(vec2 p,float sc,float z){vec2 w=n4(vec3(p*2.4+z,T*.10)).xy-.5;vec2 q=(p+w*.10)*sc+z*7.;vec4 v=voro(q);vec2 id=v.zw,ce=(id+h2(id)*.86+.07-z*7.)/sc;float hh=h1(id.x*13.+id.y*57.),d=flat_(ce).x;
 float die=smoothstep(0.,.55,(d-uSym.z*1.05)+(hh-.5)*.35-.16+T*.34);float live=1.-die;float pop=die*(1.-die)*4.;
 float mem=exp(-pow(v.y/.030,2.))*(.35+1.1*n1(vec3(q*2.6,T*.4)))*live;float r=(.27+.09*hh)*(1.-.72*die);float a=atan(q.y,q.x);float nu=smoothstep(r,r*.45,v.x+.16*(n1(vec3(q*3.,hh*9.))-.5));float ch=n1(vec3(q*11.,hh*5.+T*.2)),c2=n1(vec3(q*25.,hh*3.));float tx=.10+1.9*pow(ch,2.2)+.7*pow(c2,3.);tx*=1.-.85*smoothstep(.13,.03,length(v.x-.1+.1*hh));
 float cy=(.05+.16*pow(n1(vec3(q*7.,T*.5)),2.))*live;return vec3(mem*1.1+cy*1.6,nu*tx*live*1.35,nu*pop*(.35+tx)*.85+pop*exp(-v.x*v.x*22.)*.12);}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec3 c=vec3(0);for(int i=0;i<3;i++){float z=float(i)*.16-.16;vec3 P=ro+rd*((z-ro.z)/rd.z);vec3 l=layer_(P.xy,5.6-.7*float(i),float(i)+1.);float g=i==1?1.:.30;c+=g*(pal(1)*l.x*1.9+pal(2)*l.y*1.5+pal(3)*l.z*1.5);}return c+pal(0)*.5;}`},

rings:{...own,about:'Ice around a planet, a gap swept clean by a moon, telescope',palette:['#020203','#5a4a3c','#c9b391','#fff3dc'],look:{grain:.035,exp:1.05,glow:.07,vig:.35},cam:{dist:3,focus:0,blur:.01},map:F1,shot:`
vec3 shot(vec3 ro,vec3 rd){vec2 p=plane(ro,rd).xy;vec4 b=bend(p,uSym.x,uSym.y);float d=b.x*b.w,s=b.y;float W=uSym.z*(.30+.20*smoothstep(0.,1.6,T));float wv=.0007*sin(s*43.-T*6.)*exp(-abs(abs(d)-W)*9.);float x=d+wv;
 float v=n1(vec3(x*5.,1.,1.))*.75+n1(vec3(x*19.,4.,2.))*.42+n1(vec3(x*70.,7.,3.))*.30+n1(vec3(x*230.,9.,3.))*.20-.36;v=sat(v*1.25);v*=smoothstep(W,W+.012,abs(x));v*=smoothstep(1.5,.7,abs(x));
 float cl=n1(vec3(x*150.,s*7.-T*1.6,3.))*.6+n1(vec3(x*300.,s*22.-T*4.,6.))*.6;vec3 c=mix(pal(1),pal(2),sat(v*1.3))*v*(.35+1.1*cl);c+=pal(3)*pow(v,4.)*.9*cl;c+=pal(3)*exp(-pow((abs(x)-W-.016)/.009,2.))*.55*cl;c+=pal(2)*exp(-pow(x/.010,2.))*.16*cl;
 float sha=smoothstep(-.10,.35,dot(p,normalize(vec2(.55,.8)))-.55+.25*p.x*p.x);return c*mix(.02,1.25,sha)+pal(0)*.3;}`},

bone:{...own,about:'Bone, thinned from inside by the cells that shape it, electron microscope',palette:['#000000','#ffffff'],look:{mono:1,grain:.05,exp:1.5,glow:.05,vig:.4},cam:{dist:3,focus:-.42,blur:.010},heavy:4,map:`
float map(vec3 p){vec3 w=n4(p*1.1+vec3(3.3,7.1,2.2)).xyz-.5;Sy y=sym(p+w*.12);float d=y.c-uSym.z*1.12;if(d>.25)return d*.8;vec3 q=p+w*.5;float a=abs(n1(q*6.4+2.7)-.5),t=.135-.022*T;float po=(a-t)*.27;float sk=n1(q*2.1+9.);po-=.05*smoothstep(.52,.75,sk);float k=.05,h=max(k-abs(d-po),0.)/k;return (max(d,po)+h*h*k*.25-.006*n1(p*26.)-.0035*n1(p*vec3(61.,58.,63.)))*.6;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,130,.9);if(x<0.)return vec3(.006);vec3 p=ro+rd*x,n=nrm(p,.0028);float g=n1(p*46.);n=normalize(n+.13*(n4(p*42.).xyz-.5));float nv=sat(-dot(n,rd)),e=pow(1.-nv,1.8),o=ao(p,n,.30),sd=.5+.5*dot(n,normalize(vec3(-.74,-.42,-.3)));
 float c=(.01+.55*pow(sd,4.)+.95*e)*(.03+.97*o*o)*(.8+.4*g)*smoothstep(1.1,-.3,p.z);return vec3(c);}`},

hollow:{...own,about:'Gas blown out by the light of a young star, long exposure',palette:['#02040a','#0b3a52','#74304a','#f0a468','#eaf4ff'],look:{grain:.03,exp:1.75,glow:.16,vig:.3},cam:{dist:3,focus:0,blur:0},map:`float map(vec3 p){return sym(p).c;}`,shot:`
vec3 st_(vec2 u,float s,float th){vec2 g=u*s,i=floor(g),f=g-i-.5,h=h2(i);float b=h1(i.x*17.+i.y*131.);if(b<th)return vec3(0);float m=pow((b-th)/(1.-th),9.);float d=length(f-(h-.5)*.7)/s*1900.;return mix(vec3(1.,.8,.62),vec3(.7,.82,1.),h.y)*(.07+9.*m)*(exp(-d*d*.7)+.05*m*exp(-d*.25));}
vec3 shot(vec3 ro,vec3 rd){vec3 c=vec3(0);float tr=1.;const int N=64;float dx=(VB-VA)/float(N),x=VA+dx*rnd();for(int i=0;i<N;i++){vec3 p=ro+rd*x;vec3 w=n4(p*1.3+vec3(4.4,2.7,T*.05)).xyz-.5;vec3 q=p+w*.38;float f=fbm(q*2.6+w*1.2+vec3(0.,0.,T*.16),6);float W=uSym.z*(.85+.24*T);float d=sym(q).c-W+f*.62;
  float slab=exp(-p.z*p.z*2.2);float gas=smoothstep(.0,.22,d)*slab*sat(.5+f*2.6);float r=pow(1.-min(abs(fbm(q*4.3+w*2.+3.,4))*5.,1.),2.);float fr=exp(-pow((d-.05)/.055,2.))*slab;
  c+=tr*dx*(pal(3)*fr*(.06+2.4*r*r)*.95+pal(2)*exp(-pow((d-.20)/.16,2.))*slab*(.10+r)*.75+pal(1)*(gas*.5+exp(-pow(d/.4,2.))*.30)*(.5+r));tr*=exp(-gas*dx*5.);x+=dx;}
 vec2 u=rd.xy/rd.z;c+=(st_(u,46.,.93)+st_(u+3.,120.,.86)*.5+st_(u+7.,13.,.94)*2.)*tr;return c+pal(0)*.4;}`},
};
