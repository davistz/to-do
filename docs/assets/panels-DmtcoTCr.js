import{G as re,C as F,b as $,T as ee,V as b,d as ae,x as ne,c as me,s as fe,a3 as ve,Q as le,B as Pe,F as oe,M as de}from"./index-S9luGPw6.js";import"./index-Boy1qErR.js";function he(l,h,f){const t=l||{},s=Math.max(1,Math.round(t.rows||2)),y=Math.max(1,Math.round(t.cols||3)),x=Array.isArray(t.panel)&&t.panel.length>=2?t.panel:[1.13,2.28],e=typeof t.gap=="number"?t.gap:.025,z=h>0?h:1/0,p=f>0?f:1/0,_=o=>{const i=o?x[0]:x[1],g=o?x[1]:x[0],d=y*i+(y-1)*e,C=s*g+(s-1)*e;return{portrait:o,pw:i,ph:g,scale:Math.min(1,z/d,p/C)}};let r=_(t.portrait!==!1);if(r.scale<.999){const o=_(!r.portrait);o.scale>r.scale+1e-6&&(r=o)}const c=Math.max(.2,r.scale),v=r.pw*c,w=r.ph*c,P=e*c,A=y*v+(y-1)*P,M=s*w+(s-1)*P,G=[];for(let o=0;o<s;o++)for(let i=0;i<y;i++)G.push({u:-A/2+i*(v+P)+v/2,v:-M/2+o*(w+P)+w/2,row:o,col:i});return{rows:s,cols:y,portrait:r.portrait,scale:c,panelW:v,panelH:w,gap:P,width:A,height:M,cells:G}}const te=.04,se=.07,ye=`
uniform vec2 uPanelSize;
uniform vec2 uPanelCells;
uniform float uPanelFrame;
uniform float uPanelShare;
uniform float uPanelActive;
uniform float uPanelSweep;
uniform float uPanelPulse;
uniform float uPanelGrey;
uniform float uPanelClay;
uniform vec3 uPanelCell;
uniform vec3 uPanelLit;
uniform vec3 uPanelFrameCol;
uniform vec3 uPanelEnergy;
uniform vec3 uPanelClayCol;
varying vec4 vPanelCell;
varying vec3 vPanelPos;
varying float vPanelUp;
vec3 hPanelEmis;
float hPanelGloss;
float hPanelHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,we=`
hPanelEmis = vec3(0.0);
hPanelGloss = 0.0;
{
  vec3 pCol = uPanelFrameCol;
  float pFrame = 1.0;
  float outline = 0.0;
  if (vPanelUp > 0.5) {
    vec2 puv = vec2(vPanelPos.x / uPanelSize.x + 0.5, 0.5 - vPanelPos.z / uPanelSize.y);
    vec2 m = vec2(uPanelFrame) / uPanelSize;
    vec2 inner = (puv - m) / (1.0 - 2.0 * m);
    vec2 ifw = fwidth(inner) * 0.75;
    vec2 ib = smoothstep(-ifw, ifw, inner) * smoothstep(-ifw, ifw, 1.0 - inner);
    float inside = ib.x * ib.y;
    pFrame = 1.0 - inside;

    vec2 cq = inner * uPanelCells;
    vec2 cf = fract(cq);
    vec2 cid = floor(cq);
    vec2 cfw = fwidth(cq);
    float gapW = 0.035;
    vec2 ce = smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, cf) * smoothstep(vec2(gapW) - cfw, vec2(gapW) + cfw, 1.0 - cf);
    float fade = 1.0 - smoothstep(0.3, 0.8, max(cfw.x, cfw.y));
    float cellMask = mix(0.93, ce.x * ce.y, fade);
    // barramentos: três fios finos por célula, ao longo do comprimento
    float bb = abs(fract(cf.x * 3.0) - 0.5);
    float bus = (1.0 - smoothstep(0.03, 0.06 + cfw.x * 3.0, bb)) * fade;

    vec2 auv = vPanelCell.xy + puv * vPanelCell.zw; // 0..1 no conjunto inteiro
    float tone = 0.86 + 0.24 * hPanelHash(cid + vPanelCell.xy * 37.0);
    vec3 cell = uPanelCell * tone * mix(0.9, 1.15, puv.y);
    cell += vec3(0.55, 0.62, 0.72) * bus * 0.07;
    vec3 back = vec3(0.62, 0.66, 0.7);
    pCol = mix(back, cell, cellMask);

    // carga: enche de baixo para cima conforme a potência
    float lvl = uPanelShare;
    float fill = (1.0 - smoothstep(lvl - 0.02, lvl + 0.02, auv.y)) * uPanelActive;
    float pulse = 0.88 + 0.12 * sin(uPanelPulse + auv.x * 5.0 - auv.y * 8.0);
    pCol = mix(pCol, mix(pCol, uPanelLit, 0.22), fill * cellMask);
    hPanelEmis += uPanelLit * cellMask * fill * 0.3 * pulse;
    // frente da carga: uma linha clara de energia
    float front = exp(-pow((auv.y - lvl) / 0.022, 2.0)) * uPanelActive * smoothstep(0.0, 0.04, lvl) * (1.0 - smoothstep(0.965, 1.0, lvl));
    hPanelEmis += uPanelEnergy * front * 1.6;
    // brilho que varre o conjunto na diagonal
    float sp = uPanelSweep * 2.6 - 0.8;
    float sweep = exp(-pow((auv.x * 0.72 + auv.y * 0.45 - sp) / 0.08, 2.0));
    hPanelEmis += vec3(0.7, 0.88, 1.0) * sweep * uPanelActive * (0.18 + 0.5 * uPanelShare) * inside;
    hPanelGloss = inside * (0.35 + 0.65 * uPanelActive);
    pCol = mix(pCol, uPanelFrameCol, pFrame);
    // contorno para o modo sem dados
    vec2 ow = fwidth(puv) * 1.5 + m * 0.9;
    vec2 ob = smoothstep(vec2(0.0), ow, puv) * smoothstep(vec2(0.0), ow, 1.0 - puv);
    outline = 1.0 - ob.x * ob.y;
  }
  // collector_down: cinza, um pouco mais claro que o painel vivo
  float lum = dot(pCol, vec3(0.2126, 0.7152, 0.0722));
  vec3 grey = vec3(lum * 0.9 + 0.2);
  pCol = mix(pCol, mix(grey, uPanelFrameCol * 0.8, pFrame * 0.6), uPanelGrey);
  // no_data: argila com o contorno marcado
  vec3 clay = mix(uPanelClayCol, uPanelClayCol * 0.42, outline);
  pCol = mix(pCol, clay, uPanelClay);
  float live = (1.0 - uPanelClay) * (1.0 - uPanelGrey);
  hPanelEmis *= live;
  hPanelGloss *= live;
  diffuseColor.rgb = pCol;
}
`;function ce(){const l=new re;return l.name="panels-noop",{object:l,update(){},setTheme(){},dispose(){}}}function xe(l){const h=l.anchors||{};if(h.panelsBuilt===!0)return ce();const f=h.roofPlane;if(!f||!f.origin)return ce();const t=new re;t.name="panels";const s=f.size||[3.44,4.59],y=Array.isArray(s)?s[0]:s.x,x=Array.isArray(s)?s[1]:s.y,e=h.panelLayout||he(l.house&&l.house.panels,y,x),z=e.cells.length,p=l.palette||{},_=l.uniforms&&l.uniforms.uHouseClayColor?l.uniforms.uHouseClayColor:{value:new F(14471360)},r=.19*e.scale,c={uPanelSize:{value:new $(e.panelW,e.panelH)},uPanelCells:{value:new $(Math.max(2,Math.round(e.panelW/r)),Math.max(2,Math.round(e.panelH/r)))},uPanelFrame:{value:.035*e.scale},uPanelShare:{value:0},uPanelActive:{value:0},uPanelSweep:{value:0},uPanelPulse:{value:0},uPanelGrey:{value:0},uPanelClay:{value:0},uPanelCell:{value:new F(p.panelCell!==void 0?p.panelCell:1254733)},uPanelLit:{value:new F(p.panelCellLit!==void 0?p.panelCellLit:4037631)},uPanelFrameCol:{value:new F(p.panelFrame!==void 0?p.panelFrame:14015457)},uPanelEnergy:{value:new F(p.energyCore!==void 0?p.energyCore:16774345)},uPanelClayCol:_},v=new ee({color:16777215,roughness:.5,metalness:0});v.customProgramCacheKey=()=>"hero-panels-v2",v.onBeforeCompile=a=>{Object.assign(a.uniforms,c),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aCell;
varying vec4 vPanelCell;
varying vec3 vPanelPos;
varying float vPanelUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPanelCell = aCell;
vPanelPos = position;
vPanelUp = normal.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
`+ye).replace("#include <color_fragment>",`#include <color_fragment>
`+we).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.6, 0.14, hPanelGloss);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += hPanelEmis;`)};const w=f.uAxis.clone().normalize(),P=f.normal.clone().normalize(),A=new b().crossVectors(w,P).normalize(),M=new ae().makeBasis(w,P,A),G=A.clone().negate(),o=(a,n,u,m)=>m.copy(f.origin).addScaledVector(w,a).addScaledVector(G,n).addScaledVector(P,u),i=new ne(e.panelW,te*Math.max(.6,e.scale),e.panelH),g=new Float32Array(z*4),d=new me(i,v,z);d.name="panel-modules";const C=new ae,E=new b;e.cells.forEach((a,n)=>{o(a.u,a.v,se,E),C.copy(M).setPosition(E),d.setMatrixAt(n,C),g[n*4]=(a.u-e.panelW/2+e.width/2)/e.width,g[n*4+1]=(a.v-e.panelH/2+e.height/2)/e.height,g[n*4+2]=e.panelW/e.width,g[n*4+3]=e.panelH/e.height}),i.setAttribute("aCell",new fe(g,4)),d.instanceMatrix.needsUpdate=!0,d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,t.add(d);const U=[],j=[],N=new ne(1,1,1).toNonIndexed(),O=new ve,L=new b,H=new b,Q=a=>{O.getNormalMatrix(a);const n=N.attributes.position,u=N.attributes.normal;for(let m=0;m<n.count;m++)L.fromBufferAttribute(n,m).applyMatrix4(a),H.fromBufferAttribute(u,m).applyMatrix3(O).normalize(),U.push(L.x,L.y,L.z),j.push(H.x,H.y,H.z)},ie=new le().setFromRotationMatrix(M),k=new b;for(let a=0;a<e.rows;a++)for(const n of[.22,.78]){const u=-e.height/2+a*(e.panelH+e.gap)+e.panelH*n;o(0,u,se-te/2-.022,E),k.set(e.width+.12,.04,.045),C.compose(E,ie,k),Q(C)}const ue=Array.isArray(h.panelLegs)?h.panelLegs:[],pe=new le,K=new b;for(const a of ue){const n=a.top.y-a.bottom.y;n>.05&&(K.copy(a.top).add(a.bottom).multiplyScalar(.5),k.set(.045,n,.045),C.compose(K,pe,k),Q(C))}N.dispose();const B=new Pe;B.setAttribute("position",new oe(U,3)),B.setAttribute("normal",new oe(j,3));const D=new ee({color:12173510,roughness:.45,metalness:.2}),W=new de(B,D);W.name="panel-rack",W.castShadow=!0,W.receiveShadow=!0,t.add(W);let q=0,I=0,S=-1,T=0,V=0;return{object:t,uniforms:c,update(a,n,u){const m=a?a.status:"idle",J=m==="generating"?1:0,X=m==="collector_down"?1:0,Y=m==="no_data"?1:0;if(S<0||!(u>0)||l.motion!=="full")S=J,T=X,V=Y;else{const R=Math.min(1,u*3.5);S+=(J-S)*R,T+=(X-T)*R,V+=(Y-V)*R}const Z=Math.min(1,Math.max(0,a&&a.share||0));c.uPanelActive.value=S,c.uPanelShare.value=Z,c.uPanelGrey.value=T,c.uPanelClay.value=V,l.motion==="full"&&u>0?(q=(q+u*(.045+.11*Z))%1,I=(I+u*1.7)%(Math.PI*2)):(q=n*.07%1,I=n*1.7%(Math.PI*2)),c.uPanelSweep.value=q,c.uPanelPulse.value=I},setTheme(){},dispose(){i.dispose(),v.dispose(),B.dispose(),D.dispose()}}}export{se as PANEL_LIFT,xe as buildPanels,he as layoutPanels};
