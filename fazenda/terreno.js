import*as u from"three";import{U as C,COMUM as _}from"./luz.js";import{aleatorio as j}from"./plantas.js";const A=-399,G=7,K=3.4,$=71,X=[38,39,74,75],Y=114;export const PES=(Y-X.length)*2*$,beira=m=>A+G*m,CANAL=[[760,-34],[560,-30],[440,-24],[330,-8],[245,26],[185,78],[152,145],[136,240],[122,380],[96,560],[60,900]],GALPAO={x:-34,z:40,w:36,p:52};const I=(m,c)=>new u.CatmullRomCurve3(m.map(l=>new u.Vector3(l[0],0,l[1]))).getSpacedPoints(c).map(l=>[l.x,l.z]),y=I(CANAL,160);export function criarDados(m){const c=j(4021),i=[];for(let t=0;t<Y;t++){if(X.includes(t))continue;const e=A+G*(t+.5);for(let o=0;o<2;o++)for(let r=0;r<$;r++)i.push([e+(c()-.5)*.5,(o?-318:-61)-r*K+(c()-.5)*.5,c()])}const l=[],p=(t,e,o,r,s)=>{const d=Math.hypot(o-t,r-e);for(let R=0;R<d;R+=s){if(c()<.07)continue;const T=R/d;l.push([t+(o-t)*T+(c()-.5)*1.2,e+(r-e)*T+(c()-.5)*1.6,2])}};p(-406,-52,-406,-566,5.2),p(406,-52,406,-566,5.2),p(-404,-566,404,-566,5.2);for(const t of[39,75])p(A+t*7+3.5,-66,A+t*7+3.5,-298,5.6),p(A+t*7+3.5,-322,A+t*7+3.5,-556,5.6);p(-398,-313,398,-313,5.4),p(118,-52,398,-52,5.8),p(-398,-52,-130,-52,6);const g=I([[60,-44],[40,-16],[30,14],[10,30],[-30,26],[-70,30],[-110,12],[-142,-20]],60),w=(t,e)=>{if(t>-424&&t<424&&e>-588&&e<-37||Math.abs(t+142)<9||t>-88&&t<26&&e<6&&e>-60)return!1;for(const o of g)if((t-o[0])**2+(e-o[1])**2<60)return!1;if(t>-134&&t<118&&e>-20&&e<172)return!1;for(let o=0;o<y.length;o+=2){const r=t-y[o][0],s=e-y[o][1];if(r*r+s*s<529)return!1}return!(Math.abs(t+142)<9&&e>0||Math.abs(e-181)<9&&t<130)},b=m?46e3:15e3;for(let t=0,e=0;t<b&&e<b*9;e++){const o=c()*6.283,r=60+Math.pow(c(),.8)*1350,s=Math.cos(o)*r*1.15,d=Math.sin(o)*r-120;w(s,d)&&(t++,l.push([s,d,Math.sin(s*.011+Math.sin(d*.013)*1.6)+c()*1.5-.5>.45?4:3]))}const n=PES+l.length,M=Math.ceil(n/256),S=new Float32Array(256*M*4),f=new Float32Array(256*M*4),x=new Float32Array(256*M*4),L=new Float32Array(n),v=new Float32Array(n),a=new Uint8Array(n),P=i.map((t,e)=>e).sort((t,e)=>Math.floor((i[t][0]-A)/7)-Math.floor((i[e][0]-A)/7)||i[e][1]-i[t][1]),z=new Uint8Array(PES),F=new Float32Array(PES),h=[];for(let t=0;t<12;t++){const e=P.slice(Math.round(t*PES/12),Math.round((t+1)*PES/12));h.push([Math.min(...e.map(o=>i[o][0])),Math.max(...e.map(o=>i[o][0]))]),e.sort((o,r)=>i[r][1]-i[o][1]).forEach((o,r)=>{z[o]=t,F[o]=r/e.length})}for(let t=0;t<n;t++){const e=t<PES?i[t]:l[t-PES],o=t<PES?c()<.5?0:1:e[2];L[t]=e[0],v[t]=e[1],a[t]=o,S.set([e[0],e[1],c()*6.283,o<2?c()<.035?.55+c()*.3:1.12+c()*.27:o===2?.92+c()*.5:.65+c()*.75],t*4),x.set([t<PES?z[t]:0,t<PES?F[t]:0,c(),o],t*4),f[t*4+3]=c()}const D=t=>{const e=new u.DataTexture(t,256,M,u.RGBAFormat,u.FloatType);return e.needsUpdate=!0,e};return C.uT0.value=D(S),C.uT1.value=D(f),C.uT2.value=D(x),{pes:PES,total:n,x:L,z:v,esp:a,T0:S,T1:f,T2:x,faixa:z,posto:F,limites:h}}export function mapas(m,c){const{x:i,y:l,z:p}=C.uMapa.value,g=c?4096:2048,w=document.createElement("canvas");w.width=w.height=g;const b=w.getContext("2d"),n=g/p;b.fillStyle="#000",b.fillRect(0,0,g,g),b.globalCompositeOperation="lighten";const M=(t,e,o,r)=>{const s=Math.ceil(t*n*2)+2,d=document.createElement("canvas");d.width=d.height=s;const R=d.getContext("2d"),T=R.createImageData(s,s),O=j(s+e*10),H=Array.from({length:7},()=>[O()*6.28,O()*.22]);for(let q=0;q<s;q++)for(let E=0;E<s;E++){const N=(E+.5-s/2)/(t*n),V=(q+.5-s/2)/(t*n),W=Math.atan2(V,N);let U=1;for(const B of H)U-=B[1]*.5*(1-Math.cos(W-B[0]))*.35;const k=Math.hypot(N,V)/U,J=k<1?e*Math.pow(1-Math.pow(k,2.4),o)*(1-r*O()):0;T.data.set([J/12*255,0,0,255],(q*s+E)*4)}return R.putImageData(T,0,0),[d,s]},S=[M(2.2,3.7,.5,.06),M(2.3,3.45,.5,.06),M(2.5,11.2,1.1,.3),M(2,2.4,.8,.5),M(2,2.3,.6,.2)];for(let t=0;t<m.total;t++){const[e,o]=S[m.esp[t]],r=(m.x[t]-i)*n,s=(m.z[t]-l)*n;r<-o||s<-o||r>g+o||s>g+o||b.drawImage(e,r-o/2,s-o/2)}const f=(t,e,o,r,s)=>{b.fillStyle=`rgb(${s/12*255|0},0,0)`,b.fillRect((t-o/2-i)*n,(e-r/2-l)*n,o*n,r*n)};f(GALPAO.x,GALPAO.z+GALPAO.p/2,GALPAO.w+1,GALPAO.p+3,6.6),f(GALPAO.x,GALPAO.z+GALPAO.p/2,GALPAO.w*.5,GALPAO.p+3,8),f(52,22,24,13,4.6),f(20,118,9,20,3.4),f(74,62,17,11,4),f(76,96,11,9,3.6),f(-78,34,4,4,7);const x=new u.CanvasTexture(w);x.format=u.RedFormat,x.flipY=!1,x.generateMipmaps=!0,x.minFilter=u.LinearMipmapLinearFilter,x.colorSpace=u.NoColorSpace,x.anisotropy=4,x.onUpdate=()=>{w.width=w.height=1},C.uAlt.value=x;const L=2048,v=document.createElement("canvas");v.width=v.height=L;const a=v.getContext("2d"),P=L/p,z=t=>(t-i)*P,F=t=>(t-l)*P;a.fillStyle="#000",a.fillRect(0,0,L,L),a.globalCompositeOperation="lighten",a.filter=`blur(${1.6*P}px)`,a.fillStyle="#00ff00";for(const[t,e]of[[0,38],[40,74],[76,114]])for(const[o,r]of[[-303,-59],[-560,-316]])a.fillRect(z(A+t*7),F(o),(e-t)*7*P,(r-o)*P);a.filter=`blur(${3*P}px)`,a.fillStyle="#0000ff",a.beginPath(),[[-122,2],[98,2],[112,60],[96,164],[-120,164]].forEach((t,e)=>a[e?"lineTo":"moveTo"](z(t[0]),F(t[1]))),a.fill(),a.lineCap=a.lineJoin="round",a.strokeStyle="#ff0000";const h=(t,e)=>{a.lineWidth=e*P,a.filter=`blur(${.8*P}px)`,a.beginPath(),t.forEach((o,r)=>a[r?"lineTo":"moveTo"](z(o[0]),F(o[1]))),a.stroke()};h([[-900,-44],[900,-44]],6),h([[-900,-576],[900,-576]],6),h([[-414,-900],[-414,500]],6),h([[414,-900],[414,-44]],6),h([[-129.5,-44],[-129.5,-576]],5),h([[122.5,-44],[122.5,-576]],5),h([[-420,-307],[420,-307]],5),h([[-142,-44],[-142,600]],7),h([[-200,181],[120,181]],7),h(I([[60,-44],[40,-16],[30,14],[10,30],[-30,26],[-70,30],[-110,12],[-142,-20]],60),6),h(y.map((t,e)=>{const o=y[Math.min(e+1,160)],r=y[Math.max(0,e-1)],s=o[0]-r[0],d=o[1]-r[1],R=Math.hypot(s,d);return[t[0]+d/R*-13,t[1]+s/R*13]}),6);const D=new u.CanvasTexture(v);D.flipY=!1,D.colorSpace=u.NoColorSpace,D.anisotropy=8,D.generateMipmaps=!0,D.minFilter=u.LinearMipmapLinearFilter,C.uChao.value=D}export function chao(m){const c=new u.ShaderMaterial({uniforms:{...C},defines:{PASSOS:m?24:15},vertexShader:"varying vec3 vP; void main(){ vP=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:_+`
    uniform sampler2D uChao; varying vec3 vP;
    void main(){
      vec2 x=vP.xz; float D=length(cameraPosition-vP);
      vec2 u=(x-uMapa.xy)/uMapa.z; float dentro=step(0.,min(u.x,u.y))*step(max(u.x,u.y),1.);
      vec3 m=texture2D(uChao,u).rgb*dentro;
      
      if(dentro<.5){ float e=smoothstep(4.5,2.,abs(x.y+44.))+smoothstep(4.5,2.,abs(x.y+576.))*step(abs(x.x),900.)+smoothstep(4.5,2.,abs(x.x+142.))*step(0.,x.y); m.r=sat(e); }
      vec4 a=texture2D(uRuido,x/410.),b=texture2D(uRuido,x/63.+.3),c=texture2D(uRuido,x/11.3),d=texture2D(uRuido,x/1.9);
      float perto=smoothstep(60.,6.,D);
      
      
      vec2 sd=normalize(uLuz.xz+1e-4)*(1.6-uLuz.y);
      vec2 xo=x; x+=(c.rg-.5)*3.4+(b.rg-.5)*9.;
      float m1=texture2D(uRuido,x/96.+.13).b,m2=texture2D(uRuido,x/41.).b,m1s=texture2D(uRuido,(x+sd*1.5)/96.+.13).b,m2s=texture2D(uRuido,(x+sd*.7)/41.).b; x=xo;
      float cop=max(m1*1.15,m2*.8), cops=max(m1s*1.15,m2s*.8), mo=smoothstep(.10,.30,cop+(b.r-.5)*.3);
      float vol=clamp(1.+(cop-cops)*2.2,.35,1.6)*(.62+.60*cop)*(.7+.6*d.a);
      vec3 areia=mix(vec3(.40,.20,.105),vec3(.52,.33,.20),b.g)*(.75+.25*smoothstep(.3,.0,cops));
      vec3 mato=mix(mix(vec3(.150,.120,.112),vec3(.21,.165,.140),c.g),vec3(.070,.115,.034),smoothstep(.46,.60,a.r+(b.g-.5)*.5))*mix(1.,vol,smoothstep(1400.,300.,D));
      vec3 cor=mix(areia,mato,(.35+.65*mo)*smoothstep(.22,.36,a.g+(b.r-.5)*.4+.12));
      
      float roca=smoothstep(.70,.74,texture2D(uRuido,floor(x/vec2(260.,190.))*.371+.17).a)*smoothstep(700.,1000.,length(x+vec2(0.,280.)));
      cor=mix(cor,mix(vec3(.46,.32,.21),vec3(.055,.14,.030),step(.5,h21(floor(x/vec2(260.,190.))))),roca*.75);
      
      float f=fract((x.x+399.)/7.), rua=abs(f-.5)*2.; 
      vec3 terra=mix(vec3(.50,.190,.075),vec3(.64,.33,.170),b.r*.6+c.g*.4);
      vec3 palha=mix(vec3(.105,.062,.036),vec3(.21,.135,.075),c.r);
      float meio=smoothstep(.42,.66,rua+(c.r-.5)*.34);
      vec3 pom=mix(palha,terra,meio);
      float ru=(1.-rua)*3.5, sulco=smoothstep(.34,.10,abs(ru-.92+(b.r-.5)*.5)); 
      pom=mix(pom,vec3(.60,.34,.20),sulco*.45*(.6+.4*c.g));
      float mt=smoothstep(.56,.70,c.g+(b.g-.5)*.5)*smoothstep(.86,.6,rua)*smoothstep(.30,.45,rua);
      pom=mix(pom,vec3(.085,.13,.030),mt*.55);
      cor=mix(cor,pom,smoothstep(.25,.75,m.g));
      
      vec3 pat=mix(vec3(.50,.165,.052),vec3(.68,.31,.130),smoothstep(.3,.75,b.g*.55+c.r*.45));
      pat=mix(pat,vec3(.74,.45,.25),smoothstep(.60,.78,a.r+(b.r-.5)*.5)*.55);
      cor=mix(cor,pat,smoothstep(.25,.75,m.b+(c.g-.5)*.4));
      vec3 est=mix(vec3(.62,.29,.130),vec3(.76,.46,.27),b.g);
      cor=mix(cor,est,smoothstep(.30,.65,m.r+(c.r-.5)*.35)*.92);
      
      float peq=texture2D(uRuido,x/.62).a; float md=texture2D(uRuido,x/4.7).r; cor*=mix(1.,.55+.9*md,.55*smoothstep(220.,30.,D)); cor*=mix(1.,.55+.9*d.a,.45+.4*perto); cor*=mix(1.,.72+.56*peq,perto*.8);
      float cel=texture2D(uRuido,x/2.7).b; float fl=smoothstep(.55,.72,cel)*step(.55,texture2D(uRuido,x/3.9).a)*perto*(1.-meio*.75)*smoothstep(.25,.75,m.g);
      cor=mix(cor,mix(vec3(.30,.19,.07),vec3(.12,.16,.03),step(.5,d.r)),fl*.8);
      
      float e=.05; vec2 gr=vec2(texture2D(uRuido,(x+vec2(e,0.))/1.9).r-d.r,texture2D(uRuido,(x+vec2(0.,e))/1.9).r-d.r)*.75*perto;
      vec2 gr2=vec2(texture2D(uRuido,(x+vec2(.5,0.))/11.3).r-c.r,texture2D(uRuido,(x+vec2(0.,.5))/11.3).r-c.r)*.20*smoothstep(260.,20.,D);
      vec3 n=normalize(vec3(-gr.x-gr2.x,1.,-gr.y-gr2.y));
      vec2 tr=(c.rg-.5)*1.1+(d.rg-.5)*.5;
      float s=sombra(vec3(x.x+tr.x,.05,x.y+tr.y),.35)*nuvemSombra(x)*montesSombra(vec3(x.x,0.,x.y))*objSombra(x);
      float oc=1.-.55*sat(altura(x,4.)/3.2)*sat(uMundo)-.35*sat(altura(x+tr*.5,1.5)/2.)*sat(uMundo); oc=max(oc,.18);
      vec3 L=uLuzCor*sat(dot(n,uLuz))*s;
      vec3 q=cor*(L+mix(uAmbChao,uAmbCeu,.85)*oc*1.1+lampadas(vP,n));
      
      vec3 V=normalize(cameraPosition-vP); q+=cor*L*pow(sat(dot(-V,uLuz)),4.)*.5;
      
      float g0=(1.-sat(uMundo))*exp(-dot(x-vec2(0.,150.),x-vec2(0.,150.))/52000.);
      q+=(cor*.9+.03)*vec3(.30,1.0,.16)*g0*(.35+.9*c.r)*.42;
      q+=(cor+.02)*vec3(.45,1.0,.09)*montesLuz(x)*(.12+1.1*uNoite)*(.5+oc);
      gl_FragColor=saida(dado(nevoa(q,vP),0.),1.);
    }`}),i=new u.PlaneGeometry(26e3,26e3,40,40);i.rotateX(-Math.PI/2);const l=new u.Mesh(i,c);return l.frustumCulled=!1,l.renderOrder=40,l}export function canal(){const m=[],c=[],i=[],l=[-3.6,-2.5,2.5,3.6],p=y.length;for(let n=0;n<p;n++){const M=y[Math.max(0,n-1)],S=y[Math.min(p-1,n+1)],f=S[0]-M[0],x=S[1]-M[1],L=Math.hypot(f,x);if(l.forEach((v,a)=>{m.push(y[n][0]-x/L*v,a===0||a===3?.42:.16,y[n][1]+f/L*v),i.push(a/3)}),n<p-1)for(let v=0;v<3;v++){const a=n*4+v;c.push(a,a+1,a+4,a+1,a+5,a+4)}}const g=new u.BufferGeometry;g.setAttribute("position",new u.Float32BufferAttribute(m,3)),g.setAttribute("aL",new u.Float32BufferAttribute(i,1)),g.setIndex(c);const w=new u.ShaderMaterial({uniforms:{...C},side:u.DoubleSide,vertexShader:"attribute float aL; varying float vL; varying vec3 vP; void main(){ vL=aL; vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:_+`varying float vL; varying vec3 vP; void main(){
      vec3 V=normalize(cameraPosition-vP); vec3 c; float s=sombra(vP+vec3(0.,.3,0.),.4)*nuvemSombra(vP.xz);
      if(abs(vL-.5)>.17){ vec3 a=vec3(.42,.38,.33)*(.7+.5*texture2D(uRuido,vP.xz/3.).a); c=a*(uLuzCor*sat(uLuz.y*.8+.2)*s+uAmbCeu); }
      else { vec2 q=vP.xz; float k=smoothstep(500.,40.,length(cameraPosition-vP));
        vec2 w=(texture2D(uRuido,q/7.+uTempo*.02).rg-.5+texture2D(uRuido,q/2.3-uTempo*.03).gr-.5)*.10*(.25+k);
        vec3 n=normalize(vec3(w.x,1.,w.y)); vec3 R=reflect(-V,n); R.y=abs(R.y); float f=.05+.95*pow(1.-sat(dot(n,V)),5.);
        c=vec3(.035,.060,.050)*(uLuzCor*uLuz.y*s*.5+uAmbCeu)+ceuBase(R)*(f*.9+.12); c+=uLuzCor*s*(pow(sat(dot(R,uLuz)),420.)*4.+pow(sat(dot(R,uLuz)),40.)*.5*uNoite); }
      c*=sat(uMundo*1.2);
      gl_FragColor=saida(dado(nevoa(c,vP),0.),1.); }`}),b=new u.Mesh(g,w);return b.frustumCulled=!1,b.renderOrder=39,b}
