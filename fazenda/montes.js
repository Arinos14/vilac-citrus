import*as i from"three";import{U as O,COMUM as X,VERT as Z}from"./luz.js";import{aleatorio as j}from"./plantas.js";import{GALPAO as P}from"./terreno.js";export const ALTO=140;const C=54;export const emFileira=e=>({x:(e%6-2.5)*82,z:e<6?-500:-120,alto:1.5});const E=e=>Math.min(1,Math.max(0,e));export function criarMontes(e,o){const x=e.map(a=>Math.round(a*1500)),l=x.reduce((a,t)=>a+t,0),h=new Float32Array(l*4),y=new Float32Array(l*4),A=new Float32Array(l*4),v=j(77),d=[];let u=0;const p=Array.from({length:12},()=>[]);for(let a=0;a<o.pes;a++)p[o.faixa[a]].push(a);e.forEach((a,t)=>{const s=a*ALTO,q=(o.limites[t][0]+o.limites[t][1])/2,I=-312,R=v()*6.28,K=v()*6.28,S=x[t];d.push({x:q,z:I,H:s});for(let m=0;m<S;m++){const D=1-Math.sqrt(1-(m+v()*.9)/S*.998),r=D,c=m*2.399963+v()*.5,M=Math.pow(.5+.5*Math.sin(4*c+R+r*3.2),1.6)*.62+(.5+.5*Math.sin(9*c+K-r*5))*.22+.24,T=.62+.62*M,z=r<.97?Math.pow(r,1.3)*(.8+.2*r+.3*(1-r)*(M-.4)):r,b=C*(1-r)*T,V=1.2+s*Math.max(0,z),_=Math.cos(c)*b,N=Math.sin(c)*b*.85,L=p[t][v()*p[t].length|0];h.set([o.x[L],2.4,o.z[L],t+.02+.6*Math.pow(z,.8)+v()*.05],u*4),y.set([q+_,V,I+N,v()],u*4);const k=s/C,B=Math.cos(c)*k,F=Math.sin(c)*k,w=Math.hypot(B,1,F);A.set([B/w,1/w,F/w,E(z*.55+M*.5)],u*4),u++}});const n=new i.InstancedBufferGeometry;n.setAttribute("position",new i.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),n.setAttribute("aA",new i.InstancedBufferAttribute(h,4)),n.setAttribute("aB",new i.InstancedBufferAttribute(y,4)),n.setAttribute("aD",new i.InstancedBufferAttribute(A,4)),n.instanceCount=l;const g=new i.ShaderMaterial({uniforms:{...O,uSai:{value:0},uFila:{value:0},uMes:{value:e.map((a,t)=>{const s=emFileira(t);return new i.Vector2(s.x-(o.limites[t][0]+o.limites[t][1])/2,s.z+312)})}},alphaToCoverage:!0,vertexShader:Z+`
    attribute vec4 aA,aB,aD; uniform float uSai,uFila; uniform vec2 uMes[12]; varying vec2 vK; varying vec3 vP,vM; varying vec4 vI; varying float vS;
    void main(){
      float k=sat((uAno-aA.w)/.36), e=k*k*(3.-2.*k), rr=aB.w;
      vec3 alvo=aB.xyz; alvo.xz+=uMes[int(aA.w)]*uFila; alvo.y*=1.+.5*uFila; vec3 p=mix(aA.xyz,alvo,e); float voo=sin(k*3.1416);
      p.y+=voo*(16.+34.*rr); float gi=rr*6.283+k*6.; p.xz+=vec2(cos(gi),sin(gi))*voo*(4.+9.*fract(rr*7.));
      
      float q=sat(uSai*1.75-(1.-aD.w)*.35-rr*.40), qe=q*q*(3.-2.*q);
      vec3 casa=vec3(${P.x}.+(fract(rr*13.)-.5)*30.,7.,${P.z+14}.+(fract(rr*29.)-.5)*30.);
      p=mix(p,casa,qe); p.y+=sin(q*3.1416)*(26.+40.*fract(rr*5.)); float vq=sin(q*3.1416);
      float cresce=smoothstep(0.,.12,k)*(1.-smoothstep(.90,1.,q));
      cresce*=smoothstep(16.,60.,distance(p,cameraPosition));
      float R=mix(1.05,1.75+.75*rr,e)*mix(1.,.62,vq)*cresce;
      vec4 v=viewMatrix*vec4(p,1.); float px=1.1*-v.z/(projectionMatrix[1][1]*uTela.y*.5); R=max(R,px*step(.001,cresce));
      v.xy+=position.xy*R; v.z+=R*.6; vK=position.xy; vP=p; vM=aD.xyz; 
      vI=vec4(rr,max(voo,vq),mix(aD.w,1.,max(voo,vq)),e*(1.-q)); vS=nuvemSombra(p.xz);
      gl_Position=projectionMatrix*v; if(k<=0.||cresce<=0.)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:X+`
    varying vec2 vK; varying vec3 vP,vM; varying vec4 vI; varying float vS;
    void main(){
      float d=dot(vK,vK); if(d>1.)discard; float l=sqrt(d), a=sat((1.-l)/fwidth(l)), z=sqrt(1.-d);
      vec3 X=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),Y=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),Z=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      vec3 n=X*vK.x+Y*vK.y+Z*z, V=normalize(cameraPosition-vP), H=normalize(uLuz+V);
      float solo=1.-vI.y; float lado=mix(1.,smoothstep(-.30,.45,dot(vM,uLuz)),solo);
      float ao=mix(1.,(.25+.75*z)*(.16+.95*vI.z)*(.55+.45*sat(n.y*.6+.6)),solo);
      vec3 alb=mix(vec3(.030,.125,.012),vec3(.105,.245,.022),fract(vI.x*17.)); alb*=vec3(.85,1.,1.); alb=mix(alb,vec3(.15,.29,.03),step(.94,fract(vI.x*41.))*.6);
      vec3 L=uLuzCor*vS*lado;
      vec3 c=alb*(L*sat(dot(n,uLuz)*.75+.25)+mix(uAmbChao,uAmbCeu,n.y*.5+.5)*ao*1.5);
      c+=alb*vec3(1.2,1.6,.25)*uLuzCor*vS*pow(sat(dot(-V,uLuz)),3.)*pow(1.-z,1.5)*1.5*(.3+.7*vI.z);       
      c+=uLuzCor*vS*lado*pow(sat(dot(n,H)),40.)*.55+uAmbCeu*pow(1.-z,3.)*.45*ao;
      
      float onda=pow(.5+.5*sin(vI.z*9.-uTempo*1.7+vI.x*1.2),6.);
      float br=(.05+.95*uNoite)*(.20+1.2*step(.68,fract(vI.x*31.))+.9*onda)*(.25+.9*vI.z)*solo+vI.y*(.40+.62*uNoite);
      c+=mix(vec3(.07,.42,.03),vec3(.30,.74,.09),z*z*.7+vI.y*.3)*br*.62*(.25+.75*z*z);
      gl_FragColor=saida(nevoa(c,vP),a);
    }`}),f=new i.Mesh(n,g);return f.frustumCulled=!1,f.renderOrder=5,f.visible=!1,{malha:f,picos:d,N:l,uSai:g.uniforms.uSai,conta:x}}
