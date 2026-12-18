import{G as ye,g as xe,h as ze,V as W,i as Se,C as T,b as Q,a as de,j as V,O as Me,Z as Fe,k as Te,l as Ae,A as Ce,n as Be,o as ge,p as Re,M as Z,B as fe,F as A,q as ve,D as _e,r as De,s as ee,e as ke,w as me,t as q}from"./index-BvfIdBt4.js";import"./index-CXiuw_mD.js";const he=Math.PI/180,p=Math.PI*2,L=a=>typeof a=="number"&&Number.isFinite(a),Y=a=>Math.max(1,Math.round(a*3600/p))*p/3600,pe=90,Ge=`
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Pe=`
uniform vec3 uCentre;
uniform vec4 uMist;      // x = raio do disco, y = quantidade, z = contraste do relevo, w = oitavas extras (0/1)
uniform vec2 uDrift;
uniform vec2 uLightXZ;
uniform vec3 uLit;
uniform vec3 uShadeCol;
uniform float uFlash;
varying vec3 vWorld;
${ge}
${Re}
float mistField(vec2 p) {
  float n = heroNoise(p * 0.055 + uDrift) * 0.6 + heroNoise(p * 0.13 - uDrift * 1.7 + 5.2) * 0.4;
  if (uMist.w > 0.5) n = n * 0.82 + heroNoise(p * 0.34 + uDrift * 2.3) * 0.18;
  return n;
}
void main() {
  vec2 p = vWorld.xz - uCentre.xz;
  float d = length(p) / uMist.x;
  float n = mistField(p);
  // relevo falso: compara com o campo um passo na direção da luz
  float n2 = mistField(p + uLightXZ * 2.6);
  float relief = clamp((n - n2) * uMist.z + 0.5, 0.0, 1.0);
  float body = smoothstep(0.36, 0.7, n);
  // some para a borda do disco e um pouco no miolo (debaixo da ilha fica mais limpo, para a rocha ler)
  float fade = (1.0 - smoothstep(0.42, 1.0, d)) * mix(0.55, 1.0, smoothstep(0.0, 0.4, d));
  float a = body * fade * uMist.y;
  if (a < 0.003) discard;
  vec3 col = mix(uShadeCol, uLit, relief * 0.75 + 0.25 * body);
  col += vec3(0.5, 0.58, 0.8) * uFlash * 0.5;
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += heroDither(gl_FragCoord.xy);
}
`,Ie=`
uniform vec4 uRect; // x0, y0 (borda de baixo), x1, y1 (horizonte), em NDC
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(mix(uRect.x, uRect.z, uv.x), mix(uRect.y, uRect.w, uv.y), 1.0, 1.0);
}
`,We=`
uniform float uTime;
uniform vec3 uGlint;
uniform vec3 uTint;
uniform vec2 uSun; // x = posição da trilha do Sol/Lua na faixa (0..1), y = força da trilha
varying vec2 vUv;
${ge}
void main() {
  float x = vUv.x * 2.0 - 1.0;
  float depth = 1.0 - vUv.y; // 0 no horizonte, 1 na borda de baixo
  float env = pow(max(1.0 - x * x, 0.0), 1.6) * smoothstep(0.0, 0.07, depth) * pow(1.0 - depth, 1.4);
  // ondas: riscos horizontais mais finos junto ao horizonte
  float k = mix(150.0, 34.0, depth);
  float s = heroNoise(vec2(vUv.x * 46.0 + uTime * 0.21, depth * k - uTime * 0.5));
  float glint = smoothstep(0.66, 0.92, s);
  float path = exp(-pow((vUv.x - uSun.x) * 7.5, 2.0)) * uSun.y;
  vec3 col = uTint * env * 0.5 + uGlint * glint * env * (0.5 + 2.4 * path);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,qe=`
attribute vec4 aBird;  // x = fase na órbita 0..1, y = raio, z = altura, w = voltas por hora
attribute vec3 aWing;  // x = peso do bater de asa (0 corpo, 1 ponta), y = fase do bater, z = tamanho
uniform float uTime;
uniform vec3 uCentre;
uniform float uShow;
void main() {
  float ang = (aBird.x + uTime * aBird.w / 3600.0) * 6.2831853;
  vec3 radial = vec3(cos(ang), 0.0, sin(ang));
  vec3 tangent = vec3(-sin(ang), 0.0, cos(ang));
  float glide = sin(uTime * 0.350811 + aWing.y * 3.0);
  // bate as asas em rajadas e plana no intervalo
  float flap = sin(uTime * 9.59931 + aWing.y * 6.2831853) * smoothstep(-0.2, 0.5, glide);
  vec3 c = uCentre + radial * aBird.y + vec3(0.0, aBird.z + 0.5 * glide, 0.0);
  vec3 local = position * aWing.z * uShow;
  local.y += aWing.x * (0.42 * flap + 0.1) * aWing.z * uShow;
  vec3 world = c + tangent * local.z + radial * local.x + vec3(0.0, local.y, 0.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,Le=`
uniform vec3 uColor;
void main() {
  gl_FragColor = vec4(uColor, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,Ue=`
attribute vec3 aBase;   // centro do voo
attribute vec4 aFreq;   // frequências (rad/s) de x, y, z e do piscar
attribute vec4 aPhase;  // fases
uniform float uTime;
uniform float uShow;
varying vec2 vUv;
varying float vBlink;
void main() {
  vUv = uv;
  vec3 p = aBase + vec3(
    sin(uTime * aFreq.x + aPhase.x) * 0.55 + sin(uTime * aFreq.z * 2.0 + aPhase.y) * 0.18,
    sin(uTime * aFreq.y + aPhase.y) * 0.22,
    cos(uTime * aFreq.z + aPhase.z) * 0.55 + sin(uTime * aFreq.x * 2.0 + aPhase.w) * 0.18);
  float b = sin(uTime * aFreq.w + aPhase.w);
  vBlink = smoothstep(0.1, 0.9, b) * uShow;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float size = 0.085 * (0.5 + 0.5 * vBlink);
  mv.xy += (uv - 0.5) * size;
  if (vBlink < 0.004) mv.z = 1.0e4;
  gl_Position = projectionMatrix * mv;
}
`,Ee=`
uniform vec3 uColor;
varying vec2 vUv;
varying float vBlink;
void main() {
  float r = length(vUv * 2.0 - 1.0);
  float core = 1.0 - smoothstep(0.0, 0.3, r);
  float halo = pow(max(1.0 - r, 0.0), 2.4);
  float a = (core * 1.6 + halo * 0.5) * vBlink;
  if (a < 0.004) discard;
  gl_FragColor = vec4(uColor * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Oe(a){const{anchors:r,uniforms:U}=a,oe=a.tierCfg||{},E=L(oe.detail)?oe.detail:1,C=new ye;C.name="horizon";const t=a.makeRng?a.makeRng("horizon"):xe(ze(a.seed||1,"horizon")),te=Math.max(8,L(r.islandRadius)?r.islandRadius:15),g=new W;a.lot&&a.lot.centre&&g.copy(a.lot.centre);const D=[],we=-21,ae=te*2.5,H=new Se(ae,E===0?20:36);H.rotateX(-Math.PI/2);const x={uCentre:{value:g},uMist:{value:new de(ae,.6,2.4,E>=1?1:0)},uDrift:{value:new Q},uLightXZ:{value:new Q(1,0)},uLit:{value:new T(1,1,1)},uShadeCol:{value:new T(.6,.7,.85)},uFlash:U.uFlash},ne=new V({name:"hero-mist",uniforms:x,vertexShader:Ge,fragmentShader:Pe,transparent:!1,blending:Be,blendEquation:Ce,blendSrc:Ae,blendDst:Te,blendSrcAlpha:Fe,blendDstAlpha:Me,depthTest:!1,depthWrite:!1,fog:!1}),k=new Z(H,ne);k.name="horizon-mist",k.position.set(g.x,g.y+we,g.z),k.renderOrder=-990,k.frustumCulled=!1,C.add(k),D.push(H,ne);const G=new fe;G.setAttribute("position",new A([0,0,0,1,0,0,1,1,0,0,1,0],3)),G.setAttribute("uv",new A([0,0,1,0,1,1,0,1],2)),G.setIndex([0,1,2,0,2,3]);const P={uRect:{value:new de(-1,-1,1,0)},uTime:U.uTime,uGlint:{value:new T(1,1,1)},uTint:{value:new T(.1,.2,.3)},uSun:{value:new Q(.5,0)}},se=new V({name:"hero-sea",uniforms:P,vertexShader:Ie,fragmentShader:We,transparent:!1,blending:ve,depthTest:!1,depthWrite:!1,fog:!1}),B=new Z(G,se);B.name="horizon-sea",B.renderOrder=-995,B.frustumCulled=!1,B.visible=!1,C.add(B),D.push(G,se);let z=null,j=null;if(E>=2){const l=[],I=[],e=[],S=t(),b=58+Math.floor(t()*12),s=te*1.55,d=9.5+2*t();for(let f=0;f<5;f++){const m=Math.ceil(f/2),M=f%2===0?1:-1,O=S-(m*.9+t()*.3)/(p*s),J=s+M*m*.75+(t()-.5)*.3,u=d+(t()-.5)*.5-m*.12,c=.85+.3*t(),y=t(),i=(h,F,_,K)=>{l.push(h,F,_),I.push(O,J,u,b),e.push(K,y,c)};for(const h of[-1,1])i(0,0,.12,0),i(h*.3,0,.02,.45),i(0,0,-.1,0),i(h*.3,0,.02,.45),i(h*.62,0,-.1,1),i(0,0,-.1,0);i(0,.01,.2,0),i(.035,.01,-.02,0),i(-.035,.01,-.02,0),i(.035,.01,-.02,0),i(0,.01,-.24,0),i(-.035,.01,-.02,0)}const o=new fe;o.setAttribute("position",new A(l,3)),o.setAttribute("aBird",new A(I,4)),o.setAttribute("aWing",new A(e,3)),j={uTime:U.uTime,uCentre:{value:g},uShow:{value:0},uColor:{value:new T(.05,.055,.07)}};const v=new V({name:"hero-birds",uniforms:j,vertexShader:qe,fragmentShader:Le,side:_e,fog:!1});z=new Z(o,v),z.name="horizon-birds",z.frustumCulled=!1,z.visible=!1,C.add(z),D.push(o,v)}let w=null,X=null;if(E>=2){const l=[];if(r.palm&&L(r.palm.x)&&l.push([r.palm.x,r.palm.z,1.9]),Array.isArray(r.bushes))for(const o of r.bushes)o&&L(o.x)&&l.push([o.x,o.z,.8]);r.coinTray&&r.coinTray.isVector3&&l.push([r.coinTray.x,r.coinTray.z,1.2]),l.length||l.push([g.x,g.z,3]);const I=L(r.groundY)?r.groundY:0,e=new Float32Array(54),S=new Float32Array(72),b=new Float32Array(72);for(let o=0;o<18;o++){const v=l[o%l.length],f=t()*p,m=Math.sqrt(t())*v[2];e.set([v[0]+Math.cos(f)*m,I+.35+1.3*t()*t(),v[1]+Math.sin(f)*m],o*3),S.set([Y(.25+.3*t()),Y(.4+.5*t()),Y(.22+.3*t()),Y(.7+.9*t())],o*4),b.set([t()*p,t()*p,t()*p,t()*p],o*4)}const s=new De;s.setAttribute("position",new A([0,0,0,1,0,0,1,1,0,0,1,0],3)),s.setAttribute("uv",new A([0,0,1,0,1,1,0,1],2)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("aBase",new ee(e,3)),s.setAttribute("aFreq",new ee(S,4)),s.setAttribute("aPhase",new ee(b,4)),s.instanceCount=18,X={uTime:U.uTime,uShow:{value:0},uColor:{value:new T(2.6,3.6,.9)}};const d=new V({name:"hero-fireflies",uniforms:X,vertexShader:Ue,fragmentShader:Ee,transparent:!0,blending:ve,depthWrite:!1,fog:!1});w=new Z(s,d),w.name="horizon-fireflies",w.frustumCulled=!1,w.visible=!1,w.renderOrder=4,C.add(w),D.push(s,d)}const n=new T,$=new W,R=new W,ie=new W,re=new W,le=p/3600,ue=9;return{object:C,update(N,l,I){const e=a.env;if(!e)return;const S=e.cover;n.copy(e.skyZenith).lerp(e.skyHorizon,.62);const b=.2126*n.r+.7152*n.g+.0722*n.b;n.r+=(b-n.r)*.35,n.g+=(b-n.g)*.35,n.b+=(b-n.b)*.35;const s=e.lightColor,d=1-.35*e.rain-.2*e.storm,o=.035*e.night;x.uLit.value.setRGB((s.r*.2+n.r*.72+e.skyHorizon.r*.3)*d+o*.6,(s.g*.2+n.g*.72+e.skyHorizon.g*.3)*d+o*.75,(s.b*.2+n.b*.72+e.skyHorizon.b*.3)*d+o),x.uShadeCol.value.setRGB(n.r*.74*d,n.g*.76*d,n.b*.8*d),x.uMist.value.y=.5+.3*S+.15*e.fog,x.uMist.value.z=2.2*(.35+.65*ke(e.shadowStrength));const v=e.lightDir.x,f=e.lightDir.z,m=Math.hypot(v,f)||1;x.uLightXZ.value.set(v/m,f/m),x.uDrift.value.set(Math.cos(l*le)*ue,Math.sin(l*le)*ue);const M=a.camera;let O=!1;const J=e.night*e.moonLight,u=(.2*e.day+.12*J)*(1-.75*S)*(1-e.rain);if(M&&a.skyPoint&&u>.004){M.getWorldDirection($);const c=Math.atan2($.x,-$.z)/he,y=me(pe-c);if(Math.abs(y)<150){a.skyPoint(c,0,100,R).project(M),a.skyPoint(c+10,0,100,ie).project(M),a.skyPoint(c,-8,100,re).project(M);const i=(ie.x-R.x)/10,h=(R.y-re.y)/8,F=62,_=R.x+y*i;if(i>1e-5&&h>1e-5&&_-F*i<1&&_+F*i>-1){P.uRect.value.set(_-F*i,R.y-7.5*h,_+F*i,R.y-.15*h);const K=e.lightIsMoon?Math.atan2(e.moonDir.x,-e.moonDir.z)/he:e.sunAz,be=me(K-pe),ce=e.lightIsMoon?e.moonEl:e.sunEl;P.uSun.value.set(.5+be/(2*F),q(-2,6,ce)*(1-q(35,70,ce))),P.uGlint.value.setRGB(s.r*.3*u+.2*u,s.g*.3*u+.22*u,s.b*.3*u+.26*u),P.uTint.value.setRGB(.05*u,.22*u,.34*u),O=!0}}}if(B.visible=O,z){const c=q(.35,.8,e.day)*(1-q(.02,.2,e.rain))*(1-e.storm);j.uShow.value=c,z.visible=c>.01;const y=.05+.05*e.day;j.uColor.value.setRGB(n.r*y+.012,n.g*y+.013,n.b*y+.016)}if(w){const c=e.night*(1-q(.02,.2,e.rain));X.uShow.value=c,w.visible=c>.01}},dispose(){for(const N of D)N.dispose()}}}export{Oe as buildHorizon};
