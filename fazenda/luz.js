import*as n from"three";export const RAJADAS=6,LAMPADAS=4;const h=(t=0,i=0,x=0)=>({value:new n.Vector3(t,i,x)});export const U={uLuz:h(0,1,0),uLuzCor:h(1,1,1),uSolDir:h(0,1,0),uZen:h(),uHor:h(),uBrilho:h(),uAmbCeu:h(),uAmbChao:h(),uNuvCor:h(),uNuvSombra:h(),uNoite:{value:0},uTempo:{value:0},uExp:{value:1},uLinear:{value:0},uNev:{value:1},uMapa:{value:new n.Vector3(-470,-620,940)},uAlt:{value:null},uRuido:{value:null},uChao:{value:null},uRaj:{value:Array.from({length:RAJADAS},()=>new n.Vector4(0,0,0,20))},uRajDir:{value:Array.from({length:RAJADAS},()=>new n.Vector2)},uLamp:{value:Array.from({length:LAMPADAS},()=>new n.Vector4(0,-100,0,1))},uLampCor:{value:Array.from({length:LAMPADAS},()=>new n.Vector3)},uGrade:{value:new n.Vector4},uTela:{value:new n.Vector2(1,1)},uChuva:{value:0},uMundo:{value:0},uFrente:{value:new n.Vector2(0,0)},uMonte:{value:Array.from({length:12},()=>new n.Vector4(0,0,0,40))},uAno:{value:0},uAnoLuz:{value:0},uFruto:{value:.4},uCheio:{value:new Float32Array(12)},uObj:{value:Array.from({length:8},()=>new n.Vector4(0,0,0,0))},uObjLiga:{value:0},uT0:{value:null},uT1:{value:null},uT2:{value:null},uGalho:{value:null},uGalhoN:{value:null},uImp:{value:null},uImpN:{value:null}},VERT=`
precision highp float; precision highp int; precision highp sampler2D;
uniform vec3 uLuz,uLuzCor,uSolDir,uZen,uHor,uBrilho,uAmbCeu,uAmbChao,uMapa;
uniform float uNoite,uTempo,uExp,uLinear,uNev,uChuva,uMundo,uAno,uAnoLuz,uFruto;
uniform float uCheio[12]; uniform vec4 uMonte[12]; uniform vec2 uFrente; uniform vec4 uObj[8]; uniform float uObjLiga;
uniform sampler2D uAlt,uRuido;
uniform vec4 uRaj[${RAJADAS}]; uniform vec2 uRajDir[${RAJADAS}];
uniform vec4 uLamp[${LAMPADAS}]; uniform vec3 uLampCor[${LAMPADAS}];
uniform vec4 uGrade; uniform vec2 uTela;
#define sat(x) clamp(x,0.,1.)
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}

vec3 ceuBase(vec3 d){
  float y=max(d.y,0.);
  float s=sat(dot(d,uSolDir));
  
  float lado=dot(normalize(d.xz+1e-5),normalize(uSolDir.xz+1e-5))*.5+.5;
  vec3 hor=mix(mix(uHor*vec3(1.05,.86,.95),uZen*1.3+uHor*.55,.45),uHor,smoothstep(.10,.98,lado));
  float tz=1.-exp(-y*4.6); vec3 c=mix(hor,uZen,tz)*mix(vec3(1.),vec3(.76,1.16,1.10),4.*tz*(1.-tz)*(1.-uNoite)*sat(uBrilho.r-.6));
  c+=uBrilho*(pow(s,5.)*.28*exp(-y*3.2)+pow(s,28.)*.32+pow(s,260.)*.9);
  return c;
}

vec3 onda(vec3 c,vec2 x,float d){
  if(uFrente.y<=0.)return c;
  float s=length(vec2(x.x*.8,x.y+60.))-uFrente.x+(texture2D(uRuido,x/190.).r-.5)*70.;
  float a=smoothstep(26.,-60.,s), n=texture2D(uRuido,x/9.+uTempo*.05).r;
  float cr=exp(-s*s/260.)*(.25+1.5*n*n)+exp(-pow(max(-s,0.)/70.,1.2))*step(s,0.)*.16+exp(-max(s,0.)/60.)*step(0.,s)*.05;
  vec3 noite=c*mix(vec3(.030,.050,.045),vec3(.9),smoothstep(900.,9000.,d));
  return mix(c,mix(noite,c,a)+vec3(.62,1.10,.13)*cr*2.1*(1.-uLinear*.5),uFrente.y);
}
vec3 nevoa(vec3 c,vec3 p){
  vec3 r=p-cameraPosition; float d=length(r); r/=d;
  float b=1./38., dy=p.y-cameraPosition.y;
  float h0=max(cameraPosition.y,0.); float k=abs(dy)<.5?exp(-p.y*b):(exp(-max(cameraPosition.y,0.)*b)-exp(-max(p.y,0.)*b))/(dy*b);
  float f=1.-exp(-max(d-90.,0.)*(1./15000.+uNev*k/3900.)-pow(d/6500.,2.));
  vec3 alvo=ceuBase(normalize(vec3(r.x,.015+max(r.y,0.),r.z)));
  return onda(mix(c,alvo,f),p.xz,d);
}
float altura(vec2 x,float lod){
  vec2 u=(x-uMapa.xy)/uMapa.z;
  vec2 q=step(0.,u)*step(u,vec2(1.));
  return textureLod(uAlt,u,lod).r*12.*q.x*q.y;
}
#ifndef PASSOS
#define PASSOS 11
#endif

float sombra(vec3 p,float ini){
  float t=ini,s=1.,h=sat(uMundo);
  float horiz=length(uLuz.xz);
  
  float passo=pow(min(11./max(uLuz.y,.07),120.)/ini,1./float(PASSOS));
  for(int i=0;i<PASSOS;i++){
    vec3 q=p+uLuz*t;
    if(q.y>12.)break;
    float a=altura(q.xz,sat(log2(1.+t*horiz*.35))*3.)*h;
    s=min(s,sat(.5+(q.y-a)/(.22+t*.035)));
    t*=passo;
  }
  return s*s*(3.-2.*s);
}
float nuvemSombra(vec2 x){
  float n=texture2D(uRuido,x/1500.+uTempo*vec2(.0052,.0031)).r+(texture2D(uRuido,x/260.+uTempo*.006).g-.5)*.10;
  return mix(1.,smoothstep(.60,.50,n)*.70+.30,.9*(1.-uNoite*.75));
}

float montesSombra(vec3 p){
  if(uAnoLuz<=0.)return 1.;
  vec2 lh=normalize(uLuz.xz); float tg=max(uLuz.y,.05)/length(uLuz.xz), s=1.;
  for(int i=0;i<12;i++){ vec4 m=uMonte[i]; if(m.z<2.)continue; vec2 d=p.xz-m.xy; float a=-dot(d,lh); if(a<-m.w)continue;
    float pe=abs(d.x*lh.y-d.y*lh.x); s=min(s,smoothstep(-5.,9.,p.y+max(a,0.)*tg-m.z*pow(sat(1.-pe/m.w),1.12))); }
  return mix(1.,s,.85);
}

float objSombra(vec2 x){
  if(uObjLiga<=0.)return 1.;
  vec2 lh=normalize(uLuz.xz); float tg=max(uLuz.y,.05)/length(uLuz.xz), s=1.;
  for(int i=0;i<8;i++){ vec4 m=uObj[i]; if(m.w<=0.)continue; vec2 d=x-m.xy; float a=-dot(d,lh), pe=abs(d.x*lh.y-d.y*lh.x), m2=.06+max(a,0.)*.022;
    float k=smoothstep(m.z+m2,m.z-m2,pe)*smoothstep(-m.z-.1,-m.z+.3,a)*smoothstep(m.w+m2*2.,m.w-m2*2.,(a-m.z)*tg); s=min(s,1.-k); }
  return mix(1.,s,uObjLiga);
}
float montesLuz(vec2 x){
  if(uAnoLuz<=0.)return 0.;
  float g=0.; for(int i=0;i<12;i++){ vec4 m=uMonte[i]; vec2 d=x-m.xy; g+=m.z/70.*exp(-dot(d,d)/3600.); }
  return g*uAnoLuz;
}
vec3 lampadas(vec3 p,vec3 n){
  vec3 c=vec3(0.);
  for(int i=0;i<${LAMPADAS};i++){
    vec3 l=uLamp[i].xyz-p; float d2=dot(l,l),r=uLamp[i].w;
    float a=r*r/(d2+r*r*.35); a*=sat(1.-d2/(r*r*30.));
    c+=uLampCor[i]*a*(.35+.65*sat(dot(n,l)/sqrt(d2)));
  }
  return c;
}

vec3 vento(vec2 x){
  float g=texture2D(uRuido,x/210.-uTempo*vec2(.028,.017)).r;
  g=smoothstep(.42,.74,g);
  vec3 w=vec3(vec2(.8,.6)*g*.5,g*.5);
  for(int i=0;i<${RAJADAS};i++){
    vec2 d=x-uRaj[i].xy; float f=uRaj[i].z*exp(-dot(d,d)/(uRaj[i].w*uRaj[i].w));
    w+=vec3((uRajDir[i]*.7+normalize(d+.001)*.5)*f,f);
  }
  return w;
}
vec3 folha(vec3 alb,vec3 n,vec3 p,float s,float ao,float brilho){
  vec3 V=normalize(cameraPosition-p);
  float nl=dot(n,uLuz);
  vec3 L=uLuzCor*s;
  vec3 c=alb*L*sat(nl*.85+.15);
  float contra=pow(sat(dot(-V,uLuz)),2.5);
  c+=alb*vec3(1.75,2.0,.34)*L*(.07+contra*1.25)*sat(.55-nl*.55)*ao;
  vec3 H=normalize(uLuz+V); float f=.04+.96*pow(1.-sat(dot(V,H)),5.);
  c+=L*pow(sat(dot(n,H)),34.)*(.22+f)*brilho;
  c+=alb*mix(uAmbChao,uAmbCeu,n.y*.5+.5)*ao*1.35;
  float fr=pow(1.-sat(dot(n,V)),4.);
  c+=uAmbCeu*(fr*.10+.012)*ao*brilho;
  c+=alb*lampadas(p,n)*ao;
  return c;
}

vec3 dado(vec3 c,float aceso){ float l=dot(c,vec3(.3,.55,.15)); return mix(c,mix(vec3(l),c,.35)*vec3(.17,.30,.36),uAnoLuz*(1.-aceso)*.42); }
vec3 aces(vec3 v){
  v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;
  v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);
  return sat(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*v);
}

float escurece(vec2 fc){
  vec2 u=fc/uTela;
  float esc=1.-uGrade.x*smoothstep(.72,.08,u.x);
  esc*=1.-uGrade.y*smoothstep(.55,.0,u.y);
  esc*=1.-uGrade.z*smoothstep(.45,1.,u.y);
  vec2 q=u-.5; esc*=1.-uGrade.w*smoothstep(.12,.62,dot(q,q)*1.6);
  return esc;
}
vec3 revelar(vec3 c,vec2 fc){
  float esc=escurece(fc);
  c=aces(c*uExp*esc);
  c=mix(c*12.92,1.055*pow(max(c,1e-5),vec3(1./2.4))-.055,step(.0031308,c));
  
  c=mix(c,c*c*(3.-2.*c),.24); float lu=dot(c,vec3(.3,.58,.12)); c=sat(mix(vec3(lu),c,1.10));
  return c+(h21(fc+fract(uTempo)*61.)-.5)/200.;
}
`,COMUM=VERT+`vec4 saida(vec3 c,float a){ return uLinear>.5?vec4(min(c,vec3(30.)),a):vec4(revelar(c,gl_FragCoord.xy),a); }
`;const w=t=>t.flat(),C=[[-16,w([[.004,.013,.046],[.034,.088,.165],[.92,1.3,1.85],[.03,.066,.135],[.016,.024,.034],[0,0,0],[.045,.07,.12],[.006,.013,.03]]),.8],[-7,w([[.011,.03,.11],[.17,.13,.2],[.45,.6,1],[.048,.08,.17],[.022,.022,.03],[.3,.1,.05],[.16,.09,.13],[.03,.035,.07]]),1.3],[-1,w([[.05,.09,.27],[.78,.33,.18],[2.6,.85,.28],[.2,.22,.36],[.15,.09,.07],[1.7,.52,.14],[1.15,.42,.24],[.15,.12,.22]]),1.1],[7,w([[.05,.175,.5],[.86,.56,.33],[7.6,4.5,2],[.24,.35,.6],[.3,.17,.09],[2.3,1.02,.34],[2,1.25,.78],[.3,.29,.4]]),.85],[20,w([[.07,.23,.64],[.6,.67,.72],[6,4.6,3],[.29,.4,.58],[.26,.17,.115],[.8,.62,.42],[1.35,1.2,1.05],[.42,.46,.56]]),.8],[55,w([[.07,.23,.66],[.5,.65,.8],[4.7,4.25,3.6],[.34,.48,.7],[.3,.21,.15],[.4,.4,.36],[1.35,1.35,1.35],[.5,.57,.68]]),.55]],T=["uZen","uHor","uLuzCor","uAmbCeu","uAmbChao","uBrilho","uNuvCor","uNuvSombra"],q=w([[.001,.004,.006],[.006,.048,.034],[.004,.018,.01],[.004,.016,.01],[.002,.006,.004],[0,0,0],[.003,.01,.009],[.001,.004,.004]]),k=new n.Vector3(-.3,.3,-.9).normalize();export function aplicarLuz(t,i,x){let y=0;for(;y<C.length-2&&i>C[y+1][0];)y++;const p=C[y],u=C[y+1];let d=Math.min(1,Math.max(0,(i-p[0])/(u[0]-p[0])));d=d*d*(3-2*d);const s=x;T.forEach((m,l)=>{const c=a=>{const o=p[1][l*3+a]+(u[1][l*3+a]-p[1][l*3+a])*d;return q[l*3+a]*(1-s)+o*s};U[m].value.set(c(0),c(1),c(2))}),U.uNev.value=p[2]+(u[2]-p[2])*d,U.uSolDir.value.copy(t);const e=i<-5,r=e?Math.min(1,(-5-i)/4):Math.min(1,Math.max(0,(i+5)/4));U.uLuzCor.value.multiplyScalar(r),U.uLuz.value.copy(e?k:t),U.uLuz.value.y<.035&&(U.uLuz.value.y=.035,U.uLuz.value.normalize());const v=Math.min(1,Math.max(0,(1-i)/9));U.uNoite.value=v*(0+s),U.uExp.value=1+v*.75*s}const D=-5.43*Math.PI/180,F=-36.73;export function sol(t,i,x){const y=Date.UTC(t.getUTCFullYear(),0,0),p=Math.floor((t-y)/864e5),u=2*Math.PI/365*(p-1+(i-12)/24),d=229.18*(75e-6+.001868*Math.cos(u)-.032077*Math.sin(u)-.014615*Math.cos(2*u)-.040849*Math.sin(2*u)),s=.006918-.399912*Math.cos(u)+.070257*Math.sin(u)-.006758*Math.cos(2*u)+907e-6*Math.sin(2*u)-.002697*Math.cos(3*u)+.00148*Math.sin(3*u),r=((i*60+d+4*F+180)/4-180)*Math.PI/180,v=Math.sin(D)*Math.sin(s)+Math.cos(D)*Math.cos(s)*Math.cos(r),m=Math.asin(v),l=-Math.cos(s)*Math.sin(r),c=Math.cos(D)*Math.sin(s)-Math.sin(D)*Math.cos(s)*Math.cos(r),a=.14;if(x){const o=c,f=l;x.set(o*Math.cos(a)-f*Math.sin(a),v,o*Math.sin(a)+f*Math.cos(a)).normalize()}return m*180/Math.PI}export function criarCeu(){const t=new n.ShaderMaterial({uniforms:{...U},side:n.BackSide,depthWrite:!1,depthTest:!0,vertexShader:"varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:COMUM+`
    uniform vec3 uNuvCor,uNuvSombra; varying vec3 vD;
    float dens(vec2 p){
      float a=texture2D(uRuido,p*.055+uTempo*.0006).r;
      float b=texture2D(uRuido,p*.21-uTempo*.0011).g;
      float c=texture2D(uRuido,p*.83).r;
      return a*.68+b*.25+c*.07;
    }
    void main(){
      vec3 d=normalize(vD); vec3 c=ceuBase(d);
      float s=sat(dot(d,uSolDir));
      
      {float ds=dot(d,uSolDir); c+=uBrilho*(16.*smoothstep(.99976,.99990,ds)+2.2*pow(sat(ds),2600.)+.55*pow(sat(ds),320.));}
      if(uNoite>.01&&d.y>0.){
        
        vec3 e=vec3(0.);
        for(int k=0;k<3;k++){
          float q=k==0?95.:k==1?190.:360.; vec3 g=d*q, id=floor(g); vec3 r=h33(id+float(k)*17.);
          float dd=length(fract(g)-.5-(r-.5)*.6);
          float mag=step(k==0?.955:k==1?.93:.90,r.x)*(k==0?2.6:k==1?1.15:.55);
          float pisca=.75+.25*sin(uTempo*(1.+r.y*2.)+r.z*40.);
          e+=mix(vec3(.75,.85,1.),vec3(1.,.86,.68),r.y)*mag*pisca*smoothstep(k==0?.12:.16,.0,dd);
        }
        float faixa=exp(-pow(dot(d,normalize(vec3(.55,.32,-.6))),2.)*16.);
        float po=texture2D(uRuido,d.xz*.55+d.y*.4).r*texture2D(uRuido,d.xy*1.4).g;
        e*=1.+faixa*2.2; e+=mix(vec3(.06,.085,.17),vec3(.16,.12,.13),smoothstep(.2,.5,po))*faixa*smoothstep(.08,.42,po)*1.9;
        
        float lm=dot(d,normalize(vec3(-.30,.30,-.90)));
        vec3 disco=vec3(1.25,1.2,1.05)*smoothstep(.99915,.99928,lm)*(.7+.5*texture2D(uRuido,d.xy*9.).r);
        disco*=smoothstep(.55,.95,uNoite);
        e+=disco*1.6+smoothstep(.55,.95,uNoite)*vec3(.13,.19,.30)*(pow(sat(lm),500.)*1.5+pow(sat(lm),30.)*.42);
        c+=e*(1.-uLinear*.7)*uNoite*smoothstep(.0,.16,d.y);
      }
      if(d.y>.004){
        vec2 p=d.xz/(d.y+.16)*3.4;
        float n=dens(p);
        vec2 ls=normalize(uLuz.xz+.0001);
        float n2=dens(p+ls*.55/(1.+uLuz.y*2.));
        float cob=smoothstep(.50,.68,n)*smoothstep(.02,.16,d.y);
        float luz=sat(.55+(n-n2)*5.5-(n-.55)*1.4);
        vec3 nc=mix(uNuvSombra,uNuvCor,luz);
        nc+=uBrilho*pow(s,9.)*(1.-cob*.75)*.85;
        nc=mix(ceuBase(vec3(d.x,.02,d.z)),nc,smoothstep(.0,.22,d.y)*.8+.2);
        c=mix(c,nc,cob*.94);
      }
      gl_FragColor=saida(dado(c,.75),1.);
    }`}),i=new n.Mesh(new n.SphereGeometry(1,32,20),t);return i.frustumCulled=!1,i.renderOrder=50,i}export function criarRuido(t=512){const i=new Uint8Array(t*t*4),x=(e,r,v)=>{let m=e*374761393+r*668265263+v*2147483647|0;return m=Math.imul(m^m>>>13,1274126177),((m^m>>>16)>>>0)/4294967296},y=(e,r,v,m)=>{const l=new Float32Array(e*e);for(let c=0;c<e;c++)for(let a=0;a<e;a++)l[c*e+a]=x(a,c,r);for(let c=0;c<t;c++){const a=c/t*e,o=a|0,f=(o+1)%e;let M=a-o;M=M*M*(3-2*M);for(let g=0;g<t;g++){const b=g/t*e,z=b|0,A=(z+1)%e;let L=b-z;L=L*L*(3-2*L);const S=l[o*e+z]+(l[o*e+A]-l[o*e+z])*L,R=l[f*e+z]+(l[f*e+A]-l[f*e+z])*L;v[c*t+g]+=(S+(R-S)*M)*m}}},p=(e,r,v)=>{const m=new Float32Array(t*t);let l=.5;e.forEach((o,f)=>{y(o,r+f*7,m,l),l*=.52});let c=1e9,a=-1e9;for(const o of m)o<c&&(c=o),o>a&&(a=o);for(let o=0;o<m.length;o++)i[o*4+v]=(m[o]-c)/(a-c)*255};p([4,8,16,32,64,128],3,0),p([5,11,23,47,95,190],91,1),p([128,256,512],55,3);const u=20,d=[];for(let e=0;e<u;e++)for(let r=0;r<u;r++)d.push([r+x(r,e,7),e+x(r,e,8),x(r,e,9)]);for(let e=0;e<t;e++)for(let r=0;r<t;r++){const v=r/t*u,m=e/t*u,l=v|0,c=m|0;let a=9;for(let o=-1;o<2;o++)for(let f=-1;f<2;f++){const M=(l+f+u)%u,g=(c+o+u)%u,b=d[g*u+M],z=l+f+b[0]-M-v,A=c+o+b[1]-g-m,L=.55+b[2]*.5,S=Math.sqrt(z*z+A*A)/L;S<a&&(a=S)}i[(e*t+r)*4+2]=Math.max(0,1-a)*255}const s=new n.DataTexture(i,t,t,n.RGBAFormat);return s.wrapS=s.wrapT=n.RepeatWrapping,s.magFilter=n.LinearFilter,s.minFilter=n.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}
