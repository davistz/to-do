import{G as eo,V as P,r as to,F as H,s as z,a as ao,C as no,L as S,j as ro,D as so,q as io,M as co}from"./index-DI23UYlO.js";import"./index-J_1QBRPC.js";const U=m=>typeof m=="number"&&Number.isFinite(m),lo=`
attribute vec3 aA;
attribute vec3 aB;
attribute vec3 aN;
attribute vec4 aParam; // x = meia largura (m), y = intensidade, z = tipo (0 poça, 1 halo), w = grupo de LED
attribute vec3 aTint;
uniform float uLedNight;
uniform vec4 uLedBoost;
uniform float uDim;
varying vec3 vLocal;   // x = ao longo do segmento (m, a partir de A), y = através (m), z = comprimento
varying vec4 vInfo;    // x = meia largura, y = intensidade final, z = tipo
varying vec3 vTint;
void main() {
  vec3 ax = aB - aA;
  float len = length(ax);
  vec3 mid = 0.5 * (aA + aB);
  vec3 toCam = normalize(cameraPosition - mid);
  bool bill = dot(aN, aN) < 0.01;
  vec3 dir;
  vec3 side;
  vec3 push = vec3(0.0);
  if (bill) {
    dir = len > 1.0e-4 ? ax / len : normalize(cross(vec3(0.0, 1.0, 0.0), toCam) + vec3(1.0e-5, 0.0, 0.0));
    side = normalize(cross(dir, toCam));
    // um passo em direção à câmera: o halo não fica cortado pela parede em que a fita está
    push = toCam * min(0.28, aParam.x);
  } else {
    vec3 ref = abs(aN.y) > 0.9 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
    dir = len > 1.0e-4 ? ax / len : normalize(cross(aN, ref));
    side = normalize(cross(aN, dir));
  }
  float hw = aParam.x;
  float along = uv.x * (len + 2.0 * hw) - hw;
  float across = (uv.y - 0.5) * 2.0 * hw;
  vec3 world = aA + dir * along + side * across + push;
  float boost = aParam.w < 0.5 ? uLedBoost.x : aParam.w < 1.5 ? uLedBoost.y : aParam.w < 2.5 ? uLedBoost.z : uLedBoost.w;
  float power = aParam.y * uLedNight * uDim * min(boost, 1.6);
  if (power < 0.002) world = vec3(0.0, -4000.0, 0.0);
  vLocal = vec3(along, across, len);
  vInfo = vec4(hw, power, aParam.z, 0.0);
  vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,uo=`
uniform vec3 uLedColor;
varying vec3 vLocal;
varying vec4 vInfo;
varying vec3 vTint;
void main() {
  // distância à "espinha" da cápsula, 0 no eixo e 1 na borda
  float dx = vLocal.x - clamp(vLocal.x, 0.0, vLocal.z);
  float d = length(vec2(dx, vLocal.y)) / vInfo.x;
  float k = max(1.0 - d, 0.0);
  float f = vInfo.z < 0.5
    ? k * k * (0.55 + 0.45 * k)                // poça: larga e macia
    : k * k * k * 0.55 + exp(-d * d * 42.0);   // halo: miolo vivo + saia
  float a = f * vInfo.y;
  if (a < 0.0015) discard;
  gl_FragColor = vec4(uLedColor * vTint * a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function vo(m){const{anchors:t,uniforms:v}=m,I=m.tierCfg||{},F=new eo;F.name="glow";const f=m.lot,L=U(t.groundY)?t.groundY:0,C=[0,1,0],p=[0,0,0],J=[1,1,1],h=[1,.86,.66],y=[],l=[],s=(o,e,a,c,d,b,W,n,Y)=>{o.push({a:e,b:a,n:c,halfWidth:d,power:b,kind:W,ledGroup:n,tint:Y||J})},u=o=>[o.x,o.y,o.z],r=o=>o&&o.isVector3,K=Array.isArray(t.gardenSpots)?t.gardenSpots.filter(r):[];for(const o of K){const e=[o.x,L+.004,o.z];s(y,e,e,C,.62,.3,0,3,h);const a=[o.x,o.y+.02,o.z];s(l,a,a,p,.2,.85,1,3)}const Q=Array.isArray(t.stepSlabs)?t.stepSlabs:[],w=new P,x=new P,M=new P,B=new P;if(f&&f.toLocal&&f.toWorld)for(const o of Q){if(!o||!r(o.min)||!r(o.max))continue;f.toLocal(o.min,w),f.toLocal(o.max,x);const e=Math.min(w.x,x.x),a=Math.max(w.x,x.x),c=Math.min(w.z,x.z),d=Math.max(w.z,x.z),b=Math.min(w.y,x.y)-.02,W=[[e,c+.15,e,d,-1,0],[e,d,a,d,0,1],[a,d,a,c+.15,1,0]];for(const n of W)f.toWorld(n[0]+n[4]*.16,L+.004,n[1]+n[5]*.16,M),f.toWorld(n[2]+n[4]*.16,L+.004,n[3]+n[5]*.16,B),s(y,u(M),u(B),C,.6,.2,0,2,h),f.toWorld(n[0],b,n[1],M),f.toWorld(n[2],b,n[3],B),s(l,u(M),u(B),p,.17,.5,1,2)}const N=t.coinPad&&r(t.coinPad.centre)?t.coinPad:r(t.coinTray)?{centre:t.coinTray,radius:.5}:null;if(N){const o=U(N.radius)?N.radius:.5,e=N.centre,a=[e.x,e.y+.006,e.z];s(y,a,a,C,o*1.5,.34,0,3,h);const c=[e.x,L+.125,e.z];s(y,c,c,C,o*2.6,.12,0,3,h);const d=[e.x,e.y+.3,e.z];s(l,d,d,p,o*1.5,.16,1,3,h)}const X=Array.isArray(t.ledLines)?t.ledLines:[];for(const o of X)Array.isArray(o)&&r(o[0])&&r(o[1])&&s(l,u(o[0]),u(o[1]),p,.2,.55,1,1);const D=Array.isArray(t.ledFrame)?t.ledFrame.filter(r):[];for(let o=0;o+1<D.length;o++)s(l,u(D[o]),u(D[o+1]),p,.24,.55,1,0);const Z=Array.isArray(t.carportSpots)?t.carportSpots.filter(r):[];for(const o of Z){const e=[o.x,o.y-.03,o.z];s(l,e,e,p,.2,.7,1,3)}const $=Array.isArray(t.sconces)?t.sconces.filter(r):[];for(const o of $)s(l,u(o),u(o),p,.2,.5,1,3);const oo=Array.isArray(t.windows)?t.windows:[];for(const o of oo){if(!o||!r(o.centre)||!Array.isArray(o.size))continue;const e=r(o.normal)?o.normal:t.frontDir&&r(t.frontDir)?t.frontDir:null;if(!e)continue;const a=Math.max(0,(o.size[1]-o.size[0])/2),c=.12,d=[o.centre.x+e.x*c,o.centre.y-a,o.centre.z+e.z*c],b=[o.centre.x+e.x*c,o.centre.y+a,o.centre.z+e.z*c];s(l,d,b,[e.x,e.y,e.z],o.size[0]*.95,.16,0,3,h)}const k=y.concat(l),g=k.length,G=new Float32Array(Math.max(1,g)*3),R=new Float32Array(Math.max(1,g)*3),V=new Float32Array(Math.max(1,g)*3),_=new Float32Array(Math.max(1,g)*4),E=new Float32Array(Math.max(1,g)*3);for(let o=0;o<g;o++){const e=k[o];G.set(e.a,o*3),R.set(e.b,o*3),V.set(e.n,o*3),_.set([e.halfWidth,e.power,e.kind,e.ledGroup],o*4),E.set(e.tint,o*3)}const i=new to;i.setAttribute("position",new H([0,0,0,1,0,0,1,1,0,0,1,0],3)),i.setAttribute("uv",new H([0,0,1,0,1,1,0,1],2)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aA",new z(G,3)),i.setAttribute("aB",new z(R,3)),i.setAttribute("aN",new z(V,3)),i.setAttribute("aParam",new z(_,4)),i.setAttribute("aTint",new z(E,3));let q=I.bloom!==!1&&I.hdr!==!1&&m.tier!=="low";const O=()=>{i.instanceCount=y.length+(q?0:l.length)};O();const T={uLedNight:v.uLedNight||v.uLights||{value:0},uLedColor:v.uLedColor||{value:new no(S[0],S[1],S[2])},uLedBoost:v.uLedBoost||{value:new ao(1,1,1,1)},uDim:{value:1}},j=new ro({name:"hero-glow",uniforms:T,vertexShader:lo,fragmentShader:uo,transparent:!0,blending:io,depthWrite:!1,side:so,fog:!1}),A=new co(i,j);return A.name="glow-sprites",A.frustumCulled=!1,A.renderOrder=3,A.visible=!1,F.add(A),{object:F,info:{pools:y.length,halos:l.length},update(){const o=T.uLedNight.value,e=v.uHouseClay?v.uHouseClay.value:v.uClay?v.uClay.value:0;T.uDim.value=1-.85*e,A.visible=g>0&&i.instanceCount>0&&o>.004},setBloom(o){q=!!o,O(),m.requestRender&&m.requestRender()},dispose(){i.dispose(),j.dispose()}}}export{vo as buildGlow};
