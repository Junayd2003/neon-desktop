// What xxtremegoku's projector throws up: one of seven shapes (HOLOS in list.js), with the same three orbits and sparks round each.
// Drawn see-through: each pixel's opacity is its own brightness, so it glows over whatever is behind the window. uOpen 0-1 = how far it has unfolded
import * as THREE from 'three';
import { NOISE, ARTV } from './three-scenes.js';
const glow = { transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor };
const HEAD = 'uniform float uTime,uBass,uMid,uTreble,uBeat,uFlow,uSwell,uPR,uOpen,uRow,uLin,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uArt; float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.92+.03,.5)).r; }\n', OUT = 'gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));';
const FAR = 'vF=.35+.9*smoothstep(-2.4,2.4,mv.z+9.); gl_Position=projectionMatrix*mv;', LINE = `varying vec3 vC; varying float vF; void main(){ vec3 c=vC*vF; ${OUT} }`, V = 'varying vec3 vC; varying float vF; ';   // the near side is brighter than the far side
const strip = (n, m) => { const pos = [], idx = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { pos.push(i / n, j, 0); idx.push(j * n + i, j * n + (i + 1) % n); } return [pos, idx]; };   // m closed lines of n points

const SHAPES = {
  // the playing cover, readable from both sides, in the middle of its own outlines: each moment of the song leaves the edge and travels outward. It turns, and lingers while it faces you
  cover(L, mat) {
    const S = '1.18', SQ = `vec2 d=vec2(sin(a),cos(a)), q=d/max(abs(d.x),abs(d.y));`, [pos, idx] = strip(180, 14), bar = [], bi = []; for (let i = 0; i < 112; i++) for (let e = 0; e < 2; e++) { bar.push((i + .5) / 112, e, 0); bi.push(bi.length); }
    const frames = L(pos, idx, mat(`${V} ${ARTV} void main(){ float a=position.x*6.28318, ago=position.y/14., v=texture2D(uHist,vec2(abs(position.x*2.-1.)*.8+.03,fract(uRow-ago*.9))).r; ${SQ} vec2 p=mix(q,d*1.12,ago*.75)*(${S}+.03+ago*1.2+v*v*(.08+ago*.3)); float z=(mod(position.y,2.)*2.-1.)*ago*.5, o=smoothstep(ago*.5,ago*.5+.5,uOpen);
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),z*o,1.); vC=tint(a+ago*2.4+uFlow*.05)*(position.y<.5?.75+uBeat*.3:(.26+v*1.7)*(1.-ago*.75))*o; ${FAR} }`, LINE));
    const bars = L(bar, bi, mat(`${V} ${ARTV} void main(){ float a=position.x*6.28318, l=lv(abs(position.x*2.-1.)*.9); ${SQ} vec2 p=q*(${S}+.07)+d*position.y*(.02+l*.5); vec4 mv=modelViewMatrix*vec4(p.x*uOpen,mix(-2.3,p.y,uOpen),0.,1.); vC=mix(tint(a),vec3(1.),.2)*(.35+l*.9)*uOpen; ${FAR} }`, LINE));
    const m = mat(`varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*uOpen,mix(-2.3,position.y,uOpen),0.,1.); }`, `varying vec2 vU; void main(){ vec2 u=gl_FrontFacing?vU:vec2(1.-vU.x,vU.y); vec3 c=texture2D(uArt,u,-.7).rgb*(.86+.05*sin(vU.y*230.-uTime*3.)); c=mix(c,c*c*(.3+.7*c),uLin); float o=smoothstep(0.,.3,uOpen); gl_FragColor=vec4(c*o,o); }`);
    m.side = THREE.DoubleSide; m.blendDst = m.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;   // solid: the picture itself, not light added to what is behind it
    const face = new THREE.Mesh(new THREE.PlaneGeometry(2 * S, 2 * S), m); face.renderOrder = -1; let t = 0;
    return [[face, frames, bars], (dt, A, spin) => { t += dt * (.5 + A.mid * .35); spin.rotation.y = t - .42 * Math.sin(2 * t); }];
  },
  // a record with the playing cover as its label. The song runs outward through the grooves and lifts them; it slows down when the music stops
  vinyl(L, mat) {
    const [pos, idx] = strip(180, 15), R = '2.1', grooves = L(pos, idx, mat(`${V} ${ARTV} void main(){ float a=position.x*6.28318, k=(position.y+.5)/15., r=.46+k*.53, v=texture2D(uHist,vec2(.04+k*.6,fract(uRow-k*.5))).r, o=smoothstep(k*.4,k*.4+.6,uOpen); vec2 p=vec2(cos(a),sin(a))*r*${R}*o;
      vec4 mv=modelViewMatrix*vec4(p.x,mix(-2.3,p.y,o),(.03+v*v*.42)*o,1.); vC=tint(1.5708-a)*(.1+v*v*1.15+uBeat*.06)*o; ${FAR} }`, LINE));
    const m = mat(`varying vec2 vU; void main(){ vU=uv*2.-1.; vec2 p=position.xy*uOpen; gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,mix(-2.3,p.y,uOpen),0.,1.); }`, `varying vec2 vU; ${ARTV} void main(){ float r=length(vU), a=atan(vU.y,vU.x), s=sin(uSpin), w=cos(uSpin), x=r*260.; vec2 q=vec2(w*vU.x-s*vU.y,s*vU.x+w*vU.y);
      float line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), sheen=pow(abs(cos(a-.75)),22.)+.6*pow(abs(cos(a+.95)),40.); vec3 k=tint(1.5708-a), c=vec3(.012,.014,.02)+k*(.05+sheen*.34)*(.45+.55*line)*smoothstep(.42,.46,r)*smoothstep(1.,.97,r)+k*smoothstep(.018,.0,abs(r-.985))*.7;
      vec3 l=texture2D(uArt,.5+q/.82,-.5).rgb; l=mix(l,l*l*(.3+.7*l),uLin)*.92; float in1=smoothstep(.41,.402,r); c=mix(c,l,in1); c+=k*smoothstep(.012,.0,abs(r-.415))*.5; float o=smoothstep(0.,.3,uOpen)*smoothstep(1.,.99,r)*smoothstep(.022,.03,r); gl_FragColor=vec4(c*o,o*mix(.82,1.,in1)); }`);
    m.blendDst = m.blendDstAlpha = THREE.OneMinusSrcAlphaFactor; m.side = THREE.DoubleSide;
    const disc = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), m); disc.renderOrder = -1; let t = 0;
    return [[disc, grooves], (dt, A, spin) => { t += dt; spin.rotation.set(-.62 + Math.sin(t * .31) * .1, Math.sin(t * .43) * .45, 0); }];
  },
  // rings, one per level of the music (bass at the bottom), round a beating core
  globe(L, mat) {
    const [pos, idx] = strip(120, 23), rings = L(pos, idx, mat(`${V} ${NOISE} void main(){ float k=(position.y+.5)/23., a=position.x*6.28318, o=smoothstep(k*.6,k*.6+.4,uOpen), l=lv(k), y=k*2.-1., n=noise(vec3(cos(a)*1.6,sin(a)*1.6,k*5.+uFlow*.6))-.5, r=sqrt(max(0.,1.-y*y))*2.05*(1.+l*.42+n*(.1+uMid*.55))+uBass*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*r*o,mix(-2.3,y*2.1,o),sin(a)*r*o,1.); vC=mix(uC3,uC2,clamp(l*1.25-.12+k*.18,0.,1.))*(.42+l*1.6+uBeat*.2)*smoothstep(0.,.25,uOpen); ${FAR} }`, LINE));
    const core = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(.62, 1)), mat(`${V} void main(){ vec4 mv=modelViewMatrix*vec4(position*(.85+uBass*.55+uBeat*.3)*smoothstep(.55,1.,uOpen),1.); vC=(uC2*.8+vec3(.25))*(.4+uBeat*.9+uBass*.6); ${FAR} }`, LINE));
    return [[rings, core], (dt, A) => { core.rotation.x += dt * .6; core.rotation.z += dt * (.4 + A.bass * 2); }];
  },
  // a DNA ladder: every rung is one pitch and glows from the middle out
  helix(L, mat) {
    const pos = [], idx = [], n = 150, R = 46; for (let s = 0; s < 6; s++) for (let i = 0; i < n; i++) { pos.push(i / (n - 1), s % 2, s >> 1); if (i) idx.push(s * n + i - 1, s * n + i); }
    const b = pos.length / 3; for (let i = 0; i < R; i++) for (let k = 0; k < 6; k++) { pos.push((i + .5) / R, k / 5, 9); if (k) idx.push(b + i * 6 + k - 1, b + i * 6 + k); }
    return [[L(pos, idx, mat(`${V} void main(){ float k=position.x, l=lv(k), o=smoothstep(k*.6,k*.6+.4,uOpen), a=k*11.+uFlow*.25, r=1.15+l*.55+uBass*.12, y=(k*2.-1.)*2.35, rung=step(5.,position.z), s=rung>.5?position.y*2.-1.:position.y*2.-1.; if(rung<.5) a+=(position.z-1.)*.05; vec3 p=vec3(cos(a)*r*s,y,sin(a)*r*s); if(rung<.5) p.y+=(position.z-1.)*.04;
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); vec3 side=mix(uC3,uC2,rung>.5?position.y:position.y); vC=side*(rung>.5?.12+l*1.7*(1.-abs(s)*.45):.5+l*.9+uBeat*.3)*o; ${FAR} }`, LINE))]];
  },
  // a round equaliser: 40 columns of light in two rings
  bars(L, mat) {
    const pos = [], idx = []; for (let r = 0; r < 2; r++) for (let i = 0; i < 40; i++) for (let k = 0; k < 18; k++) for (let e = 0; e < 2; e++) { pos.push((i + .14 + e * .72) / 40, k, r); idx.push(idx.length); }
    return [[L(pos, idx, mat(`${V} void main(){ float a=position.x*6.28318, c=(floor(position.x*40.)+.5)/40., f=abs(c*2.-1.), k=position.y/18., l=lv(position.z<.5?f*.85:1.-f*.85)*(position.z<.5?1.:.8), R=(position.z<.5?2.25:1.25)+uBass*.1, on=step(k,l+.03), cap=step(abs(k-l),.045); a+=(position.z<.5?1.:-1.)*uFlow*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*R*uOpen,-1.7+k*3.7*uOpen,sin(a)*R*uOpen,1.); vC=mix(uC3,uC2,smoothstep(.25,.75,k))*(.05+on*(.75+l*.6)+cap*.7+step(k,.01)*.35)*uOpen; ${FAR} }`, LINE))]];
  },
  // a four-dimensional cube turning through itself
  tesseract(L, mat) {
    const pos = [], w = [], idx = [], c = i => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1, i & 8 ? 1 : -1], T = 4; let n = 0;   // T: each edge is a thin bundle
    for (let i = 0; i < 16; i++) for (let b = 1; b < 16; b <<= 1) if (!(i & b)) for (let t = 0; t < T; t++) for (let k = 0; k < 9; k++) { const p = c(i), q = c(i | b), u = k / 8, m = p.map((v, j) => v + (q[j] - v) * u); pos.push(m[0], m[1], m[2]); w.push(m[3], t, u, Math.log2(b)); if (k) idx.push(n - 1, n); n++; }
    return [[L(pos, idx, mat(`attribute vec4 aW; ${V} mat2 r2(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } void main(){ vec4 q=vec4(position,aW.x); q.xw=r2(uFlow*.33)*q.xw; q.yz=r2(uFlow*.21)*q.yz; q.zw=r2(uFlow*.17+.6)*q.zw; float l=lv(aW.w*.22+aW.z*.18), k=1.95/(2.75-q.w), j=.018+l*.075*sin(aW.z*3.14159); vec3 p=q.xyz*k*(1.02+uBass*.28)+vec3(sin(aW.y*1.57),cos(aW.y*1.57),sin(aW.y*1.57+1.))*j;
      vec4 mv=modelViewMatrix*vec4(p*uOpen,1.); vC=mix(uC2,uC3,smoothstep(-1.2,1.2,q.w))*(.2+l*.85+uBeat*.3)*uOpen; ${FAR} }`, LINE), g => g.setAttribute('aW', new THREE.Float32BufferAttribute(w, 4)))]];
  },
  // a heart that beats with the bass; found by walking out from its middle until x, y, z satisfy the heart equation
  heart(L, mat) {
    const inside = (x, y, z) => { const a = x * x + 2.25 * z * z + y * y - 1; return a * a * a - x * x * y * y * y - .1125 * z * z * y * y * y < 0; }, far = (x, y, z) => { let lo = 0, hi = 1.6; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; inside(x * m, y * m + .15, z * m) ? lo = m : hi = m; } return lo; };
    const pos = [], w = [], idx = [], n = 96, M = 26; for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) { const p = (j + .5) / M * Math.PI, a = i / n * 2 * Math.PI, x = Math.sin(p) * Math.cos(a), z = Math.cos(p), y = Math.sin(p) * Math.sin(a), d = far(x, y, z); pos.push(x * d, y * d + .15, z * d); w.push(j / (M - 1), i / n, 0, 0); idx.push(j * n + i, j * n + (i + 1) % n); }
    return [[L(pos, idx, mat(`attribute vec4 aW; ${V} void main(){ float l=lv(abs(aW.x*2.-1.)*.9), b=uBass*.16+uBeat*.13; vec3 p=position*1.78*(.92+b+l*.09); p.y-=.15; float o=smoothstep((position.y+1.)*.3,(position.y+1.)*.3+.35,uOpen); vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); float run=pow(1.-fract(aW.y-uFlow*.16+aW.x*.5),7.); vC=mix(uC2,uC2*.55+vec3(.5,.25,.35),l*.8)*(.34+l*1.05+uBeat*.55)*o+uC3*run*(.22+uMid*.9)*o; ${FAR} }`, LINE), g => g.setAttribute('aW', new THREE.Float32BufferAttribute(w, 4)))]];
  },
};

export function hologram(U, kind = 'globe') {
  U.uOpen ||= { value: 0 }; const mat = (v, f) => new THREE.ShaderMaterial({ uniforms: U, vertexShader: HEAD + v, fragmentShader: HEAD + f, ...glow }), group = new THREE.Group(), spin = new THREE.Group();
  const L = (pos, idx, m, more) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); more?.(g); return new THREE.LineSegments(g, m); }, [parts, tick] = (SHAPES[kind] || SHAPES.globe)(L, mat);
  // three thin orbits, each a comet: every speck keeps its place behind the head and its brightness with it, so none of them ever blinks out. And sparks that fade in and out on the way up
  const n = 480, sp = new Float32Array(n * 3); for (let i = 0; i < n; i++) sp.set([Math.random(), Math.random(), i / n], i * 3); const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const sparks = new THREE.Points(sg, mat(`varying float vA,vR; void main(){ float orb=step(position.z,.68), o=floor(position.x*2.999); vec3 p; if(orb>.5){ float lag=position.y, a=uTime*(.7+o*.22)*(o==1.?-1.:1.)-lag*6.28318*(o==1.?-1.:1.), t=1.05+o*1.05; vec3 q=vec3(cos(a),0.,sin(a))*2.85; p=vec3(q.x*cos(t),q.x*sin(t)*.62,q.z); vA=.2+pow(1.-lag,9.)*1.5; vR=step(1.5,o); }
      else { float u=fract(position.y+uTime*.09*(.6+position.x)), b=position.x*40.; p=vec3(cos(b)*(1.+u*1.4),-2.3+u*4.6,sin(b)*(1.+u*1.4)); vA=smoothstep(0.,.18,u)*smoothstep(1.,.55,u)*(.35+uTreble*1.2); vR=step(.8,position.x); }
      vec4 mv=modelViewMatrix*vec4(p*smoothstep(.5,1.,uOpen),1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPR*46./-mv.z*(.6+vA); }`, `varying float vA,vR; void main(){ float d=smoothstep(.5,.0,length(gl_PointCoord-.5)); vec3 c=mix(uC3,uC2,vR)*d*vA*smoothstep(.5,1.,uOpen); ${OUT} }`));
  spin.add(...parts); group.add(spin, sparks); for (const o of [...parts, sparks]) o.frustumCulled = false; group.rotation.x = .1;
  return { group, bloom: /cover|vinyl/.test(kind) ? .15 : .7, cam: cam => { cam.position.set(0, .9, 9); if (cam.fov !== 42) { cam.fov = 42; cam.updateProjectionMatrix(); } cam.lookAt(0, 0, 0); }, update: (dt, A) => { spin.rotation.y += dt * (.35 + A.mid * .9); tick?.(dt, A, spin); } };
}
