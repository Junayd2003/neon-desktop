// Built by wallpaper/vis-src (npm run build): edit there, not here. three.js, Butterchurn + presets, Sidereal: MIT, see wallpaper/vis-src/CREDITS.md
var NeonVis=(()=>{var Uu=Object.create;var Ir=Object.defineProperty;var Du=Object.getOwnPropertyDescriptor;var Nu=Object.getOwnPropertyNames;var Fu=Object.getPrototypeOf,Bu=Object.prototype.hasOwnProperty;var Ou=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports),zu=(i,t)=>{for(var e in t)Ir(i,e,{get:t[e],enumerable:!0})},_h=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Nu(t))!Bu.call(i,s)&&s!==e&&Ir(i,s,{get:()=>t[s],enumerable:!(n=Du(t,s))||n.enumerable});return i};var ku=(i,t,e)=>(e=i!=null?Uu(Fu(i)):{},_h(t||!i||!i.__esModule?Ir(e,"default",{value:i,enumerable:!0}):e,i)),Gu=i=>_h(Ir({},"__esModule",{value:!0}),i);var _u=Ou((Go,hh)=>{(function(t,e){typeof Go=="object"&&typeof hh=="object"?hh.exports=e():typeof define=="function"&&define.amd?define("butterchurn",[],e):typeof Go=="object"?Go.butterchurn=e():t.butterchurn=e()})(window,function(){return(function(i){var t={};function e(n){if(t[n])return t[n].exports;var s=t[n]={i:n,l:!1,exports:{}};return i[n].call(s.exports,s,s.exports,e),s.l=!0,s.exports}return e.m=i,e.c=t,e.d=function(n,s,r){e.o(n,s)||Object.defineProperty(n,s,{enumerable:!0,get:r})},e.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},e.t=function(n,s){if(s&1&&(n=e(n)),s&8||s&4&&typeof n=="object"&&n&&n.__esModule)return n;var r=Object.create(null);if(e.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:n}),s&2&&typeof n!="string")for(var l in n)e.d(r,l,function(u){return n[u]}.bind(null,l));return r},e.n=function(n){var s=n&&n.__esModule?function(){return n.default}:function(){return n};return e.d(s,"a",s),s},e.o=function(n,s){return Object.prototype.hasOwnProperty.call(n,s)},e.p="",e(e.s="./src/index.js")})({"./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js":(function(i,t,e){"use strict";{let n=(r,l)=>{var u=typeof l=="function",c=typeof l=="function",a=typeof l=="function";Object.defineProperty(Math,r,{configurable:u,enumerable:a,writable:c,value:l})};n("DEG_PER_RAD",Math.PI/180),n("RAD_PER_DEG",180/Math.PI);let s=new Float32Array(1);n("scale",function(l,u,c,a,o){return arguments.length===0?NaN:Number.isNaN(l)||Number.isNaN(u)||Number.isNaN(c)||Number.isNaN(a)||Number.isNaN(o)?NaN:l===1/0||l===-1/0?l:(l-u)*(o-a)/(c-u)+a}),n("fscale",function(l,u,c,a,o){return s[0]=Math.scale(l,u,c,a,o),s[0]}),n("clamp",function(l,u,c){return Math.min(c,Math.max(u,l))}),n("radians",function(l){return l*Math.DEG_PER_RAD}),n("degrees",function(l){return l*Math.RAD_PER_DEG})}}),"./src/audio/audioLevels.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.audio=c;var a;this.audio.audioContext?a=this.audio.audioContext.sampleRate:a=44100;var o=a/this.audio.fftSize,h=Math.clamp(Math.round(20/o)-1,0,this.audio.numSamps-1),f=Math.clamp(Math.round(320/o)-1,0,this.audio.numSamps-1),p=Math.clamp(Math.round(2800/o)-1,0,this.audio.numSamps-1),m=Math.clamp(Math.round(11025/o)-1,0,this.audio.numSamps-1);this.starts=[h,f,p],this.stops=[f,p,m],this.val=new Float32Array(3),this.imm=new Float32Array(3),this.att=new Float32Array(3),this.avg=new Float32Array(3),this.longAvg=new Float32Array(3),this.att.fill(1),this.avg.fill(1),this.longAvg.fill(1)}return r(u,[{key:"updateAudioLevels",value:function(a,o){if(this.audio.freqArray.length>0){var h=a;!u.isFiniteNumber(h)||h<15?h=15:h>144&&(h=144),this.imm.fill(0);for(var f=0;f<3;f++)for(var p=this.starts[f];p<this.stops[f];p++)this.imm[f]+=this.audio.freqArray[p];for(var m=0;m<3;m++){var v=void 0;this.imm[m]>this.avg[m]?v=.2:v=.5,v=u.adjustRateToFPS(v,30,h),this.avg[m]=this.avg[m]*v+this.imm[m]*(1-v),o<50?v=.9:v=.992,v=u.adjustRateToFPS(v,30,h),this.longAvg[m]=this.longAvg[m]*v+this.imm[m]*(1-v),this.longAvg[m]<.001?(this.val[m]=1,this.att[m]=1):(this.val[m]=this.imm[m]/this.longAvg[m],this.att[m]=this.avg[m]/this.longAvg[m])}}}},{key:"bass",get:function(){return this.val[0]}},{key:"bass_att",get:function(){return this.att[0]}},{key:"mid",get:function(){return this.val[1]}},{key:"mid_att",get:function(){return this.att[1]}},{key:"treb",get:function(){return this.val[2]}},{key:"treb_att",get:function(){return this.att[2]}}],[{key:"isFiniteNumber",value:function(a){return Number.isFinite(a)&&!Number.isNaN(a)}},{key:"adjustRateToFPS",value:function(a,o,h){return Math.pow(a,o/h)}}]),u})()}),"./src/audio/audioProcessor.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/audio/fft.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){s(this,c),this.numSamps=512,this.fftSize=this.numSamps*2,this.fft=new n.default(this.fftSize,512,!0),a&&(this.audioContext=a,this.audible=a.createDelay(),this.analyser=a.createAnalyser(),this.analyser.smoothingTimeConstant=0,this.analyser.fftSize=this.fftSize,this.audible.connect(this.analyser),this.analyserL=a.createAnalyser(),this.analyserL.smoothingTimeConstant=0,this.analyserL.fftSize=this.fftSize,this.analyserR=a.createAnalyser(),this.analyserR.smoothingTimeConstant=0,this.analyserR.fftSize=this.fftSize,this.splitter=a.createChannelSplitter(2),this.audible.connect(this.splitter),this.splitter.connect(this.analyserL,0),this.splitter.connect(this.analyserR,1)),this.timeByteArray=new Uint8Array(this.fftSize),this.timeByteArrayL=new Uint8Array(this.fftSize),this.timeByteArrayR=new Uint8Array(this.fftSize),this.timeArray=new Int8Array(this.fftSize),this.timeByteArraySignedL=new Int8Array(this.fftSize),this.timeByteArraySignedR=new Int8Array(this.fftSize),this.tempTimeArrayL=new Int8Array(this.fftSize),this.tempTimeArrayR=new Int8Array(this.fftSize),this.timeArrayL=new Int8Array(this.numSamps),this.timeArrayR=new Int8Array(this.numSamps)}return l(c,[{key:"sampleAudio",value:function(){this.analyser.getByteTimeDomainData(this.timeByteArray),this.analyserL.getByteTimeDomainData(this.timeByteArrayL),this.analyserR.getByteTimeDomainData(this.timeByteArrayR),this.processAudio()}},{key:"updateAudio",value:function(o,h,f){this.timeByteArray.set(o),this.timeByteArrayL.set(h),this.timeByteArrayR.set(f),this.processAudio()}},{key:"processAudio",value:function(){for(var o=0,h=0,f=0;o<this.fftSize;o++)this.timeArray[o]=this.timeByteArray[o]-128,this.timeByteArraySignedL[o]=this.timeByteArrayL[o]-128,this.timeByteArraySignedR[o]=this.timeByteArrayR[o]-128,this.tempTimeArrayL[o]=.5*(this.timeByteArraySignedL[o]+this.timeByteArraySignedL[f]),this.tempTimeArrayR[o]=.5*(this.timeByteArraySignedR[o]+this.timeByteArraySignedR[f]),o%2===0&&(this.timeArrayL[h]=this.tempTimeArrayL[o],this.timeArrayR[h]=this.tempTimeArrayR[o],h+=1),f=o;this.freqArray=this.fft.timeToFrequencyDomain(this.timeArray),this.freqArrayL=this.fft.timeToFrequencyDomain(this.timeByteArraySignedL),this.freqArrayR=this.fft.timeToFrequencyDomain(this.timeByteArraySignedR)}},{key:"connectAudio",value:function(o){o.connect(this.audible)}},{key:"disconnectAudio",value:function(o){o.disconnect(this.audible)}}]),c})()}),"./src/audio/fft.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c,a){var o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;n(this,u),this.samplesIn=c,this.samplesOut=a,this.equalize=o,this.NFREQ=a*2,this.equalize&&this.initEqualizeTable(),this.initBitRevTable(),this.initCosSinTable()}return r(u,[{key:"initEqualizeTable",value:function(){this.equalizeArr=new Float32Array(this.samplesOut);for(var a=1/this.samplesOut,o=0;o<this.samplesOut;o++)this.equalizeArr[o]=-.02*Math.log((this.samplesOut-o)*a)}},{key:"initBitRevTable",value:function(){this.bitrevtable=new Uint16Array(this.NFREQ);for(var a=0;a<this.NFREQ;a++)this.bitrevtable[a]=a;for(var o=0,h=0;h<this.NFREQ;h++){if(o>h){var f=this.bitrevtable[h];this.bitrevtable[h]=this.bitrevtable[o],this.bitrevtable[o]=f}for(var p=this.NFREQ>>1;p>=1&&o>=p;)o-=p,p>>=1;o+=p}}},{key:"initCosSinTable",value:function(){for(var a=2,o=0;a<=this.NFREQ;)o+=1,a<<=1;this.cossintable=[new Float32Array(o),new Float32Array(o)],a=2;for(var h=0;a<=this.NFREQ;){var f=-2*Math.PI/a;this.cossintable[0][h]=Math.cos(f),this.cossintable[1][h]=Math.sin(f),h+=1,a<<=1}}},{key:"timeToFrequencyDomain",value:function(a){for(var o=new Float32Array(this.NFREQ),h=new Float32Array(this.NFREQ),f=0;f<this.NFREQ;f++){var p=this.bitrevtable[f];p<this.samplesIn?o[f]=a[p]:o[f]=0,h[f]=0}for(var m=2,v=0;m<=this.NFREQ;){for(var g=this.cossintable[0][v],d=this.cossintable[1][v],x=1,M=0,A=m>>1,S=0;S<A;S++){for(var y=S;y<this.NFREQ;y+=m){var _=y+A,T=x*o[_]-M*h[_],N=x*h[_]+M*o[_];o[_]=o[y]-T,h[_]=h[y]-N,o[y]+=T,h[y]+=N}var R=x;x=R*g-M*d,M=M*g+R*d}m<<=1,v+=1}var U=new Float32Array(this.samplesOut);if(this.equalize)for(var L=0;L<this.samplesOut;L++)U[L]=this.equalizeArr[L]*Math.sqrt(o[L]*o[L]+h[L]*h[L]);else for(var E=0;E<this.samplesOut;E++)U[E]=Math.sqrt(o[E]*o[E]+h[E]*h[E]);return U}}]),u})()}),"./src/blankPreset.js":(function(i,t,e){var n,s;n=[],s=(function(){"use strict;";var r={baseVals:{gammaadj:1.25,wave_g:.5,mv_x:12,warpscale:1,brighten:0,mv_y:9,wave_scale:1,echo_alpha:0,additivewave:0,sx:1,sy:1,warp:.01,red_blue:0,wave_mode:0,wave_brighten:0,wrap:0,zoomexp:1,fshader:0,wave_r:.5,echo_zoom:1,wave_smoothing:.75,warpanimspeed:1,wave_dots:0,wave_x:.5,wave_y:.5,zoom:1,solarize:0,modwavealphabyvolume:0,dx:0,cx:.5,dy:0,darken_center:0,cy:.5,invert:0,bmotionvectorson:0,rot:0,modwavealphaend:.95,wave_mystery:-.2,decay:.9,wave_a:1,wave_b:.5,rating:5,modwavealphastart:.75,darken:0,echo_orient:0,ib_r:.5,ib_g:.5,ib_b:.5,ib_a:0,ib_size:0,ob_r:.5,ob_g:.5,ob_b:.5,ob_a:0,ob_size:0,mv_dx:0,mv_dy:0,mv_a:0,mv_r:.5,mv_g:.5,mv_b:.5,mv_l:0},init_eqs:function(){var u={};return u},frame_eqs:function(u){return u.rkeys=["warp"],u.zoom=1.01+.02*u.treb_att,u.warp=.15+.25*u.bass_att,u},pixel_eqs:function(u){return u.warp=u.warp+u.rad*.15,u},waves:[{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""}],shapes:[{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}}],warp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret -= 0.004;
}
`,comp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret *= hue_shader;
}
`};return r}).apply(t,n),s!==void 0&&(i.exports=s)}),"./src/equations/presetEquationRunner.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/utils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){s(this,c),this.preset=a,this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.mesh_width=h.mesh_width,this.mesh_height=h.mesh_height,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=n.default.range(1,33).map(function(f){return"q".concat(f)}),this.ts=n.default.range(1,9).map(function(f){return"t".concat(f)}),this.regs=n.default.range(100).map(function(f){return f<10?"reg0".concat(f):"reg".concat(f)}),this.initializeEquations(o)}return l(c,[{key:"initializeEquations",value:function(o){this.runVertEQs=this.preset.pixel_eqs!=="",this.mdVSQInit=null,this.mdVSRegs=null,this.mdVSFrame=null,this.mdVSUserKeys=null,this.mdVSFrameMap=null,this.mdVSShapes=null,this.mdVSUserKeysShapes=null,this.mdVSFrameMapShapes=null,this.mdVSWaves=null,this.mdVSUserKeysWaves=null,this.mdVSFrameMapWaves=null,this.mdVSQAfterFrame=null,this.gmegabuf=new Array(1048576).fill(0);var h={frame:o.frame,time:o.time,fps:o.fps,bass:o.bass,bass_att:o.bass_att,mid:o.mid,mid_att:o.mid_att,treb:o.treb,treb_att:o.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY,gmegabuf:this.gmegabuf};this.mdVS=Object.assign({},this.preset.baseVals,h),this.mdVS.megabuf=new Array(1048576).fill(0),this.mdVS.rand_start=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]),this.mdVS.rand_preset=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]);var f=this.qs.concat(this.regs,Object.keys(this.mdVS)),p=this.preset.init_eqs(n.default.cloneVars(this.mdVS));this.mdVSQInit=n.default.pick(p,this.qs),this.mdVSRegs=n.default.pick(p,this.regs);var m=n.default.pick(p,Object.keys(n.default.omit(p,f)));if(m.megabuf=p.megabuf,m.gmegabuf=p.gmegabuf,this.mdVSFrame=this.preset.frame_eqs(Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSRegs,m)),this.mdVSUserKeys=Object.keys(n.default.omit(this.mdVSFrame,f)),this.mdVSFrameMap=n.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=n.default.pick(this.mdVSFrame,this.qs),this.mdVSRegs=n.default.pick(this.mdVSFrame,this.regs),this.mdVSWaves=[],this.mdVSTWaveInits=[],this.mdVSUserKeysWaves=[],this.mdVSFrameMapWaves=[],this.preset.waves&&this.preset.waves.length>0)for(var v=0;v<this.preset.waves.length;v++){var g=this.preset.waves[v],d=g.baseVals;if(d.enabled!==0){var x=Object.assign({},d,h),M=this.qs.concat(this.ts,this.regs,Object.keys(x));Object.assign(x,this.mdVSQAfterFrame,this.mdVSRegs),x.megabuf=new Array(1048576).fill(0),g.init_eqs&&(x=g.init_eqs(x),this.mdVSRegs=n.default.pick(x,this.regs),Object.assign(x,d)),this.mdVSWaves.push(x),this.mdVSTWaveInits.push(n.default.pick(x,this.ts)),this.mdVSUserKeysWaves.push(Object.keys(n.default.omit(x,M))),this.mdVSFrameMapWaves.push(n.default.pick(x,this.mdVSUserKeysWaves[v]))}else this.mdVSWaves.push({}),this.mdVSTWaveInits.push({}),this.mdVSUserKeysWaves.push([]),this.mdVSFrameMapWaves.push({})}if(this.mdVSShapes=[],this.mdVSTShapeInits=[],this.mdVSUserKeysShapes=[],this.mdVSFrameMapShapes=[],this.preset.shapes&&this.preset.shapes.length>0)for(var A=0;A<this.preset.shapes.length;A++){var S=this.preset.shapes[A],y=S.baseVals;if(y.enabled!==0){var _=Object.assign({},y,h),T=this.qs.concat(this.ts,this.regs,Object.keys(_));Object.assign(_,this.mdVSQAfterFrame,this.mdVSRegs),_.megabuf=new Array(1048576).fill(0),S.init_eqs&&(_=S.init_eqs(_),this.mdVSRegs=n.default.pick(_,this.regs),Object.assign(_,y)),this.mdVSShapes.push(_),this.mdVSTShapeInits.push(n.default.pick(_,this.ts)),this.mdVSUserKeysShapes.push(Object.keys(n.default.omit(_,T))),this.mdVSFrameMapShapes.push(n.default.pick(_,this.mdVSUserKeysShapes[A]))}else this.mdVSShapes.push({}),this.mdVSTShapeInits.push({}),this.mdVSUserKeysShapes.push([]),this.mdVSFrameMapShapes.push({})}}},{key:"updatePreset",value:function(o,h){this.preset=o,this.initializeEquations(h)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"runFrameEquations",value:function(o){this.mdVSFrame=Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSFrameMap,o),this.mdVSFrame=this.preset.frame_eqs(this.mdVSFrame),this.mdVSFrameMap=n.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=n.default.pick(this.mdVSFrame,this.qs)}}]),c})()}),"./src/image/imageTextures.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){var a=this;n(this,u),this.gl=c,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.samplers={},this.clouds2Image=new Image,this.clouds2Image.onload=function(){a.samplers.clouds2=a.gl.createTexture(),a.bindTexture(a.samplers.clouds2,a.clouds2Image,128,128)},this.clouds2Image.src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/4RP+RXhpZgAASUkqAAgAAAAJAA8BAgAGAAAAegAAABABAgAVAAAAgAAAABIBAwABAAAAAQAAABoBBQABAAAAoAAAABsBBQABAAAAqAAAACgBAwABAAAAAgAAADIBAgAUAAAAsAAAABMCAwABAAAAAQAAAGmHBAABAAAAxAAAAGYFAABDYW5vbgBDYW5vbiBQb3dlclNob3QgUzExMAAAAAAAAAAAAAAAAEgAAAABAAAASAAAAAEAAAAyMDAyOjAxOjE5IDE3OjMzOjIwABsAmoIFAAEAAABWAwAAnYIFAAEAAABeAwAAAJAHAAQAAAAwMjEwA5ACABQAAAAOAgAABJACABQAAAAiAgAAAZEHAAQAAAABAgMAApEFAAEAAAA+AwAAAZIKAAEAAABGAwAAApIFAAEAAABOAwAABJIKAAEAAABmAwAABZIFAAEAAABuAwAABpIFAAEAAAB2AwAAB5IDAAEAAAAFAAAACZIDAAEAAAAAAAAACpIFAAEAAAB+AwAAfJIHAJoBAACGAwAAhpIHAAgBAAA2AgAAAKAHAAQAAAAwMTAwAaADAAEAAAABAAAAAqAEAAEAAACAAAAAA6AEAAEAAACAAAAABaAEAAEAAAAwBQAADqIFAAEAAAAgBQAAD6IFAAEAAAAoBQAAEKIDAAEAAAACAAAAF6IDAAEAAAACAAAAAKMHAAEAAAADAAAAAAAAADIwMDI6MDE6MTkgMTc6MzM6MjAAMjAwMjowMToxOSAxNzozMzoyMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAQAAACoBAAAgAAAAuAAAACAAAAABAAAAgAIAAEgAAAAKAAAA/////wMAAACK+AIAAAABAL8BAADoAwAArQAAACAAAAAMAAEAAwAmAAAAHAQAAAIAAwAEAAAAaAQAAAMAAwAEAAAAcAQAAAQAAwAaAAAAeAQAAAAAAwAGAAAArAQAAAAAAwAEAAAAuAQAAAYAAgAgAAAAwAQAAAcAAgAYAAAA4AQAAAgABAABAAAAkc4UAAkAAgAgAAAA+AQAABAABAABAAAAAAAJAQ0AAwAEAAAAGAUAAAAAAABMAAIAAAAFAAAAAAAAAAQAAAABAAAAAQAAAAAAAAAAAAAAAwABAAEwAAD/////WgGtACAAYgC4AP//AAAAAAAAAAAAAP//SABABkAGAgCtANMAngAAAAAAAAAAADQAAACPAEYBtQAqAfT/AgABAAEAAAAAAAAAAAAEMAAAAAAAAAAAvwEAALgAJwEAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAElNRzpQb3dlclNob3QgUzExMCBKUEVHAAAAAAAAAAAARmlybXdhcmUgVmVyc2lvbiAxLjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAuQC5AABqGADOAAAAgE8SAJsAAAAEAAEAAgAEAAAAUjk4AAIABwAEAAAAMDEwMAEQAwABAAAAQAYAAAIQAwABAAAAsAQAAAAAAAAGAAMBAwABAAAABgAAABoBBQABAAAAtAUAABsBBQABAAAAvAUAACgBAwABAAAAAgAAAAECBAABAAAA9AUAAAICBAABAAAAuA0AAAAAAAC0AAAAAQAAALQAAAABAAAAaM5qp6ps7vXbS52etpVdo/tuYZ2wtrDFXnrx1HK+braKpineV1+3VFWVteo72Poc/9j/2wCEAAkGBggGBQkIBwgKCQkLDRYPDQwMDRwTFRAWIR0jIiEcIB8kKTQsJCcxJx4fLT0tMTY3Ojo6Iio/RD44QjM3OTYBCQkJDAoMFAwMFA8KCgoPGhoKChoaTxoaGhoaT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT//AABEIAHgAoAMBIQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOdCcU4R11HMSLHTxFTAXy6PLxQIUJTglIDo9KtbWzjScNvnK/gtao1FkycjaO1ebWvOWvyR307RjZfM5zXoraacTW3DtkyD1PrWathui39q66cmoK+60OacU5O2xA8ZQlT2qBkrdfmYsiZMUwpxVCImXNRMntTERlaaRg0CN5Y8iniOszUlWOniOgQhj5o2UwDZS7KBFmAuoCnIAq69wUjIHPHWuaok5HTBtIqrbzXCMyAEDqCarPvGV6Yqlbb+Xch337kBTOd1RNHxgCrc+xKgNWAPxyD2qCWMAY7g81UJ83yJlGxCy4qJlzWqMyMpTClAjoxCUbDCniP2rK5qOVKkEdMA8ummPmgA2Vd0m1S4vMTIXjUEtjtUzdotrdLQcFeSXQfcQqJ2y/GaZL5fkhE5Y9TXPFt2Zu7K6IUinVWVW+XvjvSNCsceScsa0k1067kRT69NisY8mnC2YoWA4qL2KtcglyjcVVdd78daqnK3zImr/IheFgTkdKiZK6ou6MJKxGyUwrTJOxmjaS2WYqwjLHbnp9KBaeeB5MbZxzXLGVlfotzpcdbdXsQiKniOtSBfLppjoTE0NMdPiYxElSRmiSurAnZiSMTzmmKSDmpUdCpS1NvT0TUoHEjpGQcYC8n3qM6MJdxgYuF46VyyfI2ui6nQlzJPq+hDPo0qcKNz/wB0U54Es7co/wAzkcgdAamU01ZbtjUWnrsjDn+dzxiqpjYHK1aZDHJGQmM9ahe2zk+lbU5WZlOOhWZKjKV1nOddYTPLpptjztbcB2NTBXibaSUOOma4IWt+h2y3/Uj8rmlEdbJmLQpTjpTNlNCYnl00x1RI0x00x4oARd6tmPIPtW1o+uf2fGd+GORlcdffNZVaaqRt1NKc+R36HQxWsWoqbmGQ/MMkg4rL1bSdi5UV5fM4ys9LHfZNXXU599Lkd+FNMbSzGPmHNb85lyFaS32HgUx8pGcqK2g72M5aGY8fPSomSvRRwndafZfYtRCzL8rHFaPiPTTHKlxHGEjKhTj1ryKU/wB4uzR6dSPuPujF2YIzTxHxXamtuxyNPfuIY+KYY6okDHg4pHQIMsQKLhYhV0dtq8mr6aQ8loZRy390DNZVKqgr92aQpczKcd8+nXefLHAwVI6028nt7mTzIY/KJ5IB4qI3UuZO6fxIuSTjy21WzLmjXs9rKFidgM/dzxXTJeRECC5ZN5XPWscVTTlePxM0oS0s9kUriaIEiIKAPzrFup/3uBzmopU3fUqc0isTEQWftVWZ0dPlWuqNNr0RhKafqzOlh6mq7x12RZytHqssMcwSfy0wwyDuxRq2oCew8gxjdx1HT3rx6Uby9GenUdkc/wCSpPzdaV4WVeFJru226nLv8iFVc/eXFKYsCqi7omSIjHzS3EKSRZBJbHNOWwRMp4WjO/O0Z4NWUubuGParnafSsXFS0ZonYRo/Pwzcmk8gL0FbQgkjOUncfFK9sSU4JpkkzO+7Jz9atRV7mbk7WHpczAcOT9aUqzgu3Ud6lxSd1oylJvRkMgDZJJzVSTK9KqKJbIGJqJlzWiViG7nfW1/ZK8XJUDqT0q9q08V2sRiL5HAG35SD3Bryaalzps9KduWyKt1pjWoXzG2uRnkcCs+8ee2YKJUbIzx0Iq/bXemiRPs7IY15Ey7m+TA5BrPuNUDIyCMDnhs81rz3SsZ8tmXbFDe2DTKVzHwyk8n6Vl3944Zo04A7jvT9pp5oOTX1Mp5GVsnmtG21aEQKkikFRj604SFKJOmpWrHAYr9RUjMGXKcg9xW0WmYyTREwNN281qZkqphQRwacCMYPHvUPUpCPGhXORmqU0fNEXqEkV2j9qjKVoQa+GAALE47VPDezRYUOdo7V5CkelY0pb+eayOJt4PG1uSKxpEkQkkmp0T9StX8hnm5GCM1GUBzVXsIj+deFYge1NMTueuapyJURr2jMvTmqclq4PK4ohMJRIhGwNadgLolUjDMvcVtz217GfLc2PsuSQQdw7Uw2pU/MCK6FU6eWhg4afmWLeKFkZJcg9mFRzac8MSyMRhumKnns7PZvQOS6utLblaRMLyR9KhkhVVBDZzV21TFeysVXWoiK1MjttV8O/YWyXVgegFZRsTu4FeHdp2e63PWSvqupZtrbadpHFPnst4xgVDlqUkUX03ax7VEbNd3ByapSbFYDYKw4PPpTv7LdT0wRVq703J0XkBtlU7Sy7qje1yMMtJpoaaZWbTCZOB+FdVo+n/ZrRXaEh/pwacptxEo2ZZfRBLmQNskY8g1lXmm3VsS4IZaaxDvZ9NifZK35mUZbp7odD6jGK3jcotogmgUrWsp3tZ2sTGO+nqZr3Flco6JEEdc7eetLDoElxEH81Vz0FbQrOEby9530MZUlJ+7ppqOOgRxDMrqcdumaqz6Xa55YJnphqaxE5PRadgdGKWr17nd+cl4VFzGHAq0NEspRuRNp9K5vYxm3e6b2ZvzuK027CroNsPvLz6iql7oICFkOQO1RPCuMbp3a3Q41ruzWj2MG604xZJrInQoSVHPrXPB3NZEYlm6bM0gup0+SQttPXmt42W25DuRTW7ht6qXX1qxZSSSttZcqPWrjJPfXuiWrbGgFiADHBxW9p1z5dv8AvW3J2B7VbUeXuQnK/kM+0SyTt5GSg/ic8VUv7xpodrDn26Gs5wj0+LqXGT67dDFWLEhfkGo5nklyrE4qlC9vwJcrFRbJVl3GtO1njhTqQR61u4StYyU1civ7sSLtAJ981kSLnPJrelHlRhVlzM7yLTdTtJuu9Qe3NdBbGUorMFJxz2NcFPnUrWO2XK4lsdKCARg13bmBSurCGU4aMtn0qjJ4Xt3YnP0GK4pYbmk+X3bGyq2WvvFKTw5IpIRAR61Fc+Gttvvfn1GOlYeynHVq1uprzxfzKcCW1mdroXU8YIqQR2KA7AxPUgDGKiz3TKutjPnjic74jtB9TzT4p58Bc7yOm6tItrfoQ0mWEubtZf367l7DtUqq1w24gKg6kDpW0FFrm7Gc207dynKqqzAoOehFVmhLdFJ/CumKtuYN9gGnzuPlibmoXs5VJBXkH1qlVjtdEezlvYimtJEXLow/CqErIDWkZp7WZEotbnrsTkjrmphz1rGDutdToloxaK0EMkU9VGSKRDIQd4A9MVm+ZS0+F7selvPoNDuHw3T2oJWUlWH50r3Vn1HtqjG1LSmVS6DdzxxWQ+nTSTcghjXBKPs3Z/I6IvmV/vK7aWYptsp2jua0LG3tllLQZkK8dO9C95227g9FfcmuFnnUrtyF9BUthHhfLkjO0n14zXToo2WhiruV2JqFtFGNyxoSPUVztzrdzBJhdoVewFZJ8zs3dLY0a5dVu9yCTxLKUPyDd2NZE+tXDyF84J74rSMEiJSbKFxqFxMpDyuQe2azpN3dj+dbRlbYzkr7nvCJkYxsP95eDUqxyA584t7EVnTi+j5fLoaSa66+ZOM45orqMgooAYwqNhis5DQ0yMBio2Zm7ZrNu+5VrDNizPsdFI9CKjNrDCuEiCZ6kcVlKEd7fMtSe34DY2jV8YKknvzTLqUQcs+PwqJuyuVHU5TWtVeaX5coq/dGaxpLxpUw4zjvRFKwSepAF85SUGcdRVeaJh/DiqvZ2JsZ86sDz0qBo2xu/hq0yLHvy9KeK2pkvcdRWogpM0AIaYwqJAhNq1FcPKoHlIHHesZNqPu6vsWtXrou5HuK5YLzjjNZ1/c3YiIUZX+8vauec36LqbRivV9DNivriYlWOdo6HmrxleWIBgDx3HSpaugvZmDqFuWYgwKSPQVlsjxIym3BUgjmoXa+xT7lSOzd3PkAq3YZpby8vVASeNendBzWukt+nUz22Jo7S2v4A3lFGxzg1Rm0l4m+UMVPqKlSa03Q2k9T/9n4qqwQ2C6FUcJKhVwpbQ1vCsihOUlK0km1lS0VoSE2qiF4TrpDJE0aZJK5EgBF7pQGeoyWHrHyLxlrwklpeaZbWWmyFkkIa43/2P/bAEMAAgEBAQEBAgEBAQICAgICBAMCAgICBQQEAwQGBQYGBgUGBgYHCQgGBwkHBgYICwgJCgoKCgoGCAsMCwoMCQoKCv/bAEMBAgICAgICBQMDBQoHBgcKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCv/AABEIAIAAgAMBIgACEQEDEQH/xAAeAAACAwEAAwEBAAAAAAAAAAAGBwQFCAMBAgkACv/EADcQAAEDAwMDAgUDAgYCAwAAAAECAwQFBhEAEiEHMUETUQgiMmFxFIGRFaEjQlKxwdEW8ReCov/EABsBAAICAwEAAAAAAAAAAAAAAAUGAwQBAgcA/8QAMREAAgEDAwMCBQMDBQAAAAAAAQIDAAQRBRIhMUFRE3EiYYGRwaHR4QYU8BUjMnKx/9oADAMBAAIRAxEAPwDNEamJCR8v9tT4dJ3Zwn+2rSHStzaVBvOrSDShnBTpvDYpbIBqsi0QKRn0+QO2uwpJQQCjRFEpR8D+2uj1LIXjb/bWwfmtNvFDqaWE/LsHfXZFNB/y6uVU75uUjj7a6NwMfMEfjWd3Fa0f/DB0mtK7KpIum8KgUxqQ+0pmE2EqMlzOQFA/5MgZ/J1q2L1glUxsPtIbbitNpW80EgbwSO+PGsWWjUqhRZy/0Tqkh1OFgH78aaKLzm0i28SnlLddYwk+wGdJH9QafJd3QLtkdh4802aNeRwWxCjBHU+aA/iosex//ktysdPnN8SpAOymM/M1IUo7/wD6k8jS8uTpxPthCJL3yuJSFKGOwPY50wavS7gnU3+vro7i4QXkyA3naoc86FrhnVGqpQl1SvTI5QVZzycHR6zkmiiSMvkLwSevtQe7WJ5HcLyeRS/q0BHqLc9NIKjyB50Pz6cEkkj+2j2qUlDRWfrJSQEgdjqqRbKKkVMJe2uBO5KSngn20SW9t1OC1DjaTsMhaBKhBCWt23A841QVGnBaiQ3n86O67TGWigR1bsg7hjkHPnVFNiJSgpIyc8DRBDxVRhjigmVAAP041CcaW2rcgYI9tE82n5PCedVkqAUkgJ1uQDUXfFaZplIUMsqb2kHke2rGNSylf0g8+2j2rWvRZtbjvxXY7EV14tuymdxzknCiD9hnge+oU+110+WtoLS4hKylDiBwoe/+2gkVysgB80akhZCQao4lMCk528jXRykKJ3bfxq8jUopABT31KXSRn6NS7sVFjihNVM+Y5T24zr1FPIVt26I3aUoEkA9+2uCqaUuDKdShs1oQM0bVvpPAtizaDUKLKVIVUYaZcxTrQSpl4jBQPOE/7k6rK1QUU213PUmJVLeWG4zTSgoff8Ht/Op1239WbjjNqqMgKDLKW0hCQkAJAHYceNC8aprVNbW+nKErG7nxnnGlyG3vJcvIckHP8f4KNyz20QCxjqP4rlFq98KoZs5ptxmKuQQ4kZBK/PPtjx21U3NbopREMhKlgfOQex9taAhdK3uofT7/AMo6eUh2PBElXqOyn0bFKT9XJOQRuHccg6BKn0RvByUUyqI+pxbZWnCchSQcZyOMZxzqs97E5IwFweR3z86nS0dFByWyOD2x8qULduuOOfIwVcZOBquqaEUV9t1EMBQz3HjTz6c9OpUibLl1aKGIsMelIekfKncoHAB8nj9tK/qfDpiqu9Hp3KWyQCR3++q7XStcel4FSiAiLf5pTVmEhcl1aOQok8e+h2bTVBZJGD99HAYnQZKxCYSXHRt3LQFAZ+x17XBbjT0VpLURKNqcFwJ5Ufvpms9VUuEfvQC609gpZaWMqAcnjzxqslQwBx+2jGr0ZyI6WHmsKx/OqaXTu4KfxjxpgBDDNBDuU1t2HUKReHSW0yqB6D9NEhh+Q0jIWvcFBC/bgkhX3I8al1mQ5ULdj0gUeKw2zIW6hbKDuJICeSSf9I0c/Bn0Pi3xcL1o1iSmP6chKz6qcjaPlPB78Ej99D9etp63K1OtySfUMSU4zuAwCUqIz++Nc70q8huB6SHLJz9yaeNQt3hbe3Rhj7AUJMUc8fJru5S0+n9HI99EcOkFxO5ScY9hr2k0hIbPy+PbTCX3UEA2mg1ym7gfl51Hk0rCdwbOilVLUkkFGvC6SVEkI/IOrAkAqBlNBbkJQQQnODxqK7TFIPKNGTtFZS4d+AAMnOvU2dPqEN6bAhuuMxwPWdbbJSjPbJ8aw9xFEMk4FeSOSQ4UZqNY/V26LLpj1qR5CjT5K8uhP1oJKclJJ4+ka2DZLVgdROlbVDtKII9wohsKeDxG8Mn/AD4BI2naPPdWsxdOennSm511K27kulcCqlgKpUpxQ9FSwPpV7A++ovTq+Lw6IdUGJcSWmQuG56DjbUrc082T9IUONvn/AI0rana2msB1tjtlX4vG79x2/wDaYLO4udM2mcZjbjzinj1f6PXNEtfDtIYjts8+nETj1FEY3qz3JwNZJvGw566u4n0FbiTu419Ird6o2r18oaWnIiYr8mKlT0dXdteSCArGCMAY/wCNKq8ehtl2tMcl1LY8+SpSGkjsOcE/9aRrbULm0maKZfiHamiW1huI1dDxWGHOmU9tkPyIpSM5STqGKHBTIEea2VJB5GtFXzCob812AkIbUjgADHGgWo9OY7Sf1jrjYDhJQpRxxpktbidjlxig08MSjC81nbqPSKe3Wj/Twop9IbwrsFew0HzaeE8lPfTav+22WqissELUSd2DxjQRVKQGx8qPyddMsJA1qgz2pDvEK3LH519dunnRiPZfXiDc8OoxUU1x8IdUy6NqwrIBx3wSM6B/jNsG2aZ1fdlW5LbWJ0Rtx5pAyW1425J7HIAOmjYxrN8yqTb9UoEanKXT0h+ey8lTrxGcKScZRn2PnzpWdXKVKYvqo0559+U7EfLSJMiOW3HAnspSTnx57Ec65F/TyYuid3IGDjx710nV2zAo28Z/X2pVU+2JMJrZIVk9xrg6xDkLWww8lS0n5kA8jRo7NtiAwpF0SVNEK+YIQdwGq9u16ImOzWqO8l1qWne24MHI/wCD9jpvhugGEakEDrzS/Lb7gXYYJ+VCS6c5HUHkJ+dJyCR2OudJpEya86zGirce27m/TTnGOSSPbV7dM2FRkw0uOMqEuQWfkeSVIUMd0jkdxqM4HqK8qR6oZ9MEOlRxgeQdXBcJIp2HmqZt3jcFhxShvufX6ZWQuS84SlZJaSOMZ9tMzpz8RVmUmy5do120UuNPJBSyklG5eACSR3yB2++ll1F6rW69WZKItHTIUUFDD7rpGxefqwO478atrNtyFeVoR6o84gPeotC1NEDJB4PbQie3W/X02PGc9aKRTf2R3gVUXJRH59xuVSgRzGZcXuQ2CcIB8DXWHClMOIdlLKlA5yfHPfRk1bbkOElp9e5aBtzjwO2qmpNMxspTjPuPGjVnZpGB5FCLq7eQkY4o+HXyRYtowaBY4ALMlt5ySpeVhSQNwPH0nAI9hka6TPiakXWt2Rcqn23HUkrDaApJXwMjz7/zpRyWSpzcPOplOghLaHZLSi2VYCgNYk0PT2G5kyx79+awurXoOA3HjtVjWqgqq1FdVUVqbWCGyDhQOPOhK6KnV3VoVJdWG0AhAHkaNJUQrpbcVLSAVnd6iOVHuMaFrnp0tpKv1BJUgYIOpLeKFTtA6cVFNNKRknrzQLV5sV1agWjz/mPfQjVYSFLUWxx4zorqsBwun5cA6qJEEkH7edGIY1iHw0NkdpDzWvLB+KW9rXr0OpN1x55tbXpTQtsbkoOAQkqBwQBweccadHTfrT0wrFz1K5ruuWfOcl00x4s2SylTsde0JCl+OEgpBHP2GsvVG0ajCfUw7CIKDjKRqw6eyKjb9cbdMcPNKc2vMujhSc9jri6Tw+myrhdwwSPFdSaNyyk84OaPut/WO1oTkuzG6PFmul8LYrDBO5SMHIVu5UVcfg9u+l1Gvup0+lLRb0v/AA8ENtvEkNk8naNEd4dNl1J1+tNx0oU4srS0Owz4GfGltMo1VgTDGfWpKEqzwO+orW8WIARtgit5oC+d65BoaqIqqpSprkle71crKlHg50fdVevFq31ZdPt+NbyoU+PT249RloUNstaCT6pAAwo55P2Gh1+lSnt7CmS5nJScarUWstThbciFWOT8vYaIJqWcFjyPzVVrME4A4oErdLE1tamV5JOQfY6pqZeN22Sp1mkVd5lLowtKF8HTjh2HBfaSEIBJByPbQ/cnRhLzS5cTJOSSlQ7a2ttYEUmCaxNp5kTIFD1rfEHekScluoTjKaUseo2/yQnzg+NNinTqPdba36FN9cJA9RJGFJJ5wRpNW/02nTa81SGYpLrrwQkbfJONao6f/C3UunPTxd5Sn1LefdQlUb0+R3IP8aY7bW0jnRC3/LigdxpfqRMwHSl2/RH23Ni2SD7EauaRa1RlUaRLjxS4iMAp7YeQCcZx5AP8Z0aVyg0RgNvSZxafWfodSBzjjj+PxrzRK43aFX/Rwq9CccqLKmlNMvhRJIKcKT7j799GG1ZJIvhI3ePahY0x1k+LO3zS+juvtOBpvCcqHJAONV931CVP+R2GhWVY3oRjb/Gn51R6ET0Uin1i0LUHomIgyW2RvWF4PJH1DPck+4xxxpS3ZR61Zlddi16gNtnaU+m4nKT9xrW3vYL0BoSN3jIzxWJbSazOJQdv1xSlrFLbSokg5OqWRBSXDuIH50dVKmVCrOLMOEpz8J7aoa9Z1w0Vaf6tRZLBcA9NLjJG7PI/9aPRyDAVjzQhkJOQOK+lfxU/DzTVXM2enFkf4D6C4+7FbKxu85OcD8AaTUH4erjaeLrNGcSsKwpBbP8AbWtOiV5zKnVG00SptyUrOFpS8FA/YjPGnW3QrdrITOcpLaXQQTubwQR7++uKLok12zehIBz0I4x8iD+mK6h/qKQKokQnjrnmsCu9MJ8ajpZqNLWktpwoKTpe3TZtDZlrUI+1e3JCm+M6+md1dN7VuuCqPPpTW8NkNrQkAg447ayz1t6Ff0FMh5qlrKjnZhPnGhGqaZe6RIDL8St0I/Pir9nfW98pAGCOx/FZFbpkB2oKQ5BbbU2rAUrhK/tqxj2pa8qQp+tPMw1hISyMEpd57HGcHnPtgak3h0/uKbP/AEkeI6CFH6UEYOqef0lvNcb1XZDoWk7kJUrnOtreSHgsRXnVyOBXpd67Jst8xKdHMtfqAKLY+VQ8lKh3/OuUe2oVxRjPpAzv5LDn1t/Y++ulF6e1y9YZtp9paKgw5hlwpJ9XOePznU/p70tvqgXO8K3EfZEMFBTggLXgkDH7dtEi9hM2w4WqoFzGu5cmudk9B4NWvmImcoRGluBTkoJ4SnI5/OtnMdO2rdZgVKt1mNJgtsJERQQPTkYCRtxyO2SSeTu1nqk3TETV4dKVFTGUtwpkGQsJSnHPCjxp41S9alWbWVY1syI7UVhLf6mXJeAbYHOTvP8AqHAAz286llsrV1TEmfwKhW5uFZspj8mqjq58PfTe6KC7Vo8KNGU2hS1ORlggr5OMDkcax3UulMFfUVuO5MUhppe5DxPbHOONa2u2NVKBSlMUCVNkMuR0plPvpAaWvn6M4OPzpL1C3pcOovOymwXSFbVBOdufI/71pY288UpEDllPT81m5nieMGVQDUTqj1OrNm2221bF3PrdRGLLxaePJ5899DvTLqJROq9VpznVGC++mG2WnGwCQ8rOAT5z7/jXpUbcW+46mpI3kqyk9+NelvvtWe4h2nx0ZQ4CpJT3HnTFp2n3CpvHXnnoaDXt/AW2k8ccdRTerNsdGbepiq7SbPZSQz6qmxFUSkHt4IHP99KK7OtdlxnltsUKS4VEpfadOAMdsfcHVldvVKtVOkriQ3VRy4r/ABdijhQHYY8aUldil1TinkBSl87jotpmj78tdkk/9iaGX+rCMhbYAD2FfTe1PgzqHT+7UXJatwF6M1IC22ivDm0HI5Hn99Puh0+RTssKqLzzeMpTJBKk/bJ1CtaWzMbJizUOBBIWE5BB/BAP76vmySnn++hul6faxH14iefnkfT5e+aLXl1O/wDtv2+VedVdx04TlMtoajFS1FCvXZ3ZSe+PY41aaj1GK7LjlEd703ByheOx0VuohNAVxmqcTbJAaD698P3TisQZDDVDbZfeOQ+ngpP/AFoJY+Du3xUkzKrLalsDOWcFOD+f402Y9MqzVLdaqNS9V8kltxJIIGOBqPGl1OBGcDzO9RPClL57HQKXR9JkZXaDZx24+4HFEEvrxAVWTPv+M1k7qf03c6UXG5Kt+2W3S0slmSpsgd+/PfA/31VT+rw5XV7Tgxqi9HLzsh5IWXMA4wk8Jz/61qfqf0ypfUSkqnMtgzWo69iSTySOBrOVT+Fy8H6k2xVqTIbS4fmf2ZShOlG+0xrOUqyZU9CBnj+KN214J1BBwR1FI+5axbN0SRL9L0pTqgXGkNYQhWPA0QWv0pvrqJRAqgz5amow/wAJv1fkGMnsfHJ0Vv8ASGj9La+5Vbzt+XLisglpLUc7XecABXj8nTHoTFTdsaIbcguUlh0BSWW1J3ZcAyFecD/nWbRTI/pxnbjz+1YuJPTTe4z7UtbWoF2XPOYtepy1L/TIUpwOOhKUJQMq559j/Oqu+qXW4tYcRS6bMQzKQENMrQcqTjgcDkeR9tN+2enl4Wncypj8OO+AMu5SpaCnIzyPOrvrrU6bS7f/AFKKm1FfWgpSoqSTvxnA9iNMM+orZlSoDADH17mg8Nm90DklST+nYVmdfQq/6q4hX9CDKXRu3PvISEjPcjOf7Z1X3T0BlW/SHKtU7jhD0nQhxDIUoJ9yTjxnwNBV/dYep9r3K8+xXpYCuEoWtQBTnjH2Ol31P+IPqddDCI8utO7UIx6bR2p/cDv++rKanqbspVlA9v3qBtPsVBDBif8APFMWtWPSqdTnahIuultpwfSbmv8ApKUARhQye2Of20lbs6o2bDkriqrsJWxW0rbVuSr99ANzXLXZ29dSlur+XlS3CdLyvRW1rWsOg55I76MWupyoT6jbvpihtxp8LD4Bj61/RJHoRq8ZmNWFvJWyrcxIjultxP7juNXdEoJouRFqT7rSvqTJXuOffOvaIT6YBJOBxnU9ogpwBjVbTrSDAkxyMc9/5q7NcSOSvbxXtr9r9r920ZqrXhYBSQdQJjQIJx+dTVup7ajSNqknPtqCcAx1lTg5qllPvxcltwj8agSnqpIQSEuqB7nB51dqYjlRLo75BP2xquu+ZckWnoNqw0StqgH2lOYUUeQPzoHM/pRM7E4HYDJ+1EEw7hRxnueB96rabFcqrkmPJa9UNoBLK+x+bng9+NU9woj0+Utb1vtObAMteiR6ae+5I8du+plWqFah0t5VKbEV1xW4uuIO5IA4Bz986z71mvbqpRbmTUaqX429sNhyO4r03BnIWOfIxn8aA3N9CsigDnyen3olFayFDk0665W4Eq1v69HlyC00raWmlBSkKzwSPtwceQdYw+L3rDWLhqggJQ41FiI2RcnBWc/MtQAABJ8eO2tAWXcl2/p3WX3S4pwpVuWySl3I/wD1pQ9erfrM2c+0i3I8sFBcQtMTkI7c7e3PvoZNcPHcCQjj371aiCPGUB5rLNfviqyKYiTU2VrbQdiXHBnIz21CqNq1WpwUzaPDMhtxsLCmkZwD747aOLwgXNHt522avZjQiLWHEEp+dsDcBt9uSM/jVFRLZ6vWBSZF2dNHZSIzzKm5jbRStSRzwUkHgZznHfVxLkyLxgH9DVdo1j6nIpK31QaoylfqMEEDCgBoHl0OU7HVUm2VpS3wpvGc8d9ak6WVGL1IdnW51Ht6NMmuO+ozMGGHMEYKSBhJAPIOO5OfGqC//h1doNVcnUOnThGUopKS0HAoc9iO/wDHjUqak0bGNxz+lQtbK3xrX//Z",this.emptyImage=new Image,this.emptyImage.onload=function(){a.samplers.empty=a.gl.createTexture(),a.bindTexture(a.samplers.empty,a.emptyImage,1,1)},this.emptyImage.src="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs="}return r(u,[{key:"bindTexture",value:function(a,o,h,f){if(this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,h,f,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var p=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,p)}}},{key:"loadExtraImages",value:function(a){var o=this;Object.keys(a).forEach(function(h){var f=a[h],p=f.data,m=f.width,v=f.height;if(!o.samplers[h]){var g=new Image;g.onload=function(){o.samplers[h]=o.gl.createTexture(),o.bindTexture(o.samplers[h],g,m,v)},g.src=p}})}},{key:"getTexture",value:function(a){var o=this.samplers[a];return o||this.samplers.clouds2}}]),u})()}),"./src/index.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return h});var n=e("./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js"),s=e.n(n),r=e("./src/presetBase.js"),l=e.n(r),u=e("./src/visualizer.js");function c(f,p){if(!(f instanceof p))throw new TypeError("Cannot call a class as a function")}function a(f,p){for(var m=0;m<p.length;m++){var v=p[m];v.enumerable=v.enumerable||!1,v.configurable=!0,"value"in v&&(v.writable=!0),Object.defineProperty(f,v.key,v)}}function o(f,p,m){return p&&a(f.prototype,p),m&&a(f,m),f}var h=(function(){function f(){c(this,f)}return o(f,null,[{key:"createVisualizer",value:function(m,v,g){return new u.default(m,v,g)}}]),f})()}),"./src/noise/noise.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.gl=c,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.noiseTexLQ=this.gl.createTexture(),this.noiseTexLQLite=this.gl.createTexture(),this.noiseTexMQ=this.gl.createTexture(),this.noiseTexHQ=this.gl.createTexture(),this.noiseTexVolLQ=this.gl.createTexture(),this.noiseTexVolHQ=this.gl.createTexture(),this.nTexArrLQ=u.createNoiseTex(256,1),this.nTexArrLQLite=u.createNoiseTex(32,1),this.nTexArrMQ=u.createNoiseTex(256,4),this.nTexArrHQ=u.createNoiseTex(256,8),this.nTexArrVolLQ=u.createNoiseVolTex(32,1),this.nTexArrVolHQ=u.createNoiseVolTex(32,4),this.bindTexture(this.noiseTexLQ,this.nTexArrLQ,256,256),this.bindTexture(this.noiseTexLQLite,this.nTexArrLQLite,32,32),this.bindTexture(this.noiseTexMQ,this.nTexArrMQ,256,256),this.bindTexture(this.noiseTexHQ,this.nTexArrHQ,256,256),this.bindTexture3D(this.noiseTexVolLQ,this.nTexArrVolLQ,32,32,32),this.bindTexture3D(this.noiseTexVolHQ,this.nTexArrVolHQ,32,32,32),this.noiseTexPointLQ=this.gl.createSampler(),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_MIN_FILTER,c.NEAREST_MIPMAP_NEAREST),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_MAG_FILTER,c.NEAREST),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_WRAP_S,c.REPEAT),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_WRAP_T,c.REPEAT)}return r(u,[{key:"bindTexture",value:function(a,o,h,f){if(this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,h,f,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var p=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,p)}}},{key:"bindTexture3D",value:function(a,o,h,f,p){if(this.gl.bindTexture(this.gl.TEXTURE_3D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage3D(this.gl.TEXTURE_3D,0,this.gl.RGBA,h,f,p,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_3D),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_R,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var m=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_3D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,m)}}}],[{key:"fCubicInterpolate",value:function(a,o,h,f,p){var m=p*p,v=p*m,g=f-h-a+o,d=a-o-g,x=h-a,M=o;return g*v+d*m+x*p+M}},{key:"dwCubicInterpolate",value:function(a,o,h,f,p){for(var m=[],v=0;v<4;v++){var g=u.fCubicInterpolate(a[v]/255,o[v]/255,h[v]/255,f[v]/255,p);g=Math.clamp(g,0,1),m[v]=g*255}return m}},{key:"createNoiseVolTex",value:function(a,o){for(var h=a*a*a,f=new Uint8Array(h*4),p=o>1?216:256,m=p*.5,v=0;v<h;v++)f[v*4+0]=Math.floor(Math.random()*p+m),f[v*4+1]=Math.floor(Math.random()*p+m),f[v*4+2]=Math.floor(Math.random()*p+m),f[v*4+3]=Math.floor(Math.random()*p+m);var g=a*a,d=a;if(o>1){for(var x=0;x<a;x+=o)for(var M=0;M<a;M+=o)for(var A=0;A<a;A++)if(A%o!==0){for(var S=Math.floor(A/o)*o+a,y=x*g+M*d,_=[],T=[],N=[],R=[],U=0;U<4;U++)_[U]=f[y*4+(S-o)%a*4+U],T[U]=f[y*4+S%a*4+U],N[U]=f[y*4+(S+o)%a*4+U],R[U]=f[y*4+(S+o*2)%a*4+U];for(var L=A%o/o,E=u.dwCubicInterpolate(_,T,N,R,L),C=0;C<4;C++){var D=A*4+C;f[x*g*4+M*d*4+D]=E[C]}}for(var z=0;z<a;z+=o)for(var I=0;I<a;I++)for(var O=0;O<a;O++)if(O%o!==0){for(var F=Math.floor(O/o)*o+a,H=z*g,$=[],st=[],yt=[],q=[],tt=0;tt<4;tt++){var at=I*4+H*4+tt;$[tt]=f[(F-o)%a*d*4+at],st[tt]=f[F%a*d*4+at],yt[tt]=f[(F+o)%a*d*4+at],q[tt]=f[(F+o*2)%a*d*4+at]}for(var bt=O%o/o,ot=u.dwCubicInterpolate($,st,yt,q,bt),xt=0;xt<4;xt++){var Ft=I*4+H*4+xt;f[O*d*4+Ft]=ot[xt]}}for(var rt=0;rt<a;rt++)for(var St=0;St<a;St++)for(var Gt=0;Gt<a;Gt++)if(Gt%o!==0){for(var Dt=St*d,jt=Math.floor(Gt/o)*o+a,Ut=[],$t=[],Yt=[],xe=[],Zt=0;Zt<4;Zt++){var de=rt*4+Dt*4+Zt;Ut[Zt]=f[(jt-o)%a*g*4+de],$t[Zt]=f[jt%a*g*4+de],Yt[Zt]=f[(jt+o)%a*g*4+de],xe[Zt]=f[(jt+o*2)%a*g*4+de]}for(var ce=St%o/o,ge=u.dwCubicInterpolate(Ut,$t,Yt,xe,ce),G=0;G<4;G++){var Ee=rt*4+Dt*4+G;f[Gt*g*4+Ee]=ge[G]}}}return f}},{key:"createNoiseTex",value:function(a,o){for(var h=a*a,f=new Uint8Array(h*4),p=o>1?216:256,m=p*.5,v=0;v<h;v++)f[v*4+0]=Math.floor(Math.random()*p+m),f[v*4+1]=Math.floor(Math.random()*p+m),f[v*4+2]=Math.floor(Math.random()*p+m),f[v*4+3]=Math.floor(Math.random()*p+m);if(o>1){for(var g=0;g<a;g+=o)for(var d=0;d<a;d++)if(d%o!==0){for(var x=Math.floor(d/o)*o+a,M=g*a,A=[],S=[],y=[],_=[],T=0;T<4;T++)A[T]=f[M*4+(x-o)%a*4+T],S[T]=f[M*4+x%a*4+T],y[T]=f[M*4+(x+o)%a*4+T],_[T]=f[M*4+(x+o*2)%a*4+T];for(var N=d%o/o,R=u.dwCubicInterpolate(A,S,y,_,N),U=0;U<4;U++)f[g*a*4+d*4+U]=R[U]}for(var L=0;L<a;L++)for(var E=0;E<a;E++)if(E%o!==0){for(var C=Math.floor(E/o)*o+a,D=[],z=[],I=[],O=[],F=0;F<4;F++)D[F]=f[(C-o)%a*a*4+L*4+F],z[F]=f[C%a*a*4+L*4+F],I[F]=f[(C+o)%a*a*4+L*4+F],O[F]=f[(C+o*2)%a*a*4+L*4+F];for(var H=E%o/o,$=u.dwCubicInterpolate(D,z,I,O,H),st=0;st<4;st++)f[E*a*4+L*4+st]=$[st]}}return f}}]),u})()}),"./src/presetBase.js":(function(i,t){var e=1e-5;window.sqr=function(r){return r*r},window.sqrt=function(r){return Math.sqrt(Math.abs(r))},window.log10=function(r){return Math.log(r)*Math.LOG10E},window.sign=function(r){return r>0?1:r<0?-1:0},window.rand=function(r){var l=Math.floor(r);return l<1?Math.random():Math.random()*l},window.randint=function(r){return Math.floor(rand(r))},window.bnot=function(r){return Math.abs(r)<e?1:0};function n(s){return isFinite(s)&&!isNaN(s)}window.pow=function(r,l){var u=Math.pow(r,l);return n(u)?u:0},window.div=function(r,l){return l===0?0:r/l},window.mod=function(r,l){if(l===0)return 0;var u=Math.floor(r)%Math.floor(l);return u},window.bitor=function(r,l){var u=Math.floor(r)|Math.floor(l);return u},window.bitand=function(r,l){var u=Math.floor(r)&Math.floor(l);return u},window.sigmoid=function(r,l){var u=1+Math.exp(-r*l);return Math.abs(u)>e?1/u:0},window.bor=function(r,l){return Math.abs(r)>e||Math.abs(l)>e?1:0},window.band=function(r,l){return Math.abs(r)>e&&Math.abs(l)>e?1:0},window.equal=function(r,l){return Math.abs(r-l)<e?1:0},window.above=function(r,l){return r>l?1:0},window.below=function(r,l){return r<l?1:0},window.ifcond=function(r,l,u){return Math.abs(r)>e?l:u},window.memcpy=function(r,l,u,c){var a=l,o=u,h=c;return o<0&&(h+=o,a-=o,o=0),a<0&&(h+=a,o-=a,a=0),h>0&&r.copyWithin(a,o,h),l}}),"./src/rendering/blendPattern.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.mesh_width=c.mesh_width,this.mesh_height=c.mesh_height,this.aspectx=c.aspectx,this.aspecty=c.aspecty,this.vertInfoA=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.vertInfoC=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.createBlendPattern()}return r(u,[{key:"updateGlobals",value:function(a){var o=this.mesh_width,h=this.mesh_height;this.mesh_width=a.mesh_width,this.mesh_height=a.mesh_height,this.aspectx=a.aspectx,this.aspecty=a.aspecty,(this.mesh_width!==o||this.mesh_height!==h)&&(this.vertInfoA=u.resizeMatrixValues(this.vertInfoA,o,h,this.mesh_width,this.mesh_height),this.vertInfoC=u.resizeMatrixValues(this.vertInfoC,o,h,this.mesh_width,this.mesh_height))}},{key:"genPlasma",value:function(a,o,h,f,p){var m=Math.floor((a+o)/2),v=Math.floor((h+f)/2),g=this.vertInfoC[h*(this.mesh_width+1)+a],d=this.vertInfoC[h*(this.mesh_width+1)+o],x=this.vertInfoC[f*(this.mesh_width+1)+a],M=this.vertInfoC[f*(this.mesh_width+1)+o];f-h>=2&&(a===0&&(this.vertInfoC[v*(this.mesh_width+1)+a]=.5*(g+x)+(Math.random()*2-1)*p*this.aspecty),this.vertInfoC[v*(this.mesh_width+1)+o]=.5*(d+M)+(Math.random()*2-1)*p*this.aspecty),o-a>=2&&(h===0&&(this.vertInfoC[h*(this.mesh_width+1)+m]=.5*(g+d)+(Math.random()*2-1)*p*this.aspectx),this.vertInfoC[f*(this.mesh_width+1)+m]=.5*(x+M)+(Math.random()*2-1)*p*this.aspectx),f-h>=2&&o-a>=2&&(g=this.vertInfoC[v*(this.mesh_width+1)+a],d=this.vertInfoC[v*(this.mesh_width+1)+o],x=this.vertInfoC[h*(this.mesh_width+1)+m],M=this.vertInfoC[f*(this.mesh_width+1)+m],this.vertInfoC[v*(this.mesh_width+1)+m]=.25*(x+M+g+d)+(Math.random()*2-1)*p,this.genPlasma(a,m,h,v,p*.5),this.genPlasma(m,o,h,v,p*.5),this.genPlasma(a,m,v,f,p*.5),this.genPlasma(m,o,v,f,p*.5))}},{key:"createBlendPattern",value:function(){var a=1+Math.floor(Math.random()*3);if(a===0)for(var o=0,h=0;h<=this.mesh_height;h++)for(var f=0;f<=this.mesh_width;f++)this.vertInfoA[o]=1,this.vertInfoC[o]=0,o+=1;else if(a===1)for(var p=Math.random()*6.28,m=Math.cos(p),v=Math.sin(p),g=.1+.2*Math.random(),d=1/g,x=0,M=0;M<=this.mesh_height;M++)for(var A=M/this.mesh_height*this.aspecty,S=0;S<=this.mesh_width;S++){var y=S/this.mesh_width*this.aspectx,_=(y-.5)*m+(A-.5)*v+.5;_=(_-.5)/Math.sqrt(2)+.5,this.vertInfoA[x]=d*(1+g),this.vertInfoC[x]=-d+d*_,x+=1}else if(a===2){var T=.12+.13*Math.random(),N=1/T;this.vertInfoC[0]=Math.random(),this.vertInfoC[this.mesh_width]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)+this.mesh_width]=Math.random(),this.genPlasma(0,this.mesh_width,0,this.mesh_height,.25);for(var R=this.vertInfoC[0],U=this.vertInfoC[0],L=0,E=0;E<=this.mesh_height;E++)for(var C=0;C<=this.mesh_width;C++)R>this.vertInfoC[L]&&(R=this.vertInfoC[L]),U<this.vertInfoC[L]&&(U=this.vertInfoC[L]),L+=1;var D=1/(U-R);L=0;for(var z=0;z<=this.mesh_height;z++)for(var I=0;I<=this.mesh_width;I++){var O=(this.vertInfoC[L]-R)*D;this.vertInfoA[L]=N*(1+T),this.vertInfoC[L]=-N+N*O,L+=1}}else if(a===3)for(var F=.02+.14*Math.random()+.34*Math.random(),H=1/F,$=Math.floor(Math.random()*2)*2-1,st=0,yt=0;yt<=this.mesh_height;yt++)for(var q=(yt/this.mesh_height-.5)*this.aspecty,tt=0;tt<=this.mesh_width;tt++){var at=(tt/this.mesh_width-.5)*this.aspectx,bt=Math.sqrt(at*at+q*q)*1.41421;$===-1&&(bt=1-bt),this.vertInfoA[st]=H*(1+F),this.vertInfoC[st]=-H+H*bt,st+=1}}}],[{key:"resizeMatrixValues",value:function(a,o,h,f,p){for(var m=new Float32Array((f+1)*(p+1)),v=0,g=0;g<p+1;g++)for(var d=0;d<f+1;d++){var x=d/p,M=g/f;x*=o+1,M*=h+1,x=Math.clamp(x,0,o-1),M=Math.clamp(M,0,h-1);var A=Math.floor(x),S=Math.floor(M),y=x-A,_=M-S,T=a[S*(o+1)+A],N=a[S*(o+1)+(A+1)],R=a[(S+1)*(o+1)+A],U=a[(S+1)*(o+1)+(A+1)];m[v]=T*(1-y)*(1-_)+N*y*(1-_)+R*(1-y)*_+U*y*_,v+=1}return m}}]),u})()}),"./src/rendering/motionVectors/motionVectors.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.maxX=64,this.maxY=48,this.positions=new Float32Array(this.maxX*this.maxY*2*3),this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.positionVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      in vec3 aPos;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color")}},{key:"getMotionDir",value:function(o,h,f){var p=Math.floor(f*this.mesh_height),m=f*this.mesh_height-p,v=Math.floor(h*this.mesh_width),g=h*this.mesh_width-v,d=v+1,x=p+1,M=this.mesh_width+1,A,S;return A=o[(p*M+v)*2+0]*(1-g)*(1-m),S=o[(p*M+v)*2+1]*(1-g)*(1-m),A+=o[(p*M+d)*2+0]*g*(1-m),S+=o[(p*M+d)*2+1]*g*(1-m),A+=o[(x*M+v)*2+0]*(1-g)*m,S+=o[(x*M+v)*2+1]*(1-g)*m,A+=o[(x*M+d)*2+0]*g*m,S+=o[(x*M+d)*2+1]*g*m,[A,1-S]}},{key:"generateMotionVectors",value:function(o,h){var f=o.mv_a,p=Math.floor(o.mv_x),m=Math.floor(o.mv_y);if(f>.001&&p>0&&m>0){var v=o.mv_x-p,g=o.mv_y-m;p>this.maxX&&(p=this.maxX,v=0),m>this.maxY&&(m=this.maxY,g=0);var d=o.mv_dx,x=o.mv_dy,M=o.mv_l,A=1/this.texsizeX;this.numVecVerts=0;for(var S=0;S<m;S++){var y=(S+.25)/(m+g+.25-1);if(y-=x,y>1e-4&&y<.9999)for(var _=0;_<p;_++){var T=(_+.25)/(p+v+.25-1);if(T+=d,T>1e-4&&T<.9999){var N=this.getMotionDir(h,T,y),R=N[0],U=N[1],L=R-T,E=U-y;L*=M,E*=M;var C=Math.sqrt(L*L+E*E);C<A&&C>1e-8?(C=A/C,L*=C,E*=C):(L=A,L=A),R=T+L,U=y+E;var D=2*T-1,z=2*y-1,I=2*R-1,O=2*U-1;this.positions[this.numVecVerts*3+0]=D,this.positions[this.numVecVerts*3+1]=z,this.positions[this.numVecVerts*3+2]=0,this.positions[(this.numVecVerts+1)*3+0]=I,this.positions[(this.numVecVerts+1)*3+1]=O,this.positions[(this.numVecVerts+1)*3+2]=0,this.numVecVerts+=2}}}if(this.numVecVerts>0)return this.color=[o.mv_r,o.mv_g,o.mv_b,f],!0}return!1}},{key:"drawMotionVectors",value:function(o,h){this.generateMotionVectors(o,h)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color),this.gl.lineWidth(1),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.LINES,0,this.numVecVerts))}}]),c})()}),"./src/rendering/renderer.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return R});var n=e("./src/audio/audioLevels.js"),s=e("./src/blankPreset.js"),r=e.n(s),l=e("./src/equations/presetEquationRunner.js"),u=e("./src/rendering/waves/basicWaveform.js"),c=e("./src/rendering/waves/customWaveform.js"),a=e("./src/rendering/shapes/customShape.js"),o=e("./src/rendering/sprites/border.js"),h=e("./src/rendering/sprites/darkenCenter.js"),f=e("./src/rendering/motionVectors/motionVectors.js"),p=e("./src/rendering/shaders/warp.js"),m=e("./src/rendering/shaders/comp.js"),v=e("./src/rendering/shaders/output.js"),g=e("./src/rendering/shaders/resample.js"),d=e("./src/rendering/shaders/blur/blur.js"),x=e("./src/noise/noise.js"),M=e("./src/image/imageTextures.js"),A=e("./src/rendering/text/titleText.js"),S=e("./src/rendering/blendPattern.js"),y=e("./src/utils.js");function _(U,L){if(!(U instanceof L))throw new TypeError("Cannot call a class as a function")}function T(U,L){for(var E=0;E<L.length;E++){var C=L[E];C.enumerable=C.enumerable||!1,C.configurable=!0,"value"in C&&(C.writable=!0),Object.defineProperty(U,C.key,C)}}function N(U,L,E){return L&&T(U.prototype,L),E&&T(U,E),U}var R=(function(){function U(L,E,C){_(this,U),this.gl=L,this.audio=E,this.frameNum=0,this.fps=30,this.time=0,this.presetTime=0,this.lastTime=performance.now(),this.timeHist=[0],this.timeHistMax=120,this.blending=!1,this.blendStartTime=0,this.blendProgress=0,this.blendDuration=0,this.width=C.width||1200,this.height=C.height||900,this.mesh_width=C.meshWidth||48,this.mesh_height=C.meshHeight||36,this.pixelRatio=C.pixelRatio||window.devicePixelRatio||1,this.textureRatio=C.textureRatio||1,this.outputFXAA=C.outputFXAA||!1,this.texsizeX=this.width*this.pixelRatio*this.textureRatio,this.texsizeY=this.height*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=y.default.range(1,33).map(function(I){return"q".concat(I)}),this.ts=y.default.range(1,9).map(function(I){return"t".concat(I)}),this.regs=y.default.range(0,100).map(function(I){return I<10?"reg0".concat(I):"reg".concat(I)}),this.blurRatios=[[.5,.25],[.125,.125],[.0625,.0625]],this.audioLevels=new n.default(this.audio),this.prevFrameBuffer=this.gl.createFramebuffer(),this.targetFrameBuffer=this.gl.createFramebuffer(),this.prevTexture=this.gl.createTexture(),this.targetTexture=this.gl.createTexture(),this.compFrameBuffer=this.gl.createFramebuffer(),this.compTexture=this.gl.createTexture(),this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.targetFrameBuffer,this.targetTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture);var D={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.noise=new x.default(L),this.image=new M.default(L),this.warpShader=new p.default(L,this.noise,this.image,D),this.compShader=new m.default(L,this.noise,this.image,D),this.outputShader=new v.default(L,D),this.prevWarpShader=new p.default(L,this.noise,this.image,D),this.prevCompShader=new m.default(L,this.noise,this.image,D),this.numBlurPasses=0,this.blurShader1=new d.default(0,this.blurRatios,L,D),this.blurShader2=new d.default(1,this.blurRatios,L,D),this.blurShader3=new d.default(2,this.blurRatios,L,D),this.blurTexture1=this.blurShader1.blurVerticalTexture,this.blurTexture2=this.blurShader2.blurVerticalTexture,this.blurTexture3=this.blurShader3.blurVerticalTexture,this.basicWaveform=new u.default(L,D),this.customWaveforms=y.default.range(4).map(function(I){return new c.default(I,L,D)}),this.customShapes=y.default.range(4).map(function(I){return new a.default(I,L,D)}),this.prevCustomWaveforms=y.default.range(4).map(function(I){return new c.default(I,L,D)}),this.prevCustomShapes=y.default.range(4).map(function(I){return new a.default(I,L,D)}),this.darkenCenter=new h.default(L,D),this.innerBorder=new o.default(L,D),this.outerBorder=new o.default(L,D),this.motionVectors=new f.default(L,D),this.titleText=new A.default(L,D),this.blendPattern=new S.default(D),this.resampleShader=new g.default(L),this.supertext={startTime:-1},this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4),this.gl.clearColor(0,0,0,1),this.blankPreset=r.a;var z={frame:0,time:0,fps:45,bass:1,bass_att:1,mid:1,mid_att:1,treb:1,treb_att:1};this.preset=r.a,this.prevPreset=this.preset,this.presetEquationRunner=new l.default(this.preset,z,D),this.prevPresetEquationRunner=new l.default(this.prevPreset,z,D),this.regVars=this.presetEquationRunner.mdVSRegs}return N(U,[{key:"loadPreset",value:function(E,C){this.blendPattern.createBlendPattern(),this.blending=!0,this.blendStartTime=this.time,this.blendDuration=C,this.blendProgress=0,this.prevPresetEquationRunner=this.presetEquationRunner,this.prevPreset=this.preset,this.preset=E,this.preset.baseVals.old_wave_mode=this.prevPreset.baseVals.wave_mode,this.presetTime=this.time;var D={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att},z={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner=new l.default(this.preset,D,z),this.regVars=this.presetEquationRunner.mdVSRegs;var I=this.prevWarpShader;this.prevWarpShader=this.warpShader,this.warpShader=I;var O=this.prevCompShader;this.prevCompShader=this.compShader,this.compShader=O;var F=this.preset.warp.trim(),H=this.preset.comp.trim();this.warpShader.updateShader(F),this.compShader.updateShader(H),F.length===0?this.numBlurPasses=0:this.numBlurPasses=U.getHighestBlur(F),H.length!==0&&(this.numBlurPasses=Math.max(this.numBlurPasses,U.getHighestBlur(H)))}},{key:"loadExtraImages",value:function(E){this.image.loadExtraImages(E)}},{key:"setRendererSize",value:function(E,C,D){var z=this.texsizeX,I=this.texsizeY;if(this.width=E,this.height=C,this.mesh_width=D.meshWidth||this.mesh_width,this.mesh_height=D.meshHeight||this.mesh_height,this.pixelRatio=D.pixelRatio||this.pixelRatio,this.textureRatio=D.textureRatio||this.textureRatio,this.texsizeX=E*this.pixelRatio*this.textureRatio,this.texsizeY=C*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.texsizeX!==z||this.texsizeY!==I){var O=this.gl.createTexture();this.bindFrameBufferTexture(this.targetFrameBuffer,O),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.resampleShader.renderQuadTexture(this.targetTexture),this.targetTexture=O,this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture)}this.updateGlobals(),this.frameNum>0&&this.renderToScreen()}},{key:"setInternalMeshSize",value:function(E,C){this.mesh_width=E,this.mesh_height=C,this.updateGlobals()}},{key:"setOutputAA",value:function(E){this.outputFXAA=E}},{key:"updateGlobals",value:function(){var E={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner.updateGlobals(E),this.prevPresetEquationRunner.updateGlobals(E),this.warpShader.updateGlobals(E),this.prevWarpShader.updateGlobals(E),this.compShader.updateGlobals(E),this.prevCompShader.updateGlobals(E),this.outputShader.updateGlobals(E),this.blurShader1.updateGlobals(E),this.blurShader2.updateGlobals(E),this.blurShader3.updateGlobals(E),this.basicWaveform.updateGlobals(E),this.customWaveforms.forEach(function(C){return C.updateGlobals(E)}),this.customShapes.forEach(function(C){return C.updateGlobals(E)}),this.prevCustomWaveforms.forEach(function(C){return C.updateGlobals(E)}),this.prevCustomShapes.forEach(function(C){return C.updateGlobals(E)}),this.darkenCenter.updateGlobals(E),this.innerBorder.updateGlobals(E),this.outerBorder.updateGlobals(E),this.motionVectors.updateGlobals(E),this.titleText.updateGlobals(E),this.blendPattern.updateGlobals(E),this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4)}},{key:"calcTimeAndFPS",value:function(E){var C;if(E)C=E;else{var D=performance.now();C=(D-this.lastTime)/1e3,(C>1||C<0||this.frame<2)&&(C=1/30),this.lastTime=D}this.time+=1/this.fps,this.blending&&(this.blendProgress=(this.time-this.blendStartTime)/this.blendDuration,this.blendProgress>1&&(this.blending=!1));var z=this.timeHist[this.timeHist.length-1]+C;this.timeHist.push(z),this.timeHist.length>this.timeHistMax&&this.timeHist.shift();var I=this.timeHist.length/(z-this.timeHist[0]);if(Math.abs(I-this.fps)>3&&this.frame>this.timeHistMax)this.fps=I;else{var O=.93;this.fps=O*this.fps+(1-O)*I}}},{key:"runPixelEquations",value:function(E,C,D,z){for(var I=this.mesh_width,O=this.mesh_height,F=I+1,H=O+1,$=this.time*C.warpanimspeed,st=1/C.warpscale,yt=11.68+4*Math.cos($*1.413+10),q=8.77+3*Math.cos($*1.113+7),tt=10.54+3*Math.cos($*1.233+3),at=11.49+4*Math.cos($*.933+5),bt=0/this.texsizeX,ot=0/this.texsizeY,xt=this.aspectx,Ft=this.aspecty,rt=y.default.cloneVars(C),St=0,Gt=0,Dt=0;Dt<H;Dt++)for(var jt=0;jt<F;jt++){var Ut=jt/I*2-1,$t=Dt/O*2-1,Yt=Math.sqrt(Ut*Ut*xt*xt+$t*$t*Ft*Ft);if(D){var xe=void 0;Dt===O/2&&jt===I/2?xe=0:xe=y.default.atan2($t*Ft,Ut*xt),rt.x=Ut*.5*xt+.5,rt.y=$t*-.5*Ft+.5,rt.rad=Yt,rt.ang=xe,rt.zoom=C.zoom,rt.zoomexp=C.zoomexp,rt.rot=C.rot,rt.warp=C.warp,rt.cx=C.cx,rt.cy=C.cy,rt.dx=C.dx,rt.dy=C.dy,rt.sx=C.sx,rt.sy=C.sy,rt=E.pixel_eqs(rt)}var Zt=rt.warp,de=rt.zoom,ce=rt.zoomexp,ge=rt.cx,G=rt.cy,Ee=rt.sx,le=rt.sy,se=rt.dx,ct=rt.dy,re=rt.rot,Lt=Math.pow(de,Math.pow(ce,Yt*2-1)),Et=1/Lt,P=Ut*.5*xt*Et+.5,b=-$t*.5*Ft*Et+.5;P=(P-ge)/Ee+ge,b=(b-G)/le+G,Zt!==0&&(P+=Zt*.0035*Math.sin($*.333+st*(Ut*yt-$t*at)),b+=Zt*.0035*Math.cos($*.375-st*(Ut*tt+$t*q)),P+=Zt*.0035*Math.cos($*.753-st*(Ut*q-$t*tt)),b+=Zt*.0035*Math.sin($*.825+st*(Ut*yt+$t*at)));var W=P-ge,it=b-G,j=Math.cos(re),ut=Math.sin(re);if(P=W*j-it*ut+ge,b=W*ut+it*j+G,P-=se,b-=ct,P=(P-.5)/xt+.5,b=(b-.5)/Ft+.5,P+=bt,b+=ot,!z)this.warpUVs[St]=P,this.warpUVs[St+1]=b,this.warpColor[Gt+0]=1,this.warpColor[Gt+1]=1,this.warpColor[Gt+2]=1,this.warpColor[Gt+3]=1;else{var ht=this.blendPattern.vertInfoA[St/2]*this.blendProgress+this.blendPattern.vertInfoC[St/2];ht=Math.clamp(ht,0,1),this.warpUVs[St]=this.warpUVs[St]*ht+P*(1-ht),this.warpUVs[St+1]=this.warpUVs[St+1]*ht+b*(1-ht),this.warpColor[Gt+0]=1,this.warpColor[Gt+1]=1,this.warpColor[Gt+2]=1,this.warpColor[Gt+3]=ht}St+=2,Gt+=4}this.mdVSVertex=rt}},{key:"bindFrambufferAndSetViewport",value:function(E,C,D){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,E),this.gl.viewport(0,0,C,D)}},{key:"bindFrameBufferTexture",value:function(E,C){if(this.gl.bindTexture(this.gl.TEXTURE_2D,C),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(this.texsizeX*this.texsizeY*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var D=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,D)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,E),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,C,0)}},{key:"render",value:function(){var E=this,C=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},D=C.audioLevels,z=C.elapsedTime;this.calcTimeAndFPS(z),this.frameNum+=1,D?this.audio.updateAudio(D.timeByteArray,D.timeByteArrayL,D.timeByteArrayR):this.audio.sampleAudio(),this.audioLevels.updateAudioLevels(this.fps,this.frameNum);var I={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY},O=Object.assign({},I);O.gmegabuf=this.prevPresetEquationRunner.gmegabuf,I.gmegabuf=this.presetEquationRunner.gmegabuf,Object.assign(I,this.regVars),this.presetEquationRunner.runFrameEquations(I);var F=this.presetEquationRunner.mdVSFrame;this.runPixelEquations(this.presetEquationRunner.preset,F,this.presetEquationRunner.runVertEQs,!1),Object.assign(this.regVars,y.default.pick(this.mdVSVertex,this.regs)),Object.assign(I,this.regVars);var H;this.blending?(this.prevPresetEquationRunner.runFrameEquations(O),this.runPixelEquations(this.prevPresetEquationRunner.preset,this.prevPresetEquationRunner.mdVSFrame,this.prevPresetEquationRunner.runVertEQs,!0),H=U.mixFrameEquations(this.blendProgress,F,this.prevPresetEquationRunner.mdVSFrame)):H=F;var $=this.targetTexture;this.targetTexture=this.prevTexture,this.prevTexture=$;var st=this.targetFrameBuffer;this.targetFrameBuffer=this.prevFrameBuffer,this.prevFrameBuffer=st,this.gl.bindTexture(this.gl.TEXTURE_2D,this.prevTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var yt=U.getBlurValues(H),q=yt.blurMins,tt=yt.blurMaxs;this.blending?(this.prevWarpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,q,tt,this.prevPresetEquationRunner.mdVSFrame,this.warpUVs,this.warpColor),this.warpShader.renderQuadTexture(!0,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,q,tt,H,this.warpUVs,this.warpColor)):this.warpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,q,tt,F,this.warpUVs,this.warpColor),this.numBlurPasses>0&&(this.blurShader1.renderBlurTexture(this.targetTexture,F,q,tt),this.numBlurPasses>1&&(this.blurShader2.renderBlurTexture(this.blurTexture1,F,q,tt),this.numBlurPasses>2&&this.blurShader3.renderBlurTexture(this.blurTexture2,F,q,tt)),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY)),this.motionVectors.drawMotionVectors(H,this.warpUVs),this.preset.shapes&&this.preset.shapes.length>0&&this.customShapes.forEach(function(xt,Ft){xt.drawCustomShape(E.blending?E.blendProgress:1,I,E.presetEquationRunner,E.preset.shapes[Ft],E.prevTexture)}),this.preset.waves&&this.preset.waves.length>0&&this.customWaveforms.forEach(function(xt,Ft){xt.drawCustomWaveform(E.blending?E.blendProgress:1,E.audio.timeArrayL,E.audio.timeArrayR,E.audio.freqArrayL,E.audio.freqArrayR,I,E.presetEquationRunner,E.preset.waves[Ft])}),this.blending&&(this.prevPreset.shapes&&this.prevPreset.shapes.length>0&&this.prevCustomShapes.forEach(function(xt,Ft){xt.drawCustomShape(1-E.blendProgress,O,E.prevPresetEquationRunner,E.prevPreset.shapes[Ft],E.prevTexture)}),this.prevPreset.waves&&this.prevPreset.waves.length>0&&this.prevCustomWaveforms.forEach(function(xt,Ft){xt.drawCustomWaveform(1-E.blendProgress,E.audio.timeArrayL,E.audio.timeArrayR,E.audio.freqArrayL,E.audio.freqArrayR,O,E.prevPresetEquationRunner,E.prevPreset.waves[Ft])})),this.basicWaveform.drawBasicWaveform(this.blending,this.blendProgress,this.audio.timeArrayL,this.audio.timeArrayR,H),this.darkenCenter.drawDarkenCenter(H);var at=[H.ob_r,H.ob_g,H.ob_b,H.ob_a];this.outerBorder.drawBorder(at,H.ob_size,0);var bt=[H.ib_r,H.ib_g,H.ib_b,H.ib_a];if(this.innerBorder.drawBorder(bt,H.ib_size,H.ob_size),this.supertext.startTime>=0){var ot=(this.time-this.supertext.startTime)/this.supertext.duration;ot>=1&&this.titleText.renderTitle(ot,!0,I)}this.globalVars=I,this.mdVSFrame=F,this.mdVSFrameMixed=H,this.renderToScreen()}},{key:"renderToScreen",value:function(){this.outputFXAA?this.bindFrambufferAndSetViewport(this.compFrameBuffer,this.texsizeX,this.texsizeY):this.bindFrambufferAndSetViewport(null,this.width,this.height),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var E=U.getBlurValues(this.mdVSFrameMixed),C=E.blurMins,D=E.blurMaxs;if(this.blending?(this.prevCompShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,C,D,this.prevPresetEquationRunner.mdVSFrame,this.warpColor),this.compShader.renderQuadTexture(!0,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,C,D,this.mdVSFrameMixed,this.warpColor)):this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,C,D,this.mdVSFrame,this.warpColor),this.supertext.startTime>=0){var z=(this.time-this.supertext.startTime)/this.supertext.duration;this.titleText.renderTitle(z,!1,this.globalVars),z>=1&&(this.supertext.startTime=-1)}this.outputFXAA&&(this.gl.bindTexture(this.gl.TEXTURE_2D,this.compTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(null,this.width,this.height),this.outputShader.renderQuadTexture(this.compTexture))}},{key:"launchSongTitleAnim",value:function(E){this.supertext={startTime:this.time,duration:1.7},this.titleText.generateTitleTexture(E)}},{key:"toDataURL",value:function(){var E=this,C=new Uint8Array(this.texsizeX*this.texsizeY*4),D=this.gl.createFramebuffer(),z=this.gl.createTexture();this.bindFrameBufferTexture(D,z);var I=U.getBlurValues(this.mdVSFrameMixed),O=I.blurMins,F=I.blurMaxs;this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,O,F,this.mdVSFrame,this.warpColor),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,C),Array.from({length:this.texsizeY},function(yt,q){return C.slice(q*E.texsizeX*4,(q+1)*E.texsizeX*4)}).forEach(function(yt,q){return C.set(yt,(E.texsizeY-q-1)*E.texsizeX*4)});var H=document.createElement("canvas");H.width=this.texsizeX,H.height=this.texsizeY;var $=H.getContext("2d"),st=$.createImageData(this.texsizeX,this.texsizeY);return st.data.set(C),$.putImageData(st,0,0),this.gl.deleteTexture(z),this.gl.deleteFramebuffer(D),H.toDataURL()}},{key:"warpBufferToDataURL",value:function(){var E=new Uint8Array(this.texsizeX*this.texsizeY*4);this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this.targetFrameBuffer),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,E);var C=document.createElement("canvas");C.width=this.texsizeX,C.height=this.texsizeY;var D=C.getContext("2d"),z=D.createImageData(this.texsizeX,this.texsizeY);return z.data.set(E),D.putImageData(z,0,0),C.toDataURL()}}],[{key:"getHighestBlur",value:function(E){return/sampler_blur3/.test(E)?3:/sampler_blur2/.test(E)?2:/sampler_blur1/.test(E)?1:0}},{key:"mixFrameEquations",value:function(E,C,D){var z=.5-.5*Math.cos(E*Math.PI),I=1-z,O=.5,F=y.default.cloneVars(C);return F.decay=z*C.decay+I*D.decay,F.wave_a=z*C.wave_a+I*D.wave_a,F.wave_r=z*C.wave_r+I*D.wave_r,F.wave_g=z*C.wave_g+I*D.wave_g,F.wave_b=z*C.wave_b+I*D.wave_b,F.wave_x=z*C.wave_x+I*D.wave_x,F.wave_y=z*C.wave_y+I*D.wave_y,F.wave_mystery=z*C.wave_mystery+I*D.wave_mystery,F.ob_size=z*C.ob_size+I*D.ob_size,F.ob_r=z*C.ob_r+I*D.ob_r,F.ob_g=z*C.ob_g+I*D.ob_g,F.ob_b=z*C.ob_b+I*D.ob_b,F.ob_a=z*C.ob_a+I*D.ob_a,F.ib_size=z*C.ib_size+I*D.ib_size,F.ib_r=z*C.ib_r+I*D.ib_r,F.ib_g=z*C.ib_g+I*D.ib_g,F.ib_b=z*C.ib_b+I*D.ib_b,F.ib_a=z*C.ib_a+I*D.ib_a,F.mv_x=z*C.mv_x+I*D.mv_x,F.mv_y=z*C.mv_y+I*D.mv_y,F.mv_dx=z*C.mv_dx+I*D.mv_dx,F.mv_dy=z*C.mv_dy+I*D.mv_dy,F.mv_l=z*C.mv_l+I*D.mv_l,F.mv_r=z*C.mv_r+I*D.mv_r,F.mv_g=z*C.mv_g+I*D.mv_g,F.mv_b=z*C.mv_b+I*D.mv_b,F.mv_a=z*C.mv_a+I*D.mv_a,F.echo_zoom=z*C.echo_zoom+I*D.echo_zoom,F.echo_alpha=z*C.echo_alpha+I*D.echo_alpha,F.echo_orient=z*C.echo_orient+I*D.echo_orient,F.wave_dots=z<O?D.wave_dots:C.wave_dots,F.wave_thick=z<O?D.wave_thick:C.wave_thick,F.additivewave=z<O?D.additivewave:C.additivewave,F.wave_brighten=z<O?D.wave_brighten:C.wave_brighten,F.darken_center=z<O?D.darken_center:C.darken_center,F.gammaadj=z<O?D.gammaadj:C.gammaadj,F.wrap=z<O?D.wrap:C.wrap,F.invert=z<O?D.invert:C.invert,F.brighten=z<O?D.brighten:C.brighten,F.darken=z<O?D.darken:C.darken,F.solarize=z<O?D.brighten:C.solarize,F.b1n=z*C.b1n+I*D.b1n,F.b2n=z*C.b2n+I*D.b2n,F.b3n=z*C.b3n+I*D.b3n,F.b1x=z*C.b1x+I*D.b1x,F.b2x=z*C.b2x+I*D.b2x,F.b3x=z*C.b3x+I*D.b3x,F.b1ed=z*C.b1ed+I*D.b1ed,F}},{key:"getBlurValues",value:function(E){var C=E.b1n,D=E.b2n,z=E.b3n,I=E.b1x,O=E.b2x,F=E.b3x,H=.1;if(I-C<H){var $=(C+I)*.5;C=$-H*.5,I=$-H*.5}if(O=Math.min(I,O),D=Math.max(C,D),O-D<H){var st=(D+O)*.5;D=st-H*.5,O=st-H*.5}if(F=Math.min(O,F),z=Math.max(D,z),F-z<H){var yt=(z+F)*.5;z=yt-H*.5,F=yt-H*.5}return{blurMins:[C,D,z],blurMaxs:[I,O,F]}}}]),U})()}),"./src/rendering/shaders/blur/blur.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/rendering/shaders/blur/blurVertical.js"),s=e("./src/rendering/shaders/blur/blurHorizontal.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){var p=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};r(this,a),this.blurLevel=o,this.blurRatios=h,this.gl=f,this.texsizeX=p.texsizeX,this.texsizeY=p.texsizeY,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.blurHorizontalFrameBuffer=this.gl.createFramebuffer(),this.blurVerticalFrameBuffer=this.gl.createFramebuffer(),this.blurHorizontalTexture=this.gl.createTexture(),this.blurVerticalTexture=this.gl.createTexture(),this.setupFrameBufferTextures(),this.blurHorizontal=new s.default(f,this.blurLevel,p),this.blurVertical=new n.default(f,this.blurLevel,p)}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.setupFrameBufferTextures()}},{key:"getTextureSize",value:function(h){var f=Math.max(this.texsizeX*h,16);f=Math.floor((f+3)/16)*16;var p=Math.max(this.texsizeY*h,16);return p=Math.floor((p+3)/4)*4,[f,p]}},{key:"setupFrameBufferTextures",value:function(){var h=this.blurLevel>0?this.blurRatios[this.blurLevel-1]:[1,1],f=this.blurRatios[this.blurLevel],p=this.getTextureSize(h[1]),m=this.getTextureSize(f[0]);this.bindFrameBufferTexture(this.blurHorizontalFrameBuffer,this.blurHorizontalTexture,m);var v=m,g=this.getTextureSize(f[1]);this.bindFrameBufferTexture(this.blurVerticalFrameBuffer,this.blurVerticalTexture,g),this.horizontalTexsizes=[p,m],this.verticalTexsizes=[v,g]}},{key:"bindFrambufferAndSetViewport",value:function(h,f){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,h),this.gl.viewport(0,0,f[0],f[1])}},{key:"bindFrameBufferTexture",value:function(h,f,p){if(this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,p[0],p[1],0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(p[0]*p[1]*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var m=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,m)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,h),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,f,0)}},{key:"renderBlurTexture",value:function(h,f,p,m){this.bindFrambufferAndSetViewport(this.blurHorizontalFrameBuffer,this.horizontalTexsizes[1]),this.blurHorizontal.renderQuadTexture(h,f,p,m,this.horizontalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurHorizontalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.blurVerticalFrameBuffer,this.verticalTexsizes[1]),this.blurVertical.renderQuadTexture(this.blurHorizontalTexture,f,this.verticalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurVerticalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D)}}]),a})()}),"./src/rendering/shaders/blur/blurHorizontal.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.blurLevel=o;var h=[4,3.8,3.5,2.9,1.9,1.2,.7,.3],f=h[0]+h[1],p=h[2]+h[3],m=h[4]+h[5],v=h[6]+h[7],g=0+2*h[1]/f,d=2+2*h[3]/p,x=4+2*h[5]/m,M=6+2*h[7]/v;this.ws=new Float32Array([f,p,m,v]),this.ds=new Float32Array([g,d,x,M]),this.wDiv=.5/(f+p+m+v),this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      out vec2 uv;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv = aPos * halfmad + halfmad;
                                      }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform vec4 texsize;
       uniform float scale;
       uniform float bias;
       uniform vec4 ws;
       uniform vec4 ds;
       uniform float wdiv;

       void main(void) {
         float w1 = ws[0];
         float w2 = ws[1];
         float w3 = ws[2];
         float w4 = ws[3];
         float d1 = ds[0];
         float d2 = ds[1];
         float d3 = ds[2];
         float d4 = ds[3];

         vec2 uv2 = uv.xy;

         vec3 blur =
           ( texture(uTexture, uv2 + vec2( d1 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d1 * texsize.z,0.0) ).xyz) * w1 +
           ( texture(uTexture, uv2 + vec2( d2 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d2 * texsize.z,0.0) ).xyz) * w2 +
           ( texture(uTexture, uv2 + vec2( d3 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d3 * texsize.z,0.0) ).xyz) * w3 +
           ( texture(uTexture, uv2 + vec2( d4 * texsize.z,0.0) ).xyz
           + texture(uTexture, uv2 + vec2(-d4 * texsize.z,0.0) ).xyz) * w4;

         blur.xyz *= wdiv;
         blur.xyz = blur.xyz * scale + bias;

         fragColor = vec4(blur, 1.0);
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.texsizeLocation=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.scaleLoc=this.gl.getUniformLocation(this.shaderProgram,"scale"),this.biasLoc=this.gl.getUniformLocation(this.shaderProgram,"bias"),this.wsLoc=this.gl.getUniformLocation(this.shaderProgram,"ws"),this.dsLocation=this.gl.getUniformLocation(this.shaderProgram,"ds"),this.wdivLoc=this.gl.getUniformLocation(this.shaderProgram,"wdiv")}},{key:"getScaleAndBias",value:function(o,h){var f=[1,1,1],p=[0,0,0],m,v;return f[0]=1/(h[0]-o[0]),p[0]=-o[0]*f[0],m=(o[1]-o[0])/(h[0]-o[0]),v=(h[1]-o[0])/(h[0]-o[0]),f[1]=1/(v-m),p[1]=-m*f[1],m=(o[2]-o[1])/(h[1]-o[1]),v=(h[2]-o[1])/(h[1]-o[1]),f[2]=1/(v-m),p[2]=-m*f[2],{scale:f[this.blurLevel],bias:p[this.blurLevel]}}},{key:"renderQuadTexture",value:function(o,h,f,p,m){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.uniform1i(this.textureLoc,0);var v=this.getScaleAndBias(f,p),g=v.scale,d=v.bias;this.gl.uniform4fv(this.texsizeLocation,[m[0],m[1],1/m[0],1/m[1]]),this.gl.uniform1f(this.scaleLoc,g),this.gl.uniform1f(this.biasLoc,d),this.gl.uniform4fv(this.wsLoc,this.ws),this.gl.uniform4fv(this.dsLocation,this.ds),this.gl.uniform1f(this.wdivLoc,this.wDiv),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/blur/blurVertical.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.blurLevel=o;var h=[4,3.8,3.5,2.9,1.9,1.2,.7,.3],f=h[0]+h[1]+h[2]+h[3],p=h[4]+h[5]+h[6]+h[7],m=0+2*((h[2]+h[3])/f),v=2+2*((h[6]+h[7])/p);this.wds=new Float32Array([f,p,m,v]),this.wDiv=1/((f+p)*2),this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      out vec2 uv;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv = aPos * halfmad + halfmad;
                                      }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform vec4 texsize;
       uniform float ed1;
       uniform float ed2;
       uniform float ed3;
       uniform vec4 wds;
       uniform float wdiv;

       void main(void) {
         float w1 = wds[0];
         float w2 = wds[1];
         float d1 = wds[2];
         float d2 = wds[3];

         vec2 uv2 = uv.xy;

         vec3 blur =
           ( texture(uTexture, uv2 + vec2(0.0, d1 * texsize.w) ).xyz
           + texture(uTexture, uv2 + vec2(0.0,-d1 * texsize.w) ).xyz) * w1 +
           ( texture(uTexture, uv2 + vec2(0.0, d2 * texsize.w) ).xyz
           + texture(uTexture, uv2 + vec2(0.0,-d2 * texsize.w) ).xyz) * w2;

         blur.xyz *= wdiv;

         float t = min(min(uv.x, uv.y), 1.0 - max(uv.x, uv.y));
         t = sqrt(t);
         t = ed1 + ed2 * clamp(t * ed3, 0.0, 1.0);
         blur.xyz *= t;

         fragColor = vec4(blur, 1.0);
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.texsizeLocation=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.ed1Loc=this.gl.getUniformLocation(this.shaderProgram,"ed1"),this.ed2Loc=this.gl.getUniformLocation(this.shaderProgram,"ed2"),this.ed3Loc=this.gl.getUniformLocation(this.shaderProgram,"ed3"),this.wdsLocation=this.gl.getUniformLocation(this.shaderProgram,"wds"),this.wdivLoc=this.gl.getUniformLocation(this.shaderProgram,"wdiv")}},{key:"renderQuadTexture",value:function(o,h,f){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.uniform1i(this.textureLoc,0);var p=this.blurLevel===0?h.b1ed:0;this.gl.uniform4fv(this.texsizeLocation,[f[0],f[1],1/f[0],1/f[1]]),this.gl.uniform1f(this.ed1Loc,1-p),this.gl.uniform1f(this.ed2Loc,p),this.gl.uniform1f(this.ed3Loc,5),this.gl.uniform4fv(this.wdsLocation,this.wds),this.gl.uniform1f(this.wdivLoc,this.wDiv),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/comp.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};s(this,c),this.gl=a,this.noise=o,this.image=h,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.compWidth=32,this.compHeight=24,this.buildPositions(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.compColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),a.samplerParameteri(this.mainSampler,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}return l(c,[{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=this.compWidth,v=this.compHeight,g=m+1,d=v+1,x=o/m,M=h/v,A=[],S=0;S<d;S++)for(var y=S*M-p,_=0;_<g;_++){var T=_*x-f;A.push(T,-y,0)}for(var N=[],R=0;R<v;R++)for(var U=0;U<m;U++){var L=U+g*R,E=U+g*(R+1),C=U+1+g*(R+1),D=U+1+g*R;N.push(L,E,D),N.push(E,C,D)}this.vertices=new Float32Array(A),this.indices=new Uint16Array(N)}},{key:"updateGlobals",value:function(o){this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:"createShader",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",h,f;if(o.length===0)h=`float orient_horiz = mod(echo_orientation, 2.0);
                        float orient_x = (orient_horiz != 0.0) ? -1.0 : 1.0;
                        float orient_y = (echo_orientation >= 2.0) ? -1.0 : 1.0;
                        vec2 uv_echo = ((uv - 0.5) *
                                        (1.0 / echo_zoom) *
                                        vec2(orient_x, orient_y)) + 0.5;

                        ret = mix(texture(sampler_main, uv).rgb,
                                  texture(sampler_main, uv_echo).rgb,
                                  echo_alpha);

                        ret *= gammaAdj;

                        if(fShader >= 1.0) {
                          ret *= hue_shader;
                        } else if(fShader > 0.001) {
                          ret *= (1.0 - fShader) + (fShader * hue_shader);
                        }

                        if(brighten != 0) ret = sqrt(ret);
                        if(darken != 0) ret = ret*ret;
                        if(solarize != 0) ret = ret * (1.0 - ret) * 4.0;
                        if(invert != 0) ret = 1.0 - ret;`,f="";else{var p=n.default.getShaderParts(o);f=p[0],h=p[1]}h=h.replace(/texture2D/g,"texture"),h=h.replace(/texture3D/g,"texture"),this.userTextures=n.default.getUserSamplers(f),this.shaderProgram=this.gl.createProgram();var m=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(m,`#version 300 es
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      in vec4 aCompColor;
                                      out vec2 vUv;
                                      out vec4 vColor;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        vUv = aPos * halfmad + halfmad;
                                        vColor = aCompColor;
                                      }`),this.gl.compileShader(m);var v=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(v,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      precision mediump sampler3D;

                                      vec3 lum(vec3 v){
                                          return vec3(dot(v, vec3(0.32,0.49,0.29)));
                                      }

                                      in vec2 vUv;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      uniform sampler2D sampler_main;
                                      uniform sampler2D sampler_fw_main;
                                      uniform sampler2D sampler_fc_main;
                                      uniform sampler2D sampler_pw_main;
                                      uniform sampler2D sampler_pc_main;
                                      uniform sampler2D sampler_blur1;
                                      uniform sampler2D sampler_blur2;
                                      uniform sampler2D sampler_blur3;
                                      uniform sampler2D sampler_noise_lq;
                                      uniform sampler2D sampler_noise_lq_lite;
                                      uniform sampler2D sampler_noise_mq;
                                      uniform sampler2D sampler_noise_hq;
                                      uniform sampler2D sampler_pw_noise_lq;
                                      uniform sampler3D sampler_noisevol_lq;
                                      uniform sampler3D sampler_noisevol_hq;

                                      uniform float time;
                                      uniform float gammaAdj;
                                      uniform float echo_zoom;
                                      uniform float echo_alpha;
                                      uniform float echo_orientation;
                                      uniform int invert;
                                      uniform int brighten;
                                      uniform int darken;
                                      uniform int solarize;
                                      uniform vec2 resolution;
                                      uniform vec4 aspect;
                                      uniform vec4 texsize;
                                      uniform vec4 texsize_noise_lq;
                                      uniform vec4 texsize_noise_mq;
                                      uniform vec4 texsize_noise_hq;
                                      uniform vec4 texsize_noise_lq_lite;
                                      uniform vec4 texsize_noisevol_lq;
                                      uniform vec4 texsize_noisevol_hq;

                                      uniform float bass;
                                      uniform float mid;
                                      uniform float treb;
                                      uniform float vol;
                                      uniform float bass_att;
                                      uniform float mid_att;
                                      uniform float treb_att;
                                      uniform float vol_att;

                                      uniform float frame;
                                      uniform float fps;

                                      uniform vec4 _qa;
                                      uniform vec4 _qb;
                                      uniform vec4 _qc;
                                      uniform vec4 _qd;
                                      uniform vec4 _qe;
                                      uniform vec4 _qf;
                                      uniform vec4 _qg;
                                      uniform vec4 _qh;

                                      #define q1 _qa.x
                                      #define q2 _qa.y
                                      #define q3 _qa.z
                                      #define q4 _qa.w
                                      #define q5 _qb.x
                                      #define q6 _qb.y
                                      #define q7 _qb.z
                                      #define q8 _qb.w
                                      #define q9 _qc.x
                                      #define q10 _qc.y
                                      #define q11 _qc.z
                                      #define q12 _qc.w
                                      #define q13 _qd.x
                                      #define q14 _qd.y
                                      #define q15 _qd.z
                                      #define q16 _qd.w
                                      #define q17 _qe.x
                                      #define q18 _qe.y
                                      #define q19 _qe.z
                                      #define q20 _qe.w
                                      #define q21 _qf.x
                                      #define q22 _qf.y
                                      #define q23 _qf.z
                                      #define q24 _qf.w
                                      #define q25 _qg.x
                                      #define q26 _qg.y
                                      #define q27 _qg.z
                                      #define q28 _qg.w
                                      #define q29 _qh.x
                                      #define q30 _qh.y
                                      #define q31 _qh.z
                                      #define q32 _qh.w

                                      uniform vec4 slow_roam_cos;
                                      uniform vec4 roam_cos;
                                      uniform vec4 slow_roam_sin;
                                      uniform vec4 roam_sin;

                                      uniform float blur1_min;
                                      uniform float blur1_max;
                                      uniform float blur2_min;
                                      uniform float blur2_max;
                                      uniform float blur3_min;
                                      uniform float blur3_max;

                                      uniform float scale1;
                                      uniform float scale2;
                                      uniform float scale3;
                                      uniform float bias1;
                                      uniform float bias2;
                                      uniform float bias3;

                                      uniform vec4 rand_frame;
                                      uniform vec4 rand_preset;

                                      uniform float fShader;

                                      float PI = `).concat(Math.PI,`;

                                      `).concat(f,`

                                      void main(void) {
                                        vec3 ret;
                                        vec2 uv = vUv;
                                        vec2 uv_orig = vUv;
                                        uv.y = 1.0 - uv.y;
                                        uv_orig.y = 1.0 - uv_orig.y;
                                        float rad = length(uv - 0.5);
                                        float ang = atan(uv.x - 0.5, uv.y - 0.5);
                                        vec3 hue_shader = vColor.rgb;

                                        `).concat(h,`

                                        fragColor = vec4(ret, vColor.a);
                                      }`)),this.gl.compileShader(v),this.gl.attachShader(this.shaderProgram,m),this.gl.attachShader(this.shaderProgram,v),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.compColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aCompColor"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_main"),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fw_main"),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fc_main"),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_main"),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pc_main"),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur1"),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur2"),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur3"),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq"),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_mq"),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_hq"),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq_lite"),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_noise_lq"),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_lq"),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_hq"),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,"time"),this.gammaAdjLoc=this.gl.getUniformLocation(this.shaderProgram,"gammaAdj"),this.echoZoomLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_zoom"),this.echoAlphaLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_alpha"),this.echoOrientationLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_orientation"),this.invertLoc=this.gl.getUniformLocation(this.shaderProgram,"invert"),this.brightenLoc=this.gl.getUniformLocation(this.shaderProgram,"brighten"),this.darkenLoc=this.gl.getUniformLocation(this.shaderProgram,"darken"),this.solarizeLoc=this.gl.getUniformLocation(this.shaderProgram,"solarize"),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq"),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_mq"),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_hq"),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq_lite"),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_lq"),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_hq"),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,"resolution"),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,"aspect"),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,"bass"),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,"mid"),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,"treb"),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,"vol"),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,"bass_att"),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,"mid_att"),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,"treb_att"),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,"vol_att"),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,"frame"),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,"fps"),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_min"),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_max"),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_min"),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_max"),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_min"),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_max"),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,"scale1"),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,"scale2"),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,"scale3"),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,"bias1"),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,"bias2"),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,"bias3"),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_preset"),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_frame"),this.fShaderLoc=this.gl.getUniformLocation(this.shaderProgram,"fShader"),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,"_qa"),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,"_qb"),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,"_qc"),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,"_qd"),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,"_qe"),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,"_qf"),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,"_qg"),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,"_qh"),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_cos"),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_cos"),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_sin"),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_sin");for(var g=0;g<this.userTextures.length;g++){var d=this.userTextures[g];d.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_".concat(d.sampler))}}},{key:"updateShader",value:function(o){this.createShader(o)}},{key:"bindBlurVals",value:function(o,h){var f=o[0],p=o[1],m=o[2],v=h[0],g=h[1],d=h[2],x=v-f,M=f,A=g-p,S=p,y=d-m,_=m;this.gl.uniform1f(this.blur1MinLoc,f),this.gl.uniform1f(this.blur1MaxLoc,v),this.gl.uniform1f(this.blur2MinLoc,p),this.gl.uniform1f(this.blur2MaxLoc,g),this.gl.uniform1f(this.blur3MinLoc,m),this.gl.uniform1f(this.blur3MaxLoc,d),this.gl.uniform1f(this.scale1Loc,x),this.gl.uniform1f(this.scale2Loc,A),this.gl.uniform1f(this.scale3Loc,y),this.gl.uniform1f(this.bias1Loc,M),this.gl.uniform1f(this.bias2Loc,S),this.gl.uniform1f(this.bias3Loc,_)}},{key:"generateCompColors",value:function(o,h,f){for(var p=c.generateHueBase(h),m=this.compWidth+1,v=this.compHeight+1,g=new Float32Array(m*v*4),d=0,x=0;x<v;x++)for(var M=0;M<m;M++){for(var A=M/this.compWidth,S=x/this.compHeight,y=[1,1,1],_=0;_<3;_++)y[_]=p[0+_]*A*S+p[3+_]*(1-A)*S+p[6+_]*A*(1-S)+p[9+_]*(1-A)*(1-S);var T=1;if(o){A*=this.mesh_width+1,S*=this.mesh_height+1,A=Math.clamp(A,0,this.mesh_width-1),S=Math.clamp(S,0,this.mesh_height-1);var N=Math.floor(A),R=Math.floor(S),U=A-N,L=S-R,E=f[(R*(this.mesh_width+1)+N)*4+3],C=f[(R*(this.mesh_width+1)+(N+1))*4+3],D=f[((R+1)*(this.mesh_width+1)+N)*4+3],z=f[((R+1)*(this.mesh_width+1)+(N+1))*4+3];T=E*(1-U)*(1-L)+C*U*(1-L)+D*(1-U)*L+z*U*L}g[d+0]=y[0],g[d+1]=y[1],g[d+2]=y[2],g[d+3]=T,d+=4}return g}},{key:"renderQuadTexture",value:function(o,h,f,p,m,v,g,d,x){var M=this.generateCompColors(o,d,x);this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.compColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,M,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.compColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.compColorLocation);var A=d.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,A),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,A),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,p),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,m),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var S=0;S<this.userTextures.length;S++){var y=this.userTextures[S];this.gl.activeTexture(this.gl.TEXTURE15+S),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(y.sampler)),this.gl.uniform1i(y.textureLoc,15+S)}this.gl.uniform1f(this.timeLoc,d.time),this.gl.uniform1f(this.gammaAdjLoc,d.gammaadj),this.gl.uniform1f(this.echoZoomLoc,d.echo_zoom),this.gl.uniform1f(this.echoAlphaLoc,d.echo_alpha),this.gl.uniform1f(this.echoOrientationLoc,d.echo_orient),this.gl.uniform1i(this.invertLoc,d.invert),this.gl.uniform1i(this.brightenLoc,d.brighten),this.gl.uniform1i(this.darkenLoc,d.darken),this.gl.uniform1i(this.solarizeLoc,d.solarize),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,new Float32Array([this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY])),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,d.bass),this.gl.uniform1f(this.midLoc,d.mid),this.gl.uniform1f(this.trebLoc,d.treb),this.gl.uniform1f(this.volLoc,(d.bass+d.mid+d.treb)/3),this.gl.uniform1f(this.bassAttLoc,d.bass_att),this.gl.uniform1f(this.midAttLoc,d.mid_att),this.gl.uniform1f(this.trebAttLoc,d.treb_att),this.gl.uniform1f(this.volAttLoc,(d.bass_att+d.mid_att+d.treb_att)/3),this.gl.uniform1f(this.frameLoc,d.frame),this.gl.uniform1f(this.fpsLoc,d.fps),this.gl.uniform4fv(this.randPresetLoc,d.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform1f(this.fShaderLoc,d.fshader),this.gl.uniform4fv(this.qaLoc,new Float32Array([d.q1||0,d.q2||0,d.q3||0,d.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([d.q5||0,d.q6||0,d.q7||0,d.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([d.q9||0,d.q10||0,d.q11||0,d.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([d.q13||0,d.q14||0,d.q15||0,d.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([d.q17||0,d.q18||0,d.q19||0,d.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([d.q21||0,d.q22||0,d.q23||0,d.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([d.q25||0,d.q26||0,d.q27||0,d.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([d.q29||0,d.q30||0,d.q31||0,d.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(d.time*.005),.5+.5*Math.cos(d.time*.008),.5+.5*Math.cos(d.time*.013),.5+.5*Math.cos(d.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(d.time*.3),.5+.5*Math.cos(d.time*1.3),.5+.5*Math.cos(d.time*5),.5+.5*Math.cos(d.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(d.time*.005),.5+.5*Math.sin(d.time*.008),.5+.5*Math.sin(d.time*.013),.5+.5*Math.sin(d.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(d.time*.3),.5+.5*Math.sin(d.time*1.3),.5+.5*Math.sin(d.time*5),.5+.5*Math.sin(d.time*20)]),this.bindBlurVals(v,g),o?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),o||this.gl.enable(this.gl.BLEND)}}],[{key:"generateHueBase",value:function(o){for(var h=new Float32Array([1,1,1,1,1,1,1,1,1,1,1,1]),f=0;f<4;f++){h[f*3+0]=.6+.3*Math.sin(o.time*30*.0143+3+f*21+o.rand_start[3]),h[f*3+1]=.6+.3*Math.sin(o.time*30*.0107+1+f*13+o.rand_start[1]),h[f*3+2]=.6+.3*Math.sin(o.time*30*.0129+6+f*9+o.rand_start[2]);for(var p=Math.max(h[f*3],h[f*3+1],h[f*3+2]),m=0;m<3;m++)h[f*3+m]=h[f*3+m]/p,h[f*3+m]=.5+.5*h[f*3+m]}return h}}]),c})()}),"./src/rendering/shaders/output.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.textureRatio=o.textureRatio,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.useFXAA()?this.createFXAAShader():this.createShader()}return l(c,[{key:"useFXAA",value:function(){return this.textureRatio<=1}},{key:"updateGlobals",value:function(o){this.textureRatio=o.textureRatio,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.gl.deleteProgram(this.shaderProgram),this.useFXAA()?this.createFXAAShader():this.createShader()}},{key:"createFXAAShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 v_rgbM;
       out vec2 v_rgbNW;
       out vec2 v_rgbNE;
       out vec2 v_rgbSW;
       out vec2 v_rgbSE;
       uniform vec4 texsize;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);

         v_rgbM = aPos * halfmad + halfmad;
         v_rgbNW = v_rgbM + (vec2(-1.0, -1.0) * texsize.zx);
         v_rgbNE = v_rgbM + (vec2(1.0, -1.0) * texsize.zx);
         v_rgbSW = v_rgbM + (vec2(-1.0, 1.0) * texsize.zx);
         v_rgbSE = v_rgbM + (vec2(1.0, 1.0) * texsize.zx);
       }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 v_rgbM;
       in vec2 v_rgbNW;
       in vec2 v_rgbNE;
       in vec2 v_rgbSW;
       in vec2 v_rgbSE;
       out vec4 fragColor;
       uniform vec4 texsize;
       uniform sampler2D uTexture;

       #ifndef FXAA_REDUCE_MIN
         #define FXAA_REDUCE_MIN   (1.0/ 128.0)
       #endif
       #ifndef FXAA_REDUCE_MUL
         #define FXAA_REDUCE_MUL   (1.0 / 8.0)
       #endif
       #ifndef FXAA_SPAN_MAX
         #define FXAA_SPAN_MAX     8.0
       #endif

       void main(void) {
         vec4 color;
         vec3 rgbNW = textureLod(uTexture, v_rgbNW, 0.0).xyz;
         vec3 rgbNE = textureLod(uTexture, v_rgbNE, 0.0).xyz;
         vec3 rgbSW = textureLod(uTexture, v_rgbSW, 0.0).xyz;
         vec3 rgbSE = textureLod(uTexture, v_rgbSE, 0.0).xyz;
         vec3 rgbM  = textureLod(uTexture, v_rgbM, 0.0).xyz;
         vec3 luma = vec3(0.299, 0.587, 0.114);
         float lumaNW = dot(rgbNW, luma);
         float lumaNE = dot(rgbNE, luma);
         float lumaSW = dot(rgbSW, luma);
         float lumaSE = dot(rgbSE, luma);
         float lumaM  = dot(rgbM,  luma);
         float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));
         float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));

         mediump vec2 dir;
         dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
         dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));

         float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) *
                               (0.25 * FXAA_REDUCE_MUL), FXAA_REDUCE_MIN);

         float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
         dir = min(vec2(FXAA_SPAN_MAX, FXAA_SPAN_MAX),
                   max(vec2(-FXAA_SPAN_MAX, -FXAA_SPAN_MAX),
                   dir * rcpDirMin)) * texsize.zw;

         vec3 rgbA = 0.5 * (
             textureLod(uTexture, v_rgbM + dir * (1.0 / 3.0 - 0.5), 0.0).xyz +
             textureLod(uTexture, v_rgbM + dir * (2.0 / 3.0 - 0.5), 0.0).xyz);
         vec3 rgbB = rgbA * 0.5 + 0.25 * (
             textureLod(uTexture, v_rgbM + dir * -0.5, 0.0).xyz +
             textureLod(uTexture, v_rgbM + dir * 0.5, 0.0).xyz);

         float lumaB = dot(rgbB, luma);
         if ((lumaB < lumaMin) || (lumaB > lumaMax))
           color = vec4(rgbA, 1.0);
         else
           color = vec4(rgbB, 1.0);

         fragColor = color;
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize")}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv = aPos * halfmad + halfmad;
       }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;

       void main(void) {
         fragColor = vec4(texture(uTexture, uv).rgb, 1.0);
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture")}},{key:"renderQuadTexture",value:function(o){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.uniform1i(this.textureLoc,0),this.useFXAA()&&this.gl.uniform4fv(this.texsizeLoc,new Float32Array([this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY])),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/resample.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){s(this,c),this.gl=a,this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv = aPos * halfmad + halfmad;
       }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;

       void main(void) {
         fragColor = vec4(texture(uTexture, uv).rgb, 1.0);
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture")}},{key:"renderQuadTexture",value:function(o){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.uniform1i(this.textureLoc,0),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/shaderUtils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});function n(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function s(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function r(a,o,h){return o&&s(a.prototype,o),h&&s(a,h),a}var l=/uniform sampler2D sampler_(?:.+?);/g,u=/uniform sampler2D sampler_(.+?);/,c=(function(){function a(){n(this,a)}return r(a,null,[{key:"getShaderParts",value:function(h){var f=h.indexOf("shader_body");if(h&&f>-1){var p=h.substring(0,f),m=h.substring(f),v=m.indexOf("{"),g=m.lastIndexOf("}"),d=m.substring(v+1,g);return[p,d]}return["",h]}},{key:"getFragmentFloatPrecision",value:function(h){return h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.HIGH_FLOAT).precision>0?"highp":h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}},{key:"getUserSamplers",value:function(h){var f=[],p=h.match(l);if(p&&p.length>0)for(var m=0;m<p.length;m++){var v=p[m].match(u);if(v&&v.length>0){var g=v[1];f.push({sampler:g})}}return f}}]),a})()}),"./src/rendering/shaders/warp.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};s(this,c),this.gl=a,this.noise=o,this.image=h,this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.warpUvVertexBuf=this.gl.createBuffer(),this.warpColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),a.samplerParameteri(this.mainSampler,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}return l(c,[{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=this.mesh_width,v=this.mesh_height,g=m+1,d=v+1,x=o/m,M=h/v,A=[],S=0;S<d;S++)for(var y=S*M-p,_=0;_<g;_++){var T=_*x-f;A.push(T,-y,0)}for(var N=[],R=0;R<v;R++)for(var U=0;U<m;U++){var L=U+g*R,E=U+g*(R+1),C=U+1+g*(R+1),D=U+1+g*R;N.push(L,E,D),N.push(E,C,D)}this.vertices=new Float32Array(A),this.indices=new Uint16Array(N)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:"createShader",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",h,f;if(o.length===0)h="ret = texture(sampler_main, uv).rgb * decay;",f="";else{var p=n.default.getShaderParts(o);f=p[0],h=p[1]}h=h.replace(/texture2D/g,"texture"),h=h.replace(/texture3D/g,"texture"),this.userTextures=n.default.getUserSamplers(f),this.shaderProgram=this.gl.createProgram();var m=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(m,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      const vec2 halfmad = vec2(0.5);
                                      in vec2 aPos;
                                      in vec2 aWarpUv;
                                      in vec4 aWarpColor;
                                      out vec2 uv;
                                      out vec2 uv_orig;
                                      out vec4 vColor;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 0.0, 1.0);
                                        uv_orig = aPos * halfmad + halfmad;
                                        uv = aWarpUv;
                                        vColor = aWarpColor;
                                      }`)),this.gl.compileShader(m);var v=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(v,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      precision mediump sampler3D;

                                      in vec2 uv;
                                      in vec2 uv_orig;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      uniform sampler2D sampler_main;
                                      uniform sampler2D sampler_fw_main;
                                      uniform sampler2D sampler_fc_main;
                                      uniform sampler2D sampler_pw_main;
                                      uniform sampler2D sampler_pc_main;
                                      uniform sampler2D sampler_blur1;
                                      uniform sampler2D sampler_blur2;
                                      uniform sampler2D sampler_blur3;
                                      uniform sampler2D sampler_noise_lq;
                                      uniform sampler2D sampler_noise_lq_lite;
                                      uniform sampler2D sampler_noise_mq;
                                      uniform sampler2D sampler_noise_hq;
                                      uniform sampler2D sampler_pw_noise_lq;
                                      uniform sampler3D sampler_noisevol_lq;
                                      uniform sampler3D sampler_noisevol_hq;
                                      uniform float time;
                                      uniform float decay;
                                      uniform vec2 resolution;
                                      uniform vec4 aspect;
                                      uniform vec4 texsize;
                                      uniform vec4 texsize_noise_lq;
                                      uniform vec4 texsize_noise_mq;
                                      uniform vec4 texsize_noise_hq;
                                      uniform vec4 texsize_noise_lq_lite;
                                      uniform vec4 texsize_noisevol_lq;
                                      uniform vec4 texsize_noisevol_hq;

                                      uniform float bass;
                                      uniform float mid;
                                      uniform float treb;
                                      uniform float vol;
                                      uniform float bass_att;
                                      uniform float mid_att;
                                      uniform float treb_att;
                                      uniform float vol_att;

                                      uniform float frame;
                                      uniform float fps;

                                      uniform vec4 _qa;
                                      uniform vec4 _qb;
                                      uniform vec4 _qc;
                                      uniform vec4 _qd;
                                      uniform vec4 _qe;
                                      uniform vec4 _qf;
                                      uniform vec4 _qg;
                                      uniform vec4 _qh;

                                      #define q1 _qa.x
                                      #define q2 _qa.y
                                      #define q3 _qa.z
                                      #define q4 _qa.w
                                      #define q5 _qb.x
                                      #define q6 _qb.y
                                      #define q7 _qb.z
                                      #define q8 _qb.w
                                      #define q9 _qc.x
                                      #define q10 _qc.y
                                      #define q11 _qc.z
                                      #define q12 _qc.w
                                      #define q13 _qd.x
                                      #define q14 _qd.y
                                      #define q15 _qd.z
                                      #define q16 _qd.w
                                      #define q17 _qe.x
                                      #define q18 _qe.y
                                      #define q19 _qe.z
                                      #define q20 _qe.w
                                      #define q21 _qf.x
                                      #define q22 _qf.y
                                      #define q23 _qf.z
                                      #define q24 _qf.w
                                      #define q25 _qg.x
                                      #define q26 _qg.y
                                      #define q27 _qg.z
                                      #define q28 _qg.w
                                      #define q29 _qh.x
                                      #define q30 _qh.y
                                      #define q31 _qh.z
                                      #define q32 _qh.w

                                      uniform vec4 slow_roam_cos;
                                      uniform vec4 roam_cos;
                                      uniform vec4 slow_roam_sin;
                                      uniform vec4 roam_sin;

                                      uniform float blur1_min;
                                      uniform float blur1_max;
                                      uniform float blur2_min;
                                      uniform float blur2_max;
                                      uniform float blur3_min;
                                      uniform float blur3_max;

                                      uniform float scale1;
                                      uniform float scale2;
                                      uniform float scale3;
                                      uniform float bias1;
                                      uniform float bias2;
                                      uniform float bias3;

                                      uniform vec4 rand_frame;
                                      uniform vec4 rand_preset;

                                      float PI = `).concat(Math.PI,`;

                                      `).concat(f,`

                                      void main(void) {
                                        vec3 ret;
                                        float rad = length(uv_orig - 0.5);
                                        float ang = atan(uv_orig.x - 0.5, uv_orig.y - 0.5);

                                        `).concat(h,`

                                        fragColor = vec4(ret, 1.0) * vColor;
                                      }`)),this.gl.compileShader(v),this.gl.attachShader(this.shaderProgram,m),this.gl.attachShader(this.shaderProgram,v),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.warpUvLocation=this.gl.getAttribLocation(this.shaderProgram,"aWarpUv"),this.warpColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aWarpColor"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_main"),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fw_main"),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fc_main"),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_main"),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pc_main"),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur1"),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur2"),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur3"),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq"),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_mq"),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_hq"),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq_lite"),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_noise_lq"),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_lq"),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_hq"),this.decayLoc=this.gl.getUniformLocation(this.shaderProgram,"decay"),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq"),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_mq"),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_hq"),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq_lite"),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_lq"),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_hq"),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,"resolution"),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,"aspect"),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,"bass"),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,"mid"),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,"treb"),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,"vol"),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,"bass_att"),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,"mid_att"),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,"treb_att"),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,"vol_att"),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,"time"),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,"frame"),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,"fps"),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_min"),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_max"),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_min"),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_max"),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_min"),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_max"),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,"scale1"),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,"scale2"),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,"scale3"),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,"bias1"),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,"bias2"),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,"bias3"),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_preset"),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_frame"),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,"_qa"),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,"_qb"),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,"_qc"),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,"_qd"),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,"_qe"),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,"_qf"),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,"_qg"),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,"_qh"),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_cos"),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_cos"),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_sin"),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_sin");for(var g=0;g<this.userTextures.length;g++){var d=this.userTextures[g];d.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_".concat(d.sampler))}}},{key:"updateShader",value:function(o){this.createShader(o)}},{key:"bindBlurVals",value:function(o,h){var f=o[0],p=o[1],m=o[2],v=h[0],g=h[1],d=h[2],x=v-f,M=f,A=g-p,S=p,y=d-m,_=m;this.gl.uniform1f(this.blur1MinLoc,f),this.gl.uniform1f(this.blur1MaxLoc,v),this.gl.uniform1f(this.blur2MinLoc,p),this.gl.uniform1f(this.blur2MaxLoc,g),this.gl.uniform1f(this.blur3MinLoc,m),this.gl.uniform1f(this.blur3MaxLoc,d),this.gl.uniform1f(this.scale1Loc,x),this.gl.uniform1f(this.scale2Loc,A),this.gl.uniform1f(this.scale3Loc,y),this.gl.uniform1f(this.bias1Loc,M),this.gl.uniform1f(this.bias2Loc,S),this.gl.uniform1f(this.bias3Loc,_)}},{key:"renderQuadTexture",value:function(o,h,f,p,m,v,g,d,x,M){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpUvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,x,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,M,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpColorLocation);var A=d.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,A),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,A),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,p),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,m),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var S=0;S<this.userTextures.length;S++){var y=this.userTextures[S];this.gl.activeTexture(this.gl.TEXTURE15+S),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(y.sampler)),this.gl.uniform1i(y.textureLoc,15+S)}this.gl.uniform1f(this.decayLoc,d.decay),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,[this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY]),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,d.bass),this.gl.uniform1f(this.midLoc,d.mid),this.gl.uniform1f(this.trebLoc,d.treb),this.gl.uniform1f(this.volLoc,(d.bass+d.mid+d.treb)/3),this.gl.uniform1f(this.bassAttLoc,d.bass_att),this.gl.uniform1f(this.midAttLoc,d.mid_att),this.gl.uniform1f(this.trebAttLoc,d.treb_att),this.gl.uniform1f(this.volAttLoc,(d.bass_att+d.mid_att+d.treb_att)/3),this.gl.uniform1f(this.timeLoc,d.time),this.gl.uniform1f(this.frameLoc,d.frame),this.gl.uniform1f(this.fpsLoc,d.fps),this.gl.uniform4fv(this.randPresetLoc,d.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform4fv(this.qaLoc,new Float32Array([d.q1||0,d.q2||0,d.q3||0,d.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([d.q5||0,d.q6||0,d.q7||0,d.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([d.q9||0,d.q10||0,d.q11||0,d.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([d.q13||0,d.q14||0,d.q15||0,d.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([d.q17||0,d.q18||0,d.q19||0,d.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([d.q21||0,d.q22||0,d.q23||0,d.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([d.q25||0,d.q26||0,d.q27||0,d.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([d.q29||0,d.q30||0,d.q31||0,d.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(d.time*.005),.5+.5*Math.cos(d.time*.008),.5+.5*Math.cos(d.time*.013),.5+.5*Math.cos(d.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(d.time*.3),.5+.5*Math.cos(d.time*1.3),.5+.5*Math.cos(d.time*5),.5+.5*Math.cos(d.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(d.time*.005),.5+.5*Math.sin(d.time*.008),.5+.5*Math.sin(d.time*.013),.5+.5*Math.sin(d.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(d.time*.3),.5+.5*Math.sin(d.time*1.3),.5+.5*Math.sin(d.time*5),.5+.5*Math.sin(d.time*20)]),this.bindBlurVals(v,g),o?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),o||this.gl.enable(this.gl.BLEND)}}]),c})()}),"./src/rendering/shapes/customShape.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/utils.js"),s=e("./src/rendering/shaders/shaderUtils.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){r(this,a),this.index=o,this.gl=h;var p=101;this.positions=new Float32Array((p+2)*3),this.colors=new Float32Array((p+2)*4),this.uvs=new Float32Array((p+2)*2),this.borderPositions=new Float32Array((p+1)*3),this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.uvVertexBuf=this.gl.createBuffer(),this.borderPositionVertexBuf=this.gl.createBuffer(),this.floatPrecision=s.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.createBorderShader(),this.mainSampler=this.gl.createSampler(),h.samplerParameteri(this.mainSampler,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),h.samplerParameteri(this.mainSampler,h.TEXTURE_MAG_FILTER,h.LINEAR),h.samplerParameteri(this.mainSampler,h.TEXTURE_WRAP_S,h.REPEAT),h.samplerParameteri(this.mainSampler,h.TEXTURE_WRAP_T,h.REPEAT)}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.mesh_width=h.mesh_width,this.mesh_height=h.mesh_height,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var h=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      in vec2 aUv;
                                      out vec4 vColor;
                                      out vec2 vUv;
                                      void main(void) {
                                        vColor = aColor;
                                        vUv = aUv;
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(h);var f=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(f,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      uniform sampler2D uTexture;
                                      uniform float uTextured;
                                      in vec4 vColor;
                                      in vec2 vUv;
                                      out vec4 fragColor;
                                      void main(void) {
                                        if (uTextured != 0.0) {
                                          fragColor = texture(uTexture, vUv) * vColor;
                                        } else {
                                          fragColor = vColor;
                                        }
                                      }`)),this.gl.compileShader(f),this.gl.attachShader(this.shaderProgram,h),this.gl.attachShader(this.shaderProgram,f),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aColor"),this.aUvLocation=this.gl.getAttribLocation(this.shaderProgram,"aUv"),this.texturedLoc=this.gl.getUniformLocation(this.shaderProgram,"uTextured"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture")}},{key:"createBorderShader",value:function(){this.borderShaderProgram=this.gl.createProgram();var h=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      in vec3 aBorderPos;
                                      uniform vec2 thickOffset;
                                      void main(void) {
                                        gl_Position = vec4(aBorderPos +
                                                           vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(h);var f=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(f,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 uBorderColor;
                                      void main(void) {
                                        fragColor = uBorderColor;
                                      }`)),this.gl.compileShader(f),this.gl.attachShader(this.borderShaderProgram,h),this.gl.attachShader(this.borderShaderProgram,f),this.gl.linkProgram(this.borderShaderProgram),this.aBorderPosLoc=this.gl.getAttribLocation(this.borderShaderProgram,"aBorderPos"),this.uBorderColorLoc=this.gl.getUniformLocation(this.borderShaderProgram,"uBorderColor"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"drawCustomShape",value:function(h,f,p,m,v){if(m.baseVals.enabled!==0){this.setupShapeBuffers(p.mdVSFrame);for(var g=Object.assign({},p.mdVSShapes[this.index],p.mdVSFrameMapShapes[this.index],p.mdVSQAfterFrame,p.mdVSTShapeInits[this.index],f),d=n.default.cloneVars(g),x=Math.clamp(g.num_inst,1,1024),M=0;M<x;M++){g.instance=M,g.x=d.x,g.y=d.y,g.rad=d.rad,g.ang=d.ang,g.r=d.r,g.g=d.g,g.b=d.b,g.a=d.a,g.r2=d.r2,g.g2=d.g2,g.b2=d.b2,g.a2=d.a2,g.border_r=d.border_r,g.border_g=d.border_g,g.border_b=d.border_b,g.border_a=d.border_a,g.thickoutline=d.thickoutline,g.textured=d.textured,g.tex_zoom=d.tex_zoom,g.tex_ang=d.tex_ang,g.additive=d.additive;var A=m.frame_eqs(g),S=A.sides;S=Math.clamp(S,3,100),S=Math.floor(S);var y=A.rad,_=A.ang,T=A.x*2-1,N=A.y*-2+1,R=A.r,U=A.g,L=A.b,E=A.a,C=A.r2,D=A.g2,z=A.b2,I=A.a2,O=A.border_r,F=A.border_g,H=A.border_b,$=A.border_a;this.borderColor=[O,F,H,$*h];var st=A.thickoutline,yt=A.textured,q=A.tex_zoom,tt=A.tex_ang,at=A.additive,bt=this.borderColor[3]>0,ot=Math.abs(yt)>=1,xt=Math.abs(st)>=1,Ft=Math.abs(at)>=1;this.positions[0]=T,this.positions[1]=N,this.positions[2]=0,this.colors[0]=R,this.colors[1]=U,this.colors[2]=L,this.colors[3]=E*h,ot&&(this.uvs[0]=.5,this.uvs[1]=.5);for(var rt=Math.PI*.25,St=1;St<=S+1;St++){var Gt=(St-1)/S,Dt=Gt*2*Math.PI,jt=Dt+_+rt;if(this.positions[St*3+0]=T+y*Math.cos(jt)*this.aspecty,this.positions[St*3+1]=N+y*Math.sin(jt),this.positions[St*3+2]=0,this.colors[St*4+0]=C,this.colors[St*4+1]=D,this.colors[St*4+2]=z,this.colors[St*4+3]=I*h,ot){var Ut=Dt+tt+rt;this.uvs[St*2+0]=.5+.5*Math.cos(Ut)/q*this.aspecty,this.uvs[St*2+1]=.5+.5*Math.sin(Ut)/q}bt&&(this.borderPositions[(St-1)*3+0]=this.positions[St*3+0],this.borderPositions[(St-1)*3+1]=this.positions[St*3+1],this.borderPositions[(St-1)*3+2]=this.positions[St*3+2])}this.mdVSShapeFrame=A,this.drawCustomShapeInstance(v,S,ot,bt,xt,Ft)}var $t=p.mdVSUserKeysShapes[this.index],Yt=n.default.pick(this.mdVSShapeFrame,$t);p.mdVSFrameMapShapes[this.index]=Yt}}},{key:"setupShapeBuffers",value:function(h){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.uvs,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.borderPositions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc);var f=h.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,f),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,f)}},{key:"drawCustomShapeInstance",value:function(h,f,p,m,v,g){this.gl.useProgram(this.shaderProgram);var d=new Float32Array(this.positions.buffer,0,(f+2)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,d),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation);var x=new Float32Array(this.colors.buffer,0,(f+2)*4);if(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,x),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),p){var M=new Float32Array(this.uvs.buffer,0,(f+2)*2);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,M),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation)}if(this.gl.uniform1f(this.texturedLoc,p?1:0),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),g?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,f+2),m){this.gl.useProgram(this.borderShaderProgram);var A=new Float32Array(this.borderPositions.buffer,0,(f+1)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,A),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc),this.gl.uniform4fv(this.uBorderColorLoc,this.borderColor);for(var S=v?4:1,y=0;y<S;y++){var _=2;y===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):y===1?this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,0]):y===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,_/this.texsizeY]):y===3&&this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,_/this.texsizeY]),this.gl.drawArrays(this.gl.LINE_STRIP,0,f+1)}}}}]),a})()}),"./src/rendering/sprites/border.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s(this,c),this.gl=a,this.positions=new Float32Array(72),this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return l(c,[{key:"updateGlobals",value:function(o){this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      in vec3 aPos;
                                      void main(void) {
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color")}},{key:"addTriangle",value:function(o,h,f,p){this.positions[o+0]=h[0],this.positions[o+1]=h[1],this.positions[o+2]=h[2],this.positions[o+3]=f[0],this.positions[o+4]=f[1],this.positions[o+5]=f[2],this.positions[o+6]=p[0],this.positions[o+7]=p[1],this.positions[o+8]=p[2]}},{key:"generateBorder",value:function(o,h,f){if(h>0&&o[3]>0){var p=2,m=2,v=p/2,g=m/2,d=f/2,x=h/2+d,M=d*p,A=d*m,S=x*p,y=x*m,_=[-v+M,-g+y,0],T=[-v+M,g-y,0],N=[-v+S,g-y,0],R=[-v+S,-g+y,0];return this.addTriangle(0,R,T,_),this.addTriangle(9,R,N,T),_=[v-M,-g+y,0],T=[v-M,g-y,0],N=[v-S,g-y,0],R=[v-S,-g+y,0],this.addTriangle(18,_,T,R),this.addTriangle(27,T,N,R),_=[-v+M,-g+A,0],T=[-v+M,y-g,0],N=[v-M,y-g,0],R=[v-M,-g+A,0],this.addTriangle(36,R,T,_),this.addTriangle(45,R,N,T),_=[-v+M,g-A,0],T=[-v+M,g-y,0],N=[v-M,g-y,0],R=[v-M,g-A,0],this.addTriangle(54,_,T,R),this.addTriangle(63,T,N,R),!0}return!1}},{key:"drawBorder",value:function(o,h,f){this.generateBorder(o,h,f)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,o),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLES,0,this.positions.length/3))}}]),c})()}),"./src/rendering/sprites/darkenCenter.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions(),this.colors=new Float32Array([0,0,0,3/32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"updateGlobals",value:function(o){this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions()}},{key:"generatePositions",value:function(){var o=.05;this.positions=new Float32Array([0,0,0,-o*this.aspecty,0,0,0,-o,0,o*this.aspecty,0,0,0,o,0,-o*this.aspecty,0,0])}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      out vec4 vColor;
                                      void main(void) {
                                        vColor = aColor;
                                        gl_Position = vec4(aPos, 1.0);
                                      }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      void main(void) {
                                        fragColor = vColor;
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aColor")}},{key:"drawDarkenCenter",value:function(o){o.darken_center!==0&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,this.positions.length/3))}}]),c})()}),"./src/rendering/text/titleText.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s(this,c),this.gl=a,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.textTexture=this.gl.createTexture(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.vertexBuf=this.gl.createBuffer(),this.canvas=document.createElement("canvas"),this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY,this.context2D=this.canvas.getContext("2d"),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"generateTitleTexture",value:function(o){this.context2D.clearRect(0,0,this.texsizeX,this.texsizeY),this.fontSize=Math.floor(16*(this.texsizeX/256)),this.fontSize=Math.max(this.fontSize,6),this.context2D.font="italic ".concat(this.fontSize,"px Times New Roman");var h=o,f=this.context2D.measureText(h).width;if(f>this.texsizeX){var p=.91*(this.texsizeX/f);h="".concat(h.substring(0,Math.floor(h.length*p)),"..."),f=this.context2D.measureText(h).width}this.context2D.fillStyle="#FFFFFF",this.context2D.fillText(h,(this.texsizeX-f)/2,this.texsizeY/2);var m=new Uint8Array(this.context2D.getImageData(0,0,this.texsizeX,this.texsizeY).data.buffer);this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,m),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.bindTexture(this.gl.TEXTURE_2D,null)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY}},{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=15,v=7,g=m+1,d=v+1,x=o/m,M=h/v,A=[],S=0;S<d;S++)for(var y=S*M-p,_=0;_<g;_++){var T=_*x-f;A.push(T,-y,0)}for(var N=[],R=0;R<v;R++)for(var U=0;U<m;U++){var L=U+g*R,E=U+g*(R+1),C=U+1+g*(R+1),D=U+1+g*R;N.push(L,E,D),N.push(E,C,D)}this.vertices=new Float32Array(A),this.indices=new Uint16Array(N)}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
       const vec2 halfmad = vec2(0.5);
       in vec2 aPos;
       in vec2 aUv;
       out vec2 uv_orig;
       out vec2 uv;
       void main(void) {
         gl_Position = vec4(aPos, 0.0, 1.0);
         uv_orig = aPos * halfmad + halfmad;
         uv = aUv;
       }`),this.gl.compileShader(o);var h=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(h,`#version 300 es
       precision `.concat(this.floatPrecision,` float;
       precision highp int;
       precision mediump sampler2D;

       in vec2 uv_orig;
       in vec2 uv;
       out vec4 fragColor;
       uniform sampler2D uTexture;
       uniform float textColor;

       void main(void) {
         fragColor = texture(uTexture, uv) * vec4(textColor);
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.uvLocation=this.gl.getAttribLocation(this.shaderProgram,"aUv"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.textColorLoc=this.gl.getUniformLocation(this.shaderProgram,"textColor")}},{key:"generateUvs",value:function(o,h,f){for(var p=15,m=7,v=p+1,g=m+1,d=[],x=.75,M=0;M<g;M++)for(var A=0;A<v;A++){var S=A/p,y=(M/m-.5)*x+.5,_=S*2-1,T=y*2-1;o>=1&&(T+=1/this.texsizeY),d.push(_,h?T:-T)}for(var N=Math.max(0,1-o*1.5),R=Math.pow(N,1.8)*1.3,U=0;U<g;U++)for(var L=0;L<v;L++){var E=U*v+L;d[E]+=R*.07*Math.sin(f.time*.31+d[E]*.39-d[E+1]*1.94),d[E]+=R*.044*Math.sin(f.time*.81-d[E]*1.91+d[E+1]*.27),d[E]+=R*.061*Math.sin(f.time*1.31+d[E]*.61+d[E+1]*.74),d[E+1]+=R*.061*Math.sin(f.time*.37+d[E]*1.83+d[E+1]*.69),d[E+1]+=R*.07*Math.sin(f.time*.67+d[E]*.42-d[E+1]*1.39),d[E+1]+=R*.087*Math.sin(f.time*1.07+d[E]*3.55+d[E+1]*.89)}for(var C=1.01/(Math.pow(o,.21)+.01),D=0;D<d.length/2;D++)d[D*2]*=C,d[D*2+1]*=C*this.invAspecty,d[D*2]=(d[D*2]+1)/2,d[D*2+1]=(d[D*2+1]+1)/2;return new Float32Array(d)}},{key:"renderTitle",value:function(o,h,f){this.gl.useProgram(this.shaderProgram);var p=this.generateUvs(o,h,f);this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,p,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.uvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.uvLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.uniform1i(this.textureLoc,0),this.gl.uniform1f(this.textColorLoc,Math.pow(o,.3)),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0)}}]),c})()}),"./src/rendering/waves/basicWaveform.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/rendering/shaders/shaderUtils.js"),s=e("./src/rendering/waves/waveUtils.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o){var h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};r(this,a),this.gl=o;var f=512;this.positions=new Float32Array(f*3),this.positions2=new Float32Array(f*3),this.oldPositions=new Float32Array(f*3),this.oldPositions2=new Float32Array(f*3),this.smoothedPositions=new Float32Array((f*2-1)*3),this.smoothedPositions2=new Float32Array((f*2-1)*3),this.color=[0,0,0,1],this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var h=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(h,`#version 300 es
                                      in vec3 aPos;
                                      uniform vec2 thickOffset;
                                      void main(void) {
                                        gl_Position = vec4(aPos + vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(h);var f=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(f,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      out vec4 fragColor;
                                      uniform vec4 u_color;
                                      void main(void) {
                                        fragColor = u_color;
                                      }`)),this.gl.compileShader(f),this.gl.attachShader(this.shaderProgram,h),this.gl.attachShader(this.shaderProgram,f),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"generateWaveform",value:function(h,f,p,m,v){var g=v.wave_a,d=(v.bass+v.mid+v.treb)/3;if(d>-.01&&g>.001&&p.length>0){var x=a.processWaveform(p,v),M=a.processWaveform(m,v),A=Math.floor(v.wave_mode)%8,S=Math.floor(v.old_wave_mode)%8,y=v.wave_x*2-1,_=v.wave_y*2-1;this.numVert=0,this.oldNumVert=0;for(var T=h&&A!==S?2:1,N=0;N<T;N++){var R=N===0?A:S,U=v.wave_mystery;(R===0||R===1||R===4)&&(U<-1||U>1)&&(U=U*.5+.5,U-=Math.floor(U),U=Math.abs(U),U=U*2-1);var L=void 0,E=void 0,C=void 0;if(N===0?(E=this.positions,C=this.positions2):(E=this.oldPositions,C=this.oldPositions2),g=v.wave_a,R===0){if(v.modwavealphabyvolume>0){var D=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/D}g=Math.clamp(g,0,1),L=Math.floor(x.length/2)+1;for(var z=1/(L-1),I=Math.floor((x.length-L)/2),O=0;O<L-1;O++){var F=.5+.4*M[O+I]+U,H=O*z*2*Math.PI+v.time*.2;if(O<L/10){var $=O/(L*.1);$=.5-.5*Math.cos($*Math.PI);var st=.5+.4*M[O+L+I]+U;F=(1-$)*st+F*$}E[O*3+0]=F*Math.cos(H)*this.aspecty+y,E[O*3+1]=F*Math.sin(H)*this.aspectx+_,E[O*3+2]=0}E[(L-1)*3+0]=E[0],E[(L-1)*3+1]=E[1],E[(L-1)*3+2]=0}else if(R===1){if(g*=1.25,v.modwavealphabyvolume>0){var yt=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/yt}g=Math.clamp(g,0,1),L=Math.floor(x.length/2);for(var q=0;q<L;q++){var tt=.53+.43*M[q]+U,at=x[q+32]*.5*Math.PI+v.time*2.3;E[q*3+0]=tt*Math.cos(at)*this.aspecty+y,E[q*3+1]=tt*Math.sin(at)*this.aspectx+_,E[q*3+2]=0}}else if(R===2){if(this.texsizeX<1024?g*=.09:this.texsizeX>=1024&&this.texsizeX<2048?g*=.11:g*=.13,v.modwavealphabyvolume>0){var bt=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/bt}g=Math.clamp(g,0,1),L=x.length;for(var ot=0;ot<x.length;ot++)E[ot*3+0]=M[ot]*this.aspecty+y,E[ot*3+1]=x[(ot+32)%x.length]*this.aspectx+_,E[ot*3+2]=0}else if(R===3){if(this.texsizeX<1024?g*=.15:this.texsizeX>=1024&&this.texsizeX<2048?g*=.22:g*=.33,g*=1.3,g*=v.treb*v.treb,v.modwavealphabyvolume>0){var xt=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/xt}g=Math.clamp(g,0,1),L=x.length;for(var Ft=0;Ft<x.length;Ft++)E[Ft*3+0]=M[Ft]*this.aspecty+y,E[Ft*3+1]=x[(Ft+32)%x.length]*this.aspectx+_,E[Ft*3+2]=0}else if(R===4){if(v.modwavealphabyvolume>0){var rt=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/rt}g=Math.clamp(g,0,1),L=x.length,L>this.texsizeX/3&&(L=Math.floor(this.texsizeX/3));for(var St=1/L,Gt=Math.floor((x.length-L)/2),Dt=.45+.5*(U*.5+.5),jt=1-Dt,Ut=0;Ut<L;Ut++){var $t=2*Ut*St+(y-1)+M[(Ut+25+Gt)%x.length]*.44,Yt=x[Ut+Gt]*.47+_;Ut>1&&($t=$t*jt+Dt*(E[(Ut-1)*3+0]*2-E[(Ut-2)*3+0]),Yt=Yt*jt+Dt*(E[(Ut-1)*3+1]*2-E[(Ut-2)*3+1])),E[Ut*3+0]=$t,E[Ut*3+1]=Yt,E[Ut*3+2]=0}}else if(R===5){if(this.texsizeX<1024?g*=.09:this.texsizeX>=1024&&this.texsizeX<2048?g*=.11:g*=.13,v.modwavealphabyvolume>0){var xe=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/xe}g=Math.clamp(g,0,1);var Zt=Math.cos(v.time*.3),de=Math.sin(v.time*.3);L=x.length;for(var ce=0;ce<x.length;ce++){var ge=(ce+32)%x.length,G=M[ce]*x[ge]+x[ce]*M[ge],Ee=M[ce]*M[ce]-x[ge]*x[ge];E[ce*3+0]=(G*Zt-Ee*de)*(this.aspecty+y),E[ce*3+1]=(G*de+Ee*Zt)*(this.aspectx+_),E[ce*3+2]=0}}else if(R===6||R===7){if(v.modwavealphabyvolume>0){var le=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/le}g=Math.clamp(g,0,1),L=Math.floor(x.length/2),L>this.texsizeX/3&&(L=Math.floor(this.texsizeX/3));for(var se=Math.floor((x.length-L)/2),ct=Math.PI*.5*U,re=Math.cos(ct),Lt=Math.sin(ct),Et=[y*Math.cos(ct+Math.PI*.5)-re*3,y*Math.cos(ct+Math.PI*.5)+re*3],P=[y*Math.sin(ct+Math.PI*.5)-Lt*3,y*Math.sin(ct+Math.PI*.5)+Lt*3],b=0;b<2;b++)for(var W=0;W<4;W++){var it=void 0,j=!1;switch(W){case 0:Et[b]>1.1&&(it=(1.1-Et[1-b])/(Et[b]-Et[1-b]),j=!0);break;case 1:Et[b]<-1.1&&(it=(-1.1-Et[1-b])/(Et[b]-Et[1-b]),j=!0);break;case 2:P[b]>1.1&&(it=(1.1-P[1-b])/(P[b]-P[1-b]),j=!0);break;case 3:P[b]<-1.1&&(it=(-1.1-P[1-b])/(P[b]-P[1-b]),j=!0);break;default:}if(j){var ut=Et[b]-Et[1-b],ht=P[b]-P[1-b];Et[b]=Et[1-b]+ut*it,P[b]=P[1-b]+ht*it}}re=(Et[1]-Et[0])/L,Lt=(P[1]-P[0])/L;var J=Math.atan2(Lt,re),Z=Math.cos(J+Math.PI*.5),dt=Math.sin(J+Math.PI*.5);if(R===6)for(var Mt=0;Mt<L;Mt++){var B=x[Mt+se];E[Mt*3+0]=Et[0]+re*Mt+Z*.25*B,E[Mt*3+1]=P[0]+Lt*Mt+dt*.25*B,E[Mt*3+2]=0}else if(R===7){for(var Q=Math.pow(_*.5+.5,2),nt=0;nt<L;nt++){var lt=x[nt+se];E[nt*3+0]=Et[0]+re*nt+Z*(.25*lt+Q),E[nt*3+1]=P[0]+Lt*nt+dt*(.25*lt+Q),E[nt*3+2]=0}for(var ft=0;ft<L;ft++){var vt=M[ft+se];C[ft*3+0]=Et[0]+re*ft+Z*(.25*vt-Q),C[ft*3+1]=P[0]+Lt*ft+dt*(.25*vt-Q),C[ft*3+2]=0}}}N===0?(this.positions=E,this.positions2=C,this.numVert=L,this.alpha=g):(this.oldPositions=E,this.oldPositions2=C,this.oldNumVert=L,this.oldAlpha=g)}var Pt=.5-.5*Math.cos(f*Math.PI),et=1-Pt;this.oldNumVert>0&&(g=Pt*this.alpha+et*this.oldAlpha);var Vt=Math.clamp(v.wave_r,0,1),Rt=Math.clamp(v.wave_g,0,1),gt=Math.clamp(v.wave_b,0,1);if(v.wave_brighten!==0){var Wt=Math.max(Vt,Rt,gt);Wt>.01&&(Vt/=Wt,Rt/=Wt,gt/=Wt)}if(this.color=[Vt,Rt,gt,g],this.oldNumVert>0)if(A===7){for(var ve=(this.oldNumVert-1)/(this.numVert*2),Me=0;Me<this.numVert;Me++){var Ts=Me*ve,Di=Math.floor(Ts),Dn=Ts-Di,Rr=this.oldPositions[Di*3+0]*(1-Dn)+this.oldPositions[(Di+1)*3+0]*Dn,Cr=this.oldPositions[Di*3+1]*(1-Dn)+this.oldPositions[(Di+1)*3+1]*Dn;this.positions[Me*3+0]=this.positions[Me*3+0]*Pt+Rr*et,this.positions[Me*3+1]=this.positions[Me*3+1]*Pt+Cr*et,this.positions[Me*3+2]=0}for(var Ne=0;Ne<this.numVert;Ne++){var Nn=(Ne+this.numVert)*ve,$i=Math.floor(Nn),xn=Nn-$i,Fn=this.oldPositions[$i*3+0]*(1-xn)+this.oldPositions[($i+1)*3+0]*xn,Pr=this.oldPositions[$i*3+1]*(1-xn)+this.oldPositions[($i+1)*3+1]*xn;this.positions2[Ne*3+0]=this.positions2[Ne*3+0]*Pt+Fn*et,this.positions2[Ne*3+1]=this.positions2[Ne*3+1]*Pt+Pr*et,this.positions2[Ne*3+2]=0}}else if(S===7){for(var tn=this.numVert/2,en=(this.oldNumVert-1)/tn,pi=0;pi<tn;pi++){var Ss=pi*en,nn=Math.floor(Ss),Bn=Ss-nn,Yo=this.oldPositions[nn*3+0]*(1-Bn)+this.oldPositions[(nn+1)*3+0]*Bn,Ko=this.oldPositions[nn*3+1]*(1-Bn)+this.oldPositions[(nn+1)*3+1]*Bn;this.positions[pi*3+0]=this.positions[pi*3+0]*Pt+Yo*et,this.positions[pi*3+1]=this.positions[pi*3+1]*Pt+Ko*et,this.positions[pi*3+2]=0}for(var ri=0;ri<tn;ri++){var w=ri*en,k=Math.floor(w),K=w-k,X=this.oldPositions2[k*3+0]*(1-K)+this.oldPositions2[(k+1)*3+0]*K,Y=this.oldPositions2[k*3+1]*(1-K)+this.oldPositions2[(k+1)*3+1]*K;this.positions2[ri*3+0]=this.positions[(ri+tn)*3+0]*Pt+X*et,this.positions2[ri*3+1]=this.positions[(ri+tn)*3+1]*Pt+Y*et,this.positions2[ri*3+2]=0}}else for(var mt=(this.oldNumVert-1)/this.numVert,Tt=0;Tt<this.numVert;Tt++){var pt=Tt*mt,_t=Math.floor(pt),It=pt-_t,zt=this.oldPositions[_t*3+0]*(1-It)+this.oldPositions[(_t+1)*3+0]*It,Kt=this.oldPositions[_t*3+1]*(1-It)+this.oldPositions[(_t+1)*3+1]*It;this.positions[Tt*3+0]=this.positions[Tt*3+0]*Pt+zt*et,this.positions[Tt*3+1]=this.positions[Tt*3+1]*Pt+Kt*et,this.positions[Tt*3+2]=0}for(var wt=0;wt<this.numVert;wt++)this.positions[wt*3+1]=-this.positions[wt*3+1];if(this.smoothedNumVert=this.numVert*2-1,s.default.smoothWave(this.positions,this.smoothedPositions,this.numVert),A===7||S===7){for(var qt=0;qt<this.numVert;qt++)this.positions2[qt*3+1]=-this.positions2[qt*3+1];s.default.smoothWave(this.positions2,this.smoothedPositions2,this.numVert)}return!0}return!1}},{key:"drawBasicWaveform",value:function(h,f,p,m,v){if(this.generateWaveform(h,f,p,m,v)){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color);var g=1;(v.wave_thick!==0||v.wave_dots!==0)&&(g=4),v.additivewave!==0?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);for(var d=v.wave_dots!==0?this.gl.POINTS:this.gl.LINE_STRIP,x=0;x<g;x++){var M=2;x===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):x===1?this.gl.uniform2fv(this.thickOffsetLoc,[M/this.texsizeX,0]):x===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,M/this.texsizeY]):x===3&&this.gl.uniform2fv(this.thickOffsetLoc,[M/this.texsizeX,M/this.texsizeY]),this.gl.drawArrays(d,0,this.smoothedNumVert)}var A=Math.floor(v.wave_mode)%8;if(A===7){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions2,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc);for(var S=0;S<g;S++){var y=2;S===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):S===1?this.gl.uniform2fv(this.thickOffsetLoc,[y/this.texsizeX,0]):S===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,y/this.texsizeY]):S===3&&this.gl.uniform2fv(this.thickOffsetLoc,[y/this.texsizeX,y/this.texsizeY]),this.gl.drawArrays(d,0,this.smoothedNumVert)}}}}}],[{key:"processWaveform",value:function(h,f){var p=[],m=f.wave_scale/128,v=f.wave_smoothing,g=m*(1-v);p.push(h[0]*m);for(var d=1;d<h.length;d++)p.push(h[d]*g+p[d-1]*v);return p}}]),a})()}),"./src/rendering/waves/customWaveform.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return a});var n=e("./src/utils.js"),s=e("./src/rendering/shaders/shaderUtils.js"),r=e("./src/rendering/waves/waveUtils.js");function l(o,h){if(!(o instanceof h))throw new TypeError("Cannot call a class as a function")}function u(o,h){for(var f=0;f<h.length;f++){var p=h[f];p.enumerable=p.enumerable||!1,p.configurable=!0,"value"in p&&(p.writable=!0),Object.defineProperty(o,p.key,p)}}function c(o,h,f){return h&&u(o.prototype,h),f&&u(o,f),o}var a=(function(){function o(h,f,p){l(this,o),this.index=h,this.gl=f;var m=512;this.pointsData=[new Float32Array(m),new Float32Array(m)],this.positions=new Float32Array(m*3),this.colors=new Float32Array(m*4),this.smoothedPositions=new Float32Array((m*2-1)*3),this.smoothedColors=new Float32Array((m*2-1)*4),this.texsizeX=p.texsizeX,this.texsizeY=p.texsizeY,this.mesh_width=p.mesh_width,this.mesh_height=p.mesh_height,this.aspectx=p.aspectx,this.aspecty=p.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=s.default.getFragmentFloatPrecision(this.gl),this.createShader()}return c(o,[{key:"updateGlobals",value:function(f){this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var f=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(f,`#version 300 es
                                      uniform float uSize;
                                      uniform vec2 thickOffset;
                                      in vec3 aPos;
                                      in vec4 aColor;
                                      out vec4 vColor;
                                      void main(void) {
                                        vColor = aColor;
                                        gl_PointSize = uSize;
                                        gl_Position = vec4(aPos + vec3(thickOffset, 0.0), 1.0);
                                      }`),this.gl.compileShader(f);var p=this.gl.createShader(this.gl.FRAGMENT_SHADER);this.gl.shaderSource(p,`#version 300 es
                                      precision `.concat(this.floatPrecision,` float;
                                      precision highp int;
                                      precision mediump sampler2D;
                                      in vec4 vColor;
                                      out vec4 fragColor;
                                      void main(void) {
                                        fragColor = vColor;
                                      }`)),this.gl.compileShader(p),this.gl.attachShader(this.shaderProgram,f),this.gl.attachShader(this.shaderProgram,p),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aColor"),this.sizeLoc=this.gl.getUniformLocation(this.shaderProgram,"uSize"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"generateWaveform",value:function(f,p,m,v,g,d,x,M){if(x.baseVals.enabled!==0&&f.length>0){var A=Object.assign({},d.mdVSWaves[this.index],d.mdVSFrameMapWaves[this.index],d.mdVSQAfterFrame,d.mdVSTWaveInits[this.index],g),S=x.frame_eqs(A),y=512;Object.prototype.hasOwnProperty.call(S,"samples")?this.samples=S.samples:this.samples=y,this.samples>y&&(this.samples=y),this.samples=Math.floor(this.samples);var _=Math.floor(S.sep),T=S.scaling,N=S.spectrum,R=S.smoothing,U=S.usedots,L=S.r,E=S.g,C=S.b,D=S.a,z=d.mdVS.wave_scale;if(this.samples-=_,this.samples>=2||U!==0&&this.samples>=1){var I=N!==0,O=(I?.15:.004)*T*z,F=I?m:f,H=I?v:p,$=I?0:Math.floor((y-this.samples)/2-_/2),st=I?0:Math.floor((y-this.samples)/2+_/2),yt=I?(y-_)/this.samples:1,q=Math.pow(R*.98,.5),tt=1-q;this.pointsData[0][0]=F[$],this.pointsData[1][0]=H[st];for(var at=1;at<this.samples;at++){var bt=F[Math.floor(at*yt+$)],ot=H[Math.floor(at*yt+st)];this.pointsData[0][at]=bt*tt+this.pointsData[0][at-1]*q,this.pointsData[1][at]=ot*tt+this.pointsData[1][at-1]*q}for(var xt=this.samples-2;xt>=0;xt--)this.pointsData[0][xt]=this.pointsData[0][xt]*tt+this.pointsData[0][xt+1]*q,this.pointsData[1][xt]=this.pointsData[1][xt]*tt+this.pointsData[1][xt+1]*q;for(var Ft=0;Ft<this.samples;Ft++)this.pointsData[0][Ft]*=O,this.pointsData[1][Ft]*=O;for(var rt=0;rt<this.samples;rt++){var St=this.pointsData[0][rt],Gt=this.pointsData[1][rt];S.sample=rt/(this.samples-1),S.value1=St,S.value2=Gt,S.x=.5+St,S.y=.5+Gt,S.r=L,S.g=E,S.b=C,S.a=D,x.point_eqs!==""&&(S=x.point_eqs(S));var Dt=(S.x*2-1)*this.invAspectx,jt=(S.y*-2+1)*this.invAspecty,Ut=S.r,$t=S.g,Yt=S.b,xe=S.a;this.positions[rt*3+0]=Dt,this.positions[rt*3+1]=jt,this.positions[rt*3+2]=0,this.colors[rt*4+0]=Ut,this.colors[rt*4+1]=$t,this.colors[rt*4+2]=Yt,this.colors[rt*4+3]=xe*M}var Zt=d.mdVSUserKeysWaves[this.index],de=n.default.pick(S,Zt);return d.mdVSFrameMapWaves[this.index]=de,this.mdVSWaveFrame=S,U===0&&r.default.smoothWaveAndColor(this.positions,this.colors,this.smoothedPositions,this.smoothedColors,this.samples),!0}}return!1}},{key:"drawCustomWaveform",value:function(f,p,m,v,g,d,x,M){if(M&&this.generateWaveform(p,m,v,g,d,x,M,f)){this.gl.useProgram(this.shaderProgram);var A=this.mdVSWaveFrame.usedots!==0,S=this.mdVSWaveFrame.thick!==0,y=this.mdVSWaveFrame.additive!==0,_,T,N;A?(_=this.positions,T=this.colors,N=this.samples):(_=this.smoothedPositions,T=this.smoothedColors,N=this.samples*2-1),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,_,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,T,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation);var R=1;A?S?this.gl.uniform1f(this.sizeLoc,2+(this.texsizeX>=1024?1:0)):this.gl.uniform1f(this.sizeLoc,1+(this.texsizeX>=1024?1:0)):(this.gl.uniform1f(this.sizeLoc,1),S&&(R=4)),y?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);for(var U=A?this.gl.POINTS:this.gl.LINE_STRIP,L=0;L<R;L++){var E=2;L===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):L===1?this.gl.uniform2fv(this.thickOffsetLoc,[E/this.texsizeX,0]):L===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,E/this.texsizeY]):L===3&&this.gl.uniform2fv(this.thickOffsetLoc,[E/this.texsizeX,E/this.texsizeY]),this.gl.drawArrays(U,0,N)}}}}]),o})()}),"./src/rendering/waves/waveUtils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(){n(this,u)}return r(u,null,[{key:"smoothWave",value:function(a,o,h){for(var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,p=-.15,m=1.15,v=1.15,g=-.15,d=1/(p+m+v+g),x=0,M=0,A,S=1,y=0;y<h-1;y++){A=S,S=Math.min(h-1,y+2);for(var _=0;_<3;_++)o[x*3+_]=a[y*3+_];if(f)for(var T=0;T<3;T++)o[(x+1)*3+T]=(p*a[M*3+T]+m*a[y*3+T]+v*a[A*3+T]+g*a[S*3+T])*d;else{for(var N=0;N<2;N++)o[(x+1)*3+N]=(p*a[M*3+N]+m*a[y*3+N]+v*a[A*3+N]+g*a[S*3+N])*d;o[(x+1)*3+2]=0}M=y,x+=2}for(var R=0;R<3;R++)o[x*3+R]=a[(h-1)*3+R]}},{key:"smoothWaveAndColor",value:function(a,o,h,f,p){for(var m=arguments.length>5&&arguments[5]!==void 0?arguments[5]:!1,v=-.15,g=1.15,d=1.15,x=-.15,M=1/(v+g+d+x),A=0,S=0,y,_=1,T=0;T<p-1;T++){y=_,_=Math.min(p-1,T+2);for(var N=0;N<3;N++)h[A*3+N]=a[T*3+N];if(m)for(var R=0;R<3;R++)h[(A+1)*3+R]=(v*a[S*3+R]+g*a[T*3+R]+d*a[y*3+R]+x*a[_*3+R])*M;else{for(var U=0;U<2;U++)h[(A+1)*3+U]=(v*a[S*3+U]+g*a[T*3+U]+d*a[y*3+U]+x*a[_*3+U])*M;h[(A+1)*3+2]=0}for(var L=0;L<4;L++)f[A*4+L]=o[T*4+L],f[(A+1)*4+L]=o[T*4+L];S=T,A+=2}for(var E=0;E<3;E++)h[A*3+E]=a[(p-1)*3+E];for(var C=0;C<4;C++)f[A*4+C]=o[(p-1)*4+C]}}]),u})()}),"./src/utils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return o});function n(h){return l(h)||r(h)||s()}function s(){throw new TypeError("Invalid attempt to spread non-iterable instance")}function r(h){if(Symbol.iterator in Object(h)||Object.prototype.toString.call(h)==="[object Arguments]")return Array.from(h)}function l(h){if(Array.isArray(h)){for(var f=0,p=new Array(h.length);f<h.length;f++)p[f]=h[f];return p}}function u(h,f){if(!(h instanceof f))throw new TypeError("Cannot call a class as a function")}function c(h,f){for(var p=0;p<f.length;p++){var m=f[p];m.enumerable=m.enumerable||!1,m.configurable=!0,"value"in m&&(m.writable=!0),Object.defineProperty(h,m.key,m)}}function a(h,f,p){return f&&c(h.prototype,f),p&&c(h,p),h}var o=(function(){function h(){u(this,h)}return a(h,null,[{key:"atan2",value:function(p,m){var v=Math.atan2(p,m);return v<0&&(v+=2*Math.PI),v}},{key:"cloneVars",value:function(p){return Object.assign({},p)}},{key:"range",value:function(p,m){return m===void 0?n(Array(p).keys()):Array.from({length:m-p},function(v,g){return g+p})}},{key:"pick",value:function(p,m){for(var v={},g=0;g<m.length;g++){var d=m[g];v[d]=p[d]}return v}},{key:"omit",value:function(p,m){for(var v=Object.assign({},p),g=0;g<m.length;g++){var d=m[g];delete v[d]}return v}}]),h})()}),"./src/visualizer.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/audio/audioProcessor.js"),s=e("./src/rendering/renderer.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){r(this,a),this.audio=new n.default(o);var p=h.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});this.baseValsDefaults={decay:.98,gammaadj:2,echo_zoom:2,echo_alpha:0,echo_orient:0,red_blue:0,brighten:0,darken:0,wrap:1,darken_center:0,solarize:0,invert:0,fshader:0,b1n:0,b2n:0,b3n:0,b1x:1,b2x:1,b3x:1,b1ed:.25,wave_mode:0,additivewave:0,wave_dots:0,wave_thick:0,wave_a:.8,wave_scale:1,wave_smoothing:.75,wave_mystery:0,modwavealphabyvolume:0,modwavealphastart:.75,modwavealphaend:.95,wave_r:1,wave_g:1,wave_b:1,wave_x:.5,wave_y:.5,wave_brighten:1,mv_x:12,mv_y:9,mv_dx:0,mv_dy:0,mv_l:.9,mv_r:1,mv_g:1,mv_b:1,mv_a:1,warpanimspeed:1,warpscale:1,zoomexp:1,zoom:1,rot:0,cx:.5,cy:.5,dx:0,dy:0,warp:1,sx:1,sy:1,ob_size:.01,ob_r:0,ob_g:0,ob_b:0,ob_a:0,ib_size:.01,ib_r:.25,ib_g:.25,ib_b:.25,ib_a:0},this.shapeBaseValsDefaults={enabled:0,sides:4,additive:0,thickoutline:0,textured:0,num_inst:1,tex_zoom:1,tex_ang:0,x:.5,y:.5,rad:.1,ang:0,r:1,g:0,b:0,a:1,r2:0,g2:1,b2:0,a2:0,border_r:1,border_g:1,border_b:1,border_a:.1},this.waveBaseValsDefaults={enabled:0,samples:512,sep:0,scaling:1,smoothing:.5,r:1,g:1,b:1,a:1,spectrum:0,usedots:0,thick:0,additive:0},this.renderer=new s.default(p,this.audio,f)}return u(a,[{key:"connectAudio",value:function(h){this.audioNode=h,this.audio.connectAudio(h)}},{key:"disconnectAudio",value:function(h){this.audio.disconnectAudio(h)}},{key:"loadPreset",value:function(h){var f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,p=Object.assign({},h);p.baseVals=Object.assign({},this.baseValsDefaults,p.baseVals);for(var m=0;m<p.shapes.length;m++)p.shapes[m].baseVals=Object.assign({},this.shapeBaseValsDefaults,p.shapes[m].baseVals);for(var v=0;v<p.waves.length;v++)p.waves[v].baseVals=Object.assign({},this.waveBaseValsDefaults,p.waves[v].baseVals);if(typeof p.init_eqs!="function"){p.init_eqs=new Function("a","".concat(p.init_eqs_str," return a;")),p.frame_eqs=new Function("a","".concat(p.frame_eqs_str," return a;")),p.pixel_eqs_str&&p.pixel_eqs_str!==""?p.pixel_eqs=new Function("a","".concat(p.pixel_eqs_str," return a;")):p.pixel_eqs="";for(var g=0;g<p.shapes.length;g++)p.shapes[g].baseVals.enabled!==0&&(p.shapes[g]=Object.assign({},p.shapes[g],{init_eqs:new Function("a","".concat(p.shapes[g].init_eqs_str," return a;")),frame_eqs:new Function("a","".concat(p.shapes[g].frame_eqs_str," return a;"))}));for(var d=0;d<p.waves.length;d++)if(p.waves[d].baseVals.enabled!==0){var x={init_eqs:new Function("a","".concat(p.waves[d].init_eqs_str," return a;")),frame_eqs:new Function("a","".concat(p.waves[d].frame_eqs_str," return a;"))};p.waves[d].point_eqs_str&&p.waves[d].point_eqs_str!==""?x.point_eqs=new Function("a","".concat(p.waves[d].point_eqs_str," return a;")):x.point_eqs="",p.waves[d]=Object.assign({},p.waves[d],x)}}this.renderer.loadPreset(p,f)}},{key:"loadExtraImages",value:function(h){this.renderer.loadExtraImages(h)}},{key:"setRendererSize",value:function(h,f){var p=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.renderer.setRendererSize(h,f,p)}},{key:"setInternalMeshSize",value:function(h,f){this.renderer.setInternalMeshSize(h,f)}},{key:"setOutputAA",value:function(h){this.renderer.setOutputAA(h)}},{key:"render",value:function(h){this.renderer.render(h)}},{key:"launchSongTitleAnim",value:function(h){this.renderer.launchSongTitleAnim(h)}},{key:"toDataURL",value:function(){return this.renderer.toDataURL()}},{key:"warpBufferToDataURL",value:function(){return this.renderer.warpBufferToDataURL()}}]),a})()})})})});var J0={};zu(J0,{bar:()=>Ms,covers:()=>Y0,create:()=>H0,handOff:()=>q0,holo:()=>K0,holos:()=>wr,keys:()=>Lu,list:()=>bs,listen:()=>Q0,needle:()=>W0,spinAt:()=>V0});var $h=0,Tl=1,tc=2;var ir=1,ec=2,cs=3,mn=0,Xe=1,Ge=2,Vi=0,Wi=1,Pn=2,Sl=3,El=4,Va=5;var qi=100,ic=101,nc=102,sc=103,rc=104,ac=200,Ln=201,oc=202,lc=203,wl=204,us=205,hc=206,cc=207,uc=208,fc=209,dc=210,pc=211,mc=212,gc=213,vc=214,ua=0,fa=1,da=2,$n=3,pa=4,ma=5,ga=6,va=7,Rl=0,_c=1,xc=2,Ei=0,nr=1,sr=2,rr=3,ar=4,or=5,lr=6,hr=7;var Cl=300,Xi=301,gn=302,cr=303,ur=304,ts=1e3,_i=1001,_a=1002,_e=1003,Wa=1004;var Pl=1005;var Ie=1006,yc=1007;var Yi=1008;var je=1009,Ll=1010,Il=1011,fs=1012,qa=1013,fi=1014,$e=1015,Ue=1016,Xa=1017,Ya=1018,In=1020,Ul=35902,Dl=35899,Nl=1021,Fl=1022,di=1023,yi=1026,wi=1027,ds=1028,Ka=1029,vn=1030,Qa=1031;var Ja=1033,fr=33776,dr=33777,pr=33778,mr=33779,Za=35840,ja=35841,$a=35842,to=35843,eo=36196,io=37492,no=37496,so=37488,ro=37489,gr=37490,ao=37491,oo=37808,lo=37809,ho=37810,co=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,vo=37817,_o=37818,xo=37819,yo=37820,Ao=37821,bo=36492,Mo=36494,To=36495,So=36283,Eo=36284,vr=36285,wo=36286;var Ns=2300,xa=2301,ha=2302,vl=2303,_l=2400,xl=2401,yl=2402;var Ac=3200;var Bl=0,bc=1,Ki="",Qe="srgb",Fs="srgb-linear",Bs="linear",ie="srgb";var ca=7680;var Mc=519,Tc=512,Sc=513,Ec=514,Ol=515,wc=516,Rc=517,zl=518,kl=519,Cc=35044;var Gl="300 es",ii=2e3,Os=2001;function Hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Vu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Vu.Float16Array=Float16Array);function Wu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pc(){let i=zs("canvas");return i.style.display="block",i}var xh={},es=null;function Hl(...i){let t="THREE."+i.shift();es?es("log",t,...i):console.log(t,...i)}function Lc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ot(...i){i=Lc(i);let t="THREE."+i.shift();if(es)es("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Lc(i);let t="THREE."+i.shift();if(es)es("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in xh||(xh[t]=!0,Ot(...i))}function Ic(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uc={[ua]:ua,[da]:ga,[pa]:pa,[$n]:ma,[fa]:fa,[ga]:da,[va]:va,[ma]:$n},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,l=s.length;r<l;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,Us=Math.PI/180,is=180/Math.PI;function ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Vl(i,t){return(i%t+t)%t}function qu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function Yu(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Ku(i,t=1){return t-Math.abs(Vl(i,t*2)-t)}function Qu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Zu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ju(i,t){return i+Math.random()*(t-i)}function $u(i){return i*(.5-Math.random())}function tf(i){i!==void 0&&(yh=i);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ef(i){return i*Us}function nf(i){return i*is}function sf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function _r(i){return Math.pow(2,Math.floor(Math.log2(i)))}function af(i,t,e,n,s){let r=Math.cos,l=Math.sin,u=r(e/2),c=l(e/2),a=r((t+n)/2),o=l((t+n)/2),h=r((t-n)/2),f=l((t-n)/2),p=r((n-t)/2),m=l((n-t)/2);switch(s){case"XYX":i.set(u*o,c*h,c*f,u*a);break;case"YZY":i.set(c*f,u*o,c*h,u*a);break;case"ZXZ":i.set(c*h,c*f,u*o,u*a);break;case"XZX":i.set(u*o,c*m,c*p,u*a);break;case"YXY":i.set(c*p,u*o,c*m,u*a);break;case"ZYZ":i.set(c*m,c*p,u*o,u*a);break;default:Ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ql={DEG2RAD:Us,RAD2DEG:is,generateUUID:ps,clamp:Jt,euclideanModulo:Vl,mapLinear:qu,inverseLerp:Xu,lerp:Ds,damp:Yu,pingpong:Ku,smoothstep:Qu,smootherstep:Ju,randInt:Zu,randFloat:ju,randFloatSpread:$u,seededRandom:tf,degToRad:ef,radToDeg:nf,isPowerOfTwo:sf,ceilPowerOfTwo:rf,floorPowerOfTwo:_r,setQuaternionFromProperEuler:af,normalize:Nc,denormalize:Dc},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,l=this.y-t.y;return this.x=r*n-l*s+t.x,this.y=r*s+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,l,u){let c=n[s+0],a=n[s+1],o=n[s+2],h=n[s+3],f=r[l+0],p=r[l+1],m=r[l+2],v=r[l+3];if(h!==v||c!==f||a!==p||o!==m){let g=c*f+a*p+o*m+h*v;g<0&&(f=-f,p=-p,m=-m,v=-v,g=-g);let d=1-u;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);d=Math.sin(d*x)/M,u=Math.sin(u*x)/M,c=c*d+f*u,a=a*d+p*u,o=o*d+m*u,h=h*d+v*u}else{c=c*d+f*u,a=a*d+p*u,o=o*d+m*u,h=h*d+v*u;let x=1/Math.sqrt(c*c+a*a+o*o+h*h);c*=x,a*=x,o*=x,h*=x}}t[e]=c,t[e+1]=a,t[e+2]=o,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,l){let u=n[s],c=n[s+1],a=n[s+2],o=n[s+3],h=r[l],f=r[l+1],p=r[l+2],m=r[l+3];return t[e]=u*m+o*h+c*p-a*f,t[e+1]=c*m+o*f+a*h-u*p,t[e+2]=a*m+o*p+u*f-c*h,t[e+3]=o*m-u*h-c*f-a*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,l=t._order,u=Math.cos,c=Math.sin,a=u(n/2),o=u(s/2),h=u(r/2),f=c(n/2),p=c(s/2),m=c(r/2);switch(l){case"XYZ":this._x=f*o*h+a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h-f*p*m;break;case"YXZ":this._x=f*o*h+a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h+f*p*m;break;case"ZXY":this._x=f*o*h-a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h-f*p*m;break;case"ZYX":this._x=f*o*h-a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h+f*p*m;break;case"YZX":this._x=f*o*h+a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h-f*p*m;break;case"XZY":this._x=f*o*h-a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h+f*p*m;break;default:Ot("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],l=e[1],u=e[5],c=e[9],a=e[2],o=e[6],h=e[10],f=n+u+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(o-c)*p,this._y=(r-a)*p,this._z=(l-s)*p}else if(n>u&&n>h){let p=2*Math.sqrt(1+n-u-h);this._w=(o-c)/p,this._x=.25*p,this._y=(s+l)/p,this._z=(r+a)/p}else if(u>h){let p=2*Math.sqrt(1+u-n-h);this._w=(r-a)/p,this._x=(s+l)/p,this._y=.25*p,this._z=(c+o)/p}else{let p=2*Math.sqrt(1+h-n-u);this._w=(l-s)/p,this._x=(r+a)/p,this._y=(c+o)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,l=t._w,u=e._x,c=e._y,a=e._z,o=e._w;return this._x=n*o+l*u+s*a-r*c,this._y=s*o+l*c+r*u-n*a,this._z=r*o+l*a+n*c-s*u,this._w=l*o-n*u-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,l=t._w,u=this.dot(t);u<0&&(n=-n,s=-s,r=-r,l=-l,u=-u);let c=1-e;if(u<.9995){let a=Math.acos(u),o=Math.sin(a);c=Math.sin(c*a)/o,e=Math.sin(e*a)/o,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+l*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+l*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,l=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*l,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*l,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,l=t.y,u=t.z,c=t.w,a=2*(l*s-u*n),o=2*(u*e-r*s),h=2*(r*n-l*e);return this.x=e+c*a+l*h-u*o,this.y=n+c*o+u*a-r*h,this.z=s+c*h+r*o-l*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,l=e.x,u=e.y,c=e.z;return this.x=s*c-r*u,this.y=r*l-n*c,this.z=n*u-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new V,Ah=new bi,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,l,u,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,l,u,c,a)}set(t,e,n,s,r,l,u,c,a){let o=this.elements;return o[0]=t,o[1]=s,o[2]=u,o[3]=e,o[4]=r,o[5]=c,o[6]=n,o[7]=l,o[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,l=n[0],u=n[3],c=n[6],a=n[1],o=n[4],h=n[7],f=n[2],p=n[5],m=n[8],v=s[0],g=s[3],d=s[6],x=s[1],M=s[4],A=s[7],S=s[2],y=s[5],_=s[8];return r[0]=l*v+u*x+c*S,r[3]=l*g+u*M+c*y,r[6]=l*d+u*A+c*_,r[1]=a*v+o*x+h*S,r[4]=a*g+o*M+h*y,r[7]=a*d+o*A+h*_,r[2]=f*v+p*x+m*S,r[5]=f*g+p*M+m*y,r[8]=f*d+p*A+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8];return e*l*o-e*u*a-n*r*o+n*u*c+s*r*a-s*l*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8],h=o*l-u*a,f=u*c-o*r,p=a*r-l*c,m=e*h+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*a-o*n)*v,t[2]=(u*n-s*l)*v,t[3]=f*v,t[4]=(o*e-s*c)*v,t[5]=(s*r-u*e)*v,t[6]=p*v,t[7]=(n*c-a*e)*v,t[8]=(l*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,l,u){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*l+a*u)+l+t,-s*a,s*c,-s*(-a*l+c*u)+u+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new Ht,bh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,l){return this.enabled===!1||r===l||!r||!l||(this.spaces[r].transfer===ie&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===ie&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Bs,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qe},outputColorSpaceConfig:{drawingBufferColorSpace:Qe}},[Qe]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:bh,fromXYZ:Mh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qe}}}),i}var Qt=of();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function jn(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var On,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{On===void 0&&(On=zs("canvas")),On.width=t.width,On.height=t.height;let s=On.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=On}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let l=0;l<r.length;l++)r[l]=ki(r[l]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let l=0,u=s.length;l<u;l++)s[l].isDataTexture?r.push(Zo(s[l].image)):r.push(Zo(s[l]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ot("Texture: Unable to serialize Texture."),{})}var hf=0,jo=new V,ke=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Ie,l=Yi,u=di,c=je,a=i.DEFAULT_ANISOTROPY,o=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ps(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=l,this.anisotropy=a,this.format=u,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ot(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Cl;ke.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*s+l[12]*r,this.y=l[1]*e+l[5]*n+l[9]*s+l[13]*r,this.z=l[2]*e+l[6]*n+l[10]*s+l[14]*r,this.w=l[3]*e+l[7]*n+l[11]*s+l[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],o=c[4],h=c[8],f=c[1],p=c[5],m=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(o-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(o+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(a+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(a+1)/2,A=(p+1)/2,S=(d+1)/2,y=(o+f)/4,_=(h+v)/4,T=(m+g)/4;return M>A&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=_/n):A>S?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=y/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=T/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-o)*(f-o));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(f-o)/x,this.w=Math.acos((a+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,l=this.textures.length;r<l;r++){let u=this.textures[r],c=u.images?u.images[0]:u.image;c.width=t,c.height=e,c.depth=n,u.isData3DTexture!==!0&&(u.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g)}set(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=l,d[9]=u,d[13]=c,d[2]=a,d[6]=o,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zn.setFromMatrixColumn(t,0).length(),r=1/zn.setFromMatrixColumn(t,1).length(),l=1/zn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,l=Math.cos(n),u=Math.sin(n),c=Math.cos(s),a=Math.sin(s),o=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=l*o,p=l*h,m=u*o,v=u*h;e[0]=c*o,e[4]=-c*h,e[8]=a,e[1]=p+m*a,e[5]=f-v*a,e[9]=-u*c,e[2]=v-f*a,e[6]=m+p*a,e[10]=l*c}else if(t.order==="YXZ"){let f=c*o,p=c*h,m=a*o,v=a*h;e[0]=f+v*u,e[4]=m*u-p,e[8]=l*a,e[1]=l*h,e[5]=l*o,e[9]=-u,e[2]=p*u-m,e[6]=v+f*u,e[10]=l*c}else if(t.order==="ZXY"){let f=c*o,p=c*h,m=a*o,v=a*h;e[0]=f-v*u,e[4]=-l*h,e[8]=m+p*u,e[1]=p+m*u,e[5]=l*o,e[9]=v-f*u,e[2]=-l*a,e[6]=u,e[10]=l*c}else if(t.order==="ZYX"){let f=l*o,p=l*h,m=u*o,v=u*h;e[0]=c*o,e[4]=m*a-p,e[8]=f*a+v,e[1]=c*h,e[5]=v*a+f,e[9]=p*a-m,e[2]=-a,e[6]=u*c,e[10]=l*c}else if(t.order==="YZX"){let f=l*c,p=l*a,m=u*c,v=u*a;e[0]=c*o,e[4]=v-f*h,e[8]=m*h+p,e[1]=h,e[5]=l*o,e[9]=-u*o,e[2]=-a*o,e[6]=p*h+m,e[10]=f-v*h}else if(t.order==="XZY"){let f=l*c,p=l*a,m=u*c,v=u*a;e[0]=c*o,e[4]=-h,e[8]=a*o,e[1]=f*h+v,e[5]=l*o,e[9]=p*h-m,e[2]=m*h-p,e[6]=u*o,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cf,t,uf)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),rn.crossVectors(n,Ye),rn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),rn.crossVectors(n,Ye)),rn.normalize(),Ur.crossVectors(Ye,rn),s[0]=rn.x,s[4]=Ur.x,s[8]=Ye.x,s[1]=rn.y,s[5]=Ur.y,s[9]=Ye.y,s[2]=rn.z,s[6]=Ur.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,l=n[0],u=n[4],c=n[8],a=n[12],o=n[1],h=n[5],f=n[9],p=n[13],m=n[2],v=n[6],g=n[10],d=n[14],x=n[3],M=n[7],A=n[11],S=n[15],y=s[0],_=s[4],T=s[8],N=s[12],R=s[1],U=s[5],L=s[9],E=s[13],C=s[2],D=s[6],z=s[10],I=s[14],O=s[3],F=s[7],H=s[11],$=s[15];return r[0]=l*y+u*R+c*C+a*O,r[4]=l*_+u*U+c*D+a*F,r[8]=l*T+u*L+c*z+a*H,r[12]=l*N+u*E+c*I+a*$,r[1]=o*y+h*R+f*C+p*O,r[5]=o*_+h*U+f*D+p*F,r[9]=o*T+h*L+f*z+p*H,r[13]=o*N+h*E+f*I+p*$,r[2]=m*y+v*R+g*C+d*O,r[6]=m*_+v*U+g*D+d*F,r[10]=m*T+v*L+g*z+d*H,r[14]=m*N+v*E+g*I+d*$,r[3]=x*y+M*R+A*C+S*O,r[7]=x*_+M*U+A*D+S*F,r[11]=x*T+M*L+A*z+S*H,r[15]=x*N+M*E+A*I+S*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],l=t[1],u=t[5],c=t[9],a=t[13],o=t[2],h=t[6],f=t[10],p=t[14],m=t[3],v=t[7],g=t[11],d=t[15],x=c*p-a*f,M=u*p-a*h,A=u*f-c*h,S=l*p-a*o,y=l*f-c*o,_=l*h-u*o;return e*(v*x-g*M+d*A)-n*(m*x-g*S+d*y)+s*(m*M-v*S+d*_)-r*(m*A-v*y+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],l=t[5],u=t[9],c=t[2],a=t[6],o=t[10];return e*(l*o-u*a)-n*(r*o-u*c)+s*(r*a-l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8],h=t[9],f=t[10],p=t[11],m=t[12],v=t[13],g=t[14],d=t[15],x=e*u-n*l,M=e*c-s*l,A=e*a-r*l,S=n*c-s*u,y=n*a-r*u,_=s*a-r*c,T=o*v-h*m,N=o*g-f*m,R=o*d-p*m,U=h*g-f*v,L=h*d-p*v,E=f*d-p*g,C=x*E-M*L+A*U+S*R-y*N+_*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(u*E-c*L+a*U)*D,t[1]=(s*L-n*E-r*U)*D,t[2]=(v*_-g*y+d*S)*D,t[3]=(f*y-h*_-p*S)*D,t[4]=(c*R-l*E-a*N)*D,t[5]=(e*E-s*R+r*N)*D,t[6]=(g*A-m*_-d*M)*D,t[7]=(o*_-f*A+p*M)*D,t[8]=(l*L-u*R+a*T)*D,t[9]=(n*R-e*L-r*T)*D,t[10]=(m*y-v*A+d*x)*D,t[11]=(h*A-o*y-p*x)*D,t[12]=(u*N-l*U-c*T)*D,t[13]=(e*U-n*N+s*T)*D,t[14]=(v*M-m*S-g*x)*D,t[15]=(o*S-h*M+f*x)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,l=t.x,u=t.y,c=t.z,a=r*l,o=r*u;return this.set(a*l+n,a*u-s*c,a*c+s*u,0,a*u+s*c,o*u+n,o*c-s*l,0,a*c-s*u,o*c+s*l,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,l){return this.set(1,n,r,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,l=e._y,u=e._z,c=e._w,a=r+r,o=l+l,h=u+u,f=r*a,p=r*o,m=r*h,v=l*o,g=l*h,d=u*h,x=c*a,M=c*o,A=c*h,S=n.x,y=n.y,_=n.z;return s[0]=(1-(v+d))*S,s[1]=(p+A)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(p-A)*y,s[5]=(1-(f+d))*y,s[6]=(g+x)*y,s[7]=0,s[8]=(m+M)*_,s[9]=(g-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let l=zn.set(s[0],s[1],s[2]).length(),u=zn.set(s[4],s[5],s[6]).length(),c=zn.set(s[8],s[9],s[10]).length();r<0&&(l=-l),oi.copy(this);let a=1/l,o=1/u,h=1/c;return oi.elements[0]*=a,oi.elements[1]*=a,oi.elements[2]*=a,oi.elements[4]*=o,oi.elements[5]*=o,oi.elements[6]*=o,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),n.x=l,n.y=u,n.z=c,this}makePerspective(t,e,n,s,r,l,u=ii,c=!1){let a=this.elements,o=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(c)m=r/(l-r),v=l*r/(l-r);else if(u===ii)m=-(l+r)/(l-r),v=-2*l*r/(l-r);else if(u===Os)m=-l/(l-r),v=-l*r/(l-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return a[0]=o,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=h,a[9]=p,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=v,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,l,u=ii,c=!1){let a=this.elements,o=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(c)m=1/(l-r),v=l/(l-r);else if(u===ii)m=-2/(l-r),v=-(l+r)/(l-r);else if(u===Os)m=-1/(l-r),v=-r/(l-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return a[0]=o,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=h,a[9]=0,a[13]=p,a[2]=0,a[6]=0,a[10]=m,a[14]=v,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zn=new V,oi=new ae,cf=new V(0,0,0),uf=new V(1,1,1),rn=new V,Ur=new V,Ye=new V,Th=new ae,Sh=new bi,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],l=s[4],u=s[8],c=s[1],a=s[5],o=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-o,p),this._z=Math.atan2(-l,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-l,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-l,a));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-o,a),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(u,p));break;case"XZY":this._z=Math.asin(-Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(u,r)):(this._x=Math.atan2(-o,p),this._y=0);break;default:Ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ff=0,Eh=new V,kn=new bi,Ni=new ae,Dr=new V,Es=new V,df=new V,pf=new bi,wh=new V(1,0,0),Rh=new V(0,1,0),Ch=new V(0,0,1),Ph={type:"added"},mf={type:"removed"},Gn={type:"childadded",child:null},$o={type:"childremoved",child:null},tl=!0,el=!0,ni=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new hn,n=new bi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ht}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Rh,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Rh,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Es,Dr,this.up):Ni.lookAt(Dr,Es,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),kn.setFromRotationMatrix(Ni),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),Gn.child=t,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let l=0,u=r.length;l<u;l++)r[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(u=>({...u})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(u,c){return u[c.uuid]===void 0&&(u[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let c=u.shapes;if(Array.isArray(c))for(let a=0,o=c.length;a<o;a++){let h=c[a];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let c=0,a=this.material.length;c<a;c++)u.push(r(t.materials,this.material[c]));s.material=u}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){let c=this.animations[u];s.animations.push(r(t.animations,c))}}if(e){let u=l(t.geometries),c=l(t.materials),a=l(t.textures),o=l(t.images),h=l(t.shapes),f=l(t.skeletons),p=l(t.animations),m=l(t.nodes);u.length>0&&(n.geometries=u),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),o.length>0&&(n.images=o),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function l(u){let c=[];for(let a in u){let o=u[a];delete o.metadata,c.push(o)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};ni.DEFAULT_UP=new V(0,1,0);var Je=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,l=null,u=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){l=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),d=this._getHandJoint(a,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let o=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],f=o.position.distanceTo(h.position),p=.02,m=.005;a.inputState.pinching&&f>p+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=p-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return u!==null&&(u.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},bn={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Vl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,l=2*n-r;this.r=il(l,r,t+1/3),this.g=il(l,r,t),this.b=il(l,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Qe){function n(r){r!==void 0&&parseFloat(r)<1&&Ot("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,l=s[1],u=s[2];switch(l){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ot("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],l=r.length;if(l===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(r,16),e);Ot("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qe){let n=Fc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ot("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qe){return Qt.workingToColorSpace(ze.copy(this),t),Math.round(Jt(ze.r*255,0,255))*65536+Math.round(Jt(ze.g*255,0,255))*256+Math.round(Jt(ze.b*255,0,255))}getHexString(t=Qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,l=Math.max(n,s,r),u=Math.min(n,s,r),c,a,o=(u+l)/2;if(u===l)c=0,a=0;else{let h=l-u;switch(a=o<=.5?h/(l+u):h/(2-l-u),l){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=a,t.l=o,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Qe){Qt.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(bn),li.s===0&&(li.h=bn.h),bn.s===0&&(bn.h=li.h);let n=Ds(li.h,bn.h,e),s=Ds(li.s,bn.s,e),r=Ds(li.l,bn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Bt;Bt.NAMES=Fc;var Hs=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new V,Fi=new V,nl=new V,Bi=new V,Hn=new V,Vn=new V,Lh=new V,sl=new V,rl=new V,al=new V,ol=new oe,ll=new oe,hl=new oe,Vs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Fi.subVectors(n,e),nl.subVectors(t,e);let l=hi.dot(hi),u=hi.dot(Fi),c=hi.dot(nl),a=Fi.dot(Fi),o=Fi.dot(nl),h=l*a-u*u;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(a*c-u*o)*f,m=(l*o-u*c)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,l,u,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(l,Bi.y),c.addScaledVector(u,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,l){return ol.setScalar(0),ll.setScalar(0),hl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(ol,r.x),l.addScaledVector(ll,r.y),l.addScaledVector(hl,r.z),l}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Fi.subVectors(t,e),hi.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),hi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,l,u;Hn.subVectors(s,n),Vn.subVectors(r,n),sl.subVectors(t,n);let c=Hn.dot(sl),a=Vn.dot(sl);if(c<=0&&a<=0)return e.copy(n);rl.subVectors(t,s);let o=Hn.dot(rl),h=Vn.dot(rl);if(o>=0&&h<=o)return e.copy(s);let f=c*h-o*a;if(f<=0&&c>=0&&o<=0&&c-o>0)return l=c/(c-o),e.copy(n).addScaledVector(Hn,l);al.subVectors(t,r);let p=Hn.dot(al),m=Vn.dot(al);if(m>=0&&p<=m)return e.copy(r);let v=p*a-c*m;if(v<=0&&a>=0&&m<=0)return u=a/(a-m),e.copy(n).addScaledVector(Vn,u);let g=o*m-p*h;if(g<=0&&h-o>=0&&p-m>=0)return Lh.subVectors(r,s),u=(h-o)/(h-o+(p-m)),e.copy(s).addScaledVector(Lh,u);let d=1/(g+v+f);return l=v*d,u=f*d,e.copy(n).addScaledVector(Hn,l).addScaledVector(Vn,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,u=r.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,ci):ci.fromBufferAttribute(r,l),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}let s=t.children;for(let r=0,l=s.length;r<l;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),Fr.subVectors(this.max,ws),Wn.subVectors(t.a,ws),qn.subVectors(t.b,ws),Xn.subVectors(t.c,ws),!cl(vf,Wn,qn,Xn,Fr)))return!1;an.subVectors(qn,Wn),on.subVectors(Xn,qn),Mn.subVectors(Wn,Xn);let e=[0,-an.z,an.y,0,-on.z,on.y,0,-Mn.z,Mn.y,an.z,0,-an.x,on.z,0,-on.x,Mn.z,0,-Mn.x,-an.y,an.x,0,-on.y,on.x,0,-Mn.y,Mn.x,0];return cl(e,Wn,qn,Xn,Fr)?(Br.crossVectors(an,on),e=[Br.x,Br.y,Br.z],cl(e,Wn,qn,Xn,Fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,Nr=new Mi,Wn=new V,qn=new V,Xn=new V,an=new V,on=new V,Mn=new V,ws=new V,Fr=new V,Br=new V,Tn=new V,vf=[1,0,0,0,1,0,0,0,1];function cl(i,t,e,n,s){for(let r=0,l=i.length-3;r<=l;r+=3){Tn.fromArray(i,r);let u=s.x*Math.abs(Tn.x)+s.y*Math.abs(Tn.y)+s.z*Math.abs(Tn.z),c=t.dot(Tn),a=e.dot(Tn),o=n.dot(Tn);if(Math.max(-Math.max(c,a,o),Math.min(c,a,o))>u)return!1}return!0}var Te=new V,Or=new Nt,_f=0,qe=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=$e,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nc(t,this.array)}};var Ws=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},xf=new Mi,Rs=new V,ul=new V,Ti=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,l=t.length;r<l;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(ul)),this.expandByPoint(Rs.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yf=0,ei=new ae,fl=new ni,Yn=new V,Ke=new Mi,Cs=new Mi,gi=new V,zr=new V,kr=new V,Se=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?qs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yn).negate(),this.translate(Yn.x,Yn.y,Yn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let l=t[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,Ke.min),kr.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,l=e.length;r<l;r++){let u=e[r];Cs.setFromBufferAttribute(u),this.morphTargetsRelative?(zr.addVectors(Ke.min,Cs.min),kr.addVectors(Ke.max,Cs.max),Ke.expandByPoint(zr),Ke.expandByPoint(kr)):(Ke.expandByPoint(Cs.min),Ke.expandByPoint(Cs.max))}Ke.getCenter(n);let s=0;for(let r=0,l=t.count;r<l;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,l=e.length;r<l;r++){let u=e[r],c=this.morphTargetsRelative;for(let a=0,o=u.count;a<o;a++)gi.fromBufferAttribute(u,a),c&&(Yn.fromBufferAttribute(t,a),gi.add(Yn)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let u=[],c=[],a=new Uint8Array(n.count);for(let N=0;N<n.count;N++)u[N]=new V,c[N]=new V;let o=new V,h=new V,f=new V,p=new Nt,m=new Nt,v=new Nt,g=new V,d=new V;function x(N,R,U){a[N]=a[R]=a[U]=1,o.fromBufferAttribute(n,N),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,U),p.fromBufferAttribute(r,N),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),h.sub(o),f.sub(o),m.sub(p),v.sub(p);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(L),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(L),u[N].add(g),u[R].add(g),u[U].add(g),c[N].add(d),c[R].add(d),c[U].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,R=M.length;N<R;++N){let U=M[N],L=U.start,E=U.count;for(let C=L,D=Math.min(t.count,L+E);C<D;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let A=new V,S=new V,y=new V,_=new V;function T(N){y.fromBufferAttribute(s,N),_.copy(y);let R=u[N];A.copy(R),A.sub(y.multiplyScalar(y.dot(R))).normalize(),A.lengthSq()===0&&(Math.abs(_.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(_,A).normalize()),S.crossVectors(_,R);let L=S.dot(c[N])<0?-1:1;l.setXYZW(N,A.x,A.y,A.z,L)}for(let N=0,R=n.count;N<R;++N)a[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,l=new V,u=new V,c=new V,a=new V,o=new V,h=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),l.fromBufferAttribute(e,g),o.subVectors(l,r),h.subVectors(s,r),o.cross(h),u.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),u.add(o),c.add(o),a.add(o),n.setXYZ(m,u.x,u.y,u.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),l.fromBufferAttribute(e,f+2),o.subVectors(l,r),h.subVectors(s,r),o.cross(h),n.setXYZ(f+0,o.x,o.y,o.z),n.setXYZ(f+1,o.x,o.y,o.z),n.setXYZ(f+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(u,c){let a=u.array,o=u.itemSize,h=u.normalized,f=new a.constructor(c.length*o),p=0,m=0;for(let v=0,g=c.length;v<g;v++){u.isInterleavedBufferAttribute?p=c[v]*u.data.stride+u.offset:p=c[v]*o;for(let d=0;d<o;d++)f[m++]=a[p++]}return new qe(f,o,h)}if(this.index===null)return Ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let u in s){let c=s[u],a=t(c,n);e.setAttribute(u,a)}let r=this.morphAttributes;for(let u in r){let c=[],a=r[u];for(let o=0,h=a.length;o<h;o++){let f=a[o],p=t(f,n);c.push(p)}e.morphAttributes[u]=c}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let u=0,c=l.length;u<c;u++){let a=l[u];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],o=[];for(let h=0,f=a.length;h<f;h++){let p=a[h];o.push(p.toJSON(t.data))}o.length>0&&(s[c]=o,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let o=s[a];this.setAttribute(a,o.clone(e))}let r=t.morphAttributes;for(let a in r){let o=[],h=r[a];for(let f=0,p=h.length;f<p;f++)o.push(h[f].clone(e));this.morphAttributes[a]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let a=0,o=l.length;a<o;a++){let h=l[a];this.addGroup(h.start,h.count,h.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new V,Af=new V,bf=new Ht,ui=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(Af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(s,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bf.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mf=0,Gi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Wi,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=us,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=$n,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ot(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ot(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let l=[];for(let u in r){let c=r[u];delete c.metadata,l.push(c)}return l}if(e){let r=s(t.textures),l=s(t.images);r.length>0&&(n.textures=r),l.length>0&&(n.images=l)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new V,pl=new V,Gr=new V,Hr=new V,rs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,l=-this.direction.dot(Gr),u=Hr.dot(this.direction),c=-Hr.dot(Gr),a=Hr.lengthSq(),o=Math.abs(1-l*l),h,f,p,m;if(o>0)if(h=l*c-u,f=l*u-c,m=r*o,h>=0)if(f>=-m)if(f<=m){let v=1/o;h*=v,f*=v,p=h*(h+l*f+2*u)+f*(l*h+f+2*c)+a}else f=r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;else f=-r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;else f<=-m?(h=Math.max(0,-(-l*r+u)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+a):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+a):(h=Math.max(0,-(l*r+u)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+a);else f=l>0?-r:r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pl).addScaledVector(Gr,f),p}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let l=Math.sqrt(r-s),u=n-l,c=n+l;return c<0?null:u<0?this.at(c,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,l,u,c,a=1/this.direction.x,o=1/this.direction.y,h=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),o>=0?(r=(t.min.y-f.y)*o,l=(t.max.y-f.y)*o):(r=(t.max.y-f.y)*o,l=(t.min.y-f.y)*o),n>l||r>s||((r>n||isNaN(n))&&(n=r),(l<s||isNaN(s))&&(s=l),h>=0?(u=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(u=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||u>s)||((u>n||n!==n)&&(n=u),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let l=this.origin,u=this.direction,c=u.x,a=u.y,o=u.z,h=t.x-l.x,f=t.y-l.y,p=t.z-l.z,m=e.x-l.x,v=e.y-l.y,g=e.z-l.z,d=n.x-l.x,x=n.y-l.y,M=n.z-l.z,A=Math.abs(c),S=Math.abs(a),y=Math.abs(o),_,T,N,R,U,L,E,C,D,z,I,O;if(A>=S&&A>=y?(N=c,L=h,D=m,O=d,c>=0?(_=a,T=o,R=f,U=p,E=v,C=g,z=x,I=M):(_=o,T=a,R=p,U=f,E=g,C=v,z=M,I=x)):S>=y?(N=a,L=f,D=v,O=x,a>=0?(_=o,T=c,R=p,U=h,E=g,C=m,z=M,I=d):(_=c,T=o,R=h,U=p,E=m,C=g,z=d,I=M)):(N=o,L=p,D=g,O=M,o>=0?(_=c,T=a,R=h,U=f,E=m,C=v,z=d,I=x):(_=a,T=c,R=f,U=h,E=v,C=m,z=x,I=d)),N===0)return null;let F=_/N,H=T/N,$=1/N,st=R-F*L,yt=U-H*L,q=E-F*D,tt=C-H*D,at=z-F*O,bt=I-H*O,ot=at*tt-bt*q,xt=st*bt-yt*at,Ft=q*yt-tt*st;if(s){if(ot<0||xt<0||Ft<0)return null}else if((ot<0||xt<0||Ft<0)&&(ot>0||xt>0||Ft>0))return null;let rt=ot+xt+Ft;if(rt===0)return null;let St=$*(ot*L+xt*D+Ft*O);return(rt>0?St<0:St>0)?null:this.at(St/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},as=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ih=new ae,Sn=new rs,Vr=new Ti,Uh=new V,Wr=new V,qr=new V,Xr=new V,Dh=new V,Nh=new V,Fh=new V,Yr=new Nt,Kr=new Nt,Qr=new Nt,ml=new oe,Jr=new oe,Bh=new V,Zr=new V,Ae=class extends ni{constructor(t=new Se,e=new as){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],l=s.morphAttributes[t],u=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(l&&c){Jr.setScalar(0);for(let a=0,o=l.length;a<o;a++){let h=c[a];h!==0&&(ml.fromBufferAttribute(l[a],e),u?Jr.addScaledVector(ml,h):Jr.addScaledVector(ml.sub(n),h))}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Sn.copy(t.ray).recast(t.near),!(Vr.containsPoint(Sn.origin)===!1&&(Sn.intersectSphere(Vr,Uh)===null||Sn.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Sn.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&Sn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Sn)))}_computeIntersections(t,e,n){let s,r=this.geometry,l=this.material,u=r.index,c=r.attributes.position,a=r.attributes.uv,o=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(u!==null)if(Array.isArray(l))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=l[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(u.count,Math.min(g.start+g.count,p.start+p.count));for(let A=x,S=M;A<S;A+=3){let y=u.getX(A),_=u.getX(A+1),T=u.getX(A+2);s=jr(this,d,t,n,a,o,h,y,_,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(u.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let x=u.getX(g),M=u.getX(g+1),A=u.getX(g+2);s=jr(this,l,t,n,a,o,h,x,M,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(l))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=l[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let A=x,S=M;A<S;A+=3){let y=A,_=A+1,T=A+2;s=jr(this,d,t,n,a,o,h,y,_,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let x=g,M=g+1,A=g+2;s=jr(this,l,t,n,a,o,h,x,M,A),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Tf(i,t,e,n,s,r,l,u){let c;if(t.side===Xe?c=n.intersectTriangle(l,r,s,!0,u):c=n.intersectTriangle(s,r,l,t.side===mn,u),c===null)return null;Zr.copy(u),Zr.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(Zr);return a<e.near||a>e.far?null:{distance:a,point:Zr.clone(),object:i}}function jr(i,t,e,n,s,r,l,u,c,a){i.getVertexAttribute("position",u,Wr),i.getVertexAttribute("position",c,qr),i.getVertexAttribute("position",a,Xr);let o=Tf(i,t,e,n,Wr,qr,Xr,Bh);if(o){let h=new V;Vs.getBarycoord(Bh,Wr,qr,Xr,h),s&&(i.getVertexAttribute("uv",u,Yr),i.getVertexAttribute("uv",c,Kr),i.getVertexAttribute("uv",a,Qr),o.uv=new Nt().addScaledVector(Yr,h.x).addScaledVector(Kr,h.y).addScaledVector(Qr,h.z)),r&&(i.getVertexAttribute("uv1",u,Yr),i.getVertexAttribute("uv1",c,Kr),i.getVertexAttribute("uv1",a,Qr),o.uv1=new Nt().addScaledVector(Yr,h.x).addScaledVector(Kr,h.y).addScaledVector(Qr,h.z)),l&&(i.getVertexAttribute("normal",u,Dh),i.getVertexAttribute("normal",c,Nh),i.getVertexAttribute("normal",a,Fh),o.normal=new V().addScaledVector(Dh,h.x).addScaledVector(Nh,h.y).addScaledVector(Fh,h.z),o.normal.dot(n.direction)>0&&o.normal.multiplyScalar(-1));let f={a:u,b:c,c:a,normal:new V,materialIndex:0};Vs.getNormal(Wr,qr,Xr,f.normal),o.face=f,o.barycoord=h}return o}var wn=class extends ke{constructor(t=null,e=1,n=1,s,r,l,u,c,a=_e,o=_e,h,f){super(null,l,u,c,a,o,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new ae,Oh=new ae,$r=[],zh=new Mi,Sf=new ae,Ps=new Ae,Ls=new Ti,Xs=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),zh.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),Ls.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(Ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,l=t*r+1;for(let u=0;u<n.length;u++)n[u]=s[l+u]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),t.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kn),Oh.multiplyMatrices(n,Kn),Ps.matrixWorld=Oh,Ps.raycast(t,$r);for(let l=0,u=$r.length;l<u;l++){let c=$r[l];c.instanceId=r,c.object=this,e.push(c)}$r.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(s*this.count),s,this.count,ds,$e));let r=this.morphTexture.source.data.data,l=0;for(let a=0;a<n.length;a++)l+=n[a];let u=this.geometry.morphTargetsRelative?1:1-l,c=s*t;return r[c]=u,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},En=new Ti,Ef=new Nt(.5,.5),ta=new V,Cn=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,l=new ui){this.planes=[t,e,n,s,r,l]}set(t,e,n,s,r,l){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(n),u[3].copy(s),u[4].copy(r),u[5].copy(l),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let s=this.planes,r=t.elements,l=r[0],u=r[1],c=r[2],a=r[3],o=r[4],h=r[5],f=r[6],p=r[7],m=r[8],v=r[9],g=r[10],d=r[11],x=r[12],M=r[13],A=r[14],S=r[15];if(s[0].setComponents(a-l,p-o,d-m,S-x).normalize(),s[1].setComponents(a+l,p+o,d+m,S+x).normalize(),s[2].setComponents(a+u,p+h,d+v,S+M).normalize(),s[3].setComponents(a-u,p-h,d-v,S-M).normalize(),n)s[4].setComponents(c,f,g,A).normalize(),s[5].setComponents(a-c,p-f,d-g,S-A).normalize();else if(s[4].setComponents(a-c,p-f,d-g,S-A).normalize(),e===ii)s[5].setComponents(a+c,p+f,d+g,S+A).normalize();else if(e===Os)s[5].setComponents(c,f,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),En.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),En.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(En)}intersectsSprite(t){En.center.set(0,0,0);let e=Ef.distanceTo(t.center);return En.radius=.7071067811865476+e,En.applyMatrix4(t.matrixWorld),this.intersectsSphere(En)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ta.x=s.normal.x>0?t.max.x:t.min.x,ta.y=s.normal.y>0?t.max.y:t.min.y,ta.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kh=new ae,Ma=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cn),n[s].setFromProjectionMatrix(kh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ta=class extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Sa=new V,Ea=new V,Gh=new ae,Is=new rs,ea=new Ti,gl=new V,Hh=new V,wa=class extends ni{constructor(t=new Se,e=new Ta){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Sa.fromBufferAttribute(e,s-1),Ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(Ea);t.setAttribute("lineDistance",new he(n,1))}else Ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,t.ray.intersectsSphere(ea)===!1)return;Gh.copy(s).invert(),Is.copy(t.ray).applyMatrix4(Gh);let u=r/s.getMaxScaleOnAxis(),c=u*u,a=this.isLineSegments?2:1,o=n.index,f=n.attributes.position;if(o!==null){let p=Math.max(0,l.start),m=Math.min(o.count,l.start+l.count);for(let v=p,g=m-1;v<g;v+=a){let d=o.getX(v),x=o.getX(v+1),M=ia(this,t,Is,c,d,x,v);M&&e.push(M)}if(this.isLineLoop){let v=o.getX(m-1),g=o.getX(p),d=ia(this,t,Is,c,v,g,m-1);d&&e.push(d)}}else{let p=Math.max(0,l.start),m=Math.min(f.count,l.start+l.count);for(let v=p,g=m-1;v<g;v+=a){let d=ia(this,t,Is,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){let v=ia(this,t,Is,c,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}};function ia(i,t,e,n,s,r,l){let u=i.geometry.attributes.position;if(Sa.fromBufferAttribute(u,s),Ea.fromBufferAttribute(u,r),e.distanceSqToSegment(Sa,Ea,gl,Hh)>n)return;gl.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(gl);if(!(a<t.near||a>t.far))return{distance:a,point:Hh.clone().applyMatrix4(i.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:i}}var Vh=new V,Wh=new V,Si=class extends wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vh.fromBufferAttribute(e,s),Wh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vh.distanceTo(Wh);t.setAttribute("lineDistance",new he(n,1))}else Ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ra=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new ae,Al=new rs,na=new Ti,sa=new V,cn=class extends ni{constructor(t=new Se,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;qh.copy(s).invert(),Al.copy(t.ray).applyMatrix4(qh);let u=r/s.getMaxScaleOnAxis(),c=u*u,a=n.index,h=n.attributes.position;if(a!==null){let f=Math.max(0,l.start),p=Math.min(a.count,l.start+l.count);for(let m=f,v=p;m<v;m++){let g=a.getX(m);sa.fromBufferAttribute(h,g),Xh(sa,g,c,s,t,e,this)}}else{let f=Math.max(0,l.start),p=Math.min(h.count,l.start+l.count);for(let m=f,v=p;m<v;m++)sa.fromBufferAttribute(h,m),Xh(sa,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}};function Xh(i,t,e,n,s,r,l){let u=Al.distanceSqToPoint(i);if(u<e){let c=new V;Al.closestPointToPoint(i,c),c.applyMatrix4(n);let a=s.ray.origin.distanceTo(c);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(u),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}var Ys=class extends ke{constructor(t=[],e=Xi,n,s,r,l,u,c,a,o){super(t,e,n,s,r,l,u,c,a,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends ke{constructor(t,e,n=fi,s,r,l,u=_e,c=_e,a,o=yi,h=1){if(o!==yi&&o!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,l,u,c,o,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends Hi{constructor(t,e=fi,n=Xi,s,r,l=_e,u=_e,c,a=yi){let o={width:t,height:t,depth:1},h=[o,o,o,o,o,o];super(t,t,e,n,s,r,l,u,c,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:l};let u=this;s=Math.floor(s),r=Math.floor(r),l=Math.floor(l);let c=[],a=[],o=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,l,r,0),m("z","y","x",1,-1,n,e,-t,l,r,1),m("x","z","y",1,1,t,n,e,s,l,2),m("x","z","y",1,-1,t,n,-e,s,l,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(h,2));function m(v,g,d,x,M,A,S,y,_,T,N){let R=A/_,U=S/T,L=A/2,E=S/2,C=y/2,D=_+1,z=T+1,I=0,O=0,F=new V;for(let H=0;H<z;H++){let $=H*U-E;for(let st=0;st<D;st++){let yt=st*R-L;F[v]=yt*x,F[g]=$*M,F[d]=C,a.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[d]=y>0?1:-1,o.push(F.x,F.y,F.z),h.push(st/_),h.push(1-H/T),I+=1}}for(let H=0;H<T;H++)for(let $=0;$<_;$++){let st=f+$+D*H,yt=f+$+D*(H+1),q=f+($+1)+D*(H+1),tt=f+($+1)+D*H;c.push(st,yt,tt),c.push(yt,q,tt),O+=6}u.addGroup(p,O,N),p+=O,f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],l=[],u=[],c=[],a=new V,o=new Nt;l.push(0,0,0),u.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;a.x=t*Math.cos(p),a.y=t*Math.sin(p),l.push(a.x,a.y,a.z),u.push(0,0,1),o.x=(l[f]/t+1)/2,o.y=(l[f+1]/t+1)/2,c.push(o.x,o.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ca=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],l=[];u(s),a(n),o(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(l,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function u(x){let M=new V,A=new V,S=new V;for(let y=0;y<e.length;y+=3)p(e[y+0],M),p(e[y+1],A),p(e[y+2],S),c(M,A,S,x)}function c(x,M,A,S){let y=S+1,_=[];for(let T=0;T<=y;T++){_[T]=[];let N=x.clone().lerp(A,T/y),R=M.clone().lerp(A,T/y),U=y-T;for(let L=0;L<=U;L++)L===0&&T===y?_[T][L]=N:_[T][L]=N.clone().lerp(R,L/U)}for(let T=0;T<y;T++)for(let N=0;N<2*(y-T)-1;N++){let R=Math.floor(N/2);N%2===0?(f(_[T][R+1]),f(_[T+1][R]),f(_[T][R])):(f(_[T][R+1]),f(_[T+1][R+1]),f(_[T+1][R]))}}function a(x){let M=new V;for(let A=0;A<r.length;A+=3)M.x=r[A+0],M.y=r[A+1],M.z=r[A+2],M.normalize().multiplyScalar(x),r[A+0]=M.x,r[A+1]=M.y,r[A+2]=M.z}function o(){let x=new V;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let A=g(x)/2/Math.PI+.5,S=d(x)/Math.PI+.5;l.push(A,1-S)}m(),h()}function h(){for(let x=0;x<l.length;x+=6){let M=l[x+0],A=l[x+2],S=l[x+4],y=Math.max(M,A,S),_=Math.min(M,A,S);y>.9&&_<.1&&(M<.2&&(l[x+0]+=1),A<.2&&(l[x+2]+=1),S<.2&&(l[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,M){let A=x*3;M.x=t[A+0],M.y=t[A+1],M.z=t[A+2]}function m(){let x=new V,M=new V,A=new V,S=new V,y=new Nt,_=new Nt,T=new Nt;for(let N=0,R=0;N<r.length;N+=9,R+=6){x.set(r[N+0],r[N+1],r[N+2]),M.set(r[N+3],r[N+4],r[N+5]),A.set(r[N+6],r[N+7],r[N+8]),y.set(l[R+0],l[R+1]),_.set(l[R+2],l[R+3]),T.set(l[R+4],l[R+5]),S.copy(x).add(M).add(A).divideScalar(3);let U=g(S);v(y,R+0,x,U),v(_,R+2,M,U),v(T,R+4,A,U)}}function v(x,M,A,S){S<0&&x.x===1&&(l[M]=x.x-1),A.x===0&&A.z===0&&(l[M]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zs=class i extends Ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var si=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,l=e/2,u=Math.floor(n),c=Math.floor(s),a=u+1,o=c+1,h=t/u,f=e/c,p=[],m=[],v=[],g=[];for(let d=0;d<o;d++){let x=d*f-l;for(let M=0;M<a;M++){let A=M*h-r;m.push(A,-x,0),v.push(0,0,1),g.push(M/u),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<u;x++){let M=x+a*d,A=x+a*(d+1),S=x+1+a*(d+1),y=x+1+a*d;p.push(M,A,y),p.push(A,S,y)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class extends Se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let l=t.attributes.position,u=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:u.count,materialIndex:0}]);for(let a=0,o=c.length;a<o;++a){let h=c[a],f=h.start,p=h.count;for(let m=f,v=Math.min(u.count,f+p);m<v;m+=3)for(let g=0;g<3;g++){let d=u.getX(m+g),x=u.getX(m+(g+1)%3);s.fromBufferAttribute(l,d),r.fromBufferAttribute(l,x),Yh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let l=t.attributes.position;for(let u=0,c=l.count/3;u<c;u++)for(let a=0;a<3;a++){let o=3*u+a,h=3*u+(a+1)%3;s.fromBufferAttribute(l,o),r.fromBufferAttribute(l,h),Yh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new he(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Yh(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Un(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kh(s))s.isRenderTargetTexture?(Ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let l=0,u=s.length;l<u;l++)r[l]=s[l].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Un(i[e]);for(let s in n)t[s]=n[s]}return t}function Kh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function wf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Qi={clone:Un,merge:He},Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Un(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},os=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ac,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ra(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let l;e:{n:if(!(t<s)){for(let u=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===u)break;if(r=s,s=e[++n],t<s)break t}l=e.length;break e}if(!(t>=r)){let u=e[1];t<u&&(n=2,r=u);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}l=n,n=0;break e}break i}for(;n<l;){let u=n+l>>>1;t<e[u]?l=u:n=u+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let l=0;l!==s;++l)e[l]=n[r+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends fn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,l=t+1,u=s[r],c=s[l];if(u===void 0)switch(this.getSettings_().endingStart){case xl:r=t,u=2*e-n;break;case yl:r=s.length-2,u=e+s[r]-s[r+1];break;default:r=t,u=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xl:l=t,c=2*n-e;break;case yl:l=1,c=n+s[1]-s[0];break;default:l=t-1,c=e}let a=(n-e)*.5,o=this.valueSize;this._weightPrev=a/(e-u),this._weightNext=a/(c-n),this._offsetPrev=r*o,this._offsetNext=l*o}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,d=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-p)*g+(1.5+p)*v+.5*m,A=p*g-p*v;for(let S=0;S!==u;++S)r[S]=d*l[o+S]+x*l[a+S]+M*l[c+S]+A*l[h+S];return r}},Ua=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=(n-e)/(s-e),h=1-o;for(let f=0;f!==u;++f)r[f]=l[a+f]*h+l[c+f]*o;return r}},Da=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends fn{interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=this.inTangents,h=this.outTangents;if(!o||!h){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==u;++g)r[g]=l[a+g]*v+l[c+g]*m;return r}let f=u*2,p=t-1;for(let m=0;m!==u;++m){let v=l[a+m],g=l[c+m],d=p*f+m*2,x=h[d],M=h[d+1],A=t*f+m*2,S=o[A],y=o[A+1],_=Lf(n,e,x,S,s);r[m]=Bc(_,v,M,y,g)}return r}};function Bc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Pf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lf(i,t,e,n,s){let r=(i-t)/(s-t);for(let l=0;l<8;l++){let u=Bc(r,t,e,n,s)-i;if(Math.abs(u)<1e-10)break;let c=Pf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-u/c))}return r}var Ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qn(e,this.TimeBufferType),this.values=Qn(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qn(t.times,Array),values:Qn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ra(t.settings)&&(n.settings={inTangents:Qn(t.settings.inTangents,Array),outTangents:Qn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ns:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break;case vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ot("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ra(this.settings)&&(Qh(this.settings.inTangents,t),Qh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ra(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,l=s-1;for(;r!==s&&n[r]<t;)++r;for(;l!==-1&&n[l]>e;)--l;if(++l,r!==0||l!==s){r>=l&&(l=Math.max(l,1),r=l-1);let u=this.getValueSize();this.times=n.slice(r,l),this.values=this.values.slice(r*u,l*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let u=0;u!==r;u++){let c=n[u];if(typeof c=="number"&&isNaN(c)){kt("KeyframeTrack: Time is not a valid number.",this,u,c),t=!1;break}if(l!==null&&l>c){kt("KeyframeTrack: Out of order keys.",this,u,c,l),t=!1;break}l=c}if(s!==void 0&&Wu(s))for(let u=0,c=s.length;u!==c;++u){let a=s[u];if(isNaN(a)){kt("KeyframeTrack: Value is not a valid number.",this,u,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,l=1;for(let u=1;u<r;++u){let c=!1,a=t[u],o=t[u+1];if(a!==o&&(u!==1||a!==t[0]))if(s)c=!0;else{let h=u*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[f+m]||v!==e[p+m]){c=!0;break}}}if(c){if(u!==l){t[l]=t[u];let h=u*n,f=l*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++l}}if(r>0){t[l]=t[r];for(let u=r*n,c=l*n,a=0;a!==n;++a)e[c+a]=e[u+a];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ra(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ze.prototype.ValueTypeName="";Ze.prototype.TimeBufferType=Float32Array;Ze.prototype.ValueBufferType=Float32Array;Ze.prototype.DefaultInterpolation=xa;var dn=class extends Ze{constructor(t,e,n){super(t,e,n)}};dn.prototype.ValueTypeName="bool";dn.prototype.ValueBufferType=Array;dn.prototype.DefaultInterpolation=Ns;dn.prototype.InterpolantFactoryMethodLinear=void 0;dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Ba=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=(n-e)/(s-e),a=t*u;for(let o=a+u;a!==o;a+=4)bi.slerpFlat(r,0,l,a-u,l,a,c);return r}},$s=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var pn=class extends Ze{constructor(t,e,n){super(t,e,n)}};pn.prototype.ValueTypeName="string";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Ns;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Ze{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,n){let s=this,r=!1,l=0,u=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(o){u++,r===!1&&s.onStart!==void 0&&s.onStart(o,l,u),r=!0},this.itemEnd=function(o){l++,s.onProgress!==void 0&&s.onProgress(o,l,u),l===u&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),c?c(o):o},this.setURLModifier=function(o){return c=o,this},this.addHandler=function(o,h){return a.push(o,h),this},this.removeHandler=function(o){let h=a.indexOf(o);return h!==-1&&a.splice(h,2),this},this.getHandler=function(o){for(let h=0,f=a.length;h<f;h+=2){let p=a[h],m=a[h+1];if(p.global&&(p.lastIndex=0),p.test(o))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Oc=new ka,Ga=class{constructor(t){this.manager=t!==void 0?t:Oc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=new V,oa=new bi,vi=new V,tr=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aa,oa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(aa,oa,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,oa,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ln=new V,Zh=new Nt,jh=new Nt,We=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return is*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ln.x,ln.y).multiplyScalar(-t/ln.z),ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ln.x,ln.y).multiplyScalar(-t/ln.z)}getViewSize(t,e){return this.getViewBounds(t,Zh,jh),e.subVectors(jh,Zh)}setViewOffset(t,e,n,s,r,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Us*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let c=l.fullWidth,a=l.fullHeight;r+=l.offsetX*s/c,e-=l.offsetY*n/a,s*=l.width/c,n*=l.height/a}let u=this.filmOffset;u!==0&&(r+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ls=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,l=n+t,u=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,l=r+a*this.view.width,u-=o*this.view.offsetY,c=u-o*this.view.height}this.projectionMatrix.makeOrthographic(r,l,u,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Jn=-90,Zn=1,hs=class extends ni{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Jn,Zn,t,e);s.layers=this.layers,this.add(s);let r=new We(Jn,Zn,t,e);r.layers=this.layers,this.add(r);let l=new We(Jn,Zn,t,e);l.layers=this.layers,this.add(l);let u=new We(Jn,Zn,t,e);u.layers=this.layers,this.add(u);let c=new We(Jn,Zn,t,e);c.layers=this.layers,this.add(c);let a=new We(Jn,Zn,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,l,u,c]=e;for(let a of e)this.remove(a);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,l,u,c,a,o]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(h,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},er=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=If.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function If(){this._document.hidden===!1&&this.reset()}var Yl="\\[\\]\\.:\\/",Uf=new RegExp("["+Yl+"]","g"),Kl="[^"+Yl+"]",Df="[^"+Yl.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Ff=/(WCOD+)?/.source.replace("WCOD",Df),Bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Of=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),zf=new RegExp("^"+Nf+Ff+Bf+Of+"$"),kf=["material","materials","bones","map"],la=["__proto__","constructor","prototype"],bl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uf,"")}static parseTrackName(t){let e=zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let l=0;l<r.length;l++){let u=r[l];if(u.name===e||u.uuid===e)return u;let c=n(u.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(la.includes(n)||la.includes(e.objectIndex)||la.includes(s)||la.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===a){a=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let l=t[s];if(l===void 0){let a=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(l[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=r}else l.fromArray!==void 0&&l.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(c=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=bl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j0=new Float32Array(1);var Ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ql(i,t,e,n){let s=Gf(n);switch(e){case Nl:return i*t;case ds:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case vn:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Fl:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Ja:return i*t*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:case to:return Math.max(i,16)*Math.max(t,8)/4;case Za:case $a:return Math.max(i,8)*Math.max(t,8)/2;case eo:case io:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case gr:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bo:case Mo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case So:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vr:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gf(i){switch(i){case je:case Ll:return{byteLength:1,components:1};case fs:case Il:case Ue:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case fi:case qa:case $e:return{byteLength:4,components:1};case Ul:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function au(){let i=null,t=!1,e=null,n=null;function s(r,l){n=i.requestAnimationFrame(s),e(r,l)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Vf(i){let t=new WeakMap;function e(c,a){let o=c.array,h=c.usage,f=o.byteLength,p=i.createBuffer();i.bindBuffer(a,p),i.bufferData(a,o,h),c.onUploadCallback();let m;if(o instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)m=i.HALF_FLOAT;else if(o instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)m=i.SHORT;else if(o instanceof Uint32Array)m=i.UNSIGNED_INT;else if(o instanceof Int32Array)m=i.INT;else if(o instanceof Int8Array)m=i.BYTE;else if(o instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:p,type:m,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,a,o){let h=a.array,f=a.updateRanges;if(i.bindBuffer(o,c),f.length===0)i.bufferSubData(o,0,h);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let v=f[p],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];i.bufferSubData(o,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(c,a){return c.start-a.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function l(c){c.isInterleavedBufferAttribute&&(c=c.data);let a=t.get(c);a&&(i.deleteBuffer(a.buffer),t.delete(c))}function u(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=t.get(c);if(o===void 0)t.set(c,e(c,a));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,a),o.version=c.version}}return{get:r,remove:l,update:u}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,id=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,nd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Nd=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Od=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Gd=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Hd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Xd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,$d=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_p=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Rp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Op=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Jp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,um=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Am=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:Wf,alphahash_pars_fragment:qf,alphamap_fragment:Xf,alphamap_pars_fragment:Yf,alphatest_fragment:Kf,alphatest_pars_fragment:Qf,aomap_fragment:Jf,aomap_pars_fragment:Zf,batching_pars_vertex:jf,batching_vertex:$f,begin_vertex:td,beginnormal_vertex:ed,bsdfs:id,iridescence_fragment:nd,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:ad,clipping_planes_pars_vertex:od,clipping_planes_vertex:ld,color_fragment:hd,color_pars_fragment:cd,color_pars_vertex:ud,color_vertex:fd,common:dd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:vd,emissivemap_pars_fragment:_d,colorspace_fragment:xd,colorspace_pars_fragment:yd,envmap_fragment:Ad,envmap_common_pars_fragment:bd,envmap_pars_fragment:Md,envmap_pars_vertex:Td,envmap_physical_pars_fragment:Nd,envmap_vertex:Sd,fog_vertex:Ed,fog_pars_vertex:wd,fog_fragment:Rd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Ud,lights_pars_begin:Dd,lights_toon_fragment:Fd,lights_toon_pars_fragment:Bd,lights_phong_fragment:Od,lights_phong_pars_fragment:zd,lights_physical_fragment:kd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Hd,lights_fragment_maps:Vd,lights_fragment_end:Wd,lightprobes_pars_fragment:qd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Kd,logdepthbuf_vertex:Qd,map_fragment:Jd,map_pars_fragment:Zd,map_particle_fragment:jd,map_particle_pars_fragment:$d,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphinstance_vertex:ip,morphcolor_vertex:np,morphnormal_vertex:sp,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:op,normal_fragment_maps:lp,normal_pars_fragment:hp,normal_pars_vertex:cp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:pp,clearcoat_pars_fragment:mp,iridescence_pars_fragment:gp,opaque_fragment:vp,packing:_p,premultiplied_alpha_fragment:xp,project_vertex:yp,dithering_fragment:Ap,dithering_pars_fragment:bp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Tp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:Ep,shadowmap_vertex:wp,shadowmask_pars_fragment:Rp,skinbase_vertex:Cp,skinning_pars_vertex:Pp,skinning_vertex:Lp,skinnormal_vertex:Ip,specularmap_fragment:Up,specularmap_pars_fragment:Dp,tonemapping_fragment:Np,tonemapping_pars_fragment:Fp,transmission_fragment:Bp,transmission_pars_fragment:Op,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Gp,worldpos_vertex:Hp,background_vert:Vp,background_frag:Wp,backgroundCube_vert:qp,backgroundCube_frag:Xp,cube_vert:Yp,cube_frag:Kp,depth_vert:Qp,depth_frag:Jp,distance_vert:Zp,distance_frag:jp,equirect_vert:$p,equirect_frag:tm,linedashed_vert:em,linedashed_frag:im,meshbasic_vert:nm,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:lm,meshnormal_vert:hm,meshnormal_frag:cm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:dm,meshphysical_frag:pm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:vm,points_frag:_m,shadow_vert:xm,shadow_frag:ym,sprite_vert:Am,sprite_frag:bm},Ar=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new un(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Un(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Vi});r.uniforms.tEquirect.value=e;let l=new Ae(s,r),u=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Ie),new hs(1,10,this).update(t,l),e.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,n,s);t.setRenderTarget(r)}},Po=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Ae(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===gn?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Lo(i,t,e){return new Ar(i,{minFilter:Yi,generateMipmaps:t,type:Ue,colorSpace:Fs,depthBuffer:e})}function gs(i,t,e){return new be({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Xe,blending:Vi,depthTest:!1,depthWrite:!1})}function zc(i){return gs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kc(i){return gs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mm=256,Gc=256,Tm=512,jl=class{constructor(t){this._cubeMapGenerator=new Po(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(_r(6/r),16),Mm),u=Math.min(2*l,Gc),c=2/u,a=2/l,o=Math.max(Math.sqrt(Math.max(r*r-a*a/3-c*c/6,0)),.25*a);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Lo(l,!1,!1),n.texture.minFilter=Ie);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Sm());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(o*o),f.level.value=Math.log2(h.width/u),f.sourceSize.value=u,f.radius.value=l>16?Math.ceil(4*o/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===gn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_r(s),Gc),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Sm(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Ci={basic:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([At.points,At.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([At.common,At.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([At.sprite,At.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:He([At.common,At.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:He([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ci.physical={uniforms:He([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Ro={r:0,b:0,g:0},Em=new ae,ou=new Ht;ou.set(-1,0,0,0,1,0,0,0,1);function wm(i,t,e,n,s,r){let l=new Bt(0),u=s===!0?0:1,c,a,o=null,h=0,f=null,p=new WeakMap,m=null;function v(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let _=y.mapping;(_===Xi||_===gn||_===cr||_===ur)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(S):y=t.get(y)}return y}function g(S){let y=S.background,_=p.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(S,_));let T=S.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==T){let N=y.image;if(!(N&&(y.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new jl(i)),_.renderTarget=m.fromTexture(y,T,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function d(S){let y=!1,_=v(S);_===null?M(l,u):_&&_.isColor&&(M(_,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,y){let _=v(y);_&&_.isCubeTexture?(a===void 0&&(a=new Ae(new un(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Un(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(T,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=_,a.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(ou),a.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ie,(o!==_||h!==_.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,o=_,h=_.version,f=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ae(new si(2,2),new be({name:"BackgroundMaterial",uniforms:Un(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(o!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,o=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function M(S,y){S.getRGB(Ro,Xl(i)),e.buffers.color.setClear(Ro.r,Ro.g,Ro.b,y,r)}function A(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return l},setClearColor:function(S,y=1){l.set(S),u=y,M(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(S){u=S,M(l,u)},render:d,addToRenderList:x,dispose:A}}function Rm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,l=!1;function u(U,L,E,C,D){let z=!1,I=h(U,C,E,L);r!==I&&(r=I,a(r.object)),z=p(U,C,E,D),z&&m(U,C,E,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(z||l)&&(l=!1,A(U,L,E,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function a(U){return i.bindVertexArray(U)}function o(U){return i.deleteVertexArray(U)}function h(U,L,E,C){let D=C.wireframe===!0,z=n[L.id];z===void 0&&(z={},n[L.id]=z);let I=U.isInstancedMesh===!0?U.id:0,O=z[I];O===void 0&&(O={},z[I]=O);let F=O[E.id];F===void 0&&(F={},O[E.id]=F);let H=F[D];return H===void 0&&(H=f(c()),F[D]=H),H}function f(U){let L=[],E=[],C=[];for(let D=0;D<e;D++)L[D]=0,E[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:E,attributeDivisors:C,object:U,attributes:{},index:null}}function p(U,L,E,C){let D=r.attributes,z=L.attributes,I=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let $=D[F],st=z[F];if(st===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),$===void 0||$.attribute!==st||st&&$.data!==st.data)return!0;I++}return r.attributesNum!==I||r.index!==C}function m(U,L,E,C){let D={},z=L.attributes,I=0,O=E.getAttributes();for(let F in O)if(O[F].location>=0){let $=z[F];$===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&($=U.instanceColor));let st={};st.attribute=$,$&&$.data&&(st.data=$.data),D[F]=st,I++}r.attributes=D,r.attributesNum=I,r.index=C}function v(){let U=r.newAttributes;for(let L=0,E=U.length;L<E;L++)U[L]=0}function g(U){d(U,0)}function d(U,L){let E=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;E[U]=1,C[U]===0&&(i.enableVertexAttribArray(U),C[U]=1),D[U]!==L&&(i.vertexAttribDivisor(U,L),D[U]=L)}function x(){let U=r.newAttributes,L=r.enabledAttributes;for(let E=0,C=L.length;E<C;E++)L[E]!==U[E]&&(i.disableVertexAttribArray(E),L[E]=0)}function M(U,L,E,C,D,z,I){I===!0?i.vertexAttribIPointer(U,L,E,D,z):i.vertexAttribPointer(U,L,E,C,D,z)}function A(U,L,E,C){v();let D=C.attributes,z=E.getAttributes(),I=L.defaultAttributeValues;for(let O in z){let F=z[O];if(F.location>=0){let H=D[O];if(H===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(H=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(H=U.instanceColor)),H!==void 0){let $=H.normalized,st=H.itemSize,yt=t.get(H);if(yt===void 0)continue;let q=yt.buffer,tt=yt.type,at=yt.bytesPerElement,bt=tt===i.INT||tt===i.UNSIGNED_INT||H.gpuType===qa;if(H.isInterleavedBufferAttribute){let ot=H.data,xt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Ft=H.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let rt=0;rt<F.locationSize;rt++)d(F.location+rt,ot.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<F.locationSize;rt++)g(F.location+rt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let rt=0;rt<F.locationSize;rt++)M(F.location+rt,st/F.locationSize,tt,$,xt*at,(Ft+st/F.locationSize*rt)*at,bt)}else{if(H.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)d(F.location+ot,H.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ot=0;ot<F.locationSize;ot++)g(F.location+ot);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ot=0;ot<F.locationSize;ot++)M(F.location+ot,st/F.locationSize,tt,$,st*at,st/F.locationSize*ot*at,bt)}}else if(I!==void 0){let $=I[O];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}x()}function S(){N();for(let U in n){let L=n[U];for(let E in L){let C=L[E];for(let D in C){let z=C[D];for(let I in z)o(z[I].object),delete z[I];delete C[D]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let L=n[U.id];for(let E in L){let C=L[E];for(let D in C){let z=C[D];for(let I in z)o(z[I].object),delete z[I];delete C[D]}}delete n[U.id]}function _(U){for(let L in n){let E=n[L];for(let C in E){let D=E[C];if(D[U.id]===void 0)continue;let z=D[U.id];for(let I in z)o(z[I].object),delete z[I];delete D[U.id]}}}function T(U){for(let L in n){let E=n[L],C=U.isInstancedMesh===!0?U.id:0,D=E[C];if(D!==void 0){for(let z in D){let I=D[z];for(let O in I)o(I[O].object),delete I[O];delete D[z]}delete E[C],Object.keys(E).length===0&&delete n[L]}}}function N(){R(),l=!0,r!==s&&(r=s,a(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:N,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Cm(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function l(c,a,o){o!==0&&(i.drawArraysInstanced(n,c,a,o),e.update(a,n,o))}function u(c,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,o);let f=0;for(let p=0;p<o;p++)f+=a[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=l,this.renderMultiDraw=u}function Pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(_){return!(_!==di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(_){let T=_===Ue&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==je&&_!==$e&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=c(a);o!==a&&(Ot("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:l,textureTypeReadable:u,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:A,maxSamples:S,samples:y}}function Lm(i){let t=this,e=null,n=0,s=!1,r=!1,l=new ui,u=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,o(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=o(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?o(null):a();else{let x=r?0:n,M=x*4,A=d.clippingState||null;c.value=A,A=o(m,f,M,p);for(let S=0;S!==M;++S)A[S]=e[S];d.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function o(h,f,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let d=p+v*4,x=f.matrixWorldInverse;u.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,A=p;M!==v;++M,A+=4)l.copy(h[M]).applyMatrix4(x,u),l.normal.toArray(g,A),g[A+3]=l.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Hc=256,Im=3,Um=20,lu=256,hu=16,Dm=3,Nm=new V,Fm=new Bt,Io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Po(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:l=256,position:u=Nm}=r,c=this._renderer;this._setSize(l);let a=this._allocateTarget(),o=this._getSourceTarget(!0);e>0&&(o.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Fm));let g=new hs(n,s,o);return g.position.copy(u),g.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=v,e>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hc,_r(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===gn?this._setSize(t.image.length===0?Hc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Lo(t,!1,!1),n=Math.log2(t)-Im;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bm(),this._integrationMaterial=Om());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hu);for(let l=0;l<=n;l++){let u=i.lodToRoughness(l,n);if(l>n-Dm)r.roughness.value=u,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let c=u>0?Math.log2(e)+.5*Math.log2(6/(lu*Math.pow(u,4)))+.5:0;s.roughness.value=u,s.lodBias.value=c,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bm(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Om(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zm(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Um}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function km(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?l(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===cr||p===ur)if(t.has(f)){let m=t.get(f).texture;return u(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Ar(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",a),u(v.texture,f.mapping)}else return null}}return f}function l(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===cr||p===ur,v=p===Xi||p===gn;if(m||v){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Io(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Io(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",o),g.texture):null}}}return f}function u(f,p){return p===cr?f.mapping=Xi:p===ur&&(f.mapping=gn),f}function c(f){let p=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&p++;return p===m}function a(f){let p=f.target;p.removeEventListener("dispose",a);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function o(f){let p=f.target;p.removeEventListener("dispose",o);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Gm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Hm(i,t,e,n){let s={},r=new WeakMap,l=new FinalizationRegistry(m=>delete s[m]);function u(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",u),delete s[m.id],l.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",u),s[v.id]=new WeakRef(v),l.register(v,v.id,v),e.memory.geometries++),v}function o(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,M=g.count>=65535?qs:Ws,A=new M(Math.ceil(x/3)*6,1),S=A.array;if(v!==null){let _=v.array;d=v.version;for(let T=0,N=0;T<x;T+=3){let R=_[T+0],U=_[T+1],L=_[T+2];S[N++]=R,S[N++]=U,S[N++]=U,S[N++]=L,S[N++]=L,S[N++]=R}}else{d=g.version;for(let _=0,T=0;_<x;_+=3){let N=_+0,R=_+1,U=_+2;S[T++]=N,S[T++]=R,S[T++]=R,S[T++]=U,S[T++]=U,S[T++]=N}}A.version=d;let y=r.get(m);y&&t.remove(y),r.set(m,A)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:a,update:o,getWireframeAttribute:f,dispose:p}}function Vm(i,t,e){let n;function s(h){n=h}let r,l;function u(h){r=h.type,l=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*l),e.update(f,n,1)}function a(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*l,p),e.update(f,n,p))}function o(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=u,this.render=c,this.renderInstances=a,this.renderMultiDraw=o}function Wm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,l,u){switch(e.calls++,l){case i.TRIANGLES:e.triangles+=u*(r/3);break;case i.LINES:e.lines+=u*(r/2);break;case i.LINE_STRIP:e.lines+=u*(r-1);break;case i.LINE_LOOP:e.lines+=u*r;break;case i.POINTS:e.points+=u*r;break;default:kt("WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qm(i,t,e){let n=new WeakMap,s=new oe;function r(l,u,c){let a=l.morphTargetInfluences,o=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,h=o!==void 0?o.length:0,f=n.get(u);if(f===void 0||f.count!==h){let N=function(){_.dispose(),n.delete(u),u.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let p=u.morphAttributes.position!==void 0,m=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,g=u.morphAttributes.position||[],d=u.morphAttributes.normal||[],x=u.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let A=u.attributes.position.count*M,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let y=new Float32Array(A*S*4*h),_=new ks(y,A,S,h);_.type=$e,_.needsUpdate=!0;let T=M*4;for(let R=0;R<h;R++){let U=g[R],L=d[R],E=x[R],C=A*S*4*R;for(let D=0;D<U.count;D++){let z=D*T;p===!0&&(s.fromBufferAttribute(U,D),y[C+z+0]=s.x,y[C+z+1]=s.y,y[C+z+2]=s.z,y[C+z+3]=0),m===!0&&(s.fromBufferAttribute(L,D),y[C+z+4]=s.x,y[C+z+5]=s.y,y[C+z+6]=s.z,y[C+z+7]=0),v===!0&&(s.fromBufferAttribute(E,D),y[C+z+8]=s.x,y[C+z+9]=s.y,y[C+z+10]=s.z,y[C+z+11]=E.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Nt(A,S)},n.set(u,f),u.addEventListener("dispose",N)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let p=0;for(let v=0;v<a.length;v++)p+=a[v];let m=u.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xm(i,t,e,n,s){let r=new WeakMap;function l(a){let o=s.render.frame,h=a.geometry,f=t.get(a,h);if(r.get(f)!==o&&(t.update(f),r.set(f,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==o&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let p=a.skeleton;r.get(p)!==o&&(p.update(),r.set(p,o))}return f}function u(){r=new WeakMap}function c(a){let o=a.target;o.removeEventListener("dispose",c),n.releaseStatesOfObject(o),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:l,dispose:u}}var Ym={[nr]:"LINEAR_TONE_MAPPING",[sr]:"REINHARD_TONE_MAPPING",[rr]:"CINEON_TONE_MAPPING",[ar]:"ACES_FILMIC_TONE_MAPPING",[lr]:"AGX_TONE_MAPPING",[hr]:"NEUTRAL_TONE_MAPPING",[or]:"CUSTOM_TONE_MAPPING"};function Km(i,t,e,n,s,r){let l=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,c=null,a=null,o=new Se;o.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new os({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(o,h),p=new ls(-1,1,1,-1,0,1),m=null,v=null,g=!1,d,x=null,M=[],A=!1,S=performance.now();this.setSize=function(y,_){l.setSize(y,_),u!==null&&u.setSize(y,_),c!==null&&c.setSize(y,_);for(let T=0;T<M.length;T++){let N=M[T];N.setSize&&N.setSize(y,_)}},this.setEffects=function(y){M=y,A=M.length>0&&M[0].isRenderPass===!0;let _=l.width,T=l.height;M.length>0&&u===null&&(u=new Re(_,T,{type:Ue,depthBuffer:!1,stencilBuffer:!1}),c=new Re(_,T,{type:Ue,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&M.some(R=>R.needsDepthTexture===!0);N!==(l.depthTexture!==null)&&(N===!0&&a===null&&(a=new Hi(_,T),r===!0&&(a.format=wi,a.type=In)),l.dispose(),l.depthTexture=N?a:null,l.resolveDepthBuffer=N,l.storeMultisampledDepthBuffer=N);for(let R=0;R<M.length;R++){let U=M[R];U.setSize&&U.setSize(_,T),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(a)}},this.begin=function(y,_){if(g||y.toneMapping===Ei&&M.length===0)return!1;if(x=_,_!==null){let T=_.width,N=_.height;(l.width!==T||l.height!==N)&&this.setSize(T,N)}return A===!1&&y.setRenderTarget(l),d=y.toneMapping,y.toneMapping=Ei,!0},this.hasRenderPass=function(){return A},this.end=function(y){y.toneMapping=d,g=!0;let _=performance.now(),T=(_-S)/1e3;S=_;let N=l,R=u;for(let U=0;U<M.length;U++){let L=M[U];L.enabled!==!1&&(L.render(y,R,N,T),L.needsSwap!==!1&&(N=R,R=R===u?c:u))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,h.defines={},Qt.getTransfer(m)===ie&&(h.defines.SRGB_TRANSFER="");let U=Ym[v];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,y.setRenderTarget(x),y.render(f,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),o.dispose(),h.dispose()}}var cu=new ke,uu=new Hi(1,1),fu=new Ks(1),du=new ks,pu=new ba,mu=new Ys,Vc=[],Wc=[],qc=new Float32Array(16),Xc=new Float32Array(9),Yc=new Float32Array(4);function vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),t!==0){n.toArray(r,0);for(let l=1,u=0;l!==t;++l)u+=e,i[l].toArray(r,u)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Do(i,t){let e=Wc[t];e===void 0&&(e=new Int32Array(t),Wc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Yc.set(n),i.uniformMatrix2fv(this.addr,!1,Yc),Pe(e,n)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Xc.set(n),i.uniformMatrix3fv(this.addr,!1,Xc),Pe(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;qc.set(n),i.uniformMatrix4fv(this.addr,!1,qc),Pe(e,n)}}function ig(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function ag(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function No(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=No(uu):r=cu,e.setTexture2D(t||r,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pu,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=No(fu):r=mu,e.setTextureCube(t||r,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||du,s)}function pg(i){switch(i){case 5126:return Qm;case 35664:return Jm;case 35665:return Zm;case 35666:return jm;case 35674:return $m;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ig;case 35667:case 35671:return ng;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return dg}}function mg(i,t){i.uniform1fv(this.addr,t)}function gg(i,t){let e=vs(t,this.size,2);i.uniform2fv(this.addr,e)}function vg(i,t){let e=vs(t,this.size,3);i.uniform3fv(this.addr,e)}function _g(i,t){let e=vs(t,this.size,4);i.uniform4fv(this.addr,e)}function xg(i,t){let e=vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yg(i,t){let e=vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ag(i,t){let e=vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Tg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function Eg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Rg(i,t){i.uniform3uiv(this.addr,t)}function Cg(i,t){i.uniform4uiv(this.addr,t)}function Pg(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let l;this.type===i.SAMPLER_2D_SHADOW?l=No(uu):l=cu;for(let u=0;u!==s;++u)e.setTexture2D(t[u]||l,r[u])}function Lg(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||pu,r[l])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=No(fu):l=mu;for(let u=0;u!==s;++u)e.setTextureCube(t[u]||l,r[u])}function Ug(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||du,r[l])}function Dg(i){switch(i){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return Ag;case 5124:case 35670:return bg;case 35667:case 35671:return Mg;case 35668:case 35672:return Tg;case 35669:case 35673:return Sg;case 5125:return Eg;case 36294:return wg;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return Ug}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pg(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,l=s.length;r!==l;++r){let u=s[r];u.setValue(t,e[u.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function Kc(i,t){i.seq.push(t),i.map[t.id]=t}function Ng(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),l=Jl.lastIndex,u=r[1],c=r[2]==="]",a=r[3];if(c&&(u=u|0),a===void 0||a==="["&&l+2===s){Kc(e,a===void 0?new $l(u,i,t):new th(u,i,t));break}else{let h=e.map[u];h===void 0&&(h=new eh(u),Kc(e,h)),e=h}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let u=t.getActiveUniform(e,l),c=t.getUniformLocation(e,u.name);Ng(u,c,this)}let s=[],r=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(l):r.push(l);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,l=e.length;r!==l;++r){let u=e[r],c=n[u.id];c.needsUpdate!==!1&&u.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let l=t[s];l.id in e&&n.push(l)}return n}};function Qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fg=37297,Bg=0;function Og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let l=s;l<r;l++){let u=l+1;n.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return n.join(`
`)}var Jc=new Ht;function zg(i){Qt._getMatrix(Jc,Qt.workingColorSpace,i);let t=`mat3( ${Jc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Bs:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ot("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let l=/ERROR: 0:(\d+)/.exec(r);if(l){let u=parseInt(l[1]);return e.toUpperCase()+`

`+r+`

`+Og(i.getShaderSource(t),u)}else return r}function kg(i,t){let e=zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gg={[nr]:"Linear",[sr]:"Reinhard",[rr]:"Cineon",[ar]:"ACESFilmic",[lr]:"AgX",[hr]:"Neutral",[or]:"Custom"};function Hg(i,t){let e=Gg[t];return e===void 0?(Ot("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Co=new V;function Vg(){Qt.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function qg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),l=r.name,u=1;r.type===i.FLOAT_MAT2&&(u=2),r.type===i.FLOAT_MAT3&&(u=3),r.type===i.FLOAT_MAT4&&(u=4),e[l]={type:r.type,location:i.getAttribLocation(t,l),locationSize:u}}return e}function yr(i){return i!==""}function jc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $c(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Yg,Kg)}function Kg(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(Qg,Jg)}function Jg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Zg={[ir]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function jg(i){return Zg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[gn]:"ENVMAP_MODE_REFRACTION"};function t0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var e0={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[_c]:"ENVMAP_BLENDING_MIX",[xc]:"ENVMAP_BLENDING_ADD"};function i0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e0[i.combine]||"ENVMAP_BLENDING_NONE"}function n0(i,t,e,n){let s=i.getContext(),r=e.defines,l=e.vertexShader,u=e.fragmentShader,c=jg(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=t0(e),h=i0(e),f=Wg(e),p=qg(r),m=s.createProgram(),v,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(v=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),l=ih(l),l=jc(l,e),l=$c(l,e),u=ih(u),u=jc(u,e),u=$c(u,e),l=tu(l),u=tu(u),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+v+l,M=d+g+u,A=Qc(s,s.VERTEX_SHADER,x),S=Qc(s,s.FRAGMENT_SHADER,M);s.attachShader(m,A),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(A)||"",E=s.getShaderInfoLog(S)||"",C=U.trim(),D=L.trim(),z=E.trim(),I=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,A,S);else{let F=Zc(s,A,"vertex"),H=Zc(s,S,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+F+`
`+H)}else C!==""?Ot("WebGLProgram: Program Info Log:",C):(D===""||z==="")&&(O=!1);O&&(R.diagnostics={runnable:I,programLog:C,vertexShader:{log:D,prefix:v},fragmentShader:{log:z,prefix:g}})}s.deleteShader(A),s.deleteShader(S),_=new ms(s,m),T=Xg(s,m)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,Fg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=S,this}var s0=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=s0++,this.code=t,this.usedTimes=0}};function r0(i){return i===vn||i===gr||i===vr}function a0(i,t,e,n,s,r){let l=new Gs,u=new nh,c=new Set,a=[],o=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,T,N,R,U,L){let E=R.fog,C=U.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=t.get(_.envMap||D,z),O=f[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&Ot("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=H!==void 0?H.length:0,st=0;C.morphAttributes.position!==void 0&&(st=1),C.morphAttributes.normal!==void 0&&(st=2),C.morphAttributes.color!==void 0&&(st=3);let yt,q,tt,at;if(O){let gt=Ci[O];yt=gt.vertexShader,q=gt.fragmentShader}else{yt=_.vertexShader,q=_.fragmentShader;let gt=u.getVertexShaderStage(_),Wt=u.getFragmentShaderStage(_);u.update(_,gt,Wt),tt=gt.id,at=Wt.id}let bt=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),xt=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,rt=!!_.map,St=!!_.matcap,Gt=!!I,Dt=Gt&&I.isPMREMTexture===!0,jt=!!_.aoMap,Ut=!!_.lightMap,$t=!!_.bumpMap&&_.wireframe===!1,Yt=!!_.normalMap,xe=!!_.displacementMap,Zt=!!_.emissiveMap,de=!!_.metalnessMap,ce=!!_.roughnessMap,ge=_.anisotropy>0,G=_.clearcoat>0,Ee=_.diffuseRoughness>0,le=_.dispersion>0,se=_.retroreflectivity>0,ct=_.iridescence>0,re=_.sheen>0,Lt=_.transmission>0,Et=ge&&!!_.anisotropyMap,P=G&&!!_.clearcoatMap,b=G&&!!_.clearcoatNormalMap,W=G&&!!_.clearcoatRoughnessMap,it=Ee&&!!_.diffuseRoughnessMap,j=ct&&!!_.iridescenceMap,ut=ct&&!!_.iridescenceThicknessMap,ht=re&&!!_.sheenColorMap,J=re&&!!_.sheenRoughnessMap,Z=!!_.specularMap,dt=!!_.specularColorMap,Mt=!!_.specularIntensityMap,B=Lt&&!!_.transmissionMap,Q=Lt&&!!_.thicknessMap,nt=!!_.gradientMap,lt=!!_.alphaMap,ft=_.alphaTest>0,vt=!!_.alphaHash,Pt=!!_.extensions,et=Ei;_.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Vt=Dt?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Rt={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:yt,fragmentShader:q,defines:_.defines,customVertexShaderID:tt,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:xt,instancingColor:xt&&U.instanceColor!==null,instancingMorph:xt&&U.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:rt,matcap:St,envMap:Gt,envMapMode:Gt&&I.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?Vt.length-1:null,envMapSize:Dt?Vt[0].width:null,aoMap:jt,lightMap:Ut,bumpMap:$t,normalMap:Yt,displacementMap:xe,emissiveMap:Zt,normalMapObjectSpace:Yt&&_.normalMapType===bc,normalMapTangentSpace:Yt&&_.normalMapType===Bl,packedNormalMap:Yt&&_.normalMapType===Bl&&r0(_.normalMap.format),metalnessMap:de,roughnessMap:ce,anisotropy:ge,anisotropyMap:Et,clearcoat:G,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Ee,diffuseRoughnessMap:it,dispersion:le,retroreflection:se,iridescence:ct,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:re,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:Z,specularColorMap:dt,specularIntensityMap:Mt,transmission:Lt,transmissionMap:B,thicknessMap:Q,gradientMap:nt,opaque:_.transparent===!1&&_.blending===Wi&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:ft,alphaHash:vt,combine:_.combine,mapUv:rt&&p(_.map.channel),aoMapUv:jt&&p(_.aoMap.channel),lightMapUv:Ut&&p(_.lightMap.channel),bumpMapUv:$t&&p(_.bumpMap.channel),normalMapUv:Yt&&p(_.normalMap.channel),displacementMapUv:xe&&p(_.displacementMap.channel),emissiveMapUv:Zt&&p(_.emissiveMap.channel),metalnessMapUv:de&&p(_.metalnessMap.channel),roughnessMapUv:ce&&p(_.roughnessMap.channel),anisotropyMapUv:Et&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(_.sheenRoughnessMap.channel),specularMapUv:Z&&p(_.specularMap.channel),specularColorMapUv:dt&&p(_.specularColorMap.channel),specularIntensityMapUv:Mt&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:Q&&p(_.thicknessMap.channel),alphaMapUv:lt&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Yt||ge),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(rt||lt),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:st,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:rt&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:Zt&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===Xe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Pt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&_.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)T.push(N),T.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(T,_),d(T,_)),T.push(_.customProgramCacheKey),T.join()}function g(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function d(_,T){l.disableAll(),T.instancing&&l.enable(0),T.instancingColor&&l.enable(1),T.instancingMorph&&l.enable(2),T.matcap&&l.enable(3),T.envMap&&l.enable(4),T.normalMapObjectSpace&&l.enable(5),T.normalMapTangentSpace&&l.enable(6),T.clearcoat&&l.enable(7),T.iridescence&&l.enable(8),T.alphaTest&&l.enable(9),T.vertexColors&&l.enable(10),T.vertexAlphas&&l.enable(11),T.vertexUv1s&&l.enable(12),T.vertexUv2s&&l.enable(13),T.vertexUv3s&&l.enable(14),T.vertexTangents&&l.enable(15),T.anisotropy&&l.enable(16),T.alphaHash&&l.enable(17),T.batching&&l.enable(18),T.dispersion&&l.enable(19),T.retroreflection&&l.enable(24),T.diffuseRoughness&&l.enable(25),T.batchingColor&&l.enable(20),T.gradientMap&&l.enable(21),T.packedNormalMap&&l.enable(22),T.vertexNormals&&l.enable(23),_.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),T.numLightProbeGrids>0&&l.enable(22),T.hasPositionAttribute&&l.enable(23),_.push(l.mask)}function x(_){let T=f[_.type],N;if(T){let R=Ci[T];N=Qi.clone(R.uniforms)}else N=_.uniforms;return N}function M(_,T){let N=o.get(T);return N!==void 0?++N.usedTimes:(N=new n0(i,T,_,s),a.push(N),o.set(T,N)),N}function A(_){if(--_.usedTimes===0){let T=a.indexOf(_);a[T]=a[a.length-1],a.pop(),o.delete(_.cacheKey),_.destroy()}}function S(_){u.remove(_)}function y(){u.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:A,releaseShaderCache:S,programs:a,dispose:y}}function o0(){let i=new WeakMap;function t(l){return i.has(l)}function e(l){let u=i.get(l);return u===void 0&&(u={},i.set(l,u)),u}function n(l){i.delete(l)}function s(l,u,c){i.get(l)[u]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function l0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function l(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function u(f,p,m,v,g,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:m,materialVariant:l(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=m,x.materialVariant=l(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=d),t++,x}function c(f,p,m,v,g,d,x){x.reversedDepth===!0&&(g=-g);let M=u(f,p,m,v,g,d);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function a(f,p,m,v,g,d){let x=u(f,p,m,v,g,d);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function o(f,p){e.length>1&&e.sort(f||l0),n.length>1&&n.sort(p||iu),s.length>1&&s.sort(p||iu)}function h(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:h,sort:o}}function h0(){let i=new WeakMap;function t(n,s){let r=i.get(n),l;return r===void 0?(l=new nu,i.set(n,[l])):s>=r.length?(l=new nu,r.push(l)):l=r[s],l}function e(){i=new WeakMap}return{get:t,dispose:e}}function c0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Bt};break;case"SpotLight":e={position:new V,direction:new V,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function u0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var f0=0;function d0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p0(i){let t=new c0,e=u0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ae,l=new ae;function u(a){let o=0,h=0,f=0,p=0,m=0,v=0,g=0,d=0,x=0,M=0,A=0,S=0,y=0,_=0,T=0,N=0;a.sort(d0);for(let U=0,L=a.length;U<L;U++){let E=a[U],C=E.color,D=E.intensity,z=E.distance,I=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===vn?I=E.shadow.map.texture:I=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)o+=C.r*D,h+=C.g*D,f+=C.b*D;else if(E.isSunLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,H=e.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=H,n.sunShadowMap[m]=I;let $=F.getViewportCount();for(let st=0;st<$;st++)n.sunShadowMatrix[v+st]=F.getMatrix(st),n.sunShadowCascade[v+st]=F._cascadeData[st];v+=$,m++}n.sun[p]=O,p++}else if(E.isDirectionalLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let F=E.shadow,H=e.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.directionalShadow[g]=H,n.directionalShadowMap[g]=I,n.directionalShadowMatrix[g]=E.shadow.matrix,S++}n.directional[g]=O,g++}else if(E.isSpotLight){let O=t.get(E);O.position.setFromMatrixPosition(E.matrixWorld),O.color.copy(C).multiplyScalar(D),O.distance=z,O.coneCos=Math.cos(E.angle),O.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),O.decay=E.decay,n.spot[x]=O;let F=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,F.updateMatrices(E),E.castShadow&&N++),n.spotLightMatrix[x]=F.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=I,_++}x++}else if(E.isRectAreaLight){let O=t.get(E);O.color.copy(C).multiplyScalar(D),O.halfWidth.set(E.width*.5,0,0),O.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=O,M++}else if(E.isPointLight){let O=t.get(E);if(O.color.copy(E.color).multiplyScalar(E.intensity),O.distance=E.distance,O.decay=E.decay,E.castShadow){let F=E.shadow,H=e.get(E);H.shadowIntensity=F.intensity,H.shadowBias=F.bias,H.shadowNormalBias=F.normalBias,H.shadowRadius=F.radius,H.shadowMapSize=F.mapSize,H.shadowCameraNear=F.camera.near,H.shadowCameraFar=F.camera.far,n.pointShadow[d]=H,n.pointShadowMap[d]=I,n.pointShadowMatrix[d]=E.shadow.matrix,y++}n.point[d]=O,d++}else if(E.isHemisphereLight){let O=t.get(E);O.skyColor.copy(E.color).multiplyScalar(D),O.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[A]=O,A++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==d||R.spotLength!==x||R.rectAreaLength!==M||R.hemiLength!==A||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=M,n.point.length=d,n.hemi.length=A,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,R.sunLength=p,R.directionalLength=g,R.pointLength=d,R.spotLength=x,R.rectAreaLength=M,R.hemiLength=A,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=T,n.version=f0++)}function c(a,o){let h=0,f=0,p=0,m=0,v=0,g=0,d=o.matrixWorldInverse;for(let x=0,M=a.length;x<M;x++){let A=a[x];if(A.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(d),h++}else if(A.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),f++}else if(A.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),m++}else if(A.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),l.identity(),r.copy(A.matrixWorld),r.premultiply(d),l.extractRotation(r),S.halfWidth.set(A.width*.5,0,0),S.halfHeight.set(0,A.height*.5,0),S.halfWidth.applyMatrix4(l),S.halfHeight.applyMatrix4(l),v++}else if(A.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(A.matrixWorld),S.position.applyMatrix4(d),p++}else if(A.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(A.matrixWorld),S.direction.transformDirection(d),g++}}}return{setup:u,setupView:c,state:n}}function su(i){let t=new p0(i),e=[],n=[],s=[];function r(h){o.camera=h,e.length=0,n.length=0,s.length=0}function l(h){h.isLightProbeGrid?s.push(h):e.push(h)}function u(h){n.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function a(h){t.setupView(e,h)}let o={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:o,setupLights:c,setupLightsView:a,pushLight:l,pushShadow:u}}function m0(i){let t=new WeakMap;function e(s,r=0){let l=t.get(s),u;return l===void 0?(u=new su(i),t.set(s,[u])):r>=l.length?(u=new su(i),l.push(u)):u=l[r],u}function n(){t=new WeakMap}return{get:e,dispose:n}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],x0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ru=new ae,xr=new V,Zl=new V;function y0(i,t,e){let n=new Cn,s=new Nt,r=new Nt,l=new oe,u=new Pa,c=new La,a={},o=e.maxTextureSize,h={[mn]:Xe,[Xe]:mn,[Ge]:Ge},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:g0,fragmentShader:v0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ae(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let d=this.type;this.render=function(y,_,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===ec&&(Ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let E=d!==this.type;E&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=y.length;C<D;C++){let z=y[C],I=z.shadow;if(I===void 0){Ot("WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let O=I.getFrameExtents();s.multiply(O),r.copy(I.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(r.x=Math.floor(o/O.x),s.x=r.x*O.x,I.mapSize.x=r.x),s.y>o&&(r.y=Math.floor(o/O.y),s.y=r.y*O.y,I.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=F,I.map===null||E===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===cs){if(z.isPointLight){Ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Re(s.x,s.y,{format:vn,type:Ue,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),I.map.texture.name=z.name+".shadowMap",I.map.depthTexture=new Hi(s.x,s.y,$e),I.map.depthTexture.name=z.name+".shadowMapDepth",I.map.depthTexture.format=yi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=_e,I.map.depthTexture.magFilter=_e}else z.isPointLight?(I.map=new Ar(s.x),I.map.depthTexture=new Ks(s.x,fi)):(I.map=new Re(s.x,s.y),I.map.depthTexture=new Hi(s.x,s.y,fi)),I.map.depthTexture.name=z.name+".shadowMap",I.map.depthTexture.format=yi,this.type===ir?(I.map.depthTexture.compareFunction=F?zl:Ol,I.map.depthTexture.minFilter=Ie,I.map.depthTexture.magFilter=Ie):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=_e,I.map.depthTexture.magFilter=_e);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let H=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();z.isPointLight!==!0&&I.updateMatrices(z,T);let $=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:T.layers;for(let st=0;st<H;st++){let yt=I.getCamera(st);if(z.isPointLight){let q=I.camera,tt=I.matrix,at=z.distance||q.far;at!==q.far&&(q.far=at,q.updateProjectionMatrix()),xr.setFromMatrixPosition(z.matrixWorld),q.position.copy(xr),Zl.copy(q.position),Zl.add(_0[st]),q.up.copy(x0[st]),q.lookAt(Zl),q.updateMatrixWorld(),tt.makeTranslation(-xr.x,-xr.y,-xr.z),ru.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(ru,q.coordinateSystem,q.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,st),i.clear();else{st===0&&(i.setRenderTarget(I.map),i.clear());let q=I.getViewport(st);l.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(l)}n=I.getFrustum(st),A(_,T,yt,z,$,this.type)}I.isPointLightShadow!==!0&&this.type===cs&&x(I,T),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(N,R,U)};function x(y,_){let T=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Re(s.x,s.y,{format:vn,type:Ue}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,T,f,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,T,p,v,null)}function M(y,_,T,N){let R=null,U=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?c:u,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,E=_.uuid,C=a[L];C===void 0&&(C={},a[L]=C);let D=C[E];D===void 0&&(D=R.clone(),C[E]=D,_.addEventListener("dispose",S)),R=D}if(R.visible=_.visible,R.wireframe=_.wireframe,N===cs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=T}return R}function A(y,_,T,N,R,U){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===cs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let C=t.update(y),D=y.material;if(Array.isArray(D)){let z=C.groups;for(let I=0,O=z.length;I<O;I++){let F=z[I],H=D[F.materialIndex];if(H&&H.visible){let $=M(y,H,N,U);y.onBeforeShadow(i,y,_,T,C,$,F),i.renderBufferDirect(T,null,C,$,y,F),y.onAfterShadow(i,y,_,T,C,$,F)}}}else if(D.visible){let z=M(y,D,N,U);y.onBeforeShadow(i,y,_,T,C,z,null),i.renderBufferDirect(T,null,C,z,y,null),y.onAfterShadow(i,y,_,T,C,z,null)}}let E=y.children;for(let C=0,D=E.length;C<D;C++)A(E[C],_,T,N,R,U)}function S(y){y.target.removeEventListener("dispose",S);for(let T in a){let N=a[T],R=y.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function A0(i,t){function e(){let B=!1,Q=new oe,nt=null,lt=new oe(0,0,0,0);return{setMask:function(ft){nt!==ft&&!B&&(i.colorMask(ft,ft,ft,ft),nt=ft)},setLocked:function(ft){B=ft},setClear:function(ft,vt,Pt,et,Vt){Vt===!0&&(ft*=et,vt*=et,Pt*=et),Q.set(ft,vt,Pt,et),lt.equals(Q)===!1&&(i.clearColor(ft,vt,Pt,et),lt.copy(Q))},reset:function(){B=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let B=!1,Q=!1,nt=null,lt=null,ft=null;return{setReversed:function(vt){if(Q!==vt){let Pt=t.get("EXT_clip_control");vt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),Q=vt;let et=ft;ft=null,this.setClear(et)}},getReversed:function(){return Q},setTest:function(vt){vt?ot(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!B&&(i.depthMask(vt),nt=vt)},setFunc:function(vt){if(Q&&(vt=Uc[vt]),lt!==vt){switch(vt){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case $n:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=vt}},setLocked:function(vt){B=vt},setClear:function(vt){ft!==vt&&(ft=vt,Q&&(vt=1-vt),i.clearDepth(vt))},reset:function(){B=!1,nt=null,lt=null,ft=null,Q=!1}}}function s(){let B=!1,Q=null,nt=null,lt=null,ft=null,vt=null,Pt=null,et=null,Vt=null;return{setTest:function(Rt){B||(Rt?ot(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Rt){Q!==Rt&&!B&&(i.stencilMask(Rt),Q=Rt)},setFunc:function(Rt,gt,Wt){(nt!==Rt||lt!==gt||ft!==Wt)&&(i.stencilFunc(Rt,gt,Wt),nt=Rt,lt=gt,ft=Wt)},setOp:function(Rt,gt,Wt){(vt!==Rt||Pt!==gt||et!==Wt)&&(i.stencilOp(Rt,gt,Wt),vt=Rt,Pt=gt,et=Wt)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Vt!==Rt&&(i.clearStencil(Rt),Vt=Rt)},reset:function(){B=!1,Q=null,nt=null,lt=null,ft=null,vt=null,Pt=null,et=null,Vt=null}}}let r=new e,l=new n,u=new s,c={},a=new WeakMap,o={},h={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,x=null,M=null,A=null,S=null,y=null,_=null,T=new Bt(0,0,0),N=0,R=!1,U=null,L=null,E=null,C=null,D=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,O=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),I=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),I=O>=2);let H=null,$={},st=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),q=new oe().fromArray(st),tt=new oe().fromArray(yt);function at(B,Q,nt,lt){let ft=new Uint8Array(4),vt=i.createTexture();i.bindTexture(B,vt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<nt;Pt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Q+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return vt}let bt={};bt[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),l.setClear(1),u.setClear(0),ot(i.DEPTH_TEST),l.setFunc($n),Yt(!1),xe(Tl),ot(i.CULL_FACE),Ut(Vi);function ot(B){o[B]!==!0&&(i.enable(B),o[B]=!0)}function xt(B){o[B]!==!1&&(i.disable(B),o[B]=!1)}function Ft(B,Q){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Q&&f[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),f[i.DRAW_FRAMEBUFFER]=Q,f[i.READ_FRAMEBUFFER]=Q,!0):f[B]===Q?!1:(i.bindFramebuffer(B,Q),f[B]=Q,!0)}function rt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function St(B,Q){let nt=m,lt=!1;if(B){nt=p.get(Q),nt===void 0&&(nt=[],p.set(Q,nt));let ft=B.textures;if(nt.length!==ft.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Pt=ft.length;vt<Pt;vt++)nt[vt]=i.COLOR_ATTACHMENT0+vt;nt.length=ft.length,lt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(nt)}function Gt(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let Dt={[qi]:i.FUNC_ADD,[ic]:i.FUNC_SUBTRACT,[nc]:i.FUNC_REVERSE_SUBTRACT};Dt[sc]=i.MIN,Dt[rc]=i.MAX;let jt={[ac]:i.ZERO,[Ln]:i.ONE,[oc]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[dc]:i.SRC_ALPHA_SATURATE,[uc]:i.DST_COLOR,[hc]:i.DST_ALPHA,[lc]:i.ONE_MINUS_SRC_COLOR,[us]:i.ONE_MINUS_SRC_ALPHA,[fc]:i.ONE_MINUS_DST_COLOR,[cc]:i.ONE_MINUS_DST_ALPHA,[pc]:i.CONSTANT_COLOR,[mc]:i.ONE_MINUS_CONSTANT_COLOR,[gc]:i.CONSTANT_ALPHA,[vc]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(B,Q,nt,lt,ft,vt,Pt,et,Vt,Rt){if(B===Vi){g===!0&&(xt(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),B!==Va){if(B!==d||Rt!==R){if((x!==qi||S!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,S=qi),Rt)switch(B){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",B);break}else switch(B){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",B);break}M=null,A=null,y=null,_=null,T.set(0,0,0),N=0,d=B,R=Rt}return}ft=ft||Q,vt=vt||nt,Pt=Pt||lt,(Q!==x||ft!==S)&&(i.blendEquationSeparate(Dt[Q],Dt[ft]),x=Q,S=ft),(nt!==M||lt!==A||vt!==y||Pt!==_)&&(i.blendFuncSeparate(jt[nt],jt[lt],jt[vt],jt[Pt]),M=nt,A=lt,y=vt,_=Pt),(et.equals(T)===!1||Vt!==N)&&(i.blendColor(et.r,et.g,et.b,Vt),T.copy(et),N=Vt),d=B,R=!1}function $t(B,Q){B.side===Ge?xt(i.CULL_FACE):ot(i.CULL_FACE);let nt=B.side===Xe;Q&&(nt=!nt),Yt(nt),B.blending===Wi&&B.transparent===!1?Ut(Vi):Ut(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),r.setMask(B.colorWrite);let lt=B.stencilWrite;u.setTest(lt),lt&&(u.setMask(B.stencilWriteMask),u.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),u.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),de(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function xe(B){B!==$h?(ot(i.CULL_FACE),B!==L&&(B===Tl?i.cullFace(i.BACK):B===tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),L=B}function Zt(B){B!==E&&(I&&i.lineWidth(B),E=B)}function de(B,Q,nt){B?(ot(i.POLYGON_OFFSET_FILL),(C!==Q||D!==nt)&&(C=Q,D=nt,l.getReversed()&&(Q=-Q,nt=-nt),i.polygonOffset(Q,nt))):xt(i.POLYGON_OFFSET_FILL)}function ce(B){B?ot(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function ge(B){B===void 0&&(B=i.TEXTURE0+z-1),H!==B&&(i.activeTexture(B),H=B)}function G(B,Q,nt){nt===void 0&&(H===null?nt=i.TEXTURE0+z-1:nt=H);let lt=$[nt];lt===void 0&&(lt={type:void 0,texture:void 0},$[nt]=lt),(lt.type!==B||lt.texture!==Q)&&(H!==nt&&(i.activeTexture(nt),H=nt),i.bindTexture(B,Q||bt[B]),lt.type=B,lt.texture=Q)}function Ee(){let B=$[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function ct(){try{i.texSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function re(){try{i.texSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function P(){try{i.texStorage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function b(){try{i.texStorage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function W(){try{i.texImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function it(){try{i.texImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function j(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function ut(B,Q){h[B]!==Q&&(i.pixelStorei(B,Q),h[B]=Q)}function ht(B){q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function J(B){tt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),tt.copy(B))}function Z(B,Q){let nt=a.get(Q);nt===void 0&&(nt=new WeakMap,a.set(Q,nt));let lt=nt.get(B);lt===void 0&&(lt=i.getUniformBlockIndex(Q,B.name),i.uniformBlockBinding(Q,lt,lt),nt.set(B,lt))}function dt(B,Q,nt){let ft=a.get(Q).get(B);c[ft]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,nt),c[ft]=nt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},h={},H=null,$={},f={},c={},p=new WeakMap,m=[],v=null,g=!1,d=null,x=null,M=null,A=null,S=null,y=null,_=null,T=new Bt(0,0,0),N=0,R=!1,U=null,L=null,E=null,C=null,D=null,q.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),l.reset(),u.reset()}return{buffers:{color:r,depth:l,stencil:u},enable:ot,disable:xt,bindFramebuffer:Ft,getBoundFramebuffer:rt,drawBuffers:St,useProgram:Gt,setBlending:Ut,setMaterial:$t,setFlipSided:Yt,setCullFace:xe,setLineWidth:Zt,setPolygonOffset:de,setScissorTest:ce,activeTexture:ge,bindTexture:G,unbindTexture:Ee,compressedTexImage2D:le,compressedTexImage3D:se,texImage2D:W,texImage3D:it,pixelStorei:ut,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:dt,texStorage2D:P,texStorage3D:b,texSubImage2D:ct,texSubImage3D:re,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Et,scissor:ht,viewport:J,reset:Mt}}function b0(i,t,e,n,s,r,l){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Nt,o=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,b){return g?new OffscreenCanvas(P,b):zs("canvas")}function x(P,b,W){let it=1,j=Et(P);if((j.width>W||j.height>W)&&(it=W/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ut=Math.floor(it*j.width),ht=Math.floor(it*j.height);f===void 0&&(f=d(ut,ht));let J=b?d(ut,ht):f;return J.width=ut,J.height=ht,J.getContext("2d").drawImage(P,0,0,ut,ht),Ot("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+ht+")."),J}else return"data"in P&&Ot("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),P;return P}function M(P){return P.type===$e&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function A(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,b,W,it,j,ut=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ht;it&&(ht=t.get("EXT_texture_norm16"),ht||Ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=b;if(b===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),W===i.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),b===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),W===i.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),W===i.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),b===i.RGBA){let Z=ut?Bs:Qt.getTransfer(j);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Z===ie?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),W===i.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(P,b){let W;return P?b===null||b===fi||b===In?W=i.DEPTH24_STENCIL8:b===$e?W=i.DEPTH32F_STENCIL8:b===fs&&(W=i.DEPTH24_STENCIL8,Ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===In?W=i.DEPTH_COMPONENT24:b===$e?W=i.DEPTH_COMPONENT32F:b===fs&&(W=i.DEPTH_COMPONENT16),W}function T(P,b){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==_e&&P.minFilter!==Ie?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function N(P){let b=new WeakRef(P);n.get(P).__ref=b,m.add(b),v.register(P,b,b)}function R(P){let b=n.get(P).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function U(P){E(P.target)}function L(P){C(P.target)}function E(P){P.removeEventListener("dispose",U),R(P),z(P),P.isVideoTexture&&o.delete(P),P.isHTMLTexture&&h.delete(P)}function C(P){P.removeEventListener("dispose",L),R(P),O(P)}function D(){for(let P of m){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):E(b))}m.clear(),h.clear()}function z(P){let b=n.get(P);if(b.__webglInit===void 0)return;let W=P.source,it=p.get(W);if(it){let j=it[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&I(P),Object.keys(it).length===0&&p.delete(W)}n.remove(P)}function I(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let W=P.source,it=p.get(W);delete it[b.__cacheKey],l.memory.textures--}function O(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&E(W),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ut=0;ut<b.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(b.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let it=P.textures;for(let j=0,ut=it.length;j<ut;j++){let ht=n.get(it[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),l.memory.textures--),n.remove(it[j])}n.remove(P)}let F=0;function H(){F=0}function $(){return F}function st(P){F=P}function yt(){let P=F;return P>=s.maxTextures&&Ot("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function q(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function tt(P,b){let W=n.get(P);if(P.isVideoTexture&&re(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let it=P.image;if(it===null)Ot("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(W,P,b);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function at(P,b){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ut(W,P,b);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function bt(P,b){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){Ut(W,P,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function ot(P,b){let W=n.get(P);if(P.version>0&&W.__version!==P.version){$t(W,P,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let xt={[ts]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[_a]:i.MIRRORED_REPEAT},Ft={[_e]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Pl]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[yc]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},rt={[Tc]:i.NEVER,[kl]:i.ALWAYS,[Sc]:i.LESS,[Ol]:i.LEQUAL,[Ec]:i.EQUAL,[zl]:i.GEQUAL,[wc]:i.GREATER,[Rc]:i.NOTEQUAL};function St(P,b){let W=b.magFilter,it=b.minFilter;if(b.type===$e&&b.format!==yi&&b.format!==wi&&t.has("OES_texture_float_linear")===!1&&((W!==_e||it!==_e&&it!==Wa)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=_e,it=it!==_e&&it!==Ie&&b.mipmaps.length>0?Wa:_e),i.texParameteri(P,i.TEXTURE_WRAP_S,xt[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,xt[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,xt[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ft[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ft[it]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_e||b.minFilter!==Pl&&b.minFilter!==Yi||b.type===$e&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(P,b){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",U),N(b));let it=b.source,j=p.get(it);j===void 0&&(j={},p.set(it,j));let ut=q(b);if(ut!==P.__cacheKey){j[ut]===void 0&&(j[ut]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,W=!0),j[ut].usedTimes++;let ht=j[P.__cacheKey];ht!==void 0&&(j[P.__cacheKey].usedTimes--,ht.usedTimes===0&&I(b)),P.__cacheKey=ut,P.__webglTexture=j[ut].texture}return W}function Dt(P,b,W){return Math.floor(Math.floor(P/W)/b)}function jt(P,b,W,it){let ut=P.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,it,b.data);else{ut.sort((Mt,B)=>Mt.start-B.start);let ht=0;for(let Mt=1;Mt<ut.length;Mt++){let B=ut[ht],Q=ut[Mt],nt=B.start+B.count,lt=Dt(Q.start,b.width,4),ft=Dt(B.start,b.width,4);Q.start<=nt+1&&lt===ft&&Dt(Q.start+Q.count-1,b.width,4)===lt?B.count=Math.max(B.count,Q.start+Q.count-B.start):(++ht,ut[ht]=Q)}ut.length=ht+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Mt=0,B=ut.length;Mt<B;Mt++){let Q=ut[Mt],nt=Math.floor(Q.start/4),lt=Math.ceil(Q.count/4),ft=nt%b.width,vt=Math.floor(nt/b.width),Pt=lt,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(i.TEXTURE_2D,0,ft,vt,Pt,et,W,it,b.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Ut(P,b,W){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);let j=Gt(P,b),ut=b.source;e.bindTexture(it,P.__webglTexture,i.TEXTURE0+W);let ht=n.get(ut);if(ut.version!==ht.__version||j===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let et=Qt.getPrimaries(Qt.workingColorSpace),Vt=b.colorSpace===Ki?null:Qt.getPrimaries(b.colorSpace),Rt=b.colorSpace===Ki||et===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=x(b.image,!1,s.maxTextureSize);Z=Lt(b,Z);let dt=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),B=y(b.internalFormat,dt,Mt,b.normalized,b.colorSpace,b.isVideoTexture);St(it,b);let Q,nt=b.mipmaps,lt=b.isVideoTexture!==!0,ft=ht.__version===void 0||j===!0,vt=ut.dataReady,Pt=T(b,Z);if(b.isDepthTexture)B=_(b.format===wi,b.type),ft&&(lt?e.texStorage2D(i.TEXTURE_2D,1,B,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,B,Z.width,Z.height,0,dt,Mt,null));else if(b.isDataTexture)if(nt.length>0){lt&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,B,nt[0].width,nt[0].height);for(let et=0,Vt=nt.length;et<Vt;et++)Q=nt[et],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Q.width,Q.height,dt,Mt,Q.data):e.texImage2D(i.TEXTURE_2D,et,B,Q.width,Q.height,0,dt,Mt,Q.data);b.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(i.TEXTURE_2D,Pt,B,Z.width,Z.height),vt&&jt(b,Z,dt,Mt)):e.texImage2D(i.TEXTURE_2D,0,B,Z.width,Z.height,0,dt,Mt,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,B,nt[0].width,nt[0].height,Z.depth);for(let et=0,Vt=nt.length;et<Vt;et++)if(Q=nt[et],b.format!==di)if(dt!==null)if(lt){if(vt)if(b.layerUpdates.size>0){let Rt=Ql(Q.width,Q.height,b.format,b.type);for(let gt of b.layerUpdates){let Wt=Q.data.subarray(gt*Rt/Q.data.BYTES_PER_ELEMENT,(gt+1)*Rt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,gt,Q.width,Q.height,1,dt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Q.width,Q.height,Z.depth,dt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,B,Q.width,Q.height,Z.depth,0,Q.data,0,0);else Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,Q.width,Q.height,Z.depth,dt,Mt,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,B,Q.width,Q.height,Z.depth,0,dt,Mt,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{lt&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,B,nt[0].width,nt[0].height);for(let et=0,Vt=nt.length;et<Vt;et++)Q=nt[et],b.format!==di?dt!==null?lt?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,Q.width,Q.height,dt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,et,B,Q.width,Q.height,0,Q.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?vt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Q.width,Q.height,dt,Mt,Q.data):e.texImage2D(i.TEXTURE_2D,et,B,Q.width,Q.height,0,dt,Mt,Q.data)}else if(b.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,B,Z.width,Z.height,Z.depth),vt)if(b.layerUpdates.size>0){let et=Ql(Z.width,Z.height,b.format,b.type);for(let Vt of b.layerUpdates){let Rt=Z.data.subarray(Vt*et/Z.data.BYTES_PER_ELEMENT,(Vt+1)*et/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,Z.width,Z.height,1,dt,Mt,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,dt,Mt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,Z.width,Z.height,Z.depth,0,dt,Mt,Z.data);else if(b.isData3DTexture)lt?(ft&&e.texStorage3D(i.TEXTURE_3D,Pt,B,Z.width,Z.height,Z.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,dt,Mt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,B,Z.width,Z.height,Z.depth,0,dt,Mt,Z.data);else if(b.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(i.TEXTURE_2D,Pt,B,Z.width,Z.height);else{let et=Z.width,Vt=Z.height;for(let Rt=0;Rt<Pt;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,B,et,Vt,0,dt,Mt,null),et>>=1,Vt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==et){et.appendChild(Z),h.add(b),et.onpaint=Wt=>{let ve=Wt.changedElements;for(let Me of h)ve.includes(Me.image)&&(Me.needsUpdate=!0)},et.requestPaint();return}let Vt;try{Vt=et.getElementImageDefaultSize(Z)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;et.requestPaint();return}let Rt=Math.ceil(Vt.width),gt=Math.ceil(Vt.height);if(Rt===0||gt===0)return;(ft||P.__width!==Rt||P.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Rt,P.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Rt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&ft){let et=Et(nt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,B,et.width,et.height)}for(let et=0,Vt=nt.length;et<Vt;et++)Q=nt[et],lt?vt&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,dt,Mt,Q):e.texImage2D(i.TEXTURE_2D,et,B,dt,Mt,Q);b.generateMipmaps=!1}else if(lt){if(ft){let et=Et(Z);e.texStorage2D(i.TEXTURE_2D,Pt,B,et.width,et.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Mt,Z)}else e.texImage2D(i.TEXTURE_2D,0,B,dt,Mt,Z);M(b)&&b.mipmapsAutoUpdate===!0&&A(it),ht.__version=ut.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function $t(P,b,W){if(b.image.length!==6)return;let it=Gt(P,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ut=n.get(j);if(j.version!==ut.__version||it===!0){e.activeTexture(i.TEXTURE0+W);let ht=Qt.getPrimaries(Qt.workingColorSpace),J=b.colorSpace===Ki?null:Qt.getPrimaries(b.colorSpace),Z=b.colorSpace===Ki||ht===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,B=[];for(let gt=0;gt<6;gt++)!dt&&!Mt?B[gt]=x(b.image[gt],!0,s.maxCubemapSize):B[gt]=Mt?b.image[gt].image:b.image[gt],B[gt]=Lt(b,B[gt]);let Q=B[0],nt=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),ft=y(b.internalFormat,nt,lt,b.normalized,b.colorSpace),vt=b.isVideoTexture!==!0,Pt=ut.__version===void 0||it===!0,et=j.dataReady,Vt=T(b,Q);St(i.TEXTURE_CUBE_MAP,b);let Rt;if(b.isDepthTexture){if(ft=_(b.format===wi,b.type),Pt)if(vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Q.width,Q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,Q.width,Q.height,0,nt,lt,null)}else if(dt){vt&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,Q.width,Q.height);for(let gt=0;gt<6;gt++){Rt=B[gt].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let ve=Rt[Wt];b.format!==di?nt!==null?vt?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ve.width,ve.height,nt,ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,ve.width,ve.height,0,ve.data):Ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,0,0,ve.width,ve.height,nt,lt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt,ft,ve.width,ve.height,0,nt,lt,ve.data)}}}else{if(Rt=b.mipmaps,vt&&Pt){Rt.length>0&&Vt++;let gt=Et(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Mt){vt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,B[gt].width,B[gt].height,nt,lt,B[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,B[gt].width,B[gt].height,0,nt,lt,B[gt].data);for(let Wt=0;Wt<Rt.length;Wt++){let Me=Rt[Wt].image[gt].image;vt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,Me.width,Me.height,nt,lt,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,Me.width,Me.height,0,nt,lt,Me.data)}}else{vt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,nt,lt,B[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,nt,lt,B[gt]);for(let Wt=0;Wt<Rt.length;Wt++){let ve=Rt[Wt];vt?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,0,0,nt,lt,ve.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Wt+1,ft,nt,lt,ve.image[gt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ut.__version=j.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Yt(P,b,W,it,j,ut){let ht=r.convert(W.format,W.colorSpace),J=r.convert(W.type),Z=y(W.internalFormat,ht,J,W.normalized,W.colorSpace),dt=n.get(b),Mt=n.get(W);if(Mt.__renderTarget=b,!dt.__hasExternalTextures){let B=Math.max(1,b.width>>ut),Q=Math.max(1,b.height>>ut);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,Z,B,Q,b.depth,0,ht,J,null):e.texImage2D(j,ut,Z,B,Q,0,ht,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ct(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,j,Mt.__webglTexture,0,se(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,j,Mt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(P,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let it=b.depthTexture,j=it&&it.isDepthTexture?it.type:null,ut=_(b.stencilBuffer,j),ht=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(b)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),ut,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),ut,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ut,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,P)}else{let it=b.textures;for(let j=0;j<it.length;j++){let ut=it[j],ht=r.convert(ut.format,ut.colorSpace),J=r.convert(ut.type),Z=y(ut.internalFormat,ht,J,ut.normalized,ut.colorSpace);ct(b)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),Z,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(P,b,W){let it=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let ut=it?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||ut.width!==b.width||ut.height!==b.height)&&(ut.width=b.width,ut.height=b.height,b.depthTexture.needsUpdate=!0),it?ot(b.depthTexture,0):tt(b.depthTexture,0);let ht=j.__webglTexture,J=se(b),Z=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,dt=b.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)ct(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Z,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Z,ht,0);else if(b.depthTexture.format===wi)ct(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Z,ht,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Z,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(P){let b=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let it=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),it){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=it}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let it=0;it<6;it++)Zt(b.__webglFramebuffer[it],P,it);else P.texture.mipmaps.length>0?Zt(b.__webglFramebuffer[0],P,0):Zt(b.__webglFramebuffer,P,0);else if(W){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]===void 0)b.__webglDepthbuffer[it]=i.createRenderbuffer(),xe(b.__webglDepthbuffer[it],P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xe(b.__webglDepthbuffer,P,!1);else{let j=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(P,b,W){let it=n.get(P);b!==void 0&&Yt(it.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&de(P)}function ge(P){let b=P.texture,W=n.get(P),it=n.get(b);P.addEventListener("dispose",L),N(P);let j=P.textures,ut=P.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,l.memory.textures++),ut){W.__webglFramebuffer=[];for(let J=0;J<6;J++)if(b.mipmaps.length>0){W.__webglFramebuffer[J]=[];for(let Z=0;Z<b.mipmaps.length;Z++)W.__webglFramebuffer[J][Z]=i.createFramebuffer()}else W.__webglFramebuffer[J]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let J=0;J<b.mipmaps.length;J++)W.__webglFramebuffer[J]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ht)for(let J=0,Z=j.length;J<Z;J++){let dt=n.get(j[J]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),l.memory.textures++)}if(P.samples>0&&ct(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Z=j[J];W.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[J]);let dt=r.convert(Z.format,Z.colorSpace),Mt=r.convert(Z.type),B=y(Z.internalFormat,dt,Mt,Z.normalized,Z.colorSpace,P.isXRRenderTarget===!0),Q=se(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,W.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),St(i.TEXTURE_CUBE_MAP,b);for(let J=0;J<6;J++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Yt(W.__webglFramebuffer[J][Z],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else Yt(W.__webglFramebuffer[J],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(b)?A(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,Z=j.length;J<Z;J++){let dt=j[J],Mt=n.get(dt),B=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Mt.__webglTexture),St(B,dt),Yt(W.__webglFramebuffer,P,dt,i.COLOR_ATTACHMENT0+J,B,0),M(dt)&&A(B)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(J=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),St(J,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)Yt(W.__webglFramebuffer[Z],P,b,i.COLOR_ATTACHMENT0,J,Z);else Yt(W.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,J,0);M(b)?A(J):b.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&de(P)}function G(P){let b=P.textures;for(let W=0,it=b.length;W<it;W++){let j=b[W];if(M(j)&&j.mipmapsAutoUpdate===!0){let ut=S(P),ht=n.get(j).__webglTexture;e.bindTexture(ut,ht),A(ut),e.unbindTexture()}}}let Ee=[];function le(P){if(P.samples>0){if(ct(P)===!1){let b=P.textures,W=P.width,it=P.height,j=i.COLOR_BUFFER_BIT,ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(P),J=b.length>1;if(J)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[dt]);let Mt=n.get(b[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,j,i.NEAREST),c===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ee.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[dt]);let Mt=n.get(b[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(P){return Math.min(s.maxSamples,P.samples)}function ct(P){let b=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function re(P){let b=l.render.frame;o.get(P)!==b&&(o.set(P,b),P.update())}function Lt(P,b){let W=P.colorSpace,it=P.format,j=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Fs&&W!==Ki&&(Qt.getTransfer(W)===ie?(it!==di||j!==je)&&Ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",W)),b}function Et(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(a.width=P.naturalWidth||P.width,a.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(a.width=P.displayWidth,a.height=P.displayHeight):(a.width=P.width,a.height=P.height),a}this.allocateTextureUnit=yt,this.resetTextureUnits=H,this.getTextureUnits=$,this.setTextureUnits=st,this.setTexture2D=tt,this.setTexture2DArray=at,this.setTexture3D=bt,this.setTextureCube=ot,this.rebindTextures=ce,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=ct,this.dispose=D}function M0(i,t){function e(n,s=Ki){let r,l=Qt.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ll)return i.BYTE;if(n===Il)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===$e)return i.FLOAT;if(n===Ue)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===di)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===ds)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===vn)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(l===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===ja||n===$a||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===io||n===no||n===so||n===ro||n===gr||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===io)return l===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===lo||n===ho||n===co||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===_o||n===xo||n===yo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===co)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===Mo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return l===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===So||n===Eo||n===vr||n===wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===So)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===In?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:T0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,l=null,u="local-floor",c=1,a=null,o=null,h=null,f=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new rh,d={},x=e.getContextAttributes(),M=null,A=null,S=[],y=[],_=new Nt,T=null,N=null,R=new We;R.viewport=new oe;let U=new We;U.viewport=new oe;let L=[R,U],E=new Ha,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=S[q];return tt===void 0&&(tt=new ss,S[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=S[q];return tt===void 0&&(tt=new ss,S[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=S[q];return tt===void 0&&(tt=new ss,S[q]=tt),tt.getHandSpace()};function z(q){let tt=y.indexOf(q.inputSource);if(tt===-1)return;let at=S[tt];at!==void 0&&(at.update(q.inputSource,q.frame,a||l),at.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",O);for(let q=0;q<S.length;q++){let tt=y[q];tt!==null&&(y[q]=null,S[q].disconnect(tt))}C=null,D=null,g.reset();for(let q in d)delete d[q];if(t.setRenderTarget(M),p=null,f=null,h=null,s=null,A=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){u=q,n.isPresenting===!0&&Ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||l},this.setReferenceSpace=function(q){a=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",I),s.addEventListener("inputsourceschange",O),x.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,bt=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=x.stencil?wi:yi,bt=x.stencil?In:fi);let xt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new Re(f.textureWidth,f.textureHeight,{format:di,type:je,depthTexture:new Hi(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Re(p.framebufferWidth,p.framebufferHeight,{format:di,type:je,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),a=null,l=await s.requestReferenceSpace(u),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(q){for(let tt=0;tt<q.removed.length;tt++){let at=q.removed[tt],bt=y.indexOf(at);bt>=0&&(y[bt]=null,S[bt].disconnect(at))}for(let tt=0;tt<q.added.length;tt++){let at=q.added[tt],bt=y.indexOf(at);if(bt===-1){for(let xt=0;xt<S.length;xt++)if(xt>=y.length){y.push(at),bt=xt;break}else if(y[xt]===null){y[xt]=at,bt=xt;break}if(bt===-1)break}let ot=S[bt];ot&&ot.connect(at)}}function F(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,at=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(at=g.depthFar)),E.near=U.near=R.near=tt,E.far=U.far=R.far=at,(C!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,D=E.far),E.layers.mask=q.layers.mask|6,R.layers.mask=E.layers.mask&-5,U.layers.mask=E.layers.mask&-3;let bt=q.parent,ot=E.cameras;F(E,bt);for(let xt=0;xt<ot.length;xt++)F(ot[xt],bt);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),H(q,E,bt)};function H(q,tt,at){at===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(at.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=is*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)},this.getCameraTexture=function(q){return d[q]};let $=null;function st(q,tt){if(o=tt.getViewerPose(a||l),m=tt,o!==null){let at=o.views;p!==null&&(t.setRenderTargetFramebuffer(A,p.framebuffer),t.setRenderTarget(A));let bt=!1;at.length!==E.cameras.length&&(E.cameras.length=0,bt=!0);for(let rt=0;rt<at.length;rt++){let St=at[rt],Gt=null;if(p!==null)Gt=p.getViewport(St);else{let jt=h.getViewSubImage(f,St);Gt=jt.viewport,rt===0&&(t.setRenderTargetTextures(A,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(A))}let Dt=L[rt];Dt===void 0&&(Dt=new We,Dt.layers.enable(rt),Dt.viewport=new oe,L[rt]=Dt),Dt.matrix.fromArray(St.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(St.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),rt===0&&(E.matrix.copy(Dt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),bt===!0&&E.cameras.push(Dt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let rt=h.getDepthInformation(at[0]);rt&&rt.isValid&&rt.texture&&g.init(rt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let rt=0;rt<at.length;rt++){let St=at[rt].camera;if(St){let Gt=d[St];Gt||(Gt=new Qs,d[St]=Gt);let Dt=h.getCameraImage(St);Gt.sourceTexture=Dt}}}}for(let at=0;at<S.length;at++){let bt=y[at],ot=S[at];bt!==null&&ot!==void 0&&ot.update(bt,tt,a||l)}$&&$(q,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let yt=new au;yt.setAnimationLoop(st),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},E0=new ae,gu=new Ht;gu.set(-1,0,0,0,1,0,0,0,1);function w0(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Xl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,M,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),o(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,A)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(l(g,d),d.isLineDashedMaterial&&u(g,d)):d.isPointsMaterial?c(g,d,x,M):d.isSpriteMaterial?a(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Xe&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Xe&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),M=x.envMap,A=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gu),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function u(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,x,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function o(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xe&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R0(i,t,e,n){let s={},r={};function l(x,M){let A=M.program;n.uniformBlockBinding(x,A,s[x.id])}function u(x,M){let A=s[x.id];A===void 0&&(m(x),A=c(x),s[x.id]=A,x.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(x,S);let y=t.render.frame;r[x.id]!==y&&(a(x),r[x.id]=y)}function c(x){let M=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function a(x){let M=s[x.id],A=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,_=A.length;y<_;y++){let T=A[y];if(Array.isArray(T))for(let N=0,R=T.length;N<R;N++)o(T[N],y,N,S);else o(T,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function o(x,M,A,S){if(f(x,M,A,S)===!0){let y=x.__offset,_=x.value;if(Array.isArray(_)){let T=0;for(let N=0;N<_.length;N++){let R=_[N],U=v(R,!0);h(R,x.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function h(x,M,A){typeof x=="number"||typeof x=="boolean"?M[A]=x:x.isMatrix3?(M[A]=x.elements[0],M[A+1]=x.elements[1],M[A+2]=x.elements[2],M[A+3]=0,M[A+4]=x.elements[3],M[A+5]=x.elements[4],M[A+6]=x.elements[5],M[A+7]=0,M[A+8]=x.elements[6],M[A+9]=x.elements[7],M[A+10]=x.elements[8],M[A+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-A),A):x.toArray(M,A)}function f(x,M,A,S){let y=x.value,_=M+"_"+A;if(Array.isArray(y)){S[_]===void 0&&(S[_]=[]);let T=S[_],N=!1;for(let R=0;R<y.length;R++)p(y[R],T,R)===!0&&(N=!0);return N}return p(y,S,_)}function p(x,M,A){if(M[A]===void 0)return typeof x=="number"||typeof x=="boolean"?M[A]=x:ArrayBuffer.isView(x)?M[A]=x.slice():M[A]=x.clone(),!0;{let S=M[A];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function m(x){let M=x.uniforms,A=0,S=16;for(let _=0,T=M.length;_<T;_++){let N=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,U=N.length;R<U;R++){let L=N[R],E=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(M[_])||Array.isArray(L.value),D=A;for(let I=0,O=E.length;I<O;I++){let F=E[I],H=v(F,C),$=A%S,st=$%H.boundary,yt=$+st;A+=st,yt!==0&&S-yt<H.storage&&(A+=S-yt),I===0&&(D=A),A+=H.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((A-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}let y=A%S;return y>0&&(A+=S-y),x.__size=A,x.__cache={},this}function v(x,M){let A={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(A.boundary=4,A.storage=4):x.isVector2?(A.boundary=8,A.storage=8):x.isVector3||x.isColor?(A.boundary=16,A.storage=12):x.isVector4?(A.boundary=16,A.storage=16):x.isMatrix3?(A.boundary=16,A.storage=48):x.isMatrix4?(A.boundary=16,A.storage=64):x.isTexture?Ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(A.boundary=16,A.storage=x.byteLength):Ot("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(x){let M=x.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:l,update:u,dispose:d}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function P0(){return Ri===null&&(Ri=new wn(C0,16,16,vn,Ue),Ri.name="DFG_LUT",Ri.minFilter=Ie,Ri.magFilter=Ie,Ri.wrapS=_i,Ri.wrapT=_i,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Uo=class{constructor(t={}){let{canvas:e=Pc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=je}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=l;let v=p,g=new Set([Ja,Qa,Ka]),d=new Set([je,fi,fs,In,Xa,Ya]),x=new Uint32Array(4),M=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,_=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,L=null,E=null,C=null,D=null;this._outputColorSpace=Qe;let z=0,I=0,O=null,F=-1,H=null,$=new oe,st=new oe,yt=null,q=new Bt(0),tt=0,at=e.width,bt=e.height,ot=1,xt=null,Ft=null,rt=new oe(0,0,at,bt),St=new oe(0,0,at,bt),Gt=!1,Dt=new Cn,jt=new Ma,Ut=!1,$t=!1,Yt=new ae,xe=new V,Zt=new oe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ge(){return O===null?ot:1}let G=n;function Ee(w,k){return e.getContext(w,k)}let le,se,ct,re,Lt,Et,P,b,W,it,j,ut,ht,J,Z,dt,Mt,B,Q,nt,lt,ft,vt;try{let w={alpha:!0,depth:s,stencil:r,antialias:u,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:o,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),G===null){let k="webgl2";if(G=Ee(k,w),G===null)throw Ee(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(w){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),kt("WebGLRenderer: "+w.message),w}function Pt(){le=new Gm(G),le.init(),lt=new M0(G,le),se=new Pm(G,le,t,lt),ct=new A0(G,le),se.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),E=G.createFramebuffer(),C=G.createFramebuffer(),D=G.createFramebuffer(),re=new Wm(G),Lt=new o0,Et=new b0(G,le,ct,Lt,se,lt,re),P=new km(R),b=new Vf(G),ft=new Rm(G,b),W=new Hm(G,b,re,ft),it=new Xm(G,W,b,ft,re),B=new qm(G,se,Et),Z=new Lm(Lt),j=new a0(R,P,le,se,ft,Z),ut=new w0(R,Lt),ht=new h0,J=new m0(le),Mt=new wm(R,P,ct,it,m,c),dt=new y0(R,it,se),vt=new R0(G,re,se,ct),Q=new Cm(G,le,re),nt=new Vm(G,le,re),re.programs=j.programs,R.capabilities=se,R.extensions=le,R.properties=Lt,R.renderLists=ht,R.shadowMap=dt,R.state=ct,R.info=re}v!==je&&(N=new Km(v,e.width,e.height,u,s,r));let et=new ah(R,G);this.xr=et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w===void 0||w===ot||(ot=w,this.setSize(at,bt,!1))},this.getSize=function(w){return w.set(at,bt)},this.setSize=function(w,k,K=!0){if(et.isPresenting){Ot("WebGLRenderer: Can't change size while VR device is presenting.");return}at=w,bt=k,e.width=Math.floor(w*ot),e.height=Math.floor(k*ot),K===!0&&(e.style.width=w+"px",e.style.height=k+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(at*ot,bt*ot).floor()},this.setDrawingBufferSize=function(w,k,K){at=w,bt=k,ot=K,e.width=Math.floor(w*K),e.height=Math.floor(k*K),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===je){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,k,K,X){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,k,K,X),ct.viewport($.copy(rt).multiplyScalar(ge()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,k,K,X){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,k,K,X),ct.scissor(st.copy(St).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(w){ct.setScissorTest(Gt=w)},this.setOpaqueSort=function(w){xt=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,K=!0){let X=0;if(w){let Y=!1;if(O!==null){let mt=O.texture.format;Y=g.has(mt)}if(Y){let mt=O.texture.type,Tt=d.has(mt),pt=Mt.getClearColor(),_t=Mt.getClearAlpha(),It=pt.r,zt=pt.g,Kt=pt.b;Tt?(x[0]=It,x[1]=zt,x[2]=Kt,x[3]=_t,G.clearBufferuiv(G.COLOR,0,x)):(M[0]=It,M[1]=zt,M[2]=Kt,M[3]=_t,G.clearBufferiv(G.COLOR,0,M))}else X|=G.COLOR_BUFFER_BIT}k&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),N!==null&&N.dispose(),Mt.dispose(),ht.dispose(),J.dispose(),Et.dispose(),Lt.dispose(),P.dispose(),it.dispose(),W.dispose(),ft.dispose(),vt.dispose(),j.dispose(),et.dispose(),et.removeEventListener("sessionstart",Rr),et.removeEventListener("sessionend",Cr),Ne.stop()};function Vt(w){w.preventDefault(),Hl("WebGLRenderer: Context Lost."),U=!0}function Rt(){Hl("WebGLRenderer: Context Restored."),U=!1;let w=re.autoReset,k=dt.enabled,K=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;Pt(),re.autoReset=w,dt.enabled=k,dt.autoUpdate=K,dt.needsUpdate=X,dt.type=Y}function gt(w){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Wt(w){let k=w.target;k.removeEventListener("dispose",Wt),ve(k)}function ve(w){Me(w),Lt.remove(w)}function Me(w){let k=Lt.get(w).programs;k!==void 0&&(k.forEach(function(K){j.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,K,X,Y,mt){k===null&&(k=de);let Tt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,pt=Bn(w,k,K,X,Y);ct.setMaterial(X,Tt);let _t=K.index,It=1;if(X.wireframe===!0){if(_t=W.getWireframeAttribute(K),_t===void 0)return;It=2}let zt=K.drawRange,Kt=K.attributes.position,wt=zt.start*It,qt=(zt.start+zt.count)*It;mt!==null&&(wt=Math.max(wt,mt.start*It),qt=Math.min(qt,(mt.start+mt.count)*It)),_t!==null?(wt=Math.max(wt,0),qt=Math.min(qt,_t.count)):Kt!=null&&(wt=Math.max(wt,0),qt=Math.min(qt,Kt.count));let ye=qt-wt;if(ye<0||ye===1/0)return;ft.setup(Y,X,pt,K,_t);let fe,ue=Q;if(_t!==null&&(fe=b.get(_t),ue=nt,ue.setIndex(fe)),Y.isMesh)X.wireframe===!0?(ct.setLineWidth(X.wireframeLinewidth*ge()),ue.setMode(G.LINES)):ue.setMode(G.TRIANGLES);else if(Y.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),ct.setLineWidth(Fe*ge()),Y.isLineSegments?ue.setMode(G.LINES):Y.isLineLoop?ue.setMode(G.LINE_LOOP):ue.setMode(G.LINE_STRIP)}else Y.isPoints?ue.setMode(G.POINTS):Y.isSprite&&ue.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Fe=Y._multiDrawStarts,Ct=Y._multiDrawCounts,Ve=Y._multiDrawCount,ne=_t?b.get(_t).bytesPerElement:1,yn=Lt.get(X).currentProgram.getUniforms();for(let Be=0;Be<Ve;Be++)yn.setValue(G,"_gl_DrawID",Be),ue.render(Fe[Be]/ne,Ct[Be])}else if(Y.isInstancedMesh)ue.renderInstances(wt,ye,Y.count);else if(K.isInstancedBufferGeometry){let Fe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ct=Math.min(K.instanceCount,Fe);ue.renderInstances(wt,ye,Ct)}else ue.render(wt,ye)};function Ts(w,k,K,X){L!==null&&w.isNodeMaterial&&L.setObject(X,w),Ut===!0&&Z.setState(w,K,!1),w.transparent===!0&&w.side===Ge&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,en(w,k,X),w.side=mn,w.needsUpdate=!0,en(w,k,X),w.side=Ge):en(w,k,X)}this.compile=function(w,k,K=null){K===null&&(K=w),L!==null&&L.renderStart(w,k,K),y=J.get(K),y.init(k),T.push(y),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),$t=this.localClippingEnabled,Ut=Z.init(this.clippingPlanes,$t),Ut===!0&&Z.setGlobalState(this.clippingPlanes,k),L!==null&&dt.render(y.state.shadowsArray,K,k);let X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let mt=Y.material;if(mt)if(Array.isArray(mt))for(let Tt=0;Tt<mt.length;Tt++){let pt=mt[Tt];Ts(pt,K,k,Y),X.add(pt)}else Ts(mt,K,k,Y),X.add(mt)}),y=T.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(w,k,K=null){let X=this.compile(w,k,K);return new Promise(Y=>{function mt(){if(X.forEach(function(Tt){let _t=Lt.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&X.delete(Tt)}),X.size===0){Y(w);return}setTimeout(mt,10)}le.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Di=null;function Dn(w){Di&&Di(w)}function Rr(){Ne.stop()}function Cr(){Ne.start()}let Ne=new au;Ne.setAnimationLoop(Dn),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(w){Di=w,et.setAnimationLoop(w),w===null?Ne.stop():Ne.start()},et.addEventListener("sessionstart",Rr),et.addEventListener("sessionend",Cr),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;L!==null&&L.renderStart(w,k);let K=et.enabled===!0&&et.isPresenting===!0,X=N!==null&&(O===null||K)&&N.begin(R,O);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(k),k=et.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,O),y=J.get(w,T.length),y.init(k),y.state.textureUnits=Et.getTextureUnits(),T.push(y),Yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?jt.setFromArrayCamera(k):Dt.setFromProjectionMatrix(Yt,ii,k.reversedDepth),$t=this.localClippingEnabled,Ut=Z.init(this.clippingPlanes,$t),S=ht.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&Nn(Tt,k,-1/0,R.sortObjects)}Nn(w,k,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(y.state.lightsArray),R.sortObjects===!0&&S.sort(xt,Ft),ce=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ce&&Mt.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&Z.beginShadows();let Y=y.state.shadowsArray;if(dt.render(Y,w,k),Ut===!0&&Z.endShadows(),(X&&N.hasRenderPass())===!1){let Tt=S.opaque,pt=S.transmissive;if(y.setupLights(),k.isArrayCamera){let _t=k.cameras;if(pt.length>0)for(let It=0,zt=_t.length;It<zt;It++){let Kt=_t[It];xn(Tt,pt,w,Kt)}ce&&Mt.render(w);for(let It=0,zt=_t.length;It<zt;It++){let Kt=_t[It];$i(S,w,Kt,Kt.viewport)}}else pt.length>0&&xn(Tt,pt,w,k),ce&&Mt.render(w),$i(S,w,k)}O!==null&&I===0&&(Et.updateMultisampleRenderTarget(O),Et.updateRenderTargetMipmap(O)),X&&N.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),ft.resetDefaultState(),F=-1,H=null,T.pop(),T.length>0?(y=T[T.length-1],Et.setTextureUnits(y.state.textureUnits),Ut===!0&&Z.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,L!==null&&L.renderEnd()};function Nn(w,k,K,X){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Tt=k.isArrayCamera?jt:Dt;if(!w.frustumCulled||w.intersectsFrustum(Tt)){X&&Zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Yt);let pt=it.update(w),_t=w.material;_t.visible&&S.push(w,pt,_t,K,Zt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Tt=k.isArrayCamera?jt:Dt;if(!w.frustumCulled||w.intersectsFrustum(Tt)){let pt=it.update(w),_t=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Zt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Zt.copy(pt.boundingSphere.center)),Zt.applyMatrix4(w.matrixWorld).applyMatrix4(Yt)),Array.isArray(_t)){let It=pt.groups;for(let zt=0,Kt=It.length;zt<Kt;zt++){let wt=It[zt],qt=_t[wt.materialIndex];qt&&qt.visible&&S.push(w,pt,qt,K,Zt.z,wt,k)}}else _t.visible&&S.push(w,pt,_t,K,Zt.z,null,k)}}}let mt=w.children;for(let Tt=0,pt=mt.length;Tt<pt;Tt++)Nn(mt[Tt],k,K,X)}function $i(w,k,K,X){let{opaque:Y,transmissive:mt,transparent:Tt}=w;y.setupLightsView(K),Ut===!0&&Z.setGlobalState(R.clippingPlanes,K),X&&ct.viewport($.copy(X)),Y.length>0&&Fn(Y,k,K),mt.length>0&&Fn(mt,k,K),Tt.length>0&&Fn(Tt,k,K),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function xn(w,k,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[X.id]===void 0){let wt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[X.id]=new Re(1,1,{generateMipmaps:!0,type:wt?Ue:je,minFilter:Yi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let mt=y.state.transmissionRenderTarget[X.id],Tt=X.viewport||$;mt.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),_t=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(q),tt=R.getClearAlpha(),tt<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Mt.render(K);let zt=R.toneMapping;R.toneMapping=Ei;let Kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),y.setupLightsView(X),Ut===!0&&Z.setGlobalState(R.clippingPlanes,X),Fn(w,K,X),Et.updateMultisampleRenderTarget(mt),Et.updateRenderTargetMipmap(mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let qt=0,ye=k.length;qt<ye;qt++){let fe=k[qt],{object:ue,geometry:Fe,material:Ct,group:Ve}=fe;if(Ct.side===Ge&&ue.layers.test(X.layers)){let ne=Ct.side;Ct.side=Xe,Ct.needsUpdate=!0,Pr(ue,K,X,Fe,Ct,Ve),Ct.side=ne,Ct.needsUpdate=!0,wt=!0}}wt===!0&&(Et.updateMultisampleRenderTarget(mt),Et.updateRenderTargetMipmap(mt))}R.setRenderTarget(pt,_t,It),R.setClearColor(q,tt),Kt!==void 0&&(X.viewport=Kt),R.toneMapping=zt}function Fn(w,k,K){let X=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,mt=w.length;Y<mt;Y++){let Tt=w[Y],{object:pt,geometry:_t,group:It}=Tt,zt=Tt.material;zt.allowOverride===!0&&X!==null&&(zt=X),pt.layers.test(K.layers)&&Pr(pt,k,K,_t,zt,It)}}function Pr(w,k,K,X,Y,mt){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(R,k,K,X,Y,mt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,k,K,X,w,mt),Y.transparent===!0&&Y.side===Ge&&Y.forceSinglePass===!1?(Y.side=Xe,Y.needsUpdate=!0,R.renderBufferDirect(K,k,X,Y,w,mt),Y.side=mn,Y.needsUpdate=!0,R.renderBufferDirect(K,k,X,Y,w,mt),Y.side=Ge):R.renderBufferDirect(K,k,X,Y,w,mt),w.onAfterRender(R,k,K,X,Y,mt)}function tn(w){let k=0;for(let K of w)K.texture!==null&&k++;return k}function en(w,k,K){k.isScene!==!0&&(k=de);let X=Lt.get(w),Y=y.state.lights,mt=y.state.shadowsArray,Tt=Y.state.version,pt=j.getParameters(w,Y.state,mt,k,K,y.state.lightProbeGridArray),_t=j.getProgramCacheKey(pt),It=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let zt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=P.get(w.envMap||X.environment,zt),X.envMapRotation=X.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Wt),It=new Map,X.programs=It,X.programVariants=new Map);let Kt=It.get(_t);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===Tt)return nn(w,pt),Kt}else pt.uniforms=j.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,K,pt),w.onBeforeCompile(pt,R),Kt=j.acquireProgram(pt,_t),It.set(_t,Kt),X.uniforms=pt.uniforms;let wt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=Z.uniform),nn(w,pt),X.needsLights=Ko(w),X.lightsStateVersion=Tt,X.needsLights&&(wt.ambientLightColor.value=Y.state.ambient,wt.sunLights.value=Y.state.sun,wt.sunLightShadows.value=Y.state.sunShadow,wt.directionalLights.value=Y.state.directional,wt.directionalLightShadows.value=Y.state.directionalShadow,wt.spotLights.value=Y.state.spot,wt.spotLightShadows.value=Y.state.spotShadow,wt.rectAreaLights.value=Y.state.rectArea,wt.ltc_1.value=Y.state.rectAreaLTC1,wt.ltc_2.value=Y.state.rectAreaLTC2,wt.pointLights.value=Y.state.point,wt.pointLightShadows.value=Y.state.pointShadow,wt.hemisphereLights.value=Y.state.hemi,wt.sunShadowMatrix.value=Y.state.sunShadowMatrix,wt.sunShadowCascade.value=Y.state.sunShadowCascade,wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,wt.spotLightMatrix.value=Y.state.spotLightMatrix,wt.spotLightMap.value=Y.state.spotLightMap,wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=tn(y.state.lightProbeGridArray),X.currentProgram=Kt,X.uniformsList=null,Kt}function pi(w,k,K,X,Y){let mt=Lt.get(w),Tt=mt.currentProgram.id+","+X+","+Y,pt=mt.programVariants.get(Tt);return pt===void 0?(pt=en(w,k,K),mt.programVariants.set(Tt,pt)):(mt.currentProgram=pt,mt.uniformsList=null,mt.outputColorSpace=X,mt.toneMapping=Y),pt}function Ss(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function nn(w,k){let K=Lt.get(w);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Bn(w,k,K,X,Y){k.isScene!==!0&&(k=de),Et.resetTextureUnits();let mt=k.fog,Tt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,pt=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Qt.workingColorSpace,_t=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,It=P.get(X.envMap||Tt,_t),zt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Kt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!K.morphAttributes.position,qt=!!K.morphAttributes.normal,ye=!!K.morphAttributes.color,fe=Ei;X.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(fe=R.toneMapping);let ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fe=ue!==void 0?ue.length:0,Ct=Lt.get(X),Ve=y.state.lights;if(Ut===!0&&($t===!0||w!==H)){let pe=w===H&&X.id===F;Z.setState(X,w,pe)}let ne=!1,yn=!1;X.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ve.state.version||Y.isBatchedMesh&&Ct.batching===!1||!Y.isBatchedMesh&&Ct.batching===!0||Y.isBatchedMesh&&Ct.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ct.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ct.instancing===!1||!Y.isInstancedMesh&&Ct.instancing===!0||Y.isSkinnedMesh&&Ct.skinning===!1||!Y.isSkinnedMesh&&Ct.skinning===!0||Y.isInstancedMesh&&Ct.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ct.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ct.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ct.instancingMorph===!1&&Y.morphTexture!==null||Ct.envMap!==It||X.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Z.numPlanes||Ct.numIntersection!==Z.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Kt||Ct.morphTargets!==wt||Ct.morphNormals!==qt||Ct.morphColors!==ye||Ct.morphTargetsCount!==Fe||Ct.numLightProbeGrids!==tn(y.state.lightProbeGridArray)?ne=!0:(Ct.outputColorSpace!==pt||Ct.toneMapping!==fe)&&(yn=!0):(ne=!0,Ct.__version=X.version);let Be=Ct.currentProgram;(ne===!0||yn===!0)&&(Be=yn===!0?pi(X,k,Y,pt,fe):en(X,k,Y),L&&X.isNodeMaterial&&L.onUpdateProgram(X,Be,Ct));let Lr=!1,sn=!1,An=!1,te=Be.getUniforms(),Le=Ct.uniforms;if(ct.useProgram(Be.program)&&(Lr=!0,sn=!0,An=!0),X.id!==F&&(F=X.id,sn=!0),Lr||H!==w){ct.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),te.setValue(G,"projectionMatrix",w.projectionMatrix),te.setValue(G,"viewMatrix",w.matrixWorldInverse);let we=te.map.cameraPosition;we!==void 0&&we.setValue(G,xe.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&te.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&te.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),H!==w&&(H=w,sn=!0,An=!0)}if(Ct.needsLights&&(Ve.state.sunShadowMap.length>0&&te.setValue(G,"sunShadowMap",Ve.state.sunShadowMap,Et),Ve.state.directionalShadowMap.length>0&&te.setValue(G,"directionalShadowMap",Ve.state.directionalShadowMap,Et),Ve.state.spotShadowMap.length>0&&te.setValue(G,"spotShadowMap",Ve.state.spotShadowMap,Et),Ve.state.pointShadowMap.length>0&&te.setValue(G,"pointShadowMap",Ve.state.pointShadowMap,Et)),Y.isSkinnedMesh){te.setOptional(G,Y,"bindMatrix"),te.setOptional(G,Y,"bindMatrixInverse");let pe=Y.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),te.setValue(G,"boneTexture",pe.boneTexture,Et))}Y.isBatchedMesh&&(te.setOptional(G,Y,"batchingTexture"),te.setValue(G,"batchingTexture",Y._matricesTexture,Et),te.setOptional(G,Y,"batchingIdTexture"),te.setValue(G,"batchingIdTexture",Y._indirectTexture,Et),te.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&te.setValue(G,"batchingColorTexture",Y._colorsTexture,Et));let ai=K.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&B.update(Y,K,Be),(sn||Ct.receiveShadow!==Y.receiveShadow)&&(Ct.receiveShadow=Y.receiveShadow,te.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(Le.envMapIntensity.value=k.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=P0()),sn){if(te.setValue(G,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&Yo(Le,An),mt&&X.fog===!0&&ut.refreshFogUniforms(Le,mt),ut.refreshMaterialUniforms(Le,X,ot,bt,y.state.transmissionRenderTarget[w.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let pe=A,we=0;for(let mi of y.state.lightProbeGridArray)mi.texture!==null&&(pe.textures[we]=mi.texture,pe.min[we]=mi.boundingBox.min,pe.max[we]=mi.boundingBox.max,pe.resolution[we]=mi.resolution,pe.intensity[we]=mi.intensity,we++);for(let mi in pe)pe[mi].length=we;Le.probesSH.value=pe.textures,Le.probesMin.value=pe.min,Le.probesMax.value=pe.max,Le.probesResolution.value=pe.resolution,Le.probesIntensity.value=pe.intensity}ms.upload(G,Ss(Ct),Le,Et)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ms.upload(G,Ss(Ct),Le,Et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&te.setValue(G,"center",Y.center),te.setValue(G,"modelViewMatrix",Y.modelViewMatrix),te.setValue(G,"normalMatrix",Y.normalMatrix),te.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let pe=X.uniformsGroups;for(let we=0,mi=pe.length;we<mi;we++){let vh=pe[we];vt.update(vh,Be),vt.bind(vh,Be)}}return Be}function Yo(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Ko(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(w,k,K){let X=Lt.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=k,Lt.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let K=Lt.get(w);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,K=0){O=w,z=k,I=K;let X=null,Y=!1,mt=!1;if(w){let pt=Lt.get(w);if(pt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(G.FRAMEBUFFER,pt.__webglFramebuffer),$.copy(w.viewport),st.copy(w.scissor),yt=w.scissorTest,ct.viewport($),ct.scissor(st),ct.setScissorTest(yt),F=-1;return}else if(pt.__webglFramebuffer===void 0)Et.setupRenderTarget(w);else if(pt.__hasExternalTextures)Et.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let zt=w.depthTexture;if(pt.__boundDepthTexture!==zt){if(zt!==null&&Lt.has(zt)&&(w.width!==zt.image.width||w.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(w)}}let _t=w.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(mt=!0);let It=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[k])?X=It[k][K]:X=It[k],Y=!0):w.samples>0&&Et.useMultisampledRTT(w)===!1?X=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?X=It[K]:X=It,$.copy(w.viewport),st.copy(w.scissor),yt=w.scissorTest}else $.copy(rt).multiplyScalar(ot).round(),st.copy(St).multiplyScalar(ot).round(),yt=Gt;if(K!==0&&(X=E),ct.bindFramebuffer(G.FRAMEBUFFER,X)&&ct.drawBuffers(w,X),ct.viewport($),ct.scissor(st),ct.setScissorTest(yt),Y){let pt=Lt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,pt.__webglTexture,K)}else if(mt){let pt=k;for(let _t=0;_t<w.textures.length;_t++){let It=Lt.get(w.textures[_t]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+_t,It.__webglTexture,K,pt)}}else if(w!==null&&K!==0){let pt=Lt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pt.__webglTexture,K)}F=-1};function ri(w){let k=Lt.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=se.textureFormatReadable(w.format),k.__typeReadable=se.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,K,X,Y,mt,Tt,pt=0){if(!(w&&w.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t){let It=ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);ct.bindFramebuffer(G.READ_FRAMEBUFFER,_t);try{let zt=w.textures[pt],Kt=zt.format,wt=zt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pt);let qt=ri(zt);if(qt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-X&&K>=0&&K<=w.height-Y&&G.readPixels(k,K,X,Y,lt.convert(Kt),lt.convert(wt),mt)}finally{ct.bindFramebuffer(G.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,k,K,X,Y,mt,Tt,pt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(k>=0&&k<=w.width-X&&K>=0&&K<=w.height-Y){let It=ct.getBoundFramebuffer(G.READ_FRAMEBUFFER);ct.bindFramebuffer(G.READ_FRAMEBUFFER,_t);let zt=w.textures[pt],Kt=zt.format,wt=zt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+pt);let qt=ri(zt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.bufferData(G.PIXEL_PACK_BUFFER,mt.byteLength,G.STREAM_READ),G.readPixels(k,K,X,Y,lt.convert(Kt),lt.convert(wt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(G.READ_FRAMEBUFFER,It);let fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ic(G,fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ye),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ye),G.deleteSync(fe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(w.image.width*X),mt=Math.floor(w.image.height*X),Tt=k!==null?k.x:0,pt=k!==null?k.y:0;Et.setTexture2D(w,0),ct.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Tt,pt,Y,mt),ct.unbindTexture()},this.copyTextureToTexture=function(w,k,K=null,X=null,Y=0,mt=0){let Tt,pt,_t,It,zt,Kt,wt,qt,ye,fe=w.isCompressedTexture?w.mipmaps[mt]:w.image;if(K!==null)Tt=K.max.x-K.min.x,pt=K.max.y-K.min.y,_t=K.isBox3?K.max.z-K.min.z:1,It=K.min.x,zt=K.min.y,Kt=K.isBox3?K.min.z:0;else{let te=Math.pow(2,-Y);Tt=Math.floor(w.width*te),pt=Math.floor(w.height*te),w.isDataArrayTexture?_t=fe.depth:w.isData3DTexture?_t=Math.floor(fe.depth*te):_t=1,It=0,zt=0,Kt=0}X!==null?(wt=X.x,qt=X.y,ye=X.z):(wt=0,qt=0,ye=0);let ue=lt.convert(k.format),Fe=lt.convert(k.type),Ct;k.isData3DTexture?(Et.setTexture3D(k,0),Ct=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Et.setTexture2DArray(k,0),Ct=G.TEXTURE_2D_ARRAY):(Et.setTexture2D(k,0),Ct=G.TEXTURE_2D),ct.activeTexture(G.TEXTURE0),ct.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),ct.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ct.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Ve=ct.getParameter(G.UNPACK_ROW_LENGTH),ne=ct.getParameter(G.UNPACK_IMAGE_HEIGHT),yn=ct.getParameter(G.UNPACK_SKIP_PIXELS),Be=ct.getParameter(G.UNPACK_SKIP_ROWS),Lr=ct.getParameter(G.UNPACK_SKIP_IMAGES);ct.pixelStorei(G.UNPACK_ROW_LENGTH,fe.width),ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe.height),ct.pixelStorei(G.UNPACK_SKIP_PIXELS,It),ct.pixelStorei(G.UNPACK_SKIP_ROWS,zt),ct.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let sn=w.isDataArrayTexture||w.isData3DTexture,An=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let te=Lt.get(w),Le=Lt.get(k),ai=Lt.get(te.__renderTarget),pe=Lt.get(Le.__renderTarget);ct.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<_t;we++)sn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,Y,Kt+we),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Lt.get(k).__webglTexture,mt,ye+we)),G.blitFramebuffer(It,zt,It+Tt,zt+pt,wt,qt,wt+Tt,qt+pt,G.DEPTH_BUFFER_BIT,G.NEAREST);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Lt.has(w)){let te=Lt.get(w),Le=Lt.get(k);ct.bindFramebuffer(G.READ_FRAMEBUFFER,C),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let ai=0;ai<_t;ai++)sn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.__webglTexture,Y,Kt+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,te.__webglTexture,Y),An?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.__webglTexture,mt,ye+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Le.__webglTexture,mt),Y!==0?G.blitFramebuffer(It,zt,It+Tt,zt+pt,wt,qt,wt+Tt,qt+pt,G.COLOR_BUFFER_BIT,G.NEAREST):An?G.copyTexSubImage3D(Ct,mt,wt,qt,ye+ai,It,zt,Tt,pt):G.copyTexSubImage2D(Ct,mt,wt,qt,It,zt,Tt,pt);ct.bindFramebuffer(G.READ_FRAMEBUFFER,null),ct.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else An?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Ct,mt,wt,qt,ye,Tt,pt,_t,ue,Fe,fe.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ct,mt,wt,qt,ye,fe.width,fe.height,_t,ue,fe.data):G.texSubImage3D(Ct,mt,wt,qt,ye,Tt,pt,_t,ue,Fe,fe):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,mt,wt,qt,Tt,pt,ue,Fe,fe.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,mt,wt,qt,fe.width,fe.height,ue,fe.data):G.texSubImage2D(G.TEXTURE_2D,mt,wt,qt,Tt,pt,ue,Fe,fe);ct.pixelStorei(G.UNPACK_ROW_LENGTH,Ve),ct.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ne),ct.pixelStorei(G.UNPACK_SKIP_PIXELS,yn),ct.pixelStorei(G.UNPACK_SKIP_ROWS,Be),ct.pixelStorei(G.UNPACK_SKIP_IMAGES,Lr),mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ct),ct.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&Et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Et.setTextureCube(w,0):w.isData3DTexture?Et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Et.setTexture2DArray(w,0):Et.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){z=0,I=0,O=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var _s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},L0=new ls(-1,1,1,-1,0,1),lh=class extends Se{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},I0=new lh,_n=class{constructor(t){this._mesh=new Ae(I0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,L0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Fo=class extends ti{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qi.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new _n(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var br=class extends ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let l,u;this.inverse?(l=0,u=1):(l=1,u=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,l,4294967295),r.buffers.stencil.setClear(u),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Bo=class extends ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Oo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Nt);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ue}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fo(_s),this.copyPass.material.blending=Vi,this.timer=new er}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let l=this.passes[s];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),l.needsSwap){if(n){let u=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}br!==void 0&&(l instanceof br?n=!0:l instanceof Bo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var zo=class extends ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Bt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=s}};var vu={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xs=class i extends ti{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Nt(t.x,t.y):new Nt(256,256),this.clearColor=new Bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,l,{type:Ue,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let o=0;o<this.nMips;o++){let h=new Re(r,l,{type:Ue,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+o,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Re(r,l,{type:Ue,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+o,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),l=Math.round(l/2)}let u=vu;this.highPassUniforms=Qi.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let o=0;o<this.nMips;o++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[o])),this.separableBlurMaterials[o].uniforms.invSize.value=new Nt(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let a=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=a,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qi.clone(_s.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:_s.vertexShader,fragmentShader:_s.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Bt,this._oldClearAlpha=1,this._basic=new as,this._fsQuad=new _n(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Nt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let u=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),u=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(n*n))/n);let s=[],r=[];for(let l=1;l<t;l+=2){let u=e[l],c=l+1<t?e[l+1]:0,a=u+c;s.push((l*u+(l+1)*c)/a),r.push(a)}return new be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Nt(.5,.5)},direction:{value:new Nt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xs.BlurDirectionX=new Nt(1,0);xs.BlurDirectionY=new Nt(0,1);var Mr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ko=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qi.clone(Mr.uniforms),this.material=new os({name:Mr.name,uniforms:this.uniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader}),this._fsQuad=new _n(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===or&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gh=ku(_u(),1);var Pi=(i,t,e,n,s)=>i+(t-i)*(1-Math.exp(-e*(t>i?n:s))),U0=new Float32Array(64);function ch(){let i={spec:new Float32Array(64),bass:0,mid:0,treble:0,level:0,beat:!1,pulse:0,drop:0,beats:0,centroid:0,wave:new Uint8Array(1024).fill(128),t:0,swell:0,flow:0},t=new Float32Array(28),e=.3,n=0,s=.2,r=.05,l=-1;return i.hear=(u,c,a)=>{u||=U0,i.t+=a;let o=0;for(let d=0;d<64;d++)o=Math.max(o,u[d]||0);e=Math.max(.12,o>e?Pi(e,o,a,8,8):Pi(e,o,a,1,.12));let h=.9/e,f=(d,x)=>{let M=0;for(let A=d;A<x;A++)M+=i.spec[A];return M/(x-d)},p=0,m=0;for(let d=0;d<64;d++)i.spec[d]=Pi(i.spec[d],Math.min(1,(u[d]||0)*h),a,40,9),p+=i.spec[d],m+=i.spec[d]*d;i.centroid=p>.01?m/p/64:0;let v=0;for(let d=0;d<6;d++)v+=Math.min(1,(u[d]||0)*h)/6;i.bass=Pi(i.bass,v,a,30,7),i.mid=Pi(i.mid,f(10,34),a,18,5),i.treble=Pi(i.treble,Math.min(1,f(34,64)*1.6),a,25,7),i.level=(i.bass+i.mid+i.treble)/3;let g=Math.max(0,v-n);if(n=v,i.beat=g>r*1.7&&g>.05&&v>.28&&i.t-l>.22,r=Pi(r,g,a,2.5,2.5),i.beat&&(l=i.t,i.beats++),i.pulse=i.beat?1:i.pulse*Math.exp(-a*5),s=Pi(s,i.level,a,.25,.25),i.drop=Pi(i.drop,Math.max(0,Math.min(1,(i.level-s*1.15)*6)),a,3,.8),i.swell=Pi(i.swell,i.bass,a,1.6,.5),i.flow+=a*(.35+i.level*1.5+i.pulse*.4),c)i.wave.set(c.subarray(0,1024));else{let d=new Float32Array(1024);for(let x=0;x<28;x++){let M=i.spec[x*2];if(M<.02)continue;let A=2*Math.PI*45*1.27**x/44100;if(t[x]=(t[x]+A*44100*a)%(2*Math.PI),A>3)break;for(let S=0;S<1024;S++)d[S]+=M*Math.sin(t[x]+A*S)}for(let x=0;x<1024;x++)i.wave[x]=128+110*Math.tanh(d[x]*.28)}},i}var uh={a:"#2f6bff",b:"#ff2e6a",c:"#00f0ff"},Au=()=>({uTime:{value:0},uBass:{value:0},uMid:{value:0},uTreble:{value:0},uBeat:{value:0},uDrop:{value:0},uFlow:{value:0},uSwell:{value:0},uAspect:{value:1.78},uPR:{value:1},uC1:{value:new Bt(uh.a)},uC2:{value:new Bt(uh.b)},uC3:{value:new Bt(uh.c)},uInvProj:{value:new ae},uCamWorld:{value:new ae},uSpec:{value:null},uHist:{value:null},uWave:{value:null},uArt:{value:null},uWas:{value:null},uTurn:{value:1},uSpin:{value:0},uK1:{value:new Bt(1,1,1)},uK2:{value:new Bt(1,1,1)},uRow:{value:0}}),xu=`uniform float uTime,uBass,uMid,uTreble,uBeat,uDrop,uFlow,uSwell,uAspect,uRow,uPR,uTurn,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uWave,uArt,uWas;
`,ys=`
float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm3(vec3 p){ return noise(p)*.55+noise(p*2.03+vec3(1.7,9.2,3.1))*.3+noise(p*4.1+vec3(7.7,2.2,5.1))*.15; }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
vec3 stars(vec3 d){ vec3 c=vec3(0); for(int i=0;i<2;i++){ vec3 q=d*(180.0+float(i)*220.0); vec3 id=floor(q); float h=hash(id);
  if(h>0.985){ vec3 f=fract(q)-.5; c+=vec3(.8,.85,1.)*smoothstep(.12,.0,length(f))*(h-.985)*60.0; } } return c; }
`,Ho=`vec3 lin(vec3 c){ return c*c*(.3+.7*c); } vec3 art(vec2 u,float b){ return lin(texture2D(uArt,clamp(u,.002,.998),b).rgb); }
  vec3 vivid(vec3 k,float t){ float m=max(k.r,max(k.g,k.b)), n=min(k.r,min(k.g,k.b)); return mix(mix(uK1,uK2,.5+.5*sin(t)),k/max(m,.02),smoothstep(.01,.07,m)*smoothstep(.15,.45,1.-n/max(m,.001))); } vec3 tint(float t){ return vivid(art(.5+.32*vec2(sin(t),cos(t)),5.),t); }
`,As=Ho.replace("texture2D(uArt,clamp(u,.002,.998),b)","textureLod(uArt,u,b)"),bu=i=>i+i.match(/vec3 art\(.*?\}/)[0].replace("art(","artWas(").replace("uArt","uWas")+` vec3 artNow(vec2 u,float b){ return mix(artWas(u,b),art(u,b),smoothstep(0.,1.,uTurn)); }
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
  float glows(sampler2D m){ vec3 c=avg(m); return mix(.22,1.,smoothstep(.08,.75,max(c.r,max(c.g,c.b)))); } float power(){ return mix(glows(uWas),glows(uArt),smoothstep(0.,1.,uTurn)); }
`,D0=bu(Ho),Tr=bu(As),N0={transparent:!0,depthWrite:!1,blending:Pn},Li=(i,t,e,n)=>new be({uniforms:i,vertexShader:xu+t,fragmentShader:xu+e,...N0,...n}),yu="varying vec3 vCol; varying float vA; void main(){ vec2 c=gl_PointCoord-.5; float a=smoothstep(.5,.0,length(c)); gl_FragColor=vec4(vCol*a*a*vA,1.); }",Sr=i=>{let t=new Se;for(let[e,n,s]of i)t.setAttribute(e,new qe(n,s));return t},Ii=i=>(i.frustumCulled=!1,i);function fh(i,t){let e=Li(i,"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",`uniform mat4 uInvProj,uCamWorld; varying vec2 vUv; ${ys}
    vec3 viewRay(){ vec4 v=uInvProj*vec4(vUv*2.-1.,1.,1.); return normalize((uCamWorld*vec4(v.xyz/v.w,0.)).xyz); } ${t}`,{depthTest:!1});return Ii(new Ae(new si(2,2),e))}var Mu=(i,t)=>Ii(new Ae(new si(2,2),Li(i,"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }","varying vec2 vUv; "+t,{depthTest:!1}))),Tu={relief(i){let e=new Float32Array(1352);for(let d=0;d<676;d++)e.set([d%26,Math.floor(d/26)],d*2);let n=new un(1,1,1);n.setAttribute("aAt",new Rn(e,2));let s=Ii(new Xs(n,Li(i,`attribute vec2 aAt; varying vec2 vU; varying vec3 vN; varying float vOut,vNew; void main(){ vec2 g=(aAt+.5)/26.; float r=length(g-.5)*1.4, v=texture2D(uHist,vec2(.04+r*.55,fract(uRow-r*.3))).r; vOut=v*v*(1.1-r*.35)+uBeat*.12*(1.-r); vU=g+position.xy/26.; vN=normal;
      float p=smoothstep(0.,1.,clamp(uTurn*1.9-r*.9,0.,1.)), up=sin(p*3.14159), w=3.14159*(p<.5?p:p-1.); vNew=smoothstep(.35,.65,p);   // a new song: each tile lifts and flips, the middle first. It changes picture while it is edge-on
      vec3 q=vec3(position.xy*5.4/26.*.985,(position.z*.5+vOut*1.1*step(0.,position.z)-.1)*(1.-.8*up)); q.xz=vec2(q.x*cos(w)+q.z*sin(w),q.z*cos(w)-q.x*sin(w)); q.z+=up*.7;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3((g-.5)*5.4,0.)+q,1.); }`,`varying vec2 vU; varying vec3 vN; varying float vOut,vNew; ${D0} void main(){ vec3 c=mix(artWas(vU,0.)*dim(mean(uWas),.35,.7),art(vU,0.)*dim(mean(uArt),.35,.7),vNew); c*=vN.z>.5?.74+vOut*.16:vN.z<-.5?.8:.3+vOut*.5; gl_FragColor=vec4(c,1.); }`,{transparent:!1,depthWrite:!0,blending:Wi}),676)),r=5200,l=new Float32Array(r*3),u=new Float32Array(r);for(let d=0;d<r;d++){let x=Math.random()*6.2832;l.set([x,4.3+Math.random()**1.6*6,(Math.random()-.5)*2],d*3),u[d]=Math.random()}let c=Ii(new cn(Sr([["position",l,3],["aK",u,1]]),Li(i,`attribute float aK; varying vec3 vCol; varying float vA; ${Tr} void main(){ float a=position.x+uFlow*.5/sqrt(position.y), lv=texture2D(uSpec,vec2(fract(aK*7.)*.9+.03,.5)).r, r=position.y+lv*.5; vec4 mv=modelViewMatrix*vec4(cos(a)*r,position.z*(.18+uSwell*.5)*(.4+r*.12),sin(a)*r,1.); gl_Position=projectionMatrix*mv;
      gl_PointSize=uPR*(28.+lv*46.)/-mv.z*(.6+aK*.9); vCol=tintNow(aK*6.28); float far=(r-4.)*.42; vA=(.3+lv*1.5)*(.05+1.35/(1.+far*far*far))*power(); }`,yu))),a=160,o=new Float32Array(a*6),h=new Float32Array(a*2);for(let d=0;d<a;d++){let x=d/a*6.2832;for(let M=0;M<2;M++)o.set([Math.cos(x),d/a,Math.sin(x)],(d*2+M)*3),h[d*2+M]=M}let f=Ii(new Si(Sr([["position",o,3],["aE",h,1]]),Li(i,`attribute float aE; varying vec3 vCol; ${Tr} void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*4.25; p.y+=aE*(.05+lv*1.3)-.02; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=tintNow(position.y*6.28)*(.35+lv*1.4)*(1.-aE*.5)*power(); }`,"varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),p=Ii(new Ae(new si(15,15),Li(i,"varying vec2 vP; varying vec3 vW,vN; void main(){ vP=position.xy; vN=mat3(modelMatrix)*vec3(0.,0.,1.); vW=(modelMatrix*vec4(position.xy,-.45,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,-.45,1.); }",`varying vec2 vP; varying vec3 vW,vN; ${Tr} void main(){ float up=abs(vW.y+2.6), over=mix(smoothstep(0.,1.1,up),1.,smoothstep(3.3,4.4,length(vW.xz)));   // it fades out just above the record, which has its own light from here on: where the two cut each other there is no line
      gl_FragColor=vec4(haloAt(vP)*over*lit(vW)*facing(cameraPosition-vW,normalize(vN))*(.62+uSwell*.55+uBeat*.3)*power(),1.); }`,{side:Ge})));s.add(p);let m=fh(i,`${Tr} void main(){ vec3 rd=viewRay(), p=cameraPosition-rd*dot(cameraPosition,rd)-vec3(0.,.35,0.); float d=length(p-clamp(p,vec3(-2.7,-2.7,-.3),vec3(2.7,2.7,.3))), haze=fbm3(p*.42+vec3(uTime*.03,-uTime*.02,uTime*.025)); vec3 c=artNow(.5+clamp(p.xy/5.4,-.5,.5)*.7,6.);
      gl_FragColor=vec4(c*dim(c,.22,.32)*power()*lit(p+vec3(0.,.35,0.))*exp(-d*.62)*(.25+1.1*smoothstep(.25,.75,haze))*(.2+uSwell*.22),1.); }`);m.renderOrder=-1,m.material.transparent=!1;let v=Ii(new Ae(new Js(1,128),Li(i,"varying vec3 vP; void main(){ vP=vec3(position.x*3.5,-2.6,-position.y*3.5); gl_Position=projectionMatrix*modelViewMatrix*vec4(vP,1.); }",`varying vec3 vP; ${Tr} void main(){ vec2 p=vP.xz/3.5; float r=length(p), s=sin(uSpin), o=cos(uSpin), a=atan(p.x,p.y); vec2 q=vec2(o*p.x+s*p.y,o*p.y-s*p.x);
      vec3 V=normalize(cameraPosition-vP), H=normalize(normalize(vec3(0.,.35,0.)-vP)+V), T=vec3(-p.y,0.,p.x)/max(r,.001); vec3 avgC=artNow(.5+vec2(p.x,-.3)*.6,6.); avgC*=dim(avgC,.22,.32);
      float x=r*330., line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), track=smoothstep(.004,.009,abs(fract(r*7.3)-.5)/7.3), groove=smoothstep(.39,.42,r)*smoothstep(.985,.97,r)*track, v=texture2D(uHist,vec2(.04+r*.5,fract(uRow-r*.3))).r, th=dot(T,H);
      vec3 c=vec3(.006)+(avgC*(.05+pow(max(0.,1.-th*th),14.)*.34)*(.6+.4*line)+tintNow(a)*v*v*.16*line)*groove*power()+avgC*smoothstep(.02,.0,abs(r-.985))*.35*power();
      float w=sin(uTime*.23)*.42, cw=cos(w), sw=sin(w); vec3 R=-V; R.y=-R.y; float tz=vP.z+2.95*sin(sin(uTime*.17)*.06); vec2 P2=vec2(cw*vP.x-sw*tz,sw*vP.x+cw*tz), R2=vec2(cw*R.x-sw*R.z,sw*R.x+cw*R.z); float t=-P2.y/R2.y; vec2 h=vec2(P2.x+R2.x*t,vP.y-.35+R.y*t)/5.4; vec2 e=smoothstep(1.05,0.,abs(h));   // a blurred mirror image that fades out: a hard end would look like a shadow
      vec3 m=artNow(.5+clamp(h,-.45,.45),5.); c+=m*dim(m,.35,.7)*e.x*e.y*.2*smoothstep(0.,.6,t)*(.5+.5*groove);
      // the glow behind the cover lands on the record: brightest under the sheet, then scattered over the grooves to both sides, softer and wider the further it gets
      float z=P2.y+.45, near=sqrt(z*z+.16)-.4, fall=1./(1.+near*.55+near*near*.4); vec3 g=vec3(0.); for(int i=-5;i<=5;i++) g+=haloAt(vec2(P2.x+float(i)*(.09+near*.3),vP.y-.35))*(6.-abs(float(i)))/36.;
      g*=(.62+uSwell*.55+uBeat*.3)*power()*fall; c+=g*mix(1.,.62+.38*line,smoothstep(0.,.6,near))*smoothstep(1.,.96,r);
      vec3 l=artNow(.5+vec2(q.x,-q.y)/.72,1.); l=l*dim(l,.35,.7)*(.6+uSwell*.12)+g*.6; c=mix(c,l,smoothstep(.362,.356,r)); c*=smoothstep(.016,.021,r); if(cameraPosition.y<vP.y) c=vec3(.006);   // its underside: the light is all on the other side
      gl_FragColor=vec4(c,1.); }`,{transparent:!1,depthWrite:!0,blending:Wi,side:Ge})));s.position.y=.35,f.position.y=-2.6,f.scale.set(.92,1,.92),c.rotation.z=.1;let g=new Je;return g.add(m,s,v,c,f),{orbit:[10,1.3,0],swap:2.4,disc:[-2.6,3.5],edges:4,bloom:.06,group:g,update:(d,x)=>{let M=i.uTime.value;s.rotation.set(Math.sin(M*.17)*.06,Math.sin(M*.23)*.42,0),f.rotation.y+=d*(.1+x.bass*.3)}}},blackhole(i){let e=Array.from({length:5},()=>new oe(0,0,1,-99)),n=Array.from({length:5},()=>new oe(1,0,0,1)),s={...i,uFrom:{value:e},uWay:{value:n}},r=0,l=-9,u=1,c=new V,a=new V,o=new V;return{orbit:[13.6,2.1,.03],scale:.6,bloom:.3,group:fh(s,`uniform vec4 uFrom[5],uWay[5];
    vec3 heat(float k){ return k<.5?mix(vec3(.5,.03,.16),vec3(1.,.27,.2),k*2.):mix(vec3(1.,.27,.2),vec3(1.,.86,.72),k*2.-1.); }
    vec3 disk(vec3 p, vec3 rd, out float a){ float r=length(p.xz), ang=atan(p.z,p.x), k=clamp((r-2.6)/7.4,0.,1.), n=0.;
      for(int i=0;i<2;i++){ float ph=fract(uFlow*.045+float(i)*.5), t=ang-(ph-.5)*34./pow(r,1.5); vec2 e=vec2(cos(t),sin(t)); n+=(1.-abs(ph*2.-1.))*(fbm(vec3(e*(2.2+r*.5),r*2.6+float(i)*7.))*.75+noise(vec3(e*3.,r*9.))*.25); }
      float wave=texture2D(uHist,vec2(.05,fract(uRow-k*.5))).r, tone=texture2D(uSpec,vec2(.12+k*.7,.5)).r, edge=smoothstep(2.55,3.05,r)*smoothstep(10.,4.6,r);
      float b=edge*(pow(n,2.4)*2.3+.02)*(.34+wave*wave*1.5+tone*.25)*pow(3./r,1.1); vec3 vel=normalize(vec3(-p.z,0.,p.x))*(.62/sqrt(r/3.)); float dop=pow(1./(1.+dot(vel,rd)*.8),2.1);
      a=clamp(edge*n*1.5,0.,.93); return mix(heat(clamp(1.12-k*1.7+wave*.3,0.,1.)),vec3(.6,.8,1.),clamp((dop-1.5)*.35+uDrop*.25,0.,.55)*(1.-k))*b*dop; }
    vec3 sky(vec3 d){ vec3 c=stars(d)*(.8+uTreble*1.1); float g=fbm3(d*2.3+3.), h=fbm3(d*5.+9.); c+=mix(uC1,vec3(.42,.12,.7),h)*pow(max(0.,g-.36),1.7)*(.42+uSwell*.4);
      for(int i=0;i<5;i++){ float t=uTime-uFrom[i].w; if(t<0.||t>1.7) continue; vec3 q=d-uFrom[i].xyz; float s=dot(q,uWay[i].xyz), hd=t*uWay[i].w, w=length(q-uWay[i].xyz*s), tail=smoothstep(hd-.42,hd,s)*step(s,hd); c+=(mix(uC3,vec3(1.),tail)*exp(-w*(520.-260.*tail))*tail*tail+vec3(1.)*exp(-length(vec2(w,s-hd))*210.))*2.4*smoothstep(1.7,.9,t); } return c; }
    void main(){ vec3 rd=viewRay(), p=cameraPosition, col=vec3(0.), v=rd; float T=1.; vec3 L=cross(p,v); float h2=dot(L,L), near=99., axis=0.;
      for(int i=0;i<150;i++){ float r=length(p); near=min(near,r); if(r<1.){ T=0.; break; } if(r>22.&&dot(p,v)>0.) break; float dt=clamp((r-.75)*.11,.035,1.1);
        v+=-1.5*h2*p/(r*r*r*r*r)*dt; vec3 np=p+v*dt; axis+=dt*exp(-length(p.xz)*7.)*exp(-abs(p.y)*.3)*smoothstep(1.,2.2,abs(p.y))*T;
        if(p.y*np.y<0.){ vec3 hp=mix(p,np,p.y/(p.y-np.y)); float a; vec3 c=disk(hp,normalize(v),a); col+=T*c; T*=1.-a; } p=np; }
      col+=T*sky(normalize(v)); col+=vec3(1.,.72,.6)*exp(-abs(near-1.5)*16.)*T*(.12+uBeat*.5); col+=mix(uC3,vec3(1.),.35)*axis*(uDrop*.6+uBeat*.16); gl_FragColor=vec4(1.-exp(-col*1.35),1.); }`),update:(h,f,p,m)=>{let v=i.uTime.value;if(!(f.beat&&v-l>9&&f.bass>.5)&&v-l<u)return;l=v,u=14+Math.random()*14,c.copy(m.position).negate().normalize(),a.crossVectors(c,m.up).normalize(),o.crossVectors(a,c);let g=Math.random()*6.28,d=.3+Math.random()*.35,x=g+Math.PI+(Math.random()-.5)*1.5;c.addScaledVector(a,Math.cos(g)*d).addScaledVector(o,Math.sin(g)*d*.6).normalize(),e[r].set(c.x,c.y,c.z,v),a.multiplyScalar(Math.cos(x)).addScaledVector(o,Math.sin(x)),a.addScaledVector(c,-a.dot(c)).normalize(),n[r].set(a.x,a.y,a.z,.55+Math.random()*.6+f.level*.4),r=(r+1)%5}}},nebula(i){let t=[["#2f6bff","#ff2e6a","#00f0ff"],["#7a2bff","#ff5a2e","#ffd27a"],["#00a3a8","#5b2bff","#7dffcf"],["#b0124e","#2743ff","#ff9ec4"],["#0c5cff","#00e0b0","#e6f4ff"]].map(u=>u.map(c=>new Bt(c))),e=[0,1,2].map(u=>({value:t[0][u].clone()})),n=Array.from({length:4},()=>new oe),s=0,r=Math.random()*99,l={...i,uA:e[0],uB:e[1],uD:e[2],uStar:{value:n},uGo:{value:0},uBig:{value:1},uForm:{value:new V(1,1.3,1)}};return{orbit:[12,2,.03],most:1.5,scale:.27,group:fh(l,`uniform vec3 uA,uB,uD,uForm; uniform vec4 uStar[4]; uniform float uGo,uBig;
    float dens(vec3 p, out float hue){ float r=length(p*uForm)/uBig; if(r>8.6){ hue=0.; return 0.; } float a=uGo*.28+1.9*sin(uGo*.13)*exp(-r*.24), c=cos(a), s=sin(a); vec3 q=vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z)*.21/uBig;
      vec3 w=vec3(fbm3(q*1.3+vec3(0.,uGo*.11,0.)),fbm3(q.yzx*1.3+vec3(5.2,-uGo*.09,1.3)),fbm3(q.zxy*1.3+vec3(uGo*.07,9.1,2.8)))-.5; float f=fbm(q*1.15+w*2.7+vec3(uGo*.05,-uGo*.035,0.)); hue=w.x*1.6+w.y+.5; return max(0.,f-.5+uSwell*.05-r*.012)*smoothstep(7.4,1.2,r)*2.3; }
    void main(){ vec3 ro=cameraPosition, rd=viewRay(), col=stars(rd)*(.6+uTreble*.5); float T=1., b=dot(ro,rd), R=11.5, h=b*b-dot(ro,ro)+R*R;
      if(h>0.){ h=sqrt(h); float t0=max(0.,-b-h), st=(-b+h-t0)/34., t=t0+st*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
        for(int i=0;i<34;i++){ vec3 p=ro+rd*t; float hue, d=dens(p,hue); vec3 lit=vec3(0.); for(int j=0;j<4;j++){ vec3 g=p-uStar[j].xyz; lit+=(j==0?uB:j==1?uD:j==2?uA+.15:vec3(1.,.9,.85))*uStar[j].w*exp(-length(g)*1.15); }
          col+=T*lit*st*.006; if(d>.002){ vec3 e=mix(mix(uA,uB,smoothstep(.25,.75,hue)),uD,smoothstep(.3,.8,d))*(.4+uSwell*.55)+lit*1.5; float a=1.-exp(-d*st*.95); col+=T*a*e; T*=1.-a; if(T<.03) break; } t+=st; } }
      gl_FragColor=vec4(1.-exp(-col*1.3),1.); }`),update:(u,c)=>{let a=l.uGo;a.value+=u*(.16+c.level*.95+c.drop*.7);let o=r+=u;s+=u/24*(.6+c.level);let h=t[Math.floor(s)%t.length],f=t[(Math.floor(s)+1)%t.length],p=ql.smoothstep(s%1,.35,1);e.forEach((m,v)=>m.value.lerpColors(h[v],f[v],p)),l.uBig.value+=(.78+.13*Math.sin(o*.09)+c.swell*.42-l.uBig.value)*(1-Math.exp(-u*.9)),l.uForm.value.set(1+.38*Math.sin(o*.061),1.35+.5*Math.sin(o*.047+1),1+.38*Math.cos(o*.053)),n.forEach((m,v)=>{let g=a.value*(.21+v*.05)+v*1.9,d=1.3+v*.85;m.set(Math.cos(g)*d,Math.sin(g*1.3+v)*1.1,Math.sin(g)*d,m.w+(c.spec[2+v*13]**1.5*1.7+(v===0?c.pulse*.7:0)-m.w)*(1-Math.exp(-u*9)))})}}},warp(i){let e=new Float32Array(84e3),n=new Float32Array(14e3*2),s={value:0},r={value:0};for(let c=0;c<14e3;c++){let a=Math.random()*6.2832,o=1.6+Math.random()**.7*16,h=Math.random();for(let f=0;f<2;f++)e.set([Math.cos(a)*o,Math.sin(a)*o,h],(c*2+f)*3),n[c*2+f]=f}let l=Ii(new Si(Sr([["position",e,3],["aTail",n,1]]),Li({...i,uTravel:s,uStretch:r},`uniform float uTravel,uStretch; attribute float aTail; varying vec3 vCol;
      void main(){ float L=120.0, z=-mod(position.z*L+uTravel,L), s=uTime*0.05+z*0.004; vec2 xy=mat2(cos(s),-sin(s),sin(s),cos(s))*position.xy; vec3 p=vec3(xy,z-aTail*uStretch*(0.6+fract(position.z*13.)*0.8)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        float lv=texture2D(uSpec,vec2(fract(position.z*7.3),.5)).r, near=smoothstep(-L,-8.0,z); vec3 c=mix(uC3,mix(uC1,uC2,step(.8,fract(position.z*51.))),fract(position.z*7.3)); vCol=mix(vec3(1.),c,.7+.3*aTail)*near*near*(1.-aTail*.85)*(.5+uBeat*.8+lv*1.6)*(.35+uStretch*.04)*.34; }`,"varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),u=10;return{orbit:[6,0,0],rides:!0,most:1.6,group:l,update:(c,a,o,h)=>{u+=(12+a.level*70+a.drop*120+a.pulse*40-u)*(1-Math.exp(-c*3)),s.value+=u*c,r.value=u*.09,l.position.copy(h.position),l.quaternion.copy(h.quaternion),l.rotateZ(Math.sin(o.uTime.value*.2)*.2)}}},sphere(i){let e=new Float32Array(78e3),n=new Float32Array(26e3);for(let o=0;o<26e3;o++){let h=Math.acos(1-2*(o+.5)/26e3),f=Math.PI*(1+Math.sqrt(5))*o;e.set([Math.sin(h)*Math.cos(f),Math.cos(h),Math.sin(h)*Math.sin(f)],o*3),n[o]=Math.random()}let s=Ii(new cn(Sr([["position",e,3],["aK",n,1]]),Li(i,`attribute float aK; varying vec3 vCol; varying float vA; ${ys}
      void main(){ vec3 d=position; float n=fbm(d*1.7+uTime*.22), lv=texture2D(uSpec,vec2(abs(d.y)*.75+.02,.5)).r, r=3.1+(n-.45)*(1.2+uBass*3.4)+lv*lv*1.7+uBeat*.25; r+=step(.985,aK)*(1.+uTreble*3.*fract(aK*777.)); vec4 mv=modelViewMatrix*vec4(d*r,1.); gl_Position=projectionMatrix*mv; float face=smoothstep(-1.,1.,dot(normalize(normalMatrix*d),normalize(-mv.xyz)));
        gl_PointSize=uPR*(26.+lv*40.)/-mv.z*(.6+aK*.7); vCol=mix(mix(uC1,uC3,smoothstep(2.6,3.6,r)),uC2,smoothstep(3.7,5.,r)); vA=(.12+face*.7)*(.75+lv*1.7+uBeat*.35); }`,yu))),r=192,l=new Float32Array(r*6),u=new Float32Array(r*2);for(let o=0;o<r;o++){let h=o/r*6.2832;for(let f=0;f<2;f++)l.set([Math.cos(h),o/r,Math.sin(h)],(o*2+f)*3),u[o*2+f]=f}let c=Ii(new Si(Sr([["position",l,3],["aE",u,1]]),Li(i,"attribute float aE; varying vec3 vCol; void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*(6.4+aE*(.12+lv*2.6)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=mix(uC3,uC2,f)*(.5+lv*1.6)*(1.-aE*.55); }","varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),a=new Je;return a.add(s,c),a.rotation.z=.16,{orbit:[13,6.5,.09],group:a,update:(o,h)=>{s.rotation.y+=o*(.12+h.mid*.5),c.rotation.y-=o*(.15+h.bass*.5)}}}};var F0=`${ys}
  float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.96+.02,.5)).r; } float was(float f,float ago){ return texture2D(uHist,vec2(clamp(f,0.,1.)*.96+.02,fract(uRow-ago*.97))).r; }
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } ${Ho} float line(float d,float w){ return w/(abs(d)+w); }
  float fb2(vec2 p,float z){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(vec3(p,z)); p=mat2(1.6,1.2,-1.2,1.6)*p; z+=3.7; a*=.5; } return s; }
`,Vo=(i,t)=>e=>({group:Mu(e,F0+`void main(){ vec2 p=(vUv-.5)*vec2(uAspect,1.); vec3 c=vec3(0.); ${i} gl_FragColor=vec4(c,1.); }`),bloom:.2,...t}),Su={cover:Vo(`float s=.205+uSwell*.012+uBeat*.004, a=atan(p.x,p.y), an=abs(a)/3.14159; vec2 q=abs(p)-s; float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    c=art(.5+rot(uFlow*.012)*p*.35,7.)*(.07+uSwell*.1)*smoothstep(1.15,.1,length(p));
    for(int i=0;i<18;i++){ float ago=float(i)/18., v=was(an*.85,ago); c+=tint(a+ago*2.4+uFlow*.03)*line(d-.03-ago*.46-v*v*(.02+ago*.07),.0008+v*.0014)*(.07+v*1.25)*(1.-ago)*.8; }
    float n=112., id=floor((a/6.28318+.5)*n), l=lv(abs(id/n*2.-1.)*.9); c+=mix(tint(a),vec3(1.),.2)*step(abs(fract((a/6.28318+.5)*n)-.5),.31)*step(.009,d)*step(d,.011+l*.1)*(.3+l*.8);
    for(int i=0;i<7;i++){ float k=float(i), w=uFlow*(.07+k*.013)*(mod(k,2.)*2.-1.)+k*2.4; vec2 o=vec2(sin(w),cos(w)); o*=(s+.09+k*.035)/max(max(abs(o.x),abs(o.y)),.78); float g=length(p-o); c+=(tint(w)*exp(-g*60.)*.5+vec3(1.)*exp(-g*330.))*(.25+lv(.08+k*.12)*1.1); }
    c=mix(c,art(p/(2.*s)+.5,-1.)*(.82+uBeat*.04),smoothstep(.001,-.001,d)); c+=tint(a+uTime*.1)*line(d,.0011)*(.45+uBeat*.5);`,{bloom:.05}),kaleido:Vo(`vec2 q=rot(uFlow*.045)*p*(2.25-uSwell*.5); float R=length(q); float sec=3.14159/6.; for(int i=0;i<5;i++){ float k=float(i), l=lv(.04+k*.2), a=atan(q.y,q.x); a=abs(mod(a+sec,2.*sec)-sec); q=length(q)*vec2(cos(a),sin(a));
      q-=vec2(.52+.1*sin(uFlow*.13+k*1.3),.12+.08*cos(uFlow*.11+k)); q=rot(uFlow*.05+k*.9)*q; q*=1.22; float s=pow(1.22,k+1.), d=min(abs(length(q)-.34-l*.22),abs(q.y)+max(0.,abs(q.x)-.42-l*.3))/s;
      vec3 col=mix(mix(uC3,vec3(.5,.25,1.),smoothstep(0.,2.5,k)),uC2,smoothstep(2.,4.,k)); c+=col*line(d,.0016)*(.12+l*1.25)*exp(-R*.5); } c+=(uC2+.4)*exp(-R*9.)*uBeat*.7;`),ribbons:Vo(`float x=vUv.x, env=pow(sin(x*3.14159),1.4); for(int i=0;i<30;i++){ float k=float(i)/29., s=k*2.-1., f=.03+k*.8, l=lv(f*(.55+.45*sin(x*3.+k*2.))), y=(sin(x*(5.+k*2.)+uFlow*.55+k*2.6)*.09+sin(x*(9.-k*3.)-uFlow*.41+k*5.)*.055)*(.5+uSwell*1.5)*env+s*(.018+.12*env*(.3+uMid)); y+=sin(x*46.+k*30.+uFlow*4.)*l*l*.07*env;
      vec3 col=mix(mix(uC3,vec3(.45,.3,1.),smoothstep(0.,.55,k)),uC2,smoothstep(.45,1.,k)); c+=col*pow(line(p.y-y,.0016),1.5)*(.09+l*1.1)*(.25+env); } c+=mix(uC3,uC2,x)*exp(-abs(p.y)*16.)*uBeat*env*.16;`),hud:Vo(`float r=length(p), a=atan(p.x,p.y), an=a/6.28318+.5; vec3 K=mix(uC3,uC2,uDrop*.12); float q=1.6/900.;
    vec2 hx=p*17.; hx.x*=1.1547; hx.y+=mod(floor(hx.x),2.)*.5; vec2 hf=abs(fract(hx)-.5); float hexd=abs(max(hf.x*1.5+hf.y,hf.y*2.)-1.); float seen=was(clamp(r*.9,0.,1.),clamp(r*1.1,0.,1.)); c+=uC1*smoothstep(.09,.0,hexd)*(.05+seen*.28)*smoothstep(.16,.5,r);
    float n=120., id=floor(an*n), f=abs(id/n*2.-1.), l=lv(f*.9), cell=abs(fract(an*n)-.5); float in0=.232+uSwell*.02; float bar=step(cell,.3)*step(in0,r)*step(r,in0+.008+l*.15), seg=step(.25,fract((r-in0)*95.)); c+=mix(K,uC2,smoothstep(.7,1.,l)*.6)*bar*seg*(.5+l*.6);
    for(int i=0;i<4;i++){ float k=float(i), R=.075+k*.036, sp=(mod(k,2.)*2.-1.)*(.13-.018*k), ph=fract(an+uFlow*sp*.35+k*.21), cut=3.+k, gap=step(fract(ph*cut),.34+lv(.05+k*.22)*.6); c+=K*smoothstep(.0065,.004,abs(r-R))*gap*(.28+lv(.05+k*.22)*1.1); }
    float lock=.055-.008*uBeat; vec2 b=abs(p); c+=vec3(1.,.85,.9)*(step(abs(b.x-lock),.0016)*step(b.y,lock+.0016)*step(lock*.5,b.y)+step(abs(b.y-lock),.0016)*step(b.x,lock+.0016)*step(lock*.5,b.x))*(.55+uBeat*.3); c+=uC2*smoothstep(.006,.004,r)*(.6+uBeat*.3);
    float sw=fract(an-uTime*.07); c+=K*pow(sw,9.)*.17*step(r,.43); c+=K*smoothstep(.0022,.0008,abs(r-.43))*(.35+.4*step(.5,fract(an*36.))); c+=K*step(.425,r)*step(r,.445)*smoothstep(.03,.0,abs(fract(an*4.)-.5))*.9;
    float side=sign(p.x), X=abs(p.x)-(uAspect*.5-.13); float m=side<0.?uBass:min(1.,uTreble*1.3), v=(p.y+.3)/.6; if(v>0.&&v<1.){ float tick=fract(v*30.+side*uFlow*.14), big=step(.5,1.-abs(mod(floor(v*30.+side*uFlow*.14),5.)-0.)); c+=K*step(abs(tick-.5),.09)*step(0.,X)*step(X,.016+.018*big)*.6; c+=mix(K,uC2,step(.8,v))*step(-.026,X)*step(X,-.01)*step(v,m)*step(.3,fract(v*30.))*.95; c+=K*step(-.026,X)*step(X,-.01)*.05; }
    vec2 o=vec2(p.x/(uAspect*.5-.2),(p.y+.455)/.045); if(abs(o.x)<1.){ float wv=texture2D(uWave,vec2(o.x*.5+.5,.5)).r*2.-1.; c+=K*line((o.y-wv*1.4)*.045,.0009)*.75*(1.-pow(abs(o.x),6.)); }
    vec2 cr=vec2(uAspect*.5,.5)-abs(p)-.03; c+=K*(step(abs(cr.x),.0013)*step(0.,cr.y)*step(cr.y,.07)+step(abs(cr.y),.0013)*step(0.,cr.x)*step(cr.x,.07))*.8; c*=.93+.07*sin(gl_FragCoord.y*2.1);`,{bloom:.16})};var B0={transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,blending:Va,blendEquation:qi,blendSrc:Ln,blendDst:Ln,blendSrcAlpha:Ln,blendDstAlpha:Ln},Eu=`uniform float uTime,uBass,uMid,uTreble,uBeat,uFlow,uSwell,uPR,uOpen,uRow,uLin,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uArt; float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.92+.03,.5)).r; }
`,Ru="gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));",Ji="vF=.35+.9*smoothstep(-2.4,2.4,mv.z+9.); gl_Position=projectionMatrix*mv;",Zi=`varying vec3 vC; varying float vF; void main(){ vec3 c=vC*vF; ${Ru} }`,ji="varying vec3 vC; varying float vF; ",dh=(i,t)=>{let e=[],n=[];for(let s=0;s<t;s++)for(let r=0;r<i;r++)e.push(r/i,s,0),n.push(s*i+r,s*i+(r+1)%i);return[e,n]},wu={cover(i,t){let e="1.18",n="vec2 d=vec2(sin(a),cos(a)), q=d/max(abs(d.x),abs(d.y));",[s,r]=dh(180,14),l=[],u=[];for(let p=0;p<112;p++)for(let m=0;m<2;m++)l.push((p+.5)/112,m,0),u.push(u.length);let c=i(s,r,t(`${ji} ${As} void main(){ float a=position.x*6.28318, ago=position.y/14., v=texture2D(uHist,vec2(abs(position.x*2.-1.)*.8+.03,fract(uRow-ago*.9))).r; ${n} vec2 p=mix(q,d*1.12,ago*.75)*(${e}+.03+ago*1.2+v*v*(.08+ago*.3)); float z=(mod(position.y,2.)*2.-1.)*ago*.5, o=smoothstep(ago*.5,ago*.5+.5,uOpen);
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),z*o,1.); vC=tint(a+ago*2.4+uFlow*.05)*(position.y<.5?.75+uBeat*.3:(.26+v*1.7)*(1.-ago*.75))*o; ${Ji} }`,Zi)),a=i(l,u,t(`${ji} ${As} void main(){ float a=position.x*6.28318, l=lv(abs(position.x*2.-1.)*.9); ${n} vec2 p=q*(${e}+.07)+d*position.y*(.02+l*.5); vec4 mv=modelViewMatrix*vec4(p.x*uOpen,mix(-2.3,p.y,uOpen),0.,1.); vC=mix(tint(a),vec3(1.),.2)*(.35+l*.9)*uOpen; ${Ji} }`,Zi)),o=t("varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*uOpen,mix(-2.3,position.y,uOpen),0.,1.); }","varying vec2 vU; void main(){ vec2 u=gl_FrontFacing?vU:vec2(1.-vU.x,vU.y); vec3 c=texture2D(uArt,u,-.7).rgb*(.86+.05*sin(vU.y*230.-uTime*3.)); c=mix(c,c*c*(.3+.7*c),uLin); float o=smoothstep(0.,.3,uOpen); gl_FragColor=vec4(c*o,o); }");o.side=Ge,o.blendDst=o.blendDstAlpha=us;let h=new Ae(new si(2*e,2*e),o);h.renderOrder=-1;let f=0;return[[h,c,a],(p,m,v)=>{f+=p*(.5+m.mid*.35),v.rotation.y=f-.42*Math.sin(2*f)}]},vinyl(i,t){let[e,n]=dh(180,15),s="2.1",r=i(e,n,t(`${ji} ${As} void main(){ float a=position.x*6.28318, k=(position.y+.5)/15., r=.46+k*.53, v=texture2D(uHist,vec2(.04+k*.6,fract(uRow-k*.5))).r, o=smoothstep(k*.4,k*.4+.6,uOpen); vec2 p=vec2(cos(a),sin(a))*r*${s}*o;
      vec4 mv=modelViewMatrix*vec4(p.x,mix(-2.3,p.y,o),(.03+v*v*.42)*o,1.); vC=tint(1.5708-a)*(.1+v*v*1.15+uBeat*.06)*o; ${Ji} }`,Zi)),l=t("varying vec2 vU; void main(){ vU=uv*2.-1.; vec2 p=position.xy*uOpen; gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,mix(-2.3,p.y,uOpen),0.,1.); }",`varying vec2 vU; ${As} void main(){ float r=length(vU), a=atan(vU.y,vU.x), s=sin(uSpin), w=cos(uSpin), x=r*260.; vec2 q=vec2(w*vU.x-s*vU.y,s*vU.x+w*vU.y);
      float line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), sheen=pow(abs(cos(a-.75)),22.)+.6*pow(abs(cos(a+.95)),40.); vec3 k=tint(1.5708-a), c=vec3(.012,.014,.02)+k*(.05+sheen*.34)*(.45+.55*line)*smoothstep(.42,.46,r)*smoothstep(1.,.97,r)+k*smoothstep(.018,.0,abs(r-.985))*.7;
      vec3 l=texture2D(uArt,.5+q/.82,-.5).rgb; l=mix(l,l*l*(.3+.7*l),uLin)*.92; float in1=smoothstep(.41,.402,r); c=mix(c,l,in1); c+=k*smoothstep(.012,.0,abs(r-.415))*.5; float o=smoothstep(0.,.3,uOpen)*smoothstep(1.,.99,r)*smoothstep(.022,.03,r); gl_FragColor=vec4(c*o,o*mix(.82,1.,in1)); }`);l.blendDst=l.blendDstAlpha=us,l.side=Ge;let u=new Ae(new si(4.2,4.2),l);u.renderOrder=-1;let c=0;return[[u,r],(a,o,h)=>{c+=a,h.rotation.set(-.62+Math.sin(c*.31)*.1,Math.sin(c*.43)*.45,0)}]},globe(i,t){let[e,n]=dh(120,23),s=i(e,n,t(`${ji} ${ys} void main(){ float k=(position.y+.5)/23., a=position.x*6.28318, o=smoothstep(k*.6,k*.6+.4,uOpen), l=lv(k), y=k*2.-1., n=noise(vec3(cos(a)*1.6,sin(a)*1.6,k*5.+uFlow*.6))-.5, r=sqrt(max(0.,1.-y*y))*2.05*(1.+l*.42+n*(.1+uMid*.55))+uBass*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*r*o,mix(-2.3,y*2.1,o),sin(a)*r*o,1.); vC=mix(uC3,uC2,clamp(l*1.25-.12+k*.18,0.,1.))*(.42+l*1.6+uBeat*.2)*smoothstep(0.,.25,uOpen); ${Ji} }`,Zi)),r=new Si(new js(new Zs(.62,1)),t(`${ji} void main(){ vec4 mv=modelViewMatrix*vec4(position*(.85+uBass*.55+uBeat*.3)*smoothstep(.55,1.,uOpen),1.); vC=(uC2*.8+vec3(.25))*(.4+uBeat*.9+uBass*.6); ${Ji} }`,Zi));return[[s,r],(l,u)=>{r.rotation.x+=l*.6,r.rotation.z+=l*(.4+u.bass*2)}]},helix(i,t){let e=[],n=[];for(let u=0;u<6;u++)for(let c=0;c<150;c++)e.push(c/149,u%2,u>>1),c&&n.push(u*150+c-1,u*150+c);let l=e.length/3;for(let u=0;u<46;u++)for(let c=0;c<6;c++)e.push((u+.5)/46,c/5,9),c&&n.push(l+u*6+c-1,l+u*6+c);return[[i(e,n,t(`${ji} void main(){ float k=position.x, l=lv(k), o=smoothstep(k*.6,k*.6+.4,uOpen), a=k*11.+uFlow*.25, r=1.15+l*.55+uBass*.12, y=(k*2.-1.)*2.35, rung=step(5.,position.z), s=rung>.5?position.y*2.-1.:position.y*2.-1.; if(rung<.5) a+=(position.z-1.)*.05; vec3 p=vec3(cos(a)*r*s,y,sin(a)*r*s); if(rung<.5) p.y+=(position.z-1.)*.04;
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); vec3 side=mix(uC3,uC2,rung>.5?position.y:position.y); vC=side*(rung>.5?.12+l*1.7*(1.-abs(s)*.45):.5+l*.9+uBeat*.3)*o; ${Ji} }`,Zi))]]},bars(i,t){let e=[],n=[];for(let s=0;s<2;s++)for(let r=0;r<40;r++)for(let l=0;l<18;l++)for(let u=0;u<2;u++)e.push((r+.14+u*.72)/40,l,s),n.push(n.length);return[[i(e,n,t(`${ji} void main(){ float a=position.x*6.28318, c=(floor(position.x*40.)+.5)/40., f=abs(c*2.-1.), k=position.y/18., l=lv(position.z<.5?f*.85:1.-f*.85)*(position.z<.5?1.:.8), R=(position.z<.5?2.25:1.25)+uBass*.1, on=step(k,l+.03), cap=step(abs(k-l),.045); a+=(position.z<.5?1.:-1.)*uFlow*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*R*uOpen,-1.7+k*3.7*uOpen,sin(a)*R*uOpen,1.); vC=mix(uC3,uC2,smoothstep(.25,.75,k))*(.05+on*(.75+l*.6)+cap*.7+step(k,.01)*.35)*uOpen; ${Ji} }`,Zi))]]},tesseract(i,t){let e=[],n=[],s=[],r=c=>[c&1?1:-1,c&2?1:-1,c&4?1:-1,c&8?1:-1],u=0;for(let c=0;c<16;c++)for(let a=1;a<16;a<<=1)if(!(c&a))for(let o=0;o<4;o++)for(let h=0;h<9;h++){let f=r(c),p=r(c|a),m=h/8,v=f.map((g,d)=>g+(p[d]-g)*m);e.push(v[0],v[1],v[2]),n.push(v[3],o,m,Math.log2(a)),h&&s.push(u-1,u),u++}return[[i(e,s,t(`attribute vec4 aW; ${ji} mat2 r2(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } void main(){ vec4 q=vec4(position,aW.x); q.xw=r2(uFlow*.33)*q.xw; q.yz=r2(uFlow*.21)*q.yz; q.zw=r2(uFlow*.17+.6)*q.zw; float l=lv(aW.w*.22+aW.z*.18), k=1.95/(2.75-q.w), j=.018+l*.075*sin(aW.z*3.14159); vec3 p=q.xyz*k*(1.02+uBass*.28)+vec3(sin(aW.y*1.57),cos(aW.y*1.57),sin(aW.y*1.57+1.))*j;
      vec4 mv=modelViewMatrix*vec4(p*uOpen,1.); vC=mix(uC2,uC3,smoothstep(-1.2,1.2,q.w))*(.2+l*.85+uBeat*.3)*uOpen; ${Ji} }`,Zi),c=>c.setAttribute("aW",new he(n,4)))]]},heart(i,t){let e=(a,o,h)=>{let f=a*a+2.25*h*h+o*o-1;return f*f*f-a*a*o*o*o-.1125*h*h*o*o*o<0},n=(a,o,h)=>{let f=0,p=1.6;for(let m=0;m<22;m++){let v=(f+p)/2;e(a*v,o*v+.15,h*v)?f=v:p=v}return f},s=[],r=[],l=[];for(let a=0;a<26;a++)for(let o=0;o<96;o++){let h=(a+.5)/26*Math.PI,f=o/96*2*Math.PI,p=Math.sin(h)*Math.cos(f),m=Math.cos(h),v=Math.sin(h)*Math.sin(f),g=n(p,v,m);s.push(p*g,v*g+.15,m*g),r.push(a/25,o/96,0,0),l.push(a*96+o,a*96+(o+1)%96)}return[[i(s,l,t(`attribute vec4 aW; ${ji} void main(){ float l=lv(abs(aW.x*2.-1.)*.9), b=uBass*.16+uBeat*.13; vec3 p=position*1.78*(.92+b+l*.09); p.y-=.15; float o=smoothstep((position.y+1.)*.3,(position.y+1.)*.3+.35,uOpen); vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); float run=pow(1.-fract(aW.y-uFlow*.16+aW.x*.5),7.); vC=mix(uC2,uC2*.55+vec3(.5,.25,.35),l*.8)*(.34+l*1.05+uBeat*.55)*o+uC3*run*(.22+uMid*.9)*o; ${Ji} }`,Zi),a=>a.setAttribute("aW",new he(r,4)))]]}};function Cu(i,t="globe"){i.uOpen||={value:0};let e=(f,p)=>new be({uniforms:i,vertexShader:Eu+f,fragmentShader:Eu+p,...B0}),n=new Je,s=new Je,r=(f,p,m,v)=>{let g=new Se;return g.setAttribute("position",new he(f,3)),g.setIndex(p),v?.(g),new Si(g,m)},[l,u]=(wu[t]||wu.globe)(r,e),c=480,a=new Float32Array(c*3);for(let f=0;f<c;f++)a.set([Math.random(),Math.random(),f/c],f*3);let o=new Se;o.setAttribute("position",new qe(a,3));let h=new cn(o,e(`varying float vA,vR; void main(){ float orb=step(position.z,.68), o=floor(position.x*2.999); vec3 p; if(orb>.5){ float lag=position.y, a=uTime*(.7+o*.22)*(o==1.?-1.:1.)-lag*6.28318*(o==1.?-1.:1.), t=1.05+o*1.05; vec3 q=vec3(cos(a),0.,sin(a))*2.85; p=vec3(q.x*cos(t),q.x*sin(t)*.62,q.z); vA=.2+pow(1.-lag,9.)*1.5; vR=step(1.5,o); }
      else { float u=fract(position.y+uTime*.09*(.6+position.x)), b=position.x*40.; p=vec3(cos(b)*(1.+u*1.4),-2.3+u*4.6,sin(b)*(1.+u*1.4)); vA=smoothstep(0.,.18,u)*smoothstep(1.,.55,u)*(.35+uTreble*1.2); vR=step(.8,position.x); }
      vec4 mv=modelViewMatrix*vec4(p*smoothstep(.5,1.,uOpen),1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPR*46./-mv.z*(.6+vA); }`,`varying float vA,vR; void main(){ float d=smoothstep(.5,.0,length(gl_PointCoord-.5)); vec3 c=mix(uC3,uC2,vR)*d*vA*smoothstep(.5,1.,uOpen); ${Ru} }`));s.add(...l),n.add(s,h);for(let f of[...l,h])f.frustumCulled=!1;return n.rotation.x=.1,{group:n,bloom:/cover|vinyl/.test(t)?.15:.7,cam:f=>{f.position.set(0,.9,9),f.fov!==42&&(f.fov=42,f.updateProjectionMatrix()),f.lookAt(0,0,0)},update:(f,p)=>{s.rotation.y+=f*(.35+p.mid*.9),u?.(f,p,s)}}}var Wo={mandala:{baseVals:{rating:5,gammaadj:1,decay:.965,echo_zoom:1.483827,echo_alpha:.5,echo_orient:3,wave_mode:7,additivewave:1,wave_brighten:0,wrap:0,darken_center:1,darken:1,wave_a:.001,wave_scale:1.285751,wave_smoothing:.63,modwavealphastart:.71,modwavealphaend:1.3,warpanimspeed:.01,warpscale:1.470245,zoomexp:4.778023,zoom:.998162,warp:.01,sx:1.001828,wave_r:.65,wave_g:.65,wave_b:.65,ob_size:.005,ob_r:1,ob_g:.5,ob_b:.5,ob_a:1,ib_size:.5,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:4.800001,mv_dx:.4,mv_l:1,mv_r:0,mv_g:.5,mv_a:.1},init_eqs:function(i){return i.vol=0,i.mtime=0,i.q1=0,i},frame_eqs:function(i){return i.decay=.999,i.wrap=Math.sin(10*i.time),i.mv_dx=i.bass,i.ib_a=.005,i.vol=.25*(i.bass+i.mid+i.treb),i.vol*=i.vol,i.mtime+=.01*i.vol*div(55,i.fps),i.q1=.5*i.time,i},pixel_eqs:function(i){return i.zoom=1.005-div(i.rad,100),i.rot=div(i.rad,600),i.sy=-1,i},shapes:[{baseVals:{enabled:1,sides:3,additive:1,thickoutline:1,textured:1,x:1,y:.59,rad:.559231,ang:3.39292,tex_zoom:100,r:0,g:1,b:1,g2:0,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs:function(i){return i},frame_eqs:function(i){return i.x=.1*Math.sin(div(i.time,10))+.5+.1*i.treb_att,i}},{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:6,textured:1,x:.3,y:.7,rad:1.089252,ang:.816814,tex_ang:3.141592,tex_zoom:.504215,g:1,b:1,r2:1,b2:1,border_a:0},init_eqs:function(i){return i},frame_eqs:function(i){return i}},{baseVals:{enabled:1,sides:3,textured:1,rad:.284278,ang:3.141593,tex_ang:4.900885,tex_zoom:2.987755,g:1,b:1,r2:.95,b2:1,a2:1,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs:function(i){return i.var=0,i},frame_eqs:function(i){return i.ang=div(i.time,10),i.tex_zoom=3.4+.03*i.bass,i.var=above(i.bass_att,.7),i.a=i.var,i.a2=i.var,i.border_a=i.var,i}}],waves:[{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0,a:.06},init_eqs:function(i){return i.px=0,i.xoffset2=0,i.py=0,i.xoffset1=0,i.pheight=0,i.pphase=0,i.yspout=0,i.pphase2=0,i.xspout=0,i.lrorient=0,i.yheight=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.xspout=.5,i.yspout=-.01,i.pphase=9999*i.sample*i.sample*1e-4,i.pphase2=.1+.01*mod(3349*i.sample*i.sample,100),i.pheight=.002*mod(9893*i.sample,100),i.yheight=.01*mod(1231*i.sample*i.sample,100),i.r=.01*mod(5454*i.sample,100)*Math.abs(Math.sin(.25*i.time)),i.g=.01*mod(9954*i.sample,100),i.xoffset1=Math.cos(i.time*i.pphase2+i.pphase)*i.pheight,i.xoffset2=-1*Math.cos(i.time*i.pphase2+i.pphase)*i.pheight,i.lrorient=1e-5<Math.abs(below(Math.cos(i.time*i.pphase2+i.pphase),Math.cos((i.time-.1)*i.pphase2+i.pphase)))?0:1,i.px=1e-5<Math.abs(equal(i.lrorient,0))?i.xspout-i.pheight+i.xoffset1:i.xspout+i.pheight-i.xoffset2,i.py=i.yspout+Math.abs(Math.sin(i.time*i.pphase2+i.pphase))*i.yheight,i.x=i.px,i.y=i.py,i}},{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0},init_eqs:function(i){return i.pphase=0,i.pheight=0,i.xspout=0,i.yspout=0,i.px=0,i.py=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.pphase=5671*i.sample*Math.cos(1e-4*i.time),i.pheight=.005*mod(7654*i.sample,100)*Math.sin(.2*i.time),i.xspout=1e-5<Math.abs(below(Math.abs(Math.sin(.2*i.time)),.005))?.3+.01*randint(40):i.xspout,i.yspout=1e-5<Math.abs(below(Math.abs(Math.sin(.2*i.time)),.005))?.3+.01*randint(40):i.yspout,i.px=i.xspout+Math.cos(i.time+i.pphase)*i.pheight,i.py=i.yspout+Math.sin(i.time+i.pphase)*i.pheight,i.x=i.px,i.y=i.py,i.a=Math.abs(.3*Math.sin(.2*i.time)+.1*i.treb_att),i.r=2*i.treb,i}},{baseVals:{enabled:1,thick:1,additive:1,b:0},init_eqs:function(i){return i.n=0,i.yq=0,i.xp=0,i.yr=0,i.xs=0,i.yp=0,i.xr=0,i.q1=0,i.xq=0,i.flip=0,i.ca=0,i.ys=0,i.sa=0,i.zq=0,i.phs=0,i.ang=0,i.tm=0,i.zp=0,i.zr=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.n=6.283*i.sample,i.phs=.2*-i.sample,i.tm=i.q1+4*i.phs,i.flip+=1,i.flip*=below(i.flip,2),i.xp=0,i.yp=(.1*i.flip-.05)*i.sample,i.zp=0,i.ang=20*i.tm+.4*Math.sin(76*i.tm+4*i.time),i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xr=i.xp*i.sa+i.yp*i.ca,i.yr=i.xp*i.ca-i.yp*i.sa,i.zr=i.zp,i.xp=i.xr,i.yp=i.yr+.05+.2*(.5*Math.sin(i.tm)+.5)+.05,i.zp=i.zr,i.ang=Math.sin(2*i.tm),i.xq=i.xp,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yq=i.yp*i.sa+i.zp*i.ca,i.zq=i.yp*i.ca-i.zp*i.sa,i.ang=8*i.tm,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xp=i.xq*i.sa+i.yq*i.ca,i.yp=i.xq*i.ca-i.yq*i.sa,i.zp=i.zq,i.zp-=.3,i.ang=3.14+2.5*Math.sin(2*i.tm-.5),i.xq=i.xp,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yq=i.yp*i.sa+i.zp*i.ca,i.zq=i.yp*i.ca-i.zp*i.sa,i.ang=-1+Math.cos(3*i.tm+.5),i.xp=i.xq*i.sa+i.yq*i.ca,i.yp=i.xq*i.ca-i.yq*i.sa,i.zp=i.zq,i.zp-=.35,i.ang=1.75*Math.cos(1*i.tm)-1.05,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xq=i.xp*i.sa+i.zp*i.ca,i.yq=i.yp,i.zq=i.xp*i.ca-i.zp*i.sa,i.ang=Math.cos(i.tm),i.xp=i.xq,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yp=i.yq*i.ca-i.zq*i.sa,i.zp=i.yq*i.sa+i.zq*i.ca,i.zp+=1.5,i.xs=div(i.xp,i.zp),i.ys=div(i.yp,i.zp),i.x=i.xs+.5,i.y=1.3*i.ys+.5,i.a=1-i.sample,i}},{baseVals:{enabled:0}}],warp:"",comp:""},magma:{baseVals:{rating:3,gammaadj:1.3,decay:1,echo_zoom:1.75,echo_alpha:.15,echo_orient:3,wave_mode:1,wave_dots:1,darken:1,wave_scale:.5,wave_smoothing:.9,warp:.01,mv_l:5},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.q1=3e-4*pow(1+1.2*i.bass+.4*i.bass_att+.1*i.treb+.1*i.treb_att+.1*i.mid+.1*i.mid_att,6),i.mv_a=i.q1,i.mv_x+=Math.sin(i.time),i.mv_y+=Math.cos(i.time),i.mv_dx+=1.25*Math.sin(8*i.fps),i.mv_dy+=1.35*Math.sin(8*i.fps),i.mv_r+=Math.sin(.565*i.time),i.mv_g+=Math.sin(.615*i.time),i.mv_b+=Math.sin(.665*i.time),i.wave_r+=.5*Math.sin(1.13*i.time),i.wave_g+=.5*Math.sin(1.23*i.time),i.wave_b+=.5*Math.sin(1.33*i.time),i},pixel_eqs:function(i){return i.zoom+=.0125*i.q1,i.rot+=.025*Math.sin(10*i.fps)*i.q1,i.warp=0,i},shapes:[{baseVals:{enabled:1,sides:100,border_a:0},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.r+=Math.sin(.339*i.time),i.g+=Math.sin(.369*i.time),i.b+=Math.sin(.399*i.time),i.r2+=Math.sin(.113*i.time),i.g2+=Math.sin(.123*i.time),i.b2+=Math.sin(.133*i.time),i.rad=div(i.q1,3),i}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
  vec2 my_uv_1;
  vec3 ret_2;
  vec3 tmpvar_3;
  tmpvar_3 = ((640.0 * texsize.z) * ((2.0 * 
    ((texture (sampler_blur2, (uv + vec2(0.01, 0.0))).xyz * scale2) + bias2)
  ) - (2.0 * 
    ((texture (sampler_blur2, (uv - vec2(0.01, 0.0))).xyz * scale2) + bias2)
  )));
  vec3 tmpvar_4;
  tmpvar_4 = ((512.0 * texsize.w) * ((2.0 * 
    ((texture (sampler_blur2, (uv + vec2(0.0, 0.01))).xyz * scale2) + bias2)
  ) - (2.0 * 
    ((texture (sampler_blur2, (uv - vec2(0.0, 0.01))).xyz * scale2) + bias2)
  )));
  vec2 tmpvar_5;
  tmpvar_5.x = tmpvar_3.y;
  tmpvar_5.y = tmpvar_4.y;
  vec2 tmpvar_6;
  tmpvar_6.x = tmpvar_3.x;
  tmpvar_6.y = tmpvar_4.x;
  vec2 tmpvar_7;
  tmpvar_7.x = tmpvar_4.y;
  tmpvar_7.y = -(tmpvar_3.y);
  vec2 tmpvar_8;
  tmpvar_8 = (uv - ((
    ((tmpvar_5 * 0.3) + (tmpvar_6 * 0.1))
   + 
    (tmpvar_7 * 0.01)
  ) * 0.01));
  ret_2.x = texture (sampler_fw_main, (tmpvar_8 - floor(tmpvar_8))).x;
  ret_2.x = (ret_2.x + ((
    (2.0 * ret_2.x)
   - 
    (2.0 * ((texture (sampler_blur1, tmpvar_8).xyz * scale1) + bias1).x)
  ) * 0.25));
  vec2 tmpvar_9;
  tmpvar_9.x = tmpvar_3.y;
  tmpvar_9.y = tmpvar_4.y;
  vec2 tmpvar_10;
  tmpvar_10.x = tmpvar_4.x;
  tmpvar_10.y = -(tmpvar_3.y);
  my_uv_1 = ((uv - (tmpvar_9 * 0.01)) + (tmpvar_10 * 0.001));
  ret_2.y = texture (sampler_fw_main, (my_uv_1 - floor(my_uv_1))).y;
  ret_2.y = (ret_2.y + ((
    ((2.0 * ret_2.y) - (2.0 * ((texture (sampler_blur3, my_uv_1).xyz * scale3) + bias3).y))
   * 0.025) + 0.01));
  vec4 tmpvar_11;
  tmpvar_11.w = 1.0;
  tmpvar_11.xyz = ret_2;
  ret = tmpvar_11.xyz;
 }`,comp:`vec2 xlat_mutablefactorA;
 shader_body { 
  vec2 uv_1;
  vec2 dz_2;
  vec3 dy_3;
  vec3 dx_4;
  vec2 d_5;
  vec3 ret_6;
  xlat_mutablefactorA = (uv - vec2(0.5, 0.5));
  vec2 tmpvar_7;
  tmpvar_7.x = -((xlat_mutablefactorA.y * -1024.0));
  tmpvar_7.y = (xlat_mutablefactorA.x * -1024.0);
  vec2 tmpvar_8;
  tmpvar_8.x = tmpvar_7.x;
  tmpvar_8.y = -(tmpvar_7.y);
  uv_1 = (vec2(-100.0, 100.0) * (tmpvar_8 / (
    (tmpvar_7.x * tmpvar_7.x)
   + 
    (tmpvar_7.y * tmpvar_7.y)
  )).yx);
  uv_1 = (0.5 + ((
    (1.0 - abs(((
      fract((mix ((0.5 + 
        (((0.5 + (
          (uv - 0.5)
         * vec2(1.1, 0.81))) - 0.5) * 2.0)
      ), (uv_1 + 0.5), vec2(0.5, 0.5)) * 0.5))
     * 2.0) - 1.0)))
   - 0.5) * 0.98));
  vec2 tmpvar_9;
  vec2 tmpvar_10;
  tmpvar_10 = (vec2(1.0, 0.0) * texsize.zw);
  tmpvar_9.x = (texture (sampler_main, (uv_1 + tmpvar_10)).xyz - texture (sampler_main, (uv_1 - tmpvar_10)).xyz).y;
  vec2 tmpvar_11;
  tmpvar_11 = (vec2(0.0, 1.0) * texsize.zw);
  tmpvar_9.y = (texture (sampler_main, (uv_1 + tmpvar_11)).xyz - texture (sampler_main, (uv_1 - tmpvar_11)).xyz).y;
  d_5 = (texsize.zw * 2.0);
  dx_4 = (((2.0 * 
    ((texture (sampler_blur1, (uv_1 + (vec2(1.0, 0.0) * d_5))).xyz * scale1) + bias1)
  ) - (2.0 * 
    ((texture (sampler_blur1, (uv_1 - (vec2(1.0, 0.0) * d_5))).xyz * scale1) + bias1)
  )) * 0.5);
  dy_3 = (((2.0 * 
    ((texture (sampler_blur1, (uv_1 + (vec2(0.0, 1.0) * d_5))).xyz * scale1) + bias1)
  ) - (2.0 * 
    ((texture (sampler_blur1, (uv_1 - (vec2(0.0, 1.0) * d_5))).xyz * scale1) + bias1)
  )) * 0.5);
  vec2 tmpvar_12;
  tmpvar_12.x = dx_4.y;
  tmpvar_12.y = dy_3.y;
  dz_2 = ((tmpvar_9 * 3.0) + tmpvar_12);
  ret_6 = (vec3(((
    pow ((sqrt(dot (dz_2, dz_2)) * 0.8), 0.7)
   + 
    (((texture (sampler_blur2, uv_1).xyz * scale2) + bias2).y * 0.4)
  ) - 0.1)) * vec3(0.3, 0.5, 0.7));
  vec2 tmpvar_13;
  tmpvar_13.x = dx_4.x;
  tmpvar_13.y = dy_3.x;
  vec3 tmpvar_14;
  tmpvar_14 = mix (mix (ret_6, vec3(0.2, 0.1, 0.0), vec3((texture (sampler_main, 
    (uv_1 + ((tmpvar_13 * texsize.zw) * 18.0))
  ).x * 6.0))), vec3(1.0, 1.0, 1.0), texture (sampler_main, uv_1).zzz);
  ret_6 = tmpvar_14;
  vec4 tmpvar_15;
  tmpvar_15.w = 1.0;
  tmpvar_15.xyz = tmpvar_14;
  ret = tmpvar_15.xyz;
 }`},magmab:{baseVals:{rating:3,gammaadj:1.3,decay:1,echo_zoom:1.75,echo_alpha:.15,echo_orient:3,wave_mode:1,wave_dots:1,darken:1,wave_scale:.5,wave_smoothing:.9,warp:.01,mv_l:5},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.q1=3e-4*pow(1+1.2*i.bass+.4*i.bass_att+.1*i.treb+.1*i.treb_att+.1*i.mid+.1*i.mid_att,6),i.mv_a=i.q1,i.mv_x+=Math.sin(i.time),i.mv_y+=Math.cos(i.time),i.mv_dx+=1.25*Math.sin(8*i.fps),i.mv_dy+=1.35*Math.sin(8*i.fps),i.mv_r+=Math.sin(.565*i.time),i.mv_g+=Math.sin(.615*i.time),i.mv_b+=Math.sin(.665*i.time),i.wave_r+=.5*Math.sin(1.13*i.time),i.wave_g+=.5*Math.sin(1.23*i.time),i.wave_b+=.5*Math.sin(1.33*i.time),i},pixel_eqs:function(i){return i.zoom+=.0125*i.q1,i.rot+=.025*Math.sin(10*i.fps)*i.q1,i.warp=0,i},shapes:[{baseVals:{enabled:1,sides:100,border_a:0},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.r+=Math.sin(.339*i.time),i.g+=Math.sin(.369*i.time),i.b+=Math.sin(.399*i.time),i.r2+=Math.sin(.113*i.time),i.g2+=Math.sin(.123*i.time),i.b2+=Math.sin(.133*i.time),i.rad=div(i.q1,3),i}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:`vec2 xlat_mutabled;
vec3 xlat_mutabledx;
vec3 xlat_mutabledy;
 shader_body { 
  vec3 ret_1;
  vec3 tmpvar_2;
  tmpvar_2 = (texture (sampler_noise_lq, ((
    (uv_orig * texsize.xy)
   * texsize_noise_lq.zw) + rand_frame.xy)).xyz - 0.5);
  xlat_mutabled = (texsize.zw * 16.0);
  xlat_mutabledx = (((texture (sampler_blur2, 
    (uv_orig + (vec2(1.0, 0.0) * xlat_mutabled))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv_orig - (vec2(1.0, 0.0) * xlat_mutabled))
  ).xyz * scale2) + bias2));
  xlat_mutabledy = (((texture (sampler_blur2, 
    (uv_orig + (vec2(0.0, 1.0) * xlat_mutabled))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv_orig - (vec2(0.0, 1.0) * xlat_mutabled))
  ).xyz * scale2) + bias2));
  xlat_mutabled = uv;
  vec2 tmpvar_3;
  tmpvar_3.x = xlat_mutabledx.y;
  tmpvar_3.y = xlat_mutabledy.y;
  vec2 tmpvar_4;
  tmpvar_4.x = xlat_mutabledx.z;
  tmpvar_4.y = xlat_mutabledy.z;
  vec4 tmpvar_5;
  tmpvar_5 = texture (sampler_main, uv_orig);
  ret_1.y = ((texture (sampler_main, (uv - 
    ((tmpvar_3 * texsize.zw) * 16.0)
  )).y - 0.006) + ((1.0 - tmpvar_5.x) * 0.018));
  ret_1.z = ((texture (sampler_main, (uv - 
    ((tmpvar_4 * texsize.zw) * 16.0)
  )).z - 0.006) + (tmpvar_5.x * 0.018));
  ret_1.x = texture (sampler_fc_main, (uv + ((tmpvar_2.xy * texsize.zw) * 0.5))).x;
  ret_1.x = (ret_1.x + ((
    (ret_1.x - ((texture (sampler_blur3, uv).xyz * scale3) + bias3).x)
   * 0.2) + (tmpvar_2 * 0.01)).x);
  vec4 tmpvar_6;
  tmpvar_6.w = 1.0;
  tmpvar_6.xyz = ret_1;
  ret = tmpvar_6.xyz;
 }`,comp:` shader_body { 
  vec2 dz_1;
  vec3 dy_2;
  vec3 dx_3;
  vec2 d_4;
  vec3 ret_5;
  vec2 tmpvar_6;
  vec2 tmpvar_7;
  tmpvar_7 = (vec2(1.0, 0.0) * texsize.zw);
  tmpvar_6.x = (texture (sampler_main, (uv + tmpvar_7)).xyz - texture (sampler_main, (uv - tmpvar_7)).xyz).y;
  vec2 tmpvar_8;
  tmpvar_8 = (vec2(0.0, 1.0) * texsize.zw);
  tmpvar_6.y = (texture (sampler_main, (uv + tmpvar_8)).xyz - texture (sampler_main, (uv - tmpvar_8)).xyz).y;
  d_4 = (texsize.zw * 2.0);
  dx_3 = (((texture (sampler_blur1, 
    (uv + (vec2(1.0, 0.0) * d_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(1.0, 0.0) * d_4))
  ).xyz * scale1) + bias1));
  dy_2 = (((texture (sampler_blur1, 
    (uv + (vec2(0.0, 1.0) * d_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(0.0, 1.0) * d_4))
  ).xyz * scale1) + bias1));
  vec2 tmpvar_9;
  tmpvar_9.x = dx_3.y;
  tmpvar_9.y = dy_2.y;
  dz_1 = ((tmpvar_6 * 3.0) + tmpvar_9);
  ret_5 = (vec3(((
    pow ((sqrt(dot (dz_1, dz_1)) * 0.8), 0.7)
   * 2.0) + (
    ((texture (sampler_blur1, uv).xyz * scale1) + bias1)
  .y * 2.0))) * vec3(0.2, 0.3, 0.6));
  vec2 tmpvar_10;
  tmpvar_10.x = q19;
  tmpvar_10.y = q20;
  vec2 tmpvar_11;
  tmpvar_11 = fract(((0.5 + 
    (uv - 0.5)
  ) + (tmpvar_10 * vec2(-1.0, 1.0))));
  vec2 tmpvar_12;
  tmpvar_12.x = dx_3.y;
  tmpvar_12.y = dy_2.y;
  vec3 tmpvar_13;
  tmpvar_13 = ((mix (ret_5, vec3(3.0, 2.0, 1.0), 
    ((texture (sampler_blur3, (tmpvar_11 - tmpvar_12)).xyz * scale3) + bias3)
  .xxx) * (vec3(1.0, 1.0, 1.0) - 
    ((texture (sampler_blur2, (tmpvar_11 - dz_1)).xyz * scale2) + bias2)
  .xxx)) * (vec3(1.0, 1.0, 1.0) - vec3((1.5 * texture (sampler_main, tmpvar_11).x))));
  ret_5 = tmpvar_13;
  vec4 tmpvar_14;
  tmpvar_14.w = 1.0;
  tmpvar_14.xyz = tmpvar_13;
  ret = tmpvar_14.xyz;
 }`},jelly:{baseVals:{rating:5,gammaadj:1,decay:.5,echo_zoom:1,echo_orient:3,wave_thick:1,modwavealphabyvolume:1,wave_a:.009,wave_scale:1.554,wave_smoothing:.756,modwavealphastart:1.2,modwavealphaend:1.2,warpanimspeed:.01,warpscale:100,zoomexp:.26311,warp:.01359,wave_r:0,wave_b:0,ob_size:0,ob_a:1,ib_size:.5,ib_r:1,ib_g:1,ib_b:1,mv_x:64,mv_y:48,mv_l:.85,mv_r:.5,mv_g:.5,mv_b:.5,mv_a:0},init_eqs:function(i){return i.d=0,i.xx=0,i.w=0,i.cz=0,i.my=0,i.vx=0,i.vy=0,i.mx=0,i.yy=0,i},frame_eqs:function(i){return i.wave_a=.01,i},pixel_eqs:function(i){return i.vx=.5+.5*Math.cos(.2*i.time),i.vy=.5+.5*Math.sin(.2*i.time),i.x-=i.vx,i.y-=i.vy,i.d=.04*i.time,i.xx=Math.sin(i.d)*i.x+Math.cos(i.d)*i.y,i.yy=Math.cos(i.d)*i.x-Math.sin(i.d)*i.y,i.x=i.xx,i.y=i.yy,i.cz=.5,i.zoom=.33,i.w=div(1,i.zoom)*(1+sqrt(sqr(i.cz)+sqr(i.x-i.cx)+sqr(i.y-i.cy))),i.dx=(i.x-i.mx)*i.w,i.dy=(i.y-i.my)*i.w,i},shapes:[{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,rad:.86644,r:.85,g2:0,border_a:0},init_eqs:function(i){return i},frame_eqs:function(i){return i}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
  vec2 uv_z_1;
  vec3 ret_2;
  vec2 tmpvar_3;
  tmpvar_3 = (1.0 - abs((
    (fract((uv * 0.5)) * 2.0)
   - 1.0)));
  ret_2.x = (texture (sampler_fc_main, tmpvar_3).y * 0.65);
  vec2 tmpvar_4;
  tmpvar_4 = (texsize.zw * 6.0);
  vec2 tmpvar_5;
  vec2 tmpvar_6;
  tmpvar_6 = (uv_orig - 0.5);
  tmpvar_5 = ((tmpvar_6 * 0.996) + 0.5);
  vec2 tmpvar_7;
  tmpvar_7.x = (((texture (sampler_blur1, 
    (tmpvar_5 + (vec2(1.0, 0.0) * tmpvar_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (tmpvar_5 - (vec2(1.0, 0.0) * tmpvar_4))
  ).xyz * scale1) + bias1)).z;
  tmpvar_7.y = (((texture (sampler_blur1, 
    (tmpvar_5 + (vec2(0.0, 1.0) * tmpvar_4))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (tmpvar_5 - (vec2(0.0, 1.0) * tmpvar_4))
  ).xyz * scale1) + bias1)).z;
  uv_z_1 = (tmpvar_5 - ((tmpvar_7 * texsize.zw) * 2.0));
  ret_2.z = max (((
    (texture (sampler_fc_main, tmpvar_3).x - 0.5)
   * 3.0) * clamp (
    (1.0 - (sqrt(dot (tmpvar_6, tmpvar_6)) * 3.2))
  , 0.0, 1.0)), texture (sampler_fc_main, uv_z_1).z);
  ret_2.z = (ret_2.z + ((texture (sampler_fc_main, uv_z_1).z - 
    ((texture (sampler_blur1, clamp (uv_z_1, 0.0, 1.0)).xyz * scale1) + bias1)
  .z) * 0.02));
  ret_2.y = (max (texture (sampler_fc_main, mix (uv, uv_orig, vec2(1.0001, 1.0001))).y, texture (sampler_fc_main, uv_orig).z) - 0.008);
  ret_2.z = (ret_2.z * (1.0 + (ret_2.y * 0.024)));
  vec4 tmpvar_8;
  tmpvar_8.w = 1.0;
  tmpvar_8.xyz = ret_2;
  ret = tmpvar_8.xyz;
 }`,comp:` shader_body { 
  vec2 uv_1;
  float ang2_2;
  ang2_2 = (fract((0.9549295 * ang)) / 6.0);
  ang2_2 = (abs((ang2_2 - 0.08333334)) * 6.283185);
  vec2 tmpvar_3;
  tmpvar_3.x = cos(ang2_2);
  tmpvar_3.y = sin(ang2_2);
  uv_1 = (0.5 + ((
    (0.4 * (rad * sqrt(dot (texsize.xy, texsize.xy))))
   * tmpvar_3) * texsize.zw));
  vec2 tmpvar_4;
  tmpvar_4.x = cos((uv_1.y * 100.0));
  tmpvar_4.y = sin((uv_1.x * 120.0));
  uv_1 = (uv_1 + (0.02 * tmpvar_4));
  vec4 tmpvar_5;
  tmpvar_5.w = 1.0;
  tmpvar_5.xyz = (1.4 * pow ((
    clamp (((texture (sampler_blur1, uv_1).xyz * scale1) + bias1), 0.0, 1.0)
   * 
    (texture (sampler_fc_main, uv_1).xyz - ((texture (sampler_blur3, uv_1).xyz * scale3) + bias3))
  ), vec3(0.5, 0.5, 0.5)));
  ret = tmpvar_5.xyz;
 }`},passage:{baseVals:{rating:0,gammaadj:1.49,decay:1,echo_zoom:1,echo_alpha:.5,echo_orient:3,wave_mode:1,wave_thick:1,modwavealphabyvolume:1,wave_brighten:0,darken_center:1,brighten:1,darken:1,wave_a:.001,wave_scale:.319,wave_smoothing:.9,wave_mystery:-.2,modwavealphastart:.71,modwavealphaend:1.3,warpscale:2.669,zoomexp:.9995,zoom:.9998,rot:-1e-4,warp:.01,sy:1.0002,wave_r:.65,wave_g:.65,wave_b:.65,ob_size:0,ob_a:1,ib_size:0,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:48,mv_l:.05,mv_r:0,mv_g:0,mv_b:0,mv_a:0},init_eqs:function(i){return i.q6=0,i.q1=0,i.q4=0,i.vol=0,i.q2=0,i.q3=0,i.q7=0,i.mtime=0,i.q8=0,i},frame_eqs:function(i){return i.wave_r+=.6*(.6*Math.sin(1.3*i.time)+.4*Math.sin(.98*i.time)),i.wave_b+=.6*(.6*Math.sin(1.1*i.time)+.4*Math.sin(.78*i.time)),i.wave_g+=.5*(.6*Math.sin(1.2*i.time)+.4*Math.sin(.6*i.time)),i.q8=i.wave_r,i.q7=i.wave_b,i.q6=i.wave_g,i.vol=.1*(9*i.vol+.333333*(i.bass_att+i.mid_att+i.treb_att)),i.q1=i.vol,i.mtime+=.01*i.vol,i.q2=.25*i.mtime,i.sy+=.02*i.vol,i.sx=i.sy,i.rot+=.01*Math.sin(.05*i.time),i.monitor=i.rot,i.q3=i.aspectx,i.q4=i.aspecty,i.warp=0,i},pixel_eqs:"",shapes:[{baseVals:{enabled:1,sides:54,num_inst:25,rad:.01,tex_zoom:7.0985,g:1,b:1,r2:1,b2:1,border_r:.1,border_g:.1,border_b:.1,border_a:0},init_eqs:function(i){return i.q1=0,i.q3=0,i.q4=0,i.q6=0,i.q7=0,i.q8=0,i},frame_eqs:function(i){return i.rad=.02*i.q1,i.x+=.13*i.q3*Math.sin(1.4*i.instance),i.y+=.13*i.q4*Math.cos(1.4*i.instance),i.r=1-i.q6,i.g=1-i.q7,i.b=1-i.q8,i.r2=i.r,i.g2=i.g,i.b2=i.b,i}},{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:54,textured:1,rad:.46287,tex_ang:1.88494,tex_zoom:1.28197,g:1,b:1,r2:1,b2:1,border_r:.1,border_g:.1,border_b:.1,border_a:0},init_eqs:function(i){return i},frame_eqs:function(i){return i}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
  vec3 ret_1;
  vec4 tmpvar_2;
  tmpvar_2 = texture (sampler_main, uv);
  ret_1 = (tmpvar_2.xyz + clamp ((
    (tmpvar_2.yzx - tmpvar_2.zxy)
   - 
    (((texture (sampler_blur1, uv).xyz * scale1) + bias1) * 0.1)
  ), 0.0, 1.0));
  ret_1 = (ret_1 * 0.99);
  vec4 tmpvar_3;
  tmpvar_3.w = 1.0;
  tmpvar_3.xyz = ret_1;
  ret = tmpvar_3.xyz;
 }`,comp:` shader_body { 
  vec3 ret_1;
  vec2 tmpvar_2;
  tmpvar_2.x = -(uv.x);
  tmpvar_2.y = uv.y;
  ret_1 = (texture (sampler_main, uv).xyz + texture (sampler_main, tmpvar_2).xyz);
  vec3 tmpvar_3;
  tmpvar_3.x = q8;
  tmpvar_3.y = q7;
  tmpvar_3.z = q6;
  ret_1 = (1.0 - mix (ret_1, (ret_1 * tmpvar_3), vec3(rad)));
  ret_1 = (ret_1 * 1.49);
  ret_1 = (ret_1 * ret_1);
  vec4 tmpvar_4;
  tmpvar_4.w = 1.0;
  tmpvar_4.xyz = ret_1;
  ret = tmpvar_4.xyz;
 }`},fractal:{baseVals:{rating:0,gammaadj:1,decay:1,echo_zoom:1.006752,echo_alpha:.5,echo_orient:1,wave_mode:7,additivewave:1,modwavealphabyvolume:1,wave_a:.1,wave_scale:3.815202,wave_smoothing:.9,modwavealphastart:0,modwavealphaend:1.1,zoom:1.029902,warp:.01,wave_r:.65,wave_g:.65,ob_size:.0065,ib_size:.26,mv_x:64,mv_y:48,mv_l:.85,mv_r:.4999,mv_g:.4999,mv_b:.4999,mv_a:0},init_eqs:function(i){return i.movement=0,i.q1=0,i},frame_eqs:function(i){return i.movement=i.movement+.1*Math.max(0,i.bass+i.bass_att-2)+.15*pow(i.bass,3)+.005,i.q1=i.movement,i.monitor=i.q1,i},pixel_eqs:"",shapes:[{baseVals:{enabled:1,sides:3,x:.37,rad:6.811289,ang:3.644249,r:0,a:.5,g2:0,a2:.5,border_a:1},init_eqs:function(i){return i.q1=0,i.t1=0,i.t1=.01*randint(100),i.t2=.01*randint(100),i},frame_eqs:function(i){return i.ang=i.q1*(.303+.01*i.t1),i.r=Math.min(1,Math.max(0,.1*Math.sin(.417*i.time+1))),i.g=Math.min(1,Math.max(0,.1*Math.sin(.391*i.time+2))),i.b=Math.min(1,Math.max(0,.1*Math.sin(.432*i.time+4))),i.r2=Math.min(1,Math.max(0,i.r2+.02*Math.sin(.657*i.time+3))),i.g2=Math.min(1,Math.max(0,i.g2+.02*Math.sin(.737*i.time+5))),i.b2=Math.min(1,Math.max(0,i.b2+.02*Math.sin(.884*i.time+6))),i.additive=.5+.15*(i.bass+i.bass_att),i}},{baseVals:{enabled:1,sides:100,additive:1,textured:1,x:.37,rad:.897961,ang:3.644249,g:1,b:1,a:.5,g2:0,a2:1,border_a:0},init_eqs:function(i){return i.q1=0,i.t1=0,i.t1=.01*randint(100),i.t2=.01*randint(100),i},frame_eqs:function(i){return i.x+=.07*Math.sin(.15*i.q1+3),i.y+=.03*Math.sin(.19*i.q1+1),i.tex_ang=i.q1*(.01+1e-4*i.t1),i.r=Math.min(1,Math.max(0,i.r+.01*Math.sin(.0417*i.time+1))),i.g=Math.min(1,Math.max(0,i.g+.01*Math.sin(.391*i.time+2))),i.b=Math.min(1,Math.max(0,i.b+.01*Math.sin(.432*i.time+4))),i.r2=Math.min(1,Math.max(0,i.r2+.01*Math.sin(.457*i.time+3))),i.g2=Math.min(1,Math.max(0,i.g2+.01*Math.sin(.0437*i.time+5))),i.b2=Math.min(1,Math.max(0,i.b2+.01*Math.sin(.484*i.time+6))),i}},{baseVals:{enabled:1,sides:100,additive:1,textured:1,x:.67,y:.43,rad:.513861,ang:4.209736,g:1,b:1,g2:0,a2:1,border_a:0},init_eqs:function(i){return i.q1=0,i.t1=0,i.t2=0,i.t1=.01*randint(100),i.t2=.01*randint(100),i},frame_eqs:function(i){return i.x+=.05*Math.sin(.017*i.q1),i.y+=.09*Math.sin(.013*i.q1),i.tex_ang=i.q1*(.02+1e-4*i.t1),i.rad*=.9+.2*i.t2,i.r=Math.min(1,Math.max(0,i.r+.01*Math.sin(.417*i.time+1))),i.g=Math.min(1,Math.max(0,i.g+.01*Math.sin(.391*i.time+2))),i.b=Math.min(1,Math.max(0,i.b+.01*Math.sin(.432*i.time+4))),i.r2=Math.min(1,Math.max(0,i.r2+.01*Math.sin(.457*i.time+3))),i.g2=Math.min(1,Math.max(0,i.g2+.01*Math.sin(.437*i.time+5))),i.b2=Math.min(1,Math.max(0,i.b2+.01*Math.sin(.484*i.time+6))),i}},{baseVals:{enabled:1,sides:100,additive:1,textured:1,rad:.222979,r:.6,g:.8,b:1,g2:0,a2:1,border_a:0},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.x+=.08*Math.sin(.25*i.q1),i.y+=.1*Math.sin(.5*i.q1+2),i.ang=i.time,i}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
  vec3 ret_1;
  vec4 tmpvar_2;
  tmpvar_2 = texture (sampler_main, uv);
  ret_1 = (tmpvar_2.xyz + ((tmpvar_2.xyz - 
    ((texture (sampler_blur1, uv).xyz * scale1) + bias1)
  ) * 0.5));
  ret_1 = (ret_1 * 0.9);
  ret_1 = (ret_1 + ((
    ((texture (sampler_noise_lq, ((
      (uv_orig * texsize.xy)
     * 
      (texsize_noise_lq.zw * 0.4)
    ) + rand_frame.xy)).xyz - 0.5) / 256.0)
   * 12.0) * clamp (
    (treb_att - 1.0)
  , 0.0, 1.0)));
  vec3 tmpvar_3;
  tmpvar_3 = mix (ret_1, vec3(dot (ret_1, vec3(0.32, 0.49, 0.29))), vec3(0.08, 0.08, 0.08));
  ret_1 = tmpvar_3;
  vec4 tmpvar_4;
  tmpvar_4.w = 1.0;
  tmpvar_4.xyz = tmpvar_3;
  ret = tmpvar_4.xyz;
 }`,comp:` shader_body { 
  vec2 uv_1;
  vec2 uv3_2;
  vec2 uv2_3;
  uv_1 = (uv - 0.5);
  uv_1 = (uv_1 * aspect.xy);
  uv2_3.x = ((uv_1.x * -0.497265) - (uv_1.y * 0.8675987));
  uv2_3.y = ((uv_1.x * 0.8675987) + (uv_1.y * -0.497265));
  uv3_2.x = ((uv_1.x * -0.5000263) - (uv_1.y * -0.8660102));
  uv3_2.y = ((uv_1.x * -0.8660102) + (uv_1.y * -0.5000263));
  vec4 tmpvar_4;
  tmpvar_4.w = 1.0;
  tmpvar_4.xyz = max (max (texture (sampler_main, (uv_1 + 0.5)).xyz, texture (sampler_main, (uv2_3 + 0.5)).xyz), texture (sampler_main, (uv3_2 + 0.5)).xyz);
  ret = tmpvar_4.xyz;
 }`},acid:{baseVals:{rating:0,gammaadj:1,decay:1,echo_zoom:1,echo_orient:2,wave_mode:1,wave_thick:1,wave_brighten:0,wrap:0,wave_a:.004,wave_scale:.01,wave_smoothing:0,wave_mystery:-.44,modwavealphastart:1,modwavealphaend:1,warpanimspeed:1.311,warpscale:8.311,zoomexp:5.20652,warp:.13291,wave_y:.04,ob_size:.005,ob_a:1,ib_size:0,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:0,mv_y:0,mv_l:1,mv_g:.91,mv_b:.71,mv_a:0,b1ed:0},init_eqs:function(i){return i.y3=0,i.y1=0,i.spx3=0,i.x1=0,i.vx3=0,i.q6=0,i.spy2=0,i.dt=0,i.spy3=0,i.q1=0,i.q5=0,i.spx2=0,i.vx4=0,i.spx4=0,i.grav=0,i.x3=0,i.ry4=0,i.xx2=0,i.q4=0,i.spy4=0,i.yy1=0,i.vy4=0,i.bounce=0,i.x4=0,i.x2=0,i.vy2=0,i.y2=0,i.q2=0,i.spring=0,i.vx2=0,i.q3=0,i.resist=0,i.y4=0,i.q7=0,i.vy3=0,i.xx1=0,i.q8=0,i.x1=0,i.y1=0,i},frame_eqs:function(i){return i.decay=.25,i.xx1=.9*i.xx1+.01*i.bass,i.xx2=.9*i.xx2+.01*i.treb,i.yy1=.94*i.yy1+.0075*(i.treb+i.bass),i.x1=.5+2*(i.xx1-i.xx2),i.y1=.4+i.yy1,i.x1=Math.max(0,Math.min(1,i.x1)),i.y1=Math.max(0,Math.min(1,i.y1)),i.spring=50,i.grav=2,i.resist=5,i.bounce=.75,i.dt=div(.009,i.fps),i.spx2=(i.x1+i.x3-2*i.x2)*i.spring,i.spy2=(i.y1+i.y3-2*i.y2)*i.spring,i.spx3=(i.x2+i.x4-2*i.x3)*i.spring,i.spy3=(i.y2+i.y4-2*i.y3)*i.spring,i.spx4=(i.x3-i.x4)*i.spring,i.spy4=(i.y3-i.y4)*i.spring,i.vx2=i.vx2*(1-i.resist*i.dt)+i.dt*i.spx2,i.vy2=i.vy2*(1-i.resist*i.dt)+i.dt*(i.spy2-i.grav),i.vx3=i.vx3*(1-i.resist*i.dt)+i.dt*i.spx3,i.vy3=i.vy3*(1-i.resist*i.dt)+i.dt*(i.spy3-i.grav),i.vx4=i.vx4*(1-i.resist*i.dt)+i.dt*i.spx4,i.vy4=i.vy4*(1-i.resist*i.dt)+i.dt*(i.spy4-i.grav),i.x2+=i.vx2,i.y2+=i.vy2,i.x3+=i.vx3,i.y3+=i.vy3,i.x4+=i.vx4,i.y4+=i.vy4,i.vx2=1e-5<Math.abs(above(i.x2,.1))?i.vx2:Math.abs(i.vx2)*i.bounce,i.vx2=1e-5<Math.abs(below(i.x2,.9))?i.vx2:-Math.abs(i.vx2)*i.bounce,i.vx3=1e-5<Math.abs(above(i.x3,.1))?i.vx3:Math.abs(i.vx3)*i.bounce,i.vx3=1e-5<Math.abs(below(i.x3,.9))?i.vx3:-Math.abs(i.vx3)*i.bounce,i.vx4=1e-5<Math.abs(above(i.x4,.1))?i.vx4:Math.abs(i.vx4)*i.bounce,i.vx4=1e-5<Math.abs(below(i.x4,.9))?i.vx4:-Math.abs(i.vx4)*i.bounce,i.vy2=1e-5<Math.abs(above(i.y2,0))?i.vy2:Math.abs(i.vy2)*i.bounce,i.vy2=1e-5<Math.abs(below(i.y2,1))?i.vy2:-Math.abs(i.vy2)*i.bounce,i.vy3=1e-5<Math.abs(above(i.y3,0))?i.vy3:Math.abs(i.vy3)*i.bounce,i.vy3=1e-5<Math.abs(below(i.y3,1))?i.vy3:-Math.abs(i.vy3)*i.bounce,i.vy4=1e-5<Math.abs(above(i.y4,0))?i.vy4:Math.abs(i.vy4)*i.bounce,i.vy4=1e-5<Math.abs(below(i.y4,1))?i.vy4:-Math.abs(i.vy4)*i.bounce,i.q1=i.x1,i.q2=i.x2,i.q3=i.x3,i.q4=i.x4,i.q5=i.y1,i.q6=i.y2,i.q7=i.y3,i.q8=i.y4,i.monitor=i.ry4,i.zoom=1.0004,i},pixel_eqs:"",shapes:[{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,y:.75,rad:.07493,tex_zoom:.73458,g:1,g2:0,border_a:0},init_eqs:function(i){return i.q4=0,i.q8=0,i.vx=0,i},frame_eqs:function(i){return i.x=i.q4,i.y=i.q8,i}},{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,textured:1,x:.7,y:.3,rad:.6623,ang:2.45044,tex_zoom:.74934,g:.1,b:.1,r2:1,g2:.1,b2:.1,a2:1,border_a:0},init_eqs:function(i){return i.d=0,i.xx=0,i.q4=0,i.yy=0,i.q8=0,i.aang=0,i.xx=.5,i.yy=.4,i},frame_eqs:function(i){return i.d=sqrt(sqr(i.xx-i.q4)+sqr(i.yy-i.q8)),i.xx=1e-5<Math.abs(below(i.d,.15))?.4+div(randint(200),1e3):i.xx,i.yy=1e-5<Math.abs(below(i.d,.15))?.3+div(randint(400),1e3):i.yy,i.aang=1e-5<Math.abs(below(i.d,.12))?div(randint(1e3),1e3):i.aang,i.ang=4*i.aang*Math.asin(1),i.x=i.xx,i.y=i.yy,i}},{baseVals:{enabled:1,sides:100,additive:1,thickoutline:1,textured:1,x:.43,y:.6,rad:1.16781,ang:5.96903,tex_zoom:.67165,r2:1,g2:0,a2:1,border_a:0},init_eqs:function(i){return i.d=0,i.xx=0,i.q4=0,i.yy=0,i.q8=0,i.aang=0,i.xx=.5,i.yy=.4,i},frame_eqs:function(i){return i.d=sqrt(sqr(i.xx-i.q4)+sqr(i.yy-i.q8)),i.xx=1e-5<Math.abs(below(i.d,.15))?.4+div(randint(200),1e3):i.xx,i.yy=1e-5<Math.abs(below(i.d,.15))?.3+div(randint(400),1e3):i.yy,i.aang=1e-5<Math.abs(below(i.d,.12))?div(randint(1e3),1e3):i.aang,i.ang=4*i.aang*Math.asin(1),i.x=i.xx,i.y=i.yy,i}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
  vec2 my_uv_1;
  vec3 ret_2;
  float tmpvar_3;
  tmpvar_3 = (((texture (sampler_blur2, 
    (uv + vec2(0.005, 0.0))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.005, 0.0))
  ).xyz * scale2) + bias2)).y;
  float tmpvar_4;
  tmpvar_4 = (((texture (sampler_blur2, 
    (uv + vec2(0.0, 0.005))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.0, 0.005))
  ).xyz * scale2) + bias2)).y;
  vec2 tmpvar_5;
  tmpvar_5.x = tmpvar_3;
  tmpvar_5.y = tmpvar_4;
  vec2 tmpvar_6;
  tmpvar_6 = (uv - (tmpvar_5 * 0.01));
  ret_2.y = texture (sampler_fc_main, (tmpvar_6 - floor(tmpvar_6))).y;
  ret_2.y = (ret_2.y + ((ret_2.y - 
    ((texture (sampler_blur3, (tmpvar_6 - floor(tmpvar_6))).xyz * scale3) + bias3)
  .y) * 0.1));
  vec2 tmpvar_7;
  tmpvar_7 = floor(uv);
  ret_2.y = (ret_2.y + (0.006 - (
    ((texture (sampler_blur3, (uv - tmpvar_7)).xyz * scale3) + bias3)
  .x * 5.0)));
  ret_2.y = ret_2.y;
  vec2 tmpvar_8;
  tmpvar_8.x = -(tmpvar_4);
  tmpvar_8.y = tmpvar_3;
  my_uv_1 = (tmpvar_8 * 0.05);
  vec2 tmpvar_9;
  tmpvar_9.x = (((texture (sampler_blur2, 
    (uv + vec2(0.01, 0.0))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.01, 0.0))
  ).xyz * scale2) + bias2)).z;
  tmpvar_9.y = (((texture (sampler_blur2, 
    (uv + vec2(0.0, 0.01))
  ).xyz * scale2) + bias2) - ((texture (sampler_blur2, 
    (uv - vec2(0.0, 0.01))
  ).xyz * scale2) + bias2)).z;
  my_uv_1 = (my_uv_1 + (uv - (tmpvar_9 * 0.005)));
  ret_2.z = texture (sampler_fw_main, (my_uv_1 - floor(my_uv_1))).z;
  ret_2.z = (ret_2.z + ((ret_2.z - 
    ((texture (sampler_blur3, (my_uv_1 - floor(my_uv_1))).xyz * scale3) + bias3)
  .z) * 0.13));
  ret_2.z = (ret_2.z * 0.95);
  ret_2.z = (ret_2.z + ((0.03 - 
    ((texture (sampler_blur3, (uv - tmpvar_7)).xyz * scale3) + bias3)
  .x) - (texture (sampler_main, 
    (my_uv_1 - floor(my_uv_1))
  ).y * 0.05)));
  ret_2.x = (texture (sampler_main, uv_orig).x - 0.3);
  vec4 tmpvar_10;
  tmpvar_10.w = 1.0;
  tmpvar_10.xyz = ret_2;
  ret = tmpvar_10.xyz;
 }`,comp:` shader_body { 
  vec3 ret_1;
  vec2 tmpvar_2;
  tmpvar_2 = (texsize.zw * 8.0);
  vec3 tmpvar_3;
  tmpvar_3 = (((texture (sampler_blur1, 
    (uv + (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(1.0, 0.0) * tmpvar_2))
  ).xyz * scale1) + bias1));
  vec3 tmpvar_4;
  tmpvar_4 = (((texture (sampler_blur1, 
    (uv + (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1) - ((texture (sampler_blur1, 
    (uv - (vec2(0.0, 1.0) * tmpvar_2))
  ).xyz * scale1) + bias1));
  vec2 tmpvar_5;
  tmpvar_5.x = tmpvar_3.y;
  tmpvar_5.y = tmpvar_4.y;
  vec2 tmpvar_6;
  tmpvar_6 = (uv + (tmpvar_5 * 0.1));
  vec4 tmpvar_7;
  tmpvar_7 = texture (sampler_main, uv);
  ret_1 = (((
    ((texture (sampler_blur2, tmpvar_6).xyz * scale2) + bias2)
  .x * 
    clamp ((1.0 - tmpvar_7.z), 0.0, 1.0)
  ) * pow (hue_shader.yxz, vec3(8.0, 8.0, 8.0))) * 3.0);
  ret_1 = (mix (ret_1, (
    pow (hue_shader.yzx, vec3(8.0, 8.0, 8.0))
   * 1.4), vec3((
    (texture (sampler_main, tmpvar_6).x * 0.8)
   + 
    ((texture (sampler_blur1, tmpvar_6).xyz * scale1) + bias1)
  .x))) * clamp ((1.0 - 
    (((texture (sampler_blur1, uv).xyz * scale1) + bias1).y * 4.0)
  ), 0.0, 1.0));
  vec2 tmpvar_8;
  tmpvar_8.x = tmpvar_3.y;
  tmpvar_8.y = tmpvar_4.y;
  vec3 tmpvar_9;
  vec3 tmpvar_10;
  tmpvar_10 = pow (hue_shader, vec3(8.0, 8.0, 8.0));
  tmpvar_9 = mix (mix (ret_1, vec3(1.0, 1.0, 1.0), (
    (tmpvar_10 * texture (sampler_main, clamp ((uv - (tmpvar_8 * 0.04)), 0.0, 1.0)).z)
   * 1.2)), (tmpvar_10.zxy * 1.8), tmpvar_7.yyy);
  ret_1 = tmpvar_9;
  vec4 tmpvar_11;
  tmpvar_11.w = 1.0;
  tmpvar_11.xyz = tmpvar_9;
  ret = tmpvar_11.xyz;
 }`}};var Er="Neon Desktop",bs=[{id:"cover",name:"Cover Pulse",dim:2,by:Er,art:!0},{id:"hud",name:"Target HUD",dim:2,by:Er},{id:"ribbons",name:"Light Threads",dim:2,by:Er},{id:"kaleido",name:"Kaleidoscope",dim:2,by:Er},{id:"mandala",name:"Mandala Chasers",dim:2,by:"Phat + Fishbrain + Eo.S."},{id:"magma",name:"Magellan's Nebula",dim:2,by:"TonyMilkdrop + Flexi"},{id:"magmab",name:"Magellan's Nebula II",dim:2,by:"TonyMilkdrop + Flexi"},{id:"jelly",name:"Jellyfish Mandala",dim:2,by:"Flexi"},{id:"passage",name:"Mandala Passage",dim:2,by:"Cope"},{id:"fractal",name:"Fractal Drop",dim:2,by:"Rovastar + Loadus + Geiss"},{id:"acid",name:"Smashing Fractals",dim:2,by:"Flexi"},{id:"relief",name:"Cover Sculpture",dim:3,by:Er,spin:!0,art:!0},{id:"blackhole",name:"Black Hole",dim:3,by:"xDi8blox, reworked",spin:!0},{id:"nebula",name:"Nebula",dim:3,by:"xDi8blox, reworked",spin:!0},{id:"sphere",name:"Pulse Sphere",dim:3,by:"after S. Sutar",spin:!0},{id:"warp",name:"Hyperspace",dim:3,by:"xDi8blox"}],wr=[{id:"cover",name:"Cover Pulse",art:!0},{id:"vinyl",name:"Vinyl",art:!0},{id:"globe",name:"Globe"},{id:"helix",name:"Helix"},{id:"bars",name:"Equaliser"},{id:"tesseract",name:"Tesseract"},{id:"heart",name:"Heart"}];var ph={magma:[.68,.8,.6],magmab:[.7,.9,.55],passage:[.7,.95,.8]};var Xo=(i=2,t=2)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),mh=(i,t,e=1)=>{let n=new wn(i,t,e,ds);return n.minFilter=n.magFilter=Ie,n.wrapT=ts,n.needsUpdate=!0,n};function O0(){let i=Xo(512,512),t=i.getContext("2d"),e=(n,s,r=1)=>{t.beginPath(),t.arc(256,256,n,0,7),t.strokeStyle=s,t.lineWidth=r,t.stroke()};t.fillStyle="#071838",t.fillRect(0,0,512,512),t.beginPath(),t.arc(256,256,226,0,7),t.fillStyle="#020713",t.fill();for(let n=96;n<222;n+=6)e(n,"rgba(0,240,255,"+(.12+.1*Math.sin(n))+")");return e(226,"#00f0ff",4),t.beginPath(),t.arc(256,256,78,0,7),t.fillStyle="#ff2e6a",t.fill(),t.beginPath(),t.arc(256,256,11,0,7),t.fillStyle="#020713",t.fill(),i}function Lu(i){let t=[[.8,.87,1],[1,.93,.84]],e=32,n=24,s=Array.from({length:n},()=>[0,0,0,0]),r;try{let p=Xo(e,e).getContext("2d",{willReadFrequently:!0});p.drawImage(i,0,0,e,e),r=p.getImageData(0,0,e,e).data}catch{return t}for(let p=0;p<r.length;p+=4){let m=[r[p]/255,r[p+1]/255,r[p+2]/255],v=Math.max(...m),g=Math.min(...m),d=Math.max(0,(v-g)/(v||1)-.18)*Math.max(0,v-.06);if(!d)continue;let[x,M,A]=m,S=v-g,y=((v===x?(M-A)/S:v===M?2+(A-x)/S:4+(x-M)/S)+6)%6,_=s[Math.floor(y/6*n)%n];_[3]+=d;for(let T=0;T<3;T++)_[T]+=m[T]*d}let l=p=>[-1,0,1].map(m=>s[(p+m+n)%n]),u=s.map((p,m)=>l(m).reduce((v,g)=>v+g[3],0)),c=p=>u.reduce((m,v,g)=>p(g)&&(m<0||v>u[m])?g:m,-1),a=p=>{let m=[0,1,2].map(g=>(l(p).reduce((d,x)=>d+x[g],0)/u[p])**2.2),v=Math.max(...m);return m.map(g=>g/v)},o=c(()=>!0);if(u[o]<e*e*.004)return t;let h=a(o),f=c(p=>Math.min((p-o+n)%n,(o-p+n)%n)>=3);return[h,u[f]>u[o]*.15?a(f):h.map(p=>p*.65+.35)]}function z0(){let i=Xo(1280,720),t=(gh.default.default||gh.default).createVisualizer(null,i,{width:1280,height:720,pixelRatio:1,textureRatio:1}),e=null;return{c:i,size(n,s){i.width=n,i.height=s,t.setRendererSize(n,s)},show(n){e!==n&&t.loadPreset(k0(Wo[n]),e?1.2:0),e=n},step(n,s){t.render({elapsedTime:n*(ph[e]?.[2]??1),audioLevels:{timeByteArray:s.wave,timeByteArrayL:s.wave,timeByteArrayR:s.wave}})},end(){i.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}}}var k0=i=>({...i,baseVals:{...i.baseVals},shapes:i.shapes.map(t=>({...t})),waves:i.waves.map(t=>({...t}))});function Iu({clear:i=!1}={}){let t=new Uo({antialias:!!i,alpha:i,powerPreference:"high-performance"}),e=Au(),n=new We(52,16/9,.1,400),s=new Hs,r=new Uint8Array(256),l=mh(r,256),u=new Uint8Array(8192),c=mh(u,64,128),a=new Uint8Array(1024),o=mh(a,1024);e.uSpec.value=l,e.uHist.value=c,e.uWave.value=o,e.uLin={value:i?0:1},t.setPixelRatio(1);let h=new Oo(t),f=new xs(new Nt(256,256),.75,.55,.22);h.addPass(new zo(s,n)),h.addPass(f),h.addPass(new ko);let p=null,m=null,v=2,g=2,d=0,x=0,M={yaw:0,pitch:0,vy:0,vp:0,far:1,z:1},A=()=>{m&&(s.remove(m.group),m.group.traverse(I=>{I.geometry?.dispose(),I.material?.dispose?.()}),m=null)},S=1.25,y=new V,_=null,T=0,N=0,R=(I,O)=>{y.set(I*2-1,1-O*2,.5).unproject(n).sub(n.position);let[F,H]=m.disc,$=(F-n.position.y)/y.y;if(!($>0))return null;let st=n.position.x+y.x*$,yt=n.position.z+y.z*$,q=Math.sin(e.uTime.value*.23)*.42,tt=Math.cos(q),at=Math.sin(q),bt=-(n.position.x*at+n.position.z*tt)/(y.x*at+y.z*tt),ot=n.position.x+y.x*bt,xt=n.position.z+y.z*bt;return{r:Math.hypot(st,yt)/H,a:Math.atan2(yt,st),hid:bt>0&&bt<$&&Math.abs(ot*tt-xt*at)<2.7&&Math.abs(n.position.y+y.y*bt-.35)<2.7}},U=null,L=0,E=null,C=null,D=(I,O)=>{e.uWas.value?.dispose(),e.uWas.value=null,O?e.uWas.value=e.uArt.value:e.uArt.value?.dispose(),e.uTurn.value=O?0:1,I||=O0(),C=O?[e.uK1.value.toArray(),e.uK2.value.toArray()]:null,E=Lu(I);let F=e.uArt.value=new ke(I);F.minFilter=Yi,F.anisotropy=4,F.needsUpdate=!0},z={c:t.domElement,U:e,cam:n,r:t,size(I,O){v=I,g=O;let F=m?.scale||1;I=Math.round(I*F),O=Math.round(O*F),t.setSize(I,O,!1),h.setSize(I,O),n.aspect=I/O,n.updateProjectionMatrix(),e.uPR.value=O/720,e.uAspect.value=I/O},show(I){if(p===I)return;p=I,_=null,N=0,A(),z.size(v,g);let O=/^holo-(.+)/.exec(I)?.[1];m=O?Cu(e,O):(Su[I]||Tu[I])(e),O&&(e.uOpen.value=0),M.yaw=M.pitch=M.vy=M.vp=0,n.fov=52,s.background=m.bg?new Bt(m.bg):i?null:new Bt(0),s.add(m.group),n.updateProjectionMatrix(),n.position.set(0,2,14),n.rotation.set(0,0,0),f.strength=m.bloom??.75;for(let F of[h.renderTarget1,h.renderTarget2])F.samples!==(m.edges||0)&&(F.samples=m.edges||0,F.dispose());z.size(v,g)},art(I){m?.swap&&e.uArt.value?U={im:I,wait:I?0:1.5}:(U=null,D(I))},grab(I,O){let F=m?.disc&&R(I,O);return!F||F.r>1||F.hid?!1:(_=F,T=0,!0)},drag(I,O){let F=_&&m?.disc&&R(I,O);F&&(F.r>.06&&F.r<4&&(T+=Math.atan2(Math.sin(F.a-_.a),Math.cos(F.a-_.a))),_=F)},drop(){_&&(_=null,N=.001)},get hand(){return _?L/S/qo:null},turn(I,O){M.vy=-I*.3,M.vp=O*.3,M.yaw-=I*.006,M.pitch+=O*.006},zoom(I){M.far=Math.max(1,Math.min(m?.most??2.2,M.far*Math.exp(I/1200)))},step(I,O){M.z+=(Math.min(M.far,m?.most??2.2)-M.z)*(1-Math.exp(-I*7));for(let H=0;H<256;H++){let $=H/4,st=$|0,yt=$-st;r[H]=255*(O.spec[st]*(1-yt)+(O.spec[st+1]??O.spec[st])*yt)}l.needsUpdate=!0,e.uTime.value+=I,e.uBass.value=O.bass,e.uMid.value=O.mid,e.uTreble.value=O.treble,e.uBeat.value=O.pulse,e.uDrop.value=O.drop,e.uFlow.value=O.flow,e.uSwell.value=O.swell,a.set(O.wave),o.needsUpdate=!0,e.uOpen&&!i&&(e.uOpen.value=Math.min(1,e.uOpen.value+I/1.1)),x+=I;let F=Math.min(8,Math.floor(x/.024));for(x-=F*.024;F>0;F--){d=(d+1)%128;for(let H=0;H<64;H++)u[d*64+H]=255*O.spec[H];c.needsUpdate=!0}if(e.uRow.value=(d+.5)/128,_?(L+=(Math.max(-9*S,Math.min(9*S,T/I))-L)*(1-Math.exp(-I*16)),e.uSpin.value+=T,T=0):(N&&(N+=I,(N>.5&&Math.abs(L/S/qo-1)<.02||N>8)&&(N=0)),L+=((N||O.level>.03?S*qo:0)-L)*(1-Math.exp(-I*(N?3.1:1.2))),e.uSpin.value+=I*L),e.uSpin.value%=2*Math.PI,e.uTurn.value<1)e.uTurn.value=m?.swap?Math.min(1,e.uTurn.value+I/m.swap):1,e.uTurn.value===1&&(e.uWas.value?.dispose(),e.uWas.value=null);else if(U&&(U.wait-=I)<=0){let{im:H}=U;U=null,D(H,!!m?.swap)}if(E){let H=e.uTurn.value,$=H*H*(3-2*H);[e.uK1,e.uK2].forEach((st,yt)=>st.value.setRGB(...E[yt].map((q,tt)=>C?C[yt][tt]*(1-$)+q*$:q)))}if(m){if(m.cam)m.cam(n,e.uTime.value,O);else if(m.orbit){let[H,$,st]=m.orbit,yt=Math.exp(-I*2.2);M.yaw+=I*(st*(1+O.level)+M.vy),M.pitch+=I*M.vp,M.vy*=yt,M.vp*=yt;let q=Math.asin($/Math.hypot(H,$))+Math.sin(e.uTime.value*.13)*.04,tt=Math.max(-1.45,Math.min(1.45,q+M.pitch)),at=Math.hypot(H,$)*M.z;M.pitch=tt-q,n.position.set(Math.sin(M.yaw)*Math.cos(tt)*at,Math.sin(tt)*at,Math.cos(M.yaw)*Math.cos(tt)*at),n.lookAt(0,0,0)}if(m.rides){let H=52+(M.z-1)*34;Math.abs(n.fov-H)>.01&&(n.fov=H,n.updateProjectionMatrix())}n.updateMatrixWorld(),e.uInvProj.value.copy(n.projectionMatrixInverse),e.uCamWorld.value.copy(n.matrixWorld),m.update?.(I,O,e,n),i?t.render(s,n):h.render(I)}},end(){A(),e.uArt.value?.dispose(),e.uWas.value?.dispose(),h.dispose(),t.dispose(),t.forceContextLoss()}};return z}var G0=new Set([...bs.map(i=>i.id),...wr.map(i=>"holo-"+i.id)]);function H0({w:i=1280,h:t=720}={}){let e=ch(),n={},s=null,r=i,l=t,u=null,c=1,a=null,o=null,h=m=>Wo[m]?"milk":"three",f=m=>(n[m]||(n[m]=(m==="milk"?z0:Iu)(),n[m].size(r,l),n[m].art?.(o),n[m].c.addEventListener("webglcontextlost",()=>{delete n[m]},{once:!0})),n[m]),p={A:e,get id(){return s},get error(){return a},get fading(){return c<1},size(m,v){if(m=Math.max(2,Math.round(m)),v=Math.max(2,Math.round(v)),!(m===r&&v===l)){r=m,l=v;for(let g in n)n[g].size(r,l)}},set(m){if(m??=null,m===s||m&&!G0.has(m))return;if(s&&n[h(s)]?.c&&!a&&c>.5){u=Xo(r,l);try{p.draw(u.getContext("2d"),0,0,r,l)}catch{u=null}}s=m,a=null,c=u?0:1},art(m){m||=null,m!==o&&(o=m,n.three?.art(o))},turn(m,v){bs.find(g=>g.id===s)?.spin&&n.three?.turn(m,v)},zoom(m){bs.find(v=>v.id===s)?.dim===3&&n.three?.zoom(m)},grab:(m,v)=>s&&!Wo[s]&&n.three?.grab(m,v)||!1,drag(m,v){n.three?.drag(m,v)},drop(){n.three?.drop()},get hand(){return n.three?.hand??null},step(m,v,g){if(e.hear(v,g,m),c=Math.min(1,c+m/.8),c===1&&(u=null),!s||a)return;let d=h(s);try{let x=f(d);x.show(s),x.step(m,e)}catch(x){a=String(x?.message||x),console.log("[vis]",s,a)}},draw(m,v,g,d,x){let M=s&&n[h(s)]?.c;if(M&&!a){let A=ph[s];A&&(m.filter=`brightness(${A[0]}) saturate(${A[1]})`),m.drawImage(M,v,g,d,x),A&&(m.filter="none")}if(u){let A=m.globalAlpha;m.globalAlpha=A*(1-c*c*(3-2*c)),m.drawImage(u,v,g,d,x),m.globalAlpha=A}},end(){for(let m in n)n[m].end(),delete n[m];u=null,s=null}};return p}var qo=1,V0=i=>{qo=i>0?i:1},ee=null,De=null,Pu=i=>{let t=Math.floor(i/1e3);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};function W0(i){if(!i||!(i.dur>0)||De&&i.idle)return;if(!ee){let s=document.createElement("div"),r=(h,f)=>{let p=document.createElement("div");return p.style.cssText=f,h.append(p),p};s.style.cssText="position:fixed;left:50%;bottom:7vh;transform:translateX(-50%);width:min(300px,70vw);display:grid;grid-template-columns:38px 1fr 38px;align-items:center;gap:10px;font:12px 'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 0 4px #000,0 1px 2px #000;opacity:0;transition:opacity .25s;pointer-events:none;user-select:none;z-index:5";let l=r(s,"text-align:right"),u=r(s,"position:relative;height:3px;border-radius:2px;background:rgba(255,255,255,.3);box-shadow:0 0 4px rgba(0,0,0,.6)"),c=r(u,"position:absolute;inset:0;border-radius:2px;transform-origin:0 0;background:#fff"),a=r(u,"position:absolute;top:-3px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#fff;transition:transform .15s"),o=r(s,"opacity:.75");document.body.append(s),ee={el:s,t:l,bar:u,fill:c,dot:a,all:o,gone:0,on:!1}}let t=performance.now(),e=(s,r)=>{s.textContent!==r&&(s.textContent=r)};if(De&&(i={...i,at:De.k*i.dur,rate:0}),ee.o=i,ee.at=t,ee.gone=Math.max(ee.gone,t+(i.idle?1500:2500)),e(ee.all,Pu(i.dur)),ee.on)return;ee.on=!0,ee.el.style.opacity=1;let n=()=>{let s=performance.now(),r=Math.max(0,Math.min(ee.o.dur,ee.o.at+(s-ee.at)*ee.o.rate)),l=r/ee.o.dur;if(e(ee.t,Pu(r)),ee.fill.style.transform=`scaleX(${l})`,ee.dot.style.left=l*100+"%",De||s<ee.gone)return requestAnimationFrame(n);ee.on=!1,ee.el.style.opacity=0};n()}var Ms={get held(){return!!De},over:(i,t)=>Math.abs(i-innerWidth/2)<Math.min(170,innerWidth*.37)&&Math.abs(t-innerHeight*.93+8)<22,hover(i,t,e){let n=Ms.over(i,t),s=performance.now();ee&&(ee.dot.style.transform=n?"scale(1.35)":""),n&&(ee?.on&&(ee.gone=Math.max(ee.gone,s+1500)),s-(Ms.t||0)>900&&(Ms.t=s,e("show")))},down(i,t,e){return!ee?.on||!Ms.over(i,t)?!1:(De={post:e,k:0,T:setInterval(()=>e(De.k),150)},Ms.drag(i),!0)},drag(i){if(!De)return;let t=ee.bar.getBoundingClientRect(),e=performance.now();De.k=Math.max(0,Math.min(1,(i-t.left)/t.width)),ee.o={...ee.o,at:De.k*ee.o.dur,rate:0},ee.at=e,e-(De.at||0)>40&&(De.at=e,De.post(De.k))},up(){if(!De)return;let{post:i,k:t,T:e}=De;clearInterval(e),De=null,ee.gone=performance.now()+2500,i(t),i(null)}};function q0(i,t){let e=!1,n=null,s=0;return()=>{let r=i.hand,l=performance.now();e||r===null&&n===null||l-s<24||(e=!0,n=r,s=l,Promise.resolve(t(r===null?null:+r.toFixed(3))).catch(()=>{}).then(()=>{e=!1}))}}var X0=new Set([...bs.filter(i=>i.art).map(i=>i.id),...wr.filter(i=>i.art).map(i=>"holo-"+i.id)]);function Y0(i,t){let e,n=null,s=0,r=setInterval(async()=>{if(!X0.has(i.id)){n=i.id;return}if(i.id===n&&Date.now()-s<1e3)return;n=i.id,s=Date.now();let l=await Promise.resolve(t()).catch(()=>e)||null;if(l===e)return;if(e=l,!l)return i.art(null);let u=new Image;u.crossOrigin="anonymous",u.onload=()=>l===e&&i.art(u),u.onerror=()=>{l===e&&(e=void 0)},u.src=l},300);return()=>clearInterval(r)}function K0(i,t,e){let n=ch(),s=Iu({clear:!0}),r=null;return s.size(t,e),s.art(null),{A:n,get id(){return r},art:s.art,show:l=>s.show(r="holo-"+(wr.some(u=>u.id===l)?l:"globe")),U:s.U,step(l,u,c){n.hear(u,c,l),s.step(l,n)},draw(l,u,c,a,o){l.drawImage(s.c,u,c,a,o)},end:()=>s.end()}}async function Q0(){let i=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});i.getVideoTracks().forEach(o=>o.stop());let t=()=>i.getTracks().forEach(o=>o.stop());if(!i.getAudioTracks().length)throw t(),Error("no sound track");let e=new AudioContext,n=e.createAnalyser();n.fftSize=4096,n.smoothingTimeConstant=.5,e.createMediaStreamSource(new MediaStream(i.getAudioTracks())).connect(n);let s=new Uint8Array(n.frequencyBinCount),r=new Uint8Array(1024),l=new Uint8Array(n.fftSize),u=new Float32Array(64),c=e.sampleRate/n.fftSize,a=o=>32*2**(o*9/64)/c;return{spec:u,wave:r,read(){n.getByteFrequencyData(s),n.getByteTimeDomainData(l),r.set(l.subarray(0,1024));let o=0;for(let h=0;h<64;h++){let f=Math.floor(a(h)),p=Math.max(f+1,Math.floor(a(h+1))),m=0;for(let v=f;v<p&&v<s.length;v++)m=Math.max(m,s[v]);u[h]=(m/255)**1.8,o=Math.max(o,u[h])}return o},stop(){t(),e.close()}}}return Gu(J0);})();
