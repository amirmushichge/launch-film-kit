export default {
sem:{palette:['#000000','#ffffff'],about:'Two hair fibres under an electron microscope',look:{mono:1,grain:.05,exp:1.15,glow:.04,vig:.35},cam:{dist:4.6,fov:30,focus:-.55,blur:.05},map:`
float cut(vec3 q,float s,float id){float n=n1(vec3(q.xy*1.6,s*.7+id*9.))*1.5+.45*n1(vec3(q.xy*6.,s*2.));float x=s*2.7+n;float f=fract(x);return .050*(1.-f)*smoothstep(0.,.035,f)+.012*n1(vec3(q.xy*4.,s*22.));}
float map(vec3 p){Sy y=sym(p);float s=y.s-T*.22;vec3 q=vec3(cos(y.a),sin(y.a),0.);float d=y.c-uSym.z*.93-cut(q,s,y.id);return d*.72;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,110,.8);if(x<0.)return vec3(.010+.012*n1(rd*6.));vec3 p=ro+rd*x;vec3 n=nrm(p,.004);Sy y=sym(p);float s=y.s-T*.22;vec3 q=vec3(cos(y.a),sin(y.a),0.);
 float g=n1(vec3(q.xy*34.,s*30.));n=normalize(n+.10*(vec3(g,n1(vec3(q.xy*30.,s*34.)+5.),n1(vec3(q.xy*31.,s*36.)+9.))-.5));float nv=sat(-dot(n,rd));float e=pow(1.-nv,1.7);float o=ao(p,n,.34);
 float side=.5+.5*dot(n,normalize(vec3(-.6,.6,-.3)));float c=(.03+.42*pow(side,2.6)+1.0*e)*(.10+.90*o)*(.82+.36*g);return vec3(c);}`},
ferro:{palette:['#1a0d05','#ff7a1e','#ffd9a6','#fff4e2'],about:'Ferrofluid standing up along a magnetic field',look:{grain:.035,exp:1.25,glow:.12,vig:.4,ca:.15},cam:{dist:4.6,fov:30,focus:-.7,blur:.07},map:`
float map(vec3 p){Sy y=sym(p);float s=y.s-T*.16;float A=9.;vec2 g=vec2(y.a/6.28318*A,s*2.55);g.x+=.5*mod(floor(g.y),2.);vec2 f=fract(g)-.5,i=floor(g);i.x=mod(i.x,A);float h=1.+.16*sin(T*3.+i.y*.9+i.x);float r=length(f*vec2(1.,.92));float w=max(1.-r*1.72,0.);float sp=w*w*(1.25-.25*w)*1.06;
 return (y.c-uSym.z*.74-.27*h*sp)*.40;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,130,.9);if(x<0.){float v=exp(-3.*dot(rd.xy,rd.xy));return pal(0)*(.25+.9*v);}vec3 p=ro+rd*x;vec3 n=nrm(p,.003);vec3 r=reflect(rd,n);float nv=sat(-dot(n,rd)),F=.05+.95*pow(1.-nv,5.);
 vec3 e=studio(r);float so=pow(.5+.5*dot(r,normalize(vec3(-.35,.85,-.4))),3.);vec3 l=e.x*pal(3)*2.2+e.y*pal(2)*4.2+e.z*pal(1)*2.6+pal(2)*so*.55;float o=ao(p,n,.3);vec3 c=l*(.16+.84*F)*(.25+.75*o);c+=pal(1)*.05*F;return c+.002;}`},
silk:{palette:['#0a0305','#4a0a18','#b81a34','#ff8f74','#ff6a4a'],about:'Twisted silk, macro',look:{grain:.03,exp:1.1,glow:.12,vig:.45},cam:{dist:4.6,fov:30,focus:-.6,blur:.045},map:`
float map(vec3 p){Sy y=sym(p);float s=y.s-T*.18;float a=y.a+s*3.1;float N=5.;float ply=abs(cos(a*N*.5));float rr=uSym.z*(.74+.26*sqrt(ply));float b=a*N*.5;vec3 q=vec3(cos(a*3.+s*9.),sin(a*3.+s*9.),s*.35);float fi=n1(vec3(cos(a+s*2.4)*21.,sin(a+s*2.4)*21.,s*.8))+.6*n1(vec3(cos(a+s*2.4)*52.,sin(a+s*2.4)*52.,s*1.6));
 return (y.c-rr-.040*(fi-.8))*.55;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,130,.9);if(x<0.){return pal(0)*(.35+.9*exp(-5.*dot(rd.xy-vec2(.1,.1),rd.xy-vec2(.1,.1))));}vec3 p=ro+rd*x;vec3 n=nrm(p,.004);Sy y=sym(p);
 vec3 tg=tang(p,y);vec3 g0=nrm(p,.05);vec3 ra=normalize(g0);tg=normalize(tg+.62*cross(tg,ra));vec3 L=normalize(vec3(-.5,.8,-.55)),L2=normalize(vec3(.8,-.1,.5));vec3 H=normalize(L-rd),H2=normalize(L2-rd);
 float th=dot(tg,H),sp=pow(max(1.-th*th,0.),42.),sp2=pow(max(1.-pow(dot(tg,H2),2.),0.),26.);float s=y.s-T*.18;float a=y.a+s*3.1;float fi=n1(vec3(cos(a+s*2.4)*48.,sin(a+s*2.4)*48.,s*1.2));float sh=shade_(p,L,2.2);float o=ao(p,n,.35);
 float df=sat(dot(n,L)*.6+.4);vec3 b=mix(pal(1),pal(2),fi);vec3 c=b*df*(.12+.88*sh)*(.3+.7*o)*.85;c+=pal(3)*sp*(.12+1.25*fi*fi)*sh*.85;c+=pal(4)*sp2*.5*(.3+fi)*o;return c;}`},
dna:{symbol:'twist',palette:['#060508','#2b1420','#7d1f2c','#d29a5c','#f4e8d6','#9db4d6'],about:'The molecule itself',look:{grain:.035,exp:1.2,glow:.14,vig:.4,ca:.15},cam:{dist:4.6,fov:30,focus:-.5,blur:.15},sym:{radius:.92,turns:1.05,thick:.4,phase:1.57},map:`
vec2 at(vec3 p){float fl=T*.12,ds=.155;float best=9.,m=0.;float j0=floor(p.x/ds+.5);
 for(int q=-1;q<=1;q++){float j=j0+float(q),x=j*ds,th=uSym.y*x+uSym.w;vec2 e=vec2(cos(th),sin(th));float J=j;
  for(int i=0;i<2;i++){float S=i==0?1.:-1.;vec3 c=vec3(x,e*uSym.x*S);vec3 d=p-c;vec3 o1=vec3(.05*sin(J*2.1),vec2(-e.y,e.x)*.15*S);float a=length(d-o1)-.150;float b=length(d+o1*1.2-vec3(.04,e*.10*S))-.128;float g=length(d-vec3(-.03,e*.16*S))-.112;float v=min(a,min(b,g));if(v<best){best=v;m=v==g?2.:v==b?1.:0.;}}
  float u=dot(p.yz,e),v=dot(p.yz,vec2(-e.y,e.x));float dx=p.x-x;float iu=clamp(floor(u/.165+.5),-4.,4.);float z=length(vec3(dx+.03*sin(iu*3.+J),u-iu*.165,v+.05*sin(iu*1.7+J*2.)))-.098;if(z<best){best=z;m=3.+mod(iu+J,2.);}}
 return vec2(best,m);}
float map(vec3 p){return at(p).x*.8;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){float x=march(ro,rd,NEAR,FAR,100,.95);vec3 bg=mix(pal(0),pal(1),.55*exp(-3.*dot(rd.xy-vec2(-.12,.1),rd.xy-vec2(-.12,.1))));if(x<0.)return bg*.6;vec3 p=ro+rd*x;vec3 n=nrm(p,.003);float m=at(p).y;vec3 L=normalize(vec3(-.5,.75,-.45)),B=normalize(vec3(.45,.25,.85));
 float th=0.;for(int i=1;i<=4;i++)th+=max(0.,.12*float(i)-map(p-n*.12*float(i)*(.6+.8*rnd())));th=exp(-th*2.2);float sh=shade_(p,L,2.);float o=ao(p,n,.32);float nv=sat(-dot(n,rd));vec3 al=m<.5?pal(2):m<1.5?pal(3):m<2.5?pal(4):m<3.5?pal(2):pal(3);
 vec3 c=al*(.10+.75*sat(dot(n,L)*.7+.3)*sh)*(.2+.8*o);c+=al*pal(3)*pow(sat(dot(rd,B)*.5+.5),2.)*th*.55;c+=pal(5)*pow(1.-nv,3.)*.55*o;vec3 r=reflect(rd,n);c+=studio(r).x*.35*sh+studio(r).y*.5*pal(5);return mix(c,bg*.6,smoothstep(uCam.x-.8,uCam.x+2.9,x));}`},
flux:{palette:['#040108','#2c0838','#b01c26','#ff8420','#ffdf9c'],about:'A magnetic rope above the surface of the Sun',look:{grain:.03,exp:1.1,glow:.30,hal:.25,vig:.2},cam:{dist:4.6,fov:30,focus:-.4,blur:.010},map:`
float map(vec3 p){return sym(p).c;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec3 c=vec3(0);float a=VA,b=VB;const int N=54;float dx=(b-a)/float(N),x=a+dx*rnd();float tr=1.;
 for(int i=0;i<N;i++){vec3 p=ro+rd*x;vec3 w=n4(p*1.25+vec3(7.31,3.77,T*.25)).xyz-.5;Sy y=sym(p+w*.24*min(1.,uSym.z/.34));float s=y.s-T*.9;float ang=y.a+s*1.5;vec2 q=vec2(cos(ang),sin(ang))*(1.+y.c*1.5);
  float fl=n1(vec3(q*9.,s*.55))*.50+.30*n1(vec3(q*23.,s*.9+4.))+.20*n1(vec3(q*52.,s*1.1+9.));fl=pow(sat(fl*2.15-.62),3.4)*1.25;float env=exp(-pow(y.c/(uSym.z*1.05),2.)*1.5);float core=exp(-pow(y.c/(uSym.z*.31),2.));float gap=.35+.65*smoothstep(.35,.65,n1(vec3(s*.8,y.id*5.,T*.5)));
  float e=(env*fl*7.5*gap+core*.8)*SEAM(y)*clamp(.16/uSym.z,1.,3.);c+=tr*ramp(sat(e*.30+.04))*e*dx*1.15;tr*=exp(-e*dx*.55);
  float wisp=pow(sat(n1(vec3(p.x*1.4+w.x*3.,p.y*7.+w.y*6.,p.z*3.+T*.2))*1.5-.62),3.);c+=tr*ramp(.35)*wisp*dx*.55*exp(-y.c*.7);x+=dx;}
 return c+pal(0)*.4;}`},
ink:{palette:['#efe9df','#123a7a','#b3142c'],about:'Two inks meet in water',look:{grain:.03,exp:1.05,glow:.06,vig:.12},cam:{dist:4.6,fov:30,focus:-.4,blur:.012},map:`
float dens(vec3 p,out float id){vec3 w=n4(p*1.15+vec3(5.37-T*.18,8.61,T*.10)).xyz-.5;vec3 w2=n4(p*2.3+w*1.6+vec3(-T*.30,3.,T*.16)).xyz-.5;vec3 u=p+w*.55+w2*.34;Sy y=sym(u);id=y.id;float s=y.s-T*.3;float sheet=abs(n1(vec3(u.yz*3.2+w2.xy*2.,s*1.1))-.5)*2.;float sheet2=abs(n1(vec3(u.yz*7.5+w2.yz*3.,s*2.4+7.))-.5)*2.;float sheet3=abs(n1(vec3(u.yz*17.+w2.xz*5.,s*4.6+3.))-.5)*2.;
 float e=smoothstep(uSym.z*1.35,uSym.z*.25,y.c);float d=e*(pow(1.-sheet,9.)*1.9+pow(1.-sheet2,9.)*1.3*e+pow(1.-sheet3,8.)*.9*e*e+.018*e);return d;}
float map(vec3 p){return sym(p).c;}`,shot:`
vec3 shot(vec3 ro,vec3 rd){vec3 tr=vec3(1.),c=vec3(0);float a=VA,b=VB;const int N=46;float dx=(b-a)/float(N),x=a+dx*rnd();vec3 L=normalize(vec3(-.4,.8,-.3));vec3 bg=pal(0)*(1.05-.55*dot(rd.xy,rd.xy)*4.);
 for(int i=0;i<N;i++){vec3 p=ro+rd*x;float id,i2;float d=dens(p,id);if(d>.01){float sh=dens(p+L*.16,i2)+dens(p+L*.42,i2);vec3 al=id<.5?pal(1):pal(2);vec3 ex=(1.-al*.93)*d*8.;float li=exp(-sh*1.5);c+=tr*al*d*dx*8.*(.20+.95*li)*.62;tr*=exp(-ex*dx*1.3);}x+=dx;}
 return bg*tr+c;}`},
};
