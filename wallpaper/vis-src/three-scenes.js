// The 3D visualisers. blackhole, nebula and warp grew out of Sidereal by xDi8blox (MIT, github.com/xDi8blox/sidereal)
import * as THREE from 'three';
export const C = { a: '#2f6bff', b: '#ff2e6a', c: '#00f0ff' };
export const uniforms = () => ({ uTime: { value: 0 }, uBass: { value: 0 }, uMid: { value: 0 }, uTreble: { value: 0 }, uBeat: { value: 0 }, uDrop: { value: 0 }, uFlow: { value: 0 }, uSwell: { value: 0 }, uAspect: { value: 1.78 }, uPR: { value: 1 },
  uC1: { value: new THREE.Color(C.a) }, uC2: { value: new THREE.Color(C.b) }, uC3: { value: new THREE.Color(C.c) }, uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() }, uSpec: { value: null }, uHist: { value: null }, uWave: { value: null }, uArt: { value: null }, uWas: { value: null }, uTurn: { value: 1 }, uSpin: { value: 0 }, uK1: { value: new THREE.Color(1, 1, 1) }, uK2: { value: new THREE.Color(1, 1, 1) }, uRow: { value: 0 } });
const HEAD = 'uniform float uTime,uBass,uMid,uTreble,uBeat,uDrop,uFlow,uSwell,uAspect,uRow,uPR,uTurn,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uWave,uArt,uWas;\n';
export const NOISE = `
float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm3(vec3 p){ return noise(p)*.55+noise(p*2.03+vec3(1.7,9.2,3.1))*.3+noise(p*4.1+vec3(7.7,2.2,5.1))*.15; }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
vec3 stars(vec3 d){ vec3 c=vec3(0); for(int i=0;i<2;i++){ vec3 q=d*(180.0+float(i)*220.0); vec3 id=floor(q); float h=hash(id);
  if(h>0.985){ vec3 f=fract(q)-.5; c+=vec3(.8,.85,1.)*smoothstep(.12,.0,length(f))*(h-.985)*60.0; } } return c; }
`;
// the playing album's cover: art(where, how blurred), and tint(angle) = its colour over there, the cover's own two strongest colours (uK1, uK2: keys() in index.js) where it is grey or black
export const ART = `vec3 lin(vec3 c){ return c*c*(.3+.7*c); } vec3 art(vec2 u,float b){ return lin(texture2D(uArt,clamp(u,.002,.998),b).rgb); }
  vec3 vivid(vec3 k,float t){ float m=max(k.r,max(k.g,k.b)), n=min(k.r,min(k.g,k.b)); return mix(mix(uK1,uK2,.5+.5*sin(t)),k/max(m,.02),smoothstep(.01,.07,m)*smoothstep(.15,.45,1.-n/max(m,.001))); } vec3 tint(float t){ return vivid(art(.5+.32*vec2(sin(t),cos(t)),5.),t); }\n`;
export const ARTV = ART.replace('texture2D(uArt,clamp(u,.002,.998),b)', 'textureLod(uArt,u,b)');   // the same for a vertex shader
// for a scene with `swap`: uWas is the last song's cover, uTurn runs 0 to 1 while the new one takes over. artNow and tintNow are on their way from one to the other
const swap = s => s + s.match(/vec3 art\(.*?\}/)[0].replace('art(', 'artWas(').replace('uArt', 'uWas') + ` vec3 artNow(vec2 u,float b){ return mix(artWas(u,b),art(u,b),smoothstep(0.,1.,uTurn)); }
  vec3 tintNow(float t){ return mix(vivid(artWas(.5+.32*vec2(sin(t),cos(t)),5.),t),tint(t),smoothstep(0.,1.,uTurn)); }
  // bright covers: dim(colour, from, top) = how much to turn it down so its brightness levels off under top; anything darker than from is left alone. avg: a cover's average colour, from 9 spots of a small copy (the smallest copy leaves out the edges)
  float dim(vec3 k,float a,float b){ float l=dot(k,vec3(.2126,.7152,.0722)); return l<=a?1.:(a+(b-a)*(1.-exp((a-l)/(b-a))))/l; } vec3 avg(sampler2D m){ vec3 c=vec3(0.); for(int i=0;i<9;i++) c+=textureLod(m,(vec2(i%3,i/3)*2.+1.)/6.,7.).rgb/9.; return c; } vec3 mean(sampler2D m){ return lin(avg(m)); }
  // how much light a cover gives off: a black one with some colour in it little, one with no dark in it all of it
  // the light round the cover at v (from its middle, in its plane)
  vec3 haloAt(vec2 v){ vec2 e=clamp(v,-2.7,2.7); float d=length(v-e); vec3 k=artNow(.5+e/5.4*.7,6.); k=mix(k,vivid(k,atan(v.x,v.y))*.5,.45); k*=dim(k,.22,.32); return k*(exp(-d*2.6)*1.15+exp(-d*.85)*.42)*smoothstep(4.6,2.6,d); }
  // how much of the cover's light reaches w: the record (radius 3.5, at -2.6) is solid, so under it is its shadow, with a soft edge that widens with depth
  float lit(vec3 w){ float d=-2.6-w.y, r=length(w.xz); return d<0.?1.:1.-mix(smoothstep(0.,1.8,d),1.,smoothstep(3.6,2.8,r))*smoothstep(6.+5.*d,3.2+.8*d,r); }
  // the glow is a flat sheet: seen from its edge it would be a hard line, so it fades as it turns away. v: towards the camera, n: the way the sheet faces
  float facing(vec3 v, vec3 n){ return smoothstep(.03,.5,abs(dot(normalize(v),n))); }
  float glows(sampler2D m){ vec3 c=avg(m); return mix(.22,1.,smoothstep(.08,.75,max(c.r,max(c.g,c.b)))); } float power(){ return mix(glows(uWas),glows(uArt),smoothstep(0.,1.,uTurn)); }\n`;
const SWAP = swap(ART), SWAPV = swap(ARTV);
const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
const shader = (U, vertexShader, fragmentShader, more) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: HEAD + vertexShader, fragmentShader: HEAD + fragmentShader, ...add, ...more });
const DOT = 'varying vec3 vCol; varying float vA; void main(){ vec2 c=gl_PointCoord-.5; float a=smoothstep(.5,.0,length(c)); gl_FragColor=vec4(vCol*a*a*vA,1.); }';
const geo = (attrs) => { const g = new THREE.BufferGeometry(); for (const [k, a, n] of attrs) g.setAttribute(k, new THREE.BufferAttribute(a, n)); return g; };
const loose = o => { o.frustumCulled = false; return o; };
function rayQuad(U, frag) {
  const m = shader(U, 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', `uniform mat4 uInvProj,uCamWorld; varying vec2 vUv; ${NOISE}
    vec3 viewRay(){ vec4 v=uInvProj*vec4(vUv*2.-1.,1.,1.); return normalize((uCamWorld*vec4(v.xyz/v.w,0.)).xyz); } ${frag}`, { depthTest: false });
  return loose(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m));
}
export const flatQuad = (U, frag) => loose(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shader(U, 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }', 'varying vec2 vUv; ' + frag, { depthTest: false })));
// scale: drawn at this part of the size and enlarged, for scenes that are heavy on the graphics card (measured: at full size these took 19 ms a picture)
// swap: seconds a new song's cover takes to replace the old one (none: at once)
// disc: [height, radius] of a record you can grab
// edges: samples a pixel, for scenes with solid edges
// most: how far out the scroll wheel goes, times the distance (2.2)
// each: { group, orbit: [distance, height, speed] = the camera circles it and you can drag it round, update(dt, A, U, camera) }
export const SCENES = {
  // the cover, cut into tiles that the music pushes out from the middle, with its own colours as dust and rings of bars around it
  relief(U) {
    const n = 26, at = new Float32Array(n * n * 2); for (let i = 0; i < n * n; i++) at.set([i % n, Math.floor(i / n)], i * 2);
    const box = new THREE.BoxGeometry(1, 1, 1); box.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 2));
    const tiles = loose(new THREE.InstancedMesh(box, shader(U, `attribute vec2 aAt; varying vec2 vU; varying vec3 vN; varying float vOut,vNew; void main(){ vec2 g=(aAt+.5)/${n}.; float r=length(g-.5)*1.4, v=texture2D(uHist,vec2(.04+r*.55,fract(uRow-r*.3))).r; vOut=v*v*(1.1-r*.35)+uBeat*.12*(1.-r); vU=g+position.xy/${n}.; vN=normal;
      float p=smoothstep(0.,1.,clamp(uTurn*1.9-r*.9,0.,1.)), up=sin(p*3.14159), w=3.14159*(p<.5?p:p-1.); vNew=smoothstep(.35,.65,p);   // a new song: each tile lifts and flips, the middle first. It changes picture while it is edge-on. The tiles overlap by a hair (1.003): through a gap the glow behind them would show as a bright line
      vec3 q=vec3(position.xy*5.4/${n}.*1.003,(position.z*.5+vOut*1.1*step(0.,position.z)-.1)*(1.-.8*up)); q.xz=vec2(q.x*cos(w)+q.z*sin(w),q.z*cos(w)-q.x*sin(w)); q.z+=up*.7;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3((g-.5)*5.4,0.)+q,1.); }`, `varying vec2 vU; varying vec3 vN; varying float vOut,vNew; ${SWAP} void main(){ vec3 c=mix(artWas(vU,0.)*dim(mean(uWas),.35,.7),art(vU,0.)*dim(mean(uArt),.35,.7),vNew); c*=vN.z>.5?.74+vOut*.16:vN.z<-.5?.8:.3+vOut*.5; gl_FragColor=vec4(c,1.); }`, { transparent: false, depthWrite: true, blending: THREE.NormalBlending }), n * n));
    const m = 10400, pos = new Float32Array(m * 3), k = new Float32Array(m); for (let i = 0; i < m; i++) { const a = Math.random() * 6.2832; pos.set([a, 4.3 + Math.random() ** 1.6 * 6, (Math.random() - .5) * 2], i * 3); k[i] = Math.random(); }
    const dust = loose(new THREE.Points(geo([['position', pos, 3], ['aK', k, 1]]), shader(U, `attribute float aK; varying vec3 vCol; varying float vA; ${SWAPV} void main(){ float a=position.x+uFlow*.5/sqrt(position.y), lv=texture2D(uSpec,vec2(fract(aK*7.)*.9+.03,.5)).r, r=position.y+lv*.5; vec4 mv=modelViewMatrix*vec4(cos(a)*r,position.z*(.18+uSwell*.5)*(.4+r*.12),sin(a)*r,1.); gl_Position=projectionMatrix*mv;
      gl_PointSize=uPR*(28.+lv*46.)/-mv.z*(.6+aK*.9); vCol=tintNow(aK*6.28); float far=(r-4.)*.42; vA=(.3+lv*1.5)*(.05+1.35/(1.+far*far*far))*power(); }`, DOT)));
    const q = 160, bars = new Float32Array(q * 6), e = new Float32Array(q * 2); for (let i = 0; i < q; i++) { const a = i / q * 6.2832; for (let j = 0; j < 2; j++) { bars.set([Math.cos(a), i / q, Math.sin(a)], (i * 2 + j) * 3); e[i * 2 + j] = j; } }
    const ring = loose(new THREE.LineSegments(geo([['position', bars, 3], ['aE', e, 1]]), shader(U, `attribute float aE; varying vec3 vCol; ${SWAPV} void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*4.25; p.y+=aE*(.05+lv*1.3)-.02; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=tintNow(position.y*6.28)*(.35+lv*1.4)*(1.-aE*.5)*power(); }`, 'varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }')));
    // the glow: light in the colours of the cover's edge, on a sheet behind the tiles, so it never lands on the picture
    const halo = loose(new THREE.Mesh(new THREE.PlaneGeometry(15, 15), shader(U, 'varying vec2 vP; varying vec3 vW,vN; void main(){ vP=position.xy; vN=mat3(modelMatrix)*vec3(0.,0.,1.); vW=(modelMatrix*vec4(position.xy,-.45,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,-.45,1.); }', `varying vec2 vP; varying vec3 vW,vN; ${SWAPV} void main(){ float up=abs(vW.y+2.6), over=mix(smoothstep(0.,1.1,up),1.,smoothstep(3.3,4.4,length(vW.xz)));   // it fades out just above the record, which has its own light from here on: where the two cut each other there is no line
      gl_FragColor=vec4(haloAt(vP)*over*lit(vW)*facing(cameraPosition-vW,normalize(vN))*(.62+uSwell*.55+uBeat*.3)*power(),1.); }`, { side: THREE.DoubleSide }))); tiles.add(halo);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 5.2), new THREE.MeshBasicMaterial({ color: 0 })); dark.position.z = -.37; tiles.add(dark);   // while the tiles flip there are gaps: behind them it's dark, not the glow or the record
    // the space around it is a void: black, but for thin haze that catches the cover's light near it and loses it with distance. It belongs to the scene, not the screen, so it passes by as you turn
    const back = rayQuad(U, `${SWAPV} void main(){ vec3 rd=viewRay(), p=cameraPosition-rd*dot(cameraPosition,rd)-vec3(0.,.35,0.); float d=length(p-clamp(p,vec3(-2.7,-2.7,-.3),vec3(2.7,2.7,.3))), haze=fbm3(p*.42+vec3(uTime*.03,-uTime*.02,uTime*.025)); vec3 c=artNow(.5+clamp(p.xy/5.4,-.5,.5)*.7,6.);
      gl_FragColor=vec4(c*dim(c,.22,.32)*power()*lit(p+vec3(0.,.35,0.))*exp(-d*.62)*(.25+1.1*smoothstep(.25,.75,haze))*(.2+uSwell*.22),1.); }`); back.renderOrder = -1; back.material.transparent = false;   // drawn before the cover: as a see-through layer it would come after it and add its light on top
    // the record it stands over: the cover is its label, and the cover's light runs along the grooves and mirrors in them. uSpin: index.js, it slows down when the music stops
    const vinyl = loose(new THREE.Mesh(new THREE.CircleGeometry(1, 128), shader(U, 'varying vec3 vP; void main(){ vP=vec3(position.x*3.5,-2.6,-position.y*3.5); gl_Position=projectionMatrix*modelViewMatrix*vec4(vP,1.); }', `varying vec3 vP; ${SWAPV} void main(){ vec2 p=vP.xz/3.5; float r=length(p), s=sin(uSpin), o=cos(uSpin), a=atan(p.x,p.y); vec2 q=vec2(o*p.x+s*p.y,o*p.y-s*p.x);
      vec3 V=normalize(cameraPosition-vP), H=normalize(normalize(vec3(0.,.35,0.)-vP)+V), T=vec3(-p.y,0.,p.x)/max(r,.001); vec3 avgC=artNow(.5+vec2(p.x,-.3)*.6,6.); avgC*=dim(avgC,.22,.32);
      float x=r*330., line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), track=smoothstep(.004,.009,abs(fract(r*7.3)-.5)/7.3), groove=smoothstep(.39,.42,r)*smoothstep(.985,.97,r)*track, v=texture2D(uHist,vec2(.04+r*.5,fract(uRow-r*.3))).r, th=dot(T,H);
      vec3 c=vec3(.006)+(avgC*(.05+pow(max(0.,1.-th*th),14.)*.34)*(.6+.4*line)+tintNow(a)*v*v*.16*line)*groove*power()+avgC*smoothstep(.02,.0,abs(r-.985))*.35*power();
      float w=sin(uTime*.23)*.42, cw=cos(w), sw=sin(w); vec3 R=-V; R.y=-R.y; float tz=vP.z+2.95*sin(sin(uTime*.17)*.06); vec2 P2=vec2(cw*vP.x-sw*tz,sw*vP.x+cw*tz), R2=vec2(cw*R.x-sw*R.z,sw*R.x+cw*R.z); float t=-P2.y/R2.y; vec2 h=vec2(P2.x+R2.x*t,vP.y-.35+R.y*t)/5.4; vec2 e=smoothstep(1.05,0.,abs(h));   // a blurred mirror image that fades out: a hard end would look like a shadow
      vec3 m=artNow(.5+clamp(h,-.45,.45),5.); c+=m*dim(m,.35,.7)*e.x*e.y*.2*smoothstep(0.,.6,t)*(.5+.5*groove);
      // the glow behind the cover lands on the record: brightest under the sheet, then scattered over the grooves to both sides, softer and wider the further it gets
      float z=P2.y+.45, near=sqrt(z*z+.16)-.4, fall=1./(1.+near*.55+near*near*.4); vec3 g=vec3(0.); for(int i=-5;i<=5;i++) g+=haloAt(vec2(P2.x+float(i)*(.09+near*.3),vP.y-.35))*(6.-abs(float(i)))/36.;
      g*=(.62+uSwell*.55+uBeat*.3)*power()*fall; c+=g*mix(1.,.62+.38*line,smoothstep(0.,.6,near))*smoothstep(1.,.96,r);
      vec3 l=artNow(.5+vec2(q.x,-q.y)/.72,1.); l=l*dim(l,.35,.7)*(.6+uSwell*.12)+g*.6; c=mix(c,l,smoothstep(.362,.356,r)); c*=smoothstep(.016,.021,r); if(cameraPosition.y<vP.y) c=vec3(.006);   // its underside: the light is all on the other side
      gl_FragColor=vec4(c,1.); }`, { transparent: false, depthWrite: true, blending: THREE.NormalBlending, side: THREE.DoubleSide })));
    tiles.position.y = .35; ring.position.y = -2.6; ring.scale.set(.92, 1, .92); dust.rotation.z = .1;
    const group = new THREE.Group(); group.add(back, tiles, vinyl, dust, ring); return { orbit: [10, 1.3, 0], swap: 2.4, disc: [-2.6, 3.5], edges: 4, bloom: .06, dust, group, update: (dt, A) => { const t = U.uTime.value; tiles.rotation.set(Math.sin(t * .17) * .06, Math.sin(t * .23) * .42, 0); ring.rotation.y += dt * (.1 + A.bass * .3); } };
  },
  // light is bent the way a real one bends it. The bass runs outward through the disk; shooting stars pass behind and are bent too
  blackhole(U) {
    const N = 5, from = Array.from({ length: N }, () => new THREE.Vector4(0, 0, 1, -99)), way = Array.from({ length: N }, () => new THREE.Vector4(1, 0, 0, 1)), u = { ...U, uFrom: { value: from }, uWay: { value: way } }; let slot = 0, last = -9, wait = 1;
    const v = new THREE.Vector3(), right = new THREE.Vector3(), up = new THREE.Vector3();
    return { orbit: [13.6, 2.1, .03], scale: .6, bloom: .3, group: rayQuad(u, `uniform vec4 uFrom[${N}],uWay[${N}];
    vec3 heat(float k){ return k<.5?mix(vec3(.5,.03,.16),vec3(1.,.27,.2),k*2.):mix(vec3(1.,.27,.2),vec3(1.,.86,.72),k*2.-1.); }
    vec3 disk(vec3 p, vec3 rd, out float a){ float r=length(p.xz), ang=atan(p.z,p.x), k=clamp((r-2.6)/7.4,0.,1.), n=0.;
      for(int i=0;i<2;i++){ float ph=fract(uFlow*.045+float(i)*.5), t=ang-(ph-.5)*34./pow(r,1.5); vec2 e=vec2(cos(t),sin(t)); n+=(1.-abs(ph*2.-1.))*(fbm(vec3(e*(2.2+r*.5),r*2.6+float(i)*7.))*.75+noise(vec3(e*3.,r*9.))*.25); }
      float wave=texture2D(uHist,vec2(.05,fract(uRow-k*.5))).r, tone=texture2D(uSpec,vec2(.12+k*.7,.5)).r, edge=smoothstep(2.55,3.05,r)*smoothstep(10.,4.6,r);
      float b=edge*(pow(n,2.4)*2.3+.02)*(.34+wave*wave*1.5+tone*.25)*pow(3./r,1.1); vec3 vel=normalize(vec3(-p.z,0.,p.x))*(.62/sqrt(r/3.)); float dop=pow(1./(1.+dot(vel,rd)*.8),2.1);
      a=clamp(edge*n*1.5,0.,.93); return mix(heat(clamp(1.12-k*1.7+wave*.3,0.,1.)),vec3(.6,.8,1.),clamp((dop-1.5)*.35+uDrop*.25,0.,.55)*(1.-k))*b*dop; }
    vec3 sky(vec3 d){ vec3 c=stars(d)*(.8+uTreble*1.1); float g=fbm3(d*2.3+3.), h=fbm3(d*5.+9.); c+=mix(uC1,vec3(.42,.12,.7),h)*pow(max(0.,g-.36),1.7)*(.42+uSwell*.4);
      for(int i=0;i<${N};i++){ float t=uTime-uFrom[i].w; if(t<0.||t>1.7) continue; vec3 q=d-uFrom[i].xyz; float s=dot(q,uWay[i].xyz), hd=t*uWay[i].w, w=length(q-uWay[i].xyz*s), tail=smoothstep(hd-.42,hd,s)*step(s,hd); c+=(mix(uC3,vec3(1.),tail)*exp(-w*(520.-260.*tail))*tail*tail+vec3(1.)*exp(-length(vec2(w,s-hd))*210.))*2.4*smoothstep(1.7,.9,t); } return c; }
    void main(){ vec3 rd=viewRay(), p=cameraPosition, col=vec3(0.), v=rd; float T=1.; vec3 L=cross(p,v); float h2=dot(L,L), near=99., axis=0.;
      for(int i=0;i<150;i++){ float r=length(p); near=min(near,r); if(r<1.){ T=0.; break; } if(r>22.&&dot(p,v)>0.) break; float dt=clamp((r-.75)*.11,.035,1.1);
        v+=-1.5*h2*p/(r*r*r*r*r)*dt; vec3 np=p+v*dt; axis+=dt*exp(-length(p.xz)*7.)*exp(-abs(p.y)*.3)*smoothstep(1.,2.2,abs(p.y))*T;
        if(p.y*np.y<0.){ vec3 hp=mix(p,np,p.y/(p.y-np.y)); float a; vec3 c=disk(hp,normalize(v),a); col+=T*c; T*=1.-a; } p=np; }
      col+=T*sky(normalize(v)); col+=vec3(1.,.72,.6)*exp(-abs(near-1.5)*16.)*T*(.12+uBeat*.5); col+=mix(uC3,vec3(1.),.35)*axis*(uDrop*.6+uBeat*.16); gl_FragColor=vec4(1.-exp(-col*1.35),1.); }`),
      update: (dt, A, _, cam) => { const t = U.uTime.value; if (!(A.beat && t - last > 9 && A.bass > .5) && t - last < wait) return; last = t; wait = 14 + Math.random() * 14;   // rare: one every 9 to 28 seconds
       
        // somewhere behind the hole as you see it now, crossing the picture
        v.copy(cam.position).negate().normalize(); right.crossVectors(v, cam.up).normalize(); up.crossVectors(right, v); const a = Math.random() * 6.28, s = .3 + Math.random() * .35, w = a + Math.PI + (Math.random() - .5) * 1.5; v.addScaledVector(right, Math.cos(a) * s).addScaledVector(up, Math.sin(a) * s * .6).normalize();
        from[slot].set(v.x, v.y, v.z, t); right.multiplyScalar(Math.cos(w)).addScaledVector(up, Math.sin(w)); right.addScaledVector(v, -right.dot(v)).normalize(); way[slot].set(right.x, right.y, right.z, .55 + Math.random() * .6 + A.level * .4); slot = (slot + 1) % N; } };
  },
  // gas that is carried along by its own swirls. Shape, size and colours drift all the time; four young stars inside it each listen to one part of the sound
  nebula(U) {
    const hues = [['#2f6bff', '#ff2e6a', '#00f0ff'], ['#7a2bff', '#ff5a2e', '#ffd27a'], ['#00a3a8', '#5b2bff', '#7dffcf'], ['#b0124e', '#2743ff', '#ff9ec4'], ['#0c5cff', '#00e0b0', '#e6f4ff']].map(h => h.map(c => new THREE.Color(c))), at = [0, 1, 2].map(i => ({ value: hues[0][i].clone() })), stars = Array.from({ length: 4 }, () => new THREE.Vector4());
    let k = 0, turn = Math.random() * 99; const u = { ...U, uA: at[0], uB: at[1], uD: at[2], uStar: { value: stars }, uGo: { value: 0 }, uBig: { value: 1 }, uForm: { value: new THREE.Vector3(1, 1.3, 1) } };
    return { orbit: [12, 2, .03], most: 1.5, scale: .27, group: rayQuad(u, `uniform vec3 uA,uB,uD,uForm; uniform vec4 uStar[4]; uniform float uGo,uBig;
    float dens(vec3 p, out float hue){ float r=length(p*uForm)/uBig; if(r>8.6){ hue=0.; return 0.; } float a=uGo*.28+1.9*sin(uGo*.13)*exp(-r*.24), c=cos(a), s=sin(a); vec3 q=vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z)*.21/uBig;
      vec3 w=vec3(fbm3(q*1.3+vec3(0.,uGo*.11,0.)),fbm3(q.yzx*1.3+vec3(5.2,-uGo*.09,1.3)),fbm3(q.zxy*1.3+vec3(uGo*.07,9.1,2.8)))-.5; float f=fbm(q*1.15+w*2.7+vec3(uGo*.05,-uGo*.035,0.)); hue=w.x*1.6+w.y+.5; return max(0.,f-.5+uSwell*.05-r*.012)*smoothstep(7.4,1.2,r)*2.3; }
    void main(){ vec3 ro=cameraPosition, rd=viewRay(), col=stars(rd)*(.6+uTreble*.5); float T=1., b=dot(ro,rd), R=11.5, h=b*b-dot(ro,ro)+R*R;
      if(h>0.){ h=sqrt(h); float t0=max(0.,-b-h), st=(-b+h-t0)/34., t=t0+st*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
        for(int i=0;i<34;i++){ vec3 p=ro+rd*t; float hue, d=dens(p,hue); vec3 lit=vec3(0.); for(int j=0;j<4;j++){ vec3 g=p-uStar[j].xyz; lit+=(j==0?uB:j==1?uD:j==2?uA+.15:vec3(1.,.9,.85))*uStar[j].w*exp(-length(g)*1.15); }
          col+=T*lit*st*.006; if(d>.002){ vec3 e=mix(mix(uA,uB,smoothstep(.25,.75,hue)),uD,smoothstep(.3,.8,d))*(.4+uSwell*.55)+lit*1.5; float a=1.-exp(-d*st*.95); col+=T*a*e; T*=1.-a; if(T<.03) break; } t+=st; } }
      gl_FragColor=vec4(1.-exp(-col*1.3),1.); }`),
      update: (dt, A) => { const go = u.uGo; go.value += dt * (.16 + A.level * .95 + A.drop * .7); const t = turn += dt; k += dt / 24 * (.6 + A.level); const a = hues[Math.floor(k) % hues.length], b = hues[(Math.floor(k) + 1) % hues.length], m = THREE.MathUtils.smoothstep(k % 1, .35, 1); at.forEach((c, i) => c.value.lerpColors(a[i], b[i], m));
        u.uBig.value += (.78 + .13 * Math.sin(t * .09) + A.swell * .42 - u.uBig.value) * (1 - Math.exp(-dt * .9)); u.uForm.value.set(1 + .38 * Math.sin(t * .061), 1.35 + .5 * Math.sin(t * .047 + 1), 1 + .38 * Math.cos(t * .053));
        stars.forEach((s, i) => { const o = go.value * (.21 + i * .05) + i * 1.9, d = 1.3 + i * .85; s.set(Math.cos(o) * d, Math.sin(o * 1.3 + i) * 1.1, Math.sin(o) * d, s.w + ((A.spec[2 + i * 13] ** 1.5 * 1.7 + (i === 0 ? A.pulse * .7 : 0)) - s.w) * (1 - Math.exp(-dt * 9))); }); } };
  },
  warp(U) {
    const n = 14000, seed = new Float32Array(n * 6), tail = new Float32Array(n * 2), travel = { value: 0 }, stretch = { value: 0 };
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.2832, r = 1.6 + Math.random() ** .7 * 16, z = Math.random(); for (let k = 0; k < 2; k++) { seed.set([Math.cos(a) * r, Math.sin(a) * r, z], (i * 2 + k) * 3); tail[i * 2 + k] = k; } }
    const l = loose(new THREE.LineSegments(geo([['position', seed, 3], ['aTail', tail, 1]]), shader({ ...U, uTravel: travel, uStretch: stretch }, `uniform float uTravel,uStretch; attribute float aTail; varying vec3 vCol;
      void main(){ float L=120.0, z=-mod(position.z*L+uTravel,L), s=uTime*0.05+z*0.004; vec2 xy=mat2(cos(s),-sin(s),sin(s),cos(s))*position.xy; vec3 p=vec3(xy,z-aTail*uStretch*(0.6+fract(position.z*13.)*0.8)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        float lv=texture2D(uSpec,vec2(fract(position.z*7.3),.5)).r, near=smoothstep(-L,-8.0,z); vec3 c=mix(uC3,mix(uC1,uC2,step(.8,fract(position.z*51.))),fract(position.z*7.3)); vCol=mix(vec3(1.),c,.7+.3*aTail)*near*near*(1.-aTail*.85)*(.5+uBeat*.8+lv*1.6)*(.35+uStretch*.04)*.34; }`, 'varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }')));
    let speed = 10; return { orbit: [6, 0, 0], rides: true, most: 1.6, group: l, update: (dt, A, u, cam) => { speed += (12 + A.level * 70 + A.drop * 120 + A.pulse * 40 - speed) * (1 - Math.exp(-dt * 3)); travel.value += speed * dt; stretch.value = speed * .09; l.position.copy(cam.position); l.quaternion.copy(cam.quaternion); l.rotateZ(Math.sin(u.uTime.value * .2) * .2); } };
  },
  // a ball of points pushed out by the music, inside two rings of bars. After student9876/music-viz (MIT)
  sphere(U) {
    const n = 26000, pos = new Float32Array(n * 3), k = new Float32Array(n); for (let i = 0; i < n; i++) { const p = Math.acos(1 - 2 * (i + .5) / n), t = Math.PI * (1 + Math.sqrt(5)) * i; pos.set([Math.sin(p) * Math.cos(t), Math.cos(p), Math.sin(p) * Math.sin(t)], i * 3); k[i] = Math.random(); }
    const ball = loose(new THREE.Points(geo([['position', pos, 3], ['aK', k, 1]]), shader(U, `attribute float aK; varying vec3 vCol; varying float vA; ${NOISE}
      void main(){ vec3 d=position; float n=fbm(d*1.7+uTime*.22), lv=texture2D(uSpec,vec2(abs(d.y)*.75+.02,.5)).r, r=3.1+(n-.45)*(1.2+uBass*3.4)+lv*lv*1.7+uBeat*.25; r+=step(.985,aK)*(1.+uTreble*3.*fract(aK*777.)); vec4 mv=modelViewMatrix*vec4(d*r,1.); gl_Position=projectionMatrix*mv; float face=smoothstep(-1.,1.,dot(normalize(normalMatrix*d),normalize(-mv.xyz)));
        gl_PointSize=uPR*(26.+lv*40.)/-mv.z*(.6+aK*.7); vCol=mix(mix(uC1,uC3,smoothstep(2.6,3.6,r)),uC2,smoothstep(3.7,5.,r)); vA=(.12+face*.7)*(.75+lv*1.7+uBeat*.35); }`, DOT)));
    const m = 192, bars = new Float32Array(m * 6), e = new Float32Array(m * 2); for (let i = 0; i < m; i++) { const a = i / m * 6.2832; for (let j = 0; j < 2; j++) { bars.set([Math.cos(a), i / m, Math.sin(a)], (i * 2 + j) * 3); e[i * 2 + j] = j; } }
    const ring = loose(new THREE.LineSegments(geo([['position', bars, 3], ['aE', e, 1]]), shader(U, `attribute float aE; varying vec3 vCol; void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*(6.4+aE*(.12+lv*2.6)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=mix(uC3,uC2,f)*(.5+lv*1.6)*(1.-aE*.55); }`, 'varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }')));
    const group = new THREE.Group(); group.add(ball, ring); group.rotation.z = .16; return { orbit: [13, 6.5, .09], group, update: (dt, A) => { ball.rotation.y += dt * (.12 + A.mid * .5); ring.rotation.y -= dt * (.15 + A.bass * .5); } };
  },
};
