// Built by wallpaper/vis-src (npm run build): edit there, not here. three.js, Butterchurn + presets, Sidereal: MIT, see wallpaper/vis-src/CREDITS.md
var NeonVis=(()=>{var Du=Object.create;var Ur=Object.defineProperty;var Nu=Object.getOwnPropertyDescriptor;var Fu=Object.getOwnPropertyNames;var Bu=Object.getPrototypeOf,Ou=Object.prototype.hasOwnProperty;var zu=(i,t)=>()=>(t||i((t={exports:{}}).exports,t),t.exports),ku=(i,t)=>{for(var e in t)Ur(i,e,{get:t[e],enumerable:!0})},xh=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fu(t))!Ou.call(i,s)&&s!==e&&Ur(i,s,{get:()=>t[s],enumerable:!(n=Nu(t,s))||n.enumerable});return i};var Gu=(i,t,e)=>(e=i!=null?Du(Bu(i)):{},xh(t||!i||!i.__esModule?Ur(e,"default",{value:i,enumerable:!0}):e,i)),Hu=i=>xh(Ur({},"__esModule",{value:!0}),i);var xu=zu((Ho,hh)=>{(function(t,e){typeof Ho=="object"&&typeof hh=="object"?hh.exports=e():typeof define=="function"&&define.amd?define("butterchurn",[],e):typeof Ho=="object"?Ho.butterchurn=e():t.butterchurn=e()})(window,function(){return(function(i){var t={};function e(n){if(t[n])return t[n].exports;var s=t[n]={i:n,l:!1,exports:{}};return i[n].call(s.exports,s,s.exports,e),s.l=!0,s.exports}return e.m=i,e.c=t,e.d=function(n,s,r){e.o(n,s)||Object.defineProperty(n,s,{enumerable:!0,get:r})},e.r=function(n){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(n,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(n,"__esModule",{value:!0})},e.t=function(n,s){if(s&1&&(n=e(n)),s&8||s&4&&typeof n=="object"&&n&&n.__esModule)return n;var r=Object.create(null);if(e.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:n}),s&2&&typeof n!="string")for(var l in n)e.d(r,l,function(u){return n[u]}.bind(null,l));return r},e.n=function(n){var s=n&&n.__esModule?function(){return n.default}:function(){return n};return e.d(s,"a",s),s},e.o=function(n,s){return Object.prototype.hasOwnProperty.call(n,s)},e.p="",e(e.s="./src/index.js")})({"./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js":(function(i,t,e){"use strict";{let n=(r,l)=>{var u=typeof l=="function",c=typeof l=="function",a=typeof l=="function";Object.defineProperty(Math,r,{configurable:u,enumerable:a,writable:c,value:l})};n("DEG_PER_RAD",Math.PI/180),n("RAD_PER_DEG",180/Math.PI);let s=new Float32Array(1);n("scale",function(l,u,c,a,o){return arguments.length===0?NaN:Number.isNaN(l)||Number.isNaN(u)||Number.isNaN(c)||Number.isNaN(a)||Number.isNaN(o)?NaN:l===1/0||l===-1/0?l:(l-u)*(o-a)/(c-u)+a}),n("fscale",function(l,u,c,a,o){return s[0]=Math.scale(l,u,c,a,o),s[0]}),n("clamp",function(l,u,c){return Math.min(c,Math.max(u,l))}),n("radians",function(l){return l*Math.DEG_PER_RAD}),n("degrees",function(l){return l*Math.RAD_PER_DEG})}}),"./src/audio/audioLevels.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.audio=c;var a;this.audio.audioContext?a=this.audio.audioContext.sampleRate:a=44100;var o=a/this.audio.fftSize,h=Math.clamp(Math.round(20/o)-1,0,this.audio.numSamps-1),f=Math.clamp(Math.round(320/o)-1,0,this.audio.numSamps-1),p=Math.clamp(Math.round(2800/o)-1,0,this.audio.numSamps-1),m=Math.clamp(Math.round(11025/o)-1,0,this.audio.numSamps-1);this.starts=[h,f,p],this.stops=[f,p,m],this.val=new Float32Array(3),this.imm=new Float32Array(3),this.att=new Float32Array(3),this.avg=new Float32Array(3),this.longAvg=new Float32Array(3),this.att.fill(1),this.avg.fill(1),this.longAvg.fill(1)}return r(u,[{key:"updateAudioLevels",value:function(a,o){if(this.audio.freqArray.length>0){var h=a;!u.isFiniteNumber(h)||h<15?h=15:h>144&&(h=144),this.imm.fill(0);for(var f=0;f<3;f++)for(var p=this.starts[f];p<this.stops[f];p++)this.imm[f]+=this.audio.freqArray[p];for(var m=0;m<3;m++){var v=void 0;this.imm[m]>this.avg[m]?v=.2:v=.5,v=u.adjustRateToFPS(v,30,h),this.avg[m]=this.avg[m]*v+this.imm[m]*(1-v),o<50?v=.9:v=.992,v=u.adjustRateToFPS(v,30,h),this.longAvg[m]=this.longAvg[m]*v+this.imm[m]*(1-v),this.longAvg[m]<.001?(this.val[m]=1,this.att[m]=1):(this.val[m]=this.imm[m]/this.longAvg[m],this.att[m]=this.avg[m]/this.longAvg[m])}}}},{key:"bass",get:function(){return this.val[0]}},{key:"bass_att",get:function(){return this.att[0]}},{key:"mid",get:function(){return this.val[1]}},{key:"mid_att",get:function(){return this.att[1]}},{key:"treb",get:function(){return this.val[2]}},{key:"treb_att",get:function(){return this.att[2]}}],[{key:"isFiniteNumber",value:function(a){return Number.isFinite(a)&&!Number.isNaN(a)}},{key:"adjustRateToFPS",value:function(a,o,h){return Math.pow(a,o/h)}}]),u})()}),"./src/audio/audioProcessor.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/audio/fft.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){s(this,c),this.numSamps=512,this.fftSize=this.numSamps*2,this.fft=new n.default(this.fftSize,512,!0),a&&(this.audioContext=a,this.audible=a.createDelay(),this.analyser=a.createAnalyser(),this.analyser.smoothingTimeConstant=0,this.analyser.fftSize=this.fftSize,this.audible.connect(this.analyser),this.analyserL=a.createAnalyser(),this.analyserL.smoothingTimeConstant=0,this.analyserL.fftSize=this.fftSize,this.analyserR=a.createAnalyser(),this.analyserR.smoothingTimeConstant=0,this.analyserR.fftSize=this.fftSize,this.splitter=a.createChannelSplitter(2),this.audible.connect(this.splitter),this.splitter.connect(this.analyserL,0),this.splitter.connect(this.analyserR,1)),this.timeByteArray=new Uint8Array(this.fftSize),this.timeByteArrayL=new Uint8Array(this.fftSize),this.timeByteArrayR=new Uint8Array(this.fftSize),this.timeArray=new Int8Array(this.fftSize),this.timeByteArraySignedL=new Int8Array(this.fftSize),this.timeByteArraySignedR=new Int8Array(this.fftSize),this.tempTimeArrayL=new Int8Array(this.fftSize),this.tempTimeArrayR=new Int8Array(this.fftSize),this.timeArrayL=new Int8Array(this.numSamps),this.timeArrayR=new Int8Array(this.numSamps)}return l(c,[{key:"sampleAudio",value:function(){this.analyser.getByteTimeDomainData(this.timeByteArray),this.analyserL.getByteTimeDomainData(this.timeByteArrayL),this.analyserR.getByteTimeDomainData(this.timeByteArrayR),this.processAudio()}},{key:"updateAudio",value:function(o,h,f){this.timeByteArray.set(o),this.timeByteArrayL.set(h),this.timeByteArrayR.set(f),this.processAudio()}},{key:"processAudio",value:function(){for(var o=0,h=0,f=0;o<this.fftSize;o++)this.timeArray[o]=this.timeByteArray[o]-128,this.timeByteArraySignedL[o]=this.timeByteArrayL[o]-128,this.timeByteArraySignedR[o]=this.timeByteArrayR[o]-128,this.tempTimeArrayL[o]=.5*(this.timeByteArraySignedL[o]+this.timeByteArraySignedL[f]),this.tempTimeArrayR[o]=.5*(this.timeByteArraySignedR[o]+this.timeByteArraySignedR[f]),o%2===0&&(this.timeArrayL[h]=this.tempTimeArrayL[o],this.timeArrayR[h]=this.tempTimeArrayR[o],h+=1),f=o;this.freqArray=this.fft.timeToFrequencyDomain(this.timeArray),this.freqArrayL=this.fft.timeToFrequencyDomain(this.timeByteArraySignedL),this.freqArrayR=this.fft.timeToFrequencyDomain(this.timeByteArraySignedR)}},{key:"connectAudio",value:function(o){o.connect(this.audible)}},{key:"disconnectAudio",value:function(o){o.disconnect(this.audible)}}]),c})()}),"./src/audio/fft.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c,a){var o=arguments.length>2&&arguments[2]!==void 0?arguments[2]:!1;n(this,u),this.samplesIn=c,this.samplesOut=a,this.equalize=o,this.NFREQ=a*2,this.equalize&&this.initEqualizeTable(),this.initBitRevTable(),this.initCosSinTable()}return r(u,[{key:"initEqualizeTable",value:function(){this.equalizeArr=new Float32Array(this.samplesOut);for(var a=1/this.samplesOut,o=0;o<this.samplesOut;o++)this.equalizeArr[o]=-.02*Math.log((this.samplesOut-o)*a)}},{key:"initBitRevTable",value:function(){this.bitrevtable=new Uint16Array(this.NFREQ);for(var a=0;a<this.NFREQ;a++)this.bitrevtable[a]=a;for(var o=0,h=0;h<this.NFREQ;h++){if(o>h){var f=this.bitrevtable[h];this.bitrevtable[h]=this.bitrevtable[o],this.bitrevtable[o]=f}for(var p=this.NFREQ>>1;p>=1&&o>=p;)o-=p,p>>=1;o+=p}}},{key:"initCosSinTable",value:function(){for(var a=2,o=0;a<=this.NFREQ;)o+=1,a<<=1;this.cossintable=[new Float32Array(o),new Float32Array(o)],a=2;for(var h=0;a<=this.NFREQ;){var f=-2*Math.PI/a;this.cossintable[0][h]=Math.cos(f),this.cossintable[1][h]=Math.sin(f),h+=1,a<<=1}}},{key:"timeToFrequencyDomain",value:function(a){for(var o=new Float32Array(this.NFREQ),h=new Float32Array(this.NFREQ),f=0;f<this.NFREQ;f++){var p=this.bitrevtable[f];p<this.samplesIn?o[f]=a[p]:o[f]=0,h[f]=0}for(var m=2,v=0;m<=this.NFREQ;){for(var g=this.cossintable[0][v],d=this.cossintable[1][v],x=1,E=0,y=m>>1,M=0;M<y;M++){for(var A=M;A<this.NFREQ;A+=m){var _=A+y,S=x*o[_]-E*h[_],D=x*h[_]+E*o[_];o[_]=o[A]-S,h[_]=h[A]-D,o[A]+=S,h[A]+=D}var R=x;x=R*g-E*d,E=E*g+R*d}m<<=1,v+=1}var I=new Float32Array(this.samplesOut);if(this.equalize)for(var L=0;L<this.samplesOut;L++)I[L]=this.equalizeArr[L]*Math.sqrt(o[L]*o[L]+h[L]*h[L]);else for(var T=0;T<this.samplesOut;T++)I[T]=Math.sqrt(o[T]*o[T]+h[T]*h[T]);return I}}]),u})()}),"./src/blankPreset.js":(function(i,t,e){var n,s;n=[],s=(function(){"use strict;";var r={baseVals:{gammaadj:1.25,wave_g:.5,mv_x:12,warpscale:1,brighten:0,mv_y:9,wave_scale:1,echo_alpha:0,additivewave:0,sx:1,sy:1,warp:.01,red_blue:0,wave_mode:0,wave_brighten:0,wrap:0,zoomexp:1,fshader:0,wave_r:.5,echo_zoom:1,wave_smoothing:.75,warpanimspeed:1,wave_dots:0,wave_x:.5,wave_y:.5,zoom:1,solarize:0,modwavealphabyvolume:0,dx:0,cx:.5,dy:0,darken_center:0,cy:.5,invert:0,bmotionvectorson:0,rot:0,modwavealphaend:.95,wave_mystery:-.2,decay:.9,wave_a:1,wave_b:.5,rating:5,modwavealphastart:.75,darken:0,echo_orient:0,ib_r:.5,ib_g:.5,ib_b:.5,ib_a:0,ib_size:0,ob_r:.5,ob_g:.5,ob_b:.5,ob_a:0,ob_size:0,mv_dx:0,mv_dy:0,mv_a:0,mv_r:.5,mv_g:.5,mv_b:.5,mv_l:0},init_eqs:function(){var u={};return u},frame_eqs:function(u){return u.rkeys=["warp"],u.zoom=1.01+.02*u.treb_att,u.warp=.15+.25*u.bass_att,u},pixel_eqs:function(u){return u.warp=u.warp+u.rad*.15,u},waves:[{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""},{baseVals:{a:1,enabled:0,b:1,g:1,scaling:1,samples:512,additive:0,usedots:0,spectrum:0,r:1,smoothing:.5,thick:0,sep:0},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u},point_eqs:""}],shapes:[{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}},{baseVals:{r2:0,a:1,enabled:0,b:0,tex_ang:0,thickoutline:0,g:0,textured:0,g2:1,tex_zoom:1,additive:0,border_a:.1,border_b:1,b2:0,a2:0,r:1,border_g:1,rad:.1,x:.5,y:.5,ang:0,sides:4,border_r:1},init_eqs:function(u){return u.rkeys=[],u},frame_eqs:function(u){return u}}],warp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret -= 0.004;
}
`,comp:`shader_body {
ret = texture2D(sampler_main, uv).rgb;
ret *= hue_shader;
}
`};return r}).apply(t,n),s!==void 0&&(i.exports=s)}),"./src/equations/presetEquationRunner.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/utils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){s(this,c),this.preset=a,this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.mesh_width=h.mesh_width,this.mesh_height=h.mesh_height,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=n.default.range(1,33).map(function(f){return"q".concat(f)}),this.ts=n.default.range(1,9).map(function(f){return"t".concat(f)}),this.regs=n.default.range(100).map(function(f){return f<10?"reg0".concat(f):"reg".concat(f)}),this.initializeEquations(o)}return l(c,[{key:"initializeEquations",value:function(o){this.runVertEQs=this.preset.pixel_eqs!=="",this.mdVSQInit=null,this.mdVSRegs=null,this.mdVSFrame=null,this.mdVSUserKeys=null,this.mdVSFrameMap=null,this.mdVSShapes=null,this.mdVSUserKeysShapes=null,this.mdVSFrameMapShapes=null,this.mdVSWaves=null,this.mdVSUserKeysWaves=null,this.mdVSFrameMapWaves=null,this.mdVSQAfterFrame=null,this.gmegabuf=new Array(1048576).fill(0);var h={frame:o.frame,time:o.time,fps:o.fps,bass:o.bass,bass_att:o.bass_att,mid:o.mid,mid_att:o.mid_att,treb:o.treb,treb_att:o.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY,gmegabuf:this.gmegabuf};this.mdVS=Object.assign({},this.preset.baseVals,h),this.mdVS.megabuf=new Array(1048576).fill(0),this.mdVS.rand_start=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]),this.mdVS.rand_preset=new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()]);var f=this.qs.concat(this.regs,Object.keys(this.mdVS)),p=this.preset.init_eqs(n.default.cloneVars(this.mdVS));this.mdVSQInit=n.default.pick(p,this.qs),this.mdVSRegs=n.default.pick(p,this.regs);var m=n.default.pick(p,Object.keys(n.default.omit(p,f)));if(m.megabuf=p.megabuf,m.gmegabuf=p.gmegabuf,this.mdVSFrame=this.preset.frame_eqs(Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSRegs,m)),this.mdVSUserKeys=Object.keys(n.default.omit(this.mdVSFrame,f)),this.mdVSFrameMap=n.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=n.default.pick(this.mdVSFrame,this.qs),this.mdVSRegs=n.default.pick(this.mdVSFrame,this.regs),this.mdVSWaves=[],this.mdVSTWaveInits=[],this.mdVSUserKeysWaves=[],this.mdVSFrameMapWaves=[],this.preset.waves&&this.preset.waves.length>0)for(var v=0;v<this.preset.waves.length;v++){var g=this.preset.waves[v],d=g.baseVals;if(d.enabled!==0){var x=Object.assign({},d,h),E=this.qs.concat(this.ts,this.regs,Object.keys(x));Object.assign(x,this.mdVSQAfterFrame,this.mdVSRegs),x.megabuf=new Array(1048576).fill(0),g.init_eqs&&(x=g.init_eqs(x),this.mdVSRegs=n.default.pick(x,this.regs),Object.assign(x,d)),this.mdVSWaves.push(x),this.mdVSTWaveInits.push(n.default.pick(x,this.ts)),this.mdVSUserKeysWaves.push(Object.keys(n.default.omit(x,E))),this.mdVSFrameMapWaves.push(n.default.pick(x,this.mdVSUserKeysWaves[v]))}else this.mdVSWaves.push({}),this.mdVSTWaveInits.push({}),this.mdVSUserKeysWaves.push([]),this.mdVSFrameMapWaves.push({})}if(this.mdVSShapes=[],this.mdVSTShapeInits=[],this.mdVSUserKeysShapes=[],this.mdVSFrameMapShapes=[],this.preset.shapes&&this.preset.shapes.length>0)for(var y=0;y<this.preset.shapes.length;y++){var M=this.preset.shapes[y],A=M.baseVals;if(A.enabled!==0){var _=Object.assign({},A,h),S=this.qs.concat(this.ts,this.regs,Object.keys(_));Object.assign(_,this.mdVSQAfterFrame,this.mdVSRegs),_.megabuf=new Array(1048576).fill(0),M.init_eqs&&(_=M.init_eqs(_),this.mdVSRegs=n.default.pick(_,this.regs),Object.assign(_,A)),this.mdVSShapes.push(_),this.mdVSTShapeInits.push(n.default.pick(_,this.ts)),this.mdVSUserKeysShapes.push(Object.keys(n.default.omit(_,S))),this.mdVSFrameMapShapes.push(n.default.pick(_,this.mdVSUserKeysShapes[y]))}else this.mdVSShapes.push({}),this.mdVSTShapeInits.push({}),this.mdVSUserKeysShapes.push([]),this.mdVSFrameMapShapes.push({})}}},{key:"updatePreset",value:function(o,h){this.preset=o,this.initializeEquations(h)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"runFrameEquations",value:function(o){this.mdVSFrame=Object.assign({},this.mdVS,this.mdVSQInit,this.mdVSFrameMap,o),this.mdVSFrame=this.preset.frame_eqs(this.mdVSFrame),this.mdVSFrameMap=n.default.pick(this.mdVSFrame,this.mdVSUserKeys),this.mdVSQAfterFrame=n.default.pick(this.mdVSFrame,this.qs)}}]),c})()}),"./src/image/imageTextures.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){var a=this;n(this,u),this.gl=c,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.samplers={},this.clouds2Image=new Image,this.clouds2Image.onload=function(){a.samplers.clouds2=a.gl.createTexture(),a.bindTexture(a.samplers.clouds2,a.clouds2Image,128,128)},this.clouds2Image.src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/4RP+RXhpZgAASUkqAAgAAAAJAA8BAgAGAAAAegAAABABAgAVAAAAgAAAABIBAwABAAAAAQAAABoBBQABAAAAoAAAABsBBQABAAAAqAAAACgBAwABAAAAAgAAADIBAgAUAAAAsAAAABMCAwABAAAAAQAAAGmHBAABAAAAxAAAAGYFAABDYW5vbgBDYW5vbiBQb3dlclNob3QgUzExMAAAAAAAAAAAAAAAAEgAAAABAAAASAAAAAEAAAAyMDAyOjAxOjE5IDE3OjMzOjIwABsAmoIFAAEAAABWAwAAnYIFAAEAAABeAwAAAJAHAAQAAAAwMjEwA5ACABQAAAAOAgAABJACABQAAAAiAgAAAZEHAAQAAAABAgMAApEFAAEAAAA+AwAAAZIKAAEAAABGAwAAApIFAAEAAABOAwAABJIKAAEAAABmAwAABZIFAAEAAABuAwAABpIFAAEAAAB2AwAAB5IDAAEAAAAFAAAACZIDAAEAAAAAAAAACpIFAAEAAAB+AwAAfJIHAJoBAACGAwAAhpIHAAgBAAA2AgAAAKAHAAQAAAAwMTAwAaADAAEAAAABAAAAAqAEAAEAAACAAAAAA6AEAAEAAACAAAAABaAEAAEAAAAwBQAADqIFAAEAAAAgBQAAD6IFAAEAAAAoBQAAEKIDAAEAAAACAAAAF6IDAAEAAAACAAAAAKMHAAEAAAADAAAAAAAAADIwMDI6MDE6MTkgMTc6MzM6MjAAMjAwMjowMToxOSAxNzozMzoyMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAQAAACoBAAAgAAAAuAAAACAAAAABAAAAgAIAAEgAAAAKAAAA/////wMAAACK+AIAAAABAL8BAADoAwAArQAAACAAAAAMAAEAAwAmAAAAHAQAAAIAAwAEAAAAaAQAAAMAAwAEAAAAcAQAAAQAAwAaAAAAeAQAAAAAAwAGAAAArAQAAAAAAwAEAAAAuAQAAAYAAgAgAAAAwAQAAAcAAgAYAAAA4AQAAAgABAABAAAAkc4UAAkAAgAgAAAA+AQAABAABAABAAAAAAAJAQ0AAwAEAAAAGAUAAAAAAABMAAIAAAAFAAAAAAAAAAQAAAABAAAAAQAAAAAAAAAAAAAAAwABAAEwAAD/////WgGtACAAYgC4AP//AAAAAAAAAAAAAP//SABABkAGAgCtANMAngAAAAAAAAAAADQAAACPAEYBtQAqAfT/AgABAAEAAAAAAAAAAAAEMAAAAAAAAAAAvwEAALgAJwEAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAElNRzpQb3dlclNob3QgUzExMCBKUEVHAAAAAAAAAAAARmlybXdhcmUgVmVyc2lvbiAxLjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAMgAuQC5AABqGADOAAAAgE8SAJsAAAAEAAEAAgAEAAAAUjk4AAIABwAEAAAAMDEwMAEQAwABAAAAQAYAAAIQAwABAAAAsAQAAAAAAAAGAAMBAwABAAAABgAAABoBBQABAAAAtAUAABsBBQABAAAAvAUAACgBAwABAAAAAgAAAAECBAABAAAA9AUAAAICBAABAAAAuA0AAAAAAAC0AAAAAQAAALQAAAABAAAAaM5qp6ps7vXbS52etpVdo/tuYZ2wtrDFXnrx1HK+braKpineV1+3VFWVteo72Poc/9j/2wCEAAkGBggGBQkIBwgKCQkLDRYPDQwMDRwTFRAWIR0jIiEcIB8kKTQsJCcxJx4fLT0tMTY3Ojo6Iio/RD44QjM3OTYBCQkJDAoMFAwMFA8KCgoPGhoKChoaTxoaGhoaT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT//AABEIAHgAoAMBIQACEQEDEQH/xAGiAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgsQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+gEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoLEQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/AOdCcU4R11HMSLHTxFTAXy6PLxQIUJTglIDo9KtbWzjScNvnK/gtao1FkycjaO1ebWvOWvyR307RjZfM5zXoraacTW3DtkyD1PrWathui39q66cmoK+60OacU5O2xA8ZQlT2qBkrdfmYsiZMUwpxVCImXNRMntTERlaaRg0CN5Y8iniOszUlWOniOgQhj5o2UwDZS7KBFmAuoCnIAq69wUjIHPHWuaok5HTBtIqrbzXCMyAEDqCarPvGV6Yqlbb+Xch337kBTOd1RNHxgCrc+xKgNWAPxyD2qCWMAY7g81UJ83yJlGxCy4qJlzWqMyMpTClAjoxCUbDCniP2rK5qOVKkEdMA8ummPmgA2Vd0m1S4vMTIXjUEtjtUzdotrdLQcFeSXQfcQqJ2y/GaZL5fkhE5Y9TXPFt2Zu7K6IUinVWVW+XvjvSNCsceScsa0k1067kRT69NisY8mnC2YoWA4qL2KtcglyjcVVdd78daqnK3zImr/IheFgTkdKiZK6ou6MJKxGyUwrTJOxmjaS2WYqwjLHbnp9KBaeeB5MbZxzXLGVlfotzpcdbdXsQiKniOtSBfLppjoTE0NMdPiYxElSRmiSurAnZiSMTzmmKSDmpUdCpS1NvT0TUoHEjpGQcYC8n3qM6MJdxgYuF46VyyfI2ui6nQlzJPq+hDPo0qcKNz/wB0U54Es7co/wAzkcgdAamU01ZbtjUWnrsjDn+dzxiqpjYHK1aZDHJGQmM9ahe2zk+lbU5WZlOOhWZKjKV1nOddYTPLpptjztbcB2NTBXibaSUOOma4IWt+h2y3/Uj8rmlEdbJmLQpTjpTNlNCYnl00x1RI0x00x4oARd6tmPIPtW1o+uf2fGd+GORlcdffNZVaaqRt1NKc+R36HQxWsWoqbmGQ/MMkg4rL1bSdi5UV5fM4ys9LHfZNXXU599Lkd+FNMbSzGPmHNb85lyFaS32HgUx8pGcqK2g72M5aGY8fPSomSvRRwndafZfYtRCzL8rHFaPiPTTHKlxHGEjKhTj1ryKU/wB4uzR6dSPuPujF2YIzTxHxXamtuxyNPfuIY+KYY6okDHg4pHQIMsQKLhYhV0dtq8mr6aQ8loZRy390DNZVKqgr92aQpczKcd8+nXefLHAwVI6028nt7mTzIY/KJ5IB4qI3UuZO6fxIuSTjy21WzLmjXs9rKFidgM/dzxXTJeRECC5ZN5XPWscVTTlePxM0oS0s9kUriaIEiIKAPzrFup/3uBzmopU3fUqc0isTEQWftVWZ0dPlWuqNNr0RhKafqzOlh6mq7x12RZytHqssMcwSfy0wwyDuxRq2oCew8gxjdx1HT3rx6Uby9GenUdkc/wCSpPzdaV4WVeFJru226nLv8iFVc/eXFKYsCqi7omSIjHzS3EKSRZBJbHNOWwRMp4WjO/O0Z4NWUubuGParnafSsXFS0ZonYRo/Pwzcmk8gL0FbQgkjOUncfFK9sSU4JpkkzO+7Jz9atRV7mbk7WHpczAcOT9aUqzgu3Ud6lxSd1oylJvRkMgDZJJzVSTK9KqKJbIGJqJlzWiViG7nfW1/ZK8XJUDqT0q9q08V2sRiL5HAG35SD3Bryaalzps9KduWyKt1pjWoXzG2uRnkcCs+8ee2YKJUbIzx0Iq/bXemiRPs7IY15Ey7m+TA5BrPuNUDIyCMDnhs81rz3SsZ8tmXbFDe2DTKVzHwyk8n6Vl3944Zo04A7jvT9pp5oOTX1Mp5GVsnmtG21aEQKkikFRj604SFKJOmpWrHAYr9RUjMGXKcg9xW0WmYyTREwNN281qZkqphQRwacCMYPHvUPUpCPGhXORmqU0fNEXqEkV2j9qjKVoQa+GAALE47VPDezRYUOdo7V5CkelY0pb+eayOJt4PG1uSKxpEkQkkmp0T9StX8hnm5GCM1GUBzVXsIj+deFYge1NMTueuapyJURr2jMvTmqclq4PK4ohMJRIhGwNadgLolUjDMvcVtz217GfLc2PsuSQQdw7Uw2pU/MCK6FU6eWhg4afmWLeKFkZJcg9mFRzac8MSyMRhumKnns7PZvQOS6utLblaRMLyR9KhkhVVBDZzV21TFeysVXWoiK1MjttV8O/YWyXVgegFZRsTu4FeHdp2e63PWSvqupZtrbadpHFPnst4xgVDlqUkUX03ax7VEbNd3ByapSbFYDYKw4PPpTv7LdT0wRVq703J0XkBtlU7Sy7qje1yMMtJpoaaZWbTCZOB+FdVo+n/ZrRXaEh/pwacptxEo2ZZfRBLmQNskY8g1lXmm3VsS4IZaaxDvZ9NifZK35mUZbp7odD6jGK3jcotogmgUrWsp3tZ2sTGO+nqZr3Flco6JEEdc7eetLDoElxEH81Vz0FbQrOEby9530MZUlJ+7ppqOOgRxDMrqcdumaqz6Xa55YJnphqaxE5PRadgdGKWr17nd+cl4VFzGHAq0NEspRuRNp9K5vYxm3e6b2ZvzuK027CroNsPvLz6iql7oICFkOQO1RPCuMbp3a3Q41ruzWj2MG604xZJrInQoSVHPrXPB3NZEYlm6bM0gup0+SQttPXmt42W25DuRTW7ht6qXX1qxZSSSttZcqPWrjJPfXuiWrbGgFiADHBxW9p1z5dv8AvW3J2B7VbUeXuQnK/kM+0SyTt5GSg/ic8VUv7xpodrDn26Gs5wj0+LqXGT67dDFWLEhfkGo5nklyrE4qlC9vwJcrFRbJVl3GtO1njhTqQR61u4StYyU1civ7sSLtAJ981kSLnPJrelHlRhVlzM7yLTdTtJuu9Qe3NdBbGUorMFJxz2NcFPnUrWO2XK4lsdKCARg13bmBSurCGU4aMtn0qjJ4Xt3YnP0GK4pYbmk+X3bGyq2WvvFKTw5IpIRAR61Fc+Gttvvfn1GOlYeynHVq1uprzxfzKcCW1mdroXU8YIqQR2KA7AxPUgDGKiz3TKutjPnjic74jtB9TzT4p58Bc7yOm6tItrfoQ0mWEubtZf367l7DtUqq1w24gKg6kDpW0FFrm7Gc207dynKqqzAoOehFVmhLdFJ/CumKtuYN9gGnzuPlibmoXs5VJBXkH1qlVjtdEezlvYimtJEXLow/CqErIDWkZp7WZEotbnrsTkjrmphz1rGDutdToloxaK0EMkU9VGSKRDIQd4A9MVm+ZS0+F7selvPoNDuHw3T2oJWUlWH50r3Vn1HtqjG1LSmVS6DdzxxWQ+nTSTcghjXBKPs3Z/I6IvmV/vK7aWYptsp2jua0LG3tllLQZkK8dO9C95227g9FfcmuFnnUrtyF9BUthHhfLkjO0n14zXToo2WhiruV2JqFtFGNyxoSPUVztzrdzBJhdoVewFZJ8zs3dLY0a5dVu9yCTxLKUPyDd2NZE+tXDyF84J74rSMEiJSbKFxqFxMpDyuQe2azpN3dj+dbRlbYzkr7nvCJkYxsP95eDUqxyA584t7EVnTi+j5fLoaSa66+ZOM45orqMgooAYwqNhis5DQ0yMBio2Zm7ZrNu+5VrDNizPsdFI9CKjNrDCuEiCZ6kcVlKEd7fMtSe34DY2jV8YKknvzTLqUQcs+PwqJuyuVHU5TWtVeaX5coq/dGaxpLxpUw4zjvRFKwSepAF85SUGcdRVeaJh/DiqvZ2JsZ86sDz0qBo2xu/hq0yLHvy9KeK2pkvcdRWogpM0AIaYwqJAhNq1FcPKoHlIHHesZNqPu6vsWtXrou5HuK5YLzjjNZ1/c3YiIUZX+8vauec36LqbRivV9DNivriYlWOdo6HmrxleWIBgDx3HSpaugvZmDqFuWYgwKSPQVlsjxIym3BUgjmoXa+xT7lSOzd3PkAq3YZpby8vVASeNendBzWukt+nUz22Jo7S2v4A3lFGxzg1Rm0l4m+UMVPqKlSa03Q2k9T/9n4qqwQ2C6FUcJKhVwpbQ1vCsihOUlK0km1lS0VoSE2qiF4TrpDJE0aZJK5EgBF7pQGeoyWHrHyLxlrwklpeaZbWWmyFkkIa43/2P/bAEMAAgEBAQEBAgEBAQICAgICBAMCAgICBQQEAwQGBQYGBgUGBgYHCQgGBwkHBgYICwgJCgoKCgoGCAsMCwoMCQoKCv/bAEMBAgICAgICBQMDBQoHBgcKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCv/AABEIAIAAgAMBIgACEQEDEQH/xAAeAAACAwEAAwEBAAAAAAAAAAAGBwQFCAMBAgkACv/EADcQAAEDAwMDAgUDAgYCAwAAAAECAwQFBhEAEiEHMUETUQgiMmFxFIGRFaEjQlKxwdEW8ReCov/EABsBAAICAwEAAAAAAAAAAAAAAAUGAwQBAgcA/8QAMREAAgEDAwMCBQMDBQAAAAAAAQIDAAQRBRIhMUFRE3EiYYGRwaHR4QYU8BUjMnKx/9oADAMBAAIRAxEAPwDNEamJCR8v9tT4dJ3Zwn+2rSHStzaVBvOrSDShnBTpvDYpbIBqsi0QKRn0+QO2uwpJQQCjRFEpR8D+2uj1LIXjb/bWwfmtNvFDqaWE/LsHfXZFNB/y6uVU75uUjj7a6NwMfMEfjWd3Fa0f/DB0mtK7KpIum8KgUxqQ+0pmE2EqMlzOQFA/5MgZ/J1q2L1glUxsPtIbbitNpW80EgbwSO+PGsWWjUqhRZy/0Tqkh1OFgH78aaKLzm0i28SnlLddYwk+wGdJH9QafJd3QLtkdh4802aNeRwWxCjBHU+aA/iosex//ktysdPnN8SpAOymM/M1IUo7/wD6k8jS8uTpxPthCJL3yuJSFKGOwPY50wavS7gnU3+vro7i4QXkyA3naoc86FrhnVGqpQl1SvTI5QVZzycHR6zkmiiSMvkLwSevtQe7WJ5HcLyeRS/q0BHqLc9NIKjyB50Pz6cEkkj+2j2qUlDRWfrJSQEgdjqqRbKKkVMJe2uBO5KSngn20SW9t1OC1DjaTsMhaBKhBCWt23A841QVGnBaiQ3n86O67TGWigR1bsg7hjkHPnVFNiJSgpIyc8DRBDxVRhjigmVAAP041CcaW2rcgYI9tE82n5PCedVkqAUkgJ1uQDUXfFaZplIUMsqb2kHke2rGNSylf0g8+2j2rWvRZtbjvxXY7EV14tuymdxzknCiD9hnge+oU+110+WtoLS4hKylDiBwoe/+2gkVysgB80akhZCQao4lMCk528jXRykKJ3bfxq8jUopABT31KXSRn6NS7sVFjihNVM+Y5T24zr1FPIVt26I3aUoEkA9+2uCqaUuDKdShs1oQM0bVvpPAtizaDUKLKVIVUYaZcxTrQSpl4jBQPOE/7k6rK1QUU213PUmJVLeWG4zTSgoff8Ht/Op1239WbjjNqqMgKDLKW0hCQkAJAHYceNC8aprVNbW+nKErG7nxnnGlyG3vJcvIckHP8f4KNyz20QCxjqP4rlFq98KoZs5ptxmKuQQ4kZBK/PPtjx21U3NbopREMhKlgfOQex9taAhdK3uofT7/AMo6eUh2PBElXqOyn0bFKT9XJOQRuHccg6BKn0RvByUUyqI+pxbZWnCchSQcZyOMZxzqs97E5IwFweR3z86nS0dFByWyOD2x8qULduuOOfIwVcZOBquqaEUV9t1EMBQz3HjTz6c9OpUibLl1aKGIsMelIekfKncoHAB8nj9tK/qfDpiqu9Hp3KWyQCR3++q7XStcel4FSiAiLf5pTVmEhcl1aOQok8e+h2bTVBZJGD99HAYnQZKxCYSXHRt3LQFAZ+x17XBbjT0VpLURKNqcFwJ5Ufvpms9VUuEfvQC609gpZaWMqAcnjzxqslQwBx+2jGr0ZyI6WHmsKx/OqaXTu4KfxjxpgBDDNBDuU1t2HUKReHSW0yqB6D9NEhh+Q0jIWvcFBC/bgkhX3I8al1mQ5ULdj0gUeKw2zIW6hbKDuJICeSSf9I0c/Bn0Pi3xcL1o1iSmP6chKz6qcjaPlPB78Ej99D9etp63K1OtySfUMSU4zuAwCUqIz++Nc70q8huB6SHLJz9yaeNQt3hbe3Rhj7AUJMUc8fJru5S0+n9HI99EcOkFxO5ScY9hr2k0hIbPy+PbTCX3UEA2mg1ym7gfl51Hk0rCdwbOilVLUkkFGvC6SVEkI/IOrAkAqBlNBbkJQQQnODxqK7TFIPKNGTtFZS4d+AAMnOvU2dPqEN6bAhuuMxwPWdbbJSjPbJ8aw9xFEMk4FeSOSQ4UZqNY/V26LLpj1qR5CjT5K8uhP1oJKclJJ4+ka2DZLVgdROlbVDtKII9wohsKeDxG8Mn/AD4BI2naPPdWsxdOennSm511K27kulcCqlgKpUpxQ9FSwPpV7A++ovTq+Lw6IdUGJcSWmQuG56DjbUrc082T9IUONvn/AI0rana2msB1tjtlX4vG79x2/wDaYLO4udM2mcZjbjzinj1f6PXNEtfDtIYjts8+nETj1FEY3qz3JwNZJvGw566u4n0FbiTu419Ird6o2r18oaWnIiYr8mKlT0dXdteSCArGCMAY/wCNKq8ehtl2tMcl1LY8+SpSGkjsOcE/9aRrbULm0maKZfiHamiW1huI1dDxWGHOmU9tkPyIpSM5STqGKHBTIEea2VJB5GtFXzCob812AkIbUjgADHGgWo9OY7Sf1jrjYDhJQpRxxpktbidjlxig08MSjC81nbqPSKe3Wj/Twop9IbwrsFew0HzaeE8lPfTav+22WqissELUSd2DxjQRVKQGx8qPyddMsJA1qgz2pDvEK3LH519dunnRiPZfXiDc8OoxUU1x8IdUy6NqwrIBx3wSM6B/jNsG2aZ1fdlW5LbWJ0Rtx5pAyW1425J7HIAOmjYxrN8yqTb9UoEanKXT0h+ey8lTrxGcKScZRn2PnzpWdXKVKYvqo0559+U7EfLSJMiOW3HAnspSTnx57Ec65F/TyYuid3IGDjx710nV2zAo28Z/X2pVU+2JMJrZIVk9xrg6xDkLWww8lS0n5kA8jRo7NtiAwpF0SVNEK+YIQdwGq9u16ImOzWqO8l1qWne24MHI/wCD9jpvhugGEakEDrzS/Lb7gXYYJ+VCS6c5HUHkJ+dJyCR2OudJpEya86zGirce27m/TTnGOSSPbV7dM2FRkw0uOMqEuQWfkeSVIUMd0jkdxqM4HqK8qR6oZ9MEOlRxgeQdXBcJIp2HmqZt3jcFhxShvufX6ZWQuS84SlZJaSOMZ9tMzpz8RVmUmy5do120UuNPJBSyklG5eACSR3yB2++ll1F6rW69WZKItHTIUUFDD7rpGxefqwO478atrNtyFeVoR6o84gPeotC1NEDJB4PbQie3W/X02PGc9aKRTf2R3gVUXJRH59xuVSgRzGZcXuQ2CcIB8DXWHClMOIdlLKlA5yfHPfRk1bbkOElp9e5aBtzjwO2qmpNMxspTjPuPGjVnZpGB5FCLq7eQkY4o+HXyRYtowaBY4ALMlt5ySpeVhSQNwPH0nAI9hka6TPiakXWt2Rcqn23HUkrDaApJXwMjz7/zpRyWSpzcPOplOghLaHZLSi2VYCgNYk0PT2G5kyx79+awurXoOA3HjtVjWqgqq1FdVUVqbWCGyDhQOPOhK6KnV3VoVJdWG0AhAHkaNJUQrpbcVLSAVnd6iOVHuMaFrnp0tpKv1BJUgYIOpLeKFTtA6cVFNNKRknrzQLV5sV1agWjz/mPfQjVYSFLUWxx4zorqsBwun5cA6qJEEkH7edGIY1iHw0NkdpDzWvLB+KW9rXr0OpN1x55tbXpTQtsbkoOAQkqBwQBweccadHTfrT0wrFz1K5ruuWfOcl00x4s2SylTsde0JCl+OEgpBHP2GsvVG0ajCfUw7CIKDjKRqw6eyKjb9cbdMcPNKc2vMujhSc9jri6Tw+myrhdwwSPFdSaNyyk84OaPut/WO1oTkuzG6PFmul8LYrDBO5SMHIVu5UVcfg9u+l1Gvup0+lLRb0v/AA8ENtvEkNk8naNEd4dNl1J1+tNx0oU4srS0Owz4GfGltMo1VgTDGfWpKEqzwO+orW8WIARtgit5oC+d65BoaqIqqpSprkle71crKlHg50fdVevFq31ZdPt+NbyoU+PT249RloUNstaCT6pAAwo55P2Gh1+lSnt7CmS5nJScarUWstThbciFWOT8vYaIJqWcFjyPzVVrME4A4oErdLE1tamV5JOQfY6pqZeN22Sp1mkVd5lLowtKF8HTjh2HBfaSEIBJByPbQ/cnRhLzS5cTJOSSlQ7a2ttYEUmCaxNp5kTIFD1rfEHekScluoTjKaUseo2/yQnzg+NNinTqPdba36FN9cJA9RJGFJJ5wRpNW/02nTa81SGYpLrrwQkbfJONao6f/C3UunPTxd5Sn1LefdQlUb0+R3IP8aY7bW0jnRC3/LigdxpfqRMwHSl2/RH23Ni2SD7EauaRa1RlUaRLjxS4iMAp7YeQCcZx5AP8Z0aVyg0RgNvSZxafWfodSBzjjj+PxrzRK43aFX/Rwq9CccqLKmlNMvhRJIKcKT7j799GG1ZJIvhI3ePahY0x1k+LO3zS+juvtOBpvCcqHJAONV931CVP+R2GhWVY3oRjb/Gn51R6ET0Uin1i0LUHomIgyW2RvWF4PJH1DPck+4xxxpS3ZR61Zlddi16gNtnaU+m4nKT9xrW3vYL0BoSN3jIzxWJbSazOJQdv1xSlrFLbSokg5OqWRBSXDuIH50dVKmVCrOLMOEpz8J7aoa9Z1w0Vaf6tRZLBcA9NLjJG7PI/9aPRyDAVjzQhkJOQOK+lfxU/DzTVXM2enFkf4D6C4+7FbKxu85OcD8AaTUH4erjaeLrNGcSsKwpBbP8AbWtOiV5zKnVG00SptyUrOFpS8FA/YjPGnW3QrdrITOcpLaXQQTubwQR7++uKLok12zehIBz0I4x8iD+mK6h/qKQKokQnjrnmsCu9MJ8ajpZqNLWktpwoKTpe3TZtDZlrUI+1e3JCm+M6+md1dN7VuuCqPPpTW8NkNrQkAg447ayz1t6Ff0FMh5qlrKjnZhPnGhGqaZe6RIDL8St0I/Pir9nfW98pAGCOx/FZFbpkB2oKQ5BbbU2rAUrhK/tqxj2pa8qQp+tPMw1hISyMEpd57HGcHnPtgak3h0/uKbP/AEkeI6CFH6UEYOqef0lvNcb1XZDoWk7kJUrnOtreSHgsRXnVyOBXpd67Jst8xKdHMtfqAKLY+VQ8lKh3/OuUe2oVxRjPpAzv5LDn1t/Y++ulF6e1y9YZtp9paKgw5hlwpJ9XOePznU/p70tvqgXO8K3EfZEMFBTggLXgkDH7dtEi9hM2w4WqoFzGu5cmudk9B4NWvmImcoRGluBTkoJ4SnI5/OtnMdO2rdZgVKt1mNJgtsJERQQPTkYCRtxyO2SSeTu1nqk3TETV4dKVFTGUtwpkGQsJSnHPCjxp41S9alWbWVY1syI7UVhLf6mXJeAbYHOTvP8AqHAAz286llsrV1TEmfwKhW5uFZspj8mqjq58PfTe6KC7Vo8KNGU2hS1ORlggr5OMDkcax3UulMFfUVuO5MUhppe5DxPbHOONa2u2NVKBSlMUCVNkMuR0plPvpAaWvn6M4OPzpL1C3pcOovOymwXSFbVBOdufI/71pY288UpEDllPT81m5nieMGVQDUTqj1OrNm2221bF3PrdRGLLxaePJ5899DvTLqJROq9VpznVGC++mG2WnGwCQ8rOAT5z7/jXpUbcW+46mpI3kqyk9+NelvvtWe4h2nx0ZQ4CpJT3HnTFp2n3CpvHXnnoaDXt/AW2k8ccdRTerNsdGbepiq7SbPZSQz6qmxFUSkHt4IHP99KK7OtdlxnltsUKS4VEpfadOAMdsfcHVldvVKtVOkriQ3VRy4r/ABdijhQHYY8aUldil1TinkBSl87jotpmj78tdkk/9iaGX+rCMhbYAD2FfTe1PgzqHT+7UXJatwF6M1IC22ivDm0HI5Hn99Puh0+RTssKqLzzeMpTJBKk/bJ1CtaWzMbJizUOBBIWE5BB/BAP76vmySnn++hul6faxH14iefnkfT5e+aLXl1O/wDtv2+VedVdx04TlMtoajFS1FCvXZ3ZSe+PY41aaj1GK7LjlEd703ByheOx0VuohNAVxmqcTbJAaD698P3TisQZDDVDbZfeOQ+ngpP/AFoJY+Du3xUkzKrLalsDOWcFOD+f402Y9MqzVLdaqNS9V8kltxJIIGOBqPGl1OBGcDzO9RPClL57HQKXR9JkZXaDZx24+4HFEEvrxAVWTPv+M1k7qf03c6UXG5Kt+2W3S0slmSpsgd+/PfA/31VT+rw5XV7Tgxqi9HLzsh5IWXMA4wk8Jz/61qfqf0ypfUSkqnMtgzWo69iSTySOBrOVT+Fy8H6k2xVqTIbS4fmf2ZShOlG+0xrOUqyZU9CBnj+KN214J1BBwR1FI+5axbN0SRL9L0pTqgXGkNYQhWPA0QWv0pvrqJRAqgz5amow/wAJv1fkGMnsfHJ0Vv8ASGj9La+5Vbzt+XLisglpLUc7XecABXj8nTHoTFTdsaIbcguUlh0BSWW1J3ZcAyFecD/nWbRTI/pxnbjz+1YuJPTTe4z7UtbWoF2XPOYtepy1L/TIUpwOOhKUJQMq559j/Oqu+qXW4tYcRS6bMQzKQENMrQcqTjgcDkeR9tN+2enl4Wncypj8OO+AMu5SpaCnIzyPOrvrrU6bS7f/AFKKm1FfWgpSoqSTvxnA9iNMM+orZlSoDADH17mg8Nm90DklST+nYVmdfQq/6q4hX9CDKXRu3PvISEjPcjOf7Z1X3T0BlW/SHKtU7jhD0nQhxDIUoJ9yTjxnwNBV/dYep9r3K8+xXpYCuEoWtQBTnjH2Ol31P+IPqddDCI8utO7UIx6bR2p/cDv++rKanqbspVlA9v3qBtPsVBDBif8APFMWtWPSqdTnahIuultpwfSbmv8ApKUARhQye2Of20lbs6o2bDkriqrsJWxW0rbVuSr99ANzXLXZ29dSlur+XlS3CdLyvRW1rWsOg55I76MWupyoT6jbvpihtxp8LD4Bj61/RJHoRq8ZmNWFvJWyrcxIjultxP7juNXdEoJouRFqT7rSvqTJXuOffOvaIT6YBJOBxnU9ogpwBjVbTrSDAkxyMc9/5q7NcSOSvbxXtr9r9r920ZqrXhYBSQdQJjQIJx+dTVup7ajSNqknPtqCcAx1lTg5qllPvxcltwj8agSnqpIQSEuqB7nB51dqYjlRLo75BP2xquu+ZckWnoNqw0StqgH2lOYUUeQPzoHM/pRM7E4HYDJ+1EEw7hRxnueB96rabFcqrkmPJa9UNoBLK+x+bng9+NU9woj0+Utb1vtObAMteiR6ae+5I8du+plWqFah0t5VKbEV1xW4uuIO5IA4Bz986z71mvbqpRbmTUaqX429sNhyO4r03BnIWOfIxn8aA3N9CsigDnyen3olFayFDk0665W4Eq1v69HlyC00raWmlBSkKzwSPtwceQdYw+L3rDWLhqggJQ41FiI2RcnBWc/MtQAABJ8eO2tAWXcl2/p3WX3S4pwpVuWySl3I/wD1pQ9erfrM2c+0i3I8sFBcQtMTkI7c7e3PvoZNcPHcCQjj371aiCPGUB5rLNfviqyKYiTU2VrbQdiXHBnIz21CqNq1WpwUzaPDMhtxsLCmkZwD747aOLwgXNHt522avZjQiLWHEEp+dsDcBt9uSM/jVFRLZ6vWBSZF2dNHZSIzzKm5jbRStSRzwUkHgZznHfVxLkyLxgH9DVdo1j6nIpK31QaoylfqMEEDCgBoHl0OU7HVUm2VpS3wpvGc8d9ak6WVGL1IdnW51Ht6NMmuO+ozMGGHMEYKSBhJAPIOO5OfGqC//h1doNVcnUOnThGUopKS0HAoc9iO/wDHjUqak0bGNxz+lQtbK3xrX//Z",this.emptyImage=new Image,this.emptyImage.onload=function(){a.samplers.empty=a.gl.createTexture(),a.bindTexture(a.samplers.empty,a.emptyImage,1,1)},this.emptyImage.src="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs="}return r(u,[{key:"bindTexture",value:function(a,o,h,f){if(this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,h,f,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var p=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,p)}}},{key:"loadExtraImages",value:function(a){var o=this;Object.keys(a).forEach(function(h){var f=a[h],p=f.data,m=f.width,v=f.height;if(!o.samplers[h]){var g=new Image;g.onload=function(){o.samplers[h]=o.gl.createTexture(),o.bindTexture(o.samplers[h],g,m,v)},g.src=p}})}},{key:"getTexture",value:function(a){var o=this.samplers[a];return o||this.samplers.clouds2}}]),u})()}),"./src/index.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return h});var n=e("./node_modules/ecma-proposal-math-extensions/reference-implementation/index.js"),s=e.n(n),r=e("./src/presetBase.js"),l=e.n(r),u=e("./src/visualizer.js");function c(f,p){if(!(f instanceof p))throw new TypeError("Cannot call a class as a function")}function a(f,p){for(var m=0;m<p.length;m++){var v=p[m];v.enumerable=v.enumerable||!1,v.configurable=!0,"value"in v&&(v.writable=!0),Object.defineProperty(f,v.key,v)}}function o(f,p,m){return p&&a(f.prototype,p),m&&a(f,m),f}var h=(function(){function f(){c(this,f)}return o(f,null,[{key:"createVisualizer",value:function(m,v,g){return new u.default(m,v,g)}}]),f})()}),"./src/noise/noise.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.gl=c,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.noiseTexLQ=this.gl.createTexture(),this.noiseTexLQLite=this.gl.createTexture(),this.noiseTexMQ=this.gl.createTexture(),this.noiseTexHQ=this.gl.createTexture(),this.noiseTexVolLQ=this.gl.createTexture(),this.noiseTexVolHQ=this.gl.createTexture(),this.nTexArrLQ=u.createNoiseTex(256,1),this.nTexArrLQLite=u.createNoiseTex(32,1),this.nTexArrMQ=u.createNoiseTex(256,4),this.nTexArrHQ=u.createNoiseTex(256,8),this.nTexArrVolLQ=u.createNoiseVolTex(32,1),this.nTexArrVolHQ=u.createNoiseVolTex(32,4),this.bindTexture(this.noiseTexLQ,this.nTexArrLQ,256,256),this.bindTexture(this.noiseTexLQLite,this.nTexArrLQLite,32,32),this.bindTexture(this.noiseTexMQ,this.nTexArrMQ,256,256),this.bindTexture(this.noiseTexHQ,this.nTexArrHQ,256,256),this.bindTexture3D(this.noiseTexVolLQ,this.nTexArrVolLQ,32,32,32),this.bindTexture3D(this.noiseTexVolHQ,this.nTexArrVolHQ,32,32,32),this.noiseTexPointLQ=this.gl.createSampler(),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_MIN_FILTER,c.NEAREST_MIPMAP_NEAREST),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_MAG_FILTER,c.NEAREST),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_WRAP_S,c.REPEAT),c.samplerParameteri(this.noiseTexPointLQ,c.TEXTURE_WRAP_T,c.REPEAT)}return r(u,[{key:"bindTexture",value:function(a,o,h,f){if(this.gl.bindTexture(this.gl.TEXTURE_2D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,h,f,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var p=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,p)}}},{key:"bindTexture3D",value:function(a,o,h,f,p){if(this.gl.bindTexture(this.gl.TEXTURE_3D,a),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage3D(this.gl.TEXTURE_3D,0,this.gl.RGBA,h,f,p,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,o),this.gl.generateMipmap(this.gl.TEXTURE_3D),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_S,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_T,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_WRAP_R,this.gl.REPEAT),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_3D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var m=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_3D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,m)}}}],[{key:"fCubicInterpolate",value:function(a,o,h,f,p){var m=p*p,v=p*m,g=f-h-a+o,d=a-o-g,x=h-a,E=o;return g*v+d*m+x*p+E}},{key:"dwCubicInterpolate",value:function(a,o,h,f,p){for(var m=[],v=0;v<4;v++){var g=u.fCubicInterpolate(a[v]/255,o[v]/255,h[v]/255,f[v]/255,p);g=Math.clamp(g,0,1),m[v]=g*255}return m}},{key:"createNoiseVolTex",value:function(a,o){for(var h=a*a*a,f=new Uint8Array(h*4),p=o>1?216:256,m=p*.5,v=0;v<h;v++)f[v*4+0]=Math.floor(Math.random()*p+m),f[v*4+1]=Math.floor(Math.random()*p+m),f[v*4+2]=Math.floor(Math.random()*p+m),f[v*4+3]=Math.floor(Math.random()*p+m);var g=a*a,d=a;if(o>1){for(var x=0;x<a;x+=o)for(var E=0;E<a;E+=o)for(var y=0;y<a;y++)if(y%o!==0){for(var M=Math.floor(y/o)*o+a,A=x*g+E*d,_=[],S=[],D=[],R=[],I=0;I<4;I++)_[I]=f[A*4+(M-o)%a*4+I],S[I]=f[A*4+M%a*4+I],D[I]=f[A*4+(M+o)%a*4+I],R[I]=f[A*4+(M+o*2)%a*4+I];for(var L=y%o/o,T=u.dwCubicInterpolate(_,S,D,R,L),P=0;P<4;P++){var U=y*4+P;f[x*g*4+E*d*4+U]=T[P]}}for(var O=0;O<a;O+=o)for(var N=0;N<a;N++)for(var H=0;H<a;H++)if(H%o!==0){for(var F=Math.floor(H/o)*o+a,W=O*g,at=[],lt=[],Z=[],k=[],Q=0;Q<4;Q++){var et=N*4+W*4+Q;at[Q]=f[(F-o)%a*d*4+et],lt[Q]=f[F%a*d*4+et],Z[Q]=f[(F+o)%a*d*4+et],k[Q]=f[(F+o*2)%a*d*4+et]}for(var ht=H%o/o,ot=u.dwCubicInterpolate(at,lt,Z,k,ht),pt=0;pt<4;pt++){var Lt=N*4+W*4+pt;f[H*d*4+Lt]=ot[pt]}}for(var st=0;st<a;st++)for(var bt=0;bt<a;bt++)for(var Nt=0;Nt<a;Nt++)if(Nt%o!==0){for(var Dt=bt*d,Jt=Math.floor(Nt/o)*o+a,Ft=[],$t=[],Yt=[],ye=[],jt=0;jt<4;jt++){var de=st*4+Dt*4+jt;Ft[jt]=f[(Jt-o)%a*g*4+de],$t[jt]=f[Jt%a*g*4+de],Yt[jt]=f[(Jt+o)%a*g*4+de],ye[jt]=f[(Jt+o*2)%a*g*4+de]}for(var ce=bt%o/o,ve=u.dwCubicInterpolate(Ft,$t,Yt,ye,ce),G=0;G<4;G++){var Ee=st*4+Dt*4+G;f[Nt*g*4+Ee]=ve[G]}}}return f}},{key:"createNoiseTex",value:function(a,o){for(var h=a*a,f=new Uint8Array(h*4),p=o>1?216:256,m=p*.5,v=0;v<h;v++)f[v*4+0]=Math.floor(Math.random()*p+m),f[v*4+1]=Math.floor(Math.random()*p+m),f[v*4+2]=Math.floor(Math.random()*p+m),f[v*4+3]=Math.floor(Math.random()*p+m);if(o>1){for(var g=0;g<a;g+=o)for(var d=0;d<a;d++)if(d%o!==0){for(var x=Math.floor(d/o)*o+a,E=g*a,y=[],M=[],A=[],_=[],S=0;S<4;S++)y[S]=f[E*4+(x-o)%a*4+S],M[S]=f[E*4+x%a*4+S],A[S]=f[E*4+(x+o)%a*4+S],_[S]=f[E*4+(x+o*2)%a*4+S];for(var D=d%o/o,R=u.dwCubicInterpolate(y,M,A,_,D),I=0;I<4;I++)f[g*a*4+d*4+I]=R[I]}for(var L=0;L<a;L++)for(var T=0;T<a;T++)if(T%o!==0){for(var P=Math.floor(T/o)*o+a,U=[],O=[],N=[],H=[],F=0;F<4;F++)U[F]=f[(P-o)%a*a*4+L*4+F],O[F]=f[P%a*a*4+L*4+F],N[F]=f[(P+o)%a*a*4+L*4+F],H[F]=f[(P+o*2)%a*a*4+L*4+F];for(var W=T%o/o,at=u.dwCubicInterpolate(U,O,N,H,W),lt=0;lt<4;lt++)f[T*a*4+L*4+lt]=at[lt]}}return f}}]),u})()}),"./src/presetBase.js":(function(i,t){var e=1e-5;window.sqr=function(r){return r*r},window.sqrt=function(r){return Math.sqrt(Math.abs(r))},window.log10=function(r){return Math.log(r)*Math.LOG10E},window.sign=function(r){return r>0?1:r<0?-1:0},window.rand=function(r){var l=Math.floor(r);return l<1?Math.random():Math.random()*l},window.randint=function(r){return Math.floor(rand(r))},window.bnot=function(r){return Math.abs(r)<e?1:0};function n(s){return isFinite(s)&&!isNaN(s)}window.pow=function(r,l){var u=Math.pow(r,l);return n(u)?u:0},window.div=function(r,l){return l===0?0:r/l},window.mod=function(r,l){if(l===0)return 0;var u=Math.floor(r)%Math.floor(l);return u},window.bitor=function(r,l){var u=Math.floor(r)|Math.floor(l);return u},window.bitand=function(r,l){var u=Math.floor(r)&Math.floor(l);return u},window.sigmoid=function(r,l){var u=1+Math.exp(-r*l);return Math.abs(u)>e?1/u:0},window.bor=function(r,l){return Math.abs(r)>e||Math.abs(l)>e?1:0},window.band=function(r,l){return Math.abs(r)>e&&Math.abs(l)>e?1:0},window.equal=function(r,l){return Math.abs(r-l)<e?1:0},window.above=function(r,l){return r>l?1:0},window.below=function(r,l){return r<l?1:0},window.ifcond=function(r,l,u){return Math.abs(r)>e?l:u},window.memcpy=function(r,l,u,c){var a=l,o=u,h=c;return o<0&&(h+=o,a-=o,o=0),a<0&&(h+=a,o-=a,a=0),h>0&&r.copyWithin(a,o,h),l}}),"./src/rendering/blendPattern.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(c){n(this,u),this.mesh_width=c.mesh_width,this.mesh_height=c.mesh_height,this.aspectx=c.aspectx,this.aspecty=c.aspecty,this.vertInfoA=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.vertInfoC=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)),this.createBlendPattern()}return r(u,[{key:"updateGlobals",value:function(a){var o=this.mesh_width,h=this.mesh_height;this.mesh_width=a.mesh_width,this.mesh_height=a.mesh_height,this.aspectx=a.aspectx,this.aspecty=a.aspecty,(this.mesh_width!==o||this.mesh_height!==h)&&(this.vertInfoA=u.resizeMatrixValues(this.vertInfoA,o,h,this.mesh_width,this.mesh_height),this.vertInfoC=u.resizeMatrixValues(this.vertInfoC,o,h,this.mesh_width,this.mesh_height))}},{key:"genPlasma",value:function(a,o,h,f,p){var m=Math.floor((a+o)/2),v=Math.floor((h+f)/2),g=this.vertInfoC[h*(this.mesh_width+1)+a],d=this.vertInfoC[h*(this.mesh_width+1)+o],x=this.vertInfoC[f*(this.mesh_width+1)+a],E=this.vertInfoC[f*(this.mesh_width+1)+o];f-h>=2&&(a===0&&(this.vertInfoC[v*(this.mesh_width+1)+a]=.5*(g+x)+(Math.random()*2-1)*p*this.aspecty),this.vertInfoC[v*(this.mesh_width+1)+o]=.5*(d+E)+(Math.random()*2-1)*p*this.aspecty),o-a>=2&&(h===0&&(this.vertInfoC[h*(this.mesh_width+1)+m]=.5*(g+d)+(Math.random()*2-1)*p*this.aspectx),this.vertInfoC[f*(this.mesh_width+1)+m]=.5*(x+E)+(Math.random()*2-1)*p*this.aspectx),f-h>=2&&o-a>=2&&(g=this.vertInfoC[v*(this.mesh_width+1)+a],d=this.vertInfoC[v*(this.mesh_width+1)+o],x=this.vertInfoC[h*(this.mesh_width+1)+m],E=this.vertInfoC[f*(this.mesh_width+1)+m],this.vertInfoC[v*(this.mesh_width+1)+m]=.25*(x+E+g+d)+(Math.random()*2-1)*p,this.genPlasma(a,m,h,v,p*.5),this.genPlasma(m,o,h,v,p*.5),this.genPlasma(a,m,v,f,p*.5),this.genPlasma(m,o,v,f,p*.5))}},{key:"createBlendPattern",value:function(){var a=1+Math.floor(Math.random()*3);if(a===0)for(var o=0,h=0;h<=this.mesh_height;h++)for(var f=0;f<=this.mesh_width;f++)this.vertInfoA[o]=1,this.vertInfoC[o]=0,o+=1;else if(a===1)for(var p=Math.random()*6.28,m=Math.cos(p),v=Math.sin(p),g=.1+.2*Math.random(),d=1/g,x=0,E=0;E<=this.mesh_height;E++)for(var y=E/this.mesh_height*this.aspecty,M=0;M<=this.mesh_width;M++){var A=M/this.mesh_width*this.aspectx,_=(A-.5)*m+(y-.5)*v+.5;_=(_-.5)/Math.sqrt(2)+.5,this.vertInfoA[x]=d*(1+g),this.vertInfoC[x]=-d+d*_,x+=1}else if(a===2){var S=.12+.13*Math.random(),D=1/S;this.vertInfoC[0]=Math.random(),this.vertInfoC[this.mesh_width]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)]=Math.random(),this.vertInfoC[this.mesh_height*(this.mesh_width+1)+this.mesh_width]=Math.random(),this.genPlasma(0,this.mesh_width,0,this.mesh_height,.25);for(var R=this.vertInfoC[0],I=this.vertInfoC[0],L=0,T=0;T<=this.mesh_height;T++)for(var P=0;P<=this.mesh_width;P++)R>this.vertInfoC[L]&&(R=this.vertInfoC[L]),I<this.vertInfoC[L]&&(I=this.vertInfoC[L]),L+=1;var U=1/(I-R);L=0;for(var O=0;O<=this.mesh_height;O++)for(var N=0;N<=this.mesh_width;N++){var H=(this.vertInfoC[L]-R)*U;this.vertInfoA[L]=D*(1+S),this.vertInfoC[L]=-D+D*H,L+=1}}else if(a===3)for(var F=.02+.14*Math.random()+.34*Math.random(),W=1/F,at=Math.floor(Math.random()*2)*2-1,lt=0,Z=0;Z<=this.mesh_height;Z++)for(var k=(Z/this.mesh_height-.5)*this.aspecty,Q=0;Q<=this.mesh_width;Q++){var et=(Q/this.mesh_width-.5)*this.aspectx,ht=Math.sqrt(et*et+k*k)*1.41421;at===-1&&(ht=1-ht),this.vertInfoA[lt]=W*(1+F),this.vertInfoC[lt]=-W+W*ht,lt+=1}}}],[{key:"resizeMatrixValues",value:function(a,o,h,f,p){for(var m=new Float32Array((f+1)*(p+1)),v=0,g=0;g<p+1;g++)for(var d=0;d<f+1;d++){var x=d/p,E=g/f;x*=o+1,E*=h+1,x=Math.clamp(x,0,o-1),E=Math.clamp(E,0,h-1);var y=Math.floor(x),M=Math.floor(E),A=x-y,_=E-M,S=a[M*(o+1)+y],D=a[M*(o+1)+(y+1)],R=a[(M+1)*(o+1)+y],I=a[(M+1)*(o+1)+(y+1)];m[v]=S*(1-A)*(1-_)+D*A*(1-_)+R*(1-A)*_+I*A*_,v+=1}return m}}]),u})()}),"./src/rendering/motionVectors/motionVectors.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.maxX=64,this.maxY=48,this.positions=new Float32Array(this.maxX*this.maxY*2*3),this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.positionVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color")}},{key:"getMotionDir",value:function(o,h,f){var p=Math.floor(f*this.mesh_height),m=f*this.mesh_height-p,v=Math.floor(h*this.mesh_width),g=h*this.mesh_width-v,d=v+1,x=p+1,E=this.mesh_width+1,y,M;return y=o[(p*E+v)*2+0]*(1-g)*(1-m),M=o[(p*E+v)*2+1]*(1-g)*(1-m),y+=o[(p*E+d)*2+0]*g*(1-m),M+=o[(p*E+d)*2+1]*g*(1-m),y+=o[(x*E+v)*2+0]*(1-g)*m,M+=o[(x*E+v)*2+1]*(1-g)*m,y+=o[(x*E+d)*2+0]*g*m,M+=o[(x*E+d)*2+1]*g*m,[y,1-M]}},{key:"generateMotionVectors",value:function(o,h){var f=o.mv_a,p=Math.floor(o.mv_x),m=Math.floor(o.mv_y);if(f>.001&&p>0&&m>0){var v=o.mv_x-p,g=o.mv_y-m;p>this.maxX&&(p=this.maxX,v=0),m>this.maxY&&(m=this.maxY,g=0);var d=o.mv_dx,x=o.mv_dy,E=o.mv_l,y=1/this.texsizeX;this.numVecVerts=0;for(var M=0;M<m;M++){var A=(M+.25)/(m+g+.25-1);if(A-=x,A>1e-4&&A<.9999)for(var _=0;_<p;_++){var S=(_+.25)/(p+v+.25-1);if(S+=d,S>1e-4&&S<.9999){var D=this.getMotionDir(h,S,A),R=D[0],I=D[1],L=R-S,T=I-A;L*=E,T*=E;var P=Math.sqrt(L*L+T*T);P<y&&P>1e-8?(P=y/P,L*=P,T*=P):(L=y,L=y),R=S+L,I=A+T;var U=2*S-1,O=2*A-1,N=2*R-1,H=2*I-1;this.positions[this.numVecVerts*3+0]=U,this.positions[this.numVecVerts*3+1]=O,this.positions[this.numVecVerts*3+2]=0,this.positions[(this.numVecVerts+1)*3+0]=N,this.positions[(this.numVecVerts+1)*3+1]=H,this.positions[(this.numVecVerts+1)*3+2]=0,this.numVecVerts+=2}}}if(this.numVecVerts>0)return this.color=[o.mv_r,o.mv_g,o.mv_b,f],!0}return!1}},{key:"drawMotionVectors",value:function(o,h){this.generateMotionVectors(o,h)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color),this.gl.lineWidth(1),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.LINES,0,this.numVecVerts))}}]),c})()}),"./src/rendering/renderer.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return R});var n=e("./src/audio/audioLevels.js"),s=e("./src/blankPreset.js"),r=e.n(s),l=e("./src/equations/presetEquationRunner.js"),u=e("./src/rendering/waves/basicWaveform.js"),c=e("./src/rendering/waves/customWaveform.js"),a=e("./src/rendering/shapes/customShape.js"),o=e("./src/rendering/sprites/border.js"),h=e("./src/rendering/sprites/darkenCenter.js"),f=e("./src/rendering/motionVectors/motionVectors.js"),p=e("./src/rendering/shaders/warp.js"),m=e("./src/rendering/shaders/comp.js"),v=e("./src/rendering/shaders/output.js"),g=e("./src/rendering/shaders/resample.js"),d=e("./src/rendering/shaders/blur/blur.js"),x=e("./src/noise/noise.js"),E=e("./src/image/imageTextures.js"),y=e("./src/rendering/text/titleText.js"),M=e("./src/rendering/blendPattern.js"),A=e("./src/utils.js");function _(I,L){if(!(I instanceof L))throw new TypeError("Cannot call a class as a function")}function S(I,L){for(var T=0;T<L.length;T++){var P=L[T];P.enumerable=P.enumerable||!1,P.configurable=!0,"value"in P&&(P.writable=!0),Object.defineProperty(I,P.key,P)}}function D(I,L,T){return L&&S(I.prototype,L),T&&S(I,T),I}var R=(function(){function I(L,T,P){_(this,I),this.gl=L,this.audio=T,this.frameNum=0,this.fps=30,this.time=0,this.presetTime=0,this.lastTime=performance.now(),this.timeHist=[0],this.timeHistMax=120,this.blending=!1,this.blendStartTime=0,this.blendProgress=0,this.blendDuration=0,this.width=P.width||1200,this.height=P.height||900,this.mesh_width=P.meshWidth||48,this.mesh_height=P.meshHeight||36,this.pixelRatio=P.pixelRatio||window.devicePixelRatio||1,this.textureRatio=P.textureRatio||1,this.outputFXAA=P.outputFXAA||!1,this.texsizeX=this.width*this.pixelRatio*this.textureRatio,this.texsizeY=this.height*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.qs=A.default.range(1,33).map(function(N){return"q".concat(N)}),this.ts=A.default.range(1,9).map(function(N){return"t".concat(N)}),this.regs=A.default.range(0,100).map(function(N){return N<10?"reg0".concat(N):"reg".concat(N)}),this.blurRatios=[[.5,.25],[.125,.125],[.0625,.0625]],this.audioLevels=new n.default(this.audio),this.prevFrameBuffer=this.gl.createFramebuffer(),this.targetFrameBuffer=this.gl.createFramebuffer(),this.prevTexture=this.gl.createTexture(),this.targetTexture=this.gl.createTexture(),this.compFrameBuffer=this.gl.createFramebuffer(),this.compTexture=this.gl.createTexture(),this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.targetFrameBuffer,this.targetTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture);var U={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.noise=new x.default(L),this.image=new E.default(L),this.warpShader=new p.default(L,this.noise,this.image,U),this.compShader=new m.default(L,this.noise,this.image,U),this.outputShader=new v.default(L,U),this.prevWarpShader=new p.default(L,this.noise,this.image,U),this.prevCompShader=new m.default(L,this.noise,this.image,U),this.numBlurPasses=0,this.blurShader1=new d.default(0,this.blurRatios,L,U),this.blurShader2=new d.default(1,this.blurRatios,L,U),this.blurShader3=new d.default(2,this.blurRatios,L,U),this.blurTexture1=this.blurShader1.blurVerticalTexture,this.blurTexture2=this.blurShader2.blurVerticalTexture,this.blurTexture3=this.blurShader3.blurVerticalTexture,this.basicWaveform=new u.default(L,U),this.customWaveforms=A.default.range(4).map(function(N){return new c.default(N,L,U)}),this.customShapes=A.default.range(4).map(function(N){return new a.default(N,L,U)}),this.prevCustomWaveforms=A.default.range(4).map(function(N){return new c.default(N,L,U)}),this.prevCustomShapes=A.default.range(4).map(function(N){return new a.default(N,L,U)}),this.darkenCenter=new h.default(L,U),this.innerBorder=new o.default(L,U),this.outerBorder=new o.default(L,U),this.motionVectors=new f.default(L,U),this.titleText=new y.default(L,U),this.blendPattern=new M.default(U),this.resampleShader=new g.default(L),this.supertext={startTime:-1},this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4),this.gl.clearColor(0,0,0,1),this.blankPreset=r.a;var O={frame:0,time:0,fps:45,bass:1,bass_att:1,mid:1,mid_att:1,treb:1,treb_att:1};this.preset=r.a,this.prevPreset=this.preset,this.presetEquationRunner=new l.default(this.preset,O,U),this.prevPresetEquationRunner=new l.default(this.prevPreset,O,U),this.regVars=this.presetEquationRunner.mdVSRegs}return D(I,[{key:"loadPreset",value:function(T,P){this.blendPattern.createBlendPattern(),this.blending=!0,this.blendStartTime=this.time,this.blendDuration=P,this.blendProgress=0,this.prevPresetEquationRunner=this.presetEquationRunner,this.prevPreset=this.preset,this.preset=T,this.preset.baseVals.old_wave_mode=this.prevPreset.baseVals.wave_mode,this.presetTime=this.time;var U={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att},O={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner=new l.default(this.preset,U,O),this.regVars=this.presetEquationRunner.mdVSRegs;var N=this.prevWarpShader;this.prevWarpShader=this.warpShader,this.warpShader=N;var H=this.prevCompShader;this.prevCompShader=this.compShader,this.compShader=H;var F=this.preset.warp.trim(),W=this.preset.comp.trim();this.warpShader.updateShader(F),this.compShader.updateShader(W),F.length===0?this.numBlurPasses=0:this.numBlurPasses=I.getHighestBlur(F),W.length!==0&&(this.numBlurPasses=Math.max(this.numBlurPasses,I.getHighestBlur(W)))}},{key:"loadExtraImages",value:function(T){this.image.loadExtraImages(T)}},{key:"setRendererSize",value:function(T,P,U){var O=this.texsizeX,N=this.texsizeY;if(this.width=T,this.height=P,this.mesh_width=U.meshWidth||this.mesh_width,this.mesh_height=U.meshHeight||this.mesh_height,this.pixelRatio=U.pixelRatio||this.pixelRatio,this.textureRatio=U.textureRatio||this.textureRatio,this.texsizeX=T*this.pixelRatio*this.textureRatio,this.texsizeY=P*this.pixelRatio*this.textureRatio,this.aspectx=this.texsizeY>this.texsizeX?this.texsizeX/this.texsizeY:1,this.aspecty=this.texsizeX>this.texsizeY?this.texsizeY/this.texsizeX:1,this.texsizeX!==O||this.texsizeY!==N){var H=this.gl.createTexture();this.bindFrameBufferTexture(this.targetFrameBuffer,H),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.resampleShader.renderQuadTexture(this.targetTexture),this.targetTexture=H,this.bindFrameBufferTexture(this.prevFrameBuffer,this.prevTexture),this.bindFrameBufferTexture(this.compFrameBuffer,this.compTexture)}this.updateGlobals(),this.frameNum>0&&this.renderToScreen()}},{key:"setInternalMeshSize",value:function(T,P){this.mesh_width=T,this.mesh_height=P,this.updateGlobals()}},{key:"setOutputAA",value:function(T){this.outputFXAA=T}},{key:"updateGlobals",value:function(){var T={pixelRatio:this.pixelRatio,textureRatio:this.textureRatio,texsizeX:this.texsizeX,texsizeY:this.texsizeY,mesh_width:this.mesh_width,mesh_height:this.mesh_height,aspectx:this.aspectx,aspecty:this.aspecty};this.presetEquationRunner.updateGlobals(T),this.prevPresetEquationRunner.updateGlobals(T),this.warpShader.updateGlobals(T),this.prevWarpShader.updateGlobals(T),this.compShader.updateGlobals(T),this.prevCompShader.updateGlobals(T),this.outputShader.updateGlobals(T),this.blurShader1.updateGlobals(T),this.blurShader2.updateGlobals(T),this.blurShader3.updateGlobals(T),this.basicWaveform.updateGlobals(T),this.customWaveforms.forEach(function(P){return P.updateGlobals(T)}),this.customShapes.forEach(function(P){return P.updateGlobals(T)}),this.prevCustomWaveforms.forEach(function(P){return P.updateGlobals(T)}),this.prevCustomShapes.forEach(function(P){return P.updateGlobals(T)}),this.darkenCenter.updateGlobals(T),this.innerBorder.updateGlobals(T),this.outerBorder.updateGlobals(T),this.motionVectors.updateGlobals(T),this.titleText.updateGlobals(T),this.blendPattern.updateGlobals(T),this.warpUVs=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*2),this.warpColor=new Float32Array((this.mesh_width+1)*(this.mesh_height+1)*4)}},{key:"calcTimeAndFPS",value:function(T){var P;if(T)P=T;else{var U=performance.now();P=(U-this.lastTime)/1e3,(P>1||P<0||this.frame<2)&&(P=1/30),this.lastTime=U}this.time+=1/this.fps,this.blending&&(this.blendProgress=(this.time-this.blendStartTime)/this.blendDuration,this.blendProgress>1&&(this.blending=!1));var O=this.timeHist[this.timeHist.length-1]+P;this.timeHist.push(O),this.timeHist.length>this.timeHistMax&&this.timeHist.shift();var N=this.timeHist.length/(O-this.timeHist[0]);if(Math.abs(N-this.fps)>3&&this.frame>this.timeHistMax)this.fps=N;else{var H=.93;this.fps=H*this.fps+(1-H)*N}}},{key:"runPixelEquations",value:function(T,P,U,O){for(var N=this.mesh_width,H=this.mesh_height,F=N+1,W=H+1,at=this.time*P.warpanimspeed,lt=1/P.warpscale,Z=11.68+4*Math.cos(at*1.413+10),k=8.77+3*Math.cos(at*1.113+7),Q=10.54+3*Math.cos(at*1.233+3),et=11.49+4*Math.cos(at*.933+5),ht=0/this.texsizeX,ot=0/this.texsizeY,pt=this.aspectx,Lt=this.aspecty,st=A.default.cloneVars(P),bt=0,Nt=0,Dt=0;Dt<W;Dt++)for(var Jt=0;Jt<F;Jt++){var Ft=Jt/N*2-1,$t=Dt/H*2-1,Yt=Math.sqrt(Ft*Ft*pt*pt+$t*$t*Lt*Lt);if(U){var ye=void 0;Dt===H/2&&Jt===N/2?ye=0:ye=A.default.atan2($t*Lt,Ft*pt),st.x=Ft*.5*pt+.5,st.y=$t*-.5*Lt+.5,st.rad=Yt,st.ang=ye,st.zoom=P.zoom,st.zoomexp=P.zoomexp,st.rot=P.rot,st.warp=P.warp,st.cx=P.cx,st.cy=P.cy,st.dx=P.dx,st.dy=P.dy,st.sx=P.sx,st.sy=P.sy,st=T.pixel_eqs(st)}var jt=st.warp,de=st.zoom,ce=st.zoomexp,ve=st.cx,G=st.cy,Ee=st.sx,le=st.sy,se=st.dx,ft=st.dy,re=st.rot,It=Math.pow(de,Math.pow(ce,Yt*2-1)),Et=1/It,C=Ft*.5*pt*Et+.5,b=-$t*.5*Lt*Et+.5;C=(C-ve)/Ee+ve,b=(b-G)/le+G,jt!==0&&(C+=jt*.0035*Math.sin(at*.333+lt*(Ft*Z-$t*et)),b+=jt*.0035*Math.cos(at*.375-lt*(Ft*Q+$t*k)),C+=jt*.0035*Math.cos(at*.753-lt*(Ft*k-$t*Q)),b+=jt*.0035*Math.sin(at*.825+lt*(Ft*Z+$t*et)));var q=C-ve,nt=b-G,tt=Math.cos(re),dt=Math.sin(re);if(C=q*tt-nt*dt+ve,b=q*dt+nt*tt+G,C-=se,b-=ft,C=(C-.5)/pt+.5,b=(b-.5)/Lt+.5,C+=ht,b+=ot,!O)this.warpUVs[bt]=C,this.warpUVs[bt+1]=b,this.warpColor[Nt+0]=1,this.warpColor[Nt+1]=1,this.warpColor[Nt+2]=1,this.warpColor[Nt+3]=1;else{var ut=this.blendPattern.vertInfoA[bt/2]*this.blendProgress+this.blendPattern.vertInfoC[bt/2];ut=Math.clamp(ut,0,1),this.warpUVs[bt]=this.warpUVs[bt]*ut+C*(1-ut),this.warpUVs[bt+1]=this.warpUVs[bt+1]*ut+b*(1-ut),this.warpColor[Nt+0]=1,this.warpColor[Nt+1]=1,this.warpColor[Nt+2]=1,this.warpColor[Nt+3]=ut}bt+=2,Nt+=4}this.mdVSVertex=st}},{key:"bindFrambufferAndSetViewport",value:function(T,P,U){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,T),this.gl.viewport(0,0,P,U)}},{key:"bindFrameBufferTexture",value:function(T,P){if(this.gl.bindTexture(this.gl.TEXTURE_2D,P),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(this.texsizeX*this.texsizeY*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var U=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,U)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,T),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,P,0)}},{key:"render",value:function(){var T=this,P=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},U=P.audioLevels,O=P.elapsedTime;this.calcTimeAndFPS(O),this.frameNum+=1,U?this.audio.updateAudio(U.timeByteArray,U.timeByteArrayL,U.timeByteArrayR):this.audio.sampleAudio(),this.audioLevels.updateAudioLevels(this.fps,this.frameNum);var N={frame:this.frameNum,time:this.time,fps:this.fps,bass:this.audioLevels.bass,bass_att:this.audioLevels.bass_att,mid:this.audioLevels.mid,mid_att:this.audioLevels.mid_att,treb:this.audioLevels.treb,treb_att:this.audioLevels.treb_att,meshx:this.mesh_width,meshy:this.mesh_height,aspectx:this.invAspectx,aspecty:this.invAspecty,pixelsx:this.texsizeX,pixelsy:this.texsizeY},H=Object.assign({},N);H.gmegabuf=this.prevPresetEquationRunner.gmegabuf,N.gmegabuf=this.presetEquationRunner.gmegabuf,Object.assign(N,this.regVars),this.presetEquationRunner.runFrameEquations(N);var F=this.presetEquationRunner.mdVSFrame;this.runPixelEquations(this.presetEquationRunner.preset,F,this.presetEquationRunner.runVertEQs,!1),Object.assign(this.regVars,A.default.pick(this.mdVSVertex,this.regs)),Object.assign(N,this.regVars);var W;this.blending?(this.prevPresetEquationRunner.runFrameEquations(H),this.runPixelEquations(this.prevPresetEquationRunner.preset,this.prevPresetEquationRunner.mdVSFrame,this.prevPresetEquationRunner.runVertEQs,!0),W=I.mixFrameEquations(this.blendProgress,F,this.prevPresetEquationRunner.mdVSFrame)):W=F;var at=this.targetTexture;this.targetTexture=this.prevTexture,this.prevTexture=at;var lt=this.targetFrameBuffer;this.targetFrameBuffer=this.prevFrameBuffer,this.prevFrameBuffer=lt,this.gl.bindTexture(this.gl.TEXTURE_2D,this.prevTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var Z=I.getBlurValues(W),k=Z.blurMins,Q=Z.blurMaxs;this.blending?(this.prevWarpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,k,Q,this.prevPresetEquationRunner.mdVSFrame,this.warpUVs,this.warpColor),this.warpShader.renderQuadTexture(!0,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,k,Q,W,this.warpUVs,this.warpColor)):this.warpShader.renderQuadTexture(!1,this.prevTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,k,Q,F,this.warpUVs,this.warpColor),this.numBlurPasses>0&&(this.blurShader1.renderBlurTexture(this.targetTexture,F,k,Q),this.numBlurPasses>1&&(this.blurShader2.renderBlurTexture(this.blurTexture1,F,k,Q),this.numBlurPasses>2&&this.blurShader3.renderBlurTexture(this.blurTexture2,F,k,Q)),this.bindFrambufferAndSetViewport(this.targetFrameBuffer,this.texsizeX,this.texsizeY)),this.motionVectors.drawMotionVectors(W,this.warpUVs),this.preset.shapes&&this.preset.shapes.length>0&&this.customShapes.forEach(function(pt,Lt){pt.drawCustomShape(T.blending?T.blendProgress:1,N,T.presetEquationRunner,T.preset.shapes[Lt],T.prevTexture)}),this.preset.waves&&this.preset.waves.length>0&&this.customWaveforms.forEach(function(pt,Lt){pt.drawCustomWaveform(T.blending?T.blendProgress:1,T.audio.timeArrayL,T.audio.timeArrayR,T.audio.freqArrayL,T.audio.freqArrayR,N,T.presetEquationRunner,T.preset.waves[Lt])}),this.blending&&(this.prevPreset.shapes&&this.prevPreset.shapes.length>0&&this.prevCustomShapes.forEach(function(pt,Lt){pt.drawCustomShape(1-T.blendProgress,H,T.prevPresetEquationRunner,T.prevPreset.shapes[Lt],T.prevTexture)}),this.prevPreset.waves&&this.prevPreset.waves.length>0&&this.prevCustomWaveforms.forEach(function(pt,Lt){pt.drawCustomWaveform(1-T.blendProgress,T.audio.timeArrayL,T.audio.timeArrayR,T.audio.freqArrayL,T.audio.freqArrayR,H,T.prevPresetEquationRunner,T.prevPreset.waves[Lt])})),this.basicWaveform.drawBasicWaveform(this.blending,this.blendProgress,this.audio.timeArrayL,this.audio.timeArrayR,W),this.darkenCenter.drawDarkenCenter(W);var et=[W.ob_r,W.ob_g,W.ob_b,W.ob_a];this.outerBorder.drawBorder(et,W.ob_size,0);var ht=[W.ib_r,W.ib_g,W.ib_b,W.ib_a];if(this.innerBorder.drawBorder(ht,W.ib_size,W.ob_size),this.supertext.startTime>=0){var ot=(this.time-this.supertext.startTime)/this.supertext.duration;ot>=1&&this.titleText.renderTitle(ot,!0,N)}this.globalVars=N,this.mdVSFrame=F,this.mdVSFrameMixed=W,this.renderToScreen()}},{key:"renderToScreen",value:function(){this.outputFXAA?this.bindFrambufferAndSetViewport(this.compFrameBuffer,this.texsizeX,this.texsizeY):this.bindFrambufferAndSetViewport(null,this.width,this.height),this.gl.clear(this.gl.COLOR_BUFFER_BIT),this.gl.enable(this.gl.BLEND),this.gl.blendEquation(this.gl.FUNC_ADD),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);var T=I.getBlurValues(this.mdVSFrameMixed),P=T.blurMins,U=T.blurMaxs;if(this.blending?(this.prevCompShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,P,U,this.prevPresetEquationRunner.mdVSFrame,this.warpColor),this.compShader.renderQuadTexture(!0,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,P,U,this.mdVSFrameMixed,this.warpColor)):this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,P,U,this.mdVSFrame,this.warpColor),this.supertext.startTime>=0){var O=(this.time-this.supertext.startTime)/this.supertext.duration;this.titleText.renderTitle(O,!1,this.globalVars),O>=1&&(this.supertext.startTime=-1)}this.outputFXAA&&(this.gl.bindTexture(this.gl.TEXTURE_2D,this.compTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(null,this.width,this.height),this.outputShader.renderQuadTexture(this.compTexture))}},{key:"launchSongTitleAnim",value:function(T){this.supertext={startTime:this.time,duration:1.7},this.titleText.generateTitleTexture(T)}},{key:"toDataURL",value:function(){var T=this,P=new Uint8Array(this.texsizeX*this.texsizeY*4),U=this.gl.createFramebuffer(),O=this.gl.createTexture();this.bindFrameBufferTexture(U,O);var N=I.getBlurValues(this.mdVSFrameMixed),H=N.blurMins,F=N.blurMaxs;this.compShader.renderQuadTexture(!1,this.targetTexture,this.blurTexture1,this.blurTexture2,this.blurTexture3,H,F,this.mdVSFrame,this.warpColor),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,P),Array.from({length:this.texsizeY},function(Z,k){return P.slice(k*T.texsizeX*4,(k+1)*T.texsizeX*4)}).forEach(function(Z,k){return P.set(Z,(T.texsizeY-k-1)*T.texsizeX*4)});var W=document.createElement("canvas");W.width=this.texsizeX,W.height=this.texsizeY;var at=W.getContext("2d"),lt=at.createImageData(this.texsizeX,this.texsizeY);return lt.data.set(P),at.putImageData(lt,0,0),this.gl.deleteTexture(O),this.gl.deleteFramebuffer(U),W.toDataURL()}},{key:"warpBufferToDataURL",value:function(){var T=new Uint8Array(this.texsizeX*this.texsizeY*4);this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,this.targetFrameBuffer),this.gl.readPixels(0,0,this.texsizeX,this.texsizeY,this.gl.RGBA,this.gl.UNSIGNED_BYTE,T);var P=document.createElement("canvas");P.width=this.texsizeX,P.height=this.texsizeY;var U=P.getContext("2d"),O=U.createImageData(this.texsizeX,this.texsizeY);return O.data.set(T),U.putImageData(O,0,0),P.toDataURL()}}],[{key:"getHighestBlur",value:function(T){return/sampler_blur3/.test(T)?3:/sampler_blur2/.test(T)?2:/sampler_blur1/.test(T)?1:0}},{key:"mixFrameEquations",value:function(T,P,U){var O=.5-.5*Math.cos(T*Math.PI),N=1-O,H=.5,F=A.default.cloneVars(P);return F.decay=O*P.decay+N*U.decay,F.wave_a=O*P.wave_a+N*U.wave_a,F.wave_r=O*P.wave_r+N*U.wave_r,F.wave_g=O*P.wave_g+N*U.wave_g,F.wave_b=O*P.wave_b+N*U.wave_b,F.wave_x=O*P.wave_x+N*U.wave_x,F.wave_y=O*P.wave_y+N*U.wave_y,F.wave_mystery=O*P.wave_mystery+N*U.wave_mystery,F.ob_size=O*P.ob_size+N*U.ob_size,F.ob_r=O*P.ob_r+N*U.ob_r,F.ob_g=O*P.ob_g+N*U.ob_g,F.ob_b=O*P.ob_b+N*U.ob_b,F.ob_a=O*P.ob_a+N*U.ob_a,F.ib_size=O*P.ib_size+N*U.ib_size,F.ib_r=O*P.ib_r+N*U.ib_r,F.ib_g=O*P.ib_g+N*U.ib_g,F.ib_b=O*P.ib_b+N*U.ib_b,F.ib_a=O*P.ib_a+N*U.ib_a,F.mv_x=O*P.mv_x+N*U.mv_x,F.mv_y=O*P.mv_y+N*U.mv_y,F.mv_dx=O*P.mv_dx+N*U.mv_dx,F.mv_dy=O*P.mv_dy+N*U.mv_dy,F.mv_l=O*P.mv_l+N*U.mv_l,F.mv_r=O*P.mv_r+N*U.mv_r,F.mv_g=O*P.mv_g+N*U.mv_g,F.mv_b=O*P.mv_b+N*U.mv_b,F.mv_a=O*P.mv_a+N*U.mv_a,F.echo_zoom=O*P.echo_zoom+N*U.echo_zoom,F.echo_alpha=O*P.echo_alpha+N*U.echo_alpha,F.echo_orient=O*P.echo_orient+N*U.echo_orient,F.wave_dots=O<H?U.wave_dots:P.wave_dots,F.wave_thick=O<H?U.wave_thick:P.wave_thick,F.additivewave=O<H?U.additivewave:P.additivewave,F.wave_brighten=O<H?U.wave_brighten:P.wave_brighten,F.darken_center=O<H?U.darken_center:P.darken_center,F.gammaadj=O<H?U.gammaadj:P.gammaadj,F.wrap=O<H?U.wrap:P.wrap,F.invert=O<H?U.invert:P.invert,F.brighten=O<H?U.brighten:P.brighten,F.darken=O<H?U.darken:P.darken,F.solarize=O<H?U.brighten:P.solarize,F.b1n=O*P.b1n+N*U.b1n,F.b2n=O*P.b2n+N*U.b2n,F.b3n=O*P.b3n+N*U.b3n,F.b1x=O*P.b1x+N*U.b1x,F.b2x=O*P.b2x+N*U.b2x,F.b3x=O*P.b3x+N*U.b3x,F.b1ed=O*P.b1ed+N*U.b1ed,F}},{key:"getBlurValues",value:function(T){var P=T.b1n,U=T.b2n,O=T.b3n,N=T.b1x,H=T.b2x,F=T.b3x,W=.1;if(N-P<W){var at=(P+N)*.5;P=at-W*.5,N=at-W*.5}if(H=Math.min(N,H),U=Math.max(P,U),H-U<W){var lt=(U+H)*.5;U=lt-W*.5,H=lt-W*.5}if(F=Math.min(H,F),O=Math.max(U,O),F-O<W){var Z=(O+F)*.5;O=Z-W*.5,F=Z-W*.5}return{blurMins:[P,U,O],blurMaxs:[N,H,F]}}}]),I})()}),"./src/rendering/shaders/blur/blur.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/rendering/shaders/blur/blurVertical.js"),s=e("./src/rendering/shaders/blur/blurHorizontal.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){var p=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};r(this,a),this.blurLevel=o,this.blurRatios=h,this.gl=f,this.texsizeX=p.texsizeX,this.texsizeY=p.texsizeY,this.anisoExt=this.gl.getExtension("EXT_texture_filter_anisotropic")||this.gl.getExtension("MOZ_EXT_texture_filter_anisotropic")||this.gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic"),this.blurHorizontalFrameBuffer=this.gl.createFramebuffer(),this.blurVerticalFrameBuffer=this.gl.createFramebuffer(),this.blurHorizontalTexture=this.gl.createTexture(),this.blurVerticalTexture=this.gl.createTexture(),this.setupFrameBufferTextures(),this.blurHorizontal=new s.default(f,this.blurLevel,p),this.blurVertical=new n.default(f,this.blurLevel,p)}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.setupFrameBufferTextures()}},{key:"getTextureSize",value:function(h){var f=Math.max(this.texsizeX*h,16);f=Math.floor((f+3)/16)*16;var p=Math.max(this.texsizeY*h,16);return p=Math.floor((p+3)/4)*4,[f,p]}},{key:"setupFrameBufferTextures",value:function(){var h=this.blurLevel>0?this.blurRatios[this.blurLevel-1]:[1,1],f=this.blurRatios[this.blurLevel],p=this.getTextureSize(h[1]),m=this.getTextureSize(f[0]);this.bindFrameBufferTexture(this.blurHorizontalFrameBuffer,this.blurHorizontalTexture,m);var v=m,g=this.getTextureSize(f[1]);this.bindFrameBufferTexture(this.blurVerticalFrameBuffer,this.blurVerticalTexture,g),this.horizontalTexsizes=[p,m],this.verticalTexsizes=[v,g]}},{key:"bindFrambufferAndSetViewport",value:function(h,f){this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,h),this.gl.viewport(0,0,f[0],f[1])}},{key:"bindFrameBufferTexture",value:function(h,f,p){if(this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,1),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,p[0],p[1],0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,new Uint8Array(p[0]*p[1]*4)),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.anisoExt){var m=this.gl.getParameter(this.anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);this.gl.texParameterf(this.gl.TEXTURE_2D,this.anisoExt.TEXTURE_MAX_ANISOTROPY_EXT,m)}this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,h),this.gl.framebufferTexture2D(this.gl.FRAMEBUFFER,this.gl.COLOR_ATTACHMENT0,this.gl.TEXTURE_2D,f,0)}},{key:"renderBlurTexture",value:function(h,f,p,m){this.bindFrambufferAndSetViewport(this.blurHorizontalFrameBuffer,this.horizontalTexsizes[1]),this.blurHorizontal.renderQuadTexture(h,f,p,m,this.horizontalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurHorizontalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.bindFrambufferAndSetViewport(this.blurVerticalFrameBuffer,this.verticalTexsizes[1]),this.blurVertical.renderQuadTexture(this.blurHorizontalTexture,f,this.verticalTexsizes[0]),this.gl.bindTexture(this.gl.TEXTURE_2D,this.blurVerticalTexture),this.gl.generateMipmap(this.gl.TEXTURE_2D)}}]),a})()}),"./src/rendering/shaders/blur/blurHorizontal.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.blurLevel=o;var h=[4,3.8,3.5,2.9,1.9,1.2,.7,.3],f=h[0]+h[1],p=h[2]+h[3],m=h[4]+h[5],v=h[6]+h[7],g=0+2*h[1]/f,d=2+2*h[3]/p,x=4+2*h[5]/m,E=6+2*h[7]/v;this.ws=new Float32Array([f,p,m,v]),this.ds=new Float32Array([g,d,x,E]),this.wDiv=.5/(f+p+m+v),this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.texsizeLocation=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.ed1Loc=this.gl.getUniformLocation(this.shaderProgram,"ed1"),this.ed2Loc=this.gl.getUniformLocation(this.shaderProgram,"ed2"),this.ed3Loc=this.gl.getUniformLocation(this.shaderProgram,"ed3"),this.wdsLocation=this.gl.getUniformLocation(this.shaderProgram,"wds"),this.wdivLoc=this.gl.getUniformLocation(this.shaderProgram,"wdiv")}},{key:"renderQuadTexture",value:function(o,h,f){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.uniform1i(this.textureLoc,0);var p=this.blurLevel===0?h.b1ed:0;this.gl.uniform4fv(this.texsizeLocation,[f[0],f[1],1/f[0],1/f[1]]),this.gl.uniform1f(this.ed1Loc,1-p),this.gl.uniform1f(this.ed2Loc,p),this.gl.uniform1f(this.ed3Loc,5),this.gl.uniform4fv(this.wdsLocation,this.wds),this.gl.uniform1f(this.wdivLoc,this.wDiv),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/comp.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};s(this,c),this.gl=a,this.noise=o,this.image=h,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.compWidth=32,this.compHeight=24,this.buildPositions(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.compColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),a.samplerParameteri(this.mainSampler,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}return l(c,[{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=this.compWidth,v=this.compHeight,g=m+1,d=v+1,x=o/m,E=h/v,y=[],M=0;M<d;M++)for(var A=M*E-p,_=0;_<g;_++){var S=_*x-f;y.push(S,-A,0)}for(var D=[],R=0;R<v;R++)for(var I=0;I<m;I++){var L=I+g*R,T=I+g*(R+1),P=I+1+g*(R+1),U=I+1+g*R;D.push(L,T,U),D.push(T,P,U)}this.vertices=new Float32Array(y),this.indices=new Uint16Array(D)}},{key:"updateGlobals",value:function(o){this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:"createShader",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",h,f;if(o.length===0)h=`float orient_horiz = mod(echo_orientation, 2.0);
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
                                      }`)),this.gl.compileShader(v),this.gl.attachShader(this.shaderProgram,m),this.gl.attachShader(this.shaderProgram,v),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.compColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aCompColor"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_main"),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fw_main"),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fc_main"),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_main"),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pc_main"),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur1"),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur2"),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur3"),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq"),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_mq"),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_hq"),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq_lite"),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_noise_lq"),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_lq"),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_hq"),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,"time"),this.gammaAdjLoc=this.gl.getUniformLocation(this.shaderProgram,"gammaAdj"),this.echoZoomLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_zoom"),this.echoAlphaLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_alpha"),this.echoOrientationLoc=this.gl.getUniformLocation(this.shaderProgram,"echo_orientation"),this.invertLoc=this.gl.getUniformLocation(this.shaderProgram,"invert"),this.brightenLoc=this.gl.getUniformLocation(this.shaderProgram,"brighten"),this.darkenLoc=this.gl.getUniformLocation(this.shaderProgram,"darken"),this.solarizeLoc=this.gl.getUniformLocation(this.shaderProgram,"solarize"),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq"),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_mq"),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_hq"),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq_lite"),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_lq"),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_hq"),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,"resolution"),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,"aspect"),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,"bass"),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,"mid"),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,"treb"),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,"vol"),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,"bass_att"),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,"mid_att"),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,"treb_att"),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,"vol_att"),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,"frame"),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,"fps"),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_min"),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_max"),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_min"),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_max"),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_min"),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_max"),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,"scale1"),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,"scale2"),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,"scale3"),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,"bias1"),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,"bias2"),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,"bias3"),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_preset"),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_frame"),this.fShaderLoc=this.gl.getUniformLocation(this.shaderProgram,"fShader"),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,"_qa"),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,"_qb"),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,"_qc"),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,"_qd"),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,"_qe"),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,"_qf"),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,"_qg"),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,"_qh"),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_cos"),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_cos"),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_sin"),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_sin");for(var g=0;g<this.userTextures.length;g++){var d=this.userTextures[g];d.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_".concat(d.sampler))}}},{key:"updateShader",value:function(o){this.createShader(o)}},{key:"bindBlurVals",value:function(o,h){var f=o[0],p=o[1],m=o[2],v=h[0],g=h[1],d=h[2],x=v-f,E=f,y=g-p,M=p,A=d-m,_=m;this.gl.uniform1f(this.blur1MinLoc,f),this.gl.uniform1f(this.blur1MaxLoc,v),this.gl.uniform1f(this.blur2MinLoc,p),this.gl.uniform1f(this.blur2MaxLoc,g),this.gl.uniform1f(this.blur3MinLoc,m),this.gl.uniform1f(this.blur3MaxLoc,d),this.gl.uniform1f(this.scale1Loc,x),this.gl.uniform1f(this.scale2Loc,y),this.gl.uniform1f(this.scale3Loc,A),this.gl.uniform1f(this.bias1Loc,E),this.gl.uniform1f(this.bias2Loc,M),this.gl.uniform1f(this.bias3Loc,_)}},{key:"generateCompColors",value:function(o,h,f){for(var p=c.generateHueBase(h),m=this.compWidth+1,v=this.compHeight+1,g=new Float32Array(m*v*4),d=0,x=0;x<v;x++)for(var E=0;E<m;E++){for(var y=E/this.compWidth,M=x/this.compHeight,A=[1,1,1],_=0;_<3;_++)A[_]=p[0+_]*y*M+p[3+_]*(1-y)*M+p[6+_]*y*(1-M)+p[9+_]*(1-y)*(1-M);var S=1;if(o){y*=this.mesh_width+1,M*=this.mesh_height+1,y=Math.clamp(y,0,this.mesh_width-1),M=Math.clamp(M,0,this.mesh_height-1);var D=Math.floor(y),R=Math.floor(M),I=y-D,L=M-R,T=f[(R*(this.mesh_width+1)+D)*4+3],P=f[(R*(this.mesh_width+1)+(D+1))*4+3],U=f[((R+1)*(this.mesh_width+1)+D)*4+3],O=f[((R+1)*(this.mesh_width+1)+(D+1))*4+3];S=T*(1-I)*(1-L)+P*I*(1-L)+U*(1-I)*L+O*I*L}g[d+0]=A[0],g[d+1]=A[1],g[d+2]=A[2],g[d+3]=S,d+=4}return g}},{key:"renderQuadTexture",value:function(o,h,f,p,m,v,g,d,x){var E=this.generateCompColors(o,d,x);this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.compColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,E,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.compColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.compColorLocation);var y=d.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,y),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,y),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,p),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,m),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var M=0;M<this.userTextures.length;M++){var A=this.userTextures[M];this.gl.activeTexture(this.gl.TEXTURE15+M),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(A.sampler)),this.gl.uniform1i(A.textureLoc,15+M)}this.gl.uniform1f(this.timeLoc,d.time),this.gl.uniform1f(this.gammaAdjLoc,d.gammaadj),this.gl.uniform1f(this.echoZoomLoc,d.echo_zoom),this.gl.uniform1f(this.echoAlphaLoc,d.echo_alpha),this.gl.uniform1f(this.echoOrientationLoc,d.echo_orient),this.gl.uniform1i(this.invertLoc,d.invert),this.gl.uniform1i(this.brightenLoc,d.brighten),this.gl.uniform1i(this.darkenLoc,d.darken),this.gl.uniform1i(this.solarizeLoc,d.solarize),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,new Float32Array([this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY])),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,d.bass),this.gl.uniform1f(this.midLoc,d.mid),this.gl.uniform1f(this.trebLoc,d.treb),this.gl.uniform1f(this.volLoc,(d.bass+d.mid+d.treb)/3),this.gl.uniform1f(this.bassAttLoc,d.bass_att),this.gl.uniform1f(this.midAttLoc,d.mid_att),this.gl.uniform1f(this.trebAttLoc,d.treb_att),this.gl.uniform1f(this.volAttLoc,(d.bass_att+d.mid_att+d.treb_att)/3),this.gl.uniform1f(this.frameLoc,d.frame),this.gl.uniform1f(this.fpsLoc,d.fps),this.gl.uniform4fv(this.randPresetLoc,d.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform1f(this.fShaderLoc,d.fshader),this.gl.uniform4fv(this.qaLoc,new Float32Array([d.q1||0,d.q2||0,d.q3||0,d.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([d.q5||0,d.q6||0,d.q7||0,d.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([d.q9||0,d.q10||0,d.q11||0,d.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([d.q13||0,d.q14||0,d.q15||0,d.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([d.q17||0,d.q18||0,d.q19||0,d.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([d.q21||0,d.q22||0,d.q23||0,d.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([d.q25||0,d.q26||0,d.q27||0,d.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([d.q29||0,d.q30||0,d.q31||0,d.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(d.time*.005),.5+.5*Math.cos(d.time*.008),.5+.5*Math.cos(d.time*.013),.5+.5*Math.cos(d.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(d.time*.3),.5+.5*Math.cos(d.time*1.3),.5+.5*Math.cos(d.time*5),.5+.5*Math.cos(d.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(d.time*.005),.5+.5*Math.sin(d.time*.008),.5+.5*Math.sin(d.time*.013),.5+.5*Math.sin(d.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(d.time*.3),.5+.5*Math.sin(d.time*1.3),.5+.5*Math.sin(d.time*5),.5+.5*Math.sin(d.time*20)]),this.bindBlurVals(v,g),o?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),o||this.gl.enable(this.gl.BLEND)}}],[{key:"generateHueBase",value:function(o){for(var h=new Float32Array([1,1,1,1,1,1,1,1,1,1,1,1]),f=0;f<4;f++){h[f*3+0]=.6+.3*Math.sin(o.time*30*.0143+3+f*21+o.rand_start[3]),h[f*3+1]=.6+.3*Math.sin(o.time*30*.0107+1+f*13+o.rand_start[1]),h[f*3+2]=.6+.3*Math.sin(o.time*30*.0129+6+f*9+o.rand_start[2]);for(var p=Math.max(h[f*3],h[f*3+1],h[f*3+2]),m=0;m<3;m++)h[f*3+m]=h[f*3+m]/p,h[f*3+m]=.5+.5*h[f*3+m]}return h}}]),c})()}),"./src/rendering/shaders/output.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.textureRatio=o.textureRatio,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.positions=new Float32Array([-1,-1,1,-1,-1,1,1,1]),this.vertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.useFXAA()?this.createFXAAShader():this.createShader()}return l(c,[{key:"useFXAA",value:function(){return this.textureRatio<=1}},{key:"updateGlobals",value:function(o){this.textureRatio=o.textureRatio,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.gl.deleteProgram(this.shaderProgram),this.useFXAA()?this.createFXAAShader():this.createShader()}},{key:"createFXAAShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture")}},{key:"renderQuadTexture",value:function(o){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,o),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.uniform1i(this.textureLoc,0),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4)}}]),c})()}),"./src/rendering/shaders/shaderUtils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});function n(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function s(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function r(a,o,h){return o&&s(a.prototype,o),h&&s(a,h),a}var l=/uniform sampler2D sampler_(?:.+?);/g,u=/uniform sampler2D sampler_(.+?);/,c=(function(){function a(){n(this,a)}return r(a,null,[{key:"getShaderParts",value:function(h){var f=h.indexOf("shader_body");if(h&&f>-1){var p=h.substring(0,f),m=h.substring(f),v=m.indexOf("{"),g=m.lastIndexOf("}"),d=m.substring(v+1,g);return[p,d]}return["",h]}},{key:"getFragmentFloatPrecision",value:function(h){return h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.HIGH_FLOAT).precision>0?"highp":h.getShaderPrecisionFormat(h.FRAGMENT_SHADER,h.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}},{key:"getUserSamplers",value:function(h){var f=[],p=h.match(l);if(p&&p.length>0)for(var m=0;m<p.length;m++){var v=p[m].match(u);if(v&&v.length>0){var g=v[1];f.push({sampler:g})}}return f}}]),a})()}),"./src/rendering/shaders/warp.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o,h){var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{};s(this,c),this.gl=a,this.noise=o,this.image=h,this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.warpUvVertexBuf=this.gl.createBuffer(),this.warpColorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.mainSampler=this.gl.createSampler(),this.mainSamplerFW=this.gl.createSampler(),this.mainSamplerFC=this.gl.createSampler(),this.mainSamplerPW=this.gl.createSampler(),this.mainSamplerPC=this.gl.createSampler(),a.samplerParameteri(this.mainSampler,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSampler,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerFW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_MAG_FILTER,a.LINEAR),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerFC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_S,a.REPEAT),a.samplerParameteri(this.mainSamplerPW,a.TEXTURE_WRAP_T,a.REPEAT),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MIN_FILTER,a.NEAREST_MIPMAP_NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_MAG_FILTER,a.NEAREST),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.samplerParameteri(this.mainSamplerPC,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}return l(c,[{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=this.mesh_width,v=this.mesh_height,g=m+1,d=v+1,x=o/m,E=h/v,y=[],M=0;M<d;M++)for(var A=M*E-p,_=0;_<g;_++){var S=_*x-f;y.push(S,-A,0)}for(var D=[],R=0;R<v;R++)for(var I=0;I<m;I++){var L=I+g*R,T=I+g*(R+1),P=I+1+g*(R+1),U=I+1+g*R;D.push(L,T,U),D.push(T,P,U)}this.vertices=new Float32Array(y),this.indices=new Uint16Array(D)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.mesh_width=o.mesh_width,this.mesh_height=o.mesh_height,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions()}},{key:"createShader",value:function(){var o=arguments.length>0&&arguments[0]!==void 0?arguments[0]:"",h,f;if(o.length===0)h="ret = texture(sampler_main, uv).rgb * decay;",f="";else{var p=n.default.getShaderParts(o);f=p[0],h=p[1]}h=h.replace(/texture2D/g,"texture"),h=h.replace(/texture3D/g,"texture"),this.userTextures=n.default.getUserSamplers(f),this.shaderProgram=this.gl.createProgram();var m=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(m,`#version 300 es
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
                                      }`)),this.gl.compileShader(v),this.gl.attachShader(this.shaderProgram,m),this.gl.attachShader(this.shaderProgram,v),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.warpUvLocation=this.gl.getAttribLocation(this.shaderProgram,"aWarpUv"),this.warpColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aWarpColor"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_main"),this.textureFWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fw_main"),this.textureFCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_fc_main"),this.texturePWLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_main"),this.texturePCLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pc_main"),this.blurTexture1Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur1"),this.blurTexture2Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur2"),this.blurTexture3Loc=this.gl.getUniformLocation(this.shaderProgram,"sampler_blur3"),this.noiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq"),this.noiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_mq"),this.noiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_hq"),this.noiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noise_lq_lite"),this.noisePointLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_pw_noise_lq"),this.noiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_lq"),this.noiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_noisevol_hq"),this.decayLoc=this.gl.getUniformLocation(this.shaderProgram,"decay"),this.texsizeLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize"),this.texsizeNoiseLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq"),this.texsizeNoiseMQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_mq"),this.texsizeNoiseHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_hq"),this.texsizeNoiseLQLiteLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noise_lq_lite"),this.texsizeNoiseVolLQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_lq"),this.texsizeNoiseVolHQLoc=this.gl.getUniformLocation(this.shaderProgram,"texsize_noisevol_hq"),this.resolutionLoc=this.gl.getUniformLocation(this.shaderProgram,"resolution"),this.aspectLoc=this.gl.getUniformLocation(this.shaderProgram,"aspect"),this.bassLoc=this.gl.getUniformLocation(this.shaderProgram,"bass"),this.midLoc=this.gl.getUniformLocation(this.shaderProgram,"mid"),this.trebLoc=this.gl.getUniformLocation(this.shaderProgram,"treb"),this.volLoc=this.gl.getUniformLocation(this.shaderProgram,"vol"),this.bassAttLoc=this.gl.getUniformLocation(this.shaderProgram,"bass_att"),this.midAttLoc=this.gl.getUniformLocation(this.shaderProgram,"mid_att"),this.trebAttLoc=this.gl.getUniformLocation(this.shaderProgram,"treb_att"),this.volAttLoc=this.gl.getUniformLocation(this.shaderProgram,"vol_att"),this.timeLoc=this.gl.getUniformLocation(this.shaderProgram,"time"),this.frameLoc=this.gl.getUniformLocation(this.shaderProgram,"frame"),this.fpsLoc=this.gl.getUniformLocation(this.shaderProgram,"fps"),this.blur1MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_min"),this.blur1MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur1_max"),this.blur2MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_min"),this.blur2MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur2_max"),this.blur3MinLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_min"),this.blur3MaxLoc=this.gl.getUniformLocation(this.shaderProgram,"blur3_max"),this.scale1Loc=this.gl.getUniformLocation(this.shaderProgram,"scale1"),this.scale2Loc=this.gl.getUniformLocation(this.shaderProgram,"scale2"),this.scale3Loc=this.gl.getUniformLocation(this.shaderProgram,"scale3"),this.bias1Loc=this.gl.getUniformLocation(this.shaderProgram,"bias1"),this.bias2Loc=this.gl.getUniformLocation(this.shaderProgram,"bias2"),this.bias3Loc=this.gl.getUniformLocation(this.shaderProgram,"bias3"),this.randPresetLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_preset"),this.randFrameLoc=this.gl.getUniformLocation(this.shaderProgram,"rand_frame"),this.qaLoc=this.gl.getUniformLocation(this.shaderProgram,"_qa"),this.qbLoc=this.gl.getUniformLocation(this.shaderProgram,"_qb"),this.qcLoc=this.gl.getUniformLocation(this.shaderProgram,"_qc"),this.qdLoc=this.gl.getUniformLocation(this.shaderProgram,"_qd"),this.qeLoc=this.gl.getUniformLocation(this.shaderProgram,"_qe"),this.qfLoc=this.gl.getUniformLocation(this.shaderProgram,"_qf"),this.qgLoc=this.gl.getUniformLocation(this.shaderProgram,"_qg"),this.qhLoc=this.gl.getUniformLocation(this.shaderProgram,"_qh"),this.slowRoamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_cos"),this.roamCosLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_cos"),this.slowRoamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"slow_roam_sin"),this.roamSinLoc=this.gl.getUniformLocation(this.shaderProgram,"roam_sin");for(var g=0;g<this.userTextures.length;g++){var d=this.userTextures[g];d.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"sampler_".concat(d.sampler))}}},{key:"updateShader",value:function(o){this.createShader(o)}},{key:"bindBlurVals",value:function(o,h){var f=o[0],p=o[1],m=o[2],v=h[0],g=h[1],d=h[2],x=v-f,E=f,y=g-p,M=p,A=d-m,_=m;this.gl.uniform1f(this.blur1MinLoc,f),this.gl.uniform1f(this.blur1MaxLoc,v),this.gl.uniform1f(this.blur2MinLoc,p),this.gl.uniform1f(this.blur2MaxLoc,g),this.gl.uniform1f(this.blur3MinLoc,m),this.gl.uniform1f(this.blur3MaxLoc,d),this.gl.uniform1f(this.scale1Loc,x),this.gl.uniform1f(this.scale2Loc,y),this.gl.uniform1f(this.scale3Loc,A),this.gl.uniform1f(this.bias1Loc,E),this.gl.uniform1f(this.bias2Loc,M),this.gl.uniform1f(this.bias3Loc,_)}},{key:"renderQuadTexture",value:function(o,h,f,p,m,v,g,d,x,E){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpUvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,x,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.warpColorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,E,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.warpColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.warpColorLocation);var y=d.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,y),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,y),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),this.gl.activeTexture(this.gl.TEXTURE1),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(1,this.mainSamplerFW),this.gl.uniform1i(this.textureFWLoc,1),this.gl.activeTexture(this.gl.TEXTURE2),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(2,this.mainSamplerFC),this.gl.uniform1i(this.textureFCLoc,2),this.gl.activeTexture(this.gl.TEXTURE3),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(3,this.mainSamplerPW),this.gl.uniform1i(this.texturePWLoc,3),this.gl.activeTexture(this.gl.TEXTURE4),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(4,this.mainSamplerPC),this.gl.uniform1i(this.texturePCLoc,4),this.gl.activeTexture(this.gl.TEXTURE5),this.gl.bindTexture(this.gl.TEXTURE_2D,f),this.gl.uniform1i(this.blurTexture1Loc,5),this.gl.activeTexture(this.gl.TEXTURE6),this.gl.bindTexture(this.gl.TEXTURE_2D,p),this.gl.uniform1i(this.blurTexture2Loc,6),this.gl.activeTexture(this.gl.TEXTURE7),this.gl.bindTexture(this.gl.TEXTURE_2D,m),this.gl.uniform1i(this.blurTexture3Loc,7),this.gl.activeTexture(this.gl.TEXTURE8),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.uniform1i(this.noiseLQLoc,8),this.gl.activeTexture(this.gl.TEXTURE9),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexMQ),this.gl.uniform1i(this.noiseMQLoc,9),this.gl.activeTexture(this.gl.TEXTURE10),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexHQ),this.gl.uniform1i(this.noiseHQLoc,10),this.gl.activeTexture(this.gl.TEXTURE11),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQLite),this.gl.uniform1i(this.noiseLQLiteLoc,11),this.gl.activeTexture(this.gl.TEXTURE12),this.gl.bindTexture(this.gl.TEXTURE_2D,this.noise.noiseTexLQ),this.gl.bindSampler(12,this.noise.noiseTexPointLQ),this.gl.uniform1i(this.noisePointLQLoc,12),this.gl.activeTexture(this.gl.TEXTURE13),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolLQ),this.gl.uniform1i(this.noiseVolLQLoc,13),this.gl.activeTexture(this.gl.TEXTURE14),this.gl.bindTexture(this.gl.TEXTURE_3D,this.noise.noiseTexVolHQ),this.gl.uniform1i(this.noiseVolHQLoc,14);for(var M=0;M<this.userTextures.length;M++){var A=this.userTextures[M];this.gl.activeTexture(this.gl.TEXTURE15+M),this.gl.bindTexture(this.gl.TEXTURE_2D,this.image.getTexture(A.sampler)),this.gl.uniform1i(A.textureLoc,15+M)}this.gl.uniform1f(this.decayLoc,d.decay),this.gl.uniform2fv(this.resolutionLoc,[this.texsizeX,this.texsizeY]),this.gl.uniform4fv(this.aspectLoc,[this.aspectx,this.aspecty,this.invAspectx,this.invAspecty]),this.gl.uniform4fv(this.texsizeLoc,[this.texsizeX,this.texsizeY,1/this.texsizeX,1/this.texsizeY]),this.gl.uniform4fv(this.texsizeNoiseLQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseMQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseHQLoc,[256,256,1/256,1/256]),this.gl.uniform4fv(this.texsizeNoiseLQLiteLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolLQLoc,[32,32,1/32,1/32]),this.gl.uniform4fv(this.texsizeNoiseVolHQLoc,[32,32,1/32,1/32]),this.gl.uniform1f(this.bassLoc,d.bass),this.gl.uniform1f(this.midLoc,d.mid),this.gl.uniform1f(this.trebLoc,d.treb),this.gl.uniform1f(this.volLoc,(d.bass+d.mid+d.treb)/3),this.gl.uniform1f(this.bassAttLoc,d.bass_att),this.gl.uniform1f(this.midAttLoc,d.mid_att),this.gl.uniform1f(this.trebAttLoc,d.treb_att),this.gl.uniform1f(this.volAttLoc,(d.bass_att+d.mid_att+d.treb_att)/3),this.gl.uniform1f(this.timeLoc,d.time),this.gl.uniform1f(this.frameLoc,d.frame),this.gl.uniform1f(this.fpsLoc,d.fps),this.gl.uniform4fv(this.randPresetLoc,d.rand_preset),this.gl.uniform4fv(this.randFrameLoc,new Float32Array([Math.random(),Math.random(),Math.random(),Math.random()])),this.gl.uniform4fv(this.qaLoc,new Float32Array([d.q1||0,d.q2||0,d.q3||0,d.q4||0])),this.gl.uniform4fv(this.qbLoc,new Float32Array([d.q5||0,d.q6||0,d.q7||0,d.q8||0])),this.gl.uniform4fv(this.qcLoc,new Float32Array([d.q9||0,d.q10||0,d.q11||0,d.q12||0])),this.gl.uniform4fv(this.qdLoc,new Float32Array([d.q13||0,d.q14||0,d.q15||0,d.q16||0])),this.gl.uniform4fv(this.qeLoc,new Float32Array([d.q17||0,d.q18||0,d.q19||0,d.q20||0])),this.gl.uniform4fv(this.qfLoc,new Float32Array([d.q21||0,d.q22||0,d.q23||0,d.q24||0])),this.gl.uniform4fv(this.qgLoc,new Float32Array([d.q25||0,d.q26||0,d.q27||0,d.q28||0])),this.gl.uniform4fv(this.qhLoc,new Float32Array([d.q29||0,d.q30||0,d.q31||0,d.q32||0])),this.gl.uniform4fv(this.slowRoamCosLoc,[.5+.5*Math.cos(d.time*.005),.5+.5*Math.cos(d.time*.008),.5+.5*Math.cos(d.time*.013),.5+.5*Math.cos(d.time*.022)]),this.gl.uniform4fv(this.roamCosLoc,[.5+.5*Math.cos(d.time*.3),.5+.5*Math.cos(d.time*1.3),.5+.5*Math.cos(d.time*5),.5+.5*Math.cos(d.time*20)]),this.gl.uniform4fv(this.slowRoamSinLoc,[.5+.5*Math.sin(d.time*.005),.5+.5*Math.sin(d.time*.008),.5+.5*Math.sin(d.time*.013),.5+.5*Math.sin(d.time*.022)]),this.gl.uniform4fv(this.roamSinLoc,[.5+.5*Math.sin(d.time*.3),.5+.5*Math.sin(d.time*1.3),.5+.5*Math.sin(d.time*5),.5+.5*Math.sin(d.time*20)]),this.bindBlurVals(v,g),o?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA):this.gl.disable(this.gl.BLEND),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0),o||this.gl.enable(this.gl.BLEND)}}]),c})()}),"./src/rendering/shapes/customShape.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/utils.js"),s=e("./src/rendering/shaders/shaderUtils.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){r(this,a),this.index=o,this.gl=h;var p=101;this.positions=new Float32Array((p+2)*3),this.colors=new Float32Array((p+2)*4),this.uvs=new Float32Array((p+2)*2),this.borderPositions=new Float32Array((p+1)*3),this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.uvVertexBuf=this.gl.createBuffer(),this.borderPositionVertexBuf=this.gl.createBuffer(),this.floatPrecision=s.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.createBorderShader(),this.mainSampler=this.gl.createSampler(),h.samplerParameteri(this.mainSampler,h.TEXTURE_MIN_FILTER,h.LINEAR_MIPMAP_LINEAR),h.samplerParameteri(this.mainSampler,h.TEXTURE_MAG_FILTER,h.LINEAR),h.samplerParameteri(this.mainSampler,h.TEXTURE_WRAP_S,h.REPEAT),h.samplerParameteri(this.mainSampler,h.TEXTURE_WRAP_T,h.REPEAT)}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.mesh_width=h.mesh_width,this.mesh_height=h.mesh_height,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var h=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(h,`#version 300 es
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
                                      }`)),this.gl.compileShader(f),this.gl.attachShader(this.borderShaderProgram,h),this.gl.attachShader(this.borderShaderProgram,f),this.gl.linkProgram(this.borderShaderProgram),this.aBorderPosLoc=this.gl.getAttribLocation(this.borderShaderProgram,"aBorderPos"),this.uBorderColorLoc=this.gl.getUniformLocation(this.borderShaderProgram,"uBorderColor"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"drawCustomShape",value:function(h,f,p,m,v){if(m.baseVals.enabled!==0){this.setupShapeBuffers(p.mdVSFrame);for(var g=Object.assign({},p.mdVSShapes[this.index],p.mdVSFrameMapShapes[this.index],p.mdVSQAfterFrame,p.mdVSTShapeInits[this.index],f),d=n.default.cloneVars(g),x=Math.clamp(g.num_inst,1,1024),E=0;E<x;E++){g.instance=E,g.x=d.x,g.y=d.y,g.rad=d.rad,g.ang=d.ang,g.r=d.r,g.g=d.g,g.b=d.b,g.a=d.a,g.r2=d.r2,g.g2=d.g2,g.b2=d.b2,g.a2=d.a2,g.border_r=d.border_r,g.border_g=d.border_g,g.border_b=d.border_b,g.border_a=d.border_a,g.thickoutline=d.thickoutline,g.textured=d.textured,g.tex_zoom=d.tex_zoom,g.tex_ang=d.tex_ang,g.additive=d.additive;var y=m.frame_eqs(g),M=y.sides;M=Math.clamp(M,3,100),M=Math.floor(M);var A=y.rad,_=y.ang,S=y.x*2-1,D=y.y*-2+1,R=y.r,I=y.g,L=y.b,T=y.a,P=y.r2,U=y.g2,O=y.b2,N=y.a2,H=y.border_r,F=y.border_g,W=y.border_b,at=y.border_a;this.borderColor=[H,F,W,at*h];var lt=y.thickoutline,Z=y.textured,k=y.tex_zoom,Q=y.tex_ang,et=y.additive,ht=this.borderColor[3]>0,ot=Math.abs(Z)>=1,pt=Math.abs(lt)>=1,Lt=Math.abs(et)>=1;this.positions[0]=S,this.positions[1]=D,this.positions[2]=0,this.colors[0]=R,this.colors[1]=I,this.colors[2]=L,this.colors[3]=T*h,ot&&(this.uvs[0]=.5,this.uvs[1]=.5);for(var st=Math.PI*.25,bt=1;bt<=M+1;bt++){var Nt=(bt-1)/M,Dt=Nt*2*Math.PI,Jt=Dt+_+st;if(this.positions[bt*3+0]=S+A*Math.cos(Jt)*this.aspecty,this.positions[bt*3+1]=D+A*Math.sin(Jt),this.positions[bt*3+2]=0,this.colors[bt*4+0]=P,this.colors[bt*4+1]=U,this.colors[bt*4+2]=O,this.colors[bt*4+3]=N*h,ot){var Ft=Dt+Q+st;this.uvs[bt*2+0]=.5+.5*Math.cos(Ft)/k*this.aspecty,this.uvs[bt*2+1]=.5+.5*Math.sin(Ft)/k}ht&&(this.borderPositions[(bt-1)*3+0]=this.positions[bt*3+0],this.borderPositions[(bt-1)*3+1]=this.positions[bt*3+1],this.borderPositions[(bt-1)*3+2]=this.positions[bt*3+2])}this.mdVSShapeFrame=y,this.drawCustomShapeInstance(v,M,ot,ht,pt,Lt)}var $t=p.mdVSUserKeysShapes[this.index],Yt=n.default.pick(this.mdVSShapeFrame,$t);p.mdVSFrameMapShapes[this.index]=Yt}}},{key:"setupShapeBuffers",value:function(h){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.uvs,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.borderPositions,this.gl.DYNAMIC_DRAW),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc);var f=h.wrap!==0?this.gl.REPEAT:this.gl.CLAMP_TO_EDGE;this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_S,f),this.gl.samplerParameteri(this.mainSampler,this.gl.TEXTURE_WRAP_T,f)}},{key:"drawCustomShapeInstance",value:function(h,f,p,m,v,g){this.gl.useProgram(this.shaderProgram);var d=new Float32Array(this.positions.buffer,0,(f+2)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,d),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation);var x=new Float32Array(this.colors.buffer,0,(f+2)*4);if(this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,x),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),p){var E=new Float32Array(this.uvs.buffer,0,(f+2)*2);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.uvVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,E),this.gl.vertexAttribPointer(this.aUvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aUvLocation)}if(this.gl.uniform1f(this.texturedLoc,p?1:0),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,h),this.gl.bindSampler(0,this.mainSampler),this.gl.uniform1i(this.textureLoc,0),g?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,f+2),m){this.gl.useProgram(this.borderShaderProgram);var y=new Float32Array(this.borderPositions.buffer,0,(f+1)*3);this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.borderPositionVertexBuf),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,y),this.gl.vertexAttribPointer(this.aBorderPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aBorderPosLoc),this.gl.uniform4fv(this.uBorderColorLoc,this.borderColor);for(var M=v?4:1,A=0;A<M;A++){var _=2;A===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):A===1?this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,0]):A===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,_/this.texsizeY]):A===3&&this.gl.uniform2fv(this.thickOffsetLoc,[_/this.texsizeX,_/this.texsizeY]),this.gl.drawArrays(this.gl.LINE_STRIP,0,f+1)}}}}]),a})()}),"./src/rendering/sprites/border.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s(this,c),this.gl=a,this.positions=new Float32Array(72),this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return l(c,[{key:"updateGlobals",value:function(o){this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color")}},{key:"addTriangle",value:function(o,h,f,p){this.positions[o+0]=h[0],this.positions[o+1]=h[1],this.positions[o+2]=h[2],this.positions[o+3]=f[0],this.positions[o+4]=f[1],this.positions[o+5]=f[2],this.positions[o+6]=p[0],this.positions[o+7]=p[1],this.positions[o+8]=p[2]}},{key:"generateBorder",value:function(o,h,f){if(h>0&&o[3]>0){var p=2,m=2,v=p/2,g=m/2,d=f/2,x=h/2+d,E=d*p,y=d*m,M=x*p,A=x*m,_=[-v+E,-g+A,0],S=[-v+E,g-A,0],D=[-v+M,g-A,0],R=[-v+M,-g+A,0];return this.addTriangle(0,R,S,_),this.addTriangle(9,R,D,S),_=[v-E,-g+A,0],S=[v-E,g-A,0],D=[v-M,g-A,0],R=[v-M,-g+A,0],this.addTriangle(18,_,S,R),this.addTriangle(27,S,D,R),_=[-v+E,-g+y,0],S=[-v+E,A-g,0],D=[v-E,A-g,0],R=[v-E,-g+y,0],this.addTriangle(36,R,S,_),this.addTriangle(45,R,D,S),_=[-v+E,g-y,0],S=[-v+E,g-A,0],D=[v-E,g-A,0],R=[v-E,g-y,0],this.addTriangle(54,_,S,R),this.addTriangle(63,S,D,R),!0}return!1}},{key:"drawBorder",value:function(o,h,f){this.generateBorder(o,h,f)&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,o),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLES,0,this.positions.length/3))}}]),c})()}),"./src/rendering/sprites/darkenCenter.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a,o){s(this,c),this.gl=a,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions(),this.colors=new Float32Array([0,0,0,3/32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"updateGlobals",value:function(o){this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.generatePositions()}},{key:"generatePositions",value:function(){var o=.05;this.positions=new Float32Array([0,0,0,-o*this.aspecty,0,0,0,-o,0,o*this.aspecty,0,0,0,o,0,-o*this.aspecty,0,0])}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
                                      }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aColor")}},{key:"drawDarkenCenter",value:function(o){o.darken_center!==0&&(this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.positions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.colors,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawArrays(this.gl.TRIANGLE_FAN,0,this.positions.length/3))}}]),c})()}),"./src/rendering/text/titleText.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return u});var n=e("./src/rendering/shaders/shaderUtils.js");function s(c,a){if(!(c instanceof a))throw new TypeError("Cannot call a class as a function")}function r(c,a){for(var o=0;o<a.length;o++){var h=a[o];h.enumerable=h.enumerable||!1,h.configurable=!0,"value"in h&&(h.writable=!0),Object.defineProperty(c,h.key,h)}}function l(c,a,o){return a&&r(c.prototype,a),o&&r(c,o),c}var u=(function(){function c(a){var o=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};s(this,c),this.gl=a,this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.buildPositions(),this.textTexture=this.gl.createTexture(),this.indexBuf=a.createBuffer(),this.positionVertexBuf=this.gl.createBuffer(),this.vertexBuf=this.gl.createBuffer(),this.canvas=document.createElement("canvas"),this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY,this.context2D=this.canvas.getContext("2d"),this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader()}return l(c,[{key:"generateTitleTexture",value:function(o){this.context2D.clearRect(0,0,this.texsizeX,this.texsizeY),this.fontSize=Math.floor(16*(this.texsizeX/256)),this.fontSize=Math.max(this.fontSize,6),this.context2D.font="italic ".concat(this.fontSize,"px Times New Roman");var h=o,f=this.context2D.measureText(h).width;if(f>this.texsizeX){var p=.91*(this.texsizeX/f);h="".concat(h.substring(0,Math.floor(h.length*p)),"..."),f=this.context2D.measureText(h).width}this.context2D.fillStyle="#FFFFFF",this.context2D.fillText(h,(this.texsizeX-f)/2,this.texsizeY/2);var m=new Uint8Array(this.context2D.getImageData(0,0,this.texsizeX,this.texsizeY).data.buffer);this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,!0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.texImage2D(this.gl.TEXTURE_2D,0,this.gl.RGBA,this.texsizeX,this.texsizeY,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,m),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MAG_FILTER,this.gl.LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_MIN_FILTER,this.gl.LINEAR_MIPMAP_LINEAR),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_S,this.gl.CLAMP_TO_EDGE),this.gl.texParameteri(this.gl.TEXTURE_2D,this.gl.TEXTURE_WRAP_T,this.gl.CLAMP_TO_EDGE),this.gl.generateMipmap(this.gl.TEXTURE_2D),this.gl.bindTexture(this.gl.TEXTURE_2D,null)}},{key:"updateGlobals",value:function(o){this.texsizeX=o.texsizeX,this.texsizeY=o.texsizeY,this.aspectx=o.aspectx,this.aspecty=o.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.canvas.width=this.texsizeX,this.canvas.height=this.texsizeY}},{key:"buildPositions",value:function(){for(var o=2,h=2,f=o/2,p=h/2,m=15,v=7,g=m+1,d=v+1,x=o/m,E=h/v,y=[],M=0;M<d;M++)for(var A=M*E-p,_=0;_<g;_++){var S=_*x-f;y.push(S,-A,0)}for(var D=[],R=0;R<v;R++)for(var I=0;I<m;I++){var L=I+g*R,T=I+g*(R+1),P=I+1+g*(R+1),U=I+1+g*R;D.push(L,T,U),D.push(T,P,U)}this.vertices=new Float32Array(y),this.indices=new Uint16Array(D)}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var o=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(o,`#version 300 es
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
       }`)),this.gl.compileShader(h),this.gl.attachShader(this.shaderProgram,o),this.gl.attachShader(this.shaderProgram,h),this.gl.linkProgram(this.shaderProgram),this.positionLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.uvLocation=this.gl.getAttribLocation(this.shaderProgram,"aUv"),this.textureLoc=this.gl.getUniformLocation(this.shaderProgram,"uTexture"),this.textColorLoc=this.gl.getUniformLocation(this.shaderProgram,"textColor")}},{key:"generateUvs",value:function(o,h,f){for(var p=15,m=7,v=p+1,g=m+1,d=[],x=.75,E=0;E<g;E++)for(var y=0;y<v;y++){var M=y/p,A=(E/m-.5)*x+.5,_=M*2-1,S=A*2-1;o>=1&&(S+=1/this.texsizeY),d.push(_,h?S:-S)}for(var D=Math.max(0,1-o*1.5),R=Math.pow(D,1.8)*1.3,I=0;I<g;I++)for(var L=0;L<v;L++){var T=I*v+L;d[T]+=R*.07*Math.sin(f.time*.31+d[T]*.39-d[T+1]*1.94),d[T]+=R*.044*Math.sin(f.time*.81-d[T]*1.91+d[T+1]*.27),d[T]+=R*.061*Math.sin(f.time*1.31+d[T]*.61+d[T+1]*.74),d[T+1]+=R*.061*Math.sin(f.time*.37+d[T]*1.83+d[T+1]*.69),d[T+1]+=R*.07*Math.sin(f.time*.67+d[T]*.42-d[T+1]*1.39),d[T+1]+=R*.087*Math.sin(f.time*1.07+d[T]*3.55+d[T+1]*.89)}for(var P=1.01/(Math.pow(o,.21)+.01),U=0;U<d.length/2;U++)d[U*2]*=P,d[U*2+1]*=P*this.invAspecty,d[U*2]=(d[U*2]+1)/2,d[U*2+1]=(d[U*2+1]+1)/2;return new Float32Array(d)}},{key:"renderTitle",value:function(o,h,f){this.gl.useProgram(this.shaderProgram);var p=this.generateUvs(o,h,f);this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.indexBuf),this.gl.bufferData(this.gl.ELEMENT_ARRAY_BUFFER,this.indices,this.gl.STATIC_DRAW),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.vertices,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.positionLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.positionLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,p,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.uvLocation,2,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.uvLocation),this.gl.activeTexture(this.gl.TEXTURE0),this.gl.bindTexture(this.gl.TEXTURE_2D,this.textTexture),this.gl.uniform1i(this.textureLoc,0),this.gl.uniform1f(this.textColorLoc,Math.pow(o,.3)),this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA),this.gl.drawElements(this.gl.TRIANGLES,this.indices.length,this.gl.UNSIGNED_SHORT,0)}}]),c})()}),"./src/rendering/waves/basicWaveform.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/rendering/shaders/shaderUtils.js"),s=e("./src/rendering/waves/waveUtils.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o){var h=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};r(this,a),this.gl=o;var f=512;this.positions=new Float32Array(f*3),this.positions2=new Float32Array(f*3),this.oldPositions=new Float32Array(f*3),this.oldPositions2=new Float32Array(f*3),this.smoothedPositions=new Float32Array((f*2-1)*3),this.smoothedPositions2=new Float32Array((f*2-1)*3),this.color=[0,0,0,1],this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.floatPrecision=n.default.getFragmentFloatPrecision(this.gl),this.createShader(),this.vertexBuf=this.gl.createBuffer()}return u(a,[{key:"updateGlobals",value:function(h){this.texsizeX=h.texsizeX,this.texsizeY=h.texsizeY,this.aspectx=h.aspectx,this.aspecty=h.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var h=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(h,`#version 300 es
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
                                      }`)),this.gl.compileShader(f),this.gl.attachShader(this.shaderProgram,h),this.gl.attachShader(this.shaderProgram,f),this.gl.linkProgram(this.shaderProgram),this.aPosLoc=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.colorLoc=this.gl.getUniformLocation(this.shaderProgram,"u_color"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"generateWaveform",value:function(h,f,p,m,v){var g=v.wave_a,d=(v.bass+v.mid+v.treb)/3;if(d>-.01&&g>.001&&p.length>0){var x=a.processWaveform(p,v),E=a.processWaveform(m,v),y=Math.floor(v.wave_mode)%8,M=Math.floor(v.old_wave_mode)%8,A=v.wave_x*2-1,_=v.wave_y*2-1;this.numVert=0,this.oldNumVert=0;for(var S=h&&y!==M?2:1,D=0;D<S;D++){var R=D===0?y:M,I=v.wave_mystery;(R===0||R===1||R===4)&&(I<-1||I>1)&&(I=I*.5+.5,I-=Math.floor(I),I=Math.abs(I),I=I*2-1);var L=void 0,T=void 0,P=void 0;if(D===0?(T=this.positions,P=this.positions2):(T=this.oldPositions,P=this.oldPositions2),g=v.wave_a,R===0){if(v.modwavealphabyvolume>0){var U=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/U}g=Math.clamp(g,0,1),L=Math.floor(x.length/2)+1;for(var O=1/(L-1),N=Math.floor((x.length-L)/2),H=0;H<L-1;H++){var F=.5+.4*E[H+N]+I,W=H*O*2*Math.PI+v.time*.2;if(H<L/10){var at=H/(L*.1);at=.5-.5*Math.cos(at*Math.PI);var lt=.5+.4*E[H+L+N]+I;F=(1-at)*lt+F*at}T[H*3+0]=F*Math.cos(W)*this.aspecty+A,T[H*3+1]=F*Math.sin(W)*this.aspectx+_,T[H*3+2]=0}T[(L-1)*3+0]=T[0],T[(L-1)*3+1]=T[1],T[(L-1)*3+2]=0}else if(R===1){if(g*=1.25,v.modwavealphabyvolume>0){var Z=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/Z}g=Math.clamp(g,0,1),L=Math.floor(x.length/2);for(var k=0;k<L;k++){var Q=.53+.43*E[k]+I,et=x[k+32]*.5*Math.PI+v.time*2.3;T[k*3+0]=Q*Math.cos(et)*this.aspecty+A,T[k*3+1]=Q*Math.sin(et)*this.aspectx+_,T[k*3+2]=0}}else if(R===2){if(this.texsizeX<1024?g*=.09:this.texsizeX>=1024&&this.texsizeX<2048?g*=.11:g*=.13,v.modwavealphabyvolume>0){var ht=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/ht}g=Math.clamp(g,0,1),L=x.length;for(var ot=0;ot<x.length;ot++)T[ot*3+0]=E[ot]*this.aspecty+A,T[ot*3+1]=x[(ot+32)%x.length]*this.aspectx+_,T[ot*3+2]=0}else if(R===3){if(this.texsizeX<1024?g*=.15:this.texsizeX>=1024&&this.texsizeX<2048?g*=.22:g*=.33,g*=1.3,g*=v.treb*v.treb,v.modwavealphabyvolume>0){var pt=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/pt}g=Math.clamp(g,0,1),L=x.length;for(var Lt=0;Lt<x.length;Lt++)T[Lt*3+0]=E[Lt]*this.aspecty+A,T[Lt*3+1]=x[(Lt+32)%x.length]*this.aspectx+_,T[Lt*3+2]=0}else if(R===4){if(v.modwavealphabyvolume>0){var st=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/st}g=Math.clamp(g,0,1),L=x.length,L>this.texsizeX/3&&(L=Math.floor(this.texsizeX/3));for(var bt=1/L,Nt=Math.floor((x.length-L)/2),Dt=.45+.5*(I*.5+.5),Jt=1-Dt,Ft=0;Ft<L;Ft++){var $t=2*Ft*bt+(A-1)+E[(Ft+25+Nt)%x.length]*.44,Yt=x[Ft+Nt]*.47+_;Ft>1&&($t=$t*Jt+Dt*(T[(Ft-1)*3+0]*2-T[(Ft-2)*3+0]),Yt=Yt*Jt+Dt*(T[(Ft-1)*3+1]*2-T[(Ft-2)*3+1])),T[Ft*3+0]=$t,T[Ft*3+1]=Yt,T[Ft*3+2]=0}}else if(R===5){if(this.texsizeX<1024?g*=.09:this.texsizeX>=1024&&this.texsizeX<2048?g*=.11:g*=.13,v.modwavealphabyvolume>0){var ye=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/ye}g=Math.clamp(g,0,1);var jt=Math.cos(v.time*.3),de=Math.sin(v.time*.3);L=x.length;for(var ce=0;ce<x.length;ce++){var ve=(ce+32)%x.length,G=E[ce]*x[ve]+x[ce]*E[ve],Ee=E[ce]*E[ce]-x[ve]*x[ve];T[ce*3+0]=(G*jt-Ee*de)*(this.aspecty+A),T[ce*3+1]=(G*de+Ee*jt)*(this.aspectx+_),T[ce*3+2]=0}}else if(R===6||R===7){if(v.modwavealphabyvolume>0){var le=v.modwavealphaend-v.modwavealphastart;g*=(d-v.modwavealphastart)/le}g=Math.clamp(g,0,1),L=Math.floor(x.length/2),L>this.texsizeX/3&&(L=Math.floor(this.texsizeX/3));for(var se=Math.floor((x.length-L)/2),ft=Math.PI*.5*I,re=Math.cos(ft),It=Math.sin(ft),Et=[A*Math.cos(ft+Math.PI*.5)-re*3,A*Math.cos(ft+Math.PI*.5)+re*3],C=[A*Math.sin(ft+Math.PI*.5)-It*3,A*Math.sin(ft+Math.PI*.5)+It*3],b=0;b<2;b++)for(var q=0;q<4;q++){var nt=void 0,tt=!1;switch(q){case 0:Et[b]>1.1&&(nt=(1.1-Et[1-b])/(Et[b]-Et[1-b]),tt=!0);break;case 1:Et[b]<-1.1&&(nt=(-1.1-Et[1-b])/(Et[b]-Et[1-b]),tt=!0);break;case 2:C[b]>1.1&&(nt=(1.1-C[1-b])/(C[b]-C[1-b]),tt=!0);break;case 3:C[b]<-1.1&&(nt=(-1.1-C[1-b])/(C[b]-C[1-b]),tt=!0);break;default:}if(tt){var dt=Et[b]-Et[1-b],ut=C[b]-C[1-b];Et[b]=Et[1-b]+dt*nt,C[b]=C[1-b]+ut*nt}}re=(Et[1]-Et[0])/L,It=(C[1]-C[0])/L;var j=Math.atan2(It,re),$=Math.cos(j+Math.PI*.5),gt=Math.sin(j+Math.PI*.5);if(R===6)for(var Tt=0;Tt<L;Tt++){var B=x[Tt+se];T[Tt*3+0]=Et[0]+re*Tt+$*.25*B,T[Tt*3+1]=C[0]+It*Tt+gt*.25*B,T[Tt*3+2]=0}else if(R===7){for(var J=Math.pow(_*.5+.5,2),rt=0;rt<L;rt++){var ct=x[rt+se];T[rt*3+0]=Et[0]+re*rt+$*(.25*ct+J),T[rt*3+1]=C[0]+It*rt+gt*(.25*ct+J),T[rt*3+2]=0}for(var mt=0;mt<L;mt++){var yt=E[mt+se];P[mt*3+0]=Et[0]+re*mt+$*(.25*yt-J),P[mt*3+1]=C[0]+It*mt+gt*(.25*yt-J),P[mt*3+2]=0}}}D===0?(this.positions=T,this.positions2=P,this.numVert=L,this.alpha=g):(this.oldPositions=T,this.oldPositions2=P,this.oldNumVert=L,this.oldAlpha=g)}var Ct=.5-.5*Math.cos(f*Math.PI),it=1-Ct;this.oldNumVert>0&&(g=Ct*this.alpha+it*this.oldAlpha);var Vt=Math.clamp(v.wave_r,0,1),Rt=Math.clamp(v.wave_g,0,1),xt=Math.clamp(v.wave_b,0,1);if(v.wave_brighten!==0){var Wt=Math.max(Vt,Rt,xt);Wt>.01&&(Vt/=Wt,Rt/=Wt,xt/=Wt)}if(this.color=[Vt,Rt,xt,g],this.oldNumVert>0)if(y===7){for(var _e=(this.oldNumVert-1)/(this.numVert*2),Me=0;Me<this.numVert;Me++){var Ss=Me*_e,Di=Math.floor(Ss),Nn=Ss-Di,Pr=this.oldPositions[Di*3+0]*(1-Nn)+this.oldPositions[(Di+1)*3+0]*Nn,Cr=this.oldPositions[Di*3+1]*(1-Nn)+this.oldPositions[(Di+1)*3+1]*Nn;this.positions[Me*3+0]=this.positions[Me*3+0]*Ct+Pr*it,this.positions[Me*3+1]=this.positions[Me*3+1]*Ct+Cr*it,this.positions[Me*3+2]=0}for(var Ne=0;Ne<this.numVert;Ne++){var Fn=(Ne+this.numVert)*_e,$i=Math.floor(Fn),yn=Fn-$i,Bn=this.oldPositions[$i*3+0]*(1-yn)+this.oldPositions[($i+1)*3+0]*yn,Lr=this.oldPositions[$i*3+1]*(1-yn)+this.oldPositions[($i+1)*3+1]*yn;this.positions2[Ne*3+0]=this.positions2[Ne*3+0]*Ct+Bn*it,this.positions2[Ne*3+1]=this.positions2[Ne*3+1]*Ct+Lr*it,this.positions2[Ne*3+2]=0}}else if(M===7){for(var tn=this.numVert/2,en=(this.oldNumVert-1)/tn,pi=0;pi<tn;pi++){var Es=pi*en,nn=Math.floor(Es),On=Es-nn,Yo=this.oldPositions[nn*3+0]*(1-On)+this.oldPositions[(nn+1)*3+0]*On,Ko=this.oldPositions[nn*3+1]*(1-On)+this.oldPositions[(nn+1)*3+1]*On;this.positions[pi*3+0]=this.positions[pi*3+0]*Ct+Yo*it,this.positions[pi*3+1]=this.positions[pi*3+1]*Ct+Ko*it,this.positions[pi*3+2]=0}for(var ri=0;ri<tn;ri++){var w=ri*en,z=Math.floor(w),K=w-z,X=this.oldPositions2[z*3+0]*(1-K)+this.oldPositions2[(z+1)*3+0]*K,Y=this.oldPositions2[z*3+1]*(1-K)+this.oldPositions2[(z+1)*3+1]*K;this.positions2[ri*3+0]=this.positions[(ri+tn)*3+0]*Ct+X*it,this.positions2[ri*3+1]=this.positions[(ri+tn)*3+1]*Ct+Y*it,this.positions2[ri*3+2]=0}}else for(var _t=(this.oldNumVert-1)/this.numVert,St=0;St<this.numVert;St++){var vt=St*_t,At=Math.floor(vt),Ut=vt-At,kt=this.oldPositions[At*3+0]*(1-Ut)+this.oldPositions[(At+1)*3+0]*Ut,Kt=this.oldPositions[At*3+1]*(1-Ut)+this.oldPositions[(At+1)*3+1]*Ut;this.positions[St*3+0]=this.positions[St*3+0]*Ct+kt*it,this.positions[St*3+1]=this.positions[St*3+1]*Ct+Kt*it,this.positions[St*3+2]=0}for(var wt=0;wt<this.numVert;wt++)this.positions[wt*3+1]=-this.positions[wt*3+1];if(this.smoothedNumVert=this.numVert*2-1,s.default.smoothWave(this.positions,this.smoothedPositions,this.numVert),y===7||M===7){for(var qt=0;qt<this.numVert;qt++)this.positions2[qt*3+1]=-this.positions2[qt*3+1];s.default.smoothWave(this.positions2,this.smoothedPositions2,this.numVert)}return!0}return!1}},{key:"drawBasicWaveform",value:function(h,f,p,m,v){if(this.generateWaveform(h,f,p,m,v)){this.gl.useProgram(this.shaderProgram),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc),this.gl.uniform4fv(this.colorLoc,this.color);var g=1;(v.wave_thick!==0||v.wave_dots!==0)&&(g=4),v.additivewave!==0?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);for(var d=v.wave_dots!==0?this.gl.POINTS:this.gl.LINE_STRIP,x=0;x<g;x++){var E=2;x===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):x===1?this.gl.uniform2fv(this.thickOffsetLoc,[E/this.texsizeX,0]):x===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,E/this.texsizeY]):x===3&&this.gl.uniform2fv(this.thickOffsetLoc,[E/this.texsizeX,E/this.texsizeY]),this.gl.drawArrays(d,0,this.smoothedNumVert)}var y=Math.floor(v.wave_mode)%8;if(y===7){this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.vertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,this.smoothedPositions2,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLoc,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLoc);for(var M=0;M<g;M++){var A=2;M===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):M===1?this.gl.uniform2fv(this.thickOffsetLoc,[A/this.texsizeX,0]):M===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,A/this.texsizeY]):M===3&&this.gl.uniform2fv(this.thickOffsetLoc,[A/this.texsizeX,A/this.texsizeY]),this.gl.drawArrays(d,0,this.smoothedNumVert)}}}}}],[{key:"processWaveform",value:function(h,f){var p=[],m=f.wave_scale/128,v=f.wave_smoothing,g=m*(1-v);p.push(h[0]*m);for(var d=1;d<h.length;d++)p.push(h[d]*g+p[d-1]*v);return p}}]),a})()}),"./src/rendering/waves/customWaveform.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return a});var n=e("./src/utils.js"),s=e("./src/rendering/shaders/shaderUtils.js"),r=e("./src/rendering/waves/waveUtils.js");function l(o,h){if(!(o instanceof h))throw new TypeError("Cannot call a class as a function")}function u(o,h){for(var f=0;f<h.length;f++){var p=h[f];p.enumerable=p.enumerable||!1,p.configurable=!0,"value"in p&&(p.writable=!0),Object.defineProperty(o,p.key,p)}}function c(o,h,f){return h&&u(o.prototype,h),f&&u(o,f),o}var a=(function(){function o(h,f,p){l(this,o),this.index=h,this.gl=f;var m=512;this.pointsData=[new Float32Array(m),new Float32Array(m)],this.positions=new Float32Array(m*3),this.colors=new Float32Array(m*4),this.smoothedPositions=new Float32Array((m*2-1)*3),this.smoothedColors=new Float32Array((m*2-1)*4),this.texsizeX=p.texsizeX,this.texsizeY=p.texsizeY,this.mesh_width=p.mesh_width,this.mesh_height=p.mesh_height,this.aspectx=p.aspectx,this.aspecty=p.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty,this.positionVertexBuf=this.gl.createBuffer(),this.colorVertexBuf=this.gl.createBuffer(),this.floatPrecision=s.default.getFragmentFloatPrecision(this.gl),this.createShader()}return c(o,[{key:"updateGlobals",value:function(f){this.texsizeX=f.texsizeX,this.texsizeY=f.texsizeY,this.mesh_width=f.mesh_width,this.mesh_height=f.mesh_height,this.aspectx=f.aspectx,this.aspecty=f.aspecty,this.invAspectx=1/this.aspectx,this.invAspecty=1/this.aspecty}},{key:"createShader",value:function(){this.shaderProgram=this.gl.createProgram();var f=this.gl.createShader(this.gl.VERTEX_SHADER);this.gl.shaderSource(f,`#version 300 es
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
                                      }`)),this.gl.compileShader(p),this.gl.attachShader(this.shaderProgram,f),this.gl.attachShader(this.shaderProgram,p),this.gl.linkProgram(this.shaderProgram),this.aPosLocation=this.gl.getAttribLocation(this.shaderProgram,"aPos"),this.aColorLocation=this.gl.getAttribLocation(this.shaderProgram,"aColor"),this.sizeLoc=this.gl.getUniformLocation(this.shaderProgram,"uSize"),this.thickOffsetLoc=this.gl.getUniformLocation(this.shaderProgram,"thickOffset")}},{key:"generateWaveform",value:function(f,p,m,v,g,d,x,E){if(x.baseVals.enabled!==0&&f.length>0){var y=Object.assign({},d.mdVSWaves[this.index],d.mdVSFrameMapWaves[this.index],d.mdVSQAfterFrame,d.mdVSTWaveInits[this.index],g),M=x.frame_eqs(y),A=512;Object.prototype.hasOwnProperty.call(M,"samples")?this.samples=M.samples:this.samples=A,this.samples>A&&(this.samples=A),this.samples=Math.floor(this.samples);var _=Math.floor(M.sep),S=M.scaling,D=M.spectrum,R=M.smoothing,I=M.usedots,L=M.r,T=M.g,P=M.b,U=M.a,O=d.mdVS.wave_scale;if(this.samples-=_,this.samples>=2||I!==0&&this.samples>=1){var N=D!==0,H=(N?.15:.004)*S*O,F=N?m:f,W=N?v:p,at=N?0:Math.floor((A-this.samples)/2-_/2),lt=N?0:Math.floor((A-this.samples)/2+_/2),Z=N?(A-_)/this.samples:1,k=Math.pow(R*.98,.5),Q=1-k;this.pointsData[0][0]=F[at],this.pointsData[1][0]=W[lt];for(var et=1;et<this.samples;et++){var ht=F[Math.floor(et*Z+at)],ot=W[Math.floor(et*Z+lt)];this.pointsData[0][et]=ht*Q+this.pointsData[0][et-1]*k,this.pointsData[1][et]=ot*Q+this.pointsData[1][et-1]*k}for(var pt=this.samples-2;pt>=0;pt--)this.pointsData[0][pt]=this.pointsData[0][pt]*Q+this.pointsData[0][pt+1]*k,this.pointsData[1][pt]=this.pointsData[1][pt]*Q+this.pointsData[1][pt+1]*k;for(var Lt=0;Lt<this.samples;Lt++)this.pointsData[0][Lt]*=H,this.pointsData[1][Lt]*=H;for(var st=0;st<this.samples;st++){var bt=this.pointsData[0][st],Nt=this.pointsData[1][st];M.sample=st/(this.samples-1),M.value1=bt,M.value2=Nt,M.x=.5+bt,M.y=.5+Nt,M.r=L,M.g=T,M.b=P,M.a=U,x.point_eqs!==""&&(M=x.point_eqs(M));var Dt=(M.x*2-1)*this.invAspectx,Jt=(M.y*-2+1)*this.invAspecty,Ft=M.r,$t=M.g,Yt=M.b,ye=M.a;this.positions[st*3+0]=Dt,this.positions[st*3+1]=Jt,this.positions[st*3+2]=0,this.colors[st*4+0]=Ft,this.colors[st*4+1]=$t,this.colors[st*4+2]=Yt,this.colors[st*4+3]=ye*E}var jt=d.mdVSUserKeysWaves[this.index],de=n.default.pick(M,jt);return d.mdVSFrameMapWaves[this.index]=de,this.mdVSWaveFrame=M,I===0&&r.default.smoothWaveAndColor(this.positions,this.colors,this.smoothedPositions,this.smoothedColors,this.samples),!0}}return!1}},{key:"drawCustomWaveform",value:function(f,p,m,v,g,d,x,E){if(E&&this.generateWaveform(p,m,v,g,d,x,E,f)){this.gl.useProgram(this.shaderProgram);var y=this.mdVSWaveFrame.usedots!==0,M=this.mdVSWaveFrame.thick!==0,A=this.mdVSWaveFrame.additive!==0,_,S,D;y?(_=this.positions,S=this.colors,D=this.samples):(_=this.smoothedPositions,S=this.smoothedColors,D=this.samples*2-1),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.positionVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,_,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aPosLocation,3,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aPosLocation),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.colorVertexBuf),this.gl.bufferData(this.gl.ARRAY_BUFFER,S,this.gl.STATIC_DRAW),this.gl.vertexAttribPointer(this.aColorLocation,4,this.gl.FLOAT,!1,0,0),this.gl.enableVertexAttribArray(this.aColorLocation);var R=1;y?M?this.gl.uniform1f(this.sizeLoc,2+(this.texsizeX>=1024?1:0)):this.gl.uniform1f(this.sizeLoc,1+(this.texsizeX>=1024?1:0)):(this.gl.uniform1f(this.sizeLoc,1),M&&(R=4)),A?this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE):this.gl.blendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA);for(var I=y?this.gl.POINTS:this.gl.LINE_STRIP,L=0;L<R;L++){var T=2;L===0?this.gl.uniform2fv(this.thickOffsetLoc,[0,0]):L===1?this.gl.uniform2fv(this.thickOffsetLoc,[T/this.texsizeX,0]):L===2?this.gl.uniform2fv(this.thickOffsetLoc,[0,T/this.texsizeY]):L===3&&this.gl.uniform2fv(this.thickOffsetLoc,[T/this.texsizeX,T/this.texsizeY]),this.gl.drawArrays(I,0,D)}}}}]),o})()}),"./src/rendering/waves/waveUtils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return l});function n(u,c){if(!(u instanceof c))throw new TypeError("Cannot call a class as a function")}function s(u,c){for(var a=0;a<c.length;a++){var o=c[a];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(u,o.key,o)}}function r(u,c,a){return c&&s(u.prototype,c),a&&s(u,a),u}var l=(function(){function u(){n(this,u)}return r(u,null,[{key:"smoothWave",value:function(a,o,h){for(var f=arguments.length>3&&arguments[3]!==void 0?arguments[3]:!1,p=-.15,m=1.15,v=1.15,g=-.15,d=1/(p+m+v+g),x=0,E=0,y,M=1,A=0;A<h-1;A++){y=M,M=Math.min(h-1,A+2);for(var _=0;_<3;_++)o[x*3+_]=a[A*3+_];if(f)for(var S=0;S<3;S++)o[(x+1)*3+S]=(p*a[E*3+S]+m*a[A*3+S]+v*a[y*3+S]+g*a[M*3+S])*d;else{for(var D=0;D<2;D++)o[(x+1)*3+D]=(p*a[E*3+D]+m*a[A*3+D]+v*a[y*3+D]+g*a[M*3+D])*d;o[(x+1)*3+2]=0}E=A,x+=2}for(var R=0;R<3;R++)o[x*3+R]=a[(h-1)*3+R]}},{key:"smoothWaveAndColor",value:function(a,o,h,f,p){for(var m=arguments.length>5&&arguments[5]!==void 0?arguments[5]:!1,v=-.15,g=1.15,d=1.15,x=-.15,E=1/(v+g+d+x),y=0,M=0,A,_=1,S=0;S<p-1;S++){A=_,_=Math.min(p-1,S+2);for(var D=0;D<3;D++)h[y*3+D]=a[S*3+D];if(m)for(var R=0;R<3;R++)h[(y+1)*3+R]=(v*a[M*3+R]+g*a[S*3+R]+d*a[A*3+R]+x*a[_*3+R])*E;else{for(var I=0;I<2;I++)h[(y+1)*3+I]=(v*a[M*3+I]+g*a[S*3+I]+d*a[A*3+I]+x*a[_*3+I])*E;h[(y+1)*3+2]=0}for(var L=0;L<4;L++)f[y*4+L]=o[S*4+L],f[(y+1)*4+L]=o[S*4+L];M=S,y+=2}for(var T=0;T<3;T++)h[y*3+T]=a[(p-1)*3+T];for(var P=0;P<4;P++)f[y*4+P]=o[(p-1)*4+P]}}]),u})()}),"./src/utils.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return o});function n(h){return l(h)||r(h)||s()}function s(){throw new TypeError("Invalid attempt to spread non-iterable instance")}function r(h){if(Symbol.iterator in Object(h)||Object.prototype.toString.call(h)==="[object Arguments]")return Array.from(h)}function l(h){if(Array.isArray(h)){for(var f=0,p=new Array(h.length);f<h.length;f++)p[f]=h[f];return p}}function u(h,f){if(!(h instanceof f))throw new TypeError("Cannot call a class as a function")}function c(h,f){for(var p=0;p<f.length;p++){var m=f[p];m.enumerable=m.enumerable||!1,m.configurable=!0,"value"in m&&(m.writable=!0),Object.defineProperty(h,m.key,m)}}function a(h,f,p){return f&&c(h.prototype,f),p&&c(h,p),h}var o=(function(){function h(){u(this,h)}return a(h,null,[{key:"atan2",value:function(p,m){var v=Math.atan2(p,m);return v<0&&(v+=2*Math.PI),v}},{key:"cloneVars",value:function(p){return Object.assign({},p)}},{key:"range",value:function(p,m){return m===void 0?n(Array(p).keys()):Array.from({length:m-p},function(v,g){return g+p})}},{key:"pick",value:function(p,m){for(var v={},g=0;g<m.length;g++){var d=m[g];v[d]=p[d]}return v}},{key:"omit",value:function(p,m){for(var v=Object.assign({},p),g=0;g<m.length;g++){var d=m[g];delete v[d]}return v}}]),h})()}),"./src/visualizer.js":(function(i,t,e){"use strict";e.r(t),e.d(t,"default",function(){return c});var n=e("./src/audio/audioProcessor.js"),s=e("./src/rendering/renderer.js");function r(a,o){if(!(a instanceof o))throw new TypeError("Cannot call a class as a function")}function l(a,o){for(var h=0;h<o.length;h++){var f=o[h];f.enumerable=f.enumerable||!1,f.configurable=!0,"value"in f&&(f.writable=!0),Object.defineProperty(a,f.key,f)}}function u(a,o,h){return o&&l(a.prototype,o),h&&l(a,h),a}var c=(function(){function a(o,h,f){r(this,a),this.audio=new n.default(o);var p=h.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1});this.baseValsDefaults={decay:.98,gammaadj:2,echo_zoom:2,echo_alpha:0,echo_orient:0,red_blue:0,brighten:0,darken:0,wrap:1,darken_center:0,solarize:0,invert:0,fshader:0,b1n:0,b2n:0,b3n:0,b1x:1,b2x:1,b3x:1,b1ed:.25,wave_mode:0,additivewave:0,wave_dots:0,wave_thick:0,wave_a:.8,wave_scale:1,wave_smoothing:.75,wave_mystery:0,modwavealphabyvolume:0,modwavealphastart:.75,modwavealphaend:.95,wave_r:1,wave_g:1,wave_b:1,wave_x:.5,wave_y:.5,wave_brighten:1,mv_x:12,mv_y:9,mv_dx:0,mv_dy:0,mv_l:.9,mv_r:1,mv_g:1,mv_b:1,mv_a:1,warpanimspeed:1,warpscale:1,zoomexp:1,zoom:1,rot:0,cx:.5,cy:.5,dx:0,dy:0,warp:1,sx:1,sy:1,ob_size:.01,ob_r:0,ob_g:0,ob_b:0,ob_a:0,ib_size:.01,ib_r:.25,ib_g:.25,ib_b:.25,ib_a:0},this.shapeBaseValsDefaults={enabled:0,sides:4,additive:0,thickoutline:0,textured:0,num_inst:1,tex_zoom:1,tex_ang:0,x:.5,y:.5,rad:.1,ang:0,r:1,g:0,b:0,a:1,r2:0,g2:1,b2:0,a2:0,border_r:1,border_g:1,border_b:1,border_a:.1},this.waveBaseValsDefaults={enabled:0,samples:512,sep:0,scaling:1,smoothing:.5,r:1,g:1,b:1,a:1,spectrum:0,usedots:0,thick:0,additive:0},this.renderer=new s.default(p,this.audio,f)}return u(a,[{key:"connectAudio",value:function(h){this.audioNode=h,this.audio.connectAudio(h)}},{key:"disconnectAudio",value:function(h){this.audio.disconnectAudio(h)}},{key:"loadPreset",value:function(h){var f=arguments.length>1&&arguments[1]!==void 0?arguments[1]:0,p=Object.assign({},h);p.baseVals=Object.assign({},this.baseValsDefaults,p.baseVals);for(var m=0;m<p.shapes.length;m++)p.shapes[m].baseVals=Object.assign({},this.shapeBaseValsDefaults,p.shapes[m].baseVals);for(var v=0;v<p.waves.length;v++)p.waves[v].baseVals=Object.assign({},this.waveBaseValsDefaults,p.waves[v].baseVals);if(typeof p.init_eqs!="function"){p.init_eqs=new Function("a","".concat(p.init_eqs_str," return a;")),p.frame_eqs=new Function("a","".concat(p.frame_eqs_str," return a;")),p.pixel_eqs_str&&p.pixel_eqs_str!==""?p.pixel_eqs=new Function("a","".concat(p.pixel_eqs_str," return a;")):p.pixel_eqs="";for(var g=0;g<p.shapes.length;g++)p.shapes[g].baseVals.enabled!==0&&(p.shapes[g]=Object.assign({},p.shapes[g],{init_eqs:new Function("a","".concat(p.shapes[g].init_eqs_str," return a;")),frame_eqs:new Function("a","".concat(p.shapes[g].frame_eqs_str," return a;"))}));for(var d=0;d<p.waves.length;d++)if(p.waves[d].baseVals.enabled!==0){var x={init_eqs:new Function("a","".concat(p.waves[d].init_eqs_str," return a;")),frame_eqs:new Function("a","".concat(p.waves[d].frame_eqs_str," return a;"))};p.waves[d].point_eqs_str&&p.waves[d].point_eqs_str!==""?x.point_eqs=new Function("a","".concat(p.waves[d].point_eqs_str," return a;")):x.point_eqs="",p.waves[d]=Object.assign({},p.waves[d],x)}}this.renderer.loadPreset(p,f)}},{key:"loadExtraImages",value:function(h){this.renderer.loadExtraImages(h)}},{key:"setRendererSize",value:function(h,f){var p=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};this.renderer.setRendererSize(h,f,p)}},{key:"setInternalMeshSize",value:function(h,f){this.renderer.setInternalMeshSize(h,f)}},{key:"setOutputAA",value:function(h){this.renderer.setOutputAA(h)}},{key:"render",value:function(h){this.renderer.render(h)}},{key:"launchSongTitleAnim",value:function(h){this.renderer.launchSongTitleAnim(h)}},{key:"toDataURL",value:function(){return this.renderer.toDataURL()}},{key:"warpBufferToDataURL",value:function(){return this.renderer.warpBufferToDataURL()}}]),a})()})})})});var j0={};ku(j0,{bar:()=>Ts,covers:()=>Q0,create:()=>V0,dustAt:()=>W0,handOff:()=>Y0,holo:()=>J0,holos:()=>wr,keys:()=>Iu,list:()=>Ms,listen:()=>Z0,needle:()=>X0,spinAt:()=>q0});var tc=0,Tl=1,ec=2;var ir=1,ic=2,us=3,gn=0,Ye=1,Ge=2,Vi=0,Wi=1,Ln=2,Sl=3,El=4,Wa=5;var qi=100,nc=101,sc=102,rc=103,ac=104,oc=200,In=201,lc=202,hc=203,wl=204,fs=205,cc=206,uc=207,fc=208,dc=209,pc=210,mc=211,gc=212,vc=213,_c=214,fa=0,da=1,pa=2,ts=3,ma=4,ga=5,va=6,_a=7,Rl=0,xc=1,yc=2,Ei=0,nr=1,sr=2,rr=3,ar=4,or=5,lr=6,hr=7;var Pl=300,Xi=301,vn=302,cr=303,ur=304,es=1e3,_i=1001,xa=1002,xe=1003,qa=1004;var Cl=1005;var Ie=1006,Ac=1007;var Yi=1008;var $e=1009,Ll=1010,Il=1011,ds=1012,Xa=1013,fi=1014,ti=1015,Ue=1016,Ya=1017,Ka=1018,Un=1020,Ul=35902,Dl=35899,Nl=1021,Fl=1022,di=1023,yi=1026,wi=1027,ps=1028,Qa=1029,_n=1030,Ja=1031;var Za=1033,fr=33776,dr=33777,pr=33778,mr=33779,ja=35840,$a=35841,to=35842,eo=35843,io=36196,no=37492,so=37496,ro=37488,ao=37489,gr=37490,oo=37491,lo=37808,ho=37809,co=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,_o=37817,xo=37818,yo=37819,Ao=37820,bo=37821,Mo=36492,To=36494,So=36495,Eo=36283,wo=36284,vr=36285,Ro=36286;var Fs=2300,ya=2301,ca=2302,vl=2303,_l=2400,xl=2401,yl=2402;var bc=3200;var Bl=0,Mc=1,Ki="",Je="srgb",Bs="srgb-linear",Os="linear",ie="srgb";var ua=7680;var Tc=519,Sc=512,Ec=513,wc=514,Ol=515,Rc=516,Pc=517,zl=518,kl=519,Cc=35044;var Gl="300 es",ni=2e3,zs=2001;function Vu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wu.Float16Array=Float16Array);function qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lc(){let i=ks("canvas");return i.style.display="block",i}var yh={},is=null;function Hl(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function Ic(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Ic(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Gt(...i){i=Ic(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function xi(...i){let t=i.join(" ");t in yh||(yh[t]=!0,zt(...i))}function Uc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dc={[fa]:fa,[pa]:va,[ma]:ma,[ts]:ga,[da]:da,[va]:pa,[_a]:_a,[ga]:ts},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,l=s.length;r<l;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Ds=Math.PI/180,ns=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Vl(i,t){return(i%t+t)%t}function Xu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ns(i,t,e){return(1-e)*i+e*t}function Ku(i,t,e,n){return Ns(i,t,1-Math.exp(-e*n))}function Qu(i,t=1){return t-Math.abs(Vl(i,t*2)-t)}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ju(i,t){return i+Math.floor(Math.random()*(t-i+1))}function $u(i,t){return i+Math.random()*(t-i)}function tf(i){return i*(.5-Math.random())}function ef(i){i!==void 0&&(Ah=i);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nf(i){return i*Ds}function sf(i){return i*ns}function rf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function af(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function _r(i){return Math.pow(2,Math.floor(Math.log2(i)))}function of(i,t,e,n,s){let r=Math.cos,l=Math.sin,u=r(e/2),c=l(e/2),a=r((t+n)/2),o=l((t+n)/2),h=r((t-n)/2),f=l((t-n)/2),p=r((n-t)/2),m=l((n-t)/2);switch(s){case"XYX":i.set(u*o,c*h,c*f,u*a);break;case"YZY":i.set(c*f,u*o,c*h,u*a);break;case"ZXZ":i.set(c*h,c*f,u*o,u*a);break;case"XZX":i.set(u*o,c*m,c*p,u*a);break;case"YXY":i.set(c*p,u*o,c*m,u*a);break;case"ZYZ":i.set(c*m,c*p,u*o,u*a);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fc(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ql={DEG2RAD:Ds,RAD2DEG:ns,generateUUID:ms,clamp:Zt,euclideanModulo:Vl,mapLinear:Xu,inverseLerp:Yu,lerp:Ns,damp:Ku,pingpong:Qu,smoothstep:Ju,smootherstep:Zu,randInt:ju,randFloat:$u,randFloatSpread:tf,seededRandom:ef,degToRad:nf,radToDeg:sf,isPowerOfTwo:rf,ceilPowerOfTwo:af,floorPowerOfTwo:_r,setQuaternionFromProperEuler:of,normalize:Fc,denormalize:Nc},Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,l=this.y-t.y;return this.x=r*n-l*s+t.x,this.y=r*s+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,l,u){let c=n[s+0],a=n[s+1],o=n[s+2],h=n[s+3],f=r[l+0],p=r[l+1],m=r[l+2],v=r[l+3];if(h!==v||c!==f||a!==p||o!==m){let g=c*f+a*p+o*m+h*v;g<0&&(f=-f,p=-p,m=-m,v=-v,g=-g);let d=1-u;if(g<.9995){let x=Math.acos(g),E=Math.sin(x);d=Math.sin(d*x)/E,u=Math.sin(u*x)/E,c=c*d+f*u,a=a*d+p*u,o=o*d+m*u,h=h*d+v*u}else{c=c*d+f*u,a=a*d+p*u,o=o*d+m*u,h=h*d+v*u;let x=1/Math.sqrt(c*c+a*a+o*o+h*h);c*=x,a*=x,o*=x,h*=x}}t[e]=c,t[e+1]=a,t[e+2]=o,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,l){let u=n[s],c=n[s+1],a=n[s+2],o=n[s+3],h=r[l],f=r[l+1],p=r[l+2],m=r[l+3];return t[e]=u*m+o*h+c*p-a*f,t[e+1]=c*m+o*f+a*h-u*p,t[e+2]=a*m+o*p+u*f-c*h,t[e+3]=o*m-u*h-c*f-a*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,l=t._order,u=Math.cos,c=Math.sin,a=u(n/2),o=u(s/2),h=u(r/2),f=c(n/2),p=c(s/2),m=c(r/2);switch(l){case"XYZ":this._x=f*o*h+a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h-f*p*m;break;case"YXZ":this._x=f*o*h+a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h+f*p*m;break;case"ZXY":this._x=f*o*h-a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h-f*p*m;break;case"ZYX":this._x=f*o*h-a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h+f*p*m;break;case"YZX":this._x=f*o*h+a*p*m,this._y=a*p*h+f*o*m,this._z=a*o*m-f*p*h,this._w=a*o*h-f*p*m;break;case"XZY":this._x=f*o*h-a*p*m,this._y=a*p*h-f*o*m,this._z=a*o*m+f*p*h,this._w=a*o*h+f*p*m;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],l=e[1],u=e[5],c=e[9],a=e[2],o=e[6],h=e[10],f=n+u+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(o-c)*p,this._y=(r-a)*p,this._z=(l-s)*p}else if(n>u&&n>h){let p=2*Math.sqrt(1+n-u-h);this._w=(o-c)/p,this._x=.25*p,this._y=(s+l)/p,this._z=(r+a)/p}else if(u>h){let p=2*Math.sqrt(1+u-n-h);this._w=(r-a)/p,this._x=(s+l)/p,this._y=.25*p,this._z=(c+o)/p}else{let p=2*Math.sqrt(1+h-n-u);this._w=(l-s)/p,this._x=(r+a)/p,this._y=(c+o)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,l=t._w,u=e._x,c=e._y,a=e._z,o=e._w;return this._x=n*o+l*u+s*a-r*c,this._y=s*o+l*c+r*u-n*a,this._z=r*o+l*a+n*c-s*u,this._w=l*o-n*u-s*c-r*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,l=t._w,u=this.dot(t);u<0&&(n=-n,s=-s,r=-r,l=-l,u=-u);let c=1-e;if(u<.9995){let a=Math.acos(u),o=Math.sin(a);c=Math.sin(c*a)/o,e=Math.sin(e*a)/o,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+l*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+l*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,l=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*l,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*l,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,l=t.y,u=t.z,c=t.w,a=2*(l*s-u*n),o=2*(u*e-r*s),h=2*(r*n-l*e);return this.x=e+c*a+l*h-u*o,this.y=n+c*o+u*a-r*h,this.z=s+c*h+r*o-l*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,l=e.x,u=e.y,c=e.z;return this.x=s*c-r*u,this.y=r*l-n*c,this.z=n*u-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new V,bh=new bi,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,l,u,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,l,u,c,a)}set(t,e,n,s,r,l,u,c,a){let o=this.elements;return o[0]=t,o[1]=s,o[2]=u,o[3]=e,o[4]=r,o[5]=c,o[6]=n,o[7]=l,o[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,l=n[0],u=n[3],c=n[6],a=n[1],o=n[4],h=n[7],f=n[2],p=n[5],m=n[8],v=s[0],g=s[3],d=s[6],x=s[1],E=s[4],y=s[7],M=s[2],A=s[5],_=s[8];return r[0]=l*v+u*x+c*M,r[3]=l*g+u*E+c*A,r[6]=l*d+u*y+c*_,r[1]=a*v+o*x+h*M,r[4]=a*g+o*E+h*A,r[7]=a*d+o*y+h*_,r[2]=f*v+p*x+m*M,r[5]=f*g+p*E+m*A,r[8]=f*d+p*y+m*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8];return e*l*o-e*u*a-n*r*o+n*u*c+s*r*a-s*l*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8],h=o*l-u*a,f=u*c-o*r,p=a*r-l*c,m=e*h+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(s*a-o*n)*v,t[2]=(u*n-s*l)*v,t[3]=f*v,t[4]=(o*e-s*c)*v,t[5]=(s*r-u*e)*v,t[6]=p*v,t[7]=(n*c-a*e)*v,t[8]=(l*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,l,u){let c=Math.cos(r),a=Math.sin(r);return this.set(n*c,n*a,-n*(c*l+a*u)+l+t,-s*a,s*c,-s*(-a*l+c*u)+u+e,0,0,1),this}scale(t,e){return xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jo.makeScale(t,e)),this}rotate(t){return xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jo.makeRotation(-t)),this}translate(t,e){return xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jo=new Ht,Mh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){let i={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(s,r,l){return this.enabled===!1||r===l||!r||!l||(this.spaces[r].transfer===ie&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===ie&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bs]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:Mh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Mh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Qt=lf();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $n(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zn,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zn===void 0&&(zn=ks("canvas")),zn.width=t.width,zn.height=t.height;let s=zn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let l=0;l<r.length;l++)r[l]=ki(r[l]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ki(e[n]/255)*255):e[n]=ki(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hf=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let l=0,u=s.length;l<u;l++)s[l].isDataTexture?r.push(Zo(s[l].image)):r.push(Zo(s[l]))}else r=Zo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var cf=0,jo=new V,ke=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=Ie,l=Yi,u=di,c=$e,a=i.DEFAULT_ANISOTROPY,o=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ms(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=l,this.anisotropy=a,this.format=u,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Pl;ke.DEFAULT_ANISOTROPY=1;var oe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*s+l[12]*r,this.y=l[1]*e+l[5]*n+l[9]*s+l[13]*r,this.z=l[2]*e+l[6]*n+l[10]*s+l[14]*r,this.w=l[3]*e+l[7]*n+l[11]*s+l[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,a=c[0],o=c[4],h=c[8],f=c[1],p=c[5],m=c[9],v=c[2],g=c[6],d=c[10];if(Math.abs(o-f)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(o+f)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(a+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(a+1)/2,y=(p+1)/2,M=(d+1)/2,A=(o+f)/4,_=(h+v)/4,S=(m+g)/4;return E>y&&E>M?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=_/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=S/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(f-o)*(f-o));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-v)/x,this.z=(f-o)/x,this.w=Math.acos((a+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ke({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ie,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,l=this.textures.length;r<l;r++){let u=this.textures[r],c=u.images?u.images[0]:u.image;c.width=t,c.height=e,c.depth=n,u.isData3DTexture!==!0&&(u.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gs=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g)}set(t,e,n,s,r,l,u,c,a,o,h,f,p,m,v,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=l,d[9]=u,d[13]=c,d[2]=a,d[6]=o,d[10]=h,d[14]=f,d[3]=p,d[7]=m,d[11]=v,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/kn.setFromMatrixColumn(t,0).length(),r=1/kn.setFromMatrixColumn(t,1).length(),l=1/kn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,l=Math.cos(n),u=Math.sin(n),c=Math.cos(s),a=Math.sin(s),o=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=l*o,p=l*h,m=u*o,v=u*h;e[0]=c*o,e[4]=-c*h,e[8]=a,e[1]=p+m*a,e[5]=f-v*a,e[9]=-u*c,e[2]=v-f*a,e[6]=m+p*a,e[10]=l*c}else if(t.order==="YXZ"){let f=c*o,p=c*h,m=a*o,v=a*h;e[0]=f+v*u,e[4]=m*u-p,e[8]=l*a,e[1]=l*h,e[5]=l*o,e[9]=-u,e[2]=p*u-m,e[6]=v+f*u,e[10]=l*c}else if(t.order==="ZXY"){let f=c*o,p=c*h,m=a*o,v=a*h;e[0]=f-v*u,e[4]=-l*h,e[8]=m+p*u,e[1]=p+m*u,e[5]=l*o,e[9]=v-f*u,e[2]=-l*a,e[6]=u,e[10]=l*c}else if(t.order==="ZYX"){let f=l*o,p=l*h,m=u*o,v=u*h;e[0]=c*o,e[4]=m*a-p,e[8]=f*a+v,e[1]=c*h,e[5]=v*a+f,e[9]=p*a-m,e[2]=-a,e[6]=u*c,e[10]=l*c}else if(t.order==="YZX"){let f=l*c,p=l*a,m=u*c,v=u*a;e[0]=c*o,e[4]=v-f*h,e[8]=m*h+p,e[1]=h,e[5]=l*o,e[9]=-u*o,e[2]=-a*o,e[6]=p*h+m,e[10]=f-v*h}else if(t.order==="XZY"){let f=l*c,p=l*a,m=u*c,v=u*a;e[0]=c*o,e[4]=-h,e[8]=a*o,e[1]=f*h+v,e[5]=l*o,e[9]=p*h-m,e[2]=m*h-p,e[6]=u*o,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,ff)}lookAt(t,e,n){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),rn.crossVectors(n,Ke),rn.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),rn.crossVectors(n,Ke)),rn.normalize(),Dr.crossVectors(Ke,rn),s[0]=rn.x,s[4]=Dr.x,s[8]=Ke.x,s[1]=rn.y,s[5]=Dr.y,s[9]=Ke.y,s[2]=rn.z,s[6]=Dr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,l=n[0],u=n[4],c=n[8],a=n[12],o=n[1],h=n[5],f=n[9],p=n[13],m=n[2],v=n[6],g=n[10],d=n[14],x=n[3],E=n[7],y=n[11],M=n[15],A=s[0],_=s[4],S=s[8],D=s[12],R=s[1],I=s[5],L=s[9],T=s[13],P=s[2],U=s[6],O=s[10],N=s[14],H=s[3],F=s[7],W=s[11],at=s[15];return r[0]=l*A+u*R+c*P+a*H,r[4]=l*_+u*I+c*U+a*F,r[8]=l*S+u*L+c*O+a*W,r[12]=l*D+u*T+c*N+a*at,r[1]=o*A+h*R+f*P+p*H,r[5]=o*_+h*I+f*U+p*F,r[9]=o*S+h*L+f*O+p*W,r[13]=o*D+h*T+f*N+p*at,r[2]=m*A+v*R+g*P+d*H,r[6]=m*_+v*I+g*U+d*F,r[10]=m*S+v*L+g*O+d*W,r[14]=m*D+v*T+g*N+d*at,r[3]=x*A+E*R+y*P+M*H,r[7]=x*_+E*I+y*U+M*F,r[11]=x*S+E*L+y*O+M*W,r[15]=x*D+E*T+y*N+M*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],l=t[1],u=t[5],c=t[9],a=t[13],o=t[2],h=t[6],f=t[10],p=t[14],m=t[3],v=t[7],g=t[11],d=t[15],x=c*p-a*f,E=u*p-a*h,y=u*f-c*h,M=l*p-a*o,A=l*f-c*o,_=l*h-u*o;return e*(v*x-g*E+d*y)-n*(m*x-g*M+d*A)+s*(m*E-v*M+d*_)-r*(m*y-v*A+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],l=t[5],u=t[9],c=t[2],a=t[6],o=t[10];return e*(l*o-u*a)-n*(r*o-u*c)+s*(r*a-l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],l=t[4],u=t[5],c=t[6],a=t[7],o=t[8],h=t[9],f=t[10],p=t[11],m=t[12],v=t[13],g=t[14],d=t[15],x=e*u-n*l,E=e*c-s*l,y=e*a-r*l,M=n*c-s*u,A=n*a-r*u,_=s*a-r*c,S=o*v-h*m,D=o*g-f*m,R=o*d-p*m,I=h*g-f*v,L=h*d-p*v,T=f*d-p*g,P=x*T-E*L+y*I+M*R-A*D+_*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=(u*T-c*L+a*I)*U,t[1]=(s*L-n*T-r*I)*U,t[2]=(v*_-g*A+d*M)*U,t[3]=(f*A-h*_-p*M)*U,t[4]=(c*R-l*T-a*D)*U,t[5]=(e*T-s*R+r*D)*U,t[6]=(g*y-m*_-d*E)*U,t[7]=(o*_-f*y+p*E)*U,t[8]=(l*L-u*R+a*S)*U,t[9]=(n*R-e*L-r*S)*U,t[10]=(m*A-v*y+d*x)*U,t[11]=(h*y-o*A-p*x)*U,t[12]=(u*D-l*I-c*S)*U,t[13]=(e*I-n*D+s*S)*U,t[14]=(v*E-m*M-g*x)*U,t[15]=(o*M-h*E+f*x)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,l=t.x,u=t.y,c=t.z,a=r*l,o=r*u;return this.set(a*l+n,a*u-s*c,a*c+s*u,0,a*u+s*c,o*u+n,o*c-s*l,0,a*c-s*u,o*c+s*l,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,l){return this.set(1,n,r,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,l=e._y,u=e._z,c=e._w,a=r+r,o=l+l,h=u+u,f=r*a,p=r*o,m=r*h,v=l*o,g=l*h,d=u*h,x=c*a,E=c*o,y=c*h,M=n.x,A=n.y,_=n.z;return s[0]=(1-(v+d))*M,s[1]=(p+y)*M,s[2]=(m-E)*M,s[3]=0,s[4]=(p-y)*A,s[5]=(1-(f+d))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(m+E)*_,s[9]=(g-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let l=kn.set(s[0],s[1],s[2]).length(),u=kn.set(s[4],s[5],s[6]).length(),c=kn.set(s[8],s[9],s[10]).length();r<0&&(l=-l),oi.copy(this);let a=1/l,o=1/u,h=1/c;return oi.elements[0]*=a,oi.elements[1]*=a,oi.elements[2]*=a,oi.elements[4]*=o,oi.elements[5]*=o,oi.elements[6]*=o,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,e.setFromRotationMatrix(oi),n.x=l,n.y=u,n.z=c,this}makePerspective(t,e,n,s,r,l,u=ni,c=!1){let a=this.elements,o=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,v;if(c)m=r/(l-r),v=l*r/(l-r);else if(u===ni)m=-(l+r)/(l-r),v=-2*l*r/(l-r);else if(u===zs)m=-l/(l-r),v=-l*r/(l-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return a[0]=o,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=h,a[9]=p,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=v,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,r,l,u=ni,c=!1){let a=this.elements,o=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,v;if(c)m=1/(l-r),v=l/(l-r);else if(u===ni)m=-2/(l-r),v=-(l+r)/(l-r);else if(u===zs)m=-1/(l-r),v=-r/(l-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return a[0]=o,a[4]=0,a[8]=0,a[12]=f,a[1]=0,a[5]=h,a[9]=0,a[13]=p,a[2]=0,a[6]=0,a[10]=m,a[14]=v,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},kn=new V,oi=new ae,uf=new V(0,0,0),ff=new V(1,1,1),rn=new V,Dr=new V,Ke=new V,Sh=new ae,Eh=new bi,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],l=s[4],u=s[8],c=s[1],a=s[5],o=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-o,p),this._z=Math.atan2(-l,r)):(this._x=Math.atan2(f,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-l,a)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-l,a));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-o,a),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(u,p));break;case"XZY":this._z=Math.asin(-Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,a),this._y=Math.atan2(u,r)):(this._x=Math.atan2(-o,p),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},df=0,wh=new V,Gn=new bi,Ni=new ae,Nr=new V,ws=new V,pf=new V,mf=new bi,Rh=new V(1,0,0),Ph=new V(0,1,0),Ch=new V(0,0,1),Lh={type:"added"},gf={type:"removed"},Hn={type:"childadded",child:null},$o={type:"childremoved",child:null},tl=!0,el=!0,si=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new hn,n=new bi,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ht}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.multiply(Gn),this}rotateOnWorldAxis(t,e){return Gn.setFromAxisAngle(t,e),this.quaternion.premultiply(Gn),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ph,t)}rotateZ(t){return this.rotateOnAxis(Ch,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ph,t)}translateZ(t){return this.translateOnAxis(Ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nr.copy(t):Nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(ws,Nr,this.up):Ni.lookAt(Nr,ws,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Gn.setFromRotationMatrix(Ni),this.quaternion.premultiply(Gn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lh),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gf),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lh),Hn.child=t,this.dispatchEvent(Hn),Hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,l=s.length;r<l;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,t,pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,mf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let l=0,u=r.length;l<u;l++)r[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(u=>({...u})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(u,c){return u[c.uuid]===void 0&&(u[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let c=u.shapes;if(Array.isArray(c))for(let a=0,o=c.length;a<o;a++){let h=c[a];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let c=0,a=this.material.length;c<a;c++)u.push(r(t.materials,this.material[c]));s.material=u}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){let c=this.animations[u];s.animations.push(r(t.animations,c))}}if(e){let u=l(t.geometries),c=l(t.materials),a=l(t.textures),o=l(t.images),h=l(t.shapes),f=l(t.skeletons),p=l(t.animations),m=l(t.nodes);u.length>0&&(n.geometries=u),c.length>0&&(n.materials=c),a.length>0&&(n.textures=a),o.length>0&&(n.images=o),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function l(u){let c=[];for(let a in u){let o=u[a];delete o.metadata,c.push(o)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};si.DEFAULT_UP=new V(0,1,0);var Ze=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,l=null,u=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){l=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,n),d=this._getHandJoint(a,v);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let o=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],f=o.position.distanceTo(h.position),p=.02,m=.005;a.inputState.pinching&&f>p+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&f<=p-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return u!==null&&(u.visible=s!==null),c!==null&&(c.visible=r!==null),a!==null&&(a.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function il(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=Vl(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,l=2*n-r;this.r=il(l,r,t+1/3),this.g=il(l,r,t),this.b=il(l,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,l=s[1],u=s[2];switch(l){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],l=r.length;if(l===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Bc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ki(t.r),this.g=ki(t.g),this.b=ki(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Qt.workingToColorSpace(ze.copy(this),t),Math.round(Zt(ze.r*255,0,255))*65536+Math.round(Zt(ze.g*255,0,255))*256+Math.round(Zt(ze.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,l=Math.max(n,s,r),u=Math.min(n,s,r),c,a,o=(u+l)/2;if(u===l)c=0,a=0;else{let h=l-u;switch(a=o<=.5?h/(l+u):h/(2-l-u),l){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=a,t.l=o,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Je){Qt.workingToColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Mn),li.s===0&&(li.h=Mn.h),Mn.s===0&&(Mn.h=li.h);let n=Ns(li.h,Mn.h,e),s=Ns(li.s,Mn.s,e),r=Ns(li.l,Mn.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Ot;Ot.NAMES=Bc;var as=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new V,Fi=new V,nl=new V,Bi=new V,Vn=new V,Wn=new V,Ih=new V,sl=new V,rl=new V,al=new V,ol=new oe,ll=new oe,hl=new oe,Vs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Fi.subVectors(n,e),nl.subVectors(t,e);let l=hi.dot(hi),u=hi.dot(Fi),c=hi.dot(nl),a=Fi.dot(Fi),o=Fi.dot(nl),h=l*a-u*u;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(a*c-u*o)*f,m=(l*o-u*c)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,l,u,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(l,Bi.y),c.addScaledVector(u,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,l){return ol.setScalar(0),ll.setScalar(0),hl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),hl.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(ol,r.x),l.addScaledVector(ll,r.y),l.addScaledVector(hl,r.z),l}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Fi.subVectors(t,e),hi.cross(Fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),hi.cross(Fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,l,u;Vn.subVectors(s,n),Wn.subVectors(r,n),sl.subVectors(t,n);let c=Vn.dot(sl),a=Wn.dot(sl);if(c<=0&&a<=0)return e.copy(n);rl.subVectors(t,s);let o=Vn.dot(rl),h=Wn.dot(rl);if(o>=0&&h<=o)return e.copy(s);let f=c*h-o*a;if(f<=0&&c>=0&&o<=0&&c-o>0)return l=c/(c-o),e.copy(n).addScaledVector(Vn,l);al.subVectors(t,r);let p=Vn.dot(al),m=Wn.dot(al);if(m>=0&&p<=m)return e.copy(r);let v=p*a-c*m;if(v<=0&&a>=0&&m<=0)return u=a/(a-m),e.copy(n).addScaledVector(Wn,u);let g=o*m-p*h;if(g<=0&&h-o>=0&&p-m>=0)return Ih.subVectors(r,s),u=(h-o)/(h-o+(p-m)),e.copy(s).addScaledVector(Ih,u);let d=1/(g+v+f);return l=v*d,u=f*d,e.copy(n).addScaledVector(Vn,l).addScaledVector(Wn,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,u=r.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,ci):ci.fromBufferAttribute(r,l),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,l=s.length;r<l;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rs),Br.subVectors(this.max,Rs),qn.subVectors(t.a,Rs),Xn.subVectors(t.b,Rs),Yn.subVectors(t.c,Rs),!cl(_f,qn,Xn,Yn,Br)))return!1;an.subVectors(Xn,qn),on.subVectors(Yn,Xn),Tn.subVectors(qn,Yn);let e=[0,-an.z,an.y,0,-on.z,on.y,0,-Tn.z,Tn.y,an.z,0,-an.x,on.z,0,-on.x,Tn.z,0,-Tn.x,-an.y,an.x,0,-on.y,on.x,0,-Tn.y,Tn.x,0];return cl(e,qn,Xn,Yn,Br)?(Or.crossVectors(an,on),e=[Or.x,Or.y,Or.z],cl(e,qn,Xn,Yn,Br)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,Fr=new Mi,qn=new V,Xn=new V,Yn=new V,an=new V,on=new V,Tn=new V,Rs=new V,Br=new V,Or=new V,Sn=new V,_f=[1,0,0,0,1,0,0,0,1];function cl(i,t,e,n,s){for(let r=0,l=i.length-3;r<=l;r+=3){Sn.fromArray(i,r);let u=s.x*Math.abs(Sn.x)+s.y*Math.abs(Sn.y)+s.z*Math.abs(Sn.z),c=t.dot(Sn),a=e.dot(Sn),o=n.dot(Sn);if(Math.max(-Math.max(c,a,o),Math.min(c,a,o))>u)return!1}return!0}var Te=new V,zr=new Bt,xf=0,qe=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fc(t,this.array)}};var Ws=class extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qs=class extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=new Mi,Ps=new V,ul=new V,Ti=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,l=t.length;r<l;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(ul)),this.expandByPoint(Ps.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Af=0,ii=new ae,fl=new si,Kn=new V,Qe=new Mi,Cs=new Mi,gi=new V,kr=new V,Gr=new V,Se=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vu(t)?qs:Ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,n){return ii.makeTranslation(t,e,n),this.applyMatrix4(ii),this}scale(t,e,n){return ii.makeScale(t,e,n),this.applyMatrix4(ii),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let l=t[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Qe.setFromBufferAttribute(r),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,Qe.min),Gr.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(kr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let r=0,l=e.length;r<l;r++){let u=e[r];Cs.setFromBufferAttribute(u),this.morphTargetsRelative?(kr.addVectors(Qe.min,Cs.min),Gr.addVectors(Qe.max,Cs.max),Qe.expandByPoint(kr),Qe.expandByPoint(Gr)):(Qe.expandByPoint(Cs.min),Qe.expandByPoint(Cs.max))}Qe.getCenter(n);let s=0;for(let r=0,l=t.count;r<l;r++)gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(gi));if(e)for(let r=0,l=e.length;r<l;r++){let u=e[r],c=this.morphTargetsRelative;for(let a=0,o=u.count;a<o;a++)gi.fromBufferAttribute(u,a),c&&(Kn.fromBufferAttribute(t,a),gi.add(Kn)),s=Math.max(s,n.distanceToSquared(gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let u=[],c=[],a=new Uint8Array(n.count);for(let D=0;D<n.count;D++)u[D]=new V,c[D]=new V;let o=new V,h=new V,f=new V,p=new Bt,m=new Bt,v=new Bt,g=new V,d=new V;function x(D,R,I){a[D]=a[R]=a[I]=1,o.fromBufferAttribute(n,D),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,I),p.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,I),h.sub(o),f.sub(o),m.sub(p),v.sub(p);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(L),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(L),u[D].add(g),u[R].add(g),u[I].add(g),c[D].add(d),c[R].add(d),c[I].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,R=E.length;D<R;++D){let I=E[D],L=I.start,T=I.count;for(let P=L,U=Math.min(t.count,L+T);P<U;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new V,M=new V,A=new V,_=new V;function S(D){A.fromBufferAttribute(s,D),_.copy(A);let R=u[D];y.copy(R),y.sub(A.multiplyScalar(A.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),M.crossVectors(_,R);let L=M.dot(c[D])<0?-1:1;l.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,R=n.count;D<R;++D)a[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new V,r=new V,l=new V,u=new V,c=new V,a=new V,o=new V,h=new V;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),l.fromBufferAttribute(e,g),o.subVectors(l,r),h.subVectors(s,r),o.cross(h),u.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),u.add(o),c.add(o),a.add(o),n.setXYZ(m,u.x,u.y,u.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),l.fromBufferAttribute(e,f+2),o.subVectors(l,r),h.subVectors(s,r),o.cross(h),n.setXYZ(f+0,o.x,o.y,o.z),n.setXYZ(f+1,o.x,o.y,o.z),n.setXYZ(f+2,o.x,o.y,o.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gi.fromBufferAttribute(t,e),gi.normalize(),t.setXYZ(e,gi.x,gi.y,gi.z)}toNonIndexed(){function t(u,c){let a=u.array,o=u.itemSize,h=u.normalized,f=new a.constructor(c.length*o),p=0,m=0;for(let v=0,g=c.length;v<g;v++){u.isInterleavedBufferAttribute?p=c[v]*u.data.stride+u.offset:p=c[v]*o;for(let d=0;d<o;d++)f[m++]=a[p++]}return new qe(f,o,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let u in s){let c=s[u],a=t(c,n);e.setAttribute(u,a)}let r=this.morphAttributes;for(let u in r){let c=[],a=r[u];for(let o=0,h=a.length;o<h;o++){let f=a[o],p=t(f,n);c.push(p)}e.morphAttributes[u]=c}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let u=0,c=l.length;u<c;u++){let a=l[u];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let a=n[c];t.data.attributes[c]=a.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],o=[];for(let h=0,f=a.length;h<f;h++){let p=a[h];o.push(p.toJSON(t.data))}o.length>0&&(s[c]=o,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let a in s){let o=s[a];this.setAttribute(a,o.clone(e))}let r=t.morphAttributes;for(let a in r){let o=[],h=r[a];for(let f=0,p=h.length;f<p;f++)o.push(h[f].clone(e));this.morphAttributes[a]=o}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let a=0,o=l.length;a<o;a++){let h=l[a];this.addGroup(h.start,h.count,h.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new V,bf=new V,Mf=new Ht,ui=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(s,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Tf=0,Gi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Wi,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=fs,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let l=[];for(let u in r){let c=r[u];delete c.metadata,l.push(c)}return l}if(e){let r=s(t.textures),l=s(t.images);r.length>0&&(n.textures=r),l.length>0&&(n.images=l)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zi=new V,pl=new V,Hr=new V,Vr=new V,os=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,l=-this.direction.dot(Hr),u=Vr.dot(this.direction),c=-Vr.dot(Hr),a=Vr.lengthSq(),o=Math.abs(1-l*l),h,f,p,m;if(o>0)if(h=l*c-u,f=l*u-c,m=r*o,h>=0)if(f>=-m)if(f<=m){let v=1/o;h*=v,f*=v,p=h*(h+l*f+2*u)+f*(l*h+f+2*c)+a}else f=r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;else f=-r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;else f<=-m?(h=Math.max(0,-(-l*r+u)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+a):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+a):(h=Math.max(0,-(l*r+u)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+a);else f=l>0?-r:r,h=Math.max(0,-(l*f+u)),p=-h*h+f*(f+2*c)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pl).addScaledVector(Hr,f),p}intersectSphere(t,e){if(t.radius<0)return null;zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let l=Math.sqrt(r-s),u=n-l,c=n+l;return c<0?null:u<0?this.at(c,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,l,u,c,a=1/this.direction.x,o=1/this.direction.y,h=1/this.direction.z,f=this.origin;return a>=0?(n=(t.min.x-f.x)*a,s=(t.max.x-f.x)*a):(n=(t.max.x-f.x)*a,s=(t.min.x-f.x)*a),o>=0?(r=(t.min.y-f.y)*o,l=(t.max.y-f.y)*o):(r=(t.max.y-f.y)*o,l=(t.min.y-f.y)*o),n>l||r>s||((r>n||isNaN(n))&&(n=r),(l<s||isNaN(s))&&(s=l),h>=0?(u=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(u=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||u>s)||((u>n||n!==n)&&(n=u),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){let l=this.origin,u=this.direction,c=u.x,a=u.y,o=u.z,h=t.x-l.x,f=t.y-l.y,p=t.z-l.z,m=e.x-l.x,v=e.y-l.y,g=e.z-l.z,d=n.x-l.x,x=n.y-l.y,E=n.z-l.z,y=Math.abs(c),M=Math.abs(a),A=Math.abs(o),_,S,D,R,I,L,T,P,U,O,N,H;if(y>=M&&y>=A?(D=c,L=h,U=m,H=d,c>=0?(_=a,S=o,R=f,I=p,T=v,P=g,O=x,N=E):(_=o,S=a,R=p,I=f,T=g,P=v,O=E,N=x)):M>=A?(D=a,L=f,U=v,H=x,a>=0?(_=o,S=c,R=p,I=h,T=g,P=m,O=E,N=d):(_=c,S=o,R=h,I=p,T=m,P=g,O=d,N=E)):(D=o,L=p,U=g,H=E,o>=0?(_=c,S=a,R=h,I=f,T=m,P=v,O=d,N=x):(_=a,S=c,R=f,I=h,T=v,P=m,O=x,N=d)),D===0)return null;let F=_/D,W=S/D,at=1/D,lt=R-F*L,Z=I-W*L,k=T-F*U,Q=P-W*U,et=O-F*H,ht=N-W*H,ot=et*Q-ht*k,pt=lt*ht-Z*et,Lt=k*Z-Q*lt;if(s){if(ot<0||pt<0||Lt<0)return null}else if((ot<0||pt<0||Lt<0)&&(ot>0||pt>0||Lt>0))return null;let st=ot+pt+Lt;if(st===0)return null;let bt=at*(ot*L+pt*U+Lt*H);return(st>0?bt<0:bt>0)?null:this.at(bt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new ae,En=new os,Wr=new Ti,Dh=new V,qr=new V,Xr=new V,Yr=new V,Nh=new V,Fh=new V,Bh=new V,Kr=new Bt,Qr=new Bt,Jr=new Bt,ml=new oe,Zr=new oe,Oh=new V,jr=new V,ge=class extends si{constructor(t=new Se,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],l=s.morphAttributes[t],u=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(l&&c){Zr.setScalar(0);for(let a=0,o=l.length;a<o;a++){let h=c[a];h!==0&&(ml.fromBufferAttribute(l[a],e),u?Zr.addScaledVector(ml,h):Zr.addScaledVector(ml.sub(n),h))}n.add(Zr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(Wr.containsPoint(En.origin)===!1&&(En.intersectSphere(Wr,Dh)===null||En.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),En.copy(t.ray).applyMatrix4(Uh),!(n.boundingBox!==null&&En.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,n){let s,r=this.geometry,l=this.material,u=r.index,c=r.attributes.position,a=r.attributes.uv,o=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(u!==null)if(Array.isArray(l))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=l[g.materialIndex],x=Math.max(g.start,p.start),E=Math.min(u.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,M=E;y<M;y+=3){let A=u.getX(y),_=u.getX(y+1),S=u.getX(y+2);s=$r(this,d,t,n,a,o,h,A,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(u.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let x=u.getX(g),E=u.getX(g+1),y=u.getX(g+2);s=$r(this,l,t,n,a,o,h,x,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(l))for(let m=0,v=f.length;m<v;m++){let g=f[m],d=l[g.materialIndex],x=Math.max(g.start,p.start),E=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,M=E;y<M;y+=3){let A=y,_=y+1,S=y+2;s=$r(this,d,t,n,a,o,h,A,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let g=m,d=v;g<d;g+=3){let x=g,E=g+1,y=g+2;s=$r(this,l,t,n,a,o,h,x,E,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Sf(i,t,e,n,s,r,l,u){let c;if(t.side===Ye?c=n.intersectTriangle(l,r,s,!0,u):c=n.intersectTriangle(s,r,l,t.side===gn,u),c===null)return null;jr.copy(u),jr.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(jr);return a<e.near||a>e.far?null:{distance:a,point:jr.clone(),object:i}}function $r(i,t,e,n,s,r,l,u,c,a){i.getVertexAttribute("position",u,qr),i.getVertexAttribute("position",c,Xr),i.getVertexAttribute("position",a,Yr);let o=Sf(i,t,e,n,qr,Xr,Yr,Oh);if(o){let h=new V;Vs.getBarycoord(Oh,qr,Xr,Yr,h),s&&(i.getVertexAttribute("uv",u,Kr),i.getVertexAttribute("uv",c,Qr),i.getVertexAttribute("uv",a,Jr),o.uv=new Bt().addScaledVector(Kr,h.x).addScaledVector(Qr,h.y).addScaledVector(Jr,h.z)),r&&(i.getVertexAttribute("uv1",u,Kr),i.getVertexAttribute("uv1",c,Qr),i.getVertexAttribute("uv1",a,Jr),o.uv1=new Bt().addScaledVector(Kr,h.x).addScaledVector(Qr,h.y).addScaledVector(Jr,h.z)),l&&(i.getVertexAttribute("normal",u,Nh),i.getVertexAttribute("normal",c,Fh),i.getVertexAttribute("normal",a,Bh),o.normal=new V().addScaledVector(Nh,h.x).addScaledVector(Fh,h.y).addScaledVector(Bh,h.z),o.normal.dot(n.direction)>0&&o.normal.multiplyScalar(-1));let f={a:u,b:c,c:a,normal:new V,materialIndex:0};Vs.getNormal(qr,Xr,Yr,f.normal),o.face=f,o.barycoord=h}return o}var Rn=class extends ke{constructor(t=null,e=1,n=1,s,r,l,u,c,a=xe,o=xe,h,f){super(null,l,u,c,a,o,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pn=class extends qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qn=new ae,zh=new ae,ta=[],kh=new Mi,Ef=new ae,Ls=new ge,Is=new Ti,Xs=class extends ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ef)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qn),kh.copy(t.boundingBox).applyMatrix4(Qn),this.boundingBox.union(kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qn),Is.copy(t.boundingSphere).applyMatrix4(Qn),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,l=t*r+1;for(let u=0;u<n.length;u++)n[u]=s[l+u]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qn),zh.multiplyMatrices(n,Qn),Ls.matrixWorld=zh,Ls.raycast(t,ta);for(let l=0,u=ta.length;l<u;l++){let c=ta[l];c.instanceId=r,c.object=this,e.push(c)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(s*this.count),s,this.count,ps,ti));let r=this.morphTexture.source.data.data,l=0;for(let a=0;a<n.length;a++)l+=n[a];let u=this.geometry.morphTargetsRelative?1:1-l,c=s*t;return r[c]=u,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wn=new Ti,wf=new Bt(.5,.5),ea=new V,Cn=class{constructor(t=new ui,e=new ui,n=new ui,s=new ui,r=new ui,l=new ui){this.planes=[t,e,n,s,r,l]}set(t,e,n,s,r,l){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(n),u[3].copy(s),u[4].copy(r),u[5].copy(l),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,l=r[0],u=r[1],c=r[2],a=r[3],o=r[4],h=r[5],f=r[6],p=r[7],m=r[8],v=r[9],g=r[10],d=r[11],x=r[12],E=r[13],y=r[14],M=r[15];if(s[0].setComponents(a-l,p-o,d-m,M-x).normalize(),s[1].setComponents(a+l,p+o,d+m,M+x).normalize(),s[2].setComponents(a+u,p+h,d+v,M+E).normalize(),s[3].setComponents(a-u,p-h,d-v,M-E).normalize(),n)s[4].setComponents(c,f,g,y).normalize(),s[5].setComponents(a-c,p-f,d-g,M-y).normalize();else if(s[4].setComponents(a-c,p-f,d-g,M-y).normalize(),e===ni)s[5].setComponents(a+c,p+f,d+g,M+y).normalize();else if(e===zs)s[5].setComponents(c,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wn)}intersectsSprite(t){wn.center.set(0,0,0);let e=wf.distanceTo(t.center);return wn.radius=.7071067811865476+e,wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(wn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ae,Ta=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cn),n[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Sa=class extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ea=new V,wa=new V,Hh=new ae,Us=new os,ia=new Ti,gl=new V,Vh=new V,Ra=class extends si{constructor(t=new Se,e=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ea.fromBufferAttribute(e,s-1),wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(wa);t.setAttribute("lineDistance",new he(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),ia.radius+=r,t.ray.intersectsSphere(ia)===!1)return;Hh.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Hh);let u=r/s.getMaxScaleOnAxis(),c=u*u,a=this.isLineSegments?2:1,o=n.index,f=n.attributes.position;if(o!==null){let p=Math.max(0,l.start),m=Math.min(o.count,l.start+l.count);for(let v=p,g=m-1;v<g;v+=a){let d=o.getX(v),x=o.getX(v+1),E=na(this,t,Us,c,d,x,v);E&&e.push(E)}if(this.isLineLoop){let v=o.getX(m-1),g=o.getX(p),d=na(this,t,Us,c,v,g,m-1);d&&e.push(d)}}else{let p=Math.max(0,l.start),m=Math.min(f.count,l.start+l.count);for(let v=p,g=m-1;v<g;v+=a){let d=na(this,t,Us,c,v,v+1,v);d&&e.push(d)}if(this.isLineLoop){let v=na(this,t,Us,c,m-1,p,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}};function na(i,t,e,n,s,r,l){let u=i.geometry.attributes.position;if(Ea.fromBufferAttribute(u,s),wa.fromBufferAttribute(u,r),e.distanceSqToSegment(Ea,wa,gl,Vh)>n)return;gl.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(gl);if(!(a<t.near||a>t.far))return{distance:a,point:Vh.clone().applyMatrix4(i.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:i}}var Wh=new V,qh=new V,Si=class extends Ra{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wh.fromBufferAttribute(e,s),qh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wh.distanceTo(qh);t.setAttribute("lineDistance",new he(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pa=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xh=new ae,Al=new os,sa=new Ti,ra=new V,un=class extends si{constructor(t=new Se,e=new Pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Xh.copy(s).invert(),Al.copy(t.ray).applyMatrix4(Xh);let u=r/s.getMaxScaleOnAxis(),c=u*u,a=n.index,h=n.attributes.position;if(a!==null){let f=Math.max(0,l.start),p=Math.min(a.count,l.start+l.count);for(let m=f,v=p;m<v;m++){let g=a.getX(m);ra.fromBufferAttribute(h,g),Yh(ra,g,c,s,t,e,this)}}else{let f=Math.max(0,l.start),p=Math.min(h.count,l.start+l.count);for(let m=f,v=p;m<v;m++)ra.fromBufferAttribute(h,m),Yh(ra,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,l=s.length;r<l;r++){let u=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=r}}}}};function Yh(i,t,e,n,s,r,l){let u=Al.distanceSqToPoint(i);if(u<e){let c=new V;Al.closestPointToPoint(i,c),c.applyMatrix4(n);let a=s.ray.origin.distanceTo(c);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(u),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}var Ys=class extends ke{constructor(t=[],e=Xi,n,s,r,l,u,c,a,o){super(t,e,n,s,r,l,u,c,a,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Hi=class extends ke{constructor(t,e,n=fi,s,r,l,u=xe,c=xe,a,o=yi,h=1){if(o!==yi&&o!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,l,u,c,o,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends Hi{constructor(t,e=fi,n=Xi,s,r,l=xe,u=xe,c,a=yi){let o={width:t,height:t,depth:1},h=[o,o,o,o,o,o];super(t,t,e,n,s,r,l,u,c,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fn=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:l};let u=this;s=Math.floor(s),r=Math.floor(r),l=Math.floor(l);let c=[],a=[],o=[],h=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,l,r,0),m("z","y","x",1,-1,n,e,-t,l,r,1),m("x","z","y",1,1,t,n,e,s,l,2),m("x","z","y",1,-1,t,n,-e,s,l,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(h,2));function m(v,g,d,x,E,y,M,A,_,S,D){let R=y/_,I=M/S,L=y/2,T=M/2,P=A/2,U=_+1,O=S+1,N=0,H=0,F=new V;for(let W=0;W<O;W++){let at=W*I-T;for(let lt=0;lt<U;lt++){let Z=lt*R-L;F[v]=Z*x,F[g]=at*E,F[d]=P,a.push(F.x,F.y,F.z),F[v]=0,F[g]=0,F[d]=A>0?1:-1,o.push(F.x,F.y,F.z),h.push(lt/_),h.push(1-W/S),N+=1}}for(let W=0;W<S;W++)for(let at=0;at<_;at++){let lt=f+at+U*W,Z=f+at+U*(W+1),k=f+(at+1)+U*(W+1),Q=f+(at+1)+U*W;c.push(lt,Z,Q),c.push(Z,k,Q),H+=6}u.addGroup(p,H,D),p+=H,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Js=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],l=[],u=[],c=[],a=new V,o=new Bt;l.push(0,0,0),u.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=n+h/e*s;a.x=t*Math.cos(p),a.y=t*Math.sin(p),l.push(a.x,a.y,a.z),u.push(0,0,1),o.x=(l[f]/t+1)/2,o.y=(l[f+1]/t+1)/2,c.push(o.x,o.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ca=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],l=[];u(s),a(n),o(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(l,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function u(x){let E=new V,y=new V,M=new V;for(let A=0;A<e.length;A+=3)p(e[A+0],E),p(e[A+1],y),p(e[A+2],M),c(E,y,M,x)}function c(x,E,y,M){let A=M+1,_=[];for(let S=0;S<=A;S++){_[S]=[];let D=x.clone().lerp(y,S/A),R=E.clone().lerp(y,S/A),I=A-S;for(let L=0;L<=I;L++)L===0&&S===A?_[S][L]=D:_[S][L]=D.clone().lerp(R,L/I)}for(let S=0;S<A;S++)for(let D=0;D<2*(A-S)-1;D++){let R=Math.floor(D/2);D%2===0?(f(_[S][R+1]),f(_[S+1][R]),f(_[S][R])):(f(_[S][R+1]),f(_[S+1][R+1]),f(_[S+1][R]))}}function a(x){let E=new V;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(x),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function o(){let x=new V;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let y=g(x)/2/Math.PI+.5,M=d(x)/Math.PI+.5;l.push(y,1-M)}m(),h()}function h(){for(let x=0;x<l.length;x+=6){let E=l[x+0],y=l[x+2],M=l[x+4],A=Math.max(E,y,M),_=Math.min(E,y,M);A>.9&&_<.1&&(E<.2&&(l[x+0]+=1),y<.2&&(l[x+2]+=1),M<.2&&(l[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,E){let y=x*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){let x=new V,E=new V,y=new V,M=new V,A=new Bt,_=new Bt,S=new Bt;for(let D=0,R=0;D<r.length;D+=9,R+=6){x.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),A.set(l[R+0],l[R+1]),_.set(l[R+2],l[R+3]),S.set(l[R+4],l[R+5]),M.copy(x).add(E).add(y).divideScalar(3);let I=g(M);v(A,R+0,x,I),v(_,R+2,E,I),v(S,R+4,y,I)}}function v(x,E,y,M){M<0&&x.x===1&&(l[E]=x.x-1),y.x===0&&y.z===0&&(l[E]=M/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zs=class i extends Ca{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xe=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,l=e/2,u=Math.floor(n),c=Math.floor(s),a=u+1,o=c+1,h=t/u,f=e/c,p=[],m=[],v=[],g=[];for(let d=0;d<o;d++){let x=d*f-l;for(let E=0;E<a;E++){let y=E*h-r;m.push(y,-x,0),v.push(0,0,1),g.push(E/u),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<u;x++){let E=x+a*d,y=x+a*(d+1),M=x+1+a*(d+1),A=x+1+a*d;p.push(E,y,A),p.push(y,M,A)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class extends Se{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let l=t.attributes.position,u=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:u.count,materialIndex:0}]);for(let a=0,o=c.length;a<o;++a){let h=c[a],f=h.start,p=h.count;for(let m=f,v=Math.min(u.count,f+p);m<v;m+=3)for(let g=0;g<3;g++){let d=u.getX(m+g),x=u.getX(m+(g+1)%3);s.fromBufferAttribute(l,d),r.fromBufferAttribute(l,x),Kh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let l=t.attributes.position;for(let u=0,c=l.count/3;u<c;u++)for(let a=0;a<3;a++){let o=3*u+a,h=3*u+(a+1)%3;s.fromBufferAttribute(l,o),r.fromBufferAttribute(l,h),Kh(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new he(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Kh(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Dn(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let l=0,u=s.length;l<u;l++)r[l]=s[l].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function He(i){let t={};for(let e=0;e<i.length;e++){let n=Dn(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Qi={clone:Dn,merge:He},Pf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dn(t.uniforms),this.uniformsGroups=Rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ls=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ia=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jn(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var dn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let l;e:{n:if(!(t<s)){for(let u=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===u)break;if(r=s,s=e[++n],t<s)break t}l=e.length;break e}if(!(t>=r)){let u=e[1];t<u&&(n=2,r=u);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}l=n,n=0;break e}break i}for(;n<l;){let u=n+l>>>1;t<e[u]?l=u:n=u+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let l=0;l!==s;++l)e[l]=n[r+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends dn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_l,endingEnd:_l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,l=t+1,u=s[r],c=s[l];if(u===void 0)switch(this.getSettings_().endingStart){case xl:r=t,u=2*e-n;break;case yl:r=s.length-2,u=e+s[r]-s[r+1];break;default:r=t,u=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xl:l=t,c=2*n-e;break;case yl:l=1,c=n+s[1]-s[0];break;default:l=t-1,c=e}let a=(n-e)*.5,o=this.valueSize;this._weightPrev=a/(e-u),this._weightNext=a/(c-n),this._offsetPrev=r*o,this._offsetNext=l*o}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),v=m*m,g=v*m,d=-f*g+2*f*v-f*m,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,E=(-1-p)*g+(1.5+p)*v+.5*m,y=p*g-p*v;for(let M=0;M!==u;++M)r[M]=d*l[o+M]+x*l[a+M]+E*l[c+M]+y*l[h+M];return r}},Da=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=(n-e)/(s-e),h=1-o;for(let f=0;f!==u;++f)r[f]=l[a+f]*h+l[c+f]*o;return r}},Na=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends dn{interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=t*u,a=c-u,o=this.inTangents,h=this.outTangents;if(!o||!h){let m=(n-e)/(s-e),v=1-m;for(let g=0;g!==u;++g)r[g]=l[a+g]*v+l[c+g]*m;return r}let f=u*2,p=t-1;for(let m=0;m!==u;++m){let v=l[a+m],g=l[c+m],d=p*f+m*2,x=h[d],E=h[d+1],y=t*f+m*2,M=o[y],A=o[y+1],_=If(n,e,x,M,s);r[m]=Oc(_,v,E,A,g)}return r}};function Oc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function If(i,t,e,n,s){let r=(i-t)/(s-t);for(let l=0;l<8;l++){let u=Oc(r,t,e,n,s)-i;if(Math.abs(u)<1e-10)break;let c=Lf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-u/c))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jn(e,this.TimeBufferType),this.values=Jn(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jn(t.times,Array),values:Jn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),aa(t.settings)&&(n.settings={inTangents:Jn(t.settings.inTangents,Array),outTangents:Jn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fs:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break;case vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;aa(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;aa(this.settings)&&(Zh(this.settings.inTangents,t),Zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,l=s-1;for(;r!==s&&n[r]<t;)++r;for(;l!==-1&&n[l]>e;)--l;if(++l,r!==0||l!==s){r>=l&&(l=Math.max(l,1),r=l-1);let u=this.getValueSize();this.times=n.slice(r,l),this.values=this.values.slice(r*u,l*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let u=0;u!==r;u++){let c=n[u];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,u,c),t=!1;break}if(l!==null&&l>c){Gt("KeyframeTrack: Out of order keys.",this,u,c,l),t=!1;break}l=c}if(s!==void 0&&qu(s))for(let u=0,c=s.length;u!==c;++u){let a=s[u];if(isNaN(a)){Gt("KeyframeTrack: Value is not a valid number.",this,u,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ca,r=t.length-1,l=1;for(let u=1;u<r;++u){let c=!1,a=t[u],o=t[u+1];if(a!==o&&(u!==1||a!==t[0]))if(s)c=!0;else{let h=u*n,f=h-n,p=h+n;for(let m=0;m!==n;++m){let v=e[h+m];if(v!==e[f+m]||v!==e[p+m]){c=!0;break}}}if(c){if(u!==l){t[l]=t[u];let h=u*n,f=l*n;for(let p=0;p!==n;++p)e[f+p]=e[h+p]}++l}}if(r>0){t[l]=t[r];for(let u=r*n,c=l*n,a=0;a!==n;++a)e[c+a]=e[u+a];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Zh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=ya;var pn=class extends je{constructor(t,e,n){super(t,e,n)}};pn.prototype.ValueTypeName="bool";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Fs;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var Oa=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Oa.prototype.ValueTypeName="number";var za=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,l=this.sampleValues,u=this.valueSize,c=(n-e)/(s-e),a=t*u;for(let o=a+u;a!==o;a+=4)bi.slerpFlat(r,0,l,a-u,l,a,c);return r}},$s=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends je{constructor(t,e,n){super(t,e,n)}};mn.prototype.ValueTypeName="string";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Fs;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,n){let s=this,r=!1,l=0,u=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(o){u++,r===!1&&s.onStart!==void 0&&s.onStart(o,l,u),r=!0},this.itemEnd=function(o){l++,s.onProgress!==void 0&&s.onProgress(o,l,u),l===u&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(o){s.onError!==void 0&&s.onError(o)},this.resolveURL=function(o){return o=o.normalize("NFC"),c?c(o):o},this.setURLModifier=function(o){return c=o,this},this.addHandler=function(o,h){return a.push(o,h),this},this.removeHandler=function(o){let h=a.indexOf(o);return h!==-1&&a.splice(h,2),this},this.getHandler=function(o){for(let h=0,f=a.length;h<f;h+=2){let p=a[h],m=a[h+1];if(p.global&&(p.lastIndex=0),p.test(o))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zc=new Ga,Ha=class{constructor(t){this.manager=t!==void 0?t:zc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var oa=new V,la=new bi,vi=new V,tr=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oa,la,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ln=new V,jh=new Bt,$h=new Bt,We=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ln.x,ln.y).multiplyScalar(-t/ln.z),ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ln.x,ln.y).multiplyScalar(-t/ln.z)}getViewSize(t,e){return this.getViewBounds(t,jh,$h),e.subVectors($h,jh)}setViewOffset(t,e,n,s,r,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let c=l.fullWidth,a=l.fullHeight;r+=l.offsetX*s/c,e-=l.offsetY*n/a,s*=l.width/c,n*=l.height/a}let u=this.filmOffset;u!==0&&(r+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hs=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,l=n+t,u=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,l=r+a*this.view.width,u-=o*this.view.offsetY,c=u-o*this.view.height}this.projectionMatrix.makeOrthographic(r,l,u,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Zn=-90,jn=1,cs=class extends si{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Zn,jn,t,e);s.layers=this.layers,this.add(s);let r=new We(Zn,jn,t,e);r.layers=this.layers,this.add(r);let l=new We(Zn,jn,t,e);l.layers=this.layers,this.add(l);let u=new We(Zn,jn,t,e);u.layers=this.layers,this.add(u);let c=new We(Zn,jn,t,e);c.layers=this.layers,this.add(c);let a=new We(Zn,jn,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,l,u,c]=e;for(let a of e)this.remove(a);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,l,u,c,a,o]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(h,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Va=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},er=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Uf.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Uf(){this._document.hidden===!1&&this.reset()}var Yl="\\[\\]\\.:\\/",Df=new RegExp("["+Yl+"]","g"),Kl="[^"+Yl+"]",Nf="[^"+Yl.replace("\\.","")+"]",Ff=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Bf=/(WCOD+)?/.source.replace("WCOD",Nf),Of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),kf=new RegExp("^"+Ff+Bf+Of+zf+"$"),Gf=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],bl=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Df,"")}static parseTrackName(t){let e=kf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let l=0;l<r.length;l++){let u=r[l];if(u.name===e||u.uuid===e)return u;let c=n(u.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(s)||ha.includes(r)){Gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let a=e.objectIndex;switch(n){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===a){a=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(a!==void 0){if(t[a]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let l=t[s];if(l===void 0){let a=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(l[r]===void 0){Gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=r}else l.fromArray!==void 0&&l.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(c=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=bl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var Ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ql(i,t,e,n){let s=Hf(n);switch(e){case Nl:return i*t;case ps:return i*t/s.components*s.byteLength;case Qa:return i*t/s.components*s.byteLength;case _n:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Fl:return i*t*3/s.components*s.byteLength;case di:return i*t*4/s.components*s.byteLength;case Za:return i*t*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:case eo:return Math.max(i,16)*Math.max(t,8)/4;case ja:case to:return Math.max(i,8)*Math.max(t,8)/2;case io:case no:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case gr:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mo:case To:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Eo:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vr:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hf(i){switch(i){case $e:case Ll:return{byteLength:1,components:1};case ds:case Il:case Ue:return{byteLength:2,components:1};case Ya:case Ka:return{byteLength:2,components:4};case fi:case Xa:case ti:return{byteLength:4,components:1};case Ul:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ou(){let i=null,t=!1,e=null,n=null;function s(r,l){n=i.requestAnimationFrame(s),e(r,l)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wf(i){let t=new WeakMap;function e(c,a){let o=c.array,h=c.usage,f=o.byteLength,p=i.createBuffer();i.bindBuffer(a,p),i.bufferData(a,o,h),c.onUploadCallback();let m;if(o instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)m=i.HALF_FLOAT;else if(o instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)m=i.SHORT;else if(o instanceof Uint32Array)m=i.UNSIGNED_INT;else if(o instanceof Int32Array)m=i.INT;else if(o instanceof Int8Array)m=i.BYTE;else if(o instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:p,type:m,bytesPerElement:o.BYTES_PER_ELEMENT,version:c.version,size:f}}function n(c,a,o){let h=a.array,f=a.updateRanges;if(i.bindBuffer(o,c),f.length===0)i.bufferSubData(o,0,h);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let v=f[p],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,v=f.length;m<v;m++){let g=f[m];i.bufferSubData(o,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(c,a){return c.start-a.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function l(c){c.isInterleavedBufferAttribute&&(c=c.data);let a=t.get(c);a&&(i.deleteBuffer(a.buffer),t.delete(c))}function u(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let o=t.get(c);if(o===void 0)t.set(c,e(c,a));else if(o.version<c.version){if(o.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,c,a),o.version=c.version}}return{get:r,remove:l,update:u}}var qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ed=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sd=`#ifdef USE_IRIDESCENCE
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
#endif`,rd=`#ifdef USE_BUMPMAP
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
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ud=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pd=`#define PI 3.141592653589793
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
} // validated`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ad=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pd=`#ifdef USE_FOG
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
#endif`,Ld=`#ifdef USE_GRADIENTMAP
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
}`,Id=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ud=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fd=`#ifdef USE_ANISOTROPY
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
#endif`,Bd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Hd=`uniform sampler2D dfgLUT;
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
}`,Vd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,qd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$d=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tp=`#if defined( USE_POINTS_UV )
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
#endif`,ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sp=`#if defined( USE_MORPHCOLORS )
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
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ap=`#ifdef USE_MORPHTARGETS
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
#endif`,op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dp=`#ifdef USE_NORMALMAP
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
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pp=`float getShadowMask() {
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
#endif`,Lp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#ifdef USE_TRANSMISSION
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qp=`uniform sampler2D t2D;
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform float backgroundBlurriness;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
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
}`,nm=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#define LAMBERT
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
}`,om=`#define LAMBERT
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
}`,lm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,um=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,dm=`#define PHONG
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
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
}`,_m=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,bm=`uniform float rotation;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:qf,alphahash_pars_fragment:Xf,alphamap_fragment:Yf,alphamap_pars_fragment:Kf,alphatest_fragment:Qf,alphatest_pars_fragment:Jf,aomap_fragment:Zf,aomap_pars_fragment:jf,batching_pars_vertex:$f,batching_vertex:td,begin_vertex:ed,beginnormal_vertex:id,bsdfs:nd,iridescence_fragment:sd,bumpmap_pars_fragment:rd,clipping_planes_fragment:ad,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ld,clipping_planes_vertex:hd,color_fragment:cd,color_pars_fragment:ud,color_pars_vertex:fd,color_vertex:dd,common:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:vd,emissivemap_fragment:_d,emissivemap_pars_fragment:xd,colorspace_fragment:yd,colorspace_pars_fragment:Ad,envmap_fragment:bd,envmap_common_pars_fragment:Md,envmap_pars_fragment:Td,envmap_pars_vertex:Sd,envmap_physical_pars_fragment:Fd,envmap_vertex:Ed,fog_vertex:wd,fog_pars_vertex:Rd,fog_fragment:Pd,fog_pars_fragment:Cd,gradientmap_pars_fragment:Ld,lightmap_pars_fragment:Id,lights_lambert_fragment:Ud,lights_lambert_pars_fragment:Dd,lights_pars_begin:Nd,lights_toon_fragment:Bd,lights_toon_pars_fragment:Od,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Hd,lights_fragment_begin:Vd,lights_fragment_maps:Wd,lights_fragment_end:qd,lightprobes_pars_fragment:Xd,logdepthbuf_fragment:Yd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:Jd,map_fragment:Zd,map_pars_fragment:jd,map_particle_fragment:$d,map_particle_pars_fragment:tp,metalnessmap_fragment:ep,metalnessmap_pars_fragment:ip,morphinstance_vertex:np,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:ap,morphtarget_vertex:op,normal_fragment_begin:lp,normal_fragment_maps:hp,normal_pars_fragment:cp,normal_pars_vertex:up,normal_vertex:fp,normalmap_pars_fragment:dp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:vp,opaque_fragment:_p,packing:xp,premultiplied_alpha_fragment:yp,project_vertex:Ap,dithering_fragment:bp,dithering_pars_fragment:Mp,roughnessmap_fragment:Tp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:wp,shadowmap_vertex:Rp,shadowmask_pars_fragment:Pp,skinbase_vertex:Cp,skinning_pars_vertex:Lp,skinning_vertex:Ip,skinnormal_vertex:Up,specularmap_fragment:Dp,specularmap_pars_fragment:Np,tonemapping_fragment:Fp,tonemapping_pars_fragment:Bp,transmission_fragment:Op,transmission_pars_fragment:zp,uv_pars_fragment:kp,uv_pars_vertex:Gp,uv_vertex:Hp,worldpos_vertex:Vp,background_vert:Wp,background_frag:qp,backgroundCube_vert:Xp,backgroundCube_frag:Yp,cube_vert:Kp,cube_frag:Qp,depth_vert:Jp,depth_frag:Zp,distance_vert:jp,distance_frag:$p,equirect_vert:tm,equirect_frag:em,linedashed_vert:im,linedashed_frag:nm,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:hm,meshnormal_vert:cm,meshnormal_frag:um,meshphong_vert:fm,meshphong_frag:dm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:_m,points_frag:xm,shadow_vert:ym,shadow_frag:Am,sprite_vert:bm,sprite_frag:Mm},Ar=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ys(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Dn(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Vi});r.uniforms.tEquirect.value=e;let l=new ge(s,r),u=e.minFilter;return e.minFilter===Yi&&(e.minFilter=Ie),new cs(1,10,this).update(t,l),e.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,n,s);t.setRenderTarget(r)}},Lo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cs(1,10,null),this._boxMesh=new ge(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Io(i,t,e){return new Ar(i,{minFilter:Yi,generateMipmaps:t,type:Ue,colorSpace:Bs,depthBuffer:e})}function vs(i,t,e){return new be({name:i,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:e,side:Ye,blending:Vi,depthTest:!1,depthWrite:!1})}function kc(i){return vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gc(i){return vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tm=256,Hc=256,Sm=512,jl=class{constructor(t){this._cubeMapGenerator=new Lo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(_r(6/r),16),Tm),u=Math.min(2*l,Hc),c=2/u,a=2/l,o=Math.max(Math.sqrt(Math.max(r*r-a*a/3-c*c/6,0)),.25*a);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Io(l,!1,!1),n.texture.minFilter=Ie);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Em());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(o*o),f.level.value=Math.log2(h.width/u),f.sourceSize.value=u,f.radius.value=l>16?Math.ceil(4*o/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xi||t.mapping===vn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_r(s),Hc),Sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Em(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Mt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pi={basic:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:He([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:He([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:He([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:He([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:He([Mt.points,Mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:He([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:He([Mt.common,Mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:He([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:He([Mt.sprite,Mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:He([Mt.common,Mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:He([Mt.lights,Mt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Pi.physical={uniforms:He([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Po={r:0,b:0,g:0},wm=new ae,lu=new Ht;lu.set(-1,0,0,0,1,0,0,0,1);function Rm(i,t,e,n,s,r){let l=new Ot(0),u=s===!0?0:1,c,a,o=null,h=0,f=null,p=new WeakMap,m=null;function v(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let _=A.mapping;(_===Xi||_===vn||_===cr||_===ur)&&M.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(M):A=t.get(A)}return A}function g(M){let A=M.background,_=p.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(M,_));let S=M.backgroundBlurriness;if(_.texture!==A||_.version!==A.pmremVersion||_.blurriness!==S){let D=A.image;if(!(D&&(A.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new jl(i)),_.renderTarget=m.fromTexture(A,S,_.renderTarget),_.texture!==A&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),A.addEventListener("dispose",_.onTextureDispose),_.texture=A),_.version=A.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function d(M){let A=!1,_=v(M);_===null?E(l,u):_&&_.isColor&&(E(_,1),A=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,A){let _=v(A);_&&_.isCubeTexture?(a===void 0&&(a=new ge(new fn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Dn(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(S,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=_,a.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(lu),a.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ie,(o!==_||h!==_.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,o=_,h=_.version,f=i.toneMapping),a.layers.enableAll(),M.unshift(a,a.geometry,a.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ge(new Xe(2,2),new be({name:"BackgroundMaterial",uniforms:Dn(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Qt.getTransfer(_.colorSpace)!==ie,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(o!==_||h!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,o=_,h=_.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function E(M,A){M.getRGB(Po,Xl(i)),e.buffers.color.setClear(Po.r,Po.g,Po.b,A,r)}function y(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return l},setClearColor:function(M,A=1){l.set(M),u=A,E(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(M){u=M,E(l,u)},render:d,addToRenderList:x,dispose:y}}function Pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,l=!1;function u(I,L,T,P,U){let O=!1,N=h(I,P,T,L);r!==N&&(r=N,a(r.object)),O=p(I,P,T,U),O&&m(I,P,T,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(O||l)&&(l=!1,y(I,L,T,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function a(I){return i.bindVertexArray(I)}function o(I){return i.deleteVertexArray(I)}function h(I,L,T,P){let U=P.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let N=I.isInstancedMesh===!0?I.id:0,H=O[N];H===void 0&&(H={},O[N]=H);let F=H[T.id];F===void 0&&(F={},H[T.id]=F);let W=F[U];return W===void 0&&(W=f(c()),F[U]=W),W}function f(I){let L=[],T=[],P=[];for(let U=0;U<e;U++)L[U]=0,T[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:T,attributeDivisors:P,object:I,attributes:{},index:null}}function p(I,L,T,P){let U=r.attributes,O=L.attributes,N=0,H=T.getAttributes();for(let F in H)if(H[F].location>=0){let at=U[F],lt=O[F];if(lt===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(lt=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(lt=I.instanceColor)),at===void 0||at.attribute!==lt||lt&&at.data!==lt.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function m(I,L,T,P){let U={},O=L.attributes,N=0,H=T.getAttributes();for(let F in H)if(H[F].location>=0){let at=O[F];at===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(at=I.instanceColor));let lt={};lt.attribute=at,at&&at.data&&(lt.data=at.data),U[F]=lt,N++}r.attributes=U,r.attributesNum=N,r.index=P}function v(){let I=r.newAttributes;for(let L=0,T=I.length;L<T;L++)I[L]=0}function g(I){d(I,0)}function d(I,L){let T=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;T[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),U[I]!==L&&(i.vertexAttribDivisor(I,L),U[I]=L)}function x(){let I=r.newAttributes,L=r.enabledAttributes;for(let T=0,P=L.length;T<P;T++)L[T]!==I[T]&&(i.disableVertexAttribArray(T),L[T]=0)}function E(I,L,T,P,U,O,N){N===!0?i.vertexAttribIPointer(I,L,T,U,O):i.vertexAttribPointer(I,L,T,P,U,O)}function y(I,L,T,P){v();let U=P.attributes,O=T.getAttributes(),N=L.defaultAttributeValues;for(let H in O){let F=O[H];if(F.location>=0){let W=U[H];if(W===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let at=W.normalized,lt=W.itemSize,Z=t.get(W);if(Z===void 0)continue;let k=Z.buffer,Q=Z.type,et=Z.bytesPerElement,ht=Q===i.INT||Q===i.UNSIGNED_INT||W.gpuType===Xa;if(W.isInterleavedBufferAttribute){let ot=W.data,pt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Lt=W.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let st=0;st<F.locationSize;st++)d(F.location+st,ot.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let st=0;st<F.locationSize;st++)g(F.location+st);i.bindBuffer(i.ARRAY_BUFFER,k);for(let st=0;st<F.locationSize;st++)E(F.location+st,lt/F.locationSize,Q,at,pt*et,(Lt+lt/F.locationSize*st)*et,ht)}else{if(W.isInstancedBufferAttribute){for(let ot=0;ot<F.locationSize;ot++)d(F.location+ot,W.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ot=0;ot<F.locationSize;ot++)g(F.location+ot);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ot=0;ot<F.locationSize;ot++)E(F.location+ot,lt/F.locationSize,Q,at,lt*et,lt/F.locationSize*ot*et,ht)}}else if(N!==void 0){let at=N[H];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(F.location,at);break;case 3:i.vertexAttrib3fv(F.location,at);break;case 4:i.vertexAttrib4fv(F.location,at);break;default:i.vertexAttrib1fv(F.location,at)}}}}x()}function M(){D();for(let I in n){let L=n[I];for(let T in L){let P=L[T];for(let U in P){let O=P[U];for(let N in O)o(O[N].object),delete O[N];delete P[U]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let T in L){let P=L[T];for(let U in P){let O=P[U];for(let N in O)o(O[N].object),delete O[N];delete P[U]}}delete n[I.id]}function _(I){for(let L in n){let T=n[L];for(let P in T){let U=T[P];if(U[I.id]===void 0)continue;let O=U[I.id];for(let N in O)o(O[N].object),delete O[N];delete U[I.id]}}}function S(I){for(let L in n){let T=n[L],P=I.isInstancedMesh===!0?I.id:0,U=T[P];if(U!==void 0){for(let O in U){let N=U[O];for(let H in N)o(N[H].object),delete N[H];delete U[O]}delete T[P],Object.keys(T).length===0&&delete n[L]}}}function D(){R(),l=!0,r!==s&&(r=s,a(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:D,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Cm(i,t,e){let n;function s(c){n=c}function r(c,a){i.drawArrays(n,c,a),e.update(a,n,1)}function l(c,a,o){o!==0&&(i.drawArraysInstanced(n,c,a,o),e.update(a,n,o))}function u(c,a,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,a,0,o);let f=0;for(let p=0;p<o;p++)f+=a[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=l,this.renderMultiDraw=u}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(_){return!(_!==di&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(_){let S=_===Ue&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$e&&_!==ti&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",o=c(a);o!==a&&(zt("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:l,textureTypeReadable:u,precision:a,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:M,samples:A}}function Im(i){let t=this,e=null,n=0,s=!1,r=!1,l=new ui,u=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,o(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=o(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,d=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?o(null):a();else{let x=r?0:n,E=x*4,y=d.clippingState||null;c.value=y,y=o(m,f,E,p);for(let M=0;M!==E;++M)y[M]=e[M];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function o(h,f,p,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let d=p+v*4,x=f.matrixWorldInverse;u.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let E=0,y=p;E!==v;++E,y+=4)l.copy(h[E]).applyMatrix4(x,u),l.normal.toArray(g,y),g[y+3]=l.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Vc=256,Um=3,Dm=20,hu=256,cu=16,Nm=3,Fm=new V,Bm=new Ot,Uo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:l=256,position:u=Fm}=r,c=this._renderer;this._setSize(l);let a=this._allocateTarget(),o=this._getSourceTarget(!0);e>0&&(o.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Bm));let g=new cs(n,s,o);return g.position.copy(u),g.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,t.background=v,e>0&&(o.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vc,_r(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===vn?this._setSize(t.image.length===0?Vc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Io(t,!1,!1),n=Math.log2(t)-Um;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Om(),this._integrationMaterial=zm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cu);for(let l=0;l<=n;l++){let u=i.lodToRoughness(l,n);if(l>n-Nm)r.roughness.value=u,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let c=u>0?Math.log2(e)+.5*Math.log2(6/(hu*Math.pow(u,4)))+.5:0;s.roughness.value=u,s.lodBias.value=c,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=km());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Om(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hu}u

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
	`)}function zm(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cu}},`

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
	`)}function km(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dm}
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
	`)}function Gm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?l(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===cr||p===ur)if(t.has(f)){let m=t.get(f).texture;return u(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Ar(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",a),u(v.texture,f.mapping)}else return null}}return f}function l(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===cr||p===ur,v=p===Xi||p===vn;if(m||v){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Uo(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return m&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new Uo(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",o),g.texture):null}}}return f}function u(f,p){return p===cr?f.mapping=Xi:p===ur&&(f.mapping=vn),f}function c(f){let p=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&p++;return p===m}function a(f){let p=f.target;p.removeEventListener("dispose",a);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function o(f){let p=f.target;p.removeEventListener("dispose",o);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Vm(i,t,e,n){let s={},r=new WeakMap,l=new FinalizationRegistry(m=>delete s[m]);function u(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",u),delete s[m.id],l.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",u),s[v.id]=new WeakRef(v),l.register(v,v.id,v),e.memory.geometries++),v}function o(m){let v=m.attributes;for(let g in v)t.update(v[g],i.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,E=g.count>=65535?qs:Ws,y=new E(Math.ceil(x/3)*6,1),M=y.array;if(v!==null){let _=v.array;d=v.version;for(let S=0,D=0;S<x;S+=3){let R=_[S+0],I=_[S+1],L=_[S+2];M[D++]=R,M[D++]=I,M[D++]=I,M[D++]=L,M[D++]=L,M[D++]=R}}else{d=g.version;for(let _=0,S=0;_<x;_+=3){let D=_+0,R=_+1,I=_+2;M[S++]=D,M[S++]=R,M[S++]=R,M[S++]=I,M[S++]=I,M[S++]=D}}y.version=d;let A=r.get(m);A&&t.remove(A),r.set(m,y)}function f(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:a,update:o,getWireframeAttribute:f,dispose:p}}function Wm(i,t,e){let n;function s(h){n=h}let r,l;function u(h){r=h.type,l=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*l),e.update(f,n,1)}function a(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*l,p),e.update(f,n,p))}function o(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];e.update(v,n,1)}this.setMode=s,this.setIndex=u,this.render=c,this.renderInstances=a,this.renderMultiDraw=o}function qm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,l,u){switch(e.calls++,l){case i.TRIANGLES:e.triangles+=u*(r/3);break;case i.LINES:e.lines+=u*(r/2);break;case i.LINE_STRIP:e.lines+=u*(r-1);break;case i.LINE_LOOP:e.lines+=u*r;break;case i.POINTS:e.points+=u*r;break;default:Gt("WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xm(i,t,e){let n=new WeakMap,s=new oe;function r(l,u,c){let a=l.morphTargetInfluences,o=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,h=o!==void 0?o.length:0,f=n.get(u);if(f===void 0||f.count!==h){let D=function(){_.dispose(),n.delete(u),u.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let p=u.morphAttributes.position!==void 0,m=u.morphAttributes.normal!==void 0,v=u.morphAttributes.color!==void 0,g=u.morphAttributes.position||[],d=u.morphAttributes.normal||[],x=u.morphAttributes.color||[],E=0;p===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let y=u.attributes.position.count*E,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*M*4*h),_=new Gs(A,y,M,h);_.type=ti,_.needsUpdate=!0;let S=E*4;for(let R=0;R<h;R++){let I=g[R],L=d[R],T=x[R],P=y*M*4*R;for(let U=0;U<I.count;U++){let O=U*S;p===!0&&(s.fromBufferAttribute(I,U),A[P+O+0]=s.x,A[P+O+1]=s.y,A[P+O+2]=s.z,A[P+O+3]=0),m===!0&&(s.fromBufferAttribute(L,U),A[P+O+4]=s.x,A[P+O+5]=s.y,A[P+O+6]=s.z,A[P+O+7]=0),v===!0&&(s.fromBufferAttribute(T,U),A[P+O+8]=s.x,A[P+O+9]=s.y,A[P+O+10]=s.z,A[P+O+11]=T.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Bt(y,M)},n.set(u,f),u.addEventListener("dispose",D)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let p=0;for(let v=0;v<a.length;v++)p+=a[v];let m=u.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ym(i,t,e,n,s){let r=new WeakMap;function l(a){let o=s.render.frame,h=a.geometry,f=t.get(a,h);if(r.get(f)!==o&&(t.update(f),r.set(f,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),r.get(a)!==o&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let p=a.skeleton;r.get(p)!==o&&(p.update(),r.set(p,o))}return f}function u(){r=new WeakMap}function c(a){let o=a.target;o.removeEventListener("dispose",c),n.releaseStatesOfObject(o),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:l,dispose:u}}var Km={[nr]:"LINEAR_TONE_MAPPING",[sr]:"REINHARD_TONE_MAPPING",[rr]:"CINEON_TONE_MAPPING",[ar]:"ACES_FILMIC_TONE_MAPPING",[lr]:"AGX_TONE_MAPPING",[hr]:"NEUTRAL_TONE_MAPPING",[or]:"CUSTOM_TONE_MAPPING"};function Qm(i,t,e,n,s,r){let l=new Re(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,c=null,a=null,o=new Se;o.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new ls({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ge(o,h),p=new hs(-1,1,1,-1,0,1),m=null,v=null,g=!1,d,x=null,E=[],y=!1,M=performance.now();this.setSize=function(A,_){l.setSize(A,_),u!==null&&u.setSize(A,_),c!==null&&c.setSize(A,_);for(let S=0;S<E.length;S++){let D=E[S];D.setSize&&D.setSize(A,_)}},this.setEffects=function(A){E=A,y=E.length>0&&E[0].isRenderPass===!0;let _=l.width,S=l.height;E.length>0&&u===null&&(u=new Re(_,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}),c=new Re(_,S,{type:Ue,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(R=>R.needsDepthTexture===!0);D!==(l.depthTexture!==null)&&(D===!0&&a===null&&(a=new Hi(_,S),r===!0&&(a.format=wi,a.type=Un)),l.dispose(),l.depthTexture=D?a:null,l.resolveDepthBuffer=D,l.storeMultisampledDepthBuffer=D);for(let R=0;R<E.length;R++){let I=E[R];I.setSize&&I.setSize(_,S),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(a)}},this.begin=function(A,_){if(g||A.toneMapping===Ei&&E.length===0)return!1;if(x=_,_!==null){let S=_.width,D=_.height;(l.width!==S||l.height!==D)&&this.setSize(S,D)}return y===!1&&A.setRenderTarget(l),d=A.toneMapping,A.toneMapping=Ei,!0},this.hasRenderPass=function(){return y},this.end=function(A){A.toneMapping=d,g=!0;let _=performance.now(),S=(_-M)/1e3;M=_;let D=l,R=u;for(let I=0;I<E.length;I++){let L=E[I];L.enabled!==!1&&(L.render(A,R,D,S),L.needsSwap!==!1&&(D=R,R=R===u?c:u))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,h.defines={},Qt.getTransfer(m)===ie&&(h.defines.SRGB_TRANSFER="");let I=Km[v];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(x),A.render(f,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),o.dispose(),h.dispose()}}var uu=new ke,fu=new Hi(1,1),du=new Ks(1),pu=new Gs,mu=new Ma,gu=new Ys,Wc=[],qc=[],Xc=new Float32Array(16),Yc=new Float32Array(9),Kc=new Float32Array(4);function _s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wc[s];if(r===void 0&&(r=new Float32Array(s),Wc[s]=r),t!==0){n.toArray(r,0);for(let l=1,u=0;l!==t;++l)u+=e,i[l].toArray(r,u)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function No(i,t){let e=qc[t];e===void 0&&(e=new Int32Array(t),qc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function tg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Pe(e,n))return;Kc.set(n),i.uniformMatrix2fv(this.addr,!1,Kc),Ce(e,n)}}function eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Pe(e,n))return;Yc.set(n),i.uniformMatrix3fv(this.addr,!1,Yc),Ce(e,n)}}function ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Pe(e,n))return;Xc.set(n),i.uniformMatrix4fv(this.addr,!1,Xc),Ce(e,n)}}function ng(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Fo(i){return i.version===0&&(i.compareFunction=kl,i.needsUpdate=!0),i}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fo(fu):r=uu,e.setTexture2D(t||r,s)}function fg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function dg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fo(du):r=gu,e.setTextureCube(t||r,s)}function pg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function mg(i){switch(i){case 5126:return Jm;case 35664:return Zm;case 35665:return jm;case 35666:return $m;case 35674:return tg;case 35675:return eg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return hg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(i,t){i.uniform1fv(this.addr,t)}function vg(i,t){let e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function _g(i,t){let e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function xg(i,t){let e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function yg(i,t){let e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ag(i,t){let e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bg(i,t){let e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mg(i,t){i.uniform1iv(this.addr,t)}function Tg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function Eg(i,t){i.uniform4iv(this.addr,t)}function wg(i,t){i.uniform1uiv(this.addr,t)}function Rg(i,t){i.uniform2uiv(this.addr,t)}function Pg(i,t){i.uniform3uiv(this.addr,t)}function Cg(i,t){i.uniform4uiv(this.addr,t)}function Lg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let l;this.type===i.SAMPLER_2D_SHADOW?l=Fo(fu):l=uu;for(let u=0;u!==s;++u)e.setTexture2D(t[u]||l,r[u])}function Ig(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||mu,r[l])}function Ug(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=Fo(du):l=gu;for(let u=0;u!==s;++u)e.setTextureCube(t[u]||l,r[u])}function Dg(i,t,e){let n=this.cache,s=t.length,r=No(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||pu,r[l])}function Ng(i){switch(i){case 5126:return gg;case 35664:return vg;case 35665:return _g;case 35666:return xg;case 35674:return yg;case 35675:return Ag;case 35676:return bg;case 5124:case 35670:return Mg;case 35667:case 35671:return Tg;case 35668:case 35672:return Sg;case 35669:case 35673:return Eg;case 5125:return wg;case 36294:return Rg;case 36295:return Pg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Ig;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Dg}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mg(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ng(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,l=s.length;r!==l;++r){let u=s[r];u.setValue(t,e[u.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function Fg(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),l=Jl.lastIndex,u=r[1],c=r[2]==="]",a=r[3];if(c&&(u=u|0),a===void 0||a==="["&&l+2===s){Qc(e,a===void 0?new $l(u,i,t):new th(u,i,t));break}else{let h=e.map[u];h===void 0&&(h=new eh(u),Qc(e,h)),e=h}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let u=t.getActiveUniform(e,l),c=t.getUniformLocation(e,u.name);Fg(u,c,this)}let s=[],r=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(l):r.push(l);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,l=e.length;r!==l;++r){let u=e[r],c=n[u.id];c.needsUpdate!==!1&&u.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let l=t[s];l.id in e&&n.push(l)}return n}};function Jc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bg=37297,Og=0;function zg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let l=s;l<r;l++){let u=l+1;n.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return n.join(`
`)}var Zc=new Ht;function kg(i){Qt._getMatrix(Zc,Qt.workingColorSpace,i);let t=`mat3( ${Zc.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let l=/ERROR: 0:(\d+)/.exec(r);if(l){let u=parseInt(l[1]);return e.toUpperCase()+`

`+r+`

`+zg(i.getShaderSource(t),u)}else return r}function Gg(i,t){let e=kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hg={[nr]:"Linear",[sr]:"Reinhard",[rr]:"Cineon",[ar]:"ACESFilmic",[lr]:"AgX",[hr]:"Neutral",[or]:"Custom"};function Vg(i,t){let e=Hg[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Co=new V;function Wg(){Qt.getLuminanceCoefficients(Co);let i=Co.x.toFixed(4),t=Co.y.toFixed(4),e=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function Xg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),l=r.name,u=1;r.type===i.FLOAT_MAT2&&(u=2),r.type===i.FLOAT_MAT3&&(u=3),r.type===i.FLOAT_MAT4&&(u=4),e[l]={type:r.type,location:i.getAttribLocation(t,l),locationSize:u}}return e}function yr(i){return i!==""}function $c(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Kg,Qg)}function Qg(i,t){let e=Xt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(Jg,Zg)}function Zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var jg={[ir]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function $g(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t0={[vn]:"ENVMAP_MODE_REFRACTION"};function e0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":t0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i0={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[xc]:"ENVMAP_BLENDING_MIX",[yc]:"ENVMAP_BLENDING_ADD"};function n0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":i0[i.combine]||"ENVMAP_BLENDING_NONE"}function s0(i,t,e,n){let s=i.getContext(),r=e.defines,l=e.vertexShader,u=e.fragmentShader,c=$g(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",o=e0(e),h=n0(e),f=qg(e),p=Xg(r),m=s.createProgram(),v,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yr).join(`
`),g.length>0&&(g+=`
`)):(v=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),g=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+o:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Gg("linearToOutputTexel",e.outputColorSpace),Wg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),l=ih(l),l=$c(l,e),l=tu(l,e),u=ih(u),u=$c(u,e),u=tu(u,e),l=eu(l),u=eu(u),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+v+l,E=d+g+u,y=Jc(s,s.VERTEX_SHADER,x),M=Jc(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,M),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(y)||"",T=s.getShaderInfoLog(M)||"",P=I.trim(),U=L.trim(),O=T.trim(),N=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,M);else{let F=jc(s,y,"vertex"),W=jc(s,M,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+F+`
`+W)}else P!==""?zt("WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(H=!1);H&&(R.diagnostics={runnable:N,programLog:P,vertexShader:{log:U,prefix:v},fragmentShader:{log:O,prefix:g}})}s.deleteShader(y),s.deleteShader(M),_=new gs(s,m),S=Yg(s,m)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Bg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=M,this}var r0=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=r0++,this.code=t,this.usedTimes=0}};function a0(i){return i===_n||i===gr||i===vr}function o0(i,t,e,n,s,r){let l=new Hs,u=new nh,c=new Set,a=[],o=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,S,D,R,I,L){let T=R.fog,P=I.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=t.get(_.envMap||U,O),H=f[_.type],F=n.precision;_.precision!==null&&(F=n.getMaxPrecision(_.precision),F!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",F,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,at=W!==void 0?W.length:0,lt=0;P.morphAttributes.position!==void 0&&(lt=1),P.morphAttributes.normal!==void 0&&(lt=2),P.morphAttributes.color!==void 0&&(lt=3);let Z,k,Q,et;if(H){let xt=Pi[H];Z=xt.vertexShader,k=xt.fragmentShader}else{Z=_.vertexShader,k=_.fragmentShader;let xt=u.getVertexShaderStage(_),Wt=u.getFragmentShaderStage(_);u.update(_,xt,Wt),Q=xt.id,et=Wt.id}let ht=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),pt=I.isInstancedMesh===!0,Lt=I.isBatchedMesh===!0,st=!!_.map,bt=!!_.matcap,Nt=!!N,Dt=Nt&&N.isPMREMTexture===!0,Jt=!!_.aoMap,Ft=!!_.lightMap,$t=!!_.bumpMap&&_.wireframe===!1,Yt=!!_.normalMap,ye=!!_.displacementMap,jt=!!_.emissiveMap,de=!!_.metalnessMap,ce=!!_.roughnessMap,ve=_.anisotropy>0,G=_.clearcoat>0,Ee=_.diffuseRoughness>0,le=_.dispersion>0,se=_.retroreflectivity>0,ft=_.iridescence>0,re=_.sheen>0,It=_.transmission>0,Et=ve&&!!_.anisotropyMap,C=G&&!!_.clearcoatMap,b=G&&!!_.clearcoatNormalMap,q=G&&!!_.clearcoatRoughnessMap,nt=Ee&&!!_.diffuseRoughnessMap,tt=ft&&!!_.iridescenceMap,dt=ft&&!!_.iridescenceThicknessMap,ut=re&&!!_.sheenColorMap,j=re&&!!_.sheenRoughnessMap,$=!!_.specularMap,gt=!!_.specularColorMap,Tt=!!_.specularIntensityMap,B=It&&!!_.transmissionMap,J=It&&!!_.thicknessMap,rt=!!_.gradientMap,ct=!!_.alphaMap,mt=_.alphaTest>0,yt=!!_.alphaHash,Ct=!!_.extensions,it=Ei;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(it=i.toneMapping);let Vt=Dt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Rt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:k,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:F,batching:Lt,batchingColor:Lt&&I._colorsTexture!==null,instancing:pt,instancingColor:pt&&I.instanceColor!==null,instancingMorph:pt&&I.morphTexture!==null,outputColorSpace:ht===null?i.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:bt,envMap:Nt,envMapMode:Nt&&N.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?Vt.length-1:null,envMapSize:Dt?Vt[0].width:null,aoMap:Jt,lightMap:Ft,bumpMap:$t,normalMap:Yt,displacementMap:ye,emissiveMap:jt,normalMapObjectSpace:Yt&&_.normalMapType===Mc,normalMapTangentSpace:Yt&&_.normalMapType===Bl,packedNormalMap:Yt&&_.normalMapType===Bl&&a0(_.normalMap.format),metalnessMap:de,roughnessMap:ce,anisotropy:ve,anisotropyMap:Et,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Ee,diffuseRoughnessMap:nt,dispersion:le,retroreflection:se,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:dt,sheen:re,sheenColorMap:ut,sheenRoughnessMap:j,specularMap:$,specularColorMap:gt,specularIntensityMap:Tt,transmission:It,transmissionMap:B,thicknessMap:J,gradientMap:rt,opaque:_.transparent===!1&&_.blending===Wi&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:mt,alphaHash:yt,combine:_.combine,mapUv:st&&p(_.map.channel),aoMapUv:Jt&&p(_.aoMap.channel),lightMapUv:Ft&&p(_.lightMap.channel),bumpMapUv:$t&&p(_.bumpMap.channel),normalMapUv:Yt&&p(_.normalMap.channel),displacementMapUv:ye&&p(_.displacementMap.channel),emissiveMapUv:jt&&p(_.emissiveMap.channel),metalnessMapUv:de&&p(_.metalnessMap.channel),roughnessMapUv:ce&&p(_.roughnessMap.channel),anisotropyMapUv:Et&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(_.sheenRoughnessMap.channel),specularMapUv:$&&p(_.specularMap.channel),specularColorMapUv:gt&&p(_.specularColorMap.channel),specularIntensityMapUv:Tt&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:J&&p(_.thicknessMap.channel),alphaMapUv:ct&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Yt||ve),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(st||ct),fog:!!T,useFog:_.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:lt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&Qt.getTransfer(_.map.colorSpace)===ie,decodeVideoTextureEmissive:jt&&_.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(_.emissiveMap.colorSpace)===ie,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ge,flipSided:_.side===Ye,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ct&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&_.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(g(S,_),d(S,_)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){l.disableAll(),S.instancing&&l.enable(0),S.instancingColor&&l.enable(1),S.instancingMorph&&l.enable(2),S.matcap&&l.enable(3),S.envMap&&l.enable(4),S.normalMapObjectSpace&&l.enable(5),S.normalMapTangentSpace&&l.enable(6),S.clearcoat&&l.enable(7),S.iridescence&&l.enable(8),S.alphaTest&&l.enable(9),S.vertexColors&&l.enable(10),S.vertexAlphas&&l.enable(11),S.vertexUv1s&&l.enable(12),S.vertexUv2s&&l.enable(13),S.vertexUv3s&&l.enable(14),S.vertexTangents&&l.enable(15),S.anisotropy&&l.enable(16),S.alphaHash&&l.enable(17),S.batching&&l.enable(18),S.dispersion&&l.enable(19),S.retroreflection&&l.enable(24),S.diffuseRoughness&&l.enable(25),S.batchingColor&&l.enable(20),S.gradientMap&&l.enable(21),S.packedNormalMap&&l.enable(22),S.vertexNormals&&l.enable(23),_.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),S.numLightProbeGrids>0&&l.enable(22),S.hasPositionAttribute&&l.enable(23),_.push(l.mask)}function x(_){let S=f[_.type],D;if(S){let R=Pi[S];D=Qi.clone(R.uniforms)}else D=_.uniforms;return D}function E(_,S){let D=o.get(S);return D!==void 0?++D.usedTimes:(D=new s0(i,S,_,s),a.push(D),o.set(S,D)),D}function y(_){if(--_.usedTimes===0){let S=a.indexOf(_);a[S]=a[a.length-1],a.pop(),o.delete(_.cacheKey),_.destroy()}}function M(_){u.remove(_)}function A(){u.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:M,programs:a,dispose:A}}function l0(){let i=new WeakMap;function t(l){return i.has(l)}function e(l){let u=i.get(l);return u===void 0&&(u={},i.set(l,u)),u}function n(l){i.delete(l)}function s(l,u,c){i.get(l)[u]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function h0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function l(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function u(f,p,m,v,g,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:m,materialVariant:l(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=m,x.materialVariant=l(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=d),t++,x}function c(f,p,m,v,g,d,x){x.reversedDepth===!0&&(g=-g);let E=u(f,p,m,v,g,d);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function a(f,p,m,v,g,d){let x=u(f,p,m,v,g,d);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function o(f,p){e.length>1&&e.sort(f||h0),n.length>1&&n.sort(p||nu),s.length>1&&s.sort(p||nu)}function h(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:a,finish:h,sort:o}}function c0(){let i=new WeakMap;function t(n,s){let r=i.get(n),l;return r===void 0?(l=new su,i.set(n,[l])):s>=r.length?(l=new su,r.push(l)):l=r[s],l}function e(){i=new WeakMap}return{get:t,dispose:e}}function u0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ot};break;case"SpotLight":e={position:new V,direction:new V,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function f0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d0=0;function p0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m0(i){let t=new u0,e=f0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new ae,l=new ae;function u(a){let o=0,h=0,f=0,p=0,m=0,v=0,g=0,d=0,x=0,E=0,y=0,M=0,A=0,_=0,S=0,D=0;a.sort(p0);for(let I=0,L=a.length;I<L;I++){let T=a[I],P=T.color,U=T.intensity,O=T.distance,N=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===_n?N=T.shadow.map.texture:N=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)o+=P.r*U,h+=P.g*U,f+=P.b*U;else if(T.isSunLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,W=e.get(T);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=N;let at=F.getViewportCount();for(let lt=0;lt<at;lt++)n.sunShadowMatrix[v+lt]=F.getMatrix(lt),n.sunShadowCascade[v+lt]=F._cascadeData[lt];v+=at,m++}n.sun[p]=H,p++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let F=T.shadow,W=e.get(T);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.directionalShadow[g]=W,n.directionalShadowMap[g]=N,n.directionalShadowMatrix[g]=T.shadow.matrix,M++}n.directional[g]=H,g++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(P).multiplyScalar(U),H.distance=O,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[x]=H;let F=T.shadow;if(T.map&&(n.spotLightMap[S]=T.map,S++,F.updateMatrices(T),T.castShadow&&D++),n.spotLightMatrix[x]=F.matrix,T.castShadow){let W=e.get(T);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=N,_++}x++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(P).multiplyScalar(U),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[E]=H,E++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let F=T.shadow,W=e.get(T);W.shadowIntensity=F.intensity,W.shadowBias=F.bias,W.shadowNormalBias=F.normalBias,W.shadowRadius=F.radius,W.shadowMapSize=F.mapSize,W.shadowCameraNear=F.camera.near,W.shadowCameraFar=F.camera.far,n.pointShadow[d]=W,n.pointShadowMap[d]=N,n.pointShadowMatrix[d]=T.shadow.matrix,A++}n.point[d]=H,d++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(U),H.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[y]=H,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=o,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==d||R.spotLength!==x||R.rectAreaLength!==E||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==M||R.numPointShadows!==A||R.numSpotShadows!==_||R.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=E,n.point.length=d,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,R.sunLength=p,R.directionalLength=g,R.pointLength=d,R.spotLength=x,R.rectAreaLength=E,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=M,R.numPointShadows=A,R.numSpotShadows=_,R.numSpotMaps=S,n.version=d0++)}function c(a,o){let h=0,f=0,p=0,m=0,v=0,g=0,d=o.matrixWorldInverse;for(let x=0,E=a.length;x<E;x++){let y=a[x];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),h++}else if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),l.identity(),r.copy(y.matrixWorld),r.premultiply(d),l.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(l),M.halfHeight.applyMatrix4(l),v++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:u,setupView:c,state:n}}function ru(i){let t=new m0(i),e=[],n=[],s=[];function r(h){o.camera=h,e.length=0,n.length=0,s.length=0}function l(h){h.isLightProbeGrid?s.push(h):e.push(h)}function u(h){n.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function a(h){t.setupView(e,h)}let o={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:o,setupLights:c,setupLightsView:a,pushLight:l,pushShadow:u}}function g0(i){let t=new WeakMap;function e(s,r=0){let l=t.get(s),u;return l===void 0?(u=new ru(i),t.set(s,[u])):r>=l.length?(u=new ru(i),l.push(u)):u=l[r],u}function n(){t=new WeakMap}return{get:e,dispose:n}}var v0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`,x0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],y0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],au=new ae,xr=new V,Zl=new V;function A0(i,t,e){let n=new Cn,s=new Bt,r=new Bt,l=new oe,u=new La,c=new Ia,a={},o=e.maxTextureSize,h={[gn]:Ye,[Ye]:gn,[Ge]:Ge},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:v0,fragmentShader:_0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ge(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let d=this.type;this.render=function(A,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===ic&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let T=d!==this.type;T&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=A.length;P<U;P++){let O=A[P],N=O.shadow;if(N===void 0){zt("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let H=N.getFrameExtents();s.multiply(H),r.copy(N.mapSize),(s.x>o||s.y>o)&&(s.x>o&&(r.x=Math.floor(o/H.x),s.x=r.x*H.x,N.mapSize.x=r.x),s.y>o&&(r.y=Math.floor(o/H.y),s.y=r.y*H.y,N.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||T===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===us){if(O.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Re(s.x,s.y,{format:_n,type:Ue,minFilter:Ie,magFilter:Ie,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new Hi(s.x,s.y,ti),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=yi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=xe,N.map.depthTexture.magFilter=xe}else O.isPointLight?(N.map=new Ar(s.x),N.map.depthTexture=new Ks(s.x,fi)):(N.map=new Re(s.x,s.y),N.map.depthTexture=new Hi(s.x,s.y,fi)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=yi,this.type===ir?(N.map.depthTexture.compareFunction=F?zl:Ol,N.map.depthTexture.minFilter=Ie,N.map.depthTexture.magFilter=Ie):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=xe,N.map.depthTexture.magFilter=xe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let W=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,S);let at=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let lt=0;lt<W;lt++){let Z=N.getCamera(lt);if(O.isPointLight){let k=N.camera,Q=N.matrix,et=O.distance||k.far;et!==k.far&&(k.far=et,k.updateProjectionMatrix()),xr.setFromMatrixPosition(O.matrixWorld),k.position.copy(xr),Zl.copy(k.position),Zl.add(x0[lt]),k.up.copy(y0[lt]),k.lookAt(Zl),k.updateMatrixWorld(),Q.makeTranslation(-xr.x,-xr.y,-xr.z),au.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),N._frustum.setFromProjectionMatrix(au,k.coordinateSystem,k.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,lt),i.clear();else{lt===0&&(i.setRenderTarget(N.map),i.clear());let k=N.getViewport(lt);l.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),L.viewport(l)}n=N.getFrustum(lt),y(_,S,Z,O,at,this.type)}N.isPointLightShadow!==!0&&this.type===us&&x(N,S),N.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(D,R,I)};function x(A,_){let S=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Re(s.x,s.y,{format:_n,type:Ue}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(_,null,S,f,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(_,null,S,p,v,null)}function E(A,_,S,D){let R=null,I=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?c:u,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,T=_.uuid,P=a[L];P===void 0&&(P={},a[L]=P);let U=P[T];U===void 0&&(U=R.clone(),P[T]=U,_.addEventListener("dispose",M)),R=U}if(R.visible=_.visible,R.wireframe=_.wireframe,D===us?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=S}return R}function y(A,_,S,D,R,I){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===us)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let P=t.update(A),U=A.material;if(Array.isArray(U)){let O=P.groups;for(let N=0,H=O.length;N<H;N++){let F=O[N],W=U[F.materialIndex];if(W&&W.visible){let at=E(A,W,D,I);A.onBeforeShadow(i,A,_,S,P,at,F),i.renderBufferDirect(S,null,P,at,A,F),A.onAfterShadow(i,A,_,S,P,at,F)}}}else if(U.visible){let O=E(A,U,D,I);A.onBeforeShadow(i,A,_,S,P,O,null),i.renderBufferDirect(S,null,P,O,A,null),A.onAfterShadow(i,A,_,S,P,O,null)}}let T=A.children;for(let P=0,U=T.length;P<U;P++)y(T[P],_,S,D,R,I)}function M(A){A.target.removeEventListener("dispose",M);for(let S in a){let D=a[S],R=A.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function b0(i,t){function e(){let B=!1,J=new oe,rt=null,ct=new oe(0,0,0,0);return{setMask:function(mt){rt!==mt&&!B&&(i.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){B=mt},setClear:function(mt,yt,Ct,it,Vt){Vt===!0&&(mt*=it,yt*=it,Ct*=it),J.set(mt,yt,Ct,it),ct.equals(J)===!1&&(i.clearColor(mt,yt,Ct,it),ct.copy(J))},reset:function(){B=!1,rt=null,ct.set(-1,0,0,0)}}}function n(){let B=!1,J=!1,rt=null,ct=null,mt=null;return{setReversed:function(yt){if(J!==yt){let Ct=t.get("EXT_clip_control");yt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),J=yt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return J},setTest:function(yt){yt?ot(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(yt){rt!==yt&&!B&&(i.depthMask(yt),rt=yt)},setFunc:function(yt){if(J&&(yt=Dc[yt]),ct!==yt){switch(yt){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=yt}},setLocked:function(yt){B=yt},setClear:function(yt){mt!==yt&&(mt=yt,J&&(yt=1-yt),i.clearDepth(yt))},reset:function(){B=!1,rt=null,ct=null,mt=null,J=!1}}}function s(){let B=!1,J=null,rt=null,ct=null,mt=null,yt=null,Ct=null,it=null,Vt=null;return{setTest:function(Rt){B||(Rt?ot(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(Rt){J!==Rt&&!B&&(i.stencilMask(Rt),J=Rt)},setFunc:function(Rt,xt,Wt){(rt!==Rt||ct!==xt||mt!==Wt)&&(i.stencilFunc(Rt,xt,Wt),rt=Rt,ct=xt,mt=Wt)},setOp:function(Rt,xt,Wt){(yt!==Rt||Ct!==xt||it!==Wt)&&(i.stencilOp(Rt,xt,Wt),yt=Rt,Ct=xt,it=Wt)},setLocked:function(Rt){B=Rt},setClear:function(Rt){Vt!==Rt&&(i.clearStencil(Rt),Vt=Rt)},reset:function(){B=!1,J=null,rt=null,ct=null,mt=null,yt=null,Ct=null,it=null,Vt=null}}}let r=new e,l=new n,u=new s,c={},a=new WeakMap,o={},h={},f={},p=new WeakMap,m=[],v=null,g=!1,d=null,x=null,E=null,y=null,M=null,A=null,_=null,S=new Ot(0,0,0),D=0,R=!1,I=null,L=null,T=null,P=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=H>=2);let W=null,at={},lt=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),k=new oe().fromArray(lt),Q=new oe().fromArray(Z);function et(B,J,rt,ct){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(B,yt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<rt;Ct++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(J+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let ht={};ht[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),l.setClear(1),u.setClear(0),ot(i.DEPTH_TEST),l.setFunc(ts),Yt(!1),ye(Tl),ot(i.CULL_FACE),Ft(Vi);function ot(B){o[B]!==!0&&(i.enable(B),o[B]=!0)}function pt(B){o[B]!==!1&&(i.disable(B),o[B]=!1)}function Lt(B,J){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===J&&f[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),f[i.DRAW_FRAMEBUFFER]=J,f[i.READ_FRAMEBUFFER]=J,!0):f[B]===J?!1:(i.bindFramebuffer(B,J),f[B]=J,!0)}function st(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function bt(B,J){let rt=m,ct=!1;if(B){rt=p.get(J),rt===void 0&&(rt=[],p.set(J,rt));let mt=B.textures;if(rt.length!==mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ct=mt.length;yt<Ct;yt++)rt[yt]=i.COLOR_ATTACHMENT0+yt;rt.length=mt.length,ct=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(rt)}function Nt(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let Dt={[qi]:i.FUNC_ADD,[nc]:i.FUNC_SUBTRACT,[sc]:i.FUNC_REVERSE_SUBTRACT};Dt[rc]=i.MIN,Dt[ac]=i.MAX;let Jt={[oc]:i.ZERO,[In]:i.ONE,[lc]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[pc]:i.SRC_ALPHA_SATURATE,[fc]:i.DST_COLOR,[cc]:i.DST_ALPHA,[hc]:i.ONE_MINUS_SRC_COLOR,[fs]:i.ONE_MINUS_SRC_ALPHA,[dc]:i.ONE_MINUS_DST_COLOR,[uc]:i.ONE_MINUS_DST_ALPHA,[mc]:i.CONSTANT_COLOR,[gc]:i.ONE_MINUS_CONSTANT_COLOR,[vc]:i.CONSTANT_ALPHA,[_c]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(B,J,rt,ct,mt,yt,Ct,it,Vt,Rt){if(B===Vi){g===!0&&(pt(i.BLEND),g=!1);return}if(g===!1&&(ot(i.BLEND),g=!0),B!==Wa){if(B!==d||Rt!==R){if((x!==qi||M!==qi)&&(i.blendEquation(i.FUNC_ADD),x=qi,M=qi),Rt)switch(B){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Gt("WebGLState: Invalid blending: ",B);break}else switch(B){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",B);break}E=null,y=null,A=null,_=null,S.set(0,0,0),D=0,d=B,R=Rt}return}mt=mt||J,yt=yt||rt,Ct=Ct||ct,(J!==x||mt!==M)&&(i.blendEquationSeparate(Dt[J],Dt[mt]),x=J,M=mt),(rt!==E||ct!==y||yt!==A||Ct!==_)&&(i.blendFuncSeparate(Jt[rt],Jt[ct],Jt[yt],Jt[Ct]),E=rt,y=ct,A=yt,_=Ct),(it.equals(S)===!1||Vt!==D)&&(i.blendColor(it.r,it.g,it.b,Vt),S.copy(it),D=Vt),d=B,R=!1}function $t(B,J){B.side===Ge?pt(i.CULL_FACE):ot(i.CULL_FACE);let rt=B.side===Ye;J&&(rt=!rt),Yt(rt),B.blending===Wi&&B.transparent===!1?Ft(Vi):Ft(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),r.setMask(B.colorWrite);let ct=B.stencilWrite;u.setTest(ct),ct&&(u.setMask(B.stencilWriteMask),u.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),u.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),de(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function ye(B){B!==tc?(ot(i.CULL_FACE),B!==L&&(B===Tl?i.cullFace(i.BACK):B===ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),L=B}function jt(B){B!==T&&(N&&i.lineWidth(B),T=B)}function de(B,J,rt){B?(ot(i.POLYGON_OFFSET_FILL),(P!==J||U!==rt)&&(P=J,U=rt,l.getReversed()&&(J=-J,rt=-rt),i.polygonOffset(J,rt))):pt(i.POLYGON_OFFSET_FILL)}function ce(B){B?ot(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function ve(B){B===void 0&&(B=i.TEXTURE0+O-1),W!==B&&(i.activeTexture(B),W=B)}function G(B,J,rt){rt===void 0&&(W===null?rt=i.TEXTURE0+O-1:rt=W);let ct=at[rt];ct===void 0&&(ct={type:void 0,texture:void 0},at[rt]=ct),(ct.type!==B||ct.texture!==J)&&(W!==rt&&(i.activeTexture(rt),W=rt),i.bindTexture(B,J||ht[B]),ct.type=B,ct.texture=J)}function Ee(){let B=at[W];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function ft(){try{i.texSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function re(){try{i.texSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function C(){try{i.texStorage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function b(){try{i.texStorage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function q(){try{i.texImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function nt(){try{i.texImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function tt(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function dt(B,J){h[B]!==J&&(i.pixelStorei(B,J),h[B]=J)}function ut(B){k.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),k.copy(B))}function j(B){Q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function $(B,J){let rt=a.get(J);rt===void 0&&(rt=new WeakMap,a.set(J,rt));let ct=rt.get(B);ct===void 0&&(ct=i.getUniformBlockIndex(J,B.name),i.uniformBlockBinding(J,ct,ct),rt.set(B,ct))}function gt(B,J,rt){let mt=a.get(J).get(B);c[mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,mt,rt),c[mt]=rt)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},h={},W=null,at={},f={},c={},p=new WeakMap,m=[],v=null,g=!1,d=null,x=null,E=null,y=null,M=null,A=null,_=null,S=new Ot(0,0,0),D=0,R=!1,I=null,L=null,T=null,P=null,U=null,k.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),l.reset(),u.reset()}return{buffers:{color:r,depth:l,stencil:u},enable:ot,disable:pt,bindFramebuffer:Lt,getBoundFramebuffer:st,drawBuffers:bt,useProgram:Nt,setBlending:Ft,setMaterial:$t,setFlipSided:Yt,setCullFace:ye,setLineWidth:jt,setPolygonOffset:de,setScissorTest:ce,activeTexture:ve,bindTexture:G,unbindTexture:Ee,compressedTexImage2D:le,compressedTexImage3D:se,texImage2D:q,texImage3D:nt,pixelStorei:dt,getParameter:tt,updateUBOMapping:$,uniformBlockBinding:gt,texStorage2D:C,texStorage3D:b,texSubImage2D:ft,texSubImage3D:re,compressedTexSubImage2D:It,compressedTexSubImage3D:Et,scissor:ut,viewport:j,reset:Tt}}function M0(i,t,e,n,s,r,l){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Bt,o=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,b){return g?new OffscreenCanvas(C,b):ks("canvas")}function x(C,b,q){let nt=1,tt=Et(C);if((tt.width>q||tt.height>q)&&(nt=q/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(nt*tt.width),ut=Math.floor(nt*tt.height);f===void 0&&(f=d(dt,ut));let j=b?d(dt,ut):f;return j.width=dt,j.height=ut,j.getContext("2d").drawImage(C,0,0,dt,ut),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+dt+"x"+ut+")."),j}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function E(C){return C.type===ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,b,q,nt,tt,dt=!1){if(C!==null){if(i[C]!==void 0)return i[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&ut&&(j=ut.R16_EXT),q===i.SHORT&&ut&&(j=ut.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),b===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&ut&&(j=ut.RG16_EXT),q===i.SHORT&&ut&&(j=ut.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&ut&&(j=ut.RGB16_EXT),q===i.SHORT&&ut&&(j=ut.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let $=dt?Os:Qt.getTransfer(tt);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=$===ie?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ut&&(j=ut.RGBA16_EXT),q===i.SHORT&&ut&&(j=ut.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(C,b){let q;return C?b===null||b===fi||b===Un?q=i.DEPTH24_STENCIL8:b===ti?q=i.DEPTH32F_STENCIL8:b===ds&&(q=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===Un?q=i.DEPTH_COMPONENT24:b===ti?q=i.DEPTH_COMPONENT32F:b===ds&&(q=i.DEPTH_COMPONENT16),q}function S(C,b){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==xe&&C.minFilter!==Ie?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function D(C){let b=new WeakRef(C);n.get(C).__ref=b,m.add(b),v.register(C,b,b)}function R(C){let b=n.get(C).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function I(C){T(C.target)}function L(C){P(C.target)}function T(C){C.removeEventListener("dispose",I),R(C),O(C),C.isVideoTexture&&o.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",L),R(C),H(C)}function U(){for(let C of m){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):T(b))}m.clear(),h.clear()}function O(C){let b=n.get(C);if(b.__webglInit===void 0)return;let q=C.source,nt=p.get(q);if(nt){let tt=nt[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(C),Object.keys(nt).length===0&&p.delete(q)}n.remove(C)}function N(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let q=C.source,nt=p.get(q);delete nt[b.__cacheKey],l.memory.textures--}function H(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&T(q),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let dt=0;dt<b.__webglFramebuffer[tt].length;dt++)i.deleteFramebuffer(b.__webglFramebuffer[tt][dt]);else i.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)i.deleteFramebuffer(b.__webglFramebuffer[tt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=C.textures;for(let tt=0,dt=nt.length;tt<dt;tt++){let ut=n.get(nt[tt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),l.memory.textures--),n.remove(nt[tt])}n.remove(C)}let F=0;function W(){F=0}function at(){return F}function lt(C){F=C}function Z(){let C=F;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function k(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Q(C,b){let q=n.get(C);if(C.isVideoTexture&&re(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let nt=C.image;if(nt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(q,C,b);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function et(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ft(q,C,b);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function ht(C,b){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Ft(q,C,b);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function ot(C,b){let q=n.get(C);if(C.version>0&&q.__version!==C.version){$t(q,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let pt={[es]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[xa]:i.MIRRORED_REPEAT},Lt={[xe]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[Cl]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[Ac]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},st={[Sc]:i.NEVER,[kl]:i.ALWAYS,[Ec]:i.LESS,[Ol]:i.LEQUAL,[wc]:i.EQUAL,[zl]:i.GEQUAL,[Rc]:i.GREATER,[Pc]:i.NOTEQUAL};function bt(C,b){let q=b.magFilter,nt=b.minFilter;if(b.type===ti&&b.format!==yi&&b.format!==wi&&t.has("OES_texture_float_linear")===!1&&((q!==xe||nt!==xe&&nt!==qa)&&xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=xe,nt=nt!==xe&&nt!==Ie&&b.mipmaps.length>0?qa:xe),i.texParameteri(C,i.TEXTURE_WRAP_S,pt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,pt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,pt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Lt[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Lt[nt]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,st[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xe||b.minFilter!==Cl&&b.minFilter!==Yi||b.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Nt(C,b){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",I),D(b));let nt=b.source,tt=p.get(nt);tt===void 0&&(tt={},p.set(nt,tt));let dt=k(b);if(dt!==C.__cacheKey){tt[dt]===void 0&&(tt[dt]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,q=!0),tt[dt].usedTimes++;let ut=tt[C.__cacheKey];ut!==void 0&&(tt[C.__cacheKey].usedTimes--,ut.usedTimes===0&&N(b)),C.__cacheKey=dt,C.__webglTexture=tt[dt].texture}return q}function Dt(C,b,q){return Math.floor(Math.floor(C/q)/b)}function Jt(C,b,q,nt){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,nt,b.data);else{dt.sort((Tt,B)=>Tt.start-B.start);let ut=0;for(let Tt=1;Tt<dt.length;Tt++){let B=dt[ut],J=dt[Tt],rt=B.start+B.count,ct=Dt(J.start,b.width,4),mt=Dt(B.start,b.width,4);J.start<=rt+1&&ct===mt&&Dt(J.start+J.count-1,b.width,4)===ct?B.count=Math.max(B.count,J.start+J.count-B.start):(++ut,dt[ut]=J)}dt.length=ut+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Tt=0,B=dt.length;Tt<B;Tt++){let J=dt[Tt],rt=Math.floor(J.start/4),ct=Math.ceil(J.count/4),mt=rt%b.width,yt=Math.floor(rt/b.width),Ct=ct,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(i.TEXTURE_2D,0,mt,yt,Ct,it,q,nt,b.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Ft(C,b,q){let nt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=Nt(C,b),dt=b.source;e.bindTexture(nt,C.__webglTexture,i.TEXTURE0+q);let ut=n.get(dt);if(dt.version!==ut.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=Qt.getPrimaries(Qt.workingColorSpace),Vt=b.colorSpace===Ki?null:Qt.getPrimaries(b.colorSpace),Rt=b.colorSpace===Ki||it===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let $=x(b.image,!1,s.maxTextureSize);$=It(b,$);let gt=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),B=A(b.internalFormat,gt,Tt,b.normalized,b.colorSpace,b.isVideoTexture);bt(nt,b);let J,rt=b.mipmaps,ct=b.isVideoTexture!==!0,mt=ut.__version===void 0||tt===!0,yt=dt.dataReady,Ct=S(b,$);if(b.isDepthTexture)B=_(b.format===wi,b.type),mt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,B,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,gt,Tt,null));else if(b.isDataTexture)if(rt.length>0){ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,B,rt[0].width,rt[0].height);for(let it=0,Vt=rt.length;it<Vt;it++)J=rt[it],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,gt,Tt,J.data):e.texImage2D(i.TEXTURE_2D,it,B,J.width,J.height,0,gt,Tt,J.data);b.generateMipmaps=!1}else ct?(mt&&e.texStorage2D(i.TEXTURE_2D,Ct,B,$.width,$.height),yt&&Jt(b,$,gt,Tt)):e.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,gt,Tt,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,B,rt[0].width,rt[0].height,$.depth);for(let it=0,Vt=rt.length;it<Vt;it++)if(J=rt[it],b.format!==di)if(gt!==null)if(ct){if(yt)if(b.layerUpdates.size>0){let Rt=Ql(J.width,J.height,b.format,b.type);for(let xt of b.layerUpdates){let Wt=J.data.subarray(xt*Rt/J.data.BYTES_PER_ELEMENT,(xt+1)*Rt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,xt,J.width,J.height,1,gt,Wt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,$.depth,gt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,B,J.width,J.height,$.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?yt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,J.width,J.height,$.depth,gt,Tt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,B,J.width,J.height,$.depth,0,gt,Tt,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&mt&&e.texStorage2D(i.TEXTURE_2D,Ct,B,rt[0].width,rt[0].height);for(let it=0,Vt=rt.length;it<Vt;it++)J=rt[it],b.format!==di?gt!==null?ct?yt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,it,B,J.width,J.height,0,J.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,J.width,J.height,gt,Tt,J.data):e.texImage2D(i.TEXTURE_2D,it,B,J.width,J.height,0,gt,Tt,J.data)}else if(b.isDataArrayTexture)if(ct){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,B,$.width,$.height,$.depth),yt)if(b.layerUpdates.size>0){let it=Ql($.width,$.height,b.format,b.type);for(let Vt of b.layerUpdates){let Rt=$.data.subarray(Vt*it/$.data.BYTES_PER_ELEMENT,(Vt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Vt,$.width,$.height,1,gt,Tt,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,gt,Tt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,$.width,$.height,$.depth,0,gt,Tt,$.data);else if(b.isData3DTexture)ct?(mt&&e.texStorage3D(i.TEXTURE_3D,Ct,B,$.width,$.height,$.depth),yt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,gt,Tt,$.data)):e.texImage3D(i.TEXTURE_3D,0,B,$.width,$.height,$.depth,0,gt,Tt,$.data);else if(b.isFramebufferTexture){if(mt)if(ct)e.texStorage2D(i.TEXTURE_2D,Ct,B,$.width,$.height);else{let it=$.width,Vt=$.height;for(let Rt=0;Rt<Ct;Rt++)e.texImage2D(i.TEXTURE_2D,Rt,B,it,Vt,0,gt,Tt,null),it>>=1,Vt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),h.add(b),it.onpaint=Wt=>{let _e=Wt.changedElements;for(let Me of h)_e.includes(Me.image)&&(Me.needsUpdate=!0)},it.requestPaint();return}let Vt;try{Vt=it.getElementImageDefaultSize($)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;it.requestPaint();return}let Rt=Math.ceil(Vt.width),xt=Math.ceil(Vt.height);if(Rt===0||xt===0)return;(mt||C.__width!==Rt||C.__height!==xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Rt,xt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Rt,C.__height=xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Rt,height:xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ct&&mt){let it=Et(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,B,it.width,it.height)}for(let it=0,Vt=rt.length;it<Vt;it++)J=rt[it],ct?yt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,gt,Tt,J):e.texImage2D(i.TEXTURE_2D,it,B,gt,Tt,J);b.generateMipmaps=!1}else if(ct){if(mt){let it=Et($);e.texStorage2D(i.TEXTURE_2D,Ct,B,it.width,it.height)}yt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Tt,$)}else e.texImage2D(i.TEXTURE_2D,0,B,gt,Tt,$);E(b)&&b.mipmapsAutoUpdate===!0&&y(nt),ut.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function $t(C,b,q){if(b.image.length!==6)return;let nt=Nt(C,b),tt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let dt=n.get(tt);if(tt.version!==dt.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);let ut=Qt.getPrimaries(Qt.workingColorSpace),j=b.colorSpace===Ki?null:Qt.getPrimaries(b.colorSpace),$=b.colorSpace===Ki||ut===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let gt=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,B=[];for(let xt=0;xt<6;xt++)!gt&&!Tt?B[xt]=x(b.image[xt],!0,s.maxCubemapSize):B[xt]=Tt?b.image[xt].image:b.image[xt],B[xt]=It(b,B[xt]);let J=B[0],rt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),mt=A(b.internalFormat,rt,ct,b.normalized,b.colorSpace),yt=b.isVideoTexture!==!0,Ct=dt.__version===void 0||nt===!0,it=tt.dataReady,Vt=S(b,J);bt(i.TEXTURE_CUBE_MAP,b);let Rt;if(b.isDepthTexture){if(mt=_(b.format===wi,b.type),Ct)if(yt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,J.width,J.height,0,rt,ct,null)}else if(gt){yt&&Ct&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,mt,J.width,J.height);for(let xt=0;xt<6;xt++){Rt=B[xt].mipmaps;for(let Wt=0;Wt<Rt.length;Wt++){let _e=Rt[Wt];b.format!==di?rt!==null?yt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,_e.width,_e.height,rt,_e.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,mt,_e.width,_e.height,0,_e.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,0,0,_e.width,_e.height,rt,ct,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt,mt,_e.width,_e.height,0,rt,ct,_e.data)}}}else{if(Rt=b.mipmaps,yt&&Ct){Rt.length>0&&Vt++;let xt=Et(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Vt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Tt){yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,B[xt].width,B[xt].height,rt,ct,B[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,B[xt].width,B[xt].height,0,rt,ct,B[xt].data);for(let Wt=0;Wt<Rt.length;Wt++){let Me=Rt[Wt].image[xt].image;yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,Me.width,Me.height,rt,ct,Me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,mt,Me.width,Me.height,0,rt,ct,Me.data)}}else{yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt,ct,B[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,rt,ct,B[xt]);for(let Wt=0;Wt<Rt.length;Wt++){let _e=Rt[Wt];yt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,0,0,rt,ct,_e.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Wt+1,mt,rt,ct,_e.image[xt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),dt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Yt(C,b,q,nt,tt,dt){let ut=r.convert(q.format,q.colorSpace),j=r.convert(q.type),$=A(q.internalFormat,ut,j,q.normalized,q.colorSpace),gt=n.get(b),Tt=n.get(q);if(Tt.__renderTarget=b,!gt.__hasExternalTextures){let B=Math.max(1,b.width>>dt),J=Math.max(1,b.height>>dt);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,dt,$,B,J,b.depth,0,ut,j,null):e.texImage2D(tt,dt,$,B,J,0,ut,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ft(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,Tt.__webglTexture,0,se(b)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,Tt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let nt=b.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,dt=_(b.stencilBuffer,tt),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(b)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),dt,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,C)}else{let nt=b.textures;for(let tt=0;tt<nt.length;tt++){let dt=nt[tt],ut=r.convert(dt.format,dt.colorSpace),j=r.convert(dt.type),$=A(dt.internalFormat,ut,j,dt.normalized,dt.colorSpace);ft(b)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(b),$,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(b),$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function jt(C,b,q){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(b.depthTexture);tt.__renderTarget=b;let dt=nt?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),nt?ot(b.depthTexture,0):Q(b.depthTexture,0);let ut=tt.__webglTexture,j=se(b),$=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,gt=b.depthTexture.format===wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===yi)ft(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,$,ut,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,$,ut,0);else if(b.depthTexture.format===wi)ft(b)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,$,ut,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,gt,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(C){let b=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=nt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let nt=0;nt<6;nt++)jt(b.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?jt(b.__webglFramebuffer[0],C,0):jt(b.__webglFramebuffer,C,0);else if(q){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=i.createRenderbuffer(),ye(b.__webglDepthbuffer[nt],C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ye(b.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,b,q){let nt=n.get(C);b!==void 0&&Yt(nt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&de(C)}function ve(C){let b=C.texture,q=n.get(C),nt=n.get(b);C.addEventListener("dispose",L),D(C);let tt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=b.version,l.memory.textures++),dt){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let $=0;$<b.mipmaps.length;$++)q.__webglFramebuffer[j][$]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ut)for(let j=0,$=tt.length;j<$;j++){let gt=n.get(tt[j]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),l.memory.textures++)}if(C.samples>0&&ft(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let $=tt[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let gt=r.convert($.format,$.colorSpace),Tt=r.convert($.type),B=A($.internalFormat,gt,Tt,$.normalized,$.colorSpace,C.isXRRenderTarget===!0),J=se(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,B,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),bt(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Yt(q.__webglFramebuffer[j][$],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Yt(q.__webglFramebuffer[j],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let j=0,$=tt.length;j<$;j++){let gt=tt[j],Tt=n.get(gt),B=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Tt.__webglTexture),bt(B,gt),Yt(q.__webglFramebuffer,C,gt,i.COLOR_ATTACHMENT0+j,B,0),E(gt)&&y(B)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),bt(j,b),b.mipmaps.length>0)for(let $=0;$<b.mipmaps.length;$++)Yt(q.__webglFramebuffer[$],C,b,i.COLOR_ATTACHMENT0,j,$);else Yt(q.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,j,0);E(b)?y(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&de(C)}function G(C){let b=C.textures;for(let q=0,nt=b.length;q<nt;q++){let tt=b[q];if(E(tt)&&tt.mipmapsAutoUpdate===!0){let dt=M(C),ut=n.get(tt).__webglTexture;e.bindTexture(dt,ut),y(dt),e.unbindTexture()}}}let Ee=[];function le(C){if(C.samples>0){if(ft(C)===!1){let b=C.textures,q=C.width,nt=C.height,tt=i.COLOR_BUFFER_BIT,dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(C),j=b.length>1;if(j)for(let gt=0;gt<b.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<b.length;gt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Tt=n.get(b[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,tt,i.NEAREST),c===!0&&(Ee.length=0,Ee.push(i.COLOR_ATTACHMENT0+gt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ee.push(dt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let gt=0;gt<b.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Tt=n.get(b[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function se(C){return Math.min(s.maxSamples,C.samples)}function ft(C){let b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function re(C){let b=l.render.frame;o.get(C)!==b&&(o.set(C,b),C.update())}function It(C,b){let q=C.colorSpace,nt=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Bs&&q!==Ki&&(Qt.getTransfer(q)===ie?(nt!==di||tt!==$e)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",q)),b}function Et(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(a.width=C.naturalWidth||C.width,a.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(a.width=C.displayWidth,a.height=C.displayHeight):(a.width=C.width,a.height=C.height),a}this.allocateTextureUnit=Z,this.resetTextureUnits=W,this.getTextureUnits=at,this.setTextureUnits=lt,this.setTexture2D=Q,this.setTexture2DArray=et,this.setTexture3D=ht,this.setTextureCube=ot,this.rebindTextures=ce,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=ft,this.dispose=U}function T0(i,t){function e(n,s=Ki){let r,l=Qt.getTransfer(s);if(n===$e)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ll)return i.BYTE;if(n===Il)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ue)return i.HALF_FLOAT;if(n===Nl)return i.ALPHA;if(n===Fl)return i.RGB;if(n===di)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===wi)return i.DEPTH_STENCIL;if(n===ps)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===_n)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(l===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===$a||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===io||n===no||n===so||n===ro||n===ao||n===gr||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===io||n===no)return l===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===lo||n===ho||n===co||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===_o||n===xo||n===yo||n===Ao||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ho)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ao)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return l===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===To||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return l===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eo||n===wo||n===vr||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Un?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E0=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:S0,fragmentShader:E0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,l=null,u="local-floor",c=1,a=null,o=null,h=null,f=null,p=null,m=null,v=typeof XRWebGLBinding<"u",g=new rh,d={},x=e.getContextAttributes(),E=null,y=null,M=[],A=[],_=new Bt,S=null,D=null,R=new We;R.viewport=new oe;let I=new We;I.viewport=new oe;let L=[R,I],T=new Va,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=M[k];return Q===void 0&&(Q=new rs,M[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=M[k];return Q===void 0&&(Q=new rs,M[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=M[k];return Q===void 0&&(Q=new rs,M[k]=Q),Q.getHandSpace()};function O(k){let Q=A.indexOf(k.inputSource);if(Q===-1)return;let et=M[Q];et!==void 0&&(et.update(k.inputSource,k.frame,a||l),et.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",H);for(let k=0;k<M.length;k++){let Q=A[k];Q!==null&&(A[k]=null,M[k].disconnect(Q))}P=null,U=null,g.reset();for(let k in d)delete d[k];if(t.setRenderTarget(E),p=null,f=null,h=null,s=null,y=null,Z.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),D!==null){let k=D.camera;k.fov=D.fov,k.zoom=D.zoom,k.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){u=k,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||l},this.setReferenceSpace=function(k){a=k},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let et=null,ht=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=x.stencil?wi:yi,ht=x.stencil?Un:fi);let pt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Re(f.textureWidth,f.textureHeight,{format:di,type:$e,depthTexture:new Hi(f.textureWidth,f.textureHeight,ht,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Re(p.framebufferWidth,p.framebufferHeight,{format:di,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),a=null,l=await s.requestReferenceSpace(u),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(k){for(let Q=0;Q<k.removed.length;Q++){let et=k.removed[Q],ht=A.indexOf(et);ht>=0&&(A[ht]=null,M[ht].disconnect(et))}for(let Q=0;Q<k.added.length;Q++){let et=k.added[Q],ht=A.indexOf(et);if(ht===-1){for(let pt=0;pt<M.length;pt++)if(pt>=A.length){A.push(et),ht=pt;break}else if(A[pt]===null){A[pt]=et,ht=pt;break}if(ht===-1)break}let ot=M[ht];ot&&ot.connect(et)}}function F(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,et=k.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(et=g.depthFar)),T.near=I.near=R.near=Q,T.far=I.far=R.far=et,(P!==T.near||U!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,U=T.far),T.layers.mask=k.layers.mask|6,R.layers.mask=T.layers.mask&-5,I.layers.mask=T.layers.mask&-3;let ht=k.parent,ot=T.cameras;F(T,ht);for(let pt=0;pt<ot.length;pt++)F(ot[pt],ht);T.projectionMatrix.copy(R.projectionMatrix),T.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&k.isPerspectiveCamera&&(D={camera:k,fov:k.fov,zoom:k.zoom}),W(k,T,ht)};function W(k,Q,et){et===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(et.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ns*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(T)},this.getCameraTexture=function(k){return d[k]};let at=null;function lt(k,Q){if(o=Q.getViewerPose(a||l),m=Q,o!==null){let et=o.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let ht=!1;et.length!==T.cameras.length&&(T.cameras.length=0,ht=!0);for(let st=0;st<et.length;st++){let bt=et[st],Nt=null;if(p!==null)Nt=p.getViewport(bt);else{let Jt=h.getViewSubImage(f,bt);Nt=Jt.viewport,st===0&&(t.setRenderTargetTextures(y,Jt.colorTexture,Jt.depthStencilTexture),t.setRenderTarget(y))}let Dt=L[st];Dt===void 0&&(Dt=new We,Dt.layers.enable(st),Dt.viewport=new oe,L[st]=Dt),Dt.matrix.fromArray(bt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(bt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),st===0&&(T.matrix.copy(Dt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ht===!0&&T.cameras.push(Dt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let st=h.getDepthInformation(et[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),h=n.getBinding();for(let st=0;st<et.length;st++){let bt=et[st].camera;if(bt){let Nt=d[bt];Nt||(Nt=new Qs,d[bt]=Nt);let Dt=h.getCameraImage(bt);Nt.sourceTexture=Dt}}}}for(let et=0;et<M.length;et++){let ht=A[et],ot=M[et];ht!==null&&ot!==void 0&&ot.update(ht,Q,a||l)}at&&at(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let Z=new ou;Z.setAnimationLoop(lt),this.setAnimationLoop=function(k){at=k},this.dispose=function(){}}},w0=new ae,vu=new Ht;vu.set(-1,0,0,0,1,0,0,0,1);function R0(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Xl(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,E,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),o(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,y)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),v(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(l(g,d),d.isLineDashedMaterial&&u(g,d)):d.isPointsMaterial?c(g,d,x,E):d.isSpriteMaterial?a(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ye&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ye&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=t.get(d),E=x.envMap,y=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(w0.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vu),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function l(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function u(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,x,E){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=E*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function o(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ye&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function v(g,d){let x=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P0(i,t,e,n){let s={},r={};function l(x,E){let y=E.program;n.uniformBlockBinding(x,y,s[x.id])}function u(x,E){let y=s[x.id];y===void 0&&(m(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",g));let M=E.program;n.updateUBOMapping(x,M);let A=t.render.frame;r[x.id]!==A&&(a(x),r[x.id]=A)}function c(x){let E=i.createBuffer(),y=x.__size,M=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function a(x){let E=s[x.id],y=x.uniforms,M=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,_=y.length;A<_;A++){let S=y[A];if(Array.isArray(S))for(let D=0,R=S.length;D<R;D++)o(S[D],A,D,M);else o(S,A,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function o(x,E,y,M){if(f(x,E,y,M)===!0){let A=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){let R=_[D],I=v(R,!0);h(R,x.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,x.__data)}}function h(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function f(x,E,y,M){let A=x.value,_=E+"_"+y;if(Array.isArray(A)){M[_]===void 0&&(M[_]=[]);let S=M[_],D=!1;for(let R=0;R<A.length;R++)p(A[R],S,R)===!0&&(D=!0);return D}return p(A,M,_)}function p(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{let M=E[y];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function m(x){let E=x.uniforms,y=0,M=16;for(let _=0,S=E.length;_<S;_++){let D=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,I=D.length;R<I;R++){let L=D[R],T=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(E[_])||Array.isArray(L.value),U=y;for(let N=0,H=T.length;N<H;N++){let F=T[N],W=v(F,P),at=y%M,lt=at%W.boundary,Z=at+lt;y+=lt,Z!==0&&M-Z<W.storage&&(y+=M-Z),N===0&&(U=y),y+=W.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((y-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let A=y%M;return A>0&&(y+=M-A),x.__size=y,x.__cache={},this}function v(x,E){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let E=x.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:l,update:u,dispose:d}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function L0(){return Ri===null&&(Ri=new Rn(C0,16,16,_n,Ue),Ri.name="DFG_LUT",Ri.minFilter=Ie,Ri.magFilter=Ie,Ri.wrapS=_i,Ri.wrapT=_i,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Do=class{constructor(t={}){let{canvas:e=Lc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$e}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=l;let v=p,g=new Set([Za,Ja,Qa]),d=new Set([$e,fi,ds,Un,Ya,Ka]),x=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,A=null,_=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,T=null,P=null,U=null;this._outputColorSpace=Je;let O=0,N=0,H=null,F=-1,W=null,at=new oe,lt=new oe,Z=null,k=new Ot(0),Q=0,et=e.width,ht=e.height,ot=1,pt=null,Lt=null,st=new oe(0,0,et,ht),bt=new oe(0,0,et,ht),Nt=!1,Dt=new Cn,Jt=new Ta,Ft=!1,$t=!1,Yt=new ae,ye=new V,jt=new oe,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ce=!1;function ve(){return H===null?ot:1}let G=n;function Ee(w,z){return e.getContext(w,z)}let le,se,ft,re,It,Et,C,b,q,nt,tt,dt,ut,j,$,gt,Tt,B,J,rt,ct,mt,yt;try{let w={alpha:!0,depth:s,stencil:r,antialias:u,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:o,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Vt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let z="webgl2";if(G=Ee(z,w),G===null)throw Ee(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(w){throw e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Gt("WebGLRenderer: "+w.message),w}function Ct(){le=new Hm(G),le.init(),ct=new T0(G,le),se=new Lm(G,le,t,ct),ft=new b0(G,le),se.reversedDepthBuffer&&f&&ft.buffers.depth.setReversed(!0),T=G.createFramebuffer(),P=G.createFramebuffer(),U=G.createFramebuffer(),re=new qm(G),It=new l0,Et=new M0(G,le,ft,It,se,ct,re),C=new Gm(R),b=new Wf(G),mt=new Pm(G,b),q=new Vm(G,b,re,mt),nt=new Ym(G,q,b,mt,re),B=new Xm(G,se,Et),$=new Im(It),tt=new o0(R,C,le,se,mt,$),dt=new R0(R,It),ut=new c0,j=new g0(le),Tt=new Rm(R,C,ft,nt,m,c),gt=new A0(R,nt,se),yt=new P0(G,re,se,ft),J=new Cm(G,le,re),rt=new Wm(G,le,re),re.programs=tt.programs,R.capabilities=se,R.extensions=le,R.properties=It,R.renderLists=ut,R.shadowMap=gt,R.state=ft,R.info=re}v!==$e&&(D=new Qm(v,e.width,e.height,u,s,r));let it=new ah(R,G);this.xr=it,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(w){w===void 0||w===ot||(ot=w,this.setSize(et,ht,!1))},this.getSize=function(w){return w.set(et,ht)},this.setSize=function(w,z,K=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}et=w,ht=z,e.width=Math.floor(w*ot),e.height=Math.floor(z*ot),K===!0&&(e.style.width=w+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(et*ot,ht*ot).floor()},this.setDrawingBufferSize=function(w,z,K){et=w,ht=z,ot=K,e.width=Math.floor(w*K),e.height=Math.floor(z*K),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(v===$e){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(at)},this.getViewport=function(w){return w.copy(st)},this.setViewport=function(w,z,K,X){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,z,K,X),ft.viewport(at.copy(st).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(bt)},this.setScissor=function(w,z,K,X){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,z,K,X),ft.scissor(lt.copy(bt).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(w){ft.setScissorTest(Nt=w)},this.setOpaqueSort=function(w){pt=w},this.setTransparentSort=function(w){Lt=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,K=!0){let X=0;if(w){let Y=!1;if(H!==null){let _t=H.texture.format;Y=g.has(_t)}if(Y){let _t=H.texture.type,St=d.has(_t),vt=Tt.getClearColor(),At=Tt.getClearAlpha(),Ut=vt.r,kt=vt.g,Kt=vt.b;St?(x[0]=Ut,x[1]=kt,x[2]=Kt,x[3]=At,G.clearBufferuiv(G.COLOR,0,x)):(E[0]=Ut,E[1]=kt,E[2]=Kt,E[3]=At,G.clearBufferiv(G.COLOR,0,E))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Vt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D!==null&&D.dispose(),Tt.dispose(),ut.dispose(),j.dispose(),Et.dispose(),It.dispose(),C.dispose(),nt.dispose(),q.dispose(),mt.dispose(),yt.dispose(),tt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Pr),it.removeEventListener("sessionend",Cr),Ne.stop()};function Vt(w){w.preventDefault(),Hl("WebGLRenderer: Context Lost."),I=!0}function Rt(){Hl("WebGLRenderer: Context Restored."),I=!1;let w=re.autoReset,z=gt.enabled,K=gt.autoUpdate,X=gt.needsUpdate,Y=gt.type;Ct(),re.autoReset=w,gt.enabled=z,gt.autoUpdate=K,gt.needsUpdate=X,gt.type=Y}function xt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Wt(w){let z=w.target;z.removeEventListener("dispose",Wt),_e(z)}function _e(w){Me(w),It.remove(w)}function Me(w){let z=It.get(w).programs;z!==void 0&&(z.forEach(function(K){tt.releaseProgram(K)}),(w.isShaderMaterial||w.isNodeMaterial)&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,K,X,Y,_t){z===null&&(z=de);let St=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,vt=On(w,z,K,X,Y);ft.setMaterial(X,St);let At=K.index,Ut=1;if(X.wireframe===!0){if(At=q.getWireframeAttribute(K),At===void 0)return;Ut=2}let kt=K.drawRange,Kt=K.attributes.position,wt=kt.start*Ut,qt=(kt.start+kt.count)*Ut;_t!==null&&(wt=Math.max(wt,_t.start*Ut),qt=Math.min(qt,(_t.start+_t.count)*Ut)),At!==null?(wt=Math.max(wt,0),qt=Math.min(qt,At.count)):Kt!=null&&(wt=Math.max(wt,0),qt=Math.min(qt,Kt.count));let Ae=qt-wt;if(Ae<0||Ae===1/0)return;mt.setup(Y,X,vt,K,At);let fe,ue=J;if(At!==null&&(fe=b.get(At),ue=rt,ue.setIndex(fe)),Y.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*ve()),ue.setMode(G.LINES)):ue.setMode(G.TRIANGLES);else if(Y.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),ft.setLineWidth(Fe*ve()),Y.isLineSegments?ue.setMode(G.LINES):Y.isLineLoop?ue.setMode(G.LINE_LOOP):ue.setMode(G.LINE_STRIP)}else Y.isPoints?ue.setMode(G.POINTS):Y.isSprite&&ue.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Fe=Y._multiDrawStarts,Pt=Y._multiDrawCounts,Ve=Y._multiDrawCount,ne=At?b.get(At).bytesPerElement:1,An=It.get(X).currentProgram.getUniforms();for(let Be=0;Be<Ve;Be++)An.setValue(G,"_gl_DrawID",Be),ue.render(Fe[Be]/ne,Pt[Be])}else if(Y.isInstancedMesh)ue.renderInstances(wt,Ae,Y.count);else if(K.isInstancedBufferGeometry){let Fe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,Fe);ue.renderInstances(wt,Ae,Pt)}else ue.render(wt,Ae)};function Ss(w,z,K,X){L!==null&&w.isNodeMaterial&&L.setObject(X,w),Ft===!0&&$.setState(w,K,!1),w.transparent===!0&&w.side===Ge&&w.forceSinglePass===!1?(w.side=Ye,w.needsUpdate=!0,en(w,z,X),w.side=gn,w.needsUpdate=!0,en(w,z,X),w.side=Ge):en(w,z,X)}this.compile=function(w,z,K=null){K===null&&(K=w),L!==null&&L.renderStart(w,z,K),A=j.get(K),A.init(z),S.push(A),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(z.layers)&&(A.pushLight(Y),Y.castShadow&&A.pushShadow(Y))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),$t=this.localClippingEnabled,Ft=$.init(this.clippingPlanes,$t),Ft===!0&&$.setGlobalState(this.clippingPlanes,z),L!==null&&gt.render(A.state.shadowsArray,K,z);let X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _t=Y.material;if(_t)if(Array.isArray(_t))for(let St=0;St<_t.length;St++){let vt=_t[St];Ss(vt,K,z,Y),X.add(vt)}else Ss(_t,K,z,Y),X.add(_t)}),A=S.pop(),L!==null&&L.renderEnd(),X},this.compileAsync=function(w,z,K=null){let X=this.compile(w,z,K);return new Promise(Y=>{function _t(){if(X.forEach(function(St){let At=It.get(St).currentProgram;(At===void 0||At.isReady())&&X.delete(St)}),X.size===0){Y(w);return}setTimeout(_t,10)}le.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Di=null;function Nn(w){Di&&Di(w)}function Pr(){Ne.stop()}function Cr(){Ne.start()}let Ne=new ou;Ne.setAnimationLoop(Nn),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(w){Di=w,it.setAnimationLoop(w),w===null?Ne.stop():Ne.start()},it.addEventListener("sessionstart",Pr),it.addEventListener("sessionend",Cr),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(w,z);let K=it.enabled===!0&&it.isPresenting===!0,X=D!==null&&(H===null||K)&&D.begin(R,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,H),A=j.get(w,S.length),A.init(z),A.state.textureUnits=Et.getTextureUnits(),S.push(A),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Jt.setFromArrayCamera(z):Dt.setFromProjectionMatrix(Yt,ni,z.reversedDepth),$t=this.localClippingEnabled,Ft=$.init(this.clippingPlanes,$t),M=ut.get(w,_.length),M.init(),_.push(M),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Fn(St,z,-1/0,R.sortObjects)}Fn(w,z,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(A.state.lightsArray),R.sortObjects===!0&&M.sort(pt,Lt),ce=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ce&&Tt.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&$.beginShadows();let Y=A.state.shadowsArray;if(gt.render(Y,w,z),Ft===!0&&$.endShadows(),(X&&D.hasRenderPass())===!1){let St=M.opaque,vt=M.transmissive;if(A.setupLights(),z.isArrayCamera){let At=z.cameras;if(vt.length>0)for(let Ut=0,kt=At.length;Ut<kt;Ut++){let Kt=At[Ut];yn(St,vt,w,Kt)}ce&&Tt.render(w);for(let Ut=0,kt=At.length;Ut<kt;Ut++){let Kt=At[Ut];$i(M,w,Kt,Kt.viewport)}}else vt.length>0&&yn(St,vt,w,z),ce&&Tt.render(w),$i(M,w,z)}H!==null&&N===0&&(Et.updateMultisampleRenderTarget(H),Et.updateRenderTargetMipmap(H)),X&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),mt.resetDefaultState(),F=-1,W=null,S.pop(),S.length>0?(A=S[S.length-1],Et.setTextureUnits(A.state.textureUnits),Ft===!0&&$.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,L!==null&&L.renderEnd()};function Fn(w,z,K,X){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let St=z.isArrayCamera?Jt:Dt;if(!w.frustumCulled||w.intersectsFrustum(St)){X&&jt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Yt);let vt=nt.update(w),At=w.material;At.visible&&M.push(w,vt,At,K,jt.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let St=z.isArrayCamera?Jt:Dt;if(!w.frustumCulled||w.intersectsFrustum(St)){let vt=nt.update(w),At=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),jt.copy(w.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),jt.copy(vt.boundingSphere.center)),jt.applyMatrix4(w.matrixWorld).applyMatrix4(Yt)),Array.isArray(At)){let Ut=vt.groups;for(let kt=0,Kt=Ut.length;kt<Kt;kt++){let wt=Ut[kt],qt=At[wt.materialIndex];qt&&qt.visible&&M.push(w,vt,qt,K,jt.z,wt,z)}}else At.visible&&M.push(w,vt,At,K,jt.z,null,z)}}}let _t=w.children;for(let St=0,vt=_t.length;St<vt;St++)Fn(_t[St],z,K,X)}function $i(w,z,K,X){let{opaque:Y,transmissive:_t,transparent:St}=w;A.setupLightsView(K),Ft===!0&&$.setGlobalState(R.clippingPlanes,K),X&&ft.viewport(at.copy(X)),Y.length>0&&Bn(Y,z,K),_t.length>0&&Bn(_t,z,K),St.length>0&&Bn(St,z,K),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function yn(w,z,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[X.id]===void 0){let wt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[X.id]=new Re(1,1,{generateMipmaps:!0,type:wt?Ue:$e,minFilter:Yi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let _t=A.state.transmissionRenderTarget[X.id],St=X.viewport||at;_t.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),At=R.getActiveCubeFace(),Ut=R.getActiveMipmapLevel();R.setRenderTarget(_t),R.getClearColor(k),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),ce&&Tt.render(K);let kt=R.toneMapping;R.toneMapping=Ei;let Kt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),A.setupLightsView(X),Ft===!0&&$.setGlobalState(R.clippingPlanes,X),Bn(w,K,X),Et.updateMultisampleRenderTarget(_t),Et.updateRenderTargetMipmap(_t),le.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let qt=0,Ae=z.length;qt<Ae;qt++){let fe=z[qt],{object:ue,geometry:Fe,material:Pt,group:Ve}=fe;if(Pt.side===Ge&&ue.layers.test(X.layers)){let ne=Pt.side;Pt.side=Ye,Pt.needsUpdate=!0,Lr(ue,K,X,Fe,Pt,Ve),Pt.side=ne,Pt.needsUpdate=!0,wt=!0}}wt===!0&&(Et.updateMultisampleRenderTarget(_t),Et.updateRenderTargetMipmap(_t))}R.setRenderTarget(vt,At,Ut),R.setClearColor(k,Q),Kt!==void 0&&(X.viewport=Kt),R.toneMapping=kt}function Bn(w,z,K){let X=z.isScene===!0?z.overrideMaterial:null;for(let Y=0,_t=w.length;Y<_t;Y++){let St=w[Y],{object:vt,geometry:At,group:Ut}=St,kt=St.material;kt.allowOverride===!0&&X!==null&&(kt=X),vt.layers.test(K.layers)&&Lr(vt,z,K,At,kt,Ut)}}function Lr(w,z,K,X,Y,_t){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(R,z,K,X,Y,_t),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(R,z,K,X,w,_t),Y.transparent===!0&&Y.side===Ge&&Y.forceSinglePass===!1?(Y.side=Ye,Y.needsUpdate=!0,R.renderBufferDirect(K,z,X,Y,w,_t),Y.side=gn,Y.needsUpdate=!0,R.renderBufferDirect(K,z,X,Y,w,_t),Y.side=Ge):R.renderBufferDirect(K,z,X,Y,w,_t),w.onAfterRender(R,z,K,X,Y,_t)}function tn(w){let z=0;for(let K of w)K.texture!==null&&z++;return z}function en(w,z,K){z.isScene!==!0&&(z=de);let X=It.get(w),Y=A.state.lights,_t=A.state.shadowsArray,St=Y.state.version,vt=tt.getParameters(w,Y.state,_t,z,K,A.state.lightProbeGridArray),At=tt.getProgramCacheKey(vt),Ut=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let kt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=C.get(w.envMap||X.environment,kt),X.envMapRotation=X.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",Wt),Ut=new Map,X.programs=Ut,X.programVariants=new Map);let Kt=Ut.get(At);if(Kt!==void 0){if(X.currentProgram===Kt&&X.lightsStateVersion===St)return nn(w,vt),Kt}else vt.uniforms=tt.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,K,vt),w.onBeforeCompile(vt,R),Kt=tt.acquireProgram(vt,At),Ut.set(At,Kt),X.uniforms=vt.uniforms;let wt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=$.uniform),nn(w,vt),X.needsLights=Ko(w),X.lightsStateVersion=St,X.needsLights&&(wt.ambientLightColor.value=Y.state.ambient,wt.sunLights.value=Y.state.sun,wt.sunLightShadows.value=Y.state.sunShadow,wt.directionalLights.value=Y.state.directional,wt.directionalLightShadows.value=Y.state.directionalShadow,wt.spotLights.value=Y.state.spot,wt.spotLightShadows.value=Y.state.spotShadow,wt.rectAreaLights.value=Y.state.rectArea,wt.ltc_1.value=Y.state.rectAreaLTC1,wt.ltc_2.value=Y.state.rectAreaLTC2,wt.pointLights.value=Y.state.point,wt.pointLightShadows.value=Y.state.pointShadow,wt.hemisphereLights.value=Y.state.hemi,wt.sunShadowMatrix.value=Y.state.sunShadowMatrix,wt.sunShadowCascade.value=Y.state.sunShadowCascade,wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,wt.spotLightMatrix.value=Y.state.spotLightMatrix,wt.spotLightMap.value=Y.state.spotLightMap,wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=tn(A.state.lightProbeGridArray),X.currentProgram=Kt,X.uniformsList=null,Kt}function pi(w,z,K,X,Y){let _t=It.get(w),St=_t.currentProgram.id+","+X+","+Y,vt=_t.programVariants.get(St);return vt===void 0?(vt=en(w,z,K),_t.programVariants.set(St,vt)):(_t.currentProgram=vt,_t.uniformsList=null,_t.outputColorSpace=X,_t.toneMapping=Y),vt}function Es(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=gs.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function nn(w,z){let K=It.get(w);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function On(w,z,K,X,Y){z.isScene!==!0&&(z=de),Et.resetTextureUnits();let _t=z.fog,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,vt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Qt.workingColorSpace,At=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ut=C.get(X.envMap||St,At),kt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Kt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!K.morphAttributes.position,qt=!!K.morphAttributes.normal,Ae=!!K.morphAttributes.color,fe=Ei;X.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(fe=R.toneMapping);let ue=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Fe=ue!==void 0?ue.length:0,Pt=It.get(X),Ve=A.state.lights;if(Ft===!0&&($t===!0||w!==W)){let pe=w===W&&X.id===F;$.setState(X,w,pe)}let ne=!1,An=!1;X.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Ve.state.version||Y.isBatchedMesh&&Pt.batching===!1||!Y.isBatchedMesh&&Pt.batching===!0||Y.isBatchedMesh&&Pt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Pt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Pt.instancing===!1||!Y.isInstancedMesh&&Pt.instancing===!0||Y.isSkinnedMesh&&Pt.skinning===!1||!Y.isSkinnedMesh&&Pt.skinning===!0||Y.isInstancedMesh&&Pt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Pt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Pt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Pt.instancingMorph===!1&&Y.morphTexture!==null||Pt.envMap!==Ut||X.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$.numPlanes||Pt.numIntersection!==$.numIntersection)||Pt.vertexAlphas!==kt||Pt.vertexTangents!==Kt||Pt.morphTargets!==wt||Pt.morphNormals!==qt||Pt.morphColors!==Ae||Pt.morphTargetsCount!==Fe||Pt.numLightProbeGrids!==tn(A.state.lightProbeGridArray)?ne=!0:(Pt.outputColorSpace!==vt||Pt.toneMapping!==fe)&&(An=!0):(ne=!0,Pt.__version=X.version);let Be=Pt.currentProgram;(ne===!0||An===!0)&&(Be=An===!0?pi(X,z,Y,vt,fe):en(X,z,Y),L&&X.isNodeMaterial&&L.onUpdateProgram(X,Be,Pt));let Ir=!1,sn=!1,bn=!1,te=Be.getUniforms(),Le=Pt.uniforms;if(ft.useProgram(Be.program)&&(Ir=!0,sn=!0,bn=!0),X.id!==F&&(F=X.id,sn=!0),Ir||W!==w){ft.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),te.setValue(G,"projectionMatrix",w.projectionMatrix),te.setValue(G,"viewMatrix",w.matrixWorldInverse);let we=te.map.cameraPosition;we!==void 0&&we.setValue(G,ye.setFromMatrixPosition(w.matrixWorld)),se.logarithmicDepthBuffer&&te.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&te.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,sn=!0,bn=!0)}if(Pt.needsLights&&(Ve.state.sunShadowMap.length>0&&te.setValue(G,"sunShadowMap",Ve.state.sunShadowMap,Et),Ve.state.directionalShadowMap.length>0&&te.setValue(G,"directionalShadowMap",Ve.state.directionalShadowMap,Et),Ve.state.spotShadowMap.length>0&&te.setValue(G,"spotShadowMap",Ve.state.spotShadowMap,Et),Ve.state.pointShadowMap.length>0&&te.setValue(G,"pointShadowMap",Ve.state.pointShadowMap,Et)),Y.isSkinnedMesh){te.setOptional(G,Y,"bindMatrix"),te.setOptional(G,Y,"bindMatrixInverse");let pe=Y.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),te.setValue(G,"boneTexture",pe.boneTexture,Et))}Y.isBatchedMesh&&(te.setOptional(G,Y,"batchingTexture"),te.setValue(G,"batchingTexture",Y._matricesTexture,Et),te.setOptional(G,Y,"batchingIdTexture"),te.setValue(G,"batchingIdTexture",Y._indirectTexture,Et),te.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&te.setValue(G,"batchingColorTexture",Y._colorsTexture,Et));let ai=K.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&B.update(Y,K,Be),(sn||Pt.receiveShadow!==Y.receiveShadow)&&(Pt.receiveShadow=Y.receiveShadow,te.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Le.envMapIntensity.value=z.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=L0()),sn){if(te.setValue(G,"toneMappingExposure",R.toneMappingExposure),Pt.needsLights&&Yo(Le,bn),_t&&X.fog===!0&&dt.refreshFogUniforms(Le,_t),dt.refreshMaterialUniforms(Le,X,ot,ht,A.state.transmissionRenderTarget[w.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let pe=y,we=0;for(let mi of A.state.lightProbeGridArray)mi.texture!==null&&(pe.textures[we]=mi.texture,pe.min[we]=mi.boundingBox.min,pe.max[we]=mi.boundingBox.max,pe.resolution[we]=mi.resolution,pe.intensity[we]=mi.intensity,we++);for(let mi in pe)pe[mi].length=we;Le.probesSH.value=pe.textures,Le.probesMin.value=pe.min,Le.probesMax.value=pe.max,Le.probesResolution.value=pe.resolution,Le.probesIntensity.value=pe.intensity}gs.upload(G,Es(Pt),Le,Et)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(gs.upload(G,Es(Pt),Le,Et),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&te.setValue(G,"center",Y.center),te.setValue(G,"modelViewMatrix",Y.modelViewMatrix),te.setValue(G,"normalMatrix",Y.normalMatrix),te.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let pe=X.uniformsGroups;for(let we=0,mi=pe.length;we<mi;we++){let _h=pe[we];yt.update(_h,Be),yt.bind(_h,Be)}}return Be}function Yo(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Ko(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,z,K){let X=It.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),It.get(w.texture).__webglTexture=z,It.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let K=It.get(w);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,K=0){H=w,O=z,N=K;let X=null,Y=!1,_t=!1;if(w){let vt=It.get(w);if(vt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(G.FRAMEBUFFER,vt.__webglFramebuffer),at.copy(w.viewport),lt.copy(w.scissor),Z=w.scissorTest,ft.viewport(at),ft.scissor(lt),ft.setScissorTest(Z),F=-1;return}else if(vt.__webglFramebuffer===void 0)Et.setupRenderTarget(w);else if(vt.__hasExternalTextures)Et.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let kt=w.depthTexture;if(vt.__boundDepthTexture!==kt){if(kt!==null&&It.has(kt)&&(w.width!==kt.image.width||w.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(w)}}let At=w.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(_t=!0);let Ut=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?X=Ut[z][K]:X=Ut[z],Y=!0):w.samples>0&&Et.useMultisampledRTT(w)===!1?X=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?X=Ut[K]:X=Ut,at.copy(w.viewport),lt.copy(w.scissor),Z=w.scissorTest}else at.copy(st).multiplyScalar(ot).round(),lt.copy(bt).multiplyScalar(ot).round(),Z=Nt;if(K!==0&&(X=T),ft.bindFramebuffer(G.FRAMEBUFFER,X)&&ft.drawBuffers(w,X),ft.viewport(at),ft.scissor(lt),ft.setScissorTest(Z),Y){let vt=It.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,vt.__webglTexture,K)}else if(_t){let vt=z;for(let At=0;At<w.textures.length;At++){let Ut=It.get(w.textures[At]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+At,Ut.__webglTexture,K,vt)}}else if(w!==null&&K!==0){let vt=It.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,vt.__webglTexture,K)}F=-1};function ri(w){let z=It.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=se.textureFormatReadable(w.format),z.__typeReadable=se.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,K,X,Y,_t,St,vt=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),Array.isArray(At)&&(At=At[0]),At){let Ut=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,At);try{let kt=w.textures[vt],Kt=kt.format,wt=kt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let qt=ri(kt);if(qt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-X&&K>=0&&K<=w.height-Y&&G.readPixels(z,K,X,Y,ct.convert(Kt),ct.convert(wt),_t)}finally{ft.bindFramebuffer(G.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,z,K,X,Y,_t,St,vt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),Array.isArray(At)&&(At=At[0]),At)if(z>=0&&z<=w.width-X&&K>=0&&K<=w.height-Y){let Ut=ft.getBoundFramebuffer(G.READ_FRAMEBUFFER);ft.bindFramebuffer(G.READ_FRAMEBUFFER,At);let kt=w.textures[vt],Kt=kt.format,wt=kt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+vt);let qt=ri(kt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ae),G.bufferData(G.PIXEL_PACK_BUFFER,_t.byteLength,G.STREAM_READ),G.readPixels(z,K,X,Y,ct.convert(Kt),ct.convert(wt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Uc(G,fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ae),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,_t),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ae),G.deleteSync(fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(w.image.width*X),_t=Math.floor(w.image.height*X),St=z!==null?z.x:0,vt=z!==null?z.y:0;Et.setTexture2D(w,0),ft.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,St,vt,Y,_t),ft.unbindTexture()},this.copyTextureToTexture=function(w,z,K=null,X=null,Y=0,_t=0){let St,vt,At,Ut,kt,Kt,wt,qt,Ae,fe=w.isCompressedTexture?w.mipmaps[_t]:w.image;if(K!==null)St=K.max.x-K.min.x,vt=K.max.y-K.min.y,At=K.isBox3?K.max.z-K.min.z:1,Ut=K.min.x,kt=K.min.y,Kt=K.isBox3?K.min.z:0;else{let te=Math.pow(2,-Y);St=Math.floor(w.width*te),vt=Math.floor(w.height*te),w.isDataArrayTexture?At=fe.depth:w.isData3DTexture?At=Math.floor(fe.depth*te):At=1,Ut=0,kt=0,Kt=0}X!==null?(wt=X.x,qt=X.y,Ae=X.z):(wt=0,qt=0,Ae=0);let ue=ct.convert(z.format),Fe=ct.convert(z.type),Pt;z.isData3DTexture?(Et.setTexture3D(z,0),Pt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Et.setTexture2DArray(z,0),Pt=G.TEXTURE_2D_ARRAY):(Et.setTexture2D(z,0),Pt=G.TEXTURE_2D),ft.activeTexture(G.TEXTURE0),ft.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ft.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ft.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Ve=ft.getParameter(G.UNPACK_ROW_LENGTH),ne=ft.getParameter(G.UNPACK_IMAGE_HEIGHT),An=ft.getParameter(G.UNPACK_SKIP_PIXELS),Be=ft.getParameter(G.UNPACK_SKIP_ROWS),Ir=ft.getParameter(G.UNPACK_SKIP_IMAGES);ft.pixelStorei(G.UNPACK_ROW_LENGTH,fe.width),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,fe.height),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),ft.pixelStorei(G.UNPACK_SKIP_ROWS,kt),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,Kt);let sn=w.isDataArrayTexture||w.isData3DTexture,bn=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let te=It.get(w),Le=It.get(z),ai=It.get(te.__renderTarget),pe=It.get(Le.__renderTarget);ft.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let we=0;we<At;we++)sn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(w).__webglTexture,Y,Kt+we),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.get(z).__webglTexture,_t,Ae+we)),G.blitFramebuffer(Ut,kt,Ut+St,kt+vt,wt,qt,wt+St,qt+vt,G.DEPTH_BUFFER_BIT,G.NEAREST);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||It.has(w)){let te=It.get(w),Le=It.get(z);ft.bindFramebuffer(G.READ_FRAMEBUFFER,P),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let ai=0;ai<At;ai++)sn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.__webglTexture,Y,Kt+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,te.__webglTexture,Y),bn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.__webglTexture,_t,Ae+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Le.__webglTexture,_t),Y!==0?G.blitFramebuffer(Ut,kt,Ut+St,kt+vt,wt,qt,wt+St,qt+vt,G.COLOR_BUFFER_BIT,G.NEAREST):bn?G.copyTexSubImage3D(Pt,_t,wt,qt,Ae+ai,Ut,kt,St,vt):G.copyTexSubImage2D(Pt,_t,wt,qt,Ut,kt,St,vt);ft.bindFramebuffer(G.READ_FRAMEBUFFER,null),ft.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else bn?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Pt,_t,wt,qt,Ae,St,vt,At,ue,Fe,fe.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Pt,_t,wt,qt,Ae,fe.width,fe.height,At,ue,fe.data):G.texSubImage3D(Pt,_t,wt,qt,Ae,St,vt,At,ue,Fe,fe):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,_t,wt,qt,St,vt,ue,Fe,fe.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,_t,wt,qt,fe.width,fe.height,ue,fe.data):G.texSubImage2D(G.TEXTURE_2D,_t,wt,qt,St,vt,ue,Fe,fe);ft.pixelStorei(G.UNPACK_ROW_LENGTH,Ve),ft.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ne),ft.pixelStorei(G.UNPACK_SKIP_PIXELS,An),ft.pixelStorei(G.UNPACK_SKIP_ROWS,Be),ft.pixelStorei(G.UNPACK_SKIP_IMAGES,Ir),_t===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Pt),ft.unbindTexture()},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&Et.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Et.setTextureCube(w,0):w.isData3DTexture?Et.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Et.setTexture2DArray(w,0):Et.setTexture2D(w,0),ft.unbindTexture()},this.resetState=function(){O=0,N=0,H=null,ft.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var xs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},I0=new hs(-1,1,1,-1,0,1),lh=class extends Se{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},U0=new lh,xn=class{constructor(t){this._mesh=new ge(U0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,I0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Bo=class extends ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Qi.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new xn(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var br=class extends ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let l,u;this.inverse?(l=0,u=1):(l=1,u=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,l,4294967295),r.buffers.stencil.setClear(u),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Oo=class extends ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var zo=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Bt);this._width=n.width,this._height=n.height,e=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ue}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bo(xs),this.copyPass.material.blending=Vi,this.timer=new er}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let l=this.passes[s];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),l.needsSwap){if(n){let u=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(u.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(u.EQUAL,1,4294967295)}this.swapBuffers()}br!==void 0&&(l instanceof br?n=!0:l instanceof Oo&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ko=class extends ei{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ot}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=s}};var _u={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ot(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ys=class i extends ei{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Bt(t.x,t.y):new Bt(256,256),this.clearColor=new Ot(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(r,l,{type:Ue,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let o=0;o<this.nMips;o++){let h=new Re(r,l,{type:Ue,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+o,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let f=new Re(r,l,{type:Ue,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+o,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),l=Math.round(l/2)}let u=_u;this.highPassUniforms=Qi.clone(u.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let o=0;o<this.nMips;o++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[o])),this.separableBlurMaterials[o].uniforms.invSize.value=new Bt(1/r,1/l),r=Math.round(r/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let a=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=a,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Qi.clone(xs.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:xs.vertexShader,fragmentShader:xs.fragmentShader,premultipliedAlpha:!0,blending:Ln,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ot,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new xn(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Bt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let u=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=u.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),u=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(n*n))/n);let s=[],r=[];for(let l=1;l<t;l+=2){let u=e[l],c=l+1<t?e[l+1]:0,a=u+c;s.push((l*u+(l+1)*c)/a),r.push(a)}return new be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Bt(.5,.5)},direction:{value:new Bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ys.BlurDirectionX=new Bt(1,0);ys.BlurDirectionY=new Bt(0,1);var Mr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Go=class extends ei{constructor(){super(),this.isOutputPass=!0,this.uniforms=Qi.clone(Mr.uniforms),this.material=new ls({name:Mr.name,uniforms:this.uniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader}),this._fsQuad=new xn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===or&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var gh=Gu(xu(),1);var Ci=(i,t,e,n,s)=>i+(t-i)*(1-Math.exp(-e*(t>i?n:s))),D0=new Float32Array(64);function ch(){let i={spec:new Float32Array(64),bass:0,mid:0,treble:0,level:0,beat:!1,pulse:0,drop:0,beats:0,centroid:0,wave:new Uint8Array(1024).fill(128),t:0,swell:0,flow:0},t=new Float32Array(28),e=.3,n=0,s=.2,r=.05,l=-1;return i.hear=(u,c,a)=>{u||=D0,i.t+=a;let o=0;for(let d=0;d<64;d++)o=Math.max(o,u[d]||0);e=Math.max(.12,o>e?Ci(e,o,a,8,8):Ci(e,o,a,1,.12));let h=.9/e,f=(d,x)=>{let E=0;for(let y=d;y<x;y++)E+=i.spec[y];return E/(x-d)},p=0,m=0;for(let d=0;d<64;d++)i.spec[d]=Ci(i.spec[d],Math.min(1,(u[d]||0)*h),a,40,9),p+=i.spec[d],m+=i.spec[d]*d;i.centroid=p>.01?m/p/64:0;let v=0;for(let d=0;d<6;d++)v+=Math.min(1,(u[d]||0)*h)/6;i.bass=Ci(i.bass,v,a,30,7),i.mid=Ci(i.mid,f(10,34),a,18,5),i.treble=Ci(i.treble,Math.min(1,f(34,64)*1.6),a,25,7),i.level=(i.bass+i.mid+i.treble)/3;let g=Math.max(0,v-n);if(n=v,i.beat=g>r*1.7&&g>.05&&v>.28&&i.t-l>.22,r=Ci(r,g,a,2.5,2.5),i.beat&&(l=i.t,i.beats++),i.pulse=i.beat?1:i.pulse*Math.exp(-a*5),s=Ci(s,i.level,a,.25,.25),i.drop=Ci(i.drop,Math.max(0,Math.min(1,(i.level-s*1.15)*6)),a,3,.8),i.swell=Ci(i.swell,i.bass,a,1.6,.5),i.flow+=a*(.35+i.level*1.5+i.pulse*.4),c)i.wave.set(c.subarray(0,1024));else{let d=new Float32Array(1024);for(let x=0;x<28;x++){let E=i.spec[x*2];if(E<.02)continue;let y=2*Math.PI*45*1.27**x/44100;if(t[x]=(t[x]+y*44100*a)%(2*Math.PI),y>3)break;for(let M=0;M<1024;M++)d[M]+=E*Math.sin(t[x]+y*M)}for(let x=0;x<1024;x++)i.wave[x]=128+110*Math.tanh(d[x]*.28)}},i}var uh={a:"#2f6bff",b:"#ff2e6a",c:"#00f0ff"},bu=()=>({uTime:{value:0},uBass:{value:0},uMid:{value:0},uTreble:{value:0},uBeat:{value:0},uDrop:{value:0},uFlow:{value:0},uSwell:{value:0},uAspect:{value:1.78},uPR:{value:1},uC1:{value:new Ot(uh.a)},uC2:{value:new Ot(uh.b)},uC3:{value:new Ot(uh.c)},uInvProj:{value:new ae},uCamWorld:{value:new ae},uSpec:{value:null},uHist:{value:null},uWave:{value:null},uArt:{value:null},uWas:{value:null},uTurn:{value:1},uSpin:{value:0},uK1:{value:new Ot(1,1,1)},uK2:{value:new Ot(1,1,1)},uRow:{value:0}}),yu=`uniform float uTime,uBass,uMid,uTreble,uBeat,uDrop,uFlow,uSwell,uAspect,uRow,uPR,uTurn,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uWave,uArt,uWas;
`,As=`
float hash(vec3 p){ p = fract(p*0.3183099+.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float noise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm3(vec3 p){ return noise(p)*.55+noise(p*2.03+vec3(1.7,9.2,3.1))*.3+noise(p*4.1+vec3(7.7,2.2,5.1))*.15; }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<5;i++){ s+=a*noise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=.5; } return s; }
vec3 stars(vec3 d){ vec3 c=vec3(0); for(int i=0;i<2;i++){ vec3 q=d*(180.0+float(i)*220.0); vec3 id=floor(q); float h=hash(id);
  if(h>0.985){ vec3 f=fract(q)-.5; c+=vec3(.8,.85,1.)*smoothstep(.12,.0,length(f))*(h-.985)*60.0; } } return c; }
`,Vo=`vec3 lin(vec3 c){ return c*c*(.3+.7*c); } vec3 art(vec2 u,float b){ return lin(texture2D(uArt,clamp(u,.002,.998),b).rgb); }
  vec3 vivid(vec3 k,float t){ float m=max(k.r,max(k.g,k.b)), n=min(k.r,min(k.g,k.b)); return mix(mix(uK1,uK2,.5+.5*sin(t)),k/max(m,.02),smoothstep(.01,.07,m)*smoothstep(.15,.45,1.-n/max(m,.001))); } vec3 tint(float t){ return vivid(art(.5+.32*vec2(sin(t),cos(t)),5.),t); }
`,bs=Vo.replace("texture2D(uArt,clamp(u,.002,.998),b)","textureLod(uArt,u,b)"),Mu=i=>i+i.match(/vec3 art\(.*?\}/)[0].replace("art(","artWas(").replace("uArt","uWas")+` vec3 artNow(vec2 u,float b){ return mix(artWas(u,b),art(u,b),smoothstep(0.,1.,uTurn)); }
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
`,N0=Mu(Vo),Tr=Mu(bs),F0={transparent:!0,depthWrite:!1,blending:Ln},Li=(i,t,e,n)=>new be({uniforms:i,vertexShader:yu+t,fragmentShader:yu+e,...F0,...n}),Au="varying vec3 vCol; varying float vA; void main(){ vec2 c=gl_PointCoord-.5; float a=smoothstep(.5,.0,length(c)); gl_FragColor=vec4(vCol*a*a*vA,1.); }",Sr=i=>{let t=new Se;for(let[e,n,s]of i)t.setAttribute(e,new qe(n,s));return t},Ii=i=>(i.frustumCulled=!1,i);function fh(i,t){let e=Li(i,"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",`uniform mat4 uInvProj,uCamWorld; varying vec2 vUv; ${As}
    vec3 viewRay(){ vec4 v=uInvProj*vec4(vUv*2.-1.,1.,1.); return normalize((uCamWorld*vec4(v.xyz/v.w,0.)).xyz); } ${t}`,{depthTest:!1});return Ii(new ge(new Xe(2,2),e))}var Tu=(i,t)=>Ii(new ge(new Xe(2,2),Li(i,"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }","varying vec2 vUv; "+t,{depthTest:!1}))),Su={relief(i){let e=new Float32Array(1352);for(let x=0;x<676;x++)e.set([x%26,Math.floor(x/26)],x*2);let n=new fn(1,1,1);n.setAttribute("aAt",new Pn(e,2));let s=Ii(new Xs(n,Li(i,`attribute vec2 aAt; varying vec2 vU; varying vec3 vN; varying float vOut,vNew; void main(){ vec2 g=(aAt+.5)/26.; float r=length(g-.5)*1.4, v=texture2D(uHist,vec2(.04+r*.55,fract(uRow-r*.3))).r; vOut=v*v*(1.1-r*.35)+uBeat*.12*(1.-r); vU=g+position.xy/26.; vN=normal;
      float p=smoothstep(0.,1.,clamp(uTurn*1.9-r*.9,0.,1.)), up=sin(p*3.14159), w=3.14159*(p<.5?p:p-1.); vNew=smoothstep(.35,.65,p);   // a new song: each tile lifts and flips, the middle first. It changes picture while it is edge-on. The tiles overlap by a hair (1.003): through a gap the glow behind them would show as a bright line
      vec3 q=vec3(position.xy*5.4/26.*1.003,(position.z*.5+vOut*1.1*step(0.,position.z)-.1)*(1.-.8*up)); q.xz=vec2(q.x*cos(w)+q.z*sin(w),q.z*cos(w)-q.x*sin(w)); q.z+=up*.7;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3((g-.5)*5.4,0.)+q,1.); }`,`varying vec2 vU; varying vec3 vN; varying float vOut,vNew; ${N0} void main(){ vec3 c=mix(artWas(vU,0.)*dim(mean(uWas),.35,.7),art(vU,0.)*dim(mean(uArt),.35,.7),vNew); c*=vN.z>.5?.74+vOut*.16:vN.z<-.5?.8:.3+vOut*.5; gl_FragColor=vec4(c,1.); }`,{transparent:!1,depthWrite:!0,blending:Wi}),676)),r=10400,l=new Float32Array(r*3),u=new Float32Array(r);for(let x=0;x<r;x++){let E=Math.random()*6.2832;l.set([E,4.3+Math.random()**1.6*6,(Math.random()-.5)*2],x*3),u[x]=Math.random()}let c=Ii(new un(Sr([["position",l,3],["aK",u,1]]),Li(i,`attribute float aK; varying vec3 vCol; varying float vA; ${Tr} void main(){ float a=position.x+uFlow*.5/sqrt(position.y), lv=texture2D(uSpec,vec2(fract(aK*7.)*.9+.03,.5)).r, r=position.y+lv*.5; vec4 mv=modelViewMatrix*vec4(cos(a)*r,position.z*(.18+uSwell*.5)*(.4+r*.12),sin(a)*r,1.); gl_Position=projectionMatrix*mv;
      gl_PointSize=uPR*(28.+lv*46.)/-mv.z*(.6+aK*.9); vCol=tintNow(aK*6.28); float far=(r-4.)*.42; vA=(.3+lv*1.5)*(.05+1.35/(1.+far*far*far))*power(); }`,Au))),a=160,o=new Float32Array(a*6),h=new Float32Array(a*2);for(let x=0;x<a;x++){let E=x/a*6.2832;for(let y=0;y<2;y++)o.set([Math.cos(E),x/a,Math.sin(E)],(x*2+y)*3),h[x*2+y]=y}let f=Ii(new Si(Sr([["position",o,3],["aE",h,1]]),Li(i,`attribute float aE; varying vec3 vCol; ${Tr} void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*4.25; p.y+=aE*(.05+lv*1.3)-.02; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=tintNow(position.y*6.28)*(.35+lv*1.4)*(1.-aE*.5)*power(); }`,"varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),p=Ii(new ge(new Xe(15,15),Li(i,"varying vec2 vP; varying vec3 vW,vN; void main(){ vP=position.xy; vN=mat3(modelMatrix)*vec3(0.,0.,1.); vW=(modelMatrix*vec4(position.xy,-.45,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.xy,-.45,1.); }",`varying vec2 vP; varying vec3 vW,vN; ${Tr} void main(){ float up=abs(vW.y+2.6), over=mix(smoothstep(0.,1.1,up),1.,smoothstep(3.3,4.4,length(vW.xz)));   // it fades out just above the record, which has its own light from here on: where the two cut each other there is no line
      gl_FragColor=vec4(haloAt(vP)*over*lit(vW)*facing(cameraPosition-vW,normalize(vN))*(.62+uSwell*.55+uBeat*.3)*power(),1.); }`,{side:Ge})));s.add(p);let m=new ge(new Xe(5.2,5.2),new cn({color:0}));m.position.z=-.37,s.add(m);let v=fh(i,`${Tr} void main(){ vec3 rd=viewRay(), p=cameraPosition-rd*dot(cameraPosition,rd)-vec3(0.,.35,0.); float d=length(p-clamp(p,vec3(-2.7,-2.7,-.3),vec3(2.7,2.7,.3))), haze=fbm3(p*.42+vec3(uTime*.03,-uTime*.02,uTime*.025)); vec3 c=artNow(.5+clamp(p.xy/5.4,-.5,.5)*.7,6.);
      gl_FragColor=vec4(c*dim(c,.22,.32)*power()*lit(p+vec3(0.,.35,0.))*exp(-d*.62)*(.25+1.1*smoothstep(.25,.75,haze))*(.2+uSwell*.22),1.); }`);v.renderOrder=-1,v.material.transparent=!1;let g=Ii(new ge(new Js(1,128),Li(i,"varying vec3 vP; void main(){ vP=vec3(position.x*3.5,-2.6,-position.y*3.5); gl_Position=projectionMatrix*modelViewMatrix*vec4(vP,1.); }",`varying vec3 vP; ${Tr} void main(){ vec2 p=vP.xz/3.5; float r=length(p), s=sin(uSpin), o=cos(uSpin), a=atan(p.x,p.y); vec2 q=vec2(o*p.x+s*p.y,o*p.y-s*p.x);
      vec3 V=normalize(cameraPosition-vP), H=normalize(normalize(vec3(0.,.35,0.)-vP)+V), T=vec3(-p.y,0.,p.x)/max(r,.001); vec3 avgC=artNow(.5+vec2(p.x,-.3)*.6,6.); avgC*=dim(avgC,.22,.32);
      float x=r*330., line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), track=smoothstep(.004,.009,abs(fract(r*7.3)-.5)/7.3), groove=smoothstep(.39,.42,r)*smoothstep(.985,.97,r)*track, v=texture2D(uHist,vec2(.04+r*.5,fract(uRow-r*.3))).r, th=dot(T,H);
      vec3 c=vec3(.006)+(avgC*(.05+pow(max(0.,1.-th*th),14.)*.34)*(.6+.4*line)+tintNow(a)*v*v*.16*line)*groove*power()+avgC*smoothstep(.02,.0,abs(r-.985))*.35*power();
      float w=sin(uTime*.23)*.42, cw=cos(w), sw=sin(w); vec3 R=-V; R.y=-R.y; float tz=vP.z+2.95*sin(sin(uTime*.17)*.06); vec2 P2=vec2(cw*vP.x-sw*tz,sw*vP.x+cw*tz), R2=vec2(cw*R.x-sw*R.z,sw*R.x+cw*R.z); float t=-P2.y/R2.y; vec2 h=vec2(P2.x+R2.x*t,vP.y-.35+R.y*t)/5.4; vec2 e=smoothstep(1.05,0.,abs(h));   // a blurred mirror image that fades out: a hard end would look like a shadow
      vec3 m=artNow(.5+clamp(h,-.45,.45),5.); c+=m*dim(m,.35,.7)*e.x*e.y*.2*smoothstep(0.,.6,t)*(.5+.5*groove);
      // the glow behind the cover lands on the record: brightest under the sheet, then scattered over the grooves to both sides, softer and wider the further it gets
      float z=P2.y+.45, near=sqrt(z*z+.16)-.4, fall=1./(1.+near*.55+near*near*.4); vec3 g=vec3(0.); for(int i=-5;i<=5;i++) g+=haloAt(vec2(P2.x+float(i)*(.09+near*.3),vP.y-.35))*(6.-abs(float(i)))/36.;
      g*=(.62+uSwell*.55+uBeat*.3)*power()*fall; c+=g*mix(1.,.62+.38*line,smoothstep(0.,.6,near))*smoothstep(1.,.96,r);
      vec3 l=artNow(.5+vec2(q.x,-q.y)/.72,1.); l=l*dim(l,.35,.7)*(.6+uSwell*.12)+g*.6; c=mix(c,l,smoothstep(.362,.356,r)); c*=smoothstep(.016,.021,r); if(cameraPosition.y<vP.y) c=vec3(.006);   // its underside: the light is all on the other side
      gl_FragColor=vec4(c,1.); }`,{transparent:!1,depthWrite:!0,blending:Wi,side:Ge})));s.position.y=.35,f.position.y=-2.6,f.scale.set(.92,1,.92),c.rotation.z=.1;let d=new Ze;return d.add(v,s,g,c,f),{orbit:[10,1.3,0],swap:2.4,disc:[-2.6,3.5],edges:4,bloom:.06,dust:c,group:d,update:(x,E)=>{let y=i.uTime.value;s.rotation.set(Math.sin(y*.17)*.06,Math.sin(y*.23)*.42,0),f.rotation.y+=x*(.1+E.bass*.3)}}},blackhole(i){let e=Array.from({length:5},()=>new oe(0,0,1,-99)),n=Array.from({length:5},()=>new oe(1,0,0,1)),s={...i,uFrom:{value:e},uWay:{value:n}},r=0,l=-9,u=1,c=new V,a=new V,o=new V;return{orbit:[13.6,2.1,.03],scale:.6,bloom:.3,group:fh(s,`uniform vec4 uFrom[5],uWay[5];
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
      col+=T*sky(normalize(v)); col+=vec3(1.,.72,.6)*exp(-abs(near-1.5)*16.)*T*(.12+uBeat*.5); col+=mix(uC3,vec3(1.),.35)*axis*(uDrop*.6+uBeat*.16); gl_FragColor=vec4(1.-exp(-col*1.35),1.); }`),update:(h,f,p,m)=>{let v=i.uTime.value;if(!(f.beat&&v-l>9&&f.bass>.5)&&v-l<u)return;l=v,u=14+Math.random()*14,c.copy(m.position).negate().normalize(),a.crossVectors(c,m.up).normalize(),o.crossVectors(a,c);let g=Math.random()*6.28,d=.3+Math.random()*.35,x=g+Math.PI+(Math.random()-.5)*1.5;c.addScaledVector(a,Math.cos(g)*d).addScaledVector(o,Math.sin(g)*d*.6).normalize(),e[r].set(c.x,c.y,c.z,v),a.multiplyScalar(Math.cos(x)).addScaledVector(o,Math.sin(x)),a.addScaledVector(c,-a.dot(c)).normalize(),n[r].set(a.x,a.y,a.z,.55+Math.random()*.6+f.level*.4),r=(r+1)%5}}},nebula(i){let t=[["#2f6bff","#ff2e6a","#00f0ff"],["#7a2bff","#ff5a2e","#ffd27a"],["#00a3a8","#5b2bff","#7dffcf"],["#b0124e","#2743ff","#ff9ec4"],["#0c5cff","#00e0b0","#e6f4ff"]].map(u=>u.map(c=>new Ot(c))),e=[0,1,2].map(u=>({value:t[0][u].clone()})),n=Array.from({length:4},()=>new oe),s=0,r=Math.random()*99,l={...i,uA:e[0],uB:e[1],uD:e[2],uStar:{value:n},uGo:{value:0},uBig:{value:1},uForm:{value:new V(1,1.3,1)}};return{orbit:[12,2,.03],most:1.5,scale:.27,group:fh(l,`uniform vec3 uA,uB,uD,uForm; uniform vec4 uStar[4]; uniform float uGo,uBig;
    float dens(vec3 p, out float hue){ float r=length(p*uForm)/uBig; if(r>8.6){ hue=0.; return 0.; } float a=uGo*.28+1.9*sin(uGo*.13)*exp(-r*.24), c=cos(a), s=sin(a); vec3 q=vec3(c*p.x-s*p.z,p.y,s*p.x+c*p.z)*.21/uBig;
      vec3 w=vec3(fbm3(q*1.3+vec3(0.,uGo*.11,0.)),fbm3(q.yzx*1.3+vec3(5.2,-uGo*.09,1.3)),fbm3(q.zxy*1.3+vec3(uGo*.07,9.1,2.8)))-.5; float f=fbm(q*1.15+w*2.7+vec3(uGo*.05,-uGo*.035,0.)); hue=w.x*1.6+w.y+.5; return max(0.,f-.5+uSwell*.05-r*.012)*smoothstep(7.4,1.2,r)*2.3; }
    void main(){ vec3 ro=cameraPosition, rd=viewRay(), col=stars(rd)*(.6+uTreble*.5); float T=1., b=dot(ro,rd), R=11.5, h=b*b-dot(ro,ro)+R*R;
      if(h>0.){ h=sqrt(h); float t0=max(0.,-b-h), st=(-b+h-t0)/34., t=t0+st*fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));
        for(int i=0;i<34;i++){ vec3 p=ro+rd*t; float hue, d=dens(p,hue); vec3 lit=vec3(0.); for(int j=0;j<4;j++){ vec3 g=p-uStar[j].xyz; lit+=(j==0?uB:j==1?uD:j==2?uA+.15:vec3(1.,.9,.85))*uStar[j].w*exp(-length(g)*1.15); }
          col+=T*lit*st*.006; if(d>.002){ vec3 e=mix(mix(uA,uB,smoothstep(.25,.75,hue)),uD,smoothstep(.3,.8,d))*(.4+uSwell*.55)+lit*1.5; float a=1.-exp(-d*st*.95); col+=T*a*e; T*=1.-a; if(T<.03) break; } t+=st; } }
      gl_FragColor=vec4(1.-exp(-col*1.3),1.); }`),update:(u,c)=>{let a=l.uGo;a.value+=u*(.16+c.level*.95+c.drop*.7);let o=r+=u;s+=u/24*(.6+c.level);let h=t[Math.floor(s)%t.length],f=t[(Math.floor(s)+1)%t.length],p=ql.smoothstep(s%1,.35,1);e.forEach((m,v)=>m.value.lerpColors(h[v],f[v],p)),l.uBig.value+=(.78+.13*Math.sin(o*.09)+c.swell*.42-l.uBig.value)*(1-Math.exp(-u*.9)),l.uForm.value.set(1+.38*Math.sin(o*.061),1.35+.5*Math.sin(o*.047+1),1+.38*Math.cos(o*.053)),n.forEach((m,v)=>{let g=a.value*(.21+v*.05)+v*1.9,d=1.3+v*.85;m.set(Math.cos(g)*d,Math.sin(g*1.3+v)*1.1,Math.sin(g)*d,m.w+(c.spec[2+v*13]**1.5*1.7+(v===0?c.pulse*.7:0)-m.w)*(1-Math.exp(-u*9)))})}}},warp(i){let e=new Float32Array(84e3),n=new Float32Array(14e3*2),s={value:0},r={value:0};for(let c=0;c<14e3;c++){let a=Math.random()*6.2832,o=1.6+Math.random()**.7*16,h=Math.random();for(let f=0;f<2;f++)e.set([Math.cos(a)*o,Math.sin(a)*o,h],(c*2+f)*3),n[c*2+f]=f}let l=Ii(new Si(Sr([["position",e,3],["aTail",n,1]]),Li({...i,uTravel:s,uStretch:r},`uniform float uTravel,uStretch; attribute float aTail; varying vec3 vCol;
      void main(){ float L=120.0, z=-mod(position.z*L+uTravel,L), s=uTime*0.05+z*0.004; vec2 xy=mat2(cos(s),-sin(s),sin(s),cos(s))*position.xy; vec3 p=vec3(xy,z-aTail*uStretch*(0.6+fract(position.z*13.)*0.8)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        float lv=texture2D(uSpec,vec2(fract(position.z*7.3),.5)).r, near=smoothstep(-L,-8.0,z); vec3 c=mix(uC3,mix(uC1,uC2,step(.8,fract(position.z*51.))),fract(position.z*7.3)); vCol=mix(vec3(1.),c,.7+.3*aTail)*near*near*(1.-aTail*.85)*(.5+uBeat*.8+lv*1.6)*(.35+uStretch*.04)*.34; }`,"varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),u=10;return{orbit:[6,0,0],rides:!0,most:1.6,group:l,update:(c,a,o,h)=>{u+=(12+a.level*70+a.drop*120+a.pulse*40-u)*(1-Math.exp(-c*3)),s.value+=u*c,r.value=u*.09,l.position.copy(h.position),l.quaternion.copy(h.quaternion),l.rotateZ(Math.sin(o.uTime.value*.2)*.2)}}},sphere(i){let e=new Float32Array(78e3),n=new Float32Array(26e3);for(let o=0;o<26e3;o++){let h=Math.acos(1-2*(o+.5)/26e3),f=Math.PI*(1+Math.sqrt(5))*o;e.set([Math.sin(h)*Math.cos(f),Math.cos(h),Math.sin(h)*Math.sin(f)],o*3),n[o]=Math.random()}let s=Ii(new un(Sr([["position",e,3],["aK",n,1]]),Li(i,`attribute float aK; varying vec3 vCol; varying float vA; ${As}
      void main(){ vec3 d=position; float n=fbm(d*1.7+uTime*.22), lv=texture2D(uSpec,vec2(abs(d.y)*.75+.02,.5)).r, r=3.1+(n-.45)*(1.2+uBass*3.4)+lv*lv*1.7+uBeat*.25; r+=step(.985,aK)*(1.+uTreble*3.*fract(aK*777.)); vec4 mv=modelViewMatrix*vec4(d*r,1.); gl_Position=projectionMatrix*mv; float face=smoothstep(-1.,1.,dot(normalize(normalMatrix*d),normalize(-mv.xyz)));
        gl_PointSize=uPR*(26.+lv*40.)/-mv.z*(.6+aK*.7); vCol=mix(mix(uC1,uC3,smoothstep(2.6,3.6,r)),uC2,smoothstep(3.7,5.,r)); vA=(.12+face*.7)*(.75+lv*1.7+uBeat*.35); }`,Au))),r=192,l=new Float32Array(r*6),u=new Float32Array(r*2);for(let o=0;o<r;o++){let h=o/r*6.2832;for(let f=0;f<2;f++)l.set([Math.cos(h),o/r,Math.sin(h)],(o*2+f)*3),u[o*2+f]=f}let c=Ii(new Si(Sr([["position",l,3],["aE",u,1]]),Li(i,"attribute float aE; varying vec3 vCol; void main(){ float f=abs(position.y*2.-1.), lv=texture2D(uSpec,vec2(f*.8+.02,.5)).r; vec3 p=vec3(position.x,0.,position.z)*(6.4+aE*(.12+lv*2.6)); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); vCol=mix(uC3,uC2,f)*(.5+lv*1.6)*(1.-aE*.55); }","varying vec3 vCol; void main(){ gl_FragColor=vec4(vCol,1.); }"))),a=new Ze;return a.add(s,c),a.rotation.z=.16,{orbit:[13,6.5,.09],group:a,update:(o,h)=>{s.rotation.y+=o*(.12+h.mid*.5),c.rotation.y-=o*(.15+h.bass*.5)}}}};var B0=`${As}
  float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.96+.02,.5)).r; } float was(float f,float ago){ return texture2D(uHist,vec2(clamp(f,0.,1.)*.96+.02,fract(uRow-ago*.97))).r; }
  float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } mat2 rot(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } ${Vo} float line(float d,float w){ return w/(abs(d)+w); }
  float fb2(vec2 p,float z){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(vec3(p,z)); p=mat2(1.6,1.2,-1.2,1.6)*p; z+=3.7; a*=.5; } return s; }
`,Wo=(i,t)=>e=>({group:Tu(e,B0+`void main(){ vec2 p=(vUv-.5)*vec2(uAspect,1.); vec3 c=vec3(0.); ${i} gl_FragColor=vec4(c,1.); }`),bloom:.2,...t}),Eu={cover:Wo(`float s=.205+uSwell*.012+uBeat*.004, a=atan(p.x,p.y), an=abs(a)/3.14159; vec2 q=abs(p)-s; float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    c=art(.5+rot(uFlow*.012)*p*.35,7.)*(.07+uSwell*.1)*smoothstep(1.15,.1,length(p));
    for(int i=0;i<18;i++){ float ago=float(i)/18., v=was(an*.85,ago); c+=tint(a+ago*2.4+uFlow*.03)*line(d-.03-ago*.46-v*v*(.02+ago*.07),.0008+v*.0014)*(.07+v*1.25)*(1.-ago)*.8; }
    float n=112., id=floor((a/6.28318+.5)*n), l=lv(abs(id/n*2.-1.)*.9); c+=mix(tint(a),vec3(1.),.2)*step(abs(fract((a/6.28318+.5)*n)-.5),.31)*step(.009,d)*step(d,.011+l*.1)*(.3+l*.8);
    for(int i=0;i<7;i++){ float k=float(i), w=uFlow*(.07+k*.013)*(mod(k,2.)*2.-1.)+k*2.4; vec2 o=vec2(sin(w),cos(w)); o*=(s+.09+k*.035)/max(max(abs(o.x),abs(o.y)),.78); float g=length(p-o); c+=(tint(w)*exp(-g*60.)*.5+vec3(1.)*exp(-g*330.))*(.25+lv(.08+k*.12)*1.1); }
    c=mix(c,art(p/(2.*s)+.5,-1.)*(.82+uBeat*.04),smoothstep(.001,-.001,d)); c+=tint(a+uTime*.1)*line(d,.0011)*(.45+uBeat*.5);`,{bloom:.05}),kaleido:Wo(`vec2 q=rot(uFlow*.045)*p*(2.25-uSwell*.5); float R=length(q); float sec=3.14159/6.; for(int i=0;i<5;i++){ float k=float(i), l=lv(.04+k*.2), a=atan(q.y,q.x); a=abs(mod(a+sec,2.*sec)-sec); q=length(q)*vec2(cos(a),sin(a));
      q-=vec2(.52+.1*sin(uFlow*.13+k*1.3),.12+.08*cos(uFlow*.11+k)); q=rot(uFlow*.05+k*.9)*q; q*=1.22; float s=pow(1.22,k+1.), d=min(abs(length(q)-.34-l*.22),abs(q.y)+max(0.,abs(q.x)-.42-l*.3))/s;
      vec3 col=mix(mix(uC3,vec3(.5,.25,1.),smoothstep(0.,2.5,k)),uC2,smoothstep(2.,4.,k)); c+=col*line(d,.0016)*(.12+l*1.25)*exp(-R*.5); } c+=(uC2+.4)*exp(-R*9.)*uBeat*.7;`),ribbons:Wo(`float x=vUv.x, env=pow(sin(x*3.14159),1.4); for(int i=0;i<30;i++){ float k=float(i)/29., s=k*2.-1., f=.03+k*.8, l=lv(f*(.55+.45*sin(x*3.+k*2.))), y=(sin(x*(5.+k*2.)+uFlow*.55+k*2.6)*.09+sin(x*(9.-k*3.)-uFlow*.41+k*5.)*.055)*(.5+uSwell*1.5)*env+s*(.018+.12*env*(.3+uMid)); y+=sin(x*46.+k*30.+uFlow*4.)*l*l*.07*env;
      vec3 col=mix(mix(uC3,vec3(.45,.3,1.),smoothstep(0.,.55,k)),uC2,smoothstep(.45,1.,k)); c+=col*pow(line(p.y-y,.0016),1.5)*(.09+l*1.1)*(.25+env); } c+=mix(uC3,uC2,x)*exp(-abs(p.y)*16.)*uBeat*env*.16;`),hud:Wo(`float r=length(p), a=atan(p.x,p.y), an=a/6.28318+.5; vec3 K=mix(uC3,uC2,uDrop*.12); float q=1.6/900.;
    vec2 hx=p*17.; hx.x*=1.1547; hx.y+=mod(floor(hx.x),2.)*.5; vec2 hf=abs(fract(hx)-.5); float hexd=abs(max(hf.x*1.5+hf.y,hf.y*2.)-1.); float seen=was(clamp(r*.9,0.,1.),clamp(r*1.1,0.,1.)); c+=uC1*smoothstep(.09,.0,hexd)*(.05+seen*.28)*smoothstep(.16,.5,r);
    float n=120., id=floor(an*n), f=abs(id/n*2.-1.), l=lv(f*.9), cell=abs(fract(an*n)-.5); float in0=.232+uSwell*.02; float bar=step(cell,.3)*step(in0,r)*step(r,in0+.008+l*.15), seg=step(.25,fract((r-in0)*95.)); c+=mix(K,uC2,smoothstep(.7,1.,l)*.6)*bar*seg*(.5+l*.6);
    for(int i=0;i<4;i++){ float k=float(i), R=.075+k*.036, sp=(mod(k,2.)*2.-1.)*(.13-.018*k), ph=fract(an+uFlow*sp*.35+k*.21), cut=3.+k, gap=step(fract(ph*cut),.34+lv(.05+k*.22)*.6); c+=K*smoothstep(.0065,.004,abs(r-R))*gap*(.28+lv(.05+k*.22)*1.1); }
    float lock=.055-.008*uBeat; vec2 b=abs(p); c+=vec3(1.,.85,.9)*(step(abs(b.x-lock),.0016)*step(b.y,lock+.0016)*step(lock*.5,b.y)+step(abs(b.y-lock),.0016)*step(b.x,lock+.0016)*step(lock*.5,b.x))*(.55+uBeat*.3); c+=uC2*smoothstep(.006,.004,r)*(.6+uBeat*.3);
    float sw=fract(an-uTime*.07); c+=K*pow(sw,9.)*.17*step(r,.43); c+=K*smoothstep(.0022,.0008,abs(r-.43))*(.35+.4*step(.5,fract(an*36.))); c+=K*step(.425,r)*step(r,.445)*smoothstep(.03,.0,abs(fract(an*4.)-.5))*.9;
    float side=sign(p.x), X=abs(p.x)-(uAspect*.5-.13); float m=side<0.?uBass:min(1.,uTreble*1.3), v=(p.y+.3)/.6; if(v>0.&&v<1.){ float tick=fract(v*30.+side*uFlow*.14), big=step(.5,1.-abs(mod(floor(v*30.+side*uFlow*.14),5.)-0.)); c+=K*step(abs(tick-.5),.09)*step(0.,X)*step(X,.016+.018*big)*.6; c+=mix(K,uC2,step(.8,v))*step(-.026,X)*step(X,-.01)*step(v,m)*step(.3,fract(v*30.))*.95; c+=K*step(-.026,X)*step(X,-.01)*.05; }
    vec2 o=vec2(p.x/(uAspect*.5-.2),(p.y+.455)/.045); if(abs(o.x)<1.){ float wv=texture2D(uWave,vec2(o.x*.5+.5,.5)).r*2.-1.; c+=K*line((o.y-wv*1.4)*.045,.0009)*.75*(1.-pow(abs(o.x),6.)); }
    vec2 cr=vec2(uAspect*.5,.5)-abs(p)-.03; c+=K*(step(abs(cr.x),.0013)*step(0.,cr.y)*step(cr.y,.07)+step(abs(cr.y),.0013)*step(0.,cr.x)*step(cr.x,.07))*.8; c*=.93+.07*sin(gl_FragCoord.y*2.1);`,{bloom:.16})};var O0={transparent:!0,depthWrite:!1,depthTest:!1,premultipliedAlpha:!0,blending:Wa,blendEquation:qi,blendSrc:In,blendDst:In,blendSrcAlpha:In,blendDstAlpha:In},wu=`uniform float uTime,uBass,uMid,uTreble,uBeat,uFlow,uSwell,uPR,uOpen,uRow,uLin,uSpin; uniform vec3 uC1,uC2,uC3,uK1,uK2; uniform sampler2D uSpec,uHist,uArt; float lv(float f){ return texture2D(uSpec,vec2(clamp(f,0.,1.)*.92+.03,.5)).r; }
`,Pu="gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));",Ji="vF=.35+.9*smoothstep(-2.4,2.4,mv.z+9.); gl_Position=projectionMatrix*mv;",Zi=`varying vec3 vC; varying float vF; void main(){ vec3 c=vC*vF; ${Pu} }`,ji="varying vec3 vC; varying float vF; ",dh=(i,t)=>{let e=[],n=[];for(let s=0;s<t;s++)for(let r=0;r<i;r++)e.push(r/i,s,0),n.push(s*i+r,s*i+(r+1)%i);return[e,n]},Ru={cover(i,t){let e="1.18",n="vec2 d=vec2(sin(a),cos(a)), q=d/max(abs(d.x),abs(d.y));",[s,r]=dh(180,14),l=[],u=[];for(let p=0;p<112;p++)for(let m=0;m<2;m++)l.push((p+.5)/112,m,0),u.push(u.length);let c=i(s,r,t(`${ji} ${bs} void main(){ float a=position.x*6.28318, ago=position.y/14., v=texture2D(uHist,vec2(abs(position.x*2.-1.)*.8+.03,fract(uRow-ago*.9))).r; ${n} vec2 p=mix(q,d*1.12,ago*.75)*(${e}+.03+ago*1.2+v*v*(.08+ago*.3)); float z=(mod(position.y,2.)*2.-1.)*ago*.5, o=smoothstep(ago*.5,ago*.5+.5,uOpen);
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),z*o,1.); vC=tint(a+ago*2.4+uFlow*.05)*(position.y<.5?.75+uBeat*.3:(.26+v*1.7)*(1.-ago*.75))*o; ${Ji} }`,Zi)),a=i(l,u,t(`${ji} ${bs} void main(){ float a=position.x*6.28318, l=lv(abs(position.x*2.-1.)*.9); ${n} vec2 p=q*(${e}+.07)+d*position.y*(.02+l*.5); vec4 mv=modelViewMatrix*vec4(p.x*uOpen,mix(-2.3,p.y,uOpen),0.,1.); vC=mix(tint(a),vec3(1.),.2)*(.35+l*.9)*uOpen; ${Ji} }`,Zi)),o=t("varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*uOpen,mix(-2.3,position.y,uOpen),0.,1.); }","varying vec2 vU; void main(){ vec2 u=gl_FrontFacing?vU:vec2(1.-vU.x,vU.y); vec3 c=texture2D(uArt,u,-.7).rgb*(.86+.05*sin(vU.y*230.-uTime*3.)); c=mix(c,c*c*(.3+.7*c),uLin); float o=smoothstep(0.,.3,uOpen); gl_FragColor=vec4(c*o,o); }");o.side=Ge,o.blendDst=o.blendDstAlpha=fs;let h=new ge(new Xe(2*e,2*e),o);h.renderOrder=-1;let f=0;return[[h,c,a],(p,m,v)=>{f+=p*(.5+m.mid*.35),v.rotation.y=f-.42*Math.sin(2*f)}]},vinyl(i,t){let[e,n]=dh(180,15),s="2.1",r=i(e,n,t(`${ji} ${bs} void main(){ float a=position.x*6.28318, k=(position.y+.5)/15., r=.46+k*.53, v=texture2D(uHist,vec2(.04+k*.6,fract(uRow-k*.5))).r, o=smoothstep(k*.4,k*.4+.6,uOpen); vec2 p=vec2(cos(a),sin(a))*r*${s}*o;
      vec4 mv=modelViewMatrix*vec4(p.x,mix(-2.3,p.y,o),(.03+v*v*.42)*o,1.); vC=tint(1.5708-a)*(.1+v*v*1.15+uBeat*.06)*o; ${Ji} }`,Zi)),l=t("varying vec2 vU; void main(){ vU=uv*2.-1.; vec2 p=position.xy*uOpen; gl_Position=projectionMatrix*modelViewMatrix*vec4(p.x,mix(-2.3,p.y,uOpen),0.,1.); }",`varying vec2 vU; ${bs} void main(){ float r=length(vU), a=atan(vU.y,vU.x), s=sin(uSpin), w=cos(uSpin), x=r*260.; vec2 q=vec2(w*vU.x-s*vU.y,s*vU.x+w*vU.y);
      float line=mix(.5+.5*sin(x),.5,smoothstep(.8,2.6,fwidth(x))), sheen=pow(abs(cos(a-.75)),22.)+.6*pow(abs(cos(a+.95)),40.); vec3 k=tint(1.5708-a), c=vec3(.012,.014,.02)+k*(.05+sheen*.34)*(.45+.55*line)*smoothstep(.42,.46,r)*smoothstep(1.,.97,r)+k*smoothstep(.018,.0,abs(r-.985))*.7;
      vec3 l=texture2D(uArt,.5+q/.82,-.5).rgb; l=mix(l,l*l*(.3+.7*l),uLin)*.92; float in1=smoothstep(.41,.402,r); c=mix(c,l,in1); c+=k*smoothstep(.012,.0,abs(r-.415))*.5; float o=smoothstep(0.,.3,uOpen)*smoothstep(1.,.99,r)*smoothstep(.022,.03,r); gl_FragColor=vec4(c*o,o*mix(.82,1.,in1)); }`);l.blendDst=l.blendDstAlpha=fs,l.side=Ge;let u=new ge(new Xe(4.2,4.2),l);u.renderOrder=-1;let c=0;return[[u,r],(a,o,h)=>{c+=a,h.rotation.set(-.62+Math.sin(c*.31)*.1,Math.sin(c*.43)*.45,0)}]},globe(i,t){let[e,n]=dh(120,23),s=i(e,n,t(`${ji} ${As} void main(){ float k=(position.y+.5)/23., a=position.x*6.28318, o=smoothstep(k*.6,k*.6+.4,uOpen), l=lv(k), y=k*2.-1., n=noise(vec3(cos(a)*1.6,sin(a)*1.6,k*5.+uFlow*.6))-.5, r=sqrt(max(0.,1.-y*y))*2.05*(1.+l*.42+n*(.1+uMid*.55))+uBass*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*r*o,mix(-2.3,y*2.1,o),sin(a)*r*o,1.); vC=mix(uC3,uC2,clamp(l*1.25-.12+k*.18,0.,1.))*(.42+l*1.6+uBeat*.2)*smoothstep(0.,.25,uOpen); ${Ji} }`,Zi)),r=new Si(new js(new Zs(.62,1)),t(`${ji} void main(){ vec4 mv=modelViewMatrix*vec4(position*(.85+uBass*.55+uBeat*.3)*smoothstep(.55,1.,uOpen),1.); vC=(uC2*.8+vec3(.25))*(.4+uBeat*.9+uBass*.6); ${Ji} }`,Zi));return[[s,r],(l,u)=>{r.rotation.x+=l*.6,r.rotation.z+=l*(.4+u.bass*2)}]},helix(i,t){let e=[],n=[];for(let u=0;u<6;u++)for(let c=0;c<150;c++)e.push(c/149,u%2,u>>1),c&&n.push(u*150+c-1,u*150+c);let l=e.length/3;for(let u=0;u<46;u++)for(let c=0;c<6;c++)e.push((u+.5)/46,c/5,9),c&&n.push(l+u*6+c-1,l+u*6+c);return[[i(e,n,t(`${ji} void main(){ float k=position.x, l=lv(k), o=smoothstep(k*.6,k*.6+.4,uOpen), a=k*11.+uFlow*.25, r=1.15+l*.55+uBass*.12, y=(k*2.-1.)*2.35, rung=step(5.,position.z), s=rung>.5?position.y*2.-1.:position.y*2.-1.; if(rung<.5) a+=(position.z-1.)*.05; vec3 p=vec3(cos(a)*r*s,y,sin(a)*r*s); if(rung<.5) p.y+=(position.z-1.)*.04;
      vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); vec3 side=mix(uC3,uC2,rung>.5?position.y:position.y); vC=side*(rung>.5?.12+l*1.7*(1.-abs(s)*.45):.5+l*.9+uBeat*.3)*o; ${Ji} }`,Zi))]]},bars(i,t){let e=[],n=[];for(let s=0;s<2;s++)for(let r=0;r<40;r++)for(let l=0;l<18;l++)for(let u=0;u<2;u++)e.push((r+.14+u*.72)/40,l,s),n.push(n.length);return[[i(e,n,t(`${ji} void main(){ float a=position.x*6.28318, c=(floor(position.x*40.)+.5)/40., f=abs(c*2.-1.), k=position.y/18., l=lv(position.z<.5?f*.85:1.-f*.85)*(position.z<.5?1.:.8), R=(position.z<.5?2.25:1.25)+uBass*.1, on=step(k,l+.03), cap=step(abs(k-l),.045); a+=(position.z<.5?1.:-1.)*uFlow*.12;
      vec4 mv=modelViewMatrix*vec4(cos(a)*R*uOpen,-1.7+k*3.7*uOpen,sin(a)*R*uOpen,1.); vC=mix(uC3,uC2,smoothstep(.25,.75,k))*(.05+on*(.75+l*.6)+cap*.7+step(k,.01)*.35)*uOpen; ${Ji} }`,Zi))]]},tesseract(i,t){let e=[],n=[],s=[],r=c=>[c&1?1:-1,c&2?1:-1,c&4?1:-1,c&8?1:-1],u=0;for(let c=0;c<16;c++)for(let a=1;a<16;a<<=1)if(!(c&a))for(let o=0;o<4;o++)for(let h=0;h<9;h++){let f=r(c),p=r(c|a),m=h/8,v=f.map((g,d)=>g+(p[d]-g)*m);e.push(v[0],v[1],v[2]),n.push(v[3],o,m,Math.log2(a)),h&&s.push(u-1,u),u++}return[[i(e,s,t(`attribute vec4 aW; ${ji} mat2 r2(float a){ float c=cos(a),s=sin(a); return mat2(c,-s,s,c); } void main(){ vec4 q=vec4(position,aW.x); q.xw=r2(uFlow*.33)*q.xw; q.yz=r2(uFlow*.21)*q.yz; q.zw=r2(uFlow*.17+.6)*q.zw; float l=lv(aW.w*.22+aW.z*.18), k=1.95/(2.75-q.w), j=.018+l*.075*sin(aW.z*3.14159); vec3 p=q.xyz*k*(1.02+uBass*.28)+vec3(sin(aW.y*1.57),cos(aW.y*1.57),sin(aW.y*1.57+1.))*j;
      vec4 mv=modelViewMatrix*vec4(p*uOpen,1.); vC=mix(uC2,uC3,smoothstep(-1.2,1.2,q.w))*(.2+l*.85+uBeat*.3)*uOpen; ${Ji} }`,Zi),c=>c.setAttribute("aW",new he(n,4)))]]},heart(i,t){let e=(a,o,h)=>{let f=a*a+2.25*h*h+o*o-1;return f*f*f-a*a*o*o*o-.1125*h*h*o*o*o<0},n=(a,o,h)=>{let f=0,p=1.6;for(let m=0;m<22;m++){let v=(f+p)/2;e(a*v,o*v+.15,h*v)?f=v:p=v}return f},s=[],r=[],l=[];for(let a=0;a<26;a++)for(let o=0;o<96;o++){let h=(a+.5)/26*Math.PI,f=o/96*2*Math.PI,p=Math.sin(h)*Math.cos(f),m=Math.cos(h),v=Math.sin(h)*Math.sin(f),g=n(p,v,m);s.push(p*g,v*g+.15,m*g),r.push(a/25,o/96,0,0),l.push(a*96+o,a*96+(o+1)%96)}return[[i(s,l,t(`attribute vec4 aW; ${ji} void main(){ float l=lv(abs(aW.x*2.-1.)*.9), b=uBass*.16+uBeat*.13; vec3 p=position*1.78*(.92+b+l*.09); p.y-=.15; float o=smoothstep((position.y+1.)*.3,(position.y+1.)*.3+.35,uOpen); vec4 mv=modelViewMatrix*vec4(p.x*o,mix(-2.3,p.y,o),p.z*o,1.); float run=pow(1.-fract(aW.y-uFlow*.16+aW.x*.5),7.); vC=mix(uC2,uC2*.55+vec3(.5,.25,.35),l*.8)*(.34+l*1.05+uBeat*.55)*o+uC3*run*(.22+uMid*.9)*o; ${Ji} }`,Zi),a=>a.setAttribute("aW",new he(r,4)))]]}};function Cu(i,t="globe"){i.uOpen||={value:0};let e=(f,p)=>new be({uniforms:i,vertexShader:wu+f,fragmentShader:wu+p,...O0}),n=new Ze,s=new Ze,r=(f,p,m,v)=>{let g=new Se;return g.setAttribute("position",new he(f,3)),g.setIndex(p),v?.(g),new Si(g,m)},[l,u]=(Ru[t]||Ru.globe)(r,e),c=480,a=new Float32Array(c*3);for(let f=0;f<c;f++)a.set([Math.random(),Math.random(),f/c],f*3);let o=new Se;o.setAttribute("position",new qe(a,3));let h=new un(o,e(`varying float vA,vR; void main(){ float orb=step(position.z,.68), o=floor(position.x*2.999); vec3 p; if(orb>.5){ float lag=position.y, a=uTime*(.7+o*.22)*(o==1.?-1.:1.)-lag*6.28318*(o==1.?-1.:1.), t=1.05+o*1.05; vec3 q=vec3(cos(a),0.,sin(a))*2.85; p=vec3(q.x*cos(t),q.x*sin(t)*.62,q.z); vA=.2+pow(1.-lag,9.)*1.5; vR=step(1.5,o); }
      else { float u=fract(position.y+uTime*.09*(.6+position.x)), b=position.x*40.; p=vec3(cos(b)*(1.+u*1.4),-2.3+u*4.6,sin(b)*(1.+u*1.4)); vA=smoothstep(0.,.18,u)*smoothstep(1.,.55,u)*(.35+uTreble*1.2); vR=step(.8,position.x); }
      vec4 mv=modelViewMatrix*vec4(p*smoothstep(.5,1.,uOpen),1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPR*46./-mv.z*(.6+vA); }`,`varying float vA,vR; void main(){ float d=smoothstep(.5,.0,length(gl_PointCoord-.5)); vec3 c=mix(uC3,uC2,vR)*d*vA*smoothstep(.5,1.,uOpen); ${Pu} }`));s.add(...l),n.add(s,h);for(let f of[...l,h])f.frustumCulled=!1;return n.rotation.x=.1,{group:n,bloom:/cover|vinyl/.test(t)?.15:.7,cam:f=>{f.position.set(0,.9,9),f.fov!==42&&(f.fov=42,f.updateProjectionMatrix()),f.lookAt(0,0,0)},update:(f,p)=>{s.rotation.y+=f*(.35+p.mid*.9),u?.(f,p,s)}}}var qo={mandala:{baseVals:{rating:5,gammaadj:1,decay:.965,echo_zoom:1.483827,echo_alpha:.5,echo_orient:3,wave_mode:7,additivewave:1,wave_brighten:0,wrap:0,darken_center:1,darken:1,wave_a:.001,wave_scale:1.285751,wave_smoothing:.63,modwavealphastart:.71,modwavealphaend:1.3,warpanimspeed:.01,warpscale:1.470245,zoomexp:4.778023,zoom:.998162,warp:.01,sx:1.001828,wave_r:.65,wave_g:.65,wave_b:.65,ob_size:.005,ob_r:1,ob_g:.5,ob_b:.5,ob_a:1,ib_size:.5,ib_r:0,ib_g:0,ib_b:0,ib_a:1,mv_x:64,mv_y:4.800001,mv_dx:.4,mv_l:1,mv_r:0,mv_g:.5,mv_a:.1},init_eqs:function(i){return i.vol=0,i.mtime=0,i.q1=0,i},frame_eqs:function(i){return i.decay=.999,i.wrap=Math.sin(10*i.time),i.mv_dx=i.bass,i.ib_a=.005,i.vol=.25*(i.bass+i.mid+i.treb),i.vol*=i.vol,i.mtime+=.01*i.vol*div(55,i.fps),i.q1=.5*i.time,i},pixel_eqs:function(i){return i.zoom=1.005-div(i.rad,100),i.rot=div(i.rad,600),i.sy=-1,i},shapes:[{baseVals:{enabled:1,sides:3,additive:1,thickoutline:1,textured:1,x:1,y:.59,rad:.559231,ang:3.39292,tex_zoom:100,r:0,g:1,b:1,g2:0,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs:function(i){return i},frame_eqs:function(i){return i.x=.1*Math.sin(div(i.time,10))+.5+.1*i.treb_att,i}},{baseVals:{enabled:0}},{baseVals:{enabled:1,sides:6,textured:1,x:.3,y:.7,rad:1.089252,ang:.816814,tex_ang:3.141592,tex_zoom:.504215,g:1,b:1,r2:1,b2:1,border_a:0},init_eqs:function(i){return i},frame_eqs:function(i){return i}},{baseVals:{enabled:1,sides:3,textured:1,rad:.284278,ang:3.141593,tex_ang:4.900885,tex_zoom:2.987755,g:1,b:1,r2:.95,b2:1,a2:1,border_r:0,border_g:0,border_b:0,border_a:1},init_eqs:function(i){return i.var=0,i},frame_eqs:function(i){return i.ang=div(i.time,10),i.tex_zoom=3.4+.03*i.bass,i.var=above(i.bass_att,.7),i.a=i.var,i.a2=i.var,i.border_a=i.var,i}}],waves:[{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0,a:.06},init_eqs:function(i){return i.px=0,i.xoffset2=0,i.py=0,i.xoffset1=0,i.pheight=0,i.pphase=0,i.yspout=0,i.pphase2=0,i.xspout=0,i.lrorient=0,i.yheight=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.xspout=.5,i.yspout=-.01,i.pphase=9999*i.sample*i.sample*1e-4,i.pphase2=.1+.01*mod(3349*i.sample*i.sample,100),i.pheight=.002*mod(9893*i.sample,100),i.yheight=.01*mod(1231*i.sample*i.sample,100),i.r=.01*mod(5454*i.sample,100)*Math.abs(Math.sin(.25*i.time)),i.g=.01*mod(9954*i.sample,100),i.xoffset1=Math.cos(i.time*i.pphase2+i.pphase)*i.pheight,i.xoffset2=-1*Math.cos(i.time*i.pphase2+i.pphase)*i.pheight,i.lrorient=1e-5<Math.abs(below(Math.cos(i.time*i.pphase2+i.pphase),Math.cos((i.time-.1)*i.pphase2+i.pphase)))?0:1,i.px=1e-5<Math.abs(equal(i.lrorient,0))?i.xspout-i.pheight+i.xoffset1:i.xspout+i.pheight-i.xoffset2,i.py=i.yspout+Math.abs(Math.sin(i.time*i.pphase2+i.pphase))*i.yheight,i.x=i.px,i.y=i.py,i}},{baseVals:{enabled:1,usedots:1,thick:1,additive:1,r:0},init_eqs:function(i){return i.pphase=0,i.pheight=0,i.xspout=0,i.yspout=0,i.px=0,i.py=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.pphase=5671*i.sample*Math.cos(1e-4*i.time),i.pheight=.005*mod(7654*i.sample,100)*Math.sin(.2*i.time),i.xspout=1e-5<Math.abs(below(Math.abs(Math.sin(.2*i.time)),.005))?.3+.01*randint(40):i.xspout,i.yspout=1e-5<Math.abs(below(Math.abs(Math.sin(.2*i.time)),.005))?.3+.01*randint(40):i.yspout,i.px=i.xspout+Math.cos(i.time+i.pphase)*i.pheight,i.py=i.yspout+Math.sin(i.time+i.pphase)*i.pheight,i.x=i.px,i.y=i.py,i.a=Math.abs(.3*Math.sin(.2*i.time)+.1*i.treb_att),i.r=2*i.treb,i}},{baseVals:{enabled:1,thick:1,additive:1,b:0},init_eqs:function(i){return i.n=0,i.yq=0,i.xp=0,i.yr=0,i.xs=0,i.yp=0,i.xr=0,i.q1=0,i.xq=0,i.flip=0,i.ca=0,i.ys=0,i.sa=0,i.zq=0,i.phs=0,i.ang=0,i.tm=0,i.zp=0,i.zr=0,i},frame_eqs:function(i){return i},point_eqs:function(i){return i.n=6.283*i.sample,i.phs=.2*-i.sample,i.tm=i.q1+4*i.phs,i.flip+=1,i.flip*=below(i.flip,2),i.xp=0,i.yp=(.1*i.flip-.05)*i.sample,i.zp=0,i.ang=20*i.tm+.4*Math.sin(76*i.tm+4*i.time),i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xr=i.xp*i.sa+i.yp*i.ca,i.yr=i.xp*i.ca-i.yp*i.sa,i.zr=i.zp,i.xp=i.xr,i.yp=i.yr+.05+.2*(.5*Math.sin(i.tm)+.5)+.05,i.zp=i.zr,i.ang=Math.sin(2*i.tm),i.xq=i.xp,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yq=i.yp*i.sa+i.zp*i.ca,i.zq=i.yp*i.ca-i.zp*i.sa,i.ang=8*i.tm,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xp=i.xq*i.sa+i.yq*i.ca,i.yp=i.xq*i.ca-i.yq*i.sa,i.zp=i.zq,i.zp-=.3,i.ang=3.14+2.5*Math.sin(2*i.tm-.5),i.xq=i.xp,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yq=i.yp*i.sa+i.zp*i.ca,i.zq=i.yp*i.ca-i.zp*i.sa,i.ang=-1+Math.cos(3*i.tm+.5),i.xp=i.xq*i.sa+i.yq*i.ca,i.yp=i.xq*i.ca-i.yq*i.sa,i.zp=i.zq,i.zp-=.35,i.ang=1.75*Math.cos(1*i.tm)-1.05,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.xq=i.xp*i.sa+i.zp*i.ca,i.yq=i.yp,i.zq=i.xp*i.ca-i.zp*i.sa,i.ang=Math.cos(i.tm),i.xp=i.xq,i.sa=Math.sin(i.ang),i.ca=Math.cos(i.ang),i.yp=i.yq*i.ca-i.zq*i.sa,i.zp=i.yq*i.sa+i.zq*i.ca,i.zp+=1.5,i.xs=div(i.xp,i.zp),i.ys=div(i.yp,i.zp),i.x=i.xs+.5,i.y=1.3*i.ys+.5,i.a=1-i.sample,i}},{baseVals:{enabled:0}}],warp:"",comp:""},magma:{baseVals:{rating:3,gammaadj:1.3,decay:1,echo_zoom:1.75,echo_alpha:.15,echo_orient:3,wave_mode:1,wave_dots:1,darken:1,wave_scale:.5,wave_smoothing:.9,warp:.01,mv_l:5},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.q1=3e-4*pow(1+1.2*i.bass+.4*i.bass_att+.1*i.treb+.1*i.treb_att+.1*i.mid+.1*i.mid_att,6),i.mv_a=i.q1,i.mv_x+=Math.sin(i.time),i.mv_y+=Math.cos(i.time),i.mv_dx+=1.25*Math.sin(8*i.fps),i.mv_dy+=1.35*Math.sin(8*i.fps),i.mv_r+=Math.sin(.565*i.time),i.mv_g+=Math.sin(.615*i.time),i.mv_b+=Math.sin(.665*i.time),i.wave_r+=.5*Math.sin(1.13*i.time),i.wave_g+=.5*Math.sin(1.23*i.time),i.wave_b+=.5*Math.sin(1.33*i.time),i},pixel_eqs:function(i){return i.zoom+=.0125*i.q1,i.rot+=.025*Math.sin(10*i.fps)*i.q1,i.warp=0,i},shapes:[{baseVals:{enabled:1,sides:100,border_a:0},init_eqs:function(i){return i.q1=0,i},frame_eqs:function(i){return i.r+=Math.sin(.339*i.time),i.g+=Math.sin(.369*i.time),i.b+=Math.sin(.399*i.time),i.r2+=Math.sin(.113*i.time),i.g2+=Math.sin(.123*i.time),i.b2+=Math.sin(.133*i.time),i.rad=div(i.q1,3),i}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],waves:[{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}},{baseVals:{enabled:0}}],warp:` shader_body { 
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
 }`}};var Er="Neon Desktop",Ms=[{id:"cover",name:"Cover Pulse",dim:2,by:Er,art:!0},{id:"hud",name:"Target HUD",dim:2,by:Er},{id:"ribbons",name:"Light Threads",dim:2,by:Er},{id:"kaleido",name:"Kaleidoscope",dim:2,by:Er},{id:"mandala",name:"Mandala Chasers",dim:2,by:"Phat + Fishbrain + Eo.S."},{id:"magma",name:"Magellan's Nebula",dim:2,by:"TonyMilkdrop + Flexi"},{id:"magmab",name:"Magellan's Nebula II",dim:2,by:"TonyMilkdrop + Flexi"},{id:"jelly",name:"Jellyfish Mandala",dim:2,by:"Flexi"},{id:"passage",name:"Mandala Passage",dim:2,by:"Cope"},{id:"fractal",name:"Fractal Drop",dim:2,by:"Rovastar + Loadus + Geiss"},{id:"acid",name:"Smashing Fractals",dim:2,by:"Flexi"},{id:"relief",name:"Cover Sculpture",dim:3,by:Er,spin:!0,art:!0},{id:"blackhole",name:"Black Hole",dim:3,by:"xDi8blox, reworked",spin:!0},{id:"nebula",name:"Nebula",dim:3,by:"xDi8blox, reworked",spin:!0},{id:"sphere",name:"Pulse Sphere",dim:3,by:"after S. Sutar",spin:!0},{id:"warp",name:"Hyperspace",dim:3,by:"xDi8blox"}],wr=[{id:"cover",name:"Cover Pulse",art:!0},{id:"vinyl",name:"Vinyl",art:!0},{id:"globe",name:"Globe"},{id:"helix",name:"Helix"},{id:"bars",name:"Equaliser"},{id:"tesseract",name:"Tesseract"},{id:"heart",name:"Heart"}];var ph={magma:[.68,.8,.6],magmab:[.7,.9,.55],passage:[.7,.95,.8]};var Rr=(i=2,t=2)=>Object.assign(document.createElement("canvas"),{width:i,height:t}),mh=(i,t,e=1)=>{let n=new Rn(i,t,e,ps);return n.minFilter=n.magFilter=Ie,n.wrapT=es,n.needsUpdate=!0,n};function z0(){let i=Rr(512,512),t=i.getContext("2d"),e=(n,s,r=1)=>{t.beginPath(),t.arc(256,256,n,0,7),t.strokeStyle=s,t.lineWidth=r,t.stroke()};t.fillStyle="#071838",t.fillRect(0,0,512,512),t.beginPath(),t.arc(256,256,226,0,7),t.fillStyle="#020713",t.fill();for(let n=96;n<222;n+=6)e(n,"rgba(0,240,255,"+(.12+.1*Math.sin(n))+")");return e(226,"#00f0ff",4),t.beginPath(),t.arc(256,256,78,0,7),t.fillStyle="#ff2e6a",t.fill(),t.beginPath(),t.arc(256,256,11,0,7),t.fillStyle="#020713",t.fill(),i}function Iu(i){let t=[[.8,.87,1],[1,.93,.84]],e=32,n=24,s=Array.from({length:n},()=>[0,0,0,0]),r;try{let p=Rr(e,e).getContext("2d",{willReadFrequently:!0});p.drawImage(i,0,0,e,e),r=p.getImageData(0,0,e,e).data}catch{return t}for(let p=0;p<r.length;p+=4){let m=[r[p]/255,r[p+1]/255,r[p+2]/255],v=Math.max(...m),g=Math.min(...m),d=Math.max(0,(v-g)/(v||1)-.18)*Math.max(0,v-.06);if(!d)continue;let[x,E,y]=m,M=v-g,A=((v===x?(E-y)/M:v===E?2+(y-x)/M:4+(x-E)/M)+6)%6,_=s[Math.floor(A/6*n)%n];_[3]+=d;for(let S=0;S<3;S++)_[S]+=m[S]*d}let l=p=>[-1,0,1].map(m=>s[(p+m+n)%n]),u=s.map((p,m)=>l(m).reduce((v,g)=>v+g[3],0)),c=p=>u.reduce((m,v,g)=>p(g)&&(m<0||v>u[m])?g:m,-1),a=p=>{let m=[0,1,2].map(g=>(l(p).reduce((d,x)=>d+x[g],0)/u[p])**2.2),v=Math.max(...m);return m.map(g=>g/v)},o=c(()=>!0);if(u[o]<e*e*.004)return t;let h=a(o),f=c(p=>Math.min((p-o+n)%n,(o-p+n)%n)>=3);return[h,u[f]>u[o]*.15?a(f):h.map(p=>p*.65+.35)]}function k0(){let i=Rr(1280,720),t=(gh.default.default||gh.default).createVisualizer(null,i,{width:1280,height:720,pixelRatio:1,textureRatio:1}),e=null;return{c:i,size(n,s){i.width=n,i.height=s,t.setRendererSize(n,s)},show(n){e!==n&&t.loadPreset(G0(qo[n]),e?1.2:0),e=n},step(n,s){t.render({elapsedTime:n*(ph[e]?.[2]??1),audioLevels:{timeByteArray:s.wave,timeByteArrayL:s.wave,timeByteArrayR:s.wave}})},end(){i.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}}}var G0=i=>({...i,baseVals:{...i.baseVals},shapes:i.shapes.map(t=>({...t})),waves:i.waves.map(t=>({...t}))});function Uu({clear:i=!1}={}){let t=new Do({antialias:!!i,alpha:i,powerPreference:"high-performance"}),e=bu(),n=new We(52,16/9,.1,400),s=new as,r=new Uint8Array(256),l=mh(r,256),u=new Uint8Array(8192),c=mh(u,64,128),a=new Uint8Array(1024),o=mh(a,1024);e.uSpec.value=l,e.uHist.value=c,e.uWave.value=o,e.uLin={value:i?0:1},t.setPixelRatio(1),t.debug.checkShaderErrors=!1;let h=new zo(t),f=new ys(new Bt(256,256),.75,.55,.22);h.addPass(new ko(s,n)),h.addPass(f);let p=new Go;h.addPass(p);let m=new as,v=new Xe(2,2).deleteAttribute("normal");if(!i)for(let Z of[f.materialHighPassFilter,...f.separableBlurMaterials,f.compositeMaterial,f.blendMaterial])m.add(new ge(v,Z));let g=null,d=null,x=!1,E=2,y=2,M=0,A=0,_={yaw:0,pitch:0,vy:0,vp:0,far:1,z:1},S=()=>{d&&(s.remove(d.group),d.group.traverse(Z=>{Z.geometry?.dispose(),Z.material?.dispose?.()}),d=null)},D=1.25,R=new V,I=null,L=0,T=0,P=(Z,k)=>{R.set(Z*2-1,1-k*2,.5).unproject(n).sub(n.position);let[Q,et]=d.disc,ht=(Q-n.position.y)/R.y;if(!(ht>0))return null;let ot=n.position.x+R.x*ht,pt=n.position.z+R.z*ht,Lt=Math.sin(e.uTime.value*.23)*.42,st=Math.cos(Lt),bt=Math.sin(Lt),Nt=-(n.position.x*bt+n.position.z*st)/(R.x*bt+R.z*st),Dt=n.position.x+R.x*Nt,Jt=n.position.z+R.z*Nt;return{r:Math.hypot(ot,pt)/et,a:Math.atan2(pt,ot),hid:Nt>0&&Nt<ht&&Math.abs(Dt*st-Jt*bt)<2.7&&Math.abs(n.position.y+R.y*Nt-.35)<2.7}},U=new WeakSet,O=null,N=null,H=0,F=null,W=null,at=(Z,k)=>{e.uWas.value?.dispose(),e.uWas.value=null,k?e.uWas.value=e.uArt.value:e.uArt.value?.dispose(),e.uTurn.value=k?0:1,Z||=z0(),W=k?[e.uK1.value.toArray(),e.uK2.value.toArray()]:null,F=Iu(Z);let Q=e.uArt.value=new ke(Z);Q.minFilter=Yi,Q.anisotropy=4,Q.needsUpdate=!0},lt={c:t.domElement,U:e,cam:n,r:t,get ready(){return x},size(Z,k){E=Z,y=k;let Q=d?.scale||1;Z=Math.round(Z*Q),k=Math.round(k*Q),t.setSize(Z,k,!1),h.setSize(Z,k),n.aspect=Z/k,n.updateProjectionMatrix(),e.uPR.value=k/720,e.uAspect.value=Z/k},show(Z){if(g===Z)return;g=Z,I=null,T=0,S(),lt.size(E,y);let k=/^holo-(.+)/.exec(Z)?.[1];d=k?Cu(e,k):(Eu[Z]||Su[Z])(e),k&&(e.uOpen.value=0),_.yaw=_.pitch=_.vy=_.vp=0,n.fov=52,s.background=d.bg?new Ot(d.bg):i?null:new Ot(0),s.add(d.group),n.updateProjectionMatrix(),n.position.set(0,2,14),n.rotation.set(0,0,0),f.strength=d.bloom??.75;for(let ht of[h.renderTarget1,h.renderTarget2])ht.samples!==(d.edges||0)&&(ht.samples=d.edges||0,ht.dispose());lt.size(E,y),x=!1;let Q=d,et=async()=>{for(let ht of[...t.info.programs]){if(d!==Q)return;if(!U.has(ht)){U.add(ht);try{ht.getUniforms(),ht.getAttributes()}catch{}await new Promise(ot=>setTimeout(ot,16))}}d===Q&&(x=!0)};t.setRenderTarget(i?null:h.renderTarget1),Promise.all([t.compileAsync(s,n),...m.children.length?[t.compileAsync(m,n)]:[]]).then(et,et),t.setRenderTarget(null)},art(Z){if(O=Z,!(Z&&(Z.naturalWidth||Z.width)>1024))return lt.cover(Z);(Z.decode?.()??Promise.resolve()).then(()=>{if(O!==Z)return;let Q=Rr(1024,1024),et=Q.getContext("2d");et.imageSmoothingQuality="high",et.drawImage(Z,0,0,1024,1024),setTimeout(()=>O===Z&&lt.cover(Q),80)}).catch(()=>O===Z&&lt.cover(Z))},cover(Z){d?.swap&&e.uArt.value?N={im:Z,wait:Z?0:1.5}:(N=null,at(Z))},grab(Z,k){let Q=d?.disc&&P(Z,k);return!Q||Q.r>1||Q.hid?!1:(I=Q,L=0,!0)},drag(Z,k){let Q=I&&d?.disc&&P(Z,k);Q&&(Q.r>.06&&Q.r<4&&(L+=Math.atan2(Math.sin(Q.a-I.a),Math.cos(Q.a-I.a))),I=Q)},drop(){I&&(I=null,T=.001)},get hand(){return I?H/D/Xo:null},turn(Z,k){_.vy=-Z*.3,_.vp=k*.3,_.yaw-=Z*.006,_.pitch+=k*.006},zoom(Z){_.far=Math.max(1,Math.min(d?.most??2.2,_.far*Math.exp(Z/1200)))},step(Z,k){if(!x)return;_.z+=(Math.min(_.far,d?.most??2.2)-_.z)*(1-Math.exp(-Z*7));for(let et=0;et<256;et++){let ht=et/4,ot=ht|0,pt=ht-ot;r[et]=255*(k.spec[ot]*(1-pt)+(k.spec[ot+1]??k.spec[ot])*pt)}l.needsUpdate=!0,e.uTime.value+=Z,e.uBass.value=k.bass,e.uMid.value=k.mid,e.uTreble.value=k.treble,e.uBeat.value=k.pulse,e.uDrop.value=k.drop,e.uFlow.value=k.flow,e.uSwell.value=k.swell,a.set(k.wave),o.needsUpdate=!0,e.uOpen&&!i&&(e.uOpen.value=Math.min(1,e.uOpen.value+Z/1.1)),A+=Z;let Q=Math.min(8,Math.floor(A/.024));for(A-=Q*.024;Q>0;Q--){M=(M+1)%128;for(let et=0;et<64;et++)u[M*64+et]=255*k.spec[et];c.needsUpdate=!0}if(e.uRow.value=(M+.5)/128,I?(H+=(Math.max(-9*D,Math.min(9*D,L/Z))-H)*(1-Math.exp(-Z*16)),e.uSpin.value+=L,L=0):(T&&(T+=Z,(T>.5&&Math.abs(H/D/Xo-1)<.02||T>8)&&(T=0)),H+=((T||k.level>.03?D*Xo:0)-H)*(1-Math.exp(-Z*(T?3.1:1.2))),e.uSpin.value+=Z*H),e.uSpin.value%=2*Math.PI,e.uTurn.value<1)e.uTurn.value=d?.swap?Math.min(1,e.uTurn.value+Z/d.swap):1,e.uTurn.value===1&&(e.uWas.value?.dispose(),e.uWas.value=null);else if(N&&(N.wait-=Z)<=0){let{im:et}=N;N=null,at(et,!!d?.swap)}if(F){let et=e.uTurn.value,ht=et*et*(3-2*et);[e.uK1,e.uK2].forEach((ot,pt)=>ot.value.setRGB(...F[pt].map((Lt,st)=>W?W[pt][st]*(1-ht)+Lt*ht:Lt)))}if(d){if(d.cam)d.cam(n,e.uTime.value,k);else if(d.orbit){let[et,ht,ot]=d.orbit,pt=Math.exp(-Z*2.2);_.yaw+=Z*(ot*(1+k.level)+_.vy),_.pitch+=Z*_.vp,_.vy*=pt,_.vp*=pt;let Lt=Math.asin(ht/Math.hypot(et,ht))+Math.sin(e.uTime.value*.13)*.04,st=Math.max(-1.45,Math.min(1.45,Lt+_.pitch)),bt=Math.hypot(et,ht)*_.z;_.pitch=st-Lt,n.position.set(Math.sin(_.yaw)*Math.cos(st)*bt,Math.sin(st)*bt,Math.cos(_.yaw)*Math.cos(st)*bt),n.lookAt(0,0,0)}if(d.rides){let et=52+(_.z-1)*34;Math.abs(n.fov-et)>.01&&(n.fov=et,n.updateProjectionMatrix())}n.updateMatrixWorld(),e.uInvProj.value.copy(n.projectionMatrixInverse),e.uCamWorld.value.copy(n.matrixWorld),d.update?.(Z,k,e,n),d.dust&&(d.dust.visible=vh>0,d.dust.geometry.setDrawRange(0,Math.round(5200*vh))),i?t.render(s,n):h.render(Z)}},end(){S(),e.uArt.value?.dispose(),e.uWas.value?.dispose(),h.dispose(),t.dispose(),t.forceContextLoss()}};return lt}var H0=new Set([...Ms.map(i=>i.id),...wr.map(i=>"holo-"+i.id)]);function V0({w:i=1280,h:t=720}={}){let e=ch(),n={},s=null,r=i,l=t,u=null,c=1,a=null,o=null,h=m=>qo[m]?"milk":"three",f=m=>(n[m]||(n[m]=(m==="milk"?k0:Uu)(),n[m].size(r,l),n[m].art?.(o),n[m].c.addEventListener("webglcontextlost",()=>{delete n[m]},{once:!0})),n[m]),p={A:e,get id(){return s},get error(){return a},get fading(){return c<1},size(m,v){if(m=Math.max(2,Math.round(m)),v=Math.max(2,Math.round(v)),!(m===r&&v===l)){r=m,l=v;for(let g in n)n[g].size(r,l)}},set(m){if(m??=null,m===s||m&&!H0.has(m))return;if(s&&n[h(s)]?.c&&!a&&c>.5){u=Rr(r,l);try{p.draw(u.getContext("2d"),0,0,r,l)}catch{u=null}}s=m,a=null,c=0},art(m){m||=null,m!==o&&(o=m,n.three?.art(o))},turn(m,v){Ms.find(g=>g.id===s)?.spin&&n.three?.turn(m,v)},zoom(m){Ms.find(v=>v.id===s)?.dim===3&&n.three?.zoom(m)},grab:(m,v)=>s&&!qo[s]&&n.three?.grab(m,v)||!1,drag(m,v){n.three?.drag(m,v)},drop(){n.three?.drop()},get hand(){return n.three?.hand??null},step(m,v,g){if(e.hear(v,g,m),c=Math.min(1,c+m/.8),c===1&&(u=null),!s||a)return;let d=h(s);try{let x=f(d);x.show(s),x.ready===!1&&(c=0),x.step(m,e)}catch(x){a=String(x?.message||x),console.log("[vis]",s,a)}},draw(m,v,g,d,x){let E=s&&n[h(s)]?.c;if(E&&!a&&n[h(s)].ready!==!1){let y=ph[s],M=m.globalAlpha;u||(m.globalAlpha=M*c),y&&(m.filter=`brightness(${y[0]}) saturate(${y[1]})`),m.drawImage(E,v,g,d,x),y&&(m.filter="none"),m.globalAlpha=M}if(u){let y=m.globalAlpha;m.globalAlpha=y*(1-c*c*(3-2*c)),m.drawImage(u,v,g,d,x),m.globalAlpha=y}},end(){for(let m in n)n[m].end(),delete n[m];u=null,s=null}};return p}var vh=1,W0=i=>{vh=i===!1?0:i>1?Math.min(2,i/100):1},Xo=1,q0=i=>{Xo=i>0?i:1},ee=null,De=null,Lu=i=>{let t=Math.floor(i/1e3);return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};function X0(i){if(!i||!(i.dur>0)||De&&i.idle)return;if(!ee){let s=document.createElement("div"),r=(h,f)=>{let p=document.createElement("div");return p.style.cssText=f,h.append(p),p};s.style.cssText="position:fixed;left:50%;bottom:7vh;transform:translateX(-50%);width:min(300px,70vw);display:grid;grid-template-columns:38px 1fr 38px;align-items:center;gap:10px;font:12px 'Segoe UI',sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 0 4px #000,0 1px 2px #000;opacity:0;transition:opacity .25s;pointer-events:none;user-select:none;z-index:5";let l=r(s,"text-align:right"),u=r(s,"position:relative;height:3px;border-radius:2px;background:rgba(255,255,255,.3);box-shadow:0 0 4px rgba(0,0,0,.6)"),c=r(u,"position:absolute;inset:0;border-radius:2px;transform-origin:0 0;background:#fff"),a=r(u,"position:absolute;top:-3px;width:9px;height:9px;margin-left:-4.5px;border-radius:50%;background:#fff;transition:transform .15s"),o=r(s,"opacity:.75");document.body.append(s),ee={el:s,t:l,bar:u,fill:c,dot:a,all:o,gone:0,on:!1}}let t=performance.now(),e=(s,r)=>{s.textContent!==r&&(s.textContent=r)};if(De&&(i={...i,at:De.k*i.dur,rate:0}),ee.o=i,ee.at=t,ee.gone=Math.max(ee.gone,t+(i.idle?1500:2500)),e(ee.all,Lu(i.dur)),ee.on)return;ee.on=!0,ee.el.style.opacity=1;let n=()=>{let s=performance.now(),r=Math.max(0,Math.min(ee.o.dur,ee.o.at+(s-ee.at)*ee.o.rate)),l=r/ee.o.dur;if(e(ee.t,Lu(r)),ee.fill.style.transform=`scaleX(${l})`,ee.dot.style.left=l*100+"%",De||s<ee.gone)return requestAnimationFrame(n);ee.on=!1,ee.el.style.opacity=0};n()}var Ts={get held(){return!!De},over:(i,t)=>Math.abs(i-innerWidth/2)<Math.min(170,innerWidth*.37)&&Math.abs(t-innerHeight*.93+8)<22,hover(i,t,e){let n=Ts.over(i,t),s=performance.now();ee&&(ee.dot.style.transform=n?"scale(1.35)":""),n&&(ee?.on&&(ee.gone=Math.max(ee.gone,s+1500)),s-(Ts.t||0)>900&&(Ts.t=s,e("show")))},down(i,t,e){return!ee?.on||!Ts.over(i,t)?!1:(De={post:e,k:0,T:setInterval(()=>e(De.k),150)},Ts.drag(i),!0)},drag(i){if(!De)return;let t=ee.bar.getBoundingClientRect(),e=performance.now();De.k=Math.max(0,Math.min(1,(i-t.left)/t.width)),ee.o={...ee.o,at:De.k*ee.o.dur,rate:0},ee.at=e,e-(De.at||0)>40&&(De.at=e,De.post(De.k))},up(){if(!De)return;let{post:i,k:t,T:e}=De;clearInterval(e),De=null,ee.gone=performance.now()+2500,i(t),i(null)}};function Y0(i,t){let e=!1,n=null,s=0;return()=>{let r=i.hand,l=performance.now();e||r===null&&n===null||l-s<24||(e=!0,n=r,s=l,Promise.resolve(t(r===null?null:+r.toFixed(3))).catch(()=>{}).then(()=>{e=!1}))}}var K0=new Set([...Ms.filter(i=>i.art).map(i=>i.id),...wr.filter(i=>i.art).map(i=>"holo-"+i.id)]);function Q0(i,t){let e,n=null,s=0,r=setInterval(async()=>{if(!K0.has(i.id)){n=i.id;return}if(i.id===n&&Date.now()-s<1e3)return;n=i.id,s=Date.now();let l=await Promise.resolve(t()).catch(()=>e)||null;if(l===e)return;if(e=l,!l)return i.art(null);let u=new Image;u.crossOrigin="anonymous",u.onload=()=>l===e&&i.art(u),u.onerror=()=>{l===e&&(e=void 0)},u.src=l},300);return()=>clearInterval(r)}function J0(i,t,e){let n=ch(),s=Uu({clear:!0}),r=null;return s.size(t,e),s.art(null),{A:n,get id(){return r},art:s.art,show:l=>s.show(r="holo-"+(wr.some(u=>u.id===l)?l:"globe")),U:s.U,step(l,u,c){n.hear(u,c,l),s.step(l,n)},draw(l,u,c,a,o){l.drawImage(s.c,u,c,a,o)},end:()=>s.end()}}async function Z0(){let i=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}});i.getVideoTracks().forEach(o=>o.stop());let t=()=>i.getTracks().forEach(o=>o.stop());if(!i.getAudioTracks().length)throw t(),Error("no sound track");let e=new AudioContext,n=e.createAnalyser();n.fftSize=4096,n.smoothingTimeConstant=.5,e.createMediaStreamSource(new MediaStream(i.getAudioTracks())).connect(n);let s=new Uint8Array(n.frequencyBinCount),r=new Uint8Array(1024),l=new Uint8Array(n.fftSize),u=new Float32Array(64),c=e.sampleRate/n.fftSize,a=o=>32*2**(o*9/64)/c;return{spec:u,wave:r,read(){n.getByteFrequencyData(s),n.getByteTimeDomainData(l),r.set(l.subarray(0,1024));let o=0;for(let h=0;h<64;h++){let f=Math.floor(a(h)),p=Math.max(f+1,Math.floor(a(h+1))),m=0;for(let v=f;v<p&&v<s.length;v++)m=Math.max(m,s[v]);u[h]=(m/255)**1.8,o=Math.max(o,u[h])}return o},stop(){t(),e.close()}}}return Hu(j0);})();
