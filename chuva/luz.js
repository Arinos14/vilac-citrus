export const COMUM=`precision highp float;
#define sat(x) clamp(x,0.,1.)
const vec3 L=vec3(-.40,.62,.675);
uniform vec3 uParede;
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float vn(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 a=vec4(h33(i).x,h33(i+vec3(1,0,0)).x,h33(i+vec3(0,1,0)).x,h33(i+vec3(1,1,0)).x),b=vec4(h33(i+vec3(0,0,1)).x,h33(i+vec3(1,0,1)).x,h33(i+vec3(0,1,1)).x,h33(i+vec3(1,1,1)).x); vec4 c=mix(a,b,f.z); vec2 d=mix(c.xz,c.yw,f.x); return mix(d.x,d.y,f.y); }
vec3 saida(vec3 c){ c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); return pow(sat(c),vec3(1./2.2)); }

float janela(vec3 d,vec3 c,vec3 u,float a,float b,float s){ float k=dot(d,c); if(k<=.05) return 0.; vec3 v=cross(c,u); vec2 q=vec2(dot(d,u),dot(d,v))/k; return smoothstep(a+s,a-s,abs(q.x))*smoothstep(b+s,b-s,abs(q.y)); }
vec3 estudio(vec3 d,float s){ vec3 c=mix(uParede*uParede*.10,uParede*vec3(.62,.70,.62)+vec3(.05,.08,.05),smoothstep(-.75,.75,d.y));
  c+=vec3(1.,.985,.93)*4.2*janela(d,vec3(-.40,.62,.675),vec3(.8603,.0,.5098),.36,.30,s);
  c+=vec3(1.,.99,.95)*2.4*janela(d,vec3(.8944,.2683,.3578),vec3(-.3714,.0,.9285),.13,.62,s);
  return c; }
`,SOMBRA=`
uniform highp sampler2DShadow uMapa; uniform mat4 uLuzM; uniform float uTexel,uSombra;
float sombra(vec3 p,vec3 n,float raio){ if(uSombra<.5) return 1.; vec4 q=uLuzM*vec4(p+n*2.2,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.; float v=0.;
  for(int i=0;i<TAPS;i++){ float f=float(i)+.5, r=sqrt(f/float(TAPS))*raio, a=f*2.39996; v+=texture(uMapa,vec3(s.xy+vec2(cos(a),sin(a))*r*uTexel,s.z-.0012-.0004*r)); } return v/float(TAPS); }
`,ASSA_V="varying vec2 k; void main(){ k=uv; gl_Position=vec4(position.xy,0.,1.); }",ASSA_F=COMUM+`
varying vec2 k; uniform float uQual;
vec4 poros(vec3 p,float w0){ vec3 i=floor(p); vec4 s=vec4(0.); for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){ vec3 g=i+vec3(float(x),float(y),float(z)); vec3 h=h33(g+11.); vec3 d=p-(g+.15+h*.7); float w=w0*(.7+h.x*.8); float e=exp(-dot(d,d)*w)*(.55+.6*h.y); s+=vec4(2.*w*d*e,e); } return s; }
void main(){
  float ph=k.x*6.2831853, th=(1.-k.y)*3.14159265; vec3 n=vec3(-cos(ph)*sin(th),cos(th),sin(ph)*sin(th)), o=n;
  vec4 a=poros(o*15.,5.6), b=poros(o*5.6+7.,2.4); vec3 g=a.xyz*.060+b.xyz*.040; g-=n*dot(g,n); vec3 q=normalize(n+g);
  float gota=0.; for(int e=0;e<2;e++){ float K=e==0?6.:13.; vec3 u=n*K, i=floor(u); for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){ vec3 c=i+vec3(float(x),float(y),float(z)), h=h33(c*1.7+4.+float(e)*9.); if(h.x>(e==0?.17:.05)) continue; vec3 ce=normalize(c+.2+h.yzx*.6)*K; float R=.13+.40*h.y*h.y; vec3 d=u-ce; float dd=length(d)/R; if(dd<1.){ gota=max(gota,smoothstep(1.,.80,dd)); vec3 t=d-n*dot(d,n); q=normalize(n*sqrt(max(1.-dd*dd*.86,.05))+t/R*.95); } } }
  float topo=smoothstep(.30,.03,th), ponta=smoothstep(.60,.0,3.14159265-th), m1=vn(o*2.1+11.), m2=vn(o*5.3+3.), m3=vn(o*38.);
  vec3 alb=mix(vec3(.008,.040,.009),vec3(.014,.062,.011),smoothstep(.2,.8,m1*.65+m2*.35)); alb=mix(alb,vec3(.036,.115,.020),ponta*.45+topo*.22);
  alb*=1.-.30*(a.w-.40); alb=mix(alb,vec3(.10,.21,.045),smoothstep(.80,.93,m3)*.14);
  
  float est=.080*(1.+.24*cos(ph*5.)); float mk=smoothstep(est+.014,est-.008,th); alb=mix(alb,vec3(.045,.110,.026),mk*.8); alb*=1.-.55*smoothstep(.024,.0,abs(th-est-.012)); alb=mix(alb,vec3(.060,.120,.030),smoothstep(.030,.018,th)*.8); gota*=smoothstep(.12,.2,th);
  if(uQual<.5) gl_FragColor=vec4(q*.5+.5,gota); else gl_FragColor=vec4(sqrt(alb*2.4),sat(1.-topo*.45-mk*.1-.18*a.w));
}`,LIMAO_V=`
attribute vec4 aQ,aV0,aV1,aV2,aV3,aV4; varying vec3 vN,vP; varying vec2 vU; flat varying vec4 fQ,f0,f1,f2,f3,f4; flat varying vec2 fT;
void main(){ mat4 m=instanceMatrix; vN=normalize(mat3(m)*normal); vec4 w=m*vec4(position,1.); vP=w.xyz; vU=uv; fQ=aQ; f0=aV0; f1=aV1; f2=aV2; f3=aV3; f4=aV4; fT=vec2(fract(float(gl_InstanceID)*.6180),length(m[0].xyz)); gl_Position=projectionMatrix*viewMatrix*w; }`,LIMAO_F=COMUM+SOMBRA+`
varying vec3 vN,vP; varying vec2 vU; flat varying vec4 fQ,f0,f1,f2,f3,f4; flat varying vec2 fT; uniform sampler2D uPele,uCor; uniform float uD; uniform vec2 uCaixa;
vec3 gira(vec3 v){ return v+2.*cross(fQ.xyz,cross(fQ.xyz,v)+fQ.w*v); }
float oc(vec4 e,vec3 n){ vec3 d=e.xyz-vP; float l2=dot(d,d), nl=dot(n,d)/sqrt(l2); return 1.-.92*min(1.,e.w*e.w/l2)*sat(nl*.80+.20); }
void main(){
  vec4 t=texture2D(uPele,vU), kc=texture2D(uCor,vU); vec3 alb=kc.rgb*kc.rgb/2.4, V=normalize(cameraPosition-vP), n0=normalize(vN), n=normalize(gira(t.rgb*2.-1.)), nm=normalize(n0+n);
  float gota=t.a, nv=sat(dot(n0,V));
  alb*=mix(vec3(.80,.86,.85),vec3(1.22,1.12,1.02),fT.x);
  float ao=oc(f0,n0)*oc(f1,n0)*oc(f2,n0)*oc(f3,n0)*oc(f4,n0); ao*=1.-.55*sat(-n0.z*.7+.3)*exp(-max(0.,vP.z+uD)/fT.y*1.1); float ac=ao*ao*.35+ao*.65;
  float sh=sombra(vP,n0,2.2), nl=dot(gota>.5?n0:nm,L), nl0=dot(n0,L); vec3 K=vec3(1.,.985,.93)*2.75;
  vec3 c=alb*K*sat(nl)*sh;
  c+=alb*alb*vec3(4.2,3.6,1.2)*K*smoothstep(-.45,.25,nl0)*(1.-smoothstep(0.,.65,nl0))*.5*mix(.3,1.,sh);          
  c+=alb*mix(vec3(.26,.25,.10)*(uParede.r+.2),vec3(.74,.84,.74),n0.y*.5+.5)*.82*ac;
  c+=alb*vec3(1.1,1.25,.45)*pow(1.-nv,2.6)*.55*ac; c*=mix(.62,1.,kc.a);
  vec3 nr=gota>.5?n:normalize(n0+n*.75), R=reflect(-V,nr); float F=.042+.60*pow(1.-sat(dot(nr,V)),4.8);
  c+=estudio(normalize(R+nr*.06),gota>.5?.04:.13)*F*kc.a*ac*mix(.45,1.,sh);
  if(gota>.01){ vec3 g=c*(.62+1.0*sat(-dot(n-n0,L)*1.6+.25)); vec3 H=normalize(L+V); g+=vec3(1.)*pow(sat(dot(n,H)),90.)*1.1*gota*sh; c=mix(c,g,gota); }
  gl_FragColor=vec4(saida(c),1.);
}`,FUNDO_V="varying vec3 vN,vP,vO; varying vec2 vU; void main(){ vO=position; vU=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",BLOCO_F=COMUM+SOMBRA+`
varying vec3 vN,vP,vO; varying vec2 vU; uniform vec3 uCor,uTom,uSom; uniform float uBrilho,uD,uTemArte,uChapado; uniform sampler2D uArte; uniform vec4 uArteQ;
void main(){ vec3 n=normalize(vN),V=normalize(cameraPosition-vP), alb=uCor, arte=vec3(0.); if(uTemArte>.5&&n.z>.6){ arte=texture2D(uArte,(vO.xy-uArteQ.xy)/uArteQ.zw).rgb; }
  float sh=sombra(vP,n,3.), fz=sat(1.+vP.z/uD), nl=sat(dot(n,L)); vec3 K=vec3(1.,.985,.93);
  float ao=mix(.42,1.,smoothstep(.0,.75,fz)); ao=mix(ao,1.,sat(n.z));                                         
  vec3 c=alb*K*1.55*nl*sh+alb*mix(uParede*.42,vec3(.88,.92,.86),n.y*.5+.5)*.62*ao;
  vec3 R=reflect(-V,n); float F=.035+.45*pow(1.-sat(dot(n,V)),5.); c+=estudio(R,.22)*F*uBrilho*ao*mix(.35,1.,sh);
  c=saida(c); vec3 re=saida(estudio(R,.22)*F*uBrilho);
  if(uTemArte>.5&&n.z>.6) c=arte*mix(vec3(.74,.74,.70),vec3(1.02),sh)+re*.35*sh;
  if(uChapado>.5) c=uTom*mix(uSom,vec3(1.),sh)*(n.y>.5?mix(.90,.99,smoothstep(-uD,0.,vP.z)):n.z>.5?.90:.72);
  gl_FragColor=vec4(c,1.); }`,PAREDE_F=COMUM+SOMBRA+`
varying vec3 vN,vP,vO; varying vec2 vU; uniform vec3 uTom,uSom; uniform vec4 uVista; uniform float uD,uChaoY,uChaoOn;
void main(){ vec2 q=(vP.xy-uVista.xy)/uVista.zw; float sh=sombra(vP+vec3(0.,0.,1.),vec3(0.),RAIOP); vec3 n=normalize(vN);
  float luz=1.+.045*smoothstep(1.1,.0,length(q-vec2(-.15,.15)))-.10*smoothstep(-.1,-1.1,q.y);
  if(n.y>.5) luz=mix(.90,1.,smoothstep(-uD,uD*.9,vP.z));
  vec3 c=uTom*luz; c*=mix(uSom,vec3(1.),sh);
  gl_FragColor=vec4(c+(h33(vec3(gl_FragCoord.xy,1.)).x-.5)/255.,1.); }`,MANCHA_V="attribute float aF; varying vec2 k; varying float f; void main(){ k=uv*2.-1.; f=aF; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",MANCHA_F="precision highp float; varying vec2 k; varying float f; void main(){ float r=dot(k,k); if(r>1.) discard; float a=f*pow(1.-r,1.6); gl_FragColor=vec4(vec3(1.)-vec3(.60,.46,.62)*a,1.); }";
