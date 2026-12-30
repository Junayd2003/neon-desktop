// The flat visualisers made for Neon Desktop: one shader each over the whole picture. p = the pixel (y -.5 to .5), lv(f) = how loud pitch f (0 low - 1 high) is,
// was(f, ago) = the same up to three seconds back (ago 0-1). Anything that moves runs on uFlow, so a beat speeds it up and never makes it jump
import { NOISE, ART, flatQuad } from './three-scenes.js';
const TOOLS = `${NOISE}
  float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.96+.02,.5)).r; } float was(float f,float ago){ return texture2D(uHist,vec2(clamp(f,0.,1.)*.96+.02,fract(uRow-ago*.97))).r; }
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } ${ART} float line(float d,float w){ return w/(abs(d)+w); }
  float fb2(vec2 p,float z){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(vec3(p,z)); p=mat2(1.6,1.2,-1.2,1.6)*p; z+=3.7; a*=.5; } return s; }\n`;
const flat = (body, more) => U => ({ group: flatQuad(U, TOOLS + `void main(){ vec2 p=(vUv-.5)*vec2(uAspect,1.); vec3 c=vec3(0.); ${body} gl_FragColor=vec4(c,1.); }`), bloom: .2, ...more });

export const FLAT = {
  // the cover in the middle, still and clear. Each moment of the song leaves its edge as an outline and travels outward; the colours are the cover's own
  cover: flat(`float s=.205+uSwell*.012+uBeat*.004, a=atan(p.x,p.y), an=abs(a)/3.14159; vec2 q=abs(p)-s; float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    c=art(.5+rot(uFlow*.012)*p*.35,7.)*(.07+uSwell*.1)*smoothstep(1.15,.1,length(p));
    for(int i=0;i<18;i++){ float ago=float(i)/18., v=was(an*.85,ago); c+=tint(a+ago*2.4+uFlow*.03)*line(d-.03-ago*.46-v*v*(.02+ago*.07),.0008+v*.0014)*(.07+v*1.25)*(1.-ago)*.8; }
    float n=112., id=floor((a/6.28318+.5)*n), l=lv(abs(id/n*2.-1.)*.9); c+=mix(tint(a),vec3(1.),.2)*step(abs(fract((a/6.28318+.5)*n)-.5),.31)*step(.009,d)*step(d,.011+l*.1)*(.3+l*.8);
    for(int i=0;i<7;i++){ float k=float(i), w=uFlow*(.07+k*.013)*(mod(k,2.)*2.-1.)+k*2.4; vec2 o=vec2(sin(w),cos(w)); o*=(s+.09+k*.035)/max(max(abs(o.x),abs(o.y)),.78); float g=length(p-o); c+=(tint(w)*exp(-g*60.)*.5+vec3(1.)*exp(-g*330.))*(.25+lv(.08+k*.12)*1.1); }
    c=mix(c,art(p/(2.*s)+.5,-1.)*(.82+uBeat*.04),smoothstep(.001,-.001,d)); c+=tint(a+uTime*.1)*line(d,.0011)*(.45+uBeat*.5);`, { bloom: .05 }),
  // one shape folded into six; each fold listens to its own part of the sound
  kaleido: flat(`vec2 q=rot(uFlow*.045)*p*(2.25-uSwell*.5); float R=length(q); float sec=3.14159/6.; for(int i=0;i<5;i++){ float k=float(i), l=lv(.04+k*.2), a=atan(q.y,q.x); a=abs(mod(a+sec,2.*sec)-sec); q=length(q)*vec2(cos(a),sin(a));
      q-=vec2(.52+.1*sin(uFlow*.13+k*1.3),.12+.08*cos(uFlow*.11+k)); q=rot(uFlow*.05+k*.9)*q; q*=1.22; float s=pow(1.22,k+1.), d=min(abs(length(q)-.34-l*.22),abs(q.y)+max(0.,abs(q.x)-.42-l*.3))/s;
      vec3 col=mix(mix(uC3,vec3(.5,.25,1.),smoothstep(0.,2.5,k)),uC2,smoothstep(2.,4.,k)); c+=col*line(d,.0016)*(.12+l*1.25)*exp(-R*.5); } c+=(uC2+.4)*exp(-R*9.)*uBeat*.7;`),
  // a bundle of light threads, plucked by the music
  ribbons: flat(`float x=vUv.x, env=pow(sin(x*3.14159),1.4); for(int i=0;i<30;i++){ float k=float(i)/29., s=k*2.-1., f=.03+k*.8, l=lv(f*(.55+.45*sin(x*3.+k*2.))), y=(sin(x*(5.+k*2.)+uFlow*.55+k*2.6)*.09+sin(x*(9.-k*3.)-uFlow*.41+k*5.)*.055)*(.5+uSwell*1.5)*env+s*(.018+.12*env*(.3+uMid)); y+=sin(x*46.+k*30.+uFlow*4.)*l*l*.07*env;
      vec3 col=mix(mix(uC3,vec3(.45,.3,1.),smoothstep(0.,.55,k)),uC2,smoothstep(.45,1.,k)); c+=col*pow(line(p.y-y,.0016),1.5)*(.09+l*1.1)*(.25+env); } c+=mix(uC3,uC2,x)*exp(-abs(p.y)*16.)*uBeat*env*.16;`),
  // a targeting display: the reticle locks on the beat, the bars round it are the whole sound, the scales on the sides are bass and treble
  hud: flat(`float r=length(p), a=atan(p.x,p.y), an=a/6.28318+.5; vec3 K=mix(uC3,uC2,uDrop*.12); float q=1.6/900.;
    vec2 hx=p*17.; hx.x*=1.1547; hx.y+=mod(floor(hx.x),2.)*.5; vec2 hf=abs(fract(hx)-.5); float hexd=abs(max(hf.x*1.5+hf.y,hf.y*2.)-1.); float seen=was(clamp(r*.9,0.,1.),clamp(r*1.1,0.,1.)); c+=uC1*smoothstep(.09,.0,hexd)*(.05+seen*.28)*smoothstep(.16,.5,r);
    float n=120., id=floor(an*n), f=abs(id/n*2.-1.), l=lv(f*.9), cell=abs(fract(an*n)-.5); float in0=.232+uSwell*.02; float bar=step(cell,.3)*step(in0,r)*step(r,in0+.008+l*.15), seg=step(.25,fract((r-in0)*95.)); c+=mix(K,uC2,smoothstep(.7,1.,l)*.6)*bar*seg*(.5+l*.6);
    for(int i=0;i<4;i++){ float k=float(i), R=.075+k*.036, sp=(mod(k,2.)*2.-1.)*(.13-.018*k), ph=fract(an+uFlow*sp*.35+k*.21), cut=3.+k, gap=step(fract(ph*cut),.34+lv(.05+k*.22)*.6); c+=K*smoothstep(.0065,.004,abs(r-R))*gap*(.28+lv(.05+k*.22)*1.1); }
    float lock=.055-.008*uBeat; vec2 b=abs(p); c+=vec3(1.,.85,.9)*(step(abs(b.x-lock),.0016)*step(b.y,lock+.0016)*step(lock*.5,b.y)+step(abs(b.y-lock),.0016)*step(b.x,lock+.0016)*step(lock*.5,b.x))*(.55+uBeat*.3); c+=uC2*smoothstep(.006,.004,r)*(.6+uBeat*.3);
    float sw=fract(an-uTime*.07); c+=K*pow(sw,9.)*.17*step(r,.43); c+=K*smoothstep(.0022,.0008,abs(r-.43))*(.35+.4*step(.5,fract(an*36.))); c+=K*step(.425,r)*step(r,.445)*smoothstep(.03,.0,abs(fract(an*4.)-.5))*.9;
    float side=sign(p.x), X=abs(p.x)-(uAspect*.5-.13); float m=side<0.?uBass:min(1.,uTreble*1.3), v=(p.y+.3)/.6; if(v>0.&&v<1.){ float tick=fract(v*30.+side*uFlow*.14), big=step(.5,1.-abs(mod(floor(v*30.+side*uFlow*.14),5.)-0.)); c+=K*step(abs(tick-.5),.09)*step(0.,X)*step(X,.016+.018*big)*.6; c+=mix(K,uC2,step(.8,v))*step(-.026,X)*step(X,-.01)*step(v,m)*step(.3,fract(v*30.))*.95; c+=K*step(-.026,X)*step(X,-.01)*.05; }
    vec2 o=vec2(p.x/(uAspect*.5-.2),(p.y+.455)/.045); if(abs(o.x)<1.){ float wv=texture2D(uWave,vec2(o.x*.5+.5,.5)).r*2.-1.; c+=K*line((o.y-wv*1.4)*.045,.0009)*.75*(1.-pow(abs(o.x),6.)); }
    vec2 cr=vec2(uAspect*.5,.5)-abs(p)-.03; c+=K*(step(abs(cr.x),.0013)*step(0.,cr.y)*step(cr.y,.07)+step(abs(cr.y),.0013)*step(0.,cr.x)*step(cr.x,.07))*.8; c*=.93+.07*sin(gl_FragCoord.y*2.1);`, { bloom: .16 }),
};
