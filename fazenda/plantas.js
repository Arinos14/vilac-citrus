import*as y from"three";import{U as B,COMUM as Q,VERT as W}from"./luz.js";export function aleatorio(l){return()=>{l|=0,l=l+1831565813|0;let s=Math.imul(l^l>>>15,1|l);return s=s+Math.imul(s^s>>>7,61|s)^s,((s^s>>>14)>>>0)/4294967296}}export class Malha{constructor(){this.p=[],this.n=[],this.u=[],this.i=[],this.f=[]}v(s,e,t,i){return this.p.push(s.x,s.y,s.z),this.n.push(e.x,e.y,e.z),this.u.push(t[0],t[1]),this.i.push(i[0],i[1],i[2],i[3]||0),this.p.length/3-1}geo(){const s=new y.BufferGeometry;return s.setAttribute("position",new y.Float32BufferAttribute(this.p,3)),s.setAttribute("normal",new y.Float32BufferAttribute(this.n,3)),s.setAttribute("uv",new y.Float32BufferAttribute(this.u,2)),s.setAttribute("aInfo",new y.Float32BufferAttribute(this.i,4)),s.setIndex(this.f),s}}const c=(l,s,e)=>new y.Vector3(l,s,e);export function folhaEm(l,s,e,t,i,b,F,x=3,u=6,h=.5,o=.35,n=.04){const d=e.clone().normalize(),z=c().crossVectors(d,t).normalize(),r=c().crossVectors(z,d).normalize(),V=l.p.length/3,p=(a,m)=>{const w=b*.5*Math.pow(Math.sin(Math.PI*Math.pow(m,.86)),.72)*(1-.12*m),M=a*w,C=-h*i*m*m*.5+Math.abs(a)*w*o+Math.sin(m*14+a*2)*n*i*Math.abs(a)*.5,v=m*i*(1-h*.12*m);return s.clone().addScaledVector(z,M).addScaledVector(r,C).addScaledVector(d,v)};for(let a=0;a<=u;a++)for(let m=0;m<=x;m++){const w=m/x*2-1,M=Math.min(.995,Math.max(.005,a/u)),C=.02,v=p(w,M),S=p(Math.min(1,w+C),M).sub(p(Math.max(-1,w-C),M)),g=p(w,Math.min(.999,M+C)).sub(p(w,Math.max(.001,M-C)));let f=c().crossVectors(g,S);f.lengthSq()<1e-14&&(f=r.clone()),f.normalize(),f.dot(r)<0&&f.negate(),l.v(v,f,[w*.5+.5,M],F)}for(let a=0;a<u;a++)for(let m=0;m<x;m++){const w=V+a*(x+1)+m,M=w+1,C=w+x+1,v=C+1;l.f.push(w,C,M,M,C,v)}}export function tuboEm(l,s,e,t,i=6){const b=l.p.length/3;let F=c(.3,.2,1).normalize();s.forEach((x,u)=>{const h=c().subVectors(s[Math.min(u+1,s.length-1)],s[Math.max(0,u-1)]).normalize(),o=c().crossVectors(h,F).normalize(),n=c().crossVectors(o,h);for(let d=0;d<=i;d++){const z=d/i*Math.PI*2,r=o.clone().multiplyScalar(Math.cos(z)).addScaledVector(n,Math.sin(z));l.v(x.clone().addScaledVector(r,e[u]),r,[d/i,u/s.length],t)}});for(let x=0;x<s.length-1;x++)for(let u=0;u<i;u++){const h=b+x*(i+1)+u,o=h+1,n=h+i+1,d=n+1;l.f.push(h,o,n,o,d,n)}}function O(l,s){const e=aleatorio(s),t=new Malha;if(l==="limao")for(let b=0;b<6;b++){const F=(b-2.5)*.56+(e()-.5)*.3,x=.6+e()*.34,u=[],h=[];for(let o=0;o<=10;o++){const n=o/10;u.push(c(Math.sin(F*(1+n*.3))*x*n,-.46+Math.cos(F)*x*n*1.1,Math.sin(n*3)*.08)),h.push(.011*(1-n*.6))}tuboEm(t,u,h,[1,1,e()],5);for(let o=1;o<=10;o++){const n=o===10?3:2;for(let d=0;d<n;d++){const z=o===10?(d-1)*.9:(d?1:-1)*(.7+e()*.5),r=F+z,V=c(Math.sin(r),Math.cos(r),.15+e()*.75),p=c((e()-.5)*.9,(e()-.5)*.5,1),a=.55+.45*(o/10);folhaEm(t,u[o],V,p,.135+e()*.055,.078+e()*.022,[4,a*(.8+e()*.2),e()],4,7,.5+e()*.6,.2+e()*.35,.05)}}}else if(l==="casuarina")for(let i=0;i<26;i++){const b=(e()-.5)*.25,F=(e()-.5)*2.3,x=.5+e()*.45,u=[],h=[];for(let o=0;o<=5;o++){const n=o/5;u.push(c(b+Math.sin(F)*x*n,-.46+(.95*Math.cos(F)*n-.18*n*n*Math.abs(F))*x*1.05+.05,(e()-.5)*.1)),h.push(.006*(1-n*.5))}tuboEm(t,u,h,[4,.5+e()*.5,e()],3);for(let o=1;o<6;o++)for(let n=-1;n<2;n+=2){const d=u[o],z=F+n*(.35+e()*.5),r=.1+e()*.14;tuboEm(t,[d,d.clone().add(c(Math.sin(z)*r,Math.cos(z)*r,.02))],[.005,.002],[4,.6+e()*.4,e()],3)}}else{const i=(b,F,x,u,h)=>{const o=[b.clone()],n=[u];let d=b.clone(),z=F;for(let r=1;r<=4;r++)z+=(e()-.5)*.5,d=d.clone().add(c(Math.sin(z)*x/4,Math.cos(z)*x/4,(e()-.5)*.04)),o.push(d),n.push(u*(1-r*.15));if(tuboEm(t,o,n,[1,.7+e()*.3,e()],3),h>0)for(let r=0;r<3;r++)i(o[2+r%3],z+(e()-.5)*1.9,x*.62,u*.5,h-1);else if(l==="verde")for(let r=0;r<4;r++)folhaEm(t,d,c(Math.sin(z+r-1.5),Math.cos(z+r-1.5),.4),c(e()-.5,0,1),.085,.05,[4,.8,e()],2,3)};for(let b=0;b<5;b++)i(c((e()-.5)*.3,-.47,0),(b-2)*.42,.44,.011,3)}return t.geo()}const st={limaoA:[0,1],limaoB:[1,0],casuarina:[2,2],seca:[3,3],verde:[3,3]};function J(l,s,e){const t=aleatorio(e),i=new Malha,b=(x,u,h,o,n,d)=>{u.normalize();const z=c().crossVectors(h,u).normalize(),r=c().crossVectors(u,z).normalize(),V=t()<.5?1:0,p=t(),a=u,m=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([w,M])=>{const C=x.clone().addScaledVector(z,w*o*.5).addScaledVector(r,M*o*.5);return i.v(C,a,[(d+.008+.984*(V?1-(w*.5+.5):w*.5+.5))/4,M*.5+.5],[0,n,p,0])});i.f.push(m[0],m[1],m[2],m[0],m[2],m[3])},F=st[l];if(l.startsWith("limao")){const x=l==="limaoB",u=x?2.75:3.05,h=x?1.74:1.62,o=u*.5+.08,n=s===2,d=n&&e>=100;n&&(s=0);const z=n?d?620:400:s?210:1050,r=s?1.28:n?d?.74:.58:.66,V=Array.from({length:11},()=>{const g=t()*6.28,f=t()*1.7-.7;return c(Math.cos(g),f,Math.sin(g)).normalize()}),p=g=>{let f=.8;for(const I of V)f+=.24*Math.exp(-(1-g.dot(I))*13);return f};for(let g=0;g<z;g++){const f=1-2*(g+.5)/z,I=g*2.39996+t()*.3,T=Math.sqrt(1-f*f),E=c(Math.cos(I)*T,f,Math.sin(I)*T),A=n?.56+t()*.3:s?.78+t()*.22:t()<.3?.6+t()*.16:.8+Math.pow(t(),1.6)*.25,P=p(E)*A,R=Math.pow(Math.abs(f),2.6),q=h*P*(f<0?1+.12*(1-R):1),U=c(E.x*q,o+E.y*u*.5*P,E.z*q);U.y<.22&&(U.y=.22+t()*.15);const X=c(E.x,E.y*1.1+.15,E.z).normalize(),Y=X.clone().add(c(t()-.5,t()-.4,t()-.5).multiplyScalar(s?1:1.7)),j=c(t()-.5,t()*1.1-.35,t()-.5).addScaledVector(E,.35),$=at((p(E)-.8)/.26),G=Math.pow(at((A-.56)/.42),1.2)*(.3+.7*$)*(.4+.6*Math.min(1,U.y/1.9));b(U,Y,j,r*(.8+t()*.4),Math.min(1,.1+G),F[g%2]);const k=i.n.length;for(let L=0;L<4;L++){const D=k-12+L*3;i.n[D]=X.x,i.n[D+1]=X.y,i.n[D+2]=X.z}}if(n){const g=d?250:165,f=d?7:6;for(let I=0;I<g;I++){const T=.97-1.62*(I+t())/g,E=I*2.39996+t()*.5,A=Math.sqrt(1-T*T),P=c(Math.cos(E)*A,T,Math.sin(E)*A),R=p(P),q=c(P.x*h*R*.8,Math.max(.35,o+P.y*u*.5*R*.82),P.z*h*R*.8),U=P.clone().add(c((t()-.5)*1.3,.15+t()*.75,(t()-.5)*1.3)).normalize(),X=.42+t()*.3,Y=Array.from({length:5},(G,k)=>{const L=k/4;return q.clone().addScaledVector(U,X*L).add(c(0,-.1*L*L,0))});tuboEm(i,Y,[.009,.008,.006,.005,.003],[1,.9,.5],3);const j=c().crossVectors(U,c(0,1,.01)).normalize(),$=c().crossVectors(j,U).normalize();for(let G=0;G<f;G++){const k=.22+.78*G/(f-1),L=G*2.4+t()*.6,D=q.clone().addScaledVector(U,X*k).add(c(0,-.1*k*k,0)),H=j.clone().multiplyScalar(Math.cos(L)).addScaledVector($,Math.sin(L)),K=H.multiplyScalar(G===f-1?.25:.9).addScaledVector(U,.55+t()*.4).add(c(0,-.18,0)).normalize(),_=P.clone().multiplyScalar(.7).add(c((t()-.5)*.9,.55,(t()-.5)*.9));folhaEm(i,D,K,_,.118+t()*.05,.066+t()*.02,[4,Math.min(1,.5+.5*k),t(),0],2,d?4:3,.5+t()*.5,.25+t()*.25,.03)}if(I%6===2){const G=Y[3];for(let k=0;k<2;k++){const L=G.clone().add(c((t()-.5)*.07,.03+t()*.03,(t()-.5)*.07)),D=P.clone().add(c((t()-.5)*.8,.3,(t()-.5)*.8)).normalize(),H=c().crossVectors(D,c(.3,.9,.1)).normalize(),K=c().crossVectors(D,H);for(let _=0;_<5;_++){const et=_/5*6.2832;folhaEm(i,L,H.clone().multiplyScalar(Math.cos(et)).addScaledVector(K,Math.sin(et)).addScaledVector(D,.35),D,.034,.017,[5,1,t(),0],1,2,-.5,.1,0)}}}}}const a=new y.IcosahedronGeometry(1,2),m=a.attributes.position,w=i.p.length/3;for(let g=0;g<m.count;g++){const f=c(m.getX(g),m.getY(g),m.getZ(g)).normalize(),I=p(f)*.68;i.v(c(f.x*h*I,Math.max(.12,o+f.y*u*.5*I),f.z*h*I),f,[0,0],[3,.25,0,0]),i.f.push(w+g)}const M=s?46:96,C=s?.062:.046;let v=0,S=0;for(let g=0;g<M;g++){g%3===0&&(v=.62-1.35*t(),S=t()*6.283);const f=nt(v+(t()-.5)*.085),I=S+(t()-.5)*.1,T=Math.sqrt(1-f*f),E=c(Math.cos(I)*T,f,Math.sin(I)*T),A=p(E)*(n?.97+t()*.07:1.02+t()*.1),P=c(E.x*h*A,Math.max(.35,o+E.y*u*.5*A),E.z*h*A),R=(g*37%M+.5)/M,q=[[-1,-1],[1,-1],[1,1],[-1,1]].map(U=>i.v(P,E,U,[2,.9,R,C]));i.f.push(q[0],q[1],q[2],q[0],q[2],q[3])}tuboEm(i,[c(0,-.1,0),c(.03,.4,0),c(-.05,1.2,.04)],[.1,.08,.06],[1,.5,.5],6)}else if(l==="casuarina"){tuboEm(i,[c(0,0,0),c(.08,3,.05),c(-.05,6,0),c(0,9.2*.97,0)],[.13,.1,.06,.015],[1,.8,.5],6);for(let u=0;u<30;u++){const h=.14+.8*Math.pow((u+t()*.7)/30,.9),o=u*2.4+t()*.8,n=(.5+2.35*Math.pow(1-h,.62))*(.62+t()*.6),d=.55+t()*.55+h*.5,z=c(0,9.2*h,0),r=c(Math.cos(o),d,Math.sin(o)).normalize();tuboEm(i,[z,z.clone().addScaledVector(r,n*.8)],[.035*(1.2-h),.012],[1,.7,.5],3);for(let V=0;V<7;V++){const p=.28+.8*(V+t()*.6)/7,a=z.clone().addScaledVector(r,n*p).add(c((t()-.5)*.3,-.1*p*p*n,(t()-.5)*.3)),m=c(r.x,r.y*.6,r.z).normalize();b(a,c(Math.cos(o+1.57+(t()-.5)*1.6),(t()-.5)*.8,Math.sin(o+1.57+(t()-.5)*1.6)),r.clone().add(c((t()-.5)*.9,.1-t()*.7,(t()-.5)*.9)),1+.75*Math.sin(Math.PI*Math.min(1,p))*(1.1-h*.5),.34+.66*p,2);const w=i.n.length,M=m;for(let C=0;C<4;C++){const v=w-12+C*3;i.n[v]=M.x,i.n[v+1]=M.y,i.n[v+2]=M.z}}}}else{const u=l==="seca"?2.2:2,h=l==="seca"?3.6:3;for(let o=0;o<95;o++){const n=o*2.4+t(),d=Math.sqrt((o+.5)/95),z=Math.sqrt(1-d*d*.85)*(.55+t()*.45),r=c(Math.cos(n)*d,z,Math.sin(n)*d);b(c(r.x*u,.25+r.y*h*.72,r.z*u),c(t()-.5,.3,t()-.5).add(r),c(r.x*.7,.9,r.z*.7),1.25+t()*.5,.35+.65*r.y,3);const V=i.n.length,p=c(r.x,r.y+.3,r.z).normalize();for(let a=0;a<4;a++){const m=V-12+a*3;i.n[m]=p.x,i.n[m+1]=p.y,i.n[m+2]=p.z}}}return i.geo()}const nt=l=>Math.min(.95,Math.max(-.95,l)),at=l=>Math.min(1,Math.max(0,l));export const ESPECIES=[{nome:"limaoA",R:2.45,cy:1.55},{nome:"limaoB",R:2.45,cy:1.45},{nome:"casuarina",R:5.4,cy:4.9},{nome:"seca",R:3.2,cy:1.8},{nome:"verde",R:3,cy:1.6}];const N=8,Z=5,ot=`
vec3 corFolha(float g,float esp){
  vec3 a=mix(vec3(.012,.092,.014),vec3(.034,.180,.020),g);
  a=mix(a,vec3(.10,.27,.030),step(.88,g)*.8);
  if(esp>1.5)a=mix(vec3(.030,.150,.060),vec3(.085,.27,.100),g);
  if(esp>2.5)a=mix(vec3(.15,.13,.12),vec3(.25,.22,.20),g);
  if(esp>3.5)a=mix(vec3(.060,.085,.028),vec3(.11,.125,.045),g);
  return a;
}
vec3 nervura(vec3 c,vec2 u,float forca){
  float s=abs(u.x-.5)*2.;
  float m=smoothstep(.085,.0,s);
  float t=u.y*11.-s*2.6; float v=smoothstep(.13,.0,abs(fract(t)-.5)-.0)*(1.-s*.75);
  return c*(1.+(m*1.1+v*.32)*forca);
}
`;export function assar(l,s){const e=new y.ShaderMaterial({side:y.DoubleSide,uniforms:{uModo:{value:0},uEsp:{value:0},uGalho:B.uGalho,uGalhoN:B.uGalhoN},vertexShader:`attribute vec4 aInfo; varying vec3 vN; varying vec2 vUv; varying vec4 vI; varying vec3 vP;
      void main(){ vUv=uv; vI=aInfo; vN=normalize(mat3(viewMatrix)*normal); vec4 p=viewMatrix*vec4(position,1.);
      if(aInfo.x>1.5&&aInfo.x<2.5){ p.xy+=uv*aInfo.w; p.z+=.10; } vP=p.xyz; gl_Position=projectionMatrix*p; }`,fragmentShader:"precision highp float; uniform float uModo,uEsp; uniform sampler2D uGalho,uGalhoN; varying vec3 vN,vP; varying vec2 vUv; varying vec4 vI;"+ot+`
      void main(){
        vec3 n=normalize(vN); if(!gl_FrontFacing&&vI.x>3.5)n=-n; vec3 c; float f=0.;
        if(vI.x<.5){
          vec4 t=texture2D(uGalho,vUv); if(t.a<(uEsp>1.5?.22:.42))discard;
          c=t.rgb*t.rgb; vec3 nm=texture2D(uGalhoN,vUv).xyz*2.-1.;
          vec3 dx=dFdx(vP),dy=dFdy(vP); vec2 ux=dFdx(vUv),uy=dFdy(vUv);
          vec3 T=normalize(dx*uy.y-dy*ux.y),N=normalize(cross(dx,dy)),B=cross(N,T);
          n=normalize(n*.8+(T*nm.x+B*nm.y+N*nm.z)*.6);
          if(uEsp>3.5&&uEsp<4.5)c=mix(c,vec3(.075,.10,.034)*(c.r+c.g)*5.,.8);
          c*=.35+.65*vI.y; c*=.8+.4*vI.z;
        } else if(vI.x<1.5) c=mix(vec3(.040,.050,.020),vec3(.075,.080,.035),vI.z)*(uEsp>2.5?vec3(6.5,4.6,6.6):vec3(1.))*vI.y;
        else if(vI.x<2.5){ float d=dot(vUv,vUv); if(d>1.)discard; n=vec3(vUv,sqrt(1.-d)); c=vec3(.022,.095,.014); f=.12+.88*vI.z; }
        else if(vI.x<3.5) c=vec3(.006,.018,.005);
        else { c=nervura(corFolha(vI.z,uEsp),vUv,uEsp<.5?1.:.3)*(.45+.55*vI.y); }
        if(uModo<.5)gl_FragColor=vec4(sqrt(c),1.);
        else gl_FragColor=vec4(n*.5+.5,f);
      }`}),t=(v,S)=>{const g=new y.WebGLRenderTarget(v,S,{samples:4,generateMipmaps:!0,minFilter:y.LinearMipmapLinearFilter,magFilter:y.LinearFilter});return g.texture.anisotropy=4,g},i=new y.Scene,b=new y.Mesh(new y.BufferGeometry,e);b.frustumCulled=!1,i.add(b);const F=new y.OrthographicCamera(-.5,.5,.5,-.5,-20,40),x=l.getRenderTarget(),u=l.autoClear;l.autoClear=!1;const h=[[.2,.37,.13],[.2,.37,.13],[.23,.4,.26],[.5,.455,.42],[.33,.36,.2]].map(v=>new y.Color().setRGB(...v)),o=(v,S,g)=>{v.scissorTest=!1,v.viewport.set(0,0,v.width,v.height),l.setRenderTarget(v),l.setClearColor(S?new y.Color().setRGB(.5,.5,.9):new y.Color().setRGB(.2,.37,.13),0),l.clear(),e.uniforms.uModo.value=S;for(const f of g)v.viewport.set(f.x,f.y,f.w,f.h),v.scissor.set(f.x,f.y,f.w,f.h),v.scissorTest=!0,l.setRenderTarget(v),S||(l.setClearColor(h[f.esp],0),l.clear()),b.geometry=f.g,e.uniforms.uEsp.value=f.esp,f.cam(F),l.render(i,F);v.scissorTest=!1,v.viewport.set(0,0,v.width,v.height)},n=s?512:384,d=t(n*4,n),z=t(n*4,n),r=[O("limao",5),O("limao",23),O("casuarina",8),O("seca",12)],V=v=>{v.left=-.5,v.right=.5,v.top=.5,v.bottom=-.5,v.updateProjectionMatrix(),v.position.set(0,0,5),v.up.set(0,1,0),v.lookAt(0,0,0)},p=r.map((v,S)=>({g:v,x:S*n,y:0,w:n,h:n,esp:[0,0,2,3][S],cam:V}));o(d,0,p),o(z,1,p),B.uGalho.value=d.texture,B.uGalhoN.value=z.texture;const a=ESPECIES.map((v,S)=>({perto:J(v.nome,0,40+S),medio:J(v.nome,1,60+S),mao:S<2?J(v.nome,2,(s?100:80)+S):null})),m=s?256:128,w=t(m*N,m*Z),M=t(m*N,m*Z),C=[];return ESPECIES.forEach((v,S)=>{for(let g=0;g<N;g++){const f=g/(N-1)*Math.PI/2;C.push({g:a[S].perto,x:g*m,y:S*m,w:m,h:m,esp:S,cam:I=>{I.left=-v.R,I.right=v.R,I.top=v.R,I.bottom=-v.R,I.updateProjectionMatrix(),I.position.set(0,v.cy+Math.sin(f)*10,Math.cos(f)*10+1e-4),I.up.set(0,1,0),g===N-1&&I.up.set(0,0,-1),I.lookAt(0,v.cy,0)}})}}),o(w,0,C),o(M,1,C),B.uImp.value=w.texture,B.uImpN.value=M.texture,l.setRenderTarget(x),l.autoClear=u,e.dispose(),a}const tt=`
uniform highp sampler2D uT0,uT1,uT2;
attribute vec2 aInst;
ivec2 cel(float i){int k=int(i+.5);return ivec2(k%256,k/256);}
float avanco(float atraso){return uChuva*2.25-atraso*.95;}
float crescer(vec4 t2,float atraso){
  if(t2.w>1.5){ if(uFrente.y<=0.)return 1.; float d=length(vec2(texelFetch(uT0,cel(aInst.x),0).x*.8,texelFetch(uT0,cel(aInst.x),0).y+60.)); return smoothstep(0.,70.,uFrente.x-d-t2.z*40.); }
  float g=sat((avanco(atraso)-1.)/.30);
  return g<=0.?0.:1.-pow(1.-g,3.)*cos(g*7.);
}

vec2 colheita(vec4 t2){
  if(t2.w>1.5)return vec2(0.);
  int b=int(t2.x+.5); float cheio=uCheio[b];
  float vez=sat(uAno-t2.x);
  float aceso=smoothstep(.0,.03,cheio*vez-t2.y*1.0)*step(.001,vez);
  float agora=1.-sat(abs(uAno-.5-t2.x)*.9-.35);
  return vec2(mix(uFruto,aceso,uAnoLuz),aceso*uAnoLuz*(.72+.28*agora));
}
`;export function materiais(){const l={...B,uCont:{value:0}},s=new y.ShaderMaterial({uniforms:l,side:y.DoubleSide,alphaToCoverage:!0,vertexShader:`#define PASSOS 7
`+W+tt+`
    attribute vec4 aInfo; varying vec3 vP,vN; varying vec2 vUv,vCol; varying vec4 vI; varying float vS,vF,vE;
    void main(){
      vec4 t0=texelFetch(uT0,cel(aInst.x),0),t1=texelFetch(uT1,cel(aInst.x),0),t2=texelFetch(uT2,cel(aInst.x),0);
      float g=crescer(t2,t1.w)*t0.w, c=cos(t0.z),s=sin(t0.z);
      vCol=colheita(t2); vec3 p=position; vN=normal;
      p.xz=mat2(c,s,-s,c)*p.xz; vN.xz=mat2(c,s,-s,c)*vN.xz; p*=g; p.xz+=t0.xy;
      vec3 w=vento(p.xz); float k=position.y*position.y*.028;
      float tre=sin(uTempo*(5.+aInfo.z*5.)+aInfo.z*40.+p.x*1.7);
      if(aInfo.x>3.5){ float fl=sin(uTempo*(2.6+aInfo.z*3.)+aInfo.z*50.)*(.10+w.z*.9)*uv.y; p+=vN*fl*.022; }
      p.xz+=w.xy*k*(t2.w>1.5?.35:1.)+w.xy*tre*.035*min(position.y,2.); p.y-=w.z*k*.25; 
      vF=w.z; vE=t2.w;
      vI=aInfo; vUv=uv;
      vS=sombra(p+vec3(0.,.25,0.)+uLuz*.55,.35)*nuvemSombra(p.xz);
      vec4 q=viewMatrix*vec4(p,1.);
      if(aInfo.x>1.5&&aInfo.x<2.5){ float v=step(aInfo.z,vCol.x*1.02-.01)*g; q.xy+=uv*aInfo.w*v; q.z+=.05; if(v<=.001)q.xyz=vec3(0.,0.,10.); }
      
      if(aInst.y<1.&&(aInfo.x>2.5&&aInfo.x<3.5?.5:fract(aInfo.z*7.31))>aInst.y)q.xyz=vec3(0.,0.,10.);
      vP=p; gl_Position=projectionMatrix*q; vI.w=aInst.y;
    }`,fragmentShader:Q+ot+`
    uniform sampler2D uGalho,uGalhoN; varying vec3 vP,vN; varying vec2 vUv,vCol; varying vec4 vI; varying float vS,vF,vE;
    void main(){
      float dit=h21(floor(gl_FragCoord.xy)*.73+7.); 
      vec3 n=normalize(vN),c; float a=1.; 
      if(vI.x<.5){
        vec4 t=texture2D(uGalho,vUv); a=sat((t.a-(vE>1.5?.22:.42))/max(fwidth(t.a),.0001)+.5);
        vec3 fN=normalize(cross(dFdx(vP),dFdy(vP))); float dc=length(cameraPosition-vP);
        a*=smoothstep(.06,.26,abs(dot(fN,normalize(cameraPosition-vP)))); if(dit*.4+.45>dc)discard; if(a<.04)discard;
        vec3 alb=t.rgb*t.rgb*(.55+.75*vI.z); alb=mix(alb,alb*vec3(1.7,1.25,.7),step(.84,fract(vI.z*17.3))*step(vE,1.5));
        if(vE>3.5)alb=mix(alb,vec3(.075,.10,.034)*(alb.r+alb.g)*5.,.8);
        vec3 nm=texture2D(uGalhoN,vUv).xyz*2.-1.;
        vec3 dx=dFdx(vP),dy=dFdy(vP); vec2 ux=dFdx(vUv),uy=dFdy(vUv);
        vec3 T=normalize(dx*uy.y-dy*ux.y),N=normalize(cross(dx,dy)),B=cross(N,T);
        n=normalize(n*.62+(T*nm.x+B*nm.y+N*nm.z)*.9);
        alb*=1.+vF*.55; alb=mix(alb,alb+vec3(.02,.035,.02),sat(vF)*.6);
        c=folha(alb,n,vP,vS*mix(.35,1.,sat(vI.y*1.5)),vI.y*vI.y*.92+.04,vE>1.5?.25:1.);
      } else if(vI.x<1.5){ vec3 alb=vec3(.15,.12,.10)*(.6+.7*texture2D(uRuido,vP.xy*.9).a); c=alb*(uLuzCor*sat(dot(n,uLuz))*vS+mix(uAmbChao,uAmbCeu,n.y*.5+.5)*.7+lampadas(vP,n)); }
      else if(vI.x>3.5){
        
        vec3 V=normalize(cameraPosition-vP); if(length(cameraPosition-vP)<.55+dit*.35)discard; bool verso=dot(n,V)<0.; if(verso)n=-n;
        float s=(vUv.x-.5)*2.,as=abs(s),g=vI.z; vec3 L=uLuzCor*vS*mix(.5,1.,vI.y), H=normalize(uLuz+V);
        if(vI.x>4.5){ vec3 alb=mix(vec3(.80,.78,.66),vec3(.62,.60,.30),smoothstep(.4,.0,vUv.y)); c=alb*(L*(.35+.65*sat(dot(n,uLuz)))+uLuzCor*vS*pow(sat(dot(-V,uLuz)),2.)*.5+uAmbCeu*1.1+lampadas(vP,n)); }
        else {
          vec3 alb=mix(vec3(.010,.070,.010),vec3(.030,.150,.016),g); alb=mix(alb,vec3(.075,.21,.018),step(.84,fract(g*17.3))*.8); alb*=.35+.65*vI.y;
          float tt=vUv.y*9.-as*2.6; float ve=smoothstep(.13,.02,abs(fract(tt)-.5))*(1.-as*.7), mi=smoothstep(.10,.02,as);
          alb*=.80+.45*texture2D(uRuido,vUv*.35+g).a; vec3 al2=mix(alb,vec3(.12,.22,.05),mi*.7+ve*.22); if(verso)al2=mix(al2,al2*1.4+vec3(.02,.04,.015),.7);
          vec3 T=normalize(cross(n,vec3(.2,1.,.1))); n=normalize(n+T*(fract(tt)-.5)*.30*sign(s+.001)*(verso?-1.:1.)); float nl=dot(n,uLuz);
          c=al2*L*sat(nl*.95+.05)+al2*mix(uAmbChao*1.2,uAmbCeu,n.y*.5+.5)*(.35+.9*vI.y*vI.y)*1.3;
          c+=alb*vec3(2.3,2.7,.30)*L*(sat(-nl)*.62+pow(sat(dot(-V,uLuz)),4.)*.60)*(1.-.40*ve-.55*mi);
          float F=.04+.96*pow(1.-sat(dot(V,H)),5.), br=verso?.15:1.; c+=L*F*(pow(sat(dot(n,H)),16.)*.9+pow(sat(dot(n,H)),80.)*3.)*br*sat(nl*4.);
          c+=ceuBase(reflect(-V,n))*(.022+.45*pow(1.-sat(dot(n,V)),5.))*br*vI.y*sat(n.y+.5); c+=al2*lampadas(vP,n)*1.3;
          c*=1.+vF*.25; }
      }
      else if(vI.x<2.5){
        float d=dot(vUv,vUv); if(d>1.)discard; a=sat((1.-sqrt(d))/fwidth(sqrt(d)));
        vec3 X=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])),Y=normalize(vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1])),Z=normalize(vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]));
        n=normalize(X*vUv.x+Y*vUv.y+Z*sqrt(1.-d)); vec3 V=normalize(cameraPosition-vP),H=normalize(uLuz+V);
        if(length(cameraPosition-vP)<.8)discard; vec3 alb=mix(vec3(.030,.125,.014),vec3(.085,.215,.022),fract(vI.z*7.3)); alb*=.85+.3*texture2D(uRuido,vUv*.2+vI.z).a;
        c=alb*(uLuzCor*(sat(dot(n,uLuz)*.7+.30)+.55*pow(sat(dot(-V,uLuz)),3.)*pow(d,1.5))*(.35+.65*vS)*(.45+.55*sqrt(1.-d))+mix(uAmbChao,uAmbCeu,n.y*.5+.5)*2.0+lampadas(vP,n));
        c+=uLuzCor*vS*pow(sat(dot(n,H)),50.)*.35+uAmbCeu*pow(1.-sat(dot(n,V)),4.)*.35;
        c+=vec3(.42,.95,.06)*vCol.y*(.75+.6*uNoite)*(.55+.45*sat(n.y+.4)); 
      } else c=vec3(.006,.016,.005)*(uAmbCeu*2.+uLuzCor*vS*.3+lampadas(vP,n));
      gl_FragColor=saida(dado(nevoa(c,vP),vE<1.5?vCol.y:0.),a);
    }`}),e=new y.ShaderMaterial({uniforms:l,alphaToCoverage:!0,vertexShader:`#define PASSOS 9
`+W+tt+`
    varying vec2 vUv,vCol; varying vec3 vP,vX,vY,vZ; varying float vQ,vS,vF,vE,vA,vR; varying float vL,vG;
    const vec2 ESP[5]=vec2[5](vec2(2.45,1.55),vec2(2.45,1.45),vec2(5.4,4.9),vec2(3.2,1.8),vec2(3.0,1.6));
    void main(){
      vec4 t0=texelFetch(uT0,cel(aInst.x),0),t1=texelFetch(uT1,cel(aInst.x),0),t2=texelFetch(uT2,cel(aInst.x),0);
      float g=crescer(t2,t1.w)*t0.w; int e=int(t2.w+.5); vec2 E=ESP[e];
      vCol=colheita(t2); vE=t2.w; vA=aInst.y; vR=t2.z; vL=float(e);
      vec3 cen=vec3(t0.x,E.y*g,t0.y), Z=cameraPosition-cen; float D=length(Z); Z/=D;
      vec3 X=normalize(cross(vec3(0.,1.,0.),Z)+vec3(1e-5,0.,0.)),Y=cross(Z,X);
      vQ=asin(sat(Z.y))/1.5708*float(${N-1});
      vec2 k=position.xy; vUv=k*.5+.5; if(fract(t0.z*3.1)>.5)vUv.x=1.-vUv.x; vX=(fract(t0.z*3.1)>.5?-1.:1.)*X; vY=Y; vZ=Z;
      float R=E.x*g, av=min(R*.85,D*.3), esc=(D-av)/D;
      vec3 w=vento(t0.xy); vF=w.z;
      vec3 p=cen+(X*k.x+Y*k.y)*R*esc+Z*av;
      float alt=sat(k.y*.5+.5); p.xz+=w.xy*alt*alt*.45*g*(vE>1.5?.6:1.);
      p.xz+=w.xy*sin(uTempo*4.+t2.z*40.+k.x*2.)*alt*.05;
      vec3 b=cen+vec3(0.,(k.y*.8)*E.y*g,0.)+X*k.x*R*.5+uLuz*R*.8;
      vS=sombra(b+vec3(0.,.3,0.),.4)*nuvemSombra(t0.xy)*montesSombra(cen); vG=montesLuz(t0.xy);
      vP=cen+(X*k.x+Y*k.y)*R; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); if(g<=.001)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:Q+`
    uniform sampler2D uImp,uImpN; varying vec2 vUv,vCol; varying vec3 vP,vX,vY,vZ; varying float vQ,vS,vF,vE,vA,vR,vL,vG;
    void main(){
      float dit=h21(floor(gl_FragCoord.xy)*.73+7.); if(vA<0.&&dit<1.+vA)discard;
      vec2 u=clamp(vUv,.01,.99); float f0=floor(vQ),k=smoothstep(.25,.75,vQ-f0),f1=min(f0+1.,${N-1}.);
      vec2 a0=vec2((f0+u.x)/${N}.,(vL+u.y)/${Z}.),a1=vec2((f1+u.x)/${N}.,(vL+u.y)/${Z}.);
      vec2 gx=dFdx(vUv)/vec2(${N}.,${Z}.),gy=dFdy(vUv)/vec2(${N}.,${Z}.);
      vec4 t=mix(textureGrad(uImp,a0,gx,gy),textureGrad(uImp,a1,gx,gy),k);
      vec4 m=mix(textureGrad(uImpN,a0,gx,gy),textureGrad(uImpN,a1,gx,gy),k);
      float corte=vE>2.5?.13:vE>1.5?.36:.40; float fo=texture2D(uRuido,vUv*(vE<1.5?.19:.26)+vR*7.).a, fo2=texture2D(uRuido,vUv*.23+vR*3.).b; corte+=(fo-.5)*(vE<1.5?.6:vE<2.5?.95:.5); float a=sat((t.a-corte)/max(fwidth(t.a),.03)+.5); if(a<.05)discard;
      vec3 q=normalize(m.xyz*2.-1.); vec3 n=normalize(vX*q.x+vY*q.y+vZ*q.z);
      vec3 alb=t.rgb*t.rgb*(vE>2.5?1.6:vE>1.5?1.35:1.30);
      
      float tal=texture2D(uRuido,vP.xz/170.).r, gr=texture2D(uRuido,vP.xz/5.+vP.y*.31).a;
      if(vE<1.5){ alb*=mix(vec3(.62,.80,.72),vec3(1.30,1.20,.95),sat(vR*.62+tal*.95-.30)); alb*=mix(vec3(1.),vec3(1.75,1.30,.75),step(.90,fract(vR*13.7))*.7); alb*=vec3(.80,.74,.95)*(.14+1.75*smoothstep(.30,.74,fo*.72+fo2*.34))*(.8+.4*gr); alb+=vec3(.022,.046,.004)*smoothstep(.58,.76,fo)*smoothstep(-.3,.6,q.y); n=normalize(n+(vX*(fo-.5)+vY*(fo2-.35))*1.5); }
      else { alb*=(.72+.56*vR)*(.40+1.25*smoothstep(.28,.72,fo)); if(vE>2.5&&vE<3.5)alb=mix(alb,vec3(dot(alb,vec3(.4)))*vec3(1.12,.95,.98),.6); if(vE<2.5)alb*=vec3(.85,.95,1.25); }
      float fr=sat(m.a/.9), ve=step(.08,m.a)*step((m.a-.12)/.88,vCol.x);
      float longeF=smoothstep(.0,.35,max(length(gx)*2048.-1.2,0.)); 
      ve=mix(ve,vCol.x*.13*smoothstep(-.6,.6,q.y+.4),longeF);
      vec3 fruto=vec3(.080,.215,.022);
      alb=mix(alb,fruto,ve*.9);
      alb*=1.+vF*.7; alb+=vec3(.012,.022,.012)*sat(vF);
      float ao=sat(.20+.95*vUv.y);
      vec3 c=folha(alb,n,vP,vS,ao,vE>1.5?.10:.16);
      
      { vec3 Vv=normalize(cameraPosition-vP); c+=alb*uLuzCor*vS*vec3(1.5,1.7,.3)*pow(1.-sat(q.z),1.6)*pow(sat(dot(-Vv,uLuz)*.6+.4),2.)*.42*sat(vUv.y*1.5-.2); }
      c+=vec3(.42,.95,.06)*vCol.y*(.10+.16*uNoite)*(ve*.75+.13*t.g*t.g*8.)*(.6+.4*sat(n.y+.3));
      c+=alb*vec3(.8,1.4,.2)*vG*(.15+1.3*uNoite)*(.4+.6*ao);
      gl_FragColor=saida(dado(nevoa(c,vP),vE<1.5?vCol.y:0.),a);
    }`});return{perto:s,longe:e}}export function pontos(l){const s=new y.InstancedBufferGeometry;s.setAttribute("position",new y.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);const e=new Float32Array(l*2);for(let b=0;b<l;b++)e[b*2]=b,e[b*2+1]=1;s.setAttribute("aInst",new y.InstancedBufferAttribute(e,2)),s.instanceCount=l;const t=new y.ShaderMaterial({uniforms:{...B,uMonta:{value:1},uForca:{value:1},uDedo:{value:new y.Vector4(0,0,0,0)},uFatia:{value:new y.Vector4},uTam:{value:1},uE1:{value:new y.Vector3(1,0,0)},uE2:{value:new y.Vector3(0,1,0)},uE3:{value:new y.Vector3(0,0,1)},uO:{value:new y.Vector3},uGira:{value:0}},side:y.DoubleSide,transparent:!0,depthWrite:!1,blending:y.AdditiveBlending,vertexShader:W+tt+`
    uniform float uMonta,uTam,uGira,uForca; uniform vec4 uDedo,uFatia; uniform vec3 uE1,uE2,uE3,uO;
    varying vec2 vK; varying vec3 vC;
    vec3 onde(float av,vec4 t0,vec4 t1,vec4 t2,vec3 forma){
      float p=sat(av); vec3 alvo=vec3(t0.x,.6,t0.y);
      float h=p*p*(3.-2.*p); float q=pow(p,1.9);
      vec3 r=vec3(mix(forma.xz,alvo.xz,h),0.).xzy; r.y=mix(forma.y,alvo.y,q)+sin(p*3.1416)*(10.+t2.z*34.)*(1.-p);
      float an=t2.z*6.283+p*5.; r.xz+=vec2(cos(an),sin(an))*sin(p*3.1416)*(8.+22.*t2.z);
      return r;
    }
    void main(){
      vec4 t0=texelFetch(uT0,cel(aInst.x),0),t1=texelFetch(uT1,cel(aInst.x),0),t2=texelFetch(uT2,cel(aInst.x),0);
      float av=avanco(t1.w), r=t2.z, r2=h11(aInst.x+.37), r3=h11(aInst.x*1.31+7.7);
      
      vec3 f=t1.xyz; float ehFatia=step(50.,f.z); f.z-=ehFatia*100.;
      if(ehFatia>.5){ vec3 l=f-vec3(uFatia.xy,0.); float a=uGira*.35; l.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*l.xy; float b=sin(uGira*.6)*.5; l=vec3(l.x*cos(b)+l.z*sin(b),l.y,-l.x*sin(b)+l.z*cos(b)); f=l+vec3(uFatia.xy,0.); }
      f+=vec3(sin(uTempo*.9+r*60.),cos(uTempo*.8+r2*60.),sin(uTempo*.7+r*31.))*(.10+.25*step(.93,r2));
      
      vec2 dd=f.xy-uDedo.xy; float dl=length(dd)+.001; float em=exp(-dl*dl/(uDedo.w*uDedo.w))*uDedo.z;
      f.xy+=(dd/dl*.9+vec2(-dd.y,dd.x)/dl*.8)*em*uDedo.w*.62; f.z+=em*(r-.3)*uDedo.w*1.3;
      
      float mo=smoothstep(r*.45,.55+r*.45,uMonta); vec3 po=vec3((r-.5)*330.,(r2-.5)*190.,(r3-.6)*190.);
      f=mix(po,f,mo);
      vec3 forma=uO+uE1*f.x+uE2*f.y+uE3*f.z;
      vec3 a=onde(av,t0,t1,t2,forma), b=onde(av-.032,t0,t1,t2,forma);
      vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);
      vec2 asp=vec2(uTela.x/uTela.y,1.); vec2 sa=A.xy/A.w*asp,sb=B.xy/max(B.w,.01)*asp; vec2 d=sa-sb; float L=length(d); vec2 e=L>1e-4?d/L:vec2(0.,1.); L=min(L,.22);
      float queda=step(.001,av)*step(av,1.);
      float tam=uTam*(.66+.62*r2*r2+1.35*step(.987,r2));
      float raio=max(tam/A.w*projectionMatrix[1][1],1.35/uTela.y);
      float fim=sat((av-1.)/.22);
      raio*=mix(1.,.62,queda*smoothstep(0.,.1,av))*mix(1.,3.2,smoothstep(.93,1.,av))*(1.-fim);
      vec2 k=position.xy; vec2 pos=sa+vec2(-e.y,e.x)*k.x*raio+e*(k.y*raio-(k.y<0.?L*queda*.8:0.));
      vK=k; 
      vec3 verde=mix(vec3(.30,.85,.05),vec3(.80,1.,.22),r), miolo=vec3(.95,1.,.55);
      vC=mix(verde,miolo,ehFatia*step(.6,r)*.6);
      if(ehFatia<.5)vC=mix(vC,vec3(1.,.97,.70),step(.80,r2)*.75);
      float pisca=.70+.30*sin(uTempo*(1.2+r*2.6)+r2*50.);
      vC*=pisca*(1.05+1.6*step(.985,r2))*mix(.25,1.,mo);
      vC*=1.+em*.9; vC*=mix(1.,1.5,queda)*(1.+2.2*smoothstep(.9,1.,av)*(1.-fim));
      vC*=mix(uForca,1.,queda*.5); vC*=1.-smoothstep(.2,1.,uMundo)*.5*(1.-uNoite);
      gl_Position=vec4(pos/asp*A.w,A.z,A.w); if(fim>=1.||A.w<.1)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:Q+"varying vec2 vK; varying vec3 vC; void main(){ float d=dot(vK,vK); if(d>1.)discard; float n=exp(-d*9.)*1.45+pow(1.-d,3.)*.36; vec3 c=vC*n*escurece(gl_FragCoord.xy); gl_FragColor=uLinear>.5?vec4(c,1.):vec4(pow(c,vec3(.80)),1.); }"}),i=new y.Mesh(s,t);return i.frustumCulled=!1,i.renderOrder=60,i}export class Pomar{constructor(s,e,t,i){this.d=t,this.total=t.total,this.qual=i,this.grupo=new y.Group,this.listas=[];const b=(x,u,h)=>{const o=new y.InstancedBufferGeometry;o.index=x.index;for(const r in x.attributes)o.setAttribute(r,x.attributes[r]);const n=new y.InstancedBufferAttribute(new Float32Array(h*2),2);n.setUsage(y.DynamicDrawUsage),o.setAttribute("aInst",n),o.instanceCount=0;const d=new y.Mesh(o,u);d.frustumCulled=!1,this.grupo.add(d);const z={a:n,ig:o,n:0,cap:h,tri:x.index.count/3,o:d};return this.listas.push(z),z};this.perto=s.map(x=>b(x.perto,e.perto,160)),this.medio=s.map((x,u)=>u<2?b(x.medio,e.perto,420):null);const F=new y.BufferGeometry;F.setAttribute("position",new y.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),F.setIndex([0,1,2,0,2,3]),this.mao=s.map((x,u)=>u<2?b(x.mao,e.perto,40):null),this.longe=b(F,e.longe,t.total),this.pv=new y.Matrix4,this.k=1}distribuir(s){for(const a of this.listas)a.n=0;const e=this.pv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).elements,{x:t,z:i,esp:b}=this.d,F=s.position.x,x=s.position.y,u=s.position.z,h=s.projectionMatrix.elements[5]/2.75,o=(this.qual?19:21)*h*this.k,n=(this.qual?58:34)*h*this.k,d=o*.3,z=n*.22,r=(this.qual?12.5:15.5)*h*(this.k<1?.6:1),V=r*.28,p=(a,m,w)=>{if(a.n<a.cap){const M=a.n++*2;a.a.array[M]=m,a.a.array[M+1]=w}};for(let a=0;a<this.total;a++){const m=t[a],w=i[a],M=1.6,C=e[3]*m+e[7]*M+e[11]*w+e[15],v=b[a]===2?9:5;if(C<-v)continue;const S=e[0]*m+e[4]*M+e[8]*w+e[12],g=e[1]*m+e[5]*M+e[9]*w+e[13],f=C+v*2.6;if(S>f||S<-f||g>f*1.2||g<-f*1.2)continue;const I=m-F,T=w-u,E=1.6-x,A=Math.sqrt(I*I+E*E+T*T),P=b[a];if(P>1){const R=n*(P===2?1.1:.8),q=(R-A)/z;q>=1?p(this.perto[P],a,1):q<=0?p(this.longe,a,1):(p(this.perto[P],a,q),p(this.longe,a,-(1-q)));continue}if(A<r)p(this.mao[P],a,1);else if(A<r+V)p(this.mao[P],a,1-(A-r)/V),p(this.perto[P],a,1);else if(A<o)p(this.perto[P],a,1);else if(A<o+d){const R=1-(A-o)/d;p(this.perto[P],a,R),p(this.medio[P],a,1)}else if(A<n)p(this.medio[P],a,1);else if(A<n+z){const R=1-(A-n)/z;p(this.medio[P],a,R),p(this.longe,a,-(1-R))}else p(this.longe,a,1)}for(const a of this.listas)a.ig.instanceCount=a.n,a.o.visible=a.n>0,a.n&&(a.a.clearUpdateRanges(),a.a.addUpdateRange(0,a.n*2),a.a.needsUpdate=!0)}}
