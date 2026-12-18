import{G as Y,V as x,Q as K,d as L,v as J,s as Z,T as ee,m as te,U as oe,W as ae,c as se}from"./index-DI23UYlO.js";import"./index-J_1QBRPC.js";const F=31,G=.46,f=.03,ne=.05,H=o=>!!o&&o.isVector3===!0;function re(o,v){const m=o.pos,a=o.nor,g=(e,r,y,w)=>{for(let d=0;d<r;d++){const D=e[y*r+d];e[y*r+d]=e[w*r+d],e[w*r+d]=D}};for(let e=v;e+2<o.vertexCount;e+=3){const r=m[e*3],y=m[e*3+1],w=m[e*3+2],d=m[e*3+3]-r,D=m[e*3+4]-y,h=m[e*3+5]-w,i=m[e*3+6]-r,p=m[e*3+7]-y,V=m[e*3+8]-w,C=D*V-h*p,P=h*i-d*V,S=d*p-D*i,A=a[e*3]+a[e*3+3]+a[e*3+6],R=a[e*3+1]+a[e*3+4]+a[e*3+7],k=a[e*3+2]+a[e*3+5]+a[e*3+8];C*A+P*R+S*k>=0||(g(o.pos,3,e+1,e+2),g(o.nor,3,e+1,e+2),g(o.col,3,e+1,e+2),g(o.uv,2,e+1,e+2),g(o.aux,4,e+1,e+2))}}const N=`
attribute vec4 aDay; // altura (m), hoje, futuro, sem dado
varying vec4 vDay;
`,W=`
vDay = aDay;
if (aux.x > 0.5 && aux.x < 1.5) {
  // coluna: geometria de altura 1 a partir do topo do ladrilho
  float h = aDay.x;
  transformed.y = ${f.toFixed(3)} + (transformed.y - ${f.toFixed(3)}) * h;
  transformed *= step(0.004, h);
} else if (aux.x > 1.5) {
  transformed *= step(0.5, aDay.w);
} else {
  transformed.xz *= 1.0 + 0.32 * aDay.y;
  transformed.y *= 1.0 + 0.5 * aDay.y;
}
`;function le(o){const v=new Y;v.name="monthwalk";const a=(o.anchors||{}).sidewalk;if(!a||!H(a.from)||!H(a.to))return{object:v,update(){},setTheme(){},dispose(){}};const g=o.tier==="low",e=new x().subVectors(a.to,a.from),r=e.length();if(r<.5)return{object:v,update(){},setTheme(){},dispose(){}};e.multiplyScalar(1/r);const y=new x(0,1,0),w=new x().crossVectors(e,y).normalize(),d=new K().setFromRotationMatrix(new L().makeBasis(e,y,w)),D=r/F,h=Math.min(.3,D*.84),i=h*.42,p=new J;p.box(0,f/2,0,h,f,h,14276301,{skip:"b"});const C=g?10:16,P=t=>new x(0,t,0);p.tube(P(f),P(f+1),i,i,C,14855749,{smooth:!0,caps:!1,aux:[1,0,0,0]});for(let t=0;t<C;t++){const c=t/C*Math.PI*2,s=(t+1)/C*Math.PI*2;p.tri(P(f+1),new x(Math.cos(s)*i,f+1,Math.sin(s)*i),new x(Math.cos(c)*i,f+1,Math.sin(c)*i),14855749,{aux:[1,1,0,0]})}for(let t=0;t<8;t++){const c=(t+.5)/8*Math.PI*2,s=h*.1;p.box(Math.cos(c)*i,f+.004,Math.sin(c)*i,s,.008,s,5659489,{skip:"b",aux:[2,0,0,0]})}re(p,0);const S=p.build(),A=new Z(new Float32Array(F*4),4);A.setUsage(ee),S.setAttribute("aDay",A);const R=te(o.uniforms,{roughness:.42,metalness:0},{key:"monthwalk",clay:!1,vertexPars:N,vertex:W,fragmentPars:"varying vec4 vDay;",color:`
float mwCol = step(0.5, vAux.x) * step(vAux.x, 1.5);
if (mwCol > 0.5) {
  if (vAux.y > 0.5) {
    // tampa: moeda bimetálica vista de cima
    float rr = length(vHPos.xz) / ${i.toFixed(4)};
    diffuseColor.rgb = mix(vec3(0.74, 0.76, 0.79), diffuseColor.rgb, step(0.6, rr));
    diffuseColor.rgb *= 1.0 - 0.3 * step(0.56, rr) * step(rr, 0.64);
  } else {
    // lateral: uma risca por moeda empilhada
    float hh = (vHPos.y - ${f.toFixed(3)}) * vDay.x / ${ne.toFixed(3)};
    float line = smoothstep(0.0, 0.16, fract(hh)) * (1.0 - smoothstep(0.84, 1.0, fract(hh)));
    diffuseColor.rgb *= 0.62 + 0.38 * line;
  }
  diffuseColor.rgb *= 1.0 + 0.12 * vDay.y;
} else if (vAux.x < 0.5) {
  // ladrilho: futuro mais apagado, hoje dourado
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.7, 0.72, 0.76), vDay.z);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.78, 0.36, 0.05), vDay.y);
}`,rough:"roughnessFactor = mix(0.85, roughnessFactor, mwCol);",normal:"metalnessFactor = mix(0.0, 0.7, mwCol);",emissive:`
if (mwCol > 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.05 * uDay + 0.1 * uLights + vDay.y * (0.1 + 0.45 * uLights));
else if (vAux.x < 0.5) totalEmissiveRadiance += vec3(1.0, 0.62, 0.2) * (vDay.y * (0.12 + 2.9 * uLights)) + diffuseColor.rgb * (0.05 * uLights);`}),k=new oe({depthPacking:ae});k.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aux;
${N}`).replace("#include <begin_vertex>",`#include <begin_vertex>
${W}`)},k.customProgramCacheKey=()=>"hero-monthwalk-depth";const l=new se(S,R,F);l.name="monthwalk-days",l.count=0,l.castShadow=!0,l.receiveShadow=!0,l.customDepthMaterial=k,l.frustumCulled=!1,v.add(l);const B=new L,_=new x,j=new x(1,1,1);let E=NaN,I=-1;function O(t){const c=Math.min(r/t,h/.84),s=(r-c*(t-1))/2;for(let M=0;M<t;M++)_.copy(a.from).addScaledVector(e,s+M*c),_.y+=.004,B.compose(_,d,j),l.setMatrixAt(M,B);l.count=t,l.instanceMatrix.needsUpdate=!0}return{object:v,layout:{tile:h,columnRadius:i,maxHeight:G},update(t){const c=t&&Array.isArray(t.month)?t.month:null,s=c?Math.min(F,c.length):0,M=!t||t.status==="no_data",q=t&&t.reaisTypical>0?t.reaisTypical:0;let U=s*7.13+(M?.5:0)+q*.37,$=0;for(let u=0;u<s;u++){const n=c[u],b=n&&typeof n.reais=="number"&&n.reais>0?n.reais:0;b>$&&($=b),U+=(u+1)*(b*1.618+(n&&n.reais===null?.31:0)+(n&&n.today?.77:0)+(n&&n.future?.19:0))}if(U===E&&s===I)return;E=U,s!==I&&(O(s),I=s),l.visible=s>0;const Q=G/Math.max($,q,1),T=A.array;for(let u=0;u<s;u++){const n=c[u]||{},b=!!n.future,z=!M&&!b&&typeof n.reais=="number",X=!b&&!z;T[u*4]=z?Math.max(n.reais>0?.012:0,n.reais*Q):0,T[u*4+1]=n.today?1:0,T[u*4+2]=b?1:0,T[u*4+3]=X?1:0}A.needsUpdate=!0,o.requestShadowUpdate&&o.requestShadowUpdate(),o.requestRender&&o.requestRender()},setTheme(){},dispose(){S.dispose(),R.dispose(),k.dispose(),l.dispose()}}}export{le as buildMonthWalk};
