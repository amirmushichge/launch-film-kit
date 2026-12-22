// The camera, the light and the symbol. Everything is a real volume seen through a lens; units: the strand is about half a unit thick.
export const HEAD=`#version 300 es
precision highp float; precision highp int; precision highp sampler3D;
uniform vec2 uRes; uniform float t,k,beats,uSeed,uClock,uFps,uShut; uniform int uSmp,uF;
uniform sampler3D uN; uniform vec3 uPal[8]; uniform int uPalN;
uniform vec4 uCam;   // distance, field of view, focus offset, aperture
uniform vec4 uView;  // yaw, pitch, roll, shift x
uniform vec4 uSym;   // radius of the turn, turns per unit, strand thickness, phase
uniform float uY;   // shift y
uniform float uEnd;  // 0 endless, 1 cut down to the mark
out vec4 outc;
#define sat(x) clamp(x,0.,1.)
#define PI 3.14159265
#define NEAR max(uCam.x-2.2,.12)
#define FAR (uCam.x+4.5)
#define VA max(uCam.x-1.75,.1)
#define VB (uCam.x+1.75)
uint st; float T;
float rnd(){st=st*747796405u+2891336453u;uint w=((st>>((st>>28u)+4u))^st)*277803737u;return float((w>>22u)^w)/4294967296.;}
uint pc(uint v){uint s=v*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;return (w>>22u)^w;}
float h1(float x){return float(pc(uint(int(floor(x))+9000))>>8u)/16777215.;}
vec2 h2(vec2 p){uint h=pc(uint(int(floor(p.x))+9000)+pc(uint(int(floor(p.y))+9000)));return vec2(float(h>>8u),float(pc(h+7u)>>8u))/16777215.;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// smooth noise: four independent channels from one lookup
vec4 n4(vec3 p){vec3 i=floor(p),f=p-i;f=f*f*f*(f*(f*6.-15.)+10.);return texture(uN,(i+f+.5)/64.);}
float n1(vec3 p){return n4(p).x;}
float fbm(vec3 p,int o){float a=.5,s=0.;for(int i=0;i<o;i++){s+=a*(n1(p)-.5);p=p*2.03+vec3(11.3,7.1,3.7);a*=.5;}return s;}
float gauss(float x){return exp(-x*x);}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 pal(int i){return uPal[clamp(i,0,uPalN-1)];}
vec3 ramp(float x){x=sat(x)*float(uPalN-1);int i=int(floor(x));return mix(pal(i),pal(i+1),x-float(i));}
// distance to the nearest cell point and to the border between cells; id of the cell
vec4 voro(vec2 p){vec2 n=floor(p),f=p-n,mg,mr;float md=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),r=g+h2(n+g)*.86+.07-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}
 float b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=mg+vec2(x,y),r=g+h2(n+g)*.86+.07-f;vec2 e=r-mr;float l=dot(e,e);if(l>1e-4)b=min(b,dot(.5*(mr+r),e/sqrt(l)));}return vec4(sqrt(md),b,n+mg);}
struct Sy{float c;  // distance to the centre line of the nearer strand
 float s;           // position along it
 float a;           // angle around it
 float id;          // which strand: 0 or 1
 float o;};         // distance to the centre line of the other strand
`;
// A symbol is a curve in space. Every specimen can grow on every symbol.
// sym(p): the nearest point of the curve; axis(s,id): a point of the curve; tang: its direction; flat_(p): distance, id, position along, side, seen from above
export const SYMBOL={
twist:`
Sy sym(vec3 p){float R=uSym.x,w=uSym.y,th=w*p.x+uSym.w,ca=1./sqrt(1.+R*R*w*w);vec2 e=vec2(cos(th),sin(th)),f=vec2(-e.y,e.x);float u=dot(p.yz,e),v=dot(p.yz,f)*ca;
 float m=u<0.?-1.:1.;vec2 q=vec2(u*m-R,v*m),z=vec2(u*m+R,v*m);float ex=max(abs(p.x)-1.42,0.)*uEnd;return Sy(length(vec3(q,ex)),p.x/ca,atan(q.y,q.x),m<0.?1.:0.,length(vec3(z,ex)));}
vec3 axis(float x,float id){float th=uSym.y*x+uSym.w;return vec3(x,vec2(cos(th),sin(th))*uSym.x*(id>.5?-1.:1.));}
vec3 tang(vec3 p,Sy y){return normalize(axis(p.x+.02,y.id)-axis(p.x,y.id));}
vec4 flat_(vec2 p){float R=uSym.x,w=uSym.y,b=9.,id=0.;for(int i=0;i<2;i++){float S=i==0?1.:-1.,y=S*R*cos(w*p.x+uSym.w),q=-S*R*w*sin(w*p.x+uSym.w);float d=(p.y-y)/sqrt(1.+q*q);if(abs(d)<abs(b)){b=d;id=float(i);}}return vec4(length(vec2(b,max(abs(p.x)-1.42,0.)*uEnd)),id,p.x,sign(b));}
`,
ring:`
#define SEAM(y) (1.-.97*gauss((PI*uSym.x-abs(y.s))/(.10+uSym.z*.8)))
Sy sym(vec3 p){float R=uSym.x,r=length(p.xy),an=atan(p.x,p.y);float ex=max(abs(an)-(PI-.17),0.)*R*uEnd;vec2 q=vec2(r-R,p.z);return Sy(length(vec3(q,ex)),an*R,atan(q.y,q.x),0.,9.);}
vec3 axis(float s,float id){float a=s/uSym.x;return vec3(sin(a),cos(a),0.)*uSym.x;}
vec3 tang(vec3 p,Sy y){return normalize(vec3(p.y,-p.x,0.));}
vec4 flat_(vec2 p){float r=length(p),an=atan(p.x,p.y);return vec4(length(vec2(r-uSym.x,max(abs(an)-(PI-.17),0.)*uSym.x*uEnd)),0.,an*uSym.x,sign(r-uSym.x));}
`,
spiral:`
Sy sym(vec3 p){float g=uSym.y,r=length(p.xy),an=atan(p.x,p.y)+uSym.w;float n=(log(max(r,.02)/uSym.x)/g-an)/6.28318;float b=9.,s=0.,rr=1.;for(int i=0;i<2;i++){float k=floor(n)+float(i);float R=uSym.x*exp(g*(an+6.28318*k));float d=abs(r-R)/sqrt(1.+g*g);if(d<b){b=d;s=an+6.28318*k;rr=R;}}
 vec2 q=vec2((r-rr)/sqrt(1.+g*g),p.z);float z=uSym.x/rr;q*=z;return Sy(length(q)/max(z,.2),s*uSym.x*2.,atan(q.y,q.x),0.,9.);}
vec3 axis(float s,float id){float a=s/(uSym.x*2.);return vec3(sin(a-uSym.w),cos(a-uSym.w),0.)*uSym.x*exp(uSym.y*a);}
vec3 tang(vec3 p,Sy y){return normalize(vec3(p.y,-p.x,0.));}
vec4 flat_(vec2 p){Sy y=sym(vec3(p,0.));return vec4(y.c,0.,y.s,1.);}
`};
export const TRACE=`
#ifndef SEAM
#define SEAM(y) 1.
#endif

float march(vec3 ro,vec3 rd,float a,float b,int n,float relax){float x=a;for(int i=0;i<n;i++){float d=map(ro+rd*x);if(d<.0008*x)return x;x+=d*relax;if(x>b)break;}return -1.;}
vec3 nrm(vec3 p,float e){vec2 h=vec2(1.,-1.)*e;return normalize(h.xyy*map(p+h.xyy)+h.yyx*map(p+h.yyx)+h.yxy*map(p+h.yxy)+h.xxx*map(p+h.xxx));}
float ao(vec3 p,vec3 n,float r){float o=0.;for(int i=1;i<=4;i++){float h=r*float(i)/4.*(.6+.8*rnd());o+=sat(1.-map(p+n*h)/h);}return sat(1.-o/4.);}
float shade_(vec3 p,vec3 l,float mx){float x=.02+.03*rnd(),r=1.;for(int i=0;i<22;i++){float d=map(p+l*x);r=min(r,9.*d/x);if(r<.02||x>mx)break;x+=clamp(d,.015,.22);}return sat(r);}
vec3 ball(){float z=rnd()*2.-1.,a=rnd()*6.2832,r=sqrt(1.-z*z);return vec3(r*cos(a),r*sin(a),z);}
// a dark studio with soft boxes: x top, y side strip, z low rim
vec3 plane(vec3 ro,vec3 rd){float x=-ro.z/rd.z;return ro+rd*x;}
vec3 studio(vec3 d){float top=smoothstep(.55,.80,d.y)*smoothstep(.9,.3,abs(d.x+.15));float side=smoothstep(.10,.04,abs(d.x-.72+.15*d.y))*smoothstep(.8,.5,abs(d.y))*step(d.z,.6);float rim=smoothstep(.35,.95,d.z)*smoothstep(.75,.1,abs(d.y+.1));return vec3(top,side,rim);}
`;
export const MAIN=`
void main(){st=uint(gl_FragCoord.x)*1973u+uint(gl_FragCoord.y)*9277u+uint(uSmp)*26699u+uint(uF)*7919u+uint(int(uSeed))*104729u;rnd();rnd();
 T=t+uShut*rnd()/uFps;vec2 uv=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5*uRes)/min(uRes.x,uRes.y);
 float f=1./tan(uCam.y*.5*PI/180.)*.5;vec3 rd=normalize(vec3(uv,f)),ro=vec3(0);float fd=uCam.x+uCam.z;
 float la=rnd()*6.2832,lr=sqrt(rnd())*uCam.w;vec3 fp=rd*fd/rd.z;ro.xy=vec2(cos(la),sin(la))*lr;rd=normalize(fp-ro);ro.z-=uCam.x;
 ro.xy+=vec2(uView.w,uY);mat2 A=rot(uView.z),B=rot(uView.y),C=rot(uView.x);ro.xy=A*ro.xy;rd.xy=A*rd.xy;ro.yz=B*ro.yz;rd.yz=B*rd.yz;ro.xz=C*ro.xz;rd.xz=C*rd.xz;
 vec3 c=shot(ro,rd);if(any(isnan(c))||any(isinf(c)))c=vec3(0);outc=vec4(min(max(c,0.),vec3(14.)),1.);}`;
export const POST=`#version 300 es
precision highp float;precision highp int;uniform sampler2D uS,uO;uniform vec2 uRes;uniform float pGlow,pHal,pCA,pGrain,pVig,pMesh,pPitch,pMono,pExp,pSoft,pDust,pLift,pRaw,uG,uSc;out vec4 outc;
#define sat(x) clamp(x,0.,1.)
uint pc(uint v){uint s=v*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;return (w>>22u)^w;}
float hs(vec2 p){return float(pc(uint(int(p.x)+4000)+pc(uint(int(p.y)+4000)+pc(uint(int(uG)))))>>8u)/16777215.;}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
vec3 S(vec2 u){return texture(uS,u).rgb;}
vec3 tone(vec3 x){x*=pExp;x=max(x-.004,0.);x=(x*(6.2*x+.5))/(x*(6.2*x+1.7)+.06);return pow(x,vec3(2.2));}
void main(){vec2 u=gl_FragCoord.xy/uRes,c=(u-.5)*vec2(uRes.x/uRes.y,1.);float r2=dot(c,c);vec2 o=c*r2*pCA*.02;
 vec3 col=vec3(S(u+o).r,S(u).g,S(u-o).b);if(pSoft>0.){vec3 s=vec3(0);for(int i=0;i<24;i++){float a=float(i)*2.39996,d=sqrt((float(i)+.5)/24.)*pSoft*uSc;s+=S(u+vec2(cos(a),sin(a))*d/uRes);}col=s/24.;}
 vec3 g=vec3(0);float w=0.;for(int l=2;l<8;l++){float e=exp2(float(l));vec3 s=vec3(0);for(int i=0;i<6;i++){float a=float(i)*1.0472+float(l);s+=textureLod(uS,u+vec2(cos(a),sin(a))*e*.8/uRes,float(l)).rgb;}float z=1./(1.+.35*float(l));g+=s/6.*z;w+=z;}g/=w;
 col=mix(col,g,pGlow)+vec3(1.,.22,.05)*pHal*max(lum_(g)-.10,0.);
 col*=1.-pVig*smoothstep(.1,1.1,r2);if(pRaw<.5)col=tone(col);col=mix(col,vec3(dot(col,vec3(.2126,.7152,.0722))),pMono);
 if(pMesh>0.){vec2 m=abs(fract(gl_FragCoord.xy/(pPitch*uSc))-.5)*2.;col*=mix(1.,1.25-.75*max(m.x*m.x,m.y*m.y),pMesh);}
 if(pDust>0.){for(int i=0;i<9;i++){float f=float(i);vec2 p=vec2(float(pc(uint(i)*31u+uint(int(uG/3.))*977u)>>8u),float(pc(uint(i)*57u+uint(int(uG/3.))*331u)>>8u))/16777215.;vec2 d=(u-p)*uRes/uSc;d.x+=3.*sin(d.y*.3+f);col+=pDust*.5*smoothstep(1.5,.3,length(d*vec2(1.,.3+.6*fract(f*.37))))*step(fract(f*.61+uG*.13),.25);}}
 col=pow(col,vec3(1./2.2));col=pLift+col*(1.-pLift);float gr=(vn(gl_FragCoord.xy/uSc*.9)-.5)*.75+(hs(gl_FragCoord.xy)-.5)*.45;col+=gr*pGrain*(.35+1.1*sqrt(sat(dot(col,vec3(.33))))*(1.-.6*sat(dot(col,vec3(.33)))));
 vec4 x=texture(uO,vec2(u.x,1.-u.y));col=sat(col)*(1.-x.a)+x.rgb;outc=vec4(sat(col),1);}`.replace('vec3 S(vec2 u)','float lum_(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}\nvec3 S(vec2 u)');
