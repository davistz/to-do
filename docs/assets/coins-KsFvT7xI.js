import{G as Se,d as pe,V as G,a as te,C as xe,m as he,c as Le,x as Ae,v as Me,M as ye,B as qe,F as ae,j as _e,D as Ge,q as Re,Q as Be}from"./index-CkkFy85w.js";import"./index-DJCvE7U3.js";const v=.28,g=.095,B=.013,V=.595,F=5,be=16,k=be*F,ge=12*F,se=.05,De=.46,Te=.075,We=.95,we=1.5,Ie=30,ne=14855749,Y=13605430,Ue=13883098,ke=o=>!!o&&o.isVector3===!0;function ze(o,c){const a=o.pos,n=o.nor,u=(e,i,m,w)=>{for(let p=0;p<i;p++){const M=e[m*i+p];e[m*i+p]=e[w*i+p],e[w*i+p]=M}};for(let e=c;e+2<o.vertexCount;e+=3){const i=a[e*3],m=a[e*3+1],w=a[e*3+2],p=a[e*3+3]-i,M=a[e*3+4]-m,b=a[e*3+5]-w,W=a[e*3+6]-i,q=a[e*3+7]-m,L=a[e*3+8]-w,j=M*L-b*q,K=b*W-p*L,H=p*q-M*W,X=n[e*3]+n[e*3+3]+n[e*3+6],P=n[e*3+1]+n[e*3+4]+n[e*3+7],D=n[e*3+2]+n[e*3+5]+n[e*3+8];j*X+K*P+H*D>=0||(u(o.pos,3,e+1,e+2),u(o.nor,3,e+1,e+2),u(o.col,3,e+1,e+2),u(o.uv,2,e+1,e+2),u(o.aux,4,e+1,e+2))}}function Fe(){const o=V/2,c=V*Math.sqrt(3)/6,a=[];for(let u=-5;u<=5;u++)for(let e=-5;e<=5;e++){const i=u*V+e*V*.5-o,m=e*V*Math.sqrt(3)*.5-c;a.push({x:i,z:-m,d:Math.hypot(i,m)})}const n=u=>-u.x*.55+u.z*.83;return a.sort((u,e)=>Math.abs(u.d-e.d)>1e-4?u.d-e.d:n(u)-n(e)),a.slice(0,be)}function Ee(o){const c=new Me,a=(m,w,p)=>new G(Math.cos(p)*m,w,Math.sin(p)*m),n=m=>new G(0,m,0),u=[0,1,0,0],e=[1,0,0,0];c.tube(n(0),n(B),v-B,v,o,Y,{smooth:!0,caps:!1,aux:u}),c.tube(n(B),n(g-B),v,v,o,Y,{smooth:!0,caps:!1,aux:u}),c.tube(n(g-B),n(g),v,v-B,o,ne,{smooth:!0,caps:!1,aux:[0,0,0,0]});const i=[[v-B,g,v*.9,g,ne],[v*.9,g,v*.875,g-.007,Y],[v*.875,g-.007,v*.63,g-.007,ne],[v*.63,g-.007,v*.6,g-.002,11449016],[v*.6,g-.002,0,g-.002,Ue]];for(let m=0;m<o;m++){const w=m/o*Math.PI*2,p=(m+1)/o*Math.PI*2;for(const[M,b,W,q,L]of i)W>1e-5?c.quad(a(W,q,w),a(W,q,p),a(M,b,p),a(M,b,w),L,{aux:e}):c.tri(n(q),a(M,b,p),a(M,b,w),L,{aux:e});c.tri(n(0),a(v-B,0,w),a(v-B,0,p),Y)}return ze(c,0),c.build()}const Ne=`
uniform vec4 uBurst; // idade da faísca (s; < 0 = inativa), duração, luzes da casa, altura do canvas (px CSS)
attribute vec4 aSeed; // direção xyz (lote) e atraso
attribute vec3 aCorner; // canto do quad (x, y) e tipo (0 = faísca, 1 = poça de luz)
varying vec2 vUv;
varying vec2 vKind; // tipo, intensidade
void main() {
  vUv = aCorner.xy;
  if (aCorner.z > 0.5) {
    // poça de luz no chão em volta do balizador
    vKind = vec2(1.0, uBurst.z);
    vec3 p = position + vec3(aCorner.x, 0.0, aCorner.y) * aSeed.w;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    if (uBurst.z < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float age = uBurst.x - aSeed.w;
  float k = clamp(age / uBurst.y, 0.0, 1.0);
  float alive = step(0.0, age) * step(age, uBurst.y) * step(0.0, uBurst.x);
  vec3 p = position + aSeed.xyz * (1.9 * age) * (1.0 - 0.35 * k);
  p.y -= 1.9 * age * age;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float pxWorld = 2.0 * max(0.1, -mv.z) / (projectionMatrix[1][1] * max(uBurst.w, 1.0));
  float size = max(0.17, pxWorld * 5.0) * (1.0 - k * k) * (0.6 + 0.4 * sin(age * 21.0 + aSeed.w * 40.0));
  mv.xy += aCorner.xy * size;
  gl_Position = projectionMatrix * mv;
  if (alive < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vKind = vec2(0.0, (1.0 - k) * alive);
}
`,Oe=`
uniform vec3 uWarm;
varying vec2 vUv;
varying vec2 vKind;
void main() {
  float r2 = dot(vUv, vUv);
  vec3 col;
  if (vKind.x > 0.5) {
    float f = max(0.0, 1.0 - r2);
    col = uWarm * (f * f * 0.42 * vKind.y);
  } else {
    float core = exp(-r2 * 14.0);
    float star = exp(-abs(vUv.x) * 16.0) * exp(-abs(vUv.y) * 2.6) + exp(-abs(vUv.y) * 16.0) * exp(-abs(vUv.x) * 2.6);
    col = (vec3(1.0, 0.8, 0.36) * (core * 5.0 + star * 3.2) + vec3(1.0) * core * 2.0) * vKind.y * max(0.0, 1.0 - r2);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function Ke(o){const c=new Se;c.name="coins";const a=o.anchors||{},n=o.lot;if(!ke(a.coinTray)||!n)return{object:c,update(){},setTheme(){},dispose(){}};const u=o.tier==="low",e=o.uniforms,i=typeof o.makeRng=="function"?o.makeRng("coins"):o.rng||(()=>.5),m=new pe().makeBasis(n.rightDir,new G(0,1,0),n.frontDir);c.position.copy(a.coinTray),c.quaternion.setFromRotationMatrix(m),c.updateMatrixWorld(!0);const w=Fe(),p=a.coinPad&&typeof a.coinPad.radius=="number"?a.coinPad.radius:.5,M=new G(-(p+.3)*.82,0,-(p+.3)*.58),b=.74,q=new G(M.x,b-.06,M.z).clone().applyMatrix4(c.matrixWorld),L={uLamp:{value:new te(q.x,q.y,q.z,1)},uLampColor:{value:new xe(1,.66,.34)},uGhost:{value:new te(0,0,0,0)}},j=`
uniform vec4 uLamp;
uniform vec3 uLampColor;
varying vec3 vWPos;
varying vec3 vWNor;
vec3 heroLamp(vec3 albedo, float base) {
  vec3 ld = uLamp.xyz - vWPos;
  float d2 = dot(ld, ld);
  float lam = max(dot(normalize(vWNor), ld * inversesqrt(max(d2, 1e-4))), 0.0);
  return albedo * uLampColor * (uLights * uLamp.w * (base + (1.0 - base) * lam) / (1.0 + d2 * 0.9));
}`,K=`
{
  vec4 hw = vec4(transformed, 1.0);
  vec3 hn = objectNormal;
  #ifdef USE_INSTANCING
  hw = instanceMatrix * hw;
  hn = mat3(instanceMatrix) * hn;
  #endif
  vWPos = (modelMatrix * hw).xyz;
  vWNor = normalize(mat3(modelMatrix) * hn);
}`,H=he(e,{roughness:.3,metalness:.82,envMapIntensity:1.25},{key:"coins",clay:!1,uniforms:{uLamp:L.uLamp,uLampColor:L.uLampColor},vertexPars:`varying vec3 vWPos;
varying vec3 vWNor;`,vertex:K,fragmentPars:j,color:`
{
  vec2 q = vHPos.xz / ${v.toFixed(3)};
  float rr = length(q);
  if (vAux.x > 0.5) {
    // "1" cunhado no miolo (o topo do numeral aponta para o fundo do lote) e estrias no anel
    vec2 g = vec2(q.x, -q.y);
    float bar = step(abs(g.x - 0.02), 0.075) * step(abs(g.y), 0.33);
    float foot = step(abs(g.x - 0.02), 0.2) * step(abs(g.y + 0.3), 0.045);
    vec2 fa = g - vec2(-0.17, 0.14);
    vec2 fd = normalize(vec2(0.19, 0.19));
    float ft = clamp(dot(fa, fd), 0.0, 0.27);
    float flag = step(length(fa - fd * ft), 0.055);
    float one = max(max(bar, foot), flag) * step(rr, 0.58);
    diffuseColor.rgb *= 1.0 - 0.5 * one;
    float ang = atan(q.y, q.x);
    float rays = smoothstep(0.55, 0.95, abs(sin(ang * 12.0))) * step(0.66, rr) * step(rr, 0.86);
    diffuseColor.rgb *= 1.0 - 0.16 * rays;
  }
  if (vAux.y > 0.5) {
    // serrilha da borda
    float ang = atan(q.y, q.x);
    diffuseColor.rgb *= 0.86 + 0.14 * step(0.0, sin(ang * 46.0));
  }
}`,rough:"roughnessFactor += vAux.y * 0.12;",emissive:"totalEmissiveRadiance += diffuseColor.rgb * (0.1 * uDay) + heroLamp(diffuseColor.rgb, 0.3) * 2.6;"}),X=Ee(u?20:32),P=new Le(X,H,k);P.name="coins-solid",P.count=0,P.castShadow=!0,P.receiveShadow=!0,P.frustumCulled=!1,P.instanceMatrix.setUsage(Ae),c.add(P);const D=new Float32Array(k*3);for(let s=0;s<k;s++)D[s*3]=(i()-.5)*.02,D[s*3+1]=(i()-.5)*.02,D[s*3+2]=(i()-.5)*.9;const Z=new Float32Array(k).fill(-1e9),R=new Me;{const s=u?16:28,h=v*.98,A=v*.9,x=.0045,r=(f,t,y,U,_)=>new G(f+Math.cos(_)*y,U,t+Math.sin(_)*y);for(let f=0;f<ge;f++){const t=w[Math.floor(f/F)],y=f%F*g+g*.5,U=[f+1,0,0,0];for(let _=0;_<s;_++){const T=_/s*Math.PI*2,S=(_+1)/s*Math.PI*2;R.quad(r(t.x,t.z,A,y+x,T),r(t.x,t.z,A,y+x,S),r(t.x,t.z,h,y+x,S),r(t.x,t.z,h,y+x,T),16777215,{aux:U}),R.quad(r(t.x,t.z,h,y-x,T),r(t.x,t.z,h,y+x,T),r(t.x,t.z,h,y+x,S),r(t.x,t.z,h,y-x,S),16777215,{aux:U})}}const z=M.x,C=M.z,d=f=>new G(z,f,C),l=2829875;R.tube(d(-.05),d(.03),.06,.05,10,l,{smooth:!0}),R.tube(d(.03),d(b-.12),.022,.022,8,l,{smooth:!0,caps:!1}),R.tube(d(b-.12),d(b-.02),.05,.05,12,16773590,{smooth:!0,caps:!1,aux:[0,1,0,0]}),R.tube(d(b-.02),d(b+.012),.085,.07,12,l,{smooth:!0}),R.tube(d(b-.135),d(b-.12),.055,.055,12,l,{smooth:!0})}const re=he(e,{roughness:.7,metalness:0},{key:"coins-ghost",clay:!1,uniforms:{uGhost:L.uGhost,uLamp:L.uLamp,uLampColor:L.uLampColor},vertexPars:`uniform vec4 uGhost;
varying vec3 vWPos;
varying vec3 vWNor;`,vertex:`
if (aux.x > 0.5) {
  float gi = aux.x - 1.0;
  // some quando a vaga já tem moeda cheia ou está além do dia normal
  float show = step(uGhost.x - 0.5, gi) * step(gi, uGhost.y - 0.5);
  transformed *= show;
}
${K}`,fragmentPars:`uniform vec4 uGhost;
`+j,color:`
float ghostDue = 0.0;
if (vAux.x > 0.5) {
  ghostDue = step(vAux.x - 0.5, uGhost.z);
  diffuseColor.rgb = mix(vec3(0.6, 0.58, 0.52), vec3(1.0, 0.8, 0.42), ghostDue);
}`,emissive:`
if (vAux.x > 0.5) {
  totalEmissiveRadiance += diffuseColor.rgb * (mix(0.02, 0.22, ghostDue) * (0.35 + 0.65 * uDay)) + heroLamp(diffuseColor.rgb, 0.45) * mix(0.9, 2.2, ghostDue);
} else if (vAux.y > 0.5) {
  totalEmissiveRadiance += vec3(1.0, 0.7, 0.4) * (7.0 * uLights);
}`});ze(R,0);const E=new ye(R.build(),re);E.name="coins-ghost",E.castShadow=!1,E.receiveShadow=!0,E.frustumCulled=!1,c.add(E);const N=new qe;{const s=[],h=[],A=[],x=[],r=(z,C,d)=>{const l=s.length/3;for(const[f,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(z[0],z[1],z[2]),h.push(C[0],C[1],C[2],C[3]),A.push(f,t,d);x.push(l,l+1,l+2,l,l+2,l+3)};r([M.x*.45,.02,M.z*.45],[0,0,0,1.9],1);for(let z=0;z<Ie;z++){const C=i()*Math.PI*2,d=.9+i()*1.1,l=.35+i()*.75;r([(i()-.5)*.5,.3+i()*.2,(i()-.5)*.5],[Math.cos(C)*l,d,Math.sin(C)*l,i()*.35],0)}N.setAttribute("position",new ae(s,3)),N.setAttribute("aSeed",new ae(h,4)),N.setAttribute("aCorner",new ae(A,3)),N.setIndex(x)}const Q={uBurst:{value:new te(-1,we,0,600)},uWarm:{value:new xe(1,.62,.3)}},ie=new _e({name:"hero-coins-fx",uniforms:Q,vertexShader:Ne,fragmentShader:Oe,transparent:!0,blending:Re,depthWrite:!1,depthTest:!0,side:Ge,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),O=new ye(N,ie);O.name="coins-fx",O.frustumCulled=!1,O.renderOrder=5,O.visible=!1,c.add(O);const ce=new pe,le=new Be,ue=new G,fe=new G,Pe=new G(0,1,0);let ee=0,de=!0,ve=-1,$=0,J=!1,I=-1,me=0,oe=0;function Ce(s){const h=Math.floor(s+1e-4),A=s-h,x=Math.min(k,h+(A>se?1:0));J=!1;for(let r=0;r<x;r++){const z=w[Math.floor(r/F)];let d=r%F*g,l=r===h?Math.max(A,se):1,f=1;const t=(ee-Z[r])/De;if(t<1)if(J=!0,t<=0)f=0;else{const y=t<.72?1-t/.72*(t/.72):.07*Math.sin((t-.72)/.28*Math.PI);d+=y*We}ue.set(z.x+D[r*3],d,z.z+D[r*3+1]),le.setFromAxisAngle(Pe,D[r*3+2]),fe.set(f,f*l,f),ce.compose(ue,le,fe),P.setMatrixAt(r,ce)}return P.count=x,P.visible=x>0,P.instanceMatrix.needsUpdate=!0,x}return{object:c,layout:{piles:w,coinRadius:v,coinThickness:g,perPile:F},update(s,h,A){const x=o.env,r=o.motion||"full",z=A>0?A:0;ee+=z;const C=!s||s.status==="no_data",d=C||!(s.reaisToday>0)?0:s.reaisToday,l=Math.min(k,d),f=C||!(s.reaisTypical>0)?0:s.reaisTypical,t=C||!(s.reaisPace>0)?0:Math.min(s.reaisPace,f),y=!de&&r==="full"&&z>0&&s.live!==!1;if(L.uGhost.value.set(Math.floor(l+1e-4),Math.min(ge,Math.ceil(f-.02)),t,0),l!==ve||J){const _=Math.floor(l+1e-4),T=Math.min(k,_+(l-_>se?1:0));if(T>$)for(let S=$;S<T;S++)Z[S]=y?ee+(S-$)*Te:-1e9;else if(!y)for(let S=0;S<T;S++)Z[S]=-1e9;$=Ce(l),ve=l,o.requestShadowUpdate&&o.requestShadowUpdate(),J&&o.requestRender&&o.requestRender()}y&&f>0&&oe>0&&me<oe&&d>=f&&(I=0),me=d,oe=f,I>=0&&(I+=z,I>we+.4||r!=="full"?I=-1:o.requestRender&&o.requestRender());const U=x?x.lights:0;Q.uBurst.value.x=I,Q.uBurst.value.z=U,O.visible=I>=0||U>.003,de=!1},setTheme(){},resize(s,h){h>0&&(Q.uBurst.value.w=h)},dispose(){X.dispose(),H.dispose(),E.geometry.dispose(),re.dispose(),N.dispose(),ie.dispose(),P.dispose()}}}export{Ke as buildCoins};
