import{G as je,g as qe,h as Ee,r as Ne,F as J,s as Ae,V as le,C as De,a as D,j as Se,D as Be,M as He,B as Oe,q as Le,e as We,f as Re}from"./index-CcOd-097.js";import"./index-DWO9HRZF.js";const re=Math.PI/180,t=o=>typeof o=="number"&&Number.isFinite(o);function Ye(o){const n=o.lot,g=o.house&&o.house.camera,c=(g&&t(g.azimuthDeg)?g.azimuthDeg:-33)*re;let v=1,r=0;n&&n.rightDir&&n.frontDir&&(v=n.rightDir.x*Math.cos(c)-n.frontDir.x*Math.sin(c),r=n.rightDir.z*Math.cos(c)-n.frontDir.z*Math.sin(c)),v>0&&(v=-v,r=-r);const i=Math.hypot(v,r)||1;return[v/i,r/i]}const Je=`
attribute vec4 aSeed;   // xy = posição 0..1 na caixa, z = fase, w = acaso
attribute float aKind;  // 0 = gota, 1 = respingo
uniform float uTime;
uniform vec3 uCentre;
uniform vec4 uFrame;    // xy = direita do lote (x, z), zw = frente do lote (x, z)
uniform vec4 uBox;      // x = meia largura, y = meia profundidade, z = base, w = topo
uniform vec4 uGround;   // x = x mínimo, y = x máximo, z = z mínimo, w = z máximo (lote + rua), referencial do lote
uniform vec4 uHouse;    // x0, z0, x1, z1 da casa (referencial do lote)
uniform vec4 uRoof;     // x = altura do volume baixo, y = do alto, z = x onde o alto acaba, w = z do fundo do alto
uniform vec4 uWind;     // xy = vento no referencial do lote, z = inclinação (tan), w = trovoada 0..1
uniform vec4 uView;     // x = altura do alvo em px, y = z do início da rua, z = y da rua, w = voltas por hora
varying vec2 vUv;
varying float vKind;
varying float vFade;

float rHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float roofAt(vec2 l) {
  return (l.x < uRoof.z && l.y > uRoof.w) ? uRoof.y : uRoof.x;
}
bool insideHouse(vec2 l) {
  return l.x > uHouse.x && l.x < uHouse.z && l.y > uHouse.y && l.y < uHouse.w;
}

void main() {
  vUv = uv;
  vKind = aKind;
  vFade = 1.0;
  vec3 right = vec3(uFrame.x, 0.0, uFrame.y);
  vec3 front = vec3(uFrame.z, 0.0, uFrame.w);
  vec3 world;
  if (aKind < 0.5) {
    // --- gota ---
    float H = uBox.w - uBox.z;
    float turns = floor(uView.w * (0.82 + 0.36 * aSeed.w) * (1.0 + 0.25 * uWind.w));
    float f = fract(aSeed.z + uTime * turns / 3600.0);
    float fallen = f * H;
    vec2 l = (aSeed.xy - 0.5) * 2.0 * uBox.xy + uWind.xy * (uWind.z * fallen);
    l = mod(l + uBox.xy, 2.0 * uBox.xy) - uBox.xy;
    float y = uBox.w - fallen;
    vec3 head = uCentre + right * l.x + front * l.y + vec3(0.0, y, 0.0);
    vec3 windW = right * uWind.x + front * uWind.y;
    vec3 dir = normalize(windW * uWind.z - vec3(0.0, 1.0, 0.0));
    float len = (0.42 + 0.42 * aSeed.w) * (1.0 + 0.35 * uWind.w);
    vec3 toCam = cameraPosition - head;
    float dist = length(toCam);
    vec3 side = normalize(cross(dir, toCam));
    // largura mínima de ~1,3 px para o risco não sumir nem cintilar
    float px = 2.0 * dist / (projectionMatrix[1][1] * uView.x);
    float w = max(0.011, px * 1.3);
    world = head - dir * (len * uv.y) + side * (w * (uv.x - 0.5));
    if (insideHouse(l) && y < roofAt(l) + 0.1) vFade = 0.0;
    // some suave no topo e na base da caixa
    vFade *= smoothstep(0.0, 0.06, f) * (1.0 - smoothstep(0.9, 1.0, f));
  } else {
    // --- respingo: anel que abre e some; a cada ciclo cai em outro lugar ---
    float period = 0.45 + 0.6 * aSeed.w;
    float c = uTime / period + aSeed.z * 7.0;
    float cyc = floor(c);
    float age = fract(c);
    vec2 r = vec2(rHash(vec2(cyc, aSeed.x * 91.7)), rHash(vec2(aSeed.y * 57.3, cyc)));
    vec2 l = vec2(mix(uGround.x, uGround.y, r.x), mix(uGround.z, uGround.w, r.y));
    float y = l.y > uView.y ? uView.z + 0.014 : 0.03;
    float s = 0.05 + 0.2 * age;
    world = uCentre + right * (l.x + (uv.x - 0.5) * s) + front * (l.y + (uv.y - 0.5) * s) + vec3(0.0, y, 0.0);
    vFade = insideHouse(l) ? 0.0 : (1.0 - age) * (1.0 - age) * step(age, 0.75);
  }
  if (vFade < 0.003) world = uCentre + vec3(0.0, -4000.0, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,Qe=`
uniform vec3 uColor;
uniform float uAlpha;
uniform float uFlash;
varying vec2 vUv;
varying float vKind;
varying float vFade;
void main() {
  float a;
  if (vKind < 0.5) {
    float across = 1.0 - abs(vUv.x * 2.0 - 1.0);
    float along = smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.06, vUv.y);
    a = across * along;
  } else {
    float r = length(vUv * 2.0 - 1.0);
    a = smoothstep(0.55, 0.78, r) * (1.0 - smoothstep(0.82, 1.0, r)) * 0.9 + (1.0 - smoothstep(0.0, 0.3, r)) * 0.5;
  }
  a *= vFade * uAlpha;
  if (a < 0.004) discard;
  vec3 col = uColor * (1.0 + 2.2 * uFlash);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Xe=`
attribute float aGlow;
varying float vGlow;
void main() {
  vGlow = aGlow;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ze=`
uniform vec3 uColor;
uniform float uPower;
varying float vGlow;
void main() {
  gl_FragColor = vec4(uColor * (uPower * vGlow), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function $e(o,n,g){const c=n.length/3,v=(l,s,u,M)=>{for(let d=0;d<l.length-1;d++){const f=l[d],m=l[d+1],y=m[0]-f[0],_=m[1]-f[1],S=Math.hypot(y,_)||1,B=-_/S,H=y/S,W=s+(u-s)*(d/(l.length-1)),b=s+(u-s)*((d+1)/(l.length-1)),E=y/S*b*.5,N=_/S*b*.5,R=[[f[0]-B*W,f[1]-H*W],[f[0]+B*W,f[1]+H*W],[m[0]+B*b+E,m[1]+H*b+N],[m[0]-B*b+E,m[1]-H*b+N]];for(const K of[0,1,2,0,2,3])n.push(R[K][0],R[K][1],0),g.push(M)}},r=[[0,0]],i=13;let h=0;for(let l=1;l<=i;l++){const s=l/i;h+=(o()-.5)*.11+(o()<.25?(o()-.5)*.14:0),h*=.94,r.push([h,-s])}v(r,.0075,.004,1);const e=2+(o()<.5?1:0);for(let l=0;l<e;l++){const s=2+Math.floor(o()*(i-6)),u=o()<.5?-1:1,M=[r[s]];let d=r[s][0],f=r[s][1];const m=4+Math.floor(o()*3);for(let y=0;y<m;y++)d+=u*(.035+.06*o()),f-=.03+.06*o(),M.push([d,f]);v(M,.004,.0012,.45)}return{start:c,count:n.length/3-c}}function ao(o){const{anchors:n,uniforms:g}=o,c=o.tierCfg||{},v=t(c.detail)?c.detail:1,r=new je;r.name="rain";const i=o.makeRng?o.makeRng("rain"):qe(Ee(o.seed||1,"rain")),h=o.lot,e=o.house||{},l=e.lot&&t(e.lot.width)?e.lot.width:10,s=e.lot&&t(e.lot.depth)?e.lot.depth:20,u=n.terrain||{},M=t(u.left)?u.left:1,d=t(u.right)?u.right:1.4,f=t(u.back)?u.back:.8,m=n.street&&t(n.street.depth)?n.street.depth:t(u.front)?u.front:3.2,y=n.street&&t(n.street.y)?n.street.y:-.08,_=e.lot&&t(e.lot.garden)?e.lot.garden:4.6,S=e.low&&t(e.low.width)?e.low.width:4.6,B=e.low&&t(e.low.height)?e.low.height:3.7,H=e.low&&t(e.low.depth)?e.low.depth:12,W=e.tall&&t(e.tall.width)?e.tall.width:4.2,b=e.tall&&t(e.tall.height)?e.tall.height:5.7,E=e.tall&&t(e.tall.depth)?e.tall.depth:3.8,N=e.tall&&t(e.tall.slabSide)?e.tall.slabSide:.5,R=s/2-_,K=l/2-S,ke=K-W,se=Math.max(60,Math.round(t(c.rainDrops)?c.rainDrops:700)),P=v>=1?5:0,U=se+(P?Math.floor(se/(P-1)):0),ie=new Float32Array(U*4),ue=new Float32Array(U);for(let a=0;a<U;a++)ie.set([i(),i(),i(),i()],a*4),ue[a]=P&&a%P===P-1?1:0;const x=new Ne;x.setAttribute("position",new J([0,0,0,1,0,0,1,1,0,0,1,0],3)),x.setAttribute("uv",new J([0,0,1,0,1,1,0,1],2)),x.setIndex([0,1,2,0,2,3]),x.setAttribute("aSeed",new Ae(ie,4)),x.setAttribute("aKind",new Ae(ue,1)),x.instanceCount=0;const O=Ye(o),Q=new le;let X=1,Z=0,$=0,ee=1;h&&h.centre&&(Q.copy(h.centre),X=h.rightDir.x,Z=h.rightDir.z,$=h.frontDir.x,ee=h.frontDir.z);const Ve=l/2+Math.max(M,d)+2.5,Te=s/2+Math.max(f,m)+2.5,ce=-5.5,de=13.5,_e=de-ce,Ke=Math.round(9.5/_e*3600),k={uTime:g.uTime,uCentre:{value:Q},uFrame:{value:new D(X,Z,$,ee)},uBox:{value:new D(Ve,Te,ce,de)},uGround:{value:new D(-l/2-M+.2,l/2+d-.2,-s/2-f+.2,s/2+m-.2)},uHouse:{value:new D(ke-N,R-H,l/2,R+.05)},uRoof:{value:new D(B,b,K+.4,R-E)},uWind:{value:new D(O[0]*X+O[1]*Z,O[0]*$+O[1]*ee,.2,0)},uView:{value:new D(600,s/2,y,Ke)},uColor:{value:new De(.8,.88,1)},uAlpha:{value:.5},uFlash:g.uFlash},fe=new Se({name:"hero-rain",uniforms:k,vertexShader:Je,fragmentShader:Qe,transparent:!0,depthWrite:!1,side:Be,fog:!1}),V=new He(x,fe);V.name="rain-streaks",V.frustumCulled=!1,V.renderOrder=6,V.visible=!1,r.add(V);const ve=[],he=[],L=[];for(let a=0;a<4;a++)L.push($e(i,ve,he));const I=new Oe;I.setAttribute("position",new J(ve,3)),I.setAttribute("aGlow",new J(he,1));const me={uColor:{value:new De(.72,.82,1)},uPower:{value:0}},we=new Se({name:"hero-lightning",uniforms:me,vertexShader:Xe,fragmentShader:Ze,transparent:!0,blending:Le,depthWrite:!1,side:Be,fog:!1}),w=new He(I,we);w.name="rain-lightning",w.frustumCulled=!1,w.visible=!1,w.renderOrder=-900,r.add(w);const j=[];for(let a=0;a<16;a++)j.push({x:(i()-.5)*1.3,el:30+10*i(),variant:Math.floor(i()*L.length)%L.length});let oe=0,pe=0,ge=1.6,xe=600;const te=new le,Pe=new le,ye=()=>{const a=L[j[oe%j.length].variant];I.setDrawRange(a.start,a.count)};ye();let F=-1,Y=0;return{object:r,resize(a,C,G){t(a)&&t(C)&&C>0&&(ge=a/C),t(C)&&C>0&&(xe=C*(t(G)&&G>0?G:1)),k.uView.value.x=xe},update(a,C,G){const p=o.env,T=a&&a.sky?a.sky:null,be=!T||T.known!==!1,ze=p?p.rain:be&&T?We(T.rain||0):0,Me=p?p.storm:be&&T&&T.storm?1:0,Fe=F<0||!(G>0)||o.motion!=="full";F=Fe?ze:Re(F,ze,.8,G),Y=Fe?Me:Re(Y,Me,1.2,G);const Ce=F>.004;if(V.visible=Ce,Ce&&(x.instanceCount=Math.max(1,Math.min(U,Math.round(U*Math.pow(We(F*1.15),.75)))),k.uWind.value.z=.16+.12*F+.3*Y,k.uWind.value.w=Y,k.uAlpha.value=.3+.3*F,p)){const z=p.skyHorizon,A=.55+.75*p.day,q=.2*p.lights;k.uColor.value.setRGB(z.r*A+.1+q,z.g*A+.11+q*.72,z.b*A+.13+q*.4)}const ae=o.motion==="full"?p?p.flash:g.uFlash.value:0;if(ae>.03&&o.camera){pe<=.03&&(oe++,ye());const z=o.camera,A=j[oe%j.length];z.getWorldDirection(te);const q=Math.atan2(te.x,-te.z)/re,Ue=Math.min(115,ge*48),Ge=Pe.copy(z.position).sub(Q).length()*1.9;o.skyPoint(q+A.x*Ue*.78,A.el,Ge,w.position),w.quaternion.copy(z.quaternion);const Ie=2*Ge*Math.tan(z.fov*re/2),ne=(A.el-1.5)/96*Ie;w.scale.set(ne,ne,ne),me.uPower.value=2.5+13*ae,w.visible=!0}else w.visible=!1;pe=ae},dispose(){x.dispose(),fe.dispose(),I.dispose(),we.dispose()}}}export{ao as buildRain};
