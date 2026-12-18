import{G as Ro,g as Io,h as Bo,V as I,I as _o,r as Uo,s as vo,a as Mo,C as V,j as po,o as zo,M as go,B as Go,F as Po,D as Wo,O as Eo,Z as yo,u as No,A as Oo,n as To,e as K,t as D,f as wo}from"./index-CcOd-097.js";import"./index-DWO9HRZF.js";const Q=Math.PI/180,qo=Math.PI*2,g=e=>typeof e=="number"&&Number.isFinite(e),Ho=`
uniform vec4 uCloudShade; // xy = deslocamento do campo (m), z = intensidade 0..1, w = reserva
float heroCloudShade(vec2 xz) {
  if (uCloudShade.z < 0.002) return 1.0;
  vec2 q = xz + uCloudShade.xy;
  float n = heroNoise(q * 0.085) * 0.68 + heroNoise(q * 0.21 + 7.3) * 0.32;
  return 1.0 - uCloudShade.z * smoothstep(0.47, 0.7, n);
}
`;function Vo(e){const t=e.uniforms;return t.uCloudShade||(t.uCloudShade={value:new Mo(0,0,0,0)}),t.uCloudShade}function Zo(e){const t=e.lot,L=e.house&&e.house.camera,c=(L&&g(L.azimuthDeg)?L.azimuthDeg:-33)*Q,n={wx:1,wz:0,fx:0,fz:1};return t&&t.rightDir&&t.frontDir&&(n.wx=t.rightDir.x*Math.cos(c)-t.frontDir.x*Math.sin(c),n.wz=t.rightDir.z*Math.cos(c)-t.frontDir.z*Math.sin(c),n.fx=t.frontDir.x*Math.cos(c)+t.rightDir.x*Math.sin(c),n.fz=t.frontDir.z*Math.cos(c)+t.rightDir.z*Math.sin(c)),n.wx>0&&(n.wx=-n.wx,n.wz=-n.wz),n}const oo=16,$o=`
attribute vec4 aBlob;   // xyz = deslocamento dentro da nuvem em graus da carta (x direita, y cima, z para a câmera), w = raio
attribute vec3 aMisc;   // x = índice da nuvem, y = acaso, z = piso da nuvem (graus, relativo ao centro)
uniform float uTime;
uniform vec4 uCloud[${oo}];   // xyz = centro no mundo, w = presença 0..1
uniform vec3 uRight;
uniform vec3 uUp;
uniform vec3 uBack;
uniform float uDeg;     // metros por grau da carta, na distância das nuvens
uniform float uPuff;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
void main() {
  int idx = int(aMisc.x + 0.5);
  vec4 c = uCloud[idx];
  float vis = c.w;
  float breathe = 1.0 + 0.04 * sin(uTime * 0.40143 + aMisc.y * 40.0);
  float r = aBlob.w * breathe * mix(0.3, 1.0, vis);
  vec3 local = aBlob.xyz * mix(0.45, 1.0, vis) + position * r;
  vec3 n = position;
  // base achatada: nada desce abaixo do "piso" da nuvem
  if (local.y < aMisc.z) {
    local.y = aMisc.z;
    n = normalize(vec3(n.x * 0.3, -1.0, n.z * 0.3));
  }
  vec3 world = c.xyz + (uRight * local.x + uUp * local.y + uBack * local.z) * (uDeg * uPuff);
  if (vis < 0.004) world = c.xyz + uUp * -9000.0;
  vNrm = n;
  vLocal = local;
  vIdx = aMisc.x;
  vShade = clamp((local.y - aMisc.z) / 5.0, 0.0, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,jo=`
uniform vec3 uLight[${oo}];  // direção da luz no referencial da nuvem (x direita, y cima, z para a câmera)
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform vec3 uRim;
uniform float uFlash;
varying vec3 vNrm;
varying float vShade;
varying float vIdx;
varying vec3 vLocal;
${zo}
void main() {
  // relevo de "couve-flor": a normal ganha um ruído suave para a bolha não parecer uma esfera lisa
  vec3 n = normalize(vNrm + 0.34 * vec3(heroNoise(vLocal.xy * 1.35 + vIdx * 3.3) - 0.5, heroNoise(vLocal.yx * 1.35 + 9.1) - 0.5, 0.0));
  vec3 L = uLight[int(vIdx + 0.5)];
  float ndv = clamp(n.z, 0.0, 1.0);
  // borda fofa: com MSAA, o alfa vira cobertura e a silhueta se desfaz em flocos
  float fluff = heroNoise(vLocal.xy * 1.9 + vIdx * 7.1) - 0.5;
  float alpha = smoothstep(0.02, 0.34, ndv + fluff * 0.22);
  if (alpha < 0.06) discard;
  float ndl = dot(n, L) * 0.5 + 0.5;
  // luz envolvente + topo mais claro do que a base
  float k = smoothstep(0.18, 0.98, ndl * 0.74 + vShade * 0.34 + n.y * 0.1 + fluff * 0.1);
  vec3 col = mix(uShadeCol, uLit, k);
  // base achatada: a barriga da nuvem fica na própria sombra
  col *= mix(0.82, 1.0, smoothstep(0.0, 0.35, vShade));
  // contraluz: quando a luz vem de trás, a borda acende
  float fres = pow(1.0 - ndv, 2.0);
  float back = clamp(-L.z, 0.0, 1.0);
  col += uLit * (0.55 * back * fres);
  // a silhueta puxa para a cor do céu
  col = mix(col, uRim, fres * 0.3);
  col += vec3(0.6, 0.68, 0.9) * uFlash * (0.25 + 0.5 * k);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Xo=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Yo=`
varying vec3 vWorld;
${zo}
${Ho}
void main() {
  float s = heroCloudShade(vWorld.xz);
  gl_FragColor = vec4(vec3(s), 1.0);
}
`;function Qo(e){const{anchors:t,uniforms:L}=e,c=e.tierCfg||{},n=g(c.detail)?c.detail:1,Z=new Ro;Z.name="clouds";const i=e.makeRng?e.makeRng("clouds"):Io(Bo(e.seed||1,"clouds")),bo=g(c.clouds)?c.clouds:7,G=Math.max(3,Math.min(oo,Math.round(bo*1.6))),xo=Math.max(8,g(t.islandRadius)?t.islandRadius:15),M=Zo(e),ro=new I;e.lot&&e.lot.centre&&ro.copy(e.lot.centre);const So=Math.atan2(-M.fx,M.fz)/Q,Co=150,Do=-M.fz,Lo=M.fx,ko=M.wx*Do+M.wz*Lo>=0?1:-1,$=n===0?6:n===1?9:12,eo=G*$,io=new _o(1,n===0?1:2),B=new Uo;B.setAttribute("position",io.attributes.position);const lo=new Float32Array(eo*4),co=new Float32Array(eo*3),uo=[];for(let a=0;a<G;a++){const v=a%4===2,u=v?-8-10*i():3+27*Math.pow((a*.618034+i()*.3)%1,1.3),o=v?.95+.35*i():(1.12-.42*((u-3)/27))*(.8+.36*i());uo.push({phase:(a*.618034+i()*.2)%1,turns:7+Math.floor(i()*6),el:u,low:v});const l=(5.5+3.5*i())*o,y=-1.35*o,s=Math.ceil($*.56);for(let d=0;d<$;d++){const p=a*$+d;let h,w,S,f;if(d<s){const m=s>1?d/(s-1):.5,z=Math.sin(Math.PI*(.1+.8*m));h=(m-.5)*2*l+(i()-.5)*1.2*o,f=(1.9+2.2*z+.6*i())*o,w=y+f*.62,S=(i()-.5)*2*o}else{const m=i();h=(m-.5)*l*1.25+l*.12,f=(1.5+1.5*i())*o,w=y+(2.6+2.6*i()*(1-Math.abs(m-.5)))*o,S=(i()-.3)*1.6*o}lo.set([h,w,S,f],p*4),co.set([a,i(),y],p*3)}}B.setAttribute("aBlob",new vo(lo,4)),B.setAttribute("aMisc",new vo(co,3)),B.instanceCount=eo;const to=[],ao=[];for(let a=0;a<oo;a++)to.push(new Mo(0,-9e3,0,0)),ao.push(new I(0,1,0));const x={uTime:L.uTime,uCloud:{value:to},uLight:{value:ao},uRight:{value:new I(1,0,0)},uUp:{value:new I(0,1,0)},uBack:{value:new I(0,0,1)},uDeg:{value:1},uPuff:{value:1},uLit:{value:new V(1,1,1)},uShadeCol:{value:new V(.6,.66,.78)},uRim:{value:new V(.7,.8,.95)},uFlash:L.uFlash},ho=new po({name:"hero-clouds",uniforms:x,vertexShader:$o,fragmentShader:jo,alphaToCoverage:!0,fog:!1}),k=new go(B,ho);k.name="clouds-blobs",k.frustumCulled=!1,k.castShadow=!1,k.receiveShadow=!1,k.visible=!1,k.renderOrder=-980,Z.add(k);const j=Vo(e);let F=null,P=null,X=null;if(n>=1&&e.lot&&e.house&&e.house.lot){const a=g(e.house.lot.width)?e.house.lot.width:10,v=g(e.house.lot.depth)?e.house.lot.depth:20,u=t.terrain||{},o=t.street&&g(t.street.depth)?t.street.depth:g(u.front)?u.front:0,l=t.street&&g(t.street.y)?t.street.y:-.08;if(o>.6){const y=-a/2-(g(u.left)?u.left:1)+.12,s=a/2+(g(u.right)?u.right:1.4)-.12,d=v/2+.02,p=v/2+o-.12,h=Math.min(.75,o*.3),w=[[y,d],[s,d],[s,p-h],[s-h,p],[y+h,p],[y,p-h]],S=[],f=l+.006,m=new I;for(let z=1;z<w.length-1;z++)for(const A of[w[0],w[z+1],w[z]])e.lot.toWorld(A[0],f,A[1],m),S.push(m.x,m.y,m.z);P=new Go,P.setAttribute("position",new Po(S,3)),X=new po({name:"hero-cloud-shade",uniforms:{uCloudShade:j},vertexShader:Xo,fragmentShader:Yo,transparent:!0,depthWrite:!1,blending:To,blendEquation:Oo,blendSrc:No,blendDst:yo,blendSrcAlpha:yo,blendDstAlpha:Eo,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,side:Wo,fog:!1}),F=new go(P,X),F.name="clouds-street-shade",F.renderOrder=-5,F.visible=!1,Z.add(F)}}let W=-1,E=0;const _=new V,r=new V,N=new I,Y=260,J=qo/3600;return{object:Z,update(a,v,u){const o=e.env,l=a&&a.sky?a.sky:null,y=!l||l.known!==!1,s=o?o.cover:y&&l?K(l.cover||0):.15,d=o?o.rain:y&&l?K(l.rain||0):0,p=o?o.storm:y&&l&&l.storm?1:0;let h=s<.08?0:G*(.3+.7*D(.08,.7,s));(d>.05||p>0)&&(h=Math.max(h,G*(.75+.25*Math.max(d,p))));const w=W<0||!(u>0)||e.motion!=="full";W=w?h:wo(W,h,1.4,u);const S=K(.3*D(.45,1,s)+.6*d+.5*p);E=w?S:wo(E,S,1.2,u);const f=e.camera,m=W>.01&&!!f&&!!e.skyPoint;if(k.visible=m,m){x.uRight.value.setFromMatrixColumn(f.matrixWorld,0),x.uUp.value.setFromMatrixColumn(f.matrixWorld,1),x.uBack.value.setFromMatrixColumn(f.matrixWorld,2);const U=N.copy(f.position).sub(ro).length()+xo*3.2;x.uDeg.value=2*U*Math.tan(f.fov*Q/2)/96,x.uPuff.value=1+.28*D(.3,.95,s)+.1*p;const R=o?o.lightDir:L.uLightDir.value,O=Math.atan2(R.x,-R.z),T=Math.asin(Math.max(-1,Math.min(1,R.y))),q=Math.cos(T),H=Math.sin(T);for(let b=0;b<G;b++){const C=uo[b],so=((C.phase+ko*v*C.turns/3600)%1+1)%1,fo=So+(so-.5)*Co,Ao=to[b];e.skyPoint(fo,C.el,U,N);const Fo=D(0,.07,so)*(1-D(.93,1,so)),no=Math.min(1,Math.max(0,W-b));Ao.set(N.x,N.y,N.z,no*no*(3-2*no)*Fo);const mo=O-fo*Q;ao[b].set(Math.sin(mo)*q,H+(C.low?.35:0),-Math.cos(mo)*q+(C.low?.5:.15)).normalize()}}if(o){r.copy(o.skyZenith).lerp(o.skyHorizon,.5);const A=.2126*r.r+.7152*r.g+.0722*r.b;r.r+=(A-r.r)*.5,r.g+=(A-r.g)*.5,r.b+=(A-r.b)*.5;const U=1-.5*E,R=o.lightColor,O=.05*o.night,T=g(o.sunEl)?o.sunEl:45,q=(1-D(4,30,T))*D(-5,.5,T)*(1-E)*(o.lightIsMoon?0:1),H=.42+.45*q,b=.55-.2*q;_.setRGB((R.r*H+r.r*b+o.skyHorizon.r*.3*s)*U+O*.6,(R.g*H+r.g*b+o.skyHorizon.g*.3*s)*U+O*.75,(R.b*H+r.b*b+o.skyHorizon.b*.3*s)*U+O),x.uLit.value.copy(_);const C=.7-.25*E;x.uShadeCol.value.setRGB((r.r*.7+_.r*.3)*C,(r.g*.7+_.g*.3)*C,(r.b*.74+_.b*.3)*C),x.uRim.value.copy(o.skyHorizon).lerp(o.skyZenith,.35).lerp(_,.4)}let z=0;n>=1&&o&&(z=.2*(D(.1,.3,s)*(1-D(.7,.95,s)))*o.day*K(o.shadowStrength)*(o.lightIsMoon?0:1)*(1-d)),j.value.set(Math.cos(v*J)*Y*M.wx-Math.sin(v*J)*Y*M.fx,Math.cos(v*J)*Y*M.wz-Math.sin(v*J)*Y*M.fz,z,0),F&&(F.visible=z>.004)},dispose(){B.dispose(),io.dispose(),ho.dispose(),P&&P.dispose(),X&&X.dispose(),L.uCloudShade===j&&j.value.set(0,0,0,0)}}}export{Ho as CLOUD_SHADE_GLSL,Qo as buildClouds,Vo as cloudShadeUniform};
