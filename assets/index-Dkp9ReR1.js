(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const Rr={recipientName:"亲爱的你",senderName:"永远偏爱你的我",bgmPath:"./audio/bgm.mp3",bgmLabel:"星夜八音盒",mountainReveal:{message:"I love you",subtitle:"流星坠落的方向，也是我永远望向你的方向"},memories:[{id:1,title:"初次心动的微光",date:"2026.01.14",caption:"那天风有点轻，你一抬头，我就觉得往后的四季都有了偏爱的方向。",photo:"./photos/1.jpg",placeholderPalette:["#1e1b4b","#6d28d9","#f472b6"],placeholderSymbol:"✦"},{id:2,title:"并肩走过的晚霞",date:"2026.03.22",caption:"街灯一盏盏亮起来的时候，我偷偷希望这条路永远没有尽头。",photo:"./photos/2.jpg",placeholderPalette:["#0f172a","#0284c7","#c084fc"],placeholderSymbol:"☾"},{id:3,title:"夏夜里的微风与星光",date:"2026.06.18",caption:"夏夜的晚风拂过台阶，冰镇气泡水在手心轻轻冒着细泡，连夜色都跟着温柔起来。",photo:"./photos/3.jpg",placeholderPalette:["#064e3b","#0d9488","#5eead4"],placeholderSymbol:"✧"},{id:4,title:"山顶的万家灯火",date:"2026.08.08",caption:"整座城市的万家灯火都在脚下闪烁；可偏过头时才发现，最移不开眼的风景是你被晚风轻拂的侧脸。",photo:"./photos/4.jpg",placeholderPalette:["#3b0764","#a855f7","#fb7185"],placeholderSymbol:"❋"},{id:5,title:"偷偷藏起的小惊喜",date:"2026.09.25",caption:"早早把心意偷偷藏进了礼物盒里。谢谢你跨越山海奔赴而来，接住我每一次笨拙又认真的浪漫。",photo:"./photos/5.jpg",placeholderPalette:["#082f49","#2563eb","#67e8f9"],placeholderSymbol:"❄"},{id:6,title:"镜头里的满目金黄",date:"2026.10.28",caption:"秋叶悄然染成一片金黄，我第一时间想把最温柔的一场深秋举到你眼前，落叶沙沙作响，都在替我想你。",photo:"./photos/6.jpg",placeholderPalette:["#312e81","#7c3aed","#f9a8d4"],placeholderSymbol:"✵"},{id:7,title:"窗外落下的第一场雪",date:"2026.11.30",caption:"清晨醒来推开窗，整座城市正悄然飘着今年的第一场初雪。银装素裹美得像童话，而看见你才是最好的风景。",photo:"./photos/7.jpg",placeholderPalette:["#172554","#6366f1","#f0abfc"],placeholderSymbol:"❅"},{id:8,title:"冬夜里的暖灯与悄悄话",date:"2026.12.14",caption:"窗外寒风凛冽，屋里却暖意融融。和你断断续续说着悄悄话，是我这一年里最安心的时刻。",photo:"./photos/8.jpg",placeholderPalette:["#1e1b4b","#db2777","#fbcfe8"],placeholderSymbol:"♥"},{id:9,title:"赴一场极光之约",date:"2026.12.25",caption:"今天先用代码为你点亮这棵极光圣诞树；以后的某一年，我一定要牵着你去看真的极光。",photo:"./photos/9.jpg",placeholderPalette:["#042f2e","#0891b2","#c084fc"],placeholderSymbol:"★"}],loveLetter:{heading:"致我最爱的你",dateLine:"2026 年圣诞夜 · 极光流星雨下",paragraphs:["圣诞快乐，我亲爱的你。","当这 9 颗藏在极光里的水晶球被你一一唤醒，属于我们的这一年，好像又在眼前温柔地重演了一遍。","谢谢你出现在我的生活里，让原本按部就班的日子，长出了像极光一样绚烂又安静的色彩。","我想把这片冬夜极光悄悄装进屏幕里寄给你。无论你此刻身在何处，只要点开这里，星尘就会为你亮起，我的心跳也会像那颗极光爱心一样，始终奔向你。","愿你平安喜乐，眼底永远有光。圣诞快乐，不止今天，而是以后的每一个冬夜。"],signature:"永远偏爱你的我 ✦ 2026.12.25"}};function Yu(s){return{recipientName:s.recipientName,senderName:s.senderName,bgmPath:s.bgmPath,bgmLabel:s.bgmLabel,mountainReveal:{...s.mountainReveal},memories:s.memories.map(t=>({...t,placeholderPalette:[...t.placeholderPalette]})),loveLetter:{heading:s.loveLetter.heading,dateLine:s.loveLetter.dateLine,paragraphs:[...s.loveLetter.paragraphs],signature:s.loveLetter.signature}}}const Dt=Yu(Rr);class Lf{constructor(t){this.bgmPath=t}ctx=null;analyser=null;masterGain=null;freqData=null;audioEl=null;mediaSource=null;usingSynth=!1;synthTimer=null;synthStep=0;isStarted=!1;isMuted=!1;smoothed={bass:0,mid:0,treble:0,energy:0,beatPulse:0};prevBass=0;customLabel=null;async unlockAndStart(){if(this.isStarted)return this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume(),{mode:this.usingSynth?"synth":"file"};const t=window.AudioContext||window.webkitAudioContext;return this.ctx=new t,this.ctx.state==="suspended"&&await this.ctx.resume(),this.analyser=this.ctx.createAnalyser(),this.analyser.fftSize=512,this.analyser.smoothingTimeConstant=.82,this.freqData=new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount)),this.masterGain=this.ctx.createGain(),this.masterGain.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.masterGain.gain.exponentialRampToValueAtTime(.75,this.ctx.currentTime+2.2),this.masterGain.connect(this.analyser),this.analyser.connect(this.ctx.destination),this.isStarted=!0,await this.tryLoadAudioFile()||(this.usingSynth=!0,this.startMusicBoxSynth()),{mode:this.usingSynth?"synth":"file"}}async tryLoadAudioFile(){if(!this.ctx||!this.masterGain)return!1;try{const t=this.bgmPath.startsWith("blob:")||this.bgmPath.startsWith("data:");if(!t){const i=await fetch(this.bgmPath,{method:"HEAD"}),n=i.headers.get("content-type")||"";if(!i.ok||n.includes("text/html"))return!1}const e=new Audio(this.bgmPath);return e.loop=!0,t||(e.crossOrigin="anonymous"),this.audioEl=e,this.mediaSource=this.ctx.createMediaElementSource(e),this.mediaSource.connect(this.masterGain),await e.play(),!0}catch{return!1}}async setCustomAudioUrl(t,e){return this.bgmPath=t,this.customLabel=e||"自定义旋律",this.isStarted?(this.ctx&&this.ctx.state==="suspended"&&await this.ctx.resume(),this.stopCurrentPlayback(),this.usingSynth=!1,await this.tryLoadAudioFile()?!0:(this.usingSynth=!0,this.customLabel=null,this.startMusicBoxSynth(),!1)):(await this.unlockAndStart(),!this.usingSynth)}useBuiltInMusicBox(t="./audio/bgm.mp3"){this.bgmPath=t,this.customLabel=null,this.isStarted&&(this.stopCurrentPlayback(),this.usingSynth=!0,this.startMusicBoxSynth())}stopCurrentPlayback(){if(this.synthTimer!==null&&(window.clearInterval(this.synthTimer),this.synthTimer=null),this.audioEl&&(this.audioEl.pause(),this.audioEl.src="",this.audioEl=null),this.mediaSource){try{this.mediaSource.disconnect()}catch{}this.mediaSource=null}}startMusicBoxSynth(){if(!this.ctx||!this.masterGain)return;const t=[{freq:523.25,bass:174.61,pad:[261.63,329.63,392]},{freq:587.33},{freq:523.25},{freq:440,bass:130.81},{freq:659.25},{freq:523.25},{freq:587.33,bass:146.83,pad:[293.66,349.23,440]},{freq:523.25},{freq:440},{freq:392,bass:196},{freq:587.33},{freq:659.25},{freq:783.99,bass:174.61,pad:[349.23,440,523.25]},{freq:698.46},{freq:659.25},{freq:587.33,bass:130.81},{freq:523.25},{freq:659.25},{freq:698.46,bass:116.54,pad:[233.08,293.66,349.23]},{freq:659.25},{freq:523.25},{freq:587.33,bass:130.81},{freq:523.25},{freq:440}],e=()=>{if(!this.ctx||!this.masterGain||this.isMuted)return;const i=this.ctx.currentTime,n=t[this.synthStep%t.length];this.synthStep++,n.freq&&(this.triggerBellNote(n.freq,i,.24,2.4),this.triggerBellNote(n.freq*2,i+.015,.045,1.3)),n.bass&&this.triggerWarmBass(n.bass,i,.22,2.2),n.pad&&n.pad.forEach(r=>{this.triggerWarmPad(r,i,.055,3.6)})};e(),this.synthTimer=window.setInterval(e,620)}triggerBellNote(t,e,i,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createOscillator(),a=this.ctx.createGain(),l=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,e),o.type="triangle",o.frequency.setValueAtTime(t*3,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.018),a.gain.exponentialRampToValueAtTime(1e-4,e+n),l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(i*.16,e+.01),l.gain.exponentialRampToValueAtTime(1e-4,e+n*.45),r.connect(a),o.connect(l),l.connect(a),a.connect(this.masterGain),r.start(e),o.start(e),r.stop(e+n+.05),o.stop(e+n+.05)}triggerWarmBass(t,e,i,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(280,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.08),a.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),o.connect(a),a.connect(this.masterGain),r.start(e),r.stop(e+n+.05)}triggerWarmPad(t,e,i,n){if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(t,e),o.type="lowpass",o.frequency.setValueAtTime(900,e),a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(i,e+.9),a.gain.exponentialRampToValueAtTime(1e-4,e+n),r.connect(o),o.connect(a),a.connect(this.masterGain),r.start(e),r.stop(e+n+.05)}playChime(t=1){if(!this.ctx||!this.masterGain||this.isMuted)return;const e=this.ctx.currentTime;[587.33,880,1174.66].forEach((n,r)=>{this.triggerBellNote(n*t,e+r*.065,.14,1.3)})}playWhistle(){if(!this.ctx||!this.masterGain||this.isMuted)return;const t=this.ctx.currentTime,e=(i,n,r,o,a)=>{if(!this.ctx||!this.masterGain)return;const l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createGain(),u=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(i,r),l.frequency.exponentialRampToValueAtTime(n,r+o*.85),c.type="sine",c.frequency.setValueAtTime(6.5,r),h.gain.setValueAtTime(14,r),c.connect(h),h.connect(l.frequency),u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(a,r+.045),u.gain.setValueAtTime(a*.9,r+o*.7),u.gain.exponentialRampToValueAtTime(1e-4,r+o),l.connect(u),u.connect(this.masterGain),l.start(r),c.start(r),l.stop(r+o+.04),c.stop(r+o+.04)};e(1318.5,1661.2,t,.2,.14),e(1568,2093,t+.24,.28,.16)}toggleMute(){if(!this.ctx||!this.masterGain)return!1;this.isMuted=!this.isMuted;const t=this.ctx.currentTime;return this.masterGain.gain.cancelScheduledValues(t),this.isMuted?(this.masterGain.gain.setTargetAtTime(1e-4,t,.12),this.audioEl&&this.audioEl.pause()):(this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain.gain.setTargetAtTime(.75,t,.2),this.audioEl&&this.audioEl.play()),this.isMuted}getMuted(){return this.isMuted}getModeLabel(){return this.usingSynth?"星夜八音盒":this.customLabel||"圣诞旋律"}update(t){if(!this.analyser||!this.freqData||!this.isStarted||this.isMuted){const l=.12+.08*Math.sin(t*1.6);return this.smoothed.bass+=(l-this.smoothed.bass)*.08,this.smoothed.mid+=(l*.8-this.smoothed.mid)*.08,this.smoothed.treble+=(l*.6-this.smoothed.treble)*.08,this.smoothed.energy+=(l-this.smoothed.energy)*.08,this.smoothed.beatPulse*=.9,this.smoothed}this.analyser.getByteFrequencyData(this.freqData);const e=(l,c)=>{let h=0;const u=Math.min(c,this.freqData.length);for(let d=l;d<u;d++)h+=this.freqData[d];return h/Math.max(1,u-l)/255},i=Math.min(1,e(1,14)*1.45),n=Math.min(1,e(14,56)*1.55),r=Math.min(1,e(56,140)*1.75),o=i*.45+n*.35+r*.2;this.smoothed.bass+=(i-this.smoothed.bass)*.16,this.smoothed.mid+=(n-this.smoothed.mid)*.16,this.smoothed.treble+=(r-this.smoothed.treble)*.18,this.smoothed.energy+=(o-this.smoothed.energy)*.14;const a=i-this.prevBass;return a>.055&&i>.2?this.smoothed.beatPulse=Math.min(1,this.smoothed.beatPulse+a*3):this.smoothed.beatPulse*=.91,this.prevBass=i,this.smoothed}dispose(){this.synthTimer!==null&&window.clearInterval(this.synthTimer),this.audioEl&&this.audioEl.pause(),this.ctx&&this.ctx.close()}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xc="174",Ys={ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,lh=1,Of=2,qu=1,Uf=2,cn=3,Nn=0,ii=1,Pe=2,fn=0,cs=1,he=2,ch=3,hh=4,Nf=5,ns=100,Ff=101,Bf=102,zf=103,kf=104,Gf=200,Hf=201,Vf=202,Wf=203,gl=204,vl=205,Xf=206,Yf=207,qf=208,jf=209,Zf=210,Kf=211,$f=212,Jf=213,Qf=214,_l=0,xl=1,yl=2,Qs=3,Ml=4,bl=5,Sl=6,wl=7,ju=0,tp=1,ep=2,In=0,ip=1,np=2,sp=3,Zu=4,rp=5,op=6,ap=7,Ku=300,tr=301,er=302,Tl=303,El=304,va=306,Al=1e3,os=1001,Cl=1002,Mi=1003,lp=1004,lo=1005,qi=1006,Ta=1007,as=1008,gn=1009,$u=1010,Ju=1011,Hr=1012,yc=1013,ms=1014,ji=1015,pn=1016,Mc=1017,bc=1018,ir=1020,Qu=35902,td=1021,ed=1022,ki=1023,id=1024,nd=1025,qs=1026,nr=1027,Sc=1028,wc=1029,sd=1030,Tc=1031,Ec=1033,Vo=33776,Wo=33777,Xo=33778,Yo=33779,Pl=35840,Rl=35841,Dl=35842,Ll=35843,Il=36196,Ol=37492,Ul=37496,Nl=37808,Fl=37809,Bl=37810,zl=37811,kl=37812,Gl=37813,Hl=37814,Vl=37815,Wl=37816,Xl=37817,Yl=37818,ql=37819,jl=37820,Zl=37821,qo=36492,Kl=36494,$l=36495,rd=36283,Jl=36284,Ql=36285,tc=36286,cp=3200,hp=3201,od=0,up=1,Cn="",Di="srgb",sr="srgb-linear",Qo="linear",fe="srgb",Ts=7680,uh=519,dp=512,fp=513,pp=514,ad=515,mp=516,gp=517,vp=518,_p=519,dh=35044,fh="300 es",dn=2e3,ta=2001;class vs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ph=1234567;const Ur=Math.PI/180,Vr=180/Math.PI;function dr(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function Wt(s,t,e){return Math.max(t,Math.min(e,s))}function Ac(s,t){return(s%t+t)%t}function xp(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function yp(s,t,e){return s!==t?(e-s)/(t-s):0}function Nr(s,t,e){return(1-e)*s+e*t}function Mp(s,t,e,i){return Nr(s,t,1-Math.exp(-e*i))}function bp(s,t=1){return t-Math.abs(Ac(s,t*2)-t)}function Sp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function wp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Tp(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Ep(s,t){return s+Math.random()*(t-s)}function Ap(s){return s*(.5-Math.random())}function Cp(s){s!==void 0&&(ph=s);let t=ph+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pp(s){return s*Ur}function Rp(s){return s*Vr}function Dp(s){return(s&s-1)===0&&s!==0}function Lp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ip(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Op(s,t,e,i,n){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),v=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*v,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*v,a*c);break;case"ZYZ":s.set(l*v,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:Ur,RAD2DEG:Vr,generateUUID:dr,clamp:Wt,euclideanModulo:Ac,mapLinear:xp,inverseLerp:yp,lerp:Nr,damp:Mp,pingpong:bp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Cp,degToRad:Pp,radToDeg:Rp,isPowerOfTwo:Dp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Op,normalize:Je,denormalize:Gs};class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,i,n,r,o,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],v=i[8],g=n[0],m=n[3],p=n[6],x=n[1],y=n[4],_=n[7],S=n[2],T=n[5],w=n[8];return r[0]=o*g+a*x+l*S,r[3]=o*m+a*y+l*T,r[6]=o*p+a*_+l*w,r[1]=c*g+h*x+u*S,r[4]=c*m+h*y+u*T,r[7]=c*p+h*_+u*w,r[2]=d*g+f*x+v*S,r[5]=d*m+f*y+v*T,r[8]=d*p+f*_+v*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,v=e*u+i*d+n*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(a*i-n*o)*g,t[3]=d*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-a*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ea=new Xt;function ld(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Up(){const s=ea("canvas");return s.style.display="block",s}const mh={};function Qn(s){s in mh||(mh[s]=!0,console.warn(s))}function Np(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Fp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Bp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const gh=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){const s={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(n.r=js(n.r),n.g=js(n.g),n.b=js(n.b))),n},fromWorkingColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},toWorkingColorSpace:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Cn?Qo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[sr]:{primaries:t,whitePoint:i,transfer:Qo,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:gh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),s}const ae=zp();function mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Es;class kp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=ea("canvas")),Es.width=t.width,Es.height=t.height;const i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Es}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ea("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=mn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gp=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Aa(n[o].image)):r.push(Aa(n[o]))}else r=Aa(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hp=0;class ni extends vs{constructor(t=ni.DEFAULT_IMAGE,e=ni.DEFAULT_MAPPING,i=os,n=os,r=qi,o=as,a=ki,l=gn,c=ni.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=dr(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Al:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Al:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=Ku;ni.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,i=0,n=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],v=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,_=(f+1)/2,S=(p+1)/2,T=(h+d)/4,w=(u+g)/4,A=(v+m)/4;return y>_&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=T/i,r=w/i):_>S?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=T/n,r=A/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=w/r,n=A/r),this.set(i,n,r,e),this}let x=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-v)/x,this.y=(u-g)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vp extends vs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ni(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Cc(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends Vp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class cd extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wp extends ni{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=r[o+0],f=r[o+1],v=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=v,t[e+3]=g;return}if(u!==g||l!==d||c!==f||h!==v){let m=1-a;const p=l*d+c*f+h*v+u*g,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const S=Math.sqrt(y),T=Math.atan2(S,p*x);m=Math.sin(m*T)/S,a=Math.sin(a*T)/S}const _=a*x;if(l=l*m+d*_,c=c*m+f*_,h=h*m+v*_,u=u*m+g*_,m===1-a){const S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){const a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],v=r[o+3];return t[e]=a*v+h*u+l*f-c*d,t[e+1]=l*v+h*d+c*u-a*f,t[e+2]=c*v+h*f+a*d-l*u,t[e+3]=h*v-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),v=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"YXZ":this._x=d*h*u+c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"ZXY":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u-d*f*v;break;case"ZYX":this._x=d*h*u-c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u+d*f*v;break;case"YZX":this._x=d*h*u+c*f*v,this._y=c*f*u+d*h*v,this._z=c*h*v-d*f*u,this._w=c*h*u-d*f*v;break;case"XZY":this._x=d*h*u-c*f*v,this._y=c*f*u-d*h*v,this._z=c*h*v+d*f*u,this._w=c*h*u+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Wt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Wt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new E,_h=new gs;class _s{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),co.copy(i.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}const n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),ho.subVectors(this.max,yr),As.subVectors(t.a,yr),Cs.subVectors(t.b,yr),Ps.subVectors(t.c,yr),Mn.subVectors(Cs,As),bn.subVectors(Ps,Cs),Wn.subVectors(As,Ps);let e=[0,-Mn.z,Mn.y,0,-bn.z,bn.y,0,-Wn.z,Wn.y,Mn.z,0,-Mn.x,bn.z,0,-bn.x,Wn.z,0,-Wn.x,-Mn.y,Mn.x,0,-bn.y,bn.x,0,-Wn.y,Wn.x,0];return!Pa(e,As,Cs,Ps,ho)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,As,Cs,Ps,ho))?!1:(uo.crossVectors(Mn,bn),e=[uo.x,uo.y,uo.z],Pa(e,As,Cs,Ps,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Qi=[new E,new E,new E,new E,new E,new E,new E,new E],Ni=new E,co=new _s,As=new E,Cs=new E,Ps=new E,Mn=new E,bn=new E,Wn=new E,yr=new E,ho=new E,uo=new E,Xn=new E;function Pa(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Xn.fromArray(s,r);const a=n.x*Math.abs(Xn.x)+n.y*Math.abs(Xn.y)+n.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),h=i.dot(Xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Xp=new _s,Mr=new E,Ra=new E;class xs{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Xp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mr.subVectors(t,this.center);const e=Mr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Mr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mr.copy(t.center).add(Ra)),this.expandByPoint(Mr.copy(t.center).sub(Ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const tn=new E,Da=new E,fo=new E,Sn=new E,La=new E,po=new E,Ia=new E;class Qr{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Da.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Sn.copy(this.origin).sub(Da);const r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Sn.dot(this.direction),l=-Sn.dot(fo),c=Sn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,v;if(h>0)if(u=o*l-a,d=o*a-l,v=r*h,u>=0)if(d>=-v)if(d<=v){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-v?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Da).addScaledVector(fo,d),f}intersectSphere(t,e){tn.subVectors(t.center,this.origin);const i=tn.dot(this.direction),n=tn.dot(tn)-i*i,r=t.radius*t.radius;if(n>r)return null;const o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,n,r){La.subVectors(e,t),po.subVectors(i,t),Ia.crossVectors(La,po);let o=this.direction.dot(Ia),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Sn.subVectors(this.origin,t);const l=a*this.direction.dot(po.crossVectors(Sn,po));if(l<0)return null;const c=a*this.direction.dot(La.cross(Sn));if(c<0||l+c>o)return null;const h=-a*Sn.dot(Ia);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,v,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+v*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=v+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d+g*a,e[4]=v*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-v,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,v=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=v+f*a,e[1]=f+v*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,v=a*h,g=a*u;e[0]=l*h,e[4]=v*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=v*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+v,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*l,f=o*c,v=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-v,e[2]=v*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yp,t,qp)}lookAt(t,e,i){const n=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),wn.crossVectors(i,pi),wn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),wn.crossVectors(i,pi)),wn.normalize(),mo.crossVectors(pi,wn),n[0]=wn.x,n[4]=mo.x,n[8]=pi.x,n[1]=wn.y,n[5]=mo.y,n[9]=pi.y,n[2]=wn.z,n[6]=mo.z,n[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],v=i[2],g=i[6],m=i[10],p=i[14],x=i[3],y=i[7],_=i[11],S=i[15],T=n[0],w=n[4],A=n[8],M=n[12],b=n[1],R=n[5],U=n[9],I=n[13],V=n[2],k=n[6],O=n[10],G=n[14],B=n[3],J=n[7],rt=n[11],pt=n[15];return r[0]=o*T+a*b+l*V+c*B,r[4]=o*w+a*R+l*k+c*J,r[8]=o*A+a*U+l*O+c*rt,r[12]=o*M+a*I+l*G+c*pt,r[1]=h*T+u*b+d*V+f*B,r[5]=h*w+u*R+d*k+f*J,r[9]=h*A+u*U+d*O+f*rt,r[13]=h*M+u*I+d*G+f*pt,r[2]=v*T+g*b+m*V+p*B,r[6]=v*w+g*R+m*k+p*J,r[10]=v*A+g*U+m*O+p*rt,r[14]=v*M+g*I+m*G+p*pt,r[3]=x*T+y*b+_*V+S*B,r[7]=x*w+y*R+_*k+S*J,r[11]=x*A+y*U+_*O+S*rt,r[15]=x*M+y*I+_*G+S*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],v=t[3],g=t[7],m=t[11],p=t[15];return v*(+r*l*u-n*c*u-r*a*d+i*c*d+n*a*f-i*l*f)+g*(+e*l*f-e*c*d+r*o*d-n*o*f+n*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-n*a*h-e*l*u+e*a*d+n*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],v=t[12],g=t[13],m=t[14],p=t[15],x=u*m*c-g*d*c+g*l*f-a*m*f-u*l*p+a*d*p,y=v*d*c-h*m*c-v*l*f+o*m*f+h*l*p-o*d*p,_=h*g*c-v*u*c+v*a*f-o*g*f-h*a*p+o*u*p,S=v*u*l-h*g*l-v*a*d+o*g*d+h*a*m-o*u*m,T=e*x+i*y+n*_+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/T;return t[0]=x*w,t[1]=(g*d*r-u*m*r-g*n*f+i*m*f+u*n*p-i*d*p)*w,t[2]=(a*m*r-g*l*r+g*n*c-i*m*c-a*n*p+i*l*p)*w,t[3]=(u*l*r-a*d*r-u*n*c+i*d*c+a*n*f-i*l*f)*w,t[4]=y*w,t[5]=(h*m*r-v*d*r+v*n*f-e*m*f-h*n*p+e*d*p)*w,t[6]=(v*l*r-o*m*r-v*n*c+e*m*c+o*n*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*n*c-e*d*c-o*n*f+e*l*f)*w,t[8]=_*w,t[9]=(v*u*r-h*g*r-v*i*f+e*g*f+h*i*p-e*u*p)*w,t[10]=(o*g*r-v*a*r+v*i*c-e*g*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=S*w,t[13]=(h*g*n-v*u*n+v*i*d-e*g*d-h*i*m+e*u*m)*w,t[14]=(v*a*n-o*g*n-v*i*l+e*g*l+o*i*m-e*a*m)*w,t[15]=(o*u*n-h*a*n+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,v=r*u,g=o*h,m=o*u,p=a*u,x=l*c,y=l*h,_=l*u,S=i.x,T=i.y,w=i.z;return n[0]=(1-(g+p))*S,n[1]=(f+_)*S,n[2]=(v-y)*S,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(d+p))*T,n[6]=(m+x)*T,n[7]=0,n[8]=(v+y)*w,n[9]=(m-x)*w,n[10]=(1-(d+g))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Rs.set(n[0],n[1],n[2]).length();const o=Rs.set(n[4],n[5],n[6]).length(),a=Rs.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Fi.copy(this);const c=1/r,h=1/o,u=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=dn){const l=this.elements,c=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,v;if(a===dn)f=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ta)f=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=dn){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*c,f=(i+n)*h;let v,g;if(a===dn)v=(o+r)*u,g=-2*u;else if(a===ta)v=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Rs=new E,Fi=new ue,Yp=new E(0,0,0),qp=new E(1,1,1),wn=new E,mo=new E,pi=new E,xh=new ue,yh=new gs;class bi{constructor(t=0,e=0,i=0,n=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yh.setFromEuler(this),this.setFromQuaternion(yh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jp=0;const Mh=new E,Ds=new gs,en=new ue,go=new E,br=new E,Zp=new E,Kp=new gs,bh=new E(1,0,0),Sh=new E(0,1,0),wh=new E(0,0,1),Th={type:"added"},$p={type:"removed"},Ls={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Fe extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new E,e=new bi,i=new gs,n=new E(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ue},normalMatrix:{value:new Xt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(bh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(br,go,this.up):en.lookAt(go,br,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),Ds.setFromRotationMatrix(en),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),v=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=n,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Fe.DEFAULT_UP=new E(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bi=new E,nn=new E,Ua=new E,sn=new E,Is=new E,Os=new E,Eh=new E,Na=new E,Fa=new E,Ba=new E,za=new ge,ka=new ge,Ga=new ge;class zi{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Bi.subVectors(t,e),n.cross(Bi);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Bi.subVectors(n,e),nn.subVectors(i,e),Ua.subVectors(t,e);const o=Bi.dot(Bi),a=Bi.dot(nn),l=Bi.dot(Ua),c=nn.dot(nn),h=nn.dot(Ua),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,v=(o*h-a*l)*d;return r.set(1-f-v,v,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,sn.x),l.addScaledVector(o,sn.y),l.addScaledVector(a,sn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return za.setScalar(0),ka.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(t,e),ka.fromBufferAttribute(t,i),Ga.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(ka,r.y),o.addScaledVector(Ga,r.z),o}static isFrontFacing(t,e,i,n){return Bi.subVectors(i,e),nn.subVectors(t,e),Bi.cross(nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Bi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return zi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return zi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return zi.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return zi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return zi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let o,a;Is.subVectors(n,i),Os.subVectors(r,i),Na.subVectors(t,i);const l=Is.dot(Na),c=Os.dot(Na);if(l<=0&&c<=0)return e.copy(i);Fa.subVectors(t,n);const h=Is.dot(Fa),u=Os.dot(Fa);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Is,o);Ba.subVectors(t,r);const f=Is.dot(Ba),v=Os.dot(Ba);if(v>=0&&f<=v)return e.copy(r);const g=f*c-l*v;if(g<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(i).addScaledVector(Os,a);const m=h*v-f*u;if(m<=0&&u-h>=0&&f-v>=0)return Eh.subVectors(r,n),a=(u-h)/(u-h+(f-v)),e.copy(n).addScaledVector(Eh,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(i).addScaledVector(Is,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Ha(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Q{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ae.workingColorSpace){if(t=Ac(t,1),e=Wt(e,0,1),i=Wt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ha(o,r,t+1/3),this.g=Ha(o,r,t),this.b=Ha(o,r,t-1/3)}return ae.toWorkingColorSpace(this,n),this}setStyle(t,e=Di){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){const i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return ae.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Wt(Ye.r*255,0,255))*65536+Math.round(Wt(Ye.g*255,0,255))*256+Math.round(Wt(Ye.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ye.copy(this),e);const i=Ye.r,n=Ye.g,r=Ye.b,o=Math.max(i,n,r),a=Math.min(i,n,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Di){ae.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,i=Ye.g,n=Ye.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(vo);const i=Nr(Tn.h,vo.h,e),n=Nr(Tn.s,vo.s,e),r=Nr(Tn.l,vo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Q;Q.NAMES=hd;let Jp=0;class ys extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=cs,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=vl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ts,this.stencilZFail=Ts,this.stencilZPass=Ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==gl&&(i.blendSrc=this.blendSrc),this.blendDst!==vl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ti extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new E,_o=new et;let Qp=0;class At{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=dh,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),n=Je(n,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dh&&(t.usage=this.usage),t}}class ud extends At{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class dd extends At{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Ut extends At{constructor(t,e,i){super(new Float32Array(t),e,i)}}let t0=0;const Pi=new ue,Va=new Fe,Us=new E,mi=new _s,Sr=new _s,ke=new E;class Qt extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?dd:ud)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pi.makeRotationFromQuaternion(t),this.applyMatrix4(Pi),this}rotateX(t){return Pi.makeRotationX(t),this.applyMatrix4(Pi),this}rotateY(t){return Pi.makeRotationY(t),this.applyMatrix4(Pi),this}rotateZ(t){return Pi.makeRotationZ(t),this.applyMatrix4(Pi),this}translate(t,e,i){return Pi.makeTranslation(t,e,i),this.applyMatrix4(Pi),this}scale(t,e,i){return Pi.makeScale(t,e,i),this.applyMatrix4(Pi),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(mi.min,Sr.min),mi.expandByPoint(ke),ke.addVectors(mi.max,Sr.max),mi.expandByPoint(ke)):(mi.expandByPoint(Sr.min),mi.expandByPoint(Sr.max))}mi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ke.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),ke.add(Us)),n=Math.max(n,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new E,l[A]=new E;const c=new E,h=new E,u=new E,d=new et,f=new et,v=new et,g=new E,m=new E;function p(A,M,b){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),v.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),v.sub(d);const R=1/(f.x*v.y-v.x*f.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(R),a[A].add(g),a[M].add(g),a[b].add(g),l[A].add(m),l[M].add(m),l[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,U=b.count;for(let I=R,V=R+U;I<V;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new E,_=new E,S=new E,T=new E;function w(A){S.fromBufferAttribute(n,A),T.copy(S);const M=a[A];y.copy(M),y.sub(S.multiplyScalar(S.dot(M))).normalize(),_.crossVectors(T,M);const R=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,R)}for(let A=0,M=x.length;A<M;++A){const b=x[A],R=b.start,U=b.count;for(let I=R,V=R+U;I<V;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new E,r=new E,o=new E,a=new E,l=new E,c=new E,h=new E,u=new E;if(t)for(let d=0,f=t.count;d<f;d+=3){const v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,v=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*h;for(let p=0;p<h;p++)d[v++]=c[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qt,i=this.index.array,n=this.attributes;for(const a in n){const l=n[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ah=new ue,Yn=new Qr,xo=new xs,Ch=new E,yo=new E,Mo=new E,bo=new E,Wa=new E,So=new E,Ph=new E,wo=new E;class W extends Fe{constructor(t=new Qt,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Wa.fromBufferAttribute(u,t),o?So.addScaledVector(Wa,h):So.addScaledVector(Wa.sub(e),h))}e.add(So)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(xo.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(xo,Ch)===null||Yn.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Ah.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Ah),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);n=To(this,p,t,i,c,h,u,T,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);n=To(this,o,t,i,c,h,u,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,S=y;_<S;_+=3){const T=_,w=_+1,A=_+2;n=To(this,p,t,i,c,h,u,T,w,A),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const v=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=v,p=g;m<p;m+=3){const x=m,y=m+1,_=m+2;n=To(this,o,t,i,c,h,u,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function e0(s,t,e,i,n,r,o,a){let l;if(t.side===ii?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===Nn,a),l===null)return null;wo.copy(a),wo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:s}}function To(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,yo),s.getVertexPosition(l,Mo),s.getVertexPosition(c,bo);const h=e0(s,t,e,i,yo,Mo,bo,Ph);if(h){const u=new E;zi.getBarycoord(Ph,yo,Mo,bo,u),n&&(h.uv=zi.getInterpolatedAttribute(n,a,l,c,u,new et)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new et)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new E,materialIndex:0};zi.getNormal(yo,Mo,bo,d.normal),h.face=d,h.barycoord=u}return h}class Ge extends Qt{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};const a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,n,o,2),v("x","z","y",1,-1,t,i,-e,n,o,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function v(g,m,p,x,y,_,S,T,w,A,M){const b=_/w,R=S/A,U=_/2,I=S/2,V=T/2,k=w+1,O=A+1;let G=0,B=0;const J=new E;for(let rt=0;rt<O;rt++){const pt=rt*R-I;for(let Ct=0;Ct<k;Ct++){const Ht=Ct*b-U;J[g]=Ht*x,J[m]=pt*y,J[p]=V,c.push(J.x,J.y,J.z),J[g]=0,J[m]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(Ct/w),u.push(1-rt/A),G+=1}}for(let rt=0;rt<A;rt++)for(let pt=0;pt<w;pt++){const Ct=d+pt+k*rt,Ht=d+pt+k*(rt+1),Y=d+(pt+1)+k*(rt+1),K=d+(pt+1)+k*rt;l.push(Ct,Ht,K),l.push(Ht,Y,K),B+=6}a.addGroup(f,B,M),f+=B,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function rr(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Qe(s){const t={};for(let e=0;e<s.length;e++){const i=rr(s[e]);for(const n in i)t[n]=i[n]}return t}function i0(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const ia={clone:rr,merge:Qe};var n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kt extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=i0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pd extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const En=new E,Rh=new et,Dh=new et;class vi extends pd{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Dh),e.subVectors(Dh,Rh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ur*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ns=-90,Fs=1;class r0 extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new vi(Ns,Fs,t,e);n.layers=this.layers,this.add(n);const r=new vi(Ns,Fs,t,e);r.layers=this.layers,this.add(r);const o=new vi(Ns,Fs,t,e);o.layers=this.layers,this.add(o);const a=new vi(Ns,Fs,t,e);a.layers=this.layers,this.add(a);const l=new vi(Ns,Fs,t,e);l.layers=this.layers,this.add(l);const c=new vi(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===dn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class md extends ni{constructor(t,e,i,n,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:tr,super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class o0 extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new md(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ge(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:fn});r.uniforms.tEquirect.value=e;const o=new W(n,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=qi),new r0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}}class re extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a0={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Rc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Q(t),this.density=e}clone(){return new Rc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dc extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class l0 extends ni{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Mi,h=Mi,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lh extends At{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bs=new ue,Ih=new ue,Eo=[],Oh=new _s,c0=new ue,wr=new W,Tr=new xs;class h0 extends W{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,c0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),Oh.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Bs),Tr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Bs),Ih.multiplyMatrices(i,Bs),wr.matrixWorld=Ih,wr.raycast(t,Eo);for(let o=0,a=Eo.length;o<a;o++){const l=Eo[o];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new l0(new Float32Array(n*this.count),n,this.count,Sc,ji));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ya=new E,u0=new E,d0=new Xt;class An{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Ya.subVectors(i,e).cross(u0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ya),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||d0.getNormalMatrix(t),n=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new xs,Ao=new E;class Lc{constructor(t=new An,e=new An,i=new An,n=new An,r=new An,o=new An){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=dn){const i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],v=n[9],g=n[10],m=n[11],p=n[12],x=n[13],y=n[14],_=n[15];if(i[0].setComponents(l-r,d-c,m-f,_-p).normalize(),i[1].setComponents(l+r,d+c,m+f,_+p).normalize(),i[2].setComponents(l+o,d+h,m+v,_+x).normalize(),i[3].setComponents(l-o,d-h,m-v,_-x).normalize(),i[4].setComponents(l-a,d-u,m-g,_-y).normalize(),e===dn)i[5].setComponents(l+a,d+u,m+g,_+y).normalize();else if(e===ta)i[5].setComponents(a,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ao.x=n.normal.x>0?t.max.x:t.min.x,Ao.y=n.normal.y>0?t.max.y:t.min.y,Ao.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class f0 extends ys{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Q(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const na=new E,sa=new E,Uh=new ue,Er=new Qr,Co=new xs,qa=new E,Nh=new E;class p0 extends Fe{constructor(t=new Qt,e=new f0){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)na.fromBufferAttribute(e,n-1),sa.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=na.distanceTo(sa);t.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(n),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Uh.copy(n).invert(),Er.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=f,m=v-1;g<m;g+=c){const p=h.getX(g),x=h.getX(g+1),y=Po(this,t,Er,l,p,x,g);y&&e.push(y)}if(this.isLineLoop){const g=h.getX(v-1),m=h.getX(f),p=Po(this,t,Er,l,g,m,v-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let g=f,m=v-1;g<m;g+=c){const p=Po(this,t,Er,l,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=Po(this,t,Er,l,v-1,f,v-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Po(s,t,e,i,n,r,o){const a=s.geometry.attributes.position;if(na.fromBufferAttribute(a,n),sa.fromBufferAttribute(a,r),e.distanceSqToSegment(na,sa,qa,Nh)>i)return;qa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(qa);if(!(c<t.near||c>t.far))return{distance:c,point:Nh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Fh=new E,Bh=new E;class m0 extends p0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Fh.fromBufferAttribute(e,n),Bh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Fh.distanceTo(Bh);t.setAttribute("lineDistance",new Ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gd extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zh=new ue,ec=new Qr,Ro=new xs,Do=new E;class Ki extends Fe{constructor(t=new Qt,e=new gd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(n),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;zh.copy(n).invert(),ec.copy(t.ray).applyMatrix4(zh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let v=d,g=f;v<g;v++){const m=c.getX(v);Do.fromBufferAttribute(u,m),kh(Do,m,l,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=d,g=f;v<g;v++)Do.fromBufferAttribute(u,v),kh(Do,v,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function kh(s,t,e,i,n,r,o){const a=ec.distanceSqToPoint(s);if(a<e){const l=new E;ec.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class vd extends ni{constructor(t,e,i,n,r,o,a,l,c,h=qs){if(h!==qs&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===qs&&(i=ms),i===void 0&&h===nr&&(i=ir),super(null,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mi,this.minFilter=l!==void 0?l:Mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let n=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new et:new E);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new E,n=[],r=[],o=[],a=new E,l=new ue;for(let f=0;f<=t;f++){const v=f/t;n[f]=this.getTangentAt(v,new E)}r[0]=new E,o[0]=new E;let c=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Wt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,v))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Wt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(n[v],f*v)),o[v].crossVectors(n[v],r[v])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _d extends xn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new et){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class g0 extends _d{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ic(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+i*a}}}const Lo=new E,ja=new Ic,Za=new Ic,Ka=new Ic;class _a extends xn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new E){const i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Lo.subVectors(n[0],n[1]).add(n[0]),c=Lo);const u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Lo.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Lo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,v,g,m),Za.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,v,g,m),Ka.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ja.calc(l),Za.calc(l),Ka.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new E().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gh(s,t,e,i,n){const r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function v0(s,t){const e=1-s;return e*e*t}function _0(s,t){return 2*(1-s)*s*t}function x0(s,t){return s*s*t}function Fr(s,t,e,i){return v0(s,t)+_0(s,e)+x0(s,i)}function y0(s,t){const e=1-s;return e*e*e*t}function M0(s,t){const e=1-s;return 3*e*e*s*t}function b0(s,t){return 3*(1-s)*s*s*t}function S0(s,t){return s*s*s*t}function Br(s,t,e,i,n){return y0(s,t)+M0(s,e)+b0(s,i)+S0(s,n)}class w0 extends xn{constructor(t=new et,e=new et,i=new et,n=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new et){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,n.x,r.x,o.x,a.x),Br(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class T0 extends xn{constructor(t=new E,e=new E,i=new E,n=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new E){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,n.x,r.x,o.x,a.x),Br(t,n.y,r.y,o.y,a.y),Br(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E0 extends xn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A0 extends xn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class C0 extends xn{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Fr(t,n.x,r.x,o.x),Fr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xd extends xn{constructor(t=new E,e=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new E){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(Fr(t,n.x,r.x,o.x),Fr(t,n.y,r.y,o.y),Fr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class P0 extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(Gh(a,l.x,c.x,h.x,u.x),Gh(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new et().fromArray(n))}return this}}var R0=Object.freeze({__proto__:null,ArcCurve:g0,CatmullRomCurve3:_a,CubicBezierCurve:w0,CubicBezierCurve3:T0,EllipseCurve:_d,LineCurve:E0,LineCurve3:A0,QuadraticBezierCurve:C0,QuadraticBezierCurve3:xd,SplineCurve:P0});class Pn extends Qt{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Wt(n,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/e,u=new E,d=new et,f=new E,v=new E,g=new E;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(v)}for(let x=0;x<=e;x++){const y=i+x*h*n,_=Math.sin(y),S=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*S,o.push(u.x,u.y,u.z),d.x=x/e,d.y=T/(t.length-1),a.push(d.x,d.y);const w=l[3*T+0]*_,A=l[3*T+1],M=l[3*T+0]*S;c.push(w,A,M)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const _=y+x*t.length,S=_,T=_+t.length,w=_+t.length+1,A=_+1;r.push(S,T,A),r.push(w,A,T)}this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("uv",new Ut(a,2)),this.setAttribute("normal",new Ut(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.points,t.segments,t.phiStart,t.phiLength)}}class Oc extends Qt{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new E,h=new et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ne extends Qt{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],d=[],f=[];let v=0;const g=[],m=i/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function x(){const _=new E,S=new E;let T=0;const w=(e-t)/i;for(let A=0;A<=r;A++){const M=[],b=A/r,R=b*(e-t)+t;for(let U=0;U<=n;U++){const I=U/n,V=I*l+a,k=Math.sin(V),O=Math.cos(V);S.x=R*k,S.y=-b*i+m,S.z=R*O,u.push(S.x,S.y,S.z),_.set(k,w,O).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-b),M.push(v++)}g.push(M)}for(let A=0;A<n;A++)for(let M=0;M<r;M++){const b=g[M][A],R=g[M+1][A],U=g[M+1][A+1],I=g[M][A+1];(t>0||M!==0)&&(h.push(b,R,I),T+=3),(e>0||M!==r-1)&&(h.push(R,U,I),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){const S=v,T=new et,w=new E;let A=0;const M=_===!0?t:e,b=_===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),v++;const R=v;for(let U=0;U<=n;U++){const V=U/n*l+a,k=Math.cos(V),O=Math.sin(V);w.x=M*O,w.y=m*b,w.z=M*k,u.push(w.x,w.y,w.z),d.push(0,b,0),T.x=k*.5+.5,T.y=O*.5*b+.5,f.push(T.x,T.y),v++}for(let U=0;U<n;U++){const I=S+U,V=R+U;_===!0?h.push(V,V+1,I):h.push(V+1,V,I),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fn extends Ne{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Fn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class xa extends Qt{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new E,_=new E,S=new E;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],_),f(e[T+2],S),l(y,_,S,x)}function l(x,y,_,S){const T=S+1,w=[];for(let A=0;A<=T;A++){w[A]=[];const M=x.clone().lerp(_,A/T),b=y.clone().lerp(_,A/T),R=T-A;for(let U=0;U<=R;U++)U===0&&A===T?w[A][U]=M:w[A][U]=M.clone().lerp(b,U/R)}for(let A=0;A<T;A++)for(let M=0;M<2*(T-A)-1;M++){const b=Math.floor(M/2);M%2===0?(d(w[A][b+1]),d(w[A+1][b]),d(w[A][b])):(d(w[A][b+1]),d(w[A+1][b+1]),d(w[A+1][b]))}}function c(x){const y=new E;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(x),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){const x=new E;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const _=m(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(_,1-S)}v(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],_=o[x+2],S=o[x+4],T=Math.max(y,_,S),w=Math.min(y,_,S);T>.9&&w<.1&&(y<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function v(){const x=new E,y=new E,_=new E,S=new E,T=new et,w=new et,A=new et;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),T.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),S.copy(x).add(y).add(_).divideScalar(3);const R=m(S);g(T,b+0,x,R),g(w,b+2,y,R),g(A,b+4,_,R)}}function g(x,y,_,S){S<0&&x.x===1&&(o[y]=x.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.vertices,t.indices,t.radius,t.details)}}class Zs extends xa{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zs(t.radius,t.detail)}}class ei extends Qt{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],v=[],g=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let y=0;y<c;y++){const _=y*u-r;v.push(_,-x,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const y=x+c*p,_=x+c*(p+1),S=x+1+c*(p+1),T=x+1+c*p;f.push(y,_,T),f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.width,t.height,t.widthSegments,t.heightSegments)}}class ne extends Qt{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new E,d=new E,f=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const x=[],y=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){const T=S/e;u.x=-t*Math.cos(n+T*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(n+T*r)*Math.sin(o+y*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(T+_,1-y),x.push(c++)}h.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const y=h[p][x+1],_=h[p][x],S=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(y,_,T),(p!==i-1||l<Math.PI)&&f.push(_,S,T)}this.setIndex(f),this.setAttribute("position",new Ut(v,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Uc extends xa{constructor(t=1,e=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uc(t.radius,t.detail)}}class ee extends Qt{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],l=[],c=[],h=new E,u=new E,d=new E;for(let f=0;f<=i;f++)for(let v=0;v<=n;v++){const g=v/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(v/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=n;v++){const g=(n+1)*f+v-1,m=(n+1)*(f-1)+v-1,p=(n+1)*(f-1)+v,x=(n+1)*f+v;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nc extends Qt{constructor(t=new xd(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new E,l=new E,c=new et;let h=new E;const u=[],d=[],f=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(f,2));function g(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),x(),p()}function m(y){h=t.getPointAt(y/e,h);const _=o.normals[y],S=o.binormals[y];for(let T=0;T<=n;T++){const w=T/n*Math.PI*2,A=Math.sin(w),M=-Math.cos(w);l.x=M*_.x+A*S.x,l.y=M*_.y+A*S.y,l.z=M*_.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=n;_++){const S=(n+1)*(y-1)+(_-1),T=(n+1)*y+(_-1),w=(n+1)*y+_,A=(n+1)*(y-1)+_;v.push(S,T,A),v.push(T,w,A)}}function x(){for(let y=0;y<=e;y++)for(let _=0;_<=n;_++)c.x=y/e,c.y=_/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Nc(new R0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Fc extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=od,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hs extends Fc{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class D0 extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class L0 extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bc extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const $a=new ue,Hh=new E,Vh=new E;class yd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lc,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wh=new ue,Ar=new E,Ja=new E;class I0 extends yd{constructor(){super(new vi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ar),Ja.copy(i.position),Ja.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ja),i.updateMatrixWorld(),n.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Wh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh)}}class Md extends Bc{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new I0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zc extends pd{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class O0 extends yd{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Io extends Bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new O0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class U0 extends Bc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class N0 extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class bd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Xh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xh(){return performance.now()}const Yh=new ue;class F0{constructor(t,e,i=0,n=1/0){this.ray=new Qr(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yh),this}intersectObject(t,e=!0,i=[]){return ic(t,this,i,e),i.sort(qh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)ic(t[n],this,i,e);return i.sort(qh),i}}function qh(s,t){return s.distance-t.distance}function ic(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)ic(r[o],t,e,!0)}}class jh{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Wt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class B0 extends vs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Zh(s,t,e,i){const n=z0(i);switch(e){case td:return s*t;case id:return s*t;case nd:return s*t*2;case Sc:return s*t/n.components*n.byteLength;case wc:return s*t/n.components*n.byteLength;case sd:return s*t*2/n.components*n.byteLength;case Tc:return s*t*2/n.components*n.byteLength;case ed:return s*t*3/n.components*n.byteLength;case ki:return s*t*4/n.components*n.byteLength;case Ec:return s*t*4/n.components*n.byteLength;case Vo:case Wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Xo:case Yo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Ll:return Math.max(s,16)*Math.max(t,8)/4;case Pl:case Dl:return Math.max(s,8)*Math.max(t,8)/2;case Il:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case qo:case Kl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case rd:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function z0(s){switch(s){case gn:case $u:return{byteLength:1,components:1};case Hr:case Ju:case pn:return{byteLength:2,components:1};case Mc:case bc:return{byteLength:2,components:4};case ms:case yc:case ji:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sd(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function k0(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<u.length;f++){const v=u[d],g=u[f];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,v=u.length;f<v;f++){const g=u[f];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var G0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,H0=`#ifdef USE_ALPHAHASH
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
#endif`,V0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,K0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,zm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,km=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Km=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Tg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,nv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,av=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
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
}`,cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hv=`#define STANDARD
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
}`,uv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,dv=`#define TOON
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
}`,fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pv=`uniform float size;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_v=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:G0,alphahash_pars_fragment:H0,alphamap_fragment:V0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:Y0,aomap_fragment:q0,aomap_pars_fragment:j0,batching_pars_vertex:Z0,batching_vertex:K0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:Q0,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:im,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:lm,color_vertex:cm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:dm,displacementmap_pars_vertex:fm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:vm,colorspace_pars_fragment:_m,envmap_fragment:xm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Im,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Em,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Rm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Lm,lights_toon_fragment:Om,lights_toon_pars_fragment:Um,lights_phong_fragment:Nm,lights_phong_pars_fragment:Fm,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:km,lights_fragment_maps:Gm,lights_fragment_end:Hm,logdepthbuf_fragment:Vm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:Ym,map_fragment:qm,map_pars_fragment:jm,map_particle_fragment:Zm,map_particle_pars_fragment:Km,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ig,morphtarget_vertex:ng,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:vg,dithering_fragment:_g,dithering_pars_fragment:xg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Sg,shadowmap_vertex:wg,shadowmask_pars_fragment:Tg,skinbase_vertex:Eg,skinning_pars_vertex:Ag,skinning_vertex:Cg,skinnormal_vertex:Pg,specularmap_fragment:Rg,specularmap_pars_fragment:Dg,tonemapping_fragment:Lg,tonemapping_pars_fragment:Ig,transmission_fragment:Og,transmission_pars_fragment:Ug,uv_pars_fragment:Ng,uv_pars_vertex:Fg,uv_vertex:Bg,worldpos_vertex:zg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Hg,backgroundCube_frag:Vg,cube_vert:Wg,cube_frag:Xg,depth_vert:Yg,depth_frag:qg,distanceRGBA_vert:jg,distanceRGBA_frag:Zg,equirect_vert:Kg,equirect_frag:$g,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:tv,meshbasic_frag:ev,meshlambert_vert:iv,meshlambert_frag:nv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:ov,meshnormal_frag:av,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:_v,sprite_frag:xv},gt={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Xi={basic:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Qe([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Qe([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Qe([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Q(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Qe([gt.points,gt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Qe([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Qe([gt.common,gt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Qe([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Qe([gt.sprite,gt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Qe([gt.common,gt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Qe([gt.lights,gt.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Xi.physical={uniforms:Qe([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const Oo={r:0,b:0,g:0},jn=new bi,yv=new ue;function Mv(s,t,e,i,n,r,o){const a=new Q(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function v(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1;const S=v(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);const T=s.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){const S=v(_);S&&(S.isCubeTexture||S.mapping===va)?(h===void 0&&(h=new W(new Ge(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:rr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),jn.copy(_.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(jn)),h.material.toneMapped=ae.getTransfer(S.colorSpace)!==fe,(u!==S||d!==S.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new W(new ei(2,2),new kt({name:"BackgroundMaterial",uniforms:rr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(S.colorSpace)!==fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Oo,fd(s)),i.buffers.color.setClear(Oo.r,Oo.g,Oo.b,_,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m,dispose:x}}function bv(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,o=!1;function a(b,R,U,I,V){let k=!1;const O=u(I,U,R);r!==O&&(r=O,c(r.object)),k=f(b,I,U,V),k&&v(b,I,U,V),V!==null&&t.update(V,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(b,R,U,I),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,U){const I=U.wireframe===!0;let V=i[b.id];V===void 0&&(V={},i[b.id]=V);let k=V[R.id];k===void 0&&(k={},V[R.id]=k);let O=k[I];return O===void 0&&(O=d(l()),k[I]=O),O}function d(b){const R=[],U=[],I=[];for(let V=0;V<e;V++)R[V]=0,U[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:I,object:b,attributes:{},index:null}}function f(b,R,U,I){const V=r.attributes,k=R.attributes;let O=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){const rt=V[B];let pt=k[B];if(pt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor)),rt===void 0||rt.attribute!==pt||pt&&rt.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function v(b,R,U,I){const V={},k=R.attributes;let O=0;const G=U.getAttributes();for(const B in G)if(G[B].location>=0){let rt=k[B];rt===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor));const pt={};pt.attribute=rt,rt&&rt.data&&(pt.data=rt.data),V[B]=pt,O++}r.attributes=V,r.attributesNum=O,r.index=I}function g(){const b=r.newAttributes;for(let R=0,U=b.length;R<U;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){const U=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;U[b]=1,I[b]===0&&(s.enableVertexAttribArray(b),I[b]=1),V[b]!==R&&(s.vertexAttribDivisor(b,R),V[b]=R)}function x(){const b=r.newAttributes,R=r.enabledAttributes;for(let U=0,I=R.length;U<I;U++)R[U]!==b[U]&&(s.disableVertexAttribArray(U),R[U]=0)}function y(b,R,U,I,V,k,O){O===!0?s.vertexAttribIPointer(b,R,U,V,k):s.vertexAttribPointer(b,R,U,I,V,k)}function _(b,R,U,I){g();const V=I.attributes,k=U.getAttributes(),O=R.defaultAttributeValues;for(const G in k){const B=k[G];if(B.location>=0){let J=V[G];if(J===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const rt=J.normalized,pt=J.itemSize,Ct=t.get(J);if(Ct===void 0)continue;const Ht=Ct.buffer,Y=Ct.type,K=Ct.bytesPerElement,mt=Y===s.INT||Y===s.UNSIGNED_INT||J.gpuType===yc;if(J.isInterleavedBufferAttribute){const ot=J.data,bt=ot.stride,wt=J.offset;if(ot.isInstancedInterleavedBuffer){for(let St=0;St<B.locationSize;St++)p(B.location+St,ot.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let St=0;St<B.locationSize;St++)m(B.location+St);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let St=0;St<B.locationSize;St++)y(B.location+St,pt/B.locationSize,Y,rt,bt*K,(wt+pt/B.locationSize*St)*K,mt)}else{if(J.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot,J.meshPerAttribute);b.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let ot=0;ot<B.locationSize;ot++)y(B.location+ot,pt/B.locationSize,Y,rt,pt*K,pt/B.locationSize*ot*K,mt)}}else if(O!==void 0){const rt=O[G];if(rt!==void 0)switch(rt.length){case 2:s.vertexAttrib2fv(B.location,rt);break;case 3:s.vertexAttrib3fv(B.location,rt);break;case 4:s.vertexAttrib4fv(B.location,rt);break;default:s.vertexAttrib1fv(B.location,rt)}}}}x()}function S(){A();for(const b in i){const R=i[b];for(const U in R){const I=R[U];for(const V in I)h(I[V].object),delete I[V];delete R[U]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const U in R){const I=R[U];for(const V in I)h(I[V].object),delete I[V];delete R[U]}delete i[b.id]}function w(b){for(const R in i){const U=i[R];if(U[b.id]===void 0)continue;const I=U[b.id];for(const V in I)h(I[V].object),delete I[V];delete U[b.id]}}function A(){M(),o=!0,r!==n&&(r=n,c(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Sv(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let v=0;v<u;v++)f+=h[v];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function wv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(w){return!(w!==ki&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==gn&&i.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ji&&!A)}function l(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=v>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:T}}function Tv(s){const t=this;let e=null,i=0,n=!1,r=!1;const o=new An,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||v===null||v.length===0||r&&!m)r?h(null):c();else{const x=r?0:i,y=x*4;let _=p.clippingState||null;l.value=_,_=h(v,d,y,f);for(let S=0;S!==y;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,v){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=l.value,v!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ev(s){let t=new WeakMap;function e(o,a){return a===Tl?o.mapping=tr:a===El&&(o.mapping=er),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Tl||a===El)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new o0(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Vs=4,Kh=[.125,.215,.35,.446,.526,.582],ss=20,Qa=new zc,$h=new Q;let tl=null,el=0,il=0,nl=!1;const ts=(1+Math.sqrt(5))/2,zs=1/ts,Jh=[new E(-ts,zs,0),new E(ts,zs,0),new E(-zs,0,ts),new E(zs,0,ts),new E(0,ts,-zs),new E(0,ts,zs),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)],Av=new E;class ra{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){const{size:o=256,position:a=Av}=r;tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(tl,el,il),this._renderer.xr.enabled=nl,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===tr||t.mapping===er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),tl=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:pn,format:ki,colorSpace:sr,depthBuffer:!1},n=Qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cv(r)),this._blurMaterial=Pv(r,t,e)}return n}_compileMaterial(t){const e=new W(this._lodPlanes[0],t);this._renderer.compile(e,Qa)}_sceneToCubeUV(t,e,i,n,r){const l=new vi(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor($h),u.toneMapping=In,u.autoClear=!1;const v=new ti({name:"PMREM.Background",side:ii,depthWrite:!1,depthTest:!1}),g=new W(new Ge,v);let m=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,m=!0):(v.color.copy($h),m=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const _=this._cubeSize;Uo(n,y*_,x>2?_:0,_,_),u.setRenderTarget(n),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===tr||t.mapping===er;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tu());const r=n?this._cubemapMaterial:this._equirectMaterial,o=new W(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Uo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Qa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(n-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new W(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ss-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);const p=[];let x=0;for(let w=0;w<ss;++w){const A=w/g,M=Math.exp(-A*A/2);p.push(M),w===0?x+=M:w<m&&(x+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:y}=this;d.dTheta.value=v,d.mipInt.value=y-i;const _=this._sizeLods[n],S=3*_*(n>y-Vs?n-y+Vs:0),T=4*(this._cubeSize-_);Uo(e,S,T,3*_,2*_),l.setRenderTarget(e),l.render(u,Qa)}}function Cv(s){const t=[],e=[],i=[];let n=s;const r=s-Vs+1+Kh.length;for(let o=0;o<r;o++){const a=Math.pow(2,n);e.push(a);let l=1/a;o>s-Vs?l=Kh[o-s+Vs-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,v=6,g=3,m=2,p=1,x=new Float32Array(g*v*f),y=new Float32Array(m*v*f),_=new Float32Array(p*v*f);for(let T=0;T<f;T++){const w=T%3*2/3-1,A=T>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(M,g*v*T),y.set(d,m*v*T);const b=[T,T,T,T,T,T];_.set(b,p*v*T)}const S=new Qt;S.setAttribute("position",new At(x,g)),S.setAttribute("uv",new At(y,m)),S.setAttribute("faceIndex",new At(_,p)),t.push(S),n>Vs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qh(s,t,e){const i=new Gi(s,t,e);return i.texture.mapping=va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uo(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Pv(s,t,e){const i=new Float32Array(ss),n=new E(0,1,0);return new kt({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function tu(){return new kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function eu(){return new kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fn,depthTest:!1,depthWrite:!1})}function kc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Rv(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Tl||l===El,h=l===tr||l===er;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ra(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ra(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dv(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Qn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Lv(s,t,e,i){const n={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete n[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,v=u.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let y=0,_=x.length;y<_;y+=3){const S=x[y+0],T=x[y+1],w=x[y+2];d.push(S,T,T,w,w,S)}}else if(v!==void 0){const x=v.array;g=v.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const S=y+0,T=y+1,w=y+2;d.push(S,T,T,w,w,S)}}else return;const m=new(ld(d)?dd:ud)(d,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Iv(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,v){v!==0&&(s.drawElementsInstanced(i,f,r,d*o,v),e.update(f,i,v))}function h(d,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=f[p];e.update(m,i,1)}function u(d,f,v,g){if(v===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,g,0,v);let p=0;for(let x=0;x<v;x++)p+=f[x]*g[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ov(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Uv(s,t,e){const i=new WeakMap,n=new ge;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let S=a.attributes.position.count*_,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const w=new Float32Array(S*T*4*u),A=new cd(w,S,T,u);A.type=ji,A.needsUpdate=!0;const M=_*4;for(let R=0;R<u;R++){const U=p[R],I=x[R],V=y[R],k=S*T*4*R;for(let O=0;O<U.count;O++){const G=O*M;v===!0&&(n.fromBufferAttribute(U,O),w[k+G+0]=n.x,w[k+G+1]=n.y,w[k+G+2]=n.z,w[k+G+3]=0),g===!0&&(n.fromBufferAttribute(I,O),w[k+G+4]=n.x,w[k+G+5]=n.y,w[k+G+6]=n.z,w[k+G+7]=0),m===!0&&(n.fromBufferAttribute(V,O),w[k+G+8]=n.x,w[k+G+9]=n.y,w[k+G+10]=n.z,w[k+G+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:A,size:new et(S,T)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let v=0;for(let m=0;m<c.length;m++)v+=c[m];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Nv(s,t,e,i){let n=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function o(){n=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const wd=new ni,iu=new vd(1,1),Td=new cd,Ed=new Wp,Ad=new md,nu=[],su=[],ru=new Float32Array(16),ou=new Float32Array(9),au=new Float32Array(4);function fr(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=nu[n];if(r===void 0&&(r=new Float32Array(n),nu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function ya(s,t){let e=su[t];e===void 0&&(e=new Int32Array(t),su[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Fv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Bv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function zv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function kv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function Gv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;au.set(i),s.uniformMatrix2fv(this.addr,!1,au),ze(e,i)}}function Hv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;ou.set(i),s.uniformMatrix3fv(this.addr,!1,ou),ze(e,i)}}function Vv(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,i))return;ru.set(i),s.uniformMatrix4fv(this.addr,!1,ru),ze(e,i)}}function Wv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Xv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function Yv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function qv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function jv(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function Kv(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function $v(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function Jv(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(iu.compareFunction=ad,r=iu):r=wd,e.setTexture2D(t||r,n)}function Qv(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Ed,n)}function t_(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ad,n)}function e_(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Td,n)}function i_(s){switch(s){case 5126:return Fv;case 35664:return Bv;case 35665:return zv;case 35666:return kv;case 35674:return Gv;case 35675:return Hv;case 35676:return Vv;case 5124:case 35670:return Wv;case 35667:case 35671:return Xv;case 35668:case 35672:return Yv;case 35669:case 35673:return qv;case 5125:return jv;case 36294:return Zv;case 36295:return Kv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(s,t){s.uniform1fv(this.addr,t)}function s_(s,t){const e=fr(t,this.size,2);s.uniform2fv(this.addr,e)}function r_(s,t){const e=fr(t,this.size,3);s.uniform3fv(this.addr,e)}function o_(s,t){const e=fr(t,this.size,4);s.uniform4fv(this.addr,e)}function a_(s,t){const e=fr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function l_(s,t){const e=fr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function c_(s,t){const e=fr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function h_(s,t){s.uniform1iv(this.addr,t)}function u_(s,t){s.uniform2iv(this.addr,t)}function d_(s,t){s.uniform3iv(this.addr,t)}function f_(s,t){s.uniform4iv(this.addr,t)}function p_(s,t){s.uniform1uiv(this.addr,t)}function m_(s,t){s.uniform2uiv(this.addr,t)}function g_(s,t){s.uniform3uiv(this.addr,t)}function v_(s,t){s.uniform4uiv(this.addr,t)}function __(s,t,e){const i=this.cache,n=t.length,r=ya(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||wd,r[o])}function x_(s,t,e){const i=this.cache,n=t.length,r=ya(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Ed,r[o])}function y_(s,t,e){const i=this.cache,n=t.length,r=ya(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Ad,r[o])}function M_(s,t,e){const i=this.cache,n=t.length,r=ya(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ze(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Td,r[o])}function b_(s){switch(s){case 5126:return n_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}class S_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}}class w_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}}class T_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.setValue(t,e[a.id],i)}}}const sl=/(\w+)(\])?(\[|\.)?/g;function lu(s,t){s.seq.push(t),s.map[t.id]=t}function E_(s,t,e){const i=s.name,n=i.length;for(sl.lastIndex=0;;){const r=sl.exec(i),o=sl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){lu(e,c===void 0?new S_(a,s,t):new w_(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new T_(a),lu(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);E_(r,o,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function cu(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const A_=37297;let C_=0;function P_(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const hu=new Xt;function R_(s){ae._getMatrix(hu,ae.workingColorSpace,s);const t=`mat3( ${hu.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Qo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uu(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+P_(s.getShaderSource(t),o)}else return n}function D_(s,t){const e=R_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function L_(s,t){let e;switch(t){case ip:e="Linear";break;case np:e="Reinhard";break;case sp:e="Cineon";break;case Zu:e="ACESFilmic";break;case op:e="AgX";break;case ap:e="Neutral";break;case rp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const No=new E;function I_(){ae.getLuminanceCoefficients(No);const s=No.x.toFixed(4),t=No.y.toFixed(4),e=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function U_(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N_(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Dr(s){return s!==""}function du(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function nc(s){return s.replace(F_,z_)}const B_=new Map;function z_(s,t){let e=Yt[t];if(e===void 0){const i=B_.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return nc(e)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pu(s){return s.replace(k_,G_)}function G_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function mu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function V_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case tr:case er:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function W_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case er:t="ENVMAP_MODE_REFRACTION";break}return t}function X_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ju:t="ENVMAP_BLENDING_MULTIPLY";break;case tp:t="ENVMAP_BLENDING_MIX";break;case ep:t="ENVMAP_BLENDING_ADD";break}return t}function Y_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function q_(s,t,e,i){const n=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=H_(e),c=V_(e),h=W_(e),u=X_(e),d=Y_(e),f=O_(e),v=U_(r),g=n.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==In?"#define TONE_MAPPING":"",e.toneMapping!==In?Yt.tonemapping_pars_fragment:"",e.toneMapping!==In?L_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,D_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=nc(o),o=du(o,e),o=fu(o,e),a=nc(a),a=du(a,e),a=fu(a,e),o=pu(o),a=pu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,_=x+p+a,S=cu(n,n.VERTEX_SHADER,y),T=cu(n,n.FRAGMENT_SHADER,_);n.attachShader(g,S),n.attachShader(g,T),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function w(R){if(s.debug.checkShaderErrors){const U=n.getProgramInfoLog(g).trim(),I=n.getShaderInfoLog(S).trim(),V=n.getShaderInfoLog(T).trim();let k=!0,O=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,S,T);else{const G=uu(n,S,"vertex"),B=uu(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+G+`
`+B)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||V==="")&&(O=!1);O&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:V,prefix:p}})}n.deleteShader(S),n.deleteShader(T),A=new jo(n,g),M=N_(n,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=n.getProgramParameter(g,A_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}let j_=0;class Z_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new K_(t),e.set(t,i)),i}}class K_{constructor(t){this.id=j_++,this.code=t,this.usedTimes=0}}function $_(s,t,e,i,n,r,o){const a=new Pc,l=new Z_,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,U,I){const V=U.fog,k=I.geometry,O=M.isMeshStandardMaterial?U.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),B=G&&G.mapping===va?G.image.height:null,J=v[M.type];M.precision!==null&&(f=n.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=rt!==void 0?rt.length:0;let Ct=0;k.morphAttributes.position!==void 0&&(Ct=1),k.morphAttributes.normal!==void 0&&(Ct=2),k.morphAttributes.color!==void 0&&(Ct=3);let Ht,Y,K,mt;if(J){const Kt=Xi[J];Ht=Kt.vertexShader,Y=Kt.fragmentShader}else Ht=M.vertexShader,Y=M.fragmentShader,l.update(M),K=l.getVertexShaderID(M),mt=l.getFragmentShaderID(M);const ot=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),wt=I.isInstancedMesh===!0,St=I.isBatchedMesh===!0,te=!!M.map,jt=!!M.matcap,Gt=!!G,L=!!M.aoMap,ve=!!M.lightMap,Et=!!M.bumpMap,Pt=!!M.normalMap,_t=!!M.displacementMap,$t=!!M.emissiveMap,Tt=!!M.metalnessMap,D=!!M.roughnessMap,C=M.anisotropy>0,H=M.clearcoat>0,tt=M.dispersion>0,st=M.iridescence>0,$=M.sheen>0,ut=M.transmission>0,ht=C&&!!M.anisotropyMap,yt=H&&!!M.clearcoatMap,It=H&&!!M.clearcoatNormalMap,lt=H&&!!M.clearcoatRoughnessMap,dt=st&&!!M.iridescenceMap,Ot=st&&!!M.iridescenceThicknessMap,Nt=$&&!!M.sheenColorMap,Mt=$&&!!M.sheenRoughnessMap,Zt=!!M.specularMap,Vt=!!M.specularColorMap,de=!!M.specularIntensityMap,N=ut&&!!M.transmissionMap,ft=ut&&!!M.thicknessMap,Z=!!M.gradientMap,nt=!!M.alphaMap,xt=M.alphaTest>0,vt=!!M.alphaHash,zt=!!M.extensions;let xe=In;M.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(xe=s.toneMapping);const Ae={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Ht,fragmentShader:Y,defines:M.defines,customVertexShaderID:K,customFragmentShaderID:mt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:St,batchingColor:St&&I._colorsTexture!==null,instancing:wt,instancingColor:wt&&I.instanceColor!==null,instancingMorph:wt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:sr,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:jt,envMap:Gt,envMapMode:Gt&&G.mapping,envMapCubeUVHeight:B,aoMap:L,lightMap:ve,bumpMap:Et,normalMap:Pt,displacementMap:d&&_t,emissiveMap:$t,normalMapObjectSpace:Pt&&M.normalMapType===up,normalMapTangentSpace:Pt&&M.normalMapType===od,metalnessMap:Tt,roughnessMap:D,anisotropy:C,anisotropyMap:ht,clearcoat:H,clearcoatMap:yt,clearcoatNormalMap:It,clearcoatRoughnessMap:lt,dispersion:tt,iridescence:st,iridescenceMap:dt,iridescenceThicknessMap:Ot,sheen:$,sheenColorMap:Nt,sheenRoughnessMap:Mt,specularMap:Zt,specularColorMap:Vt,specularIntensityMap:de,transmission:ut,transmissionMap:N,thicknessMap:ft,gradientMap:Z,opaque:M.transparent===!1&&M.blending===cs&&M.alphaToCoverage===!1,alphaMap:nt,alphaTest:xt,alphaHash:vt,combine:M.combine,mapUv:te&&g(M.map.channel),aoMapUv:L&&g(M.aoMap.channel),lightMapUv:ve&&g(M.lightMap.channel),bumpMapUv:Et&&g(M.bumpMap.channel),normalMapUv:Pt&&g(M.normalMap.channel),displacementMapUv:_t&&g(M.displacementMap.channel),emissiveMapUv:$t&&g(M.emissiveMap.channel),metalnessMapUv:Tt&&g(M.metalnessMap.channel),roughnessMapUv:D&&g(M.roughnessMap.channel),anisotropyMapUv:ht&&g(M.anisotropyMap.channel),clearcoatMapUv:yt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:It&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(M.sheenRoughnessMap.channel),specularMapUv:Zt&&g(M.specularMap.channel),specularColorMapUv:Vt&&g(M.specularColorMap.channel),specularIntensityMapUv:de&&g(M.specularIntensityMap.channel),transmissionMapUv:N&&g(M.transmissionMap.channel),thicknessMapUv:ft&&g(M.thicknessMap.channel),alphaMapUv:nt&&g(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pt||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(te||nt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:I.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&ae.getTransfer(M.map.colorSpace)===fe,decodeVideoTextureEmissive:$t&&M.emissiveMap.isVideoTexture===!0&&ae.getTransfer(M.emissiveMap.colorSpace)===fe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===ii,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){const b=v[M.type];let R;if(b){const U=Xi[b];R=ia.clone(U.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let U=0,I=h.length;U<I;U++){const V=h[U];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new q_(s,b,M,r),h.push(R)),R}function T(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:w,programs:h,dispose:A}}function J_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Q_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function gu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vu(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,v,g,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,v,g,m){const p=o(u,d,f,v,g,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Q_),i.length>1&&i.sort(d||gu),n.length>1&&n.sort(d||gu)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:l,finish:h,sort:c}}function tx(){let s=new WeakMap;function t(i,n){const r=s.get(i);let o;return r===void 0?(o=new vu,s.set(i,[o])):n>=r.length?(o=new vu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ex(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new Q};break;case"SpotLight":e={position:new E,direction:new E,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function ix(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let nx=0;function sx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rx(s){const t=new ex,e=ix(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);const n=new E,r=new ue,o=new ue;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,v=0,g=0,m=0,p=0,x=0,y=0,_=0,S=0,T=0,w=0;c.sort(sx);for(let M=0,b=c.length;M<b;M++){const R=c[M],U=R.color,I=R.intensity,V=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=U.r*I,u+=U.g*I,d+=U.b*I;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],I);w++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=k,i.directionalShadowMatrix[f]=R.shadow.matrix,x++}i.directional[f]=O,f++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(U).multiplyScalar(I),O.distance=V,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[g]=O;const G=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,G.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[g]=G.matrix,R.castShadow){const B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=k,_++}g++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(U).multiplyScalar(I),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=O,m++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const G=R.shadow,B=e.get(R);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,i.pointShadow[v]=B,i.pointShadowMap[v]=k,i.pointShadowMatrix[v]=R.shadow.matrix,y++}i.point[v]=O,v++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(I),O.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==f||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==w)&&(i.directional.length=f,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+S-T,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=w,A.directionalLength=f,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=w,i.version=nx++)}function l(c,h){let u=0,d=0,f=0,v=0,g=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function _u(s){const t=new rx(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ox(s){let t=new WeakMap;function e(n,r=0){const o=t.get(n);let a;return o===void 0?(a=new _u(s),t.set(n,[a])):r>=o.length?(a=new _u(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cx(s,t,e){let i=new Lc;const n=new et,r=new et,o=new ge,a=new D0({depthPacking:hp}),l=new L0,c={},h=e.maxTextureSize,u={[Nn]:ii,[ii]:Nn,[Pe]:Pe},d=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:ax,fragmentShader:lx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const v=new Qt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new W(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qu;let p=this.type;this.render=function(T,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),U=s.state;U.setBlending(fn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==cn&&this.type===cn,V=p===cn&&this.type!==cn;for(let k=0,O=T.length;k<O;k++){const G=T[k],B=G.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);const J=B.getFrameExtents();if(n.multiply(J),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/J.x),n.x=r.x*J.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/J.y),n.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||I===!0||V===!0){const pt=this.type!==cn?{minFilter:Mi,magFilter:Mi}:{};B.map!==null&&B.map.dispose(),B.map=new Gi(n.x,n.y,pt),B.map.texture.name=G.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const rt=B.getViewportCount();for(let pt=0;pt<rt;pt++){const Ct=B.getViewport(pt);o.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),U.viewport(o),B.updateMatrices(G,pt),i=B.getFrustum(),_(w,A,B.camera,G,this.type)}B.isPointLightShadow!==!0&&this.type===cn&&x(B,A),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,R)};function x(T,w){const A=t.update(g);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gi(n.x,n.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(w,null,A,d,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(w,null,A,f,g,null)}function y(T,w,A,M){let b=null;const R=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const U=b.uuid,I=w.uuid;let V=c[U];V===void 0&&(V={},c[U]=V);let k=V[I];k===void 0&&(k=b.clone(),V[I]=k,w.addEventListener("dispose",S)),b=k}if(b.visible=w.visible,b.wireframe=w.wireframe,M===cn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=s.properties.get(b);U.light=A}return b}function _(T,w,A,M,b){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===cn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);const I=t.update(T),V=T.material;if(Array.isArray(V)){const k=I.groups;for(let O=0,G=k.length;O<G;O++){const B=k[O],J=V[B.materialIndex];if(J&&J.visible){const rt=y(T,J,M,b);T.onBeforeShadow(s,T,w,A,I,rt,B),s.renderBufferDirect(A,null,I,rt,T,B),T.onAfterShadow(s,T,w,A,I,rt,B)}}}else if(V.visible){const k=y(T,V,M,b);T.onBeforeShadow(s,T,w,A,I,k,null),s.renderBufferDirect(A,null,I,k,T,null),T.onAfterShadow(s,T,w,A,I,k,null)}}const U=T.children;for(let I=0,V=U.length;I<V;I++)_(U[I],w,A,M,b)}function S(T){T.target.removeEventListener("dispose",S);for(const A in c){const M=c[A],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const hx={[_l]:xl,[yl]:Sl,[Ml]:wl,[Qs]:bl,[xl]:_l,[Sl]:yl,[wl]:Ml,[bl]:Qs};function ux(s,t){function e(){let N=!1;const ft=new ge;let Z=null;const nt=new ge(0,0,0,0);return{setMask:function(xt){Z!==xt&&!N&&(s.colorMask(xt,xt,xt,xt),Z=xt)},setLocked:function(xt){N=xt},setClear:function(xt,vt,zt,xe,Ae){Ae===!0&&(xt*=xe,vt*=xe,zt*=xe),ft.set(xt,vt,zt,xe),nt.equals(ft)===!1&&(s.clearColor(xt,vt,zt,xe),nt.copy(ft))},reset:function(){N=!1,Z=null,nt.set(-1,0,0,0)}}}function i(){let N=!1,ft=!1,Z=null,nt=null,xt=null;return{setReversed:function(vt){if(ft!==vt){const zt=t.get("EXT_clip_control");ft?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const xe=xt;xt=null,this.setClear(xe)}ft=vt},getReversed:function(){return ft},setTest:function(vt){vt?ot(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(vt){Z!==vt&&!N&&(s.depthMask(vt),Z=vt)},setFunc:function(vt){if(ft&&(vt=hx[vt]),nt!==vt){switch(vt){case _l:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case yl:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Ml:s.depthFunc(s.EQUAL);break;case bl:s.depthFunc(s.GEQUAL);break;case Sl:s.depthFunc(s.GREATER);break;case wl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=vt}},setLocked:function(vt){N=vt},setClear:function(vt){xt!==vt&&(ft&&(vt=1-vt),s.clearDepth(vt),xt=vt)},reset:function(){N=!1,Z=null,nt=null,xt=null,ft=!1}}}function n(){let N=!1,ft=null,Z=null,nt=null,xt=null,vt=null,zt=null,xe=null,Ae=null;return{setTest:function(Kt){N||(Kt?ot(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Kt){ft!==Kt&&!N&&(s.stencilMask(Kt),ft=Kt)},setFunc:function(Kt,si,Ei){(Z!==Kt||nt!==si||xt!==Ei)&&(s.stencilFunc(Kt,si,Ei),Z=Kt,nt=si,xt=Ei)},setOp:function(Kt,si,Ei){(vt!==Kt||zt!==si||xe!==Ei)&&(s.stencilOp(Kt,si,Ei),vt=Kt,zt=si,xe=Ei)},setLocked:function(Kt){N=Kt},setClear:function(Kt){Ae!==Kt&&(s.clearStencil(Kt),Ae=Kt)},reset:function(){N=!1,ft=null,Z=null,nt=null,xt=null,vt=null,zt=null,xe=null,Ae=null}}}const r=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,_=null,S=null,T=null,w=new Q(0,0,0),A=0,M=!1,b=null,R=null,U=null,I=null,V=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,G=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=G>=1):B.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=G>=2);let J=null,rt={};const pt=s.getParameter(s.SCISSOR_BOX),Ct=s.getParameter(s.VIEWPORT),Ht=new ge().fromArray(pt),Y=new ge().fromArray(Ct);function K(N,ft,Z,nt){const xt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(N,vt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<Z;zt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(ft+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return vt}const mt={};mt[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(s.DEPTH_TEST),o.setFunc(Qs),Et(!1),Pt(lh),ot(s.CULL_FACE),L(fn);function ot(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function bt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function wt(N,ft){return u[N]!==ft?(s.bindFramebuffer(N,ft),u[N]=ft,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ft),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function St(N,ft){let Z=f,nt=!1;if(N){Z=d.get(ft),Z===void 0&&(Z=[],d.set(ft,Z));const xt=N.textures;if(Z.length!==xt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,zt=xt.length;vt<zt;vt++)Z[vt]=s.COLOR_ATTACHMENT0+vt;Z.length=xt.length,nt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,nt=!0);nt&&s.drawBuffers(Z)}function te(N){return v!==N?(s.useProgram(N),v=N,!0):!1}const jt={[ns]:s.FUNC_ADD,[Ff]:s.FUNC_SUBTRACT,[Bf]:s.FUNC_REVERSE_SUBTRACT};jt[zf]=s.MIN,jt[kf]=s.MAX;const Gt={[Gf]:s.ZERO,[Hf]:s.ONE,[Vf]:s.SRC_COLOR,[gl]:s.SRC_ALPHA,[Zf]:s.SRC_ALPHA_SATURATE,[qf]:s.DST_COLOR,[Xf]:s.DST_ALPHA,[Wf]:s.ONE_MINUS_SRC_COLOR,[vl]:s.ONE_MINUS_SRC_ALPHA,[jf]:s.ONE_MINUS_DST_COLOR,[Yf]:s.ONE_MINUS_DST_ALPHA,[Kf]:s.CONSTANT_COLOR,[$f]:s.ONE_MINUS_CONSTANT_COLOR,[Jf]:s.CONSTANT_ALPHA,[Qf]:s.ONE_MINUS_CONSTANT_ALPHA};function L(N,ft,Z,nt,xt,vt,zt,xe,Ae,Kt){if(N===fn){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(ot(s.BLEND),g=!0),N!==Nf){if(N!==m||Kt!==M){if((p!==ns||_!==ns)&&(s.blendEquation(s.FUNC_ADD),p=ns,_=ns),Kt)switch(N){case cs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case he:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case cs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case he:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case hh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,y=null,S=null,T=null,w.set(0,0,0),A=0,m=N,M=Kt}return}xt=xt||ft,vt=vt||Z,zt=zt||nt,(ft!==p||xt!==_)&&(s.blendEquationSeparate(jt[ft],jt[xt]),p=ft,_=xt),(Z!==x||nt!==y||vt!==S||zt!==T)&&(s.blendFuncSeparate(Gt[Z],Gt[nt],Gt[vt],Gt[zt]),x=Z,y=nt,S=vt,T=zt),(xe.equals(w)===!1||Ae!==A)&&(s.blendColor(xe.r,xe.g,xe.b,Ae),w.copy(xe),A=Ae),m=N,M=!1}function ve(N,ft){N.side===Pe?bt(s.CULL_FACE):ot(s.CULL_FACE);let Z=N.side===ii;ft&&(Z=!Z),Et(Z),N.blending===cs&&N.transparent===!1?L(fn):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const nt=N.stencilWrite;a.setTest(nt),nt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),$t(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Et(N){b!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),b=N)}function Pt(N){N!==If?(ot(s.CULL_FACE),N!==R&&(N===lh?s.cullFace(s.BACK):N===Of?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),R=N}function _t(N){N!==U&&(O&&s.lineWidth(N),U=N)}function $t(N,ft,Z){N?(ot(s.POLYGON_OFFSET_FILL),(I!==ft||V!==Z)&&(s.polygonOffset(ft,Z),I=ft,V=Z)):bt(s.POLYGON_OFFSET_FILL)}function Tt(N){N?ot(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function D(N){N===void 0&&(N=s.TEXTURE0+k-1),J!==N&&(s.activeTexture(N),J=N)}function C(N,ft,Z){Z===void 0&&(J===null?Z=s.TEXTURE0+k-1:Z=J);let nt=rt[Z];nt===void 0&&(nt={type:void 0,texture:void 0},rt[Z]=nt),(nt.type!==N||nt.texture!==ft)&&(J!==Z&&(s.activeTexture(Z),J=Z),s.bindTexture(N,ft||mt[N]),nt.type=N,nt.texture=ft)}function H(){const N=rt[J];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function It(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function lt(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(N){Ht.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Ht.copy(N))}function Mt(N){Y.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Zt(N,ft){let Z=c.get(ft);Z===void 0&&(Z=new WeakMap,c.set(ft,Z));let nt=Z.get(N);nt===void 0&&(nt=s.getUniformBlockIndex(ft,N.name),Z.set(N,nt))}function Vt(N,ft){const nt=c.get(ft).get(N);l.get(ft)!==nt&&(s.uniformBlockBinding(ft,nt,N.__bindingPointIndex),l.set(ft,nt))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,rt={},u={},d=new WeakMap,f=[],v=null,g=!1,m=null,p=null,x=null,y=null,_=null,S=null,T=null,w=new Q(0,0,0),A=0,M=!1,b=null,R=null,U=null,I=null,V=null,Ht.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:bt,bindFramebuffer:wt,drawBuffers:St,useProgram:te,setBlending:L,setMaterial:ve,setFlipSided:Et,setCullFace:Pt,setLineWidth:_t,setPolygonOffset:$t,setScissorTest:Tt,activeTexture:D,bindTexture:C,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:dt,texImage3D:Ot,updateUBOMapping:Zt,uniformBlockBinding:Vt,texStorage2D:It,texStorage3D:lt,texSubImage2D:$,texSubImage3D:ut,compressedTexSubImage2D:ht,compressedTexSubImage3D:yt,scissor:Nt,viewport:Mt,reset:de}}function dx(s,t,e,i,n,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,C){return f?new OffscreenCanvas(D,C):ea("canvas")}function g(D,C,H){let tt=1;const st=Tt(D);if((st.width>H||st.height>H)&&(tt=H/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const $=Math.floor(tt*st.width),ut=Math.floor(tt*st.height);u===void 0&&(u=v($,ut));const ht=C?v($,ut):u;return ht.width=$,ht.height=ut,ht.getContext("2d").drawImage(D,0,0,$,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+$+"x"+ut+")."),ht}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){s.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(D,C,H,tt,st=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=C;if(C===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8)),C===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),C===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8)),C===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),C===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),C===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),C===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),C===s.RGBA){const ut=st?Qo:ae.getTransfer(tt);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=ut===fe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(D,C){let H;return D?C===null||C===ms||C===ir?H=s.DEPTH24_STENCIL8:C===ji?H=s.DEPTH32F_STENCIL8:C===Hr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ms||C===ir?H=s.DEPTH_COMPONENT24:C===ji?H=s.DEPTH_COMPONENT32F:C===Hr&&(H=s.DEPTH_COMPONENT16),H}function S(D,C){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mi&&D.minFilter!==qi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function T(D){const C=D.target;C.removeEventListener("dispose",T),A(C),C.isVideoTexture&&h.delete(C)}function w(D){const C=D.target;C.removeEventListener("dispose",w),b(C)}function A(D){const C=i.get(D);if(C.__webglInit===void 0)return;const H=D.source,tt=d.get(H);if(tt){const st=tt[C.__cacheKey];st.usedTimes--,st.usedTimes===0&&M(D),Object.keys(tt).length===0&&d.delete(H)}i.remove(D)}function M(D){const C=i.get(D);s.deleteTexture(C.__webglTexture);const H=D.source,tt=d.get(H);delete tt[C.__cacheKey],o.memory.textures--}function b(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(C.__webglFramebuffer[tt]))for(let st=0;st<C.__webglFramebuffer[tt].length;st++)s.deleteFramebuffer(C.__webglFramebuffer[tt][st]);else s.deleteFramebuffer(C.__webglFramebuffer[tt]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[tt])}else{if(Array.isArray(C.__webglFramebuffer))for(let tt=0;tt<C.__webglFramebuffer.length;tt++)s.deleteFramebuffer(C.__webglFramebuffer[tt]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let tt=0;tt<C.__webglColorRenderbuffer.length;tt++)C.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[tt]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const H=D.textures;for(let tt=0,st=H.length;tt<st;tt++){const $=i.get(H[tt]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[tt])}i.remove(D)}let R=0;function U(){R=0}function I(){const D=R;return D>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+n.maxTextures),R+=1,D}function V(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function k(D,C){const H=i.get(D);if(D.isVideoTexture&&_t(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const tt=D.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,D,C);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+C)}function O(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){Y(H,D,C);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+C)}function G(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){Y(H,D,C);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+C)}function B(D,C){const H=i.get(D);if(D.version>0&&H.__version!==D.version){K(H,D,C);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+C)}const J={[Al]:s.REPEAT,[os]:s.CLAMP_TO_EDGE,[Cl]:s.MIRRORED_REPEAT},rt={[Mi]:s.NEAREST,[lp]:s.NEAREST_MIPMAP_NEAREST,[lo]:s.NEAREST_MIPMAP_LINEAR,[qi]:s.LINEAR,[Ta]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},pt={[dp]:s.NEVER,[_p]:s.ALWAYS,[fp]:s.LESS,[ad]:s.LEQUAL,[pp]:s.EQUAL,[vp]:s.GEQUAL,[mp]:s.GREATER,[gp]:s.NOTEQUAL};function Ct(D,C){if(C.type===ji&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===qi||C.magFilter===Ta||C.magFilter===lo||C.magFilter===as||C.minFilter===qi||C.minFilter===Ta||C.minFilter===lo||C.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,J[C.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,J[C.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,J[C.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,rt[C.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,rt[C.minFilter]),C.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,pt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Mi||C.minFilter!==lo&&C.minFilter!==as||C.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,n.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Ht(D,C){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",T));const tt=C.source;let st=d.get(tt);st===void 0&&(st={},d.set(tt,st));const $=V(C);if($!==D.__cacheKey){st[$]===void 0&&(st[$]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[$].usedTimes++;const ut=st[D.__cacheKey];ut!==void 0&&(st[D.__cacheKey].usedTimes--,ut.usedTimes===0&&M(C)),D.__cacheKey=$,D.__webglTexture=st[$].texture}return H}function Y(D,C,H){let tt=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(tt=s.TEXTURE_3D);const st=Ht(D,C),$=C.source;e.bindTexture(tt,D.__webglTexture,s.TEXTURE0+H);const ut=i.get($);if($.version!==ut.__version||st===!0){e.activeTexture(s.TEXTURE0+H);const ht=ae.getPrimaries(ae.workingColorSpace),yt=C.colorSpace===Cn?null:ae.getPrimaries(C.colorSpace),It=C.colorSpace===Cn||ht===yt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let lt=g(C.image,!1,n.maxTextureSize);lt=$t(C,lt);const dt=r.convert(C.format,C.colorSpace),Ot=r.convert(C.type);let Nt=y(C.internalFormat,dt,Ot,C.colorSpace,C.isVideoTexture);Ct(tt,C);let Mt;const Zt=C.mipmaps,Vt=C.isVideoTexture!==!0,de=ut.__version===void 0||st===!0,N=$.dataReady,ft=S(C,lt);if(C.isDepthTexture)Nt=_(C.format===nr,C.type),de&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Nt,lt.width,lt.height,0,dt,Ot,null));else if(C.isDataTexture)if(Zt.length>0){Vt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Nt,Zt[0].width,Zt[0].height);for(let Z=0,nt=Zt.length;Z<nt;Z++)Mt=Zt[Z],Vt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,Ot,Mt.data):e.texImage2D(s.TEXTURE_2D,Z,Nt,Mt.width,Mt.height,0,dt,Ot,Mt.data);C.generateMipmaps=!1}else Vt?(de&&e.texStorage2D(s.TEXTURE_2D,ft,Nt,lt.width,lt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,dt,Ot,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,lt.width,lt.height,0,dt,Ot,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Vt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Nt,Zt[0].width,Zt[0].height,lt.depth);for(let Z=0,nt=Zt.length;Z<nt;Z++)if(Mt=Zt[Z],C.format!==ki)if(dt!==null)if(Vt){if(N)if(C.layerUpdates.size>0){const xt=Zh(Mt.width,Mt.height,C.format,C.type);for(const vt of C.layerUpdates){const zt=Mt.data.subarray(vt*xt/Mt.data.BYTES_PER_ELEMENT,(vt+1)*xt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,vt,Mt.width,Mt.height,1,dt,zt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,lt.depth,dt,Mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Nt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,lt.depth,dt,Ot,Mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Nt,Mt.width,Mt.height,lt.depth,0,dt,Ot,Mt.data)}else{Vt&&de&&e.texStorage2D(s.TEXTURE_2D,ft,Nt,Zt[0].width,Zt[0].height);for(let Z=0,nt=Zt.length;Z<nt;Z++)Mt=Zt[Z],C.format!==ki?dt!==null?Vt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,Mt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,dt,Ot,Mt.data):e.texImage2D(s.TEXTURE_2D,Z,Nt,Mt.width,Mt.height,0,dt,Ot,Mt.data)}else if(C.isDataArrayTexture)if(Vt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Nt,lt.width,lt.height,lt.depth),N)if(C.layerUpdates.size>0){const Z=Zh(lt.width,lt.height,C.format,C.type);for(const nt of C.layerUpdates){const xt=lt.data.subarray(nt*Z/lt.data.BYTES_PER_ELEMENT,(nt+1)*Z/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,dt,Ot,xt)}C.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,dt,Ot,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,dt,Ot,lt.data);else if(C.isData3DTexture)Vt?(de&&e.texStorage3D(s.TEXTURE_3D,ft,Nt,lt.width,lt.height,lt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,dt,Ot,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,dt,Ot,lt.data);else if(C.isFramebufferTexture){if(de)if(Vt)e.texStorage2D(s.TEXTURE_2D,ft,Nt,lt.width,lt.height);else{let Z=lt.width,nt=lt.height;for(let xt=0;xt<ft;xt++)e.texImage2D(s.TEXTURE_2D,xt,Nt,Z,nt,0,dt,Ot,null),Z>>=1,nt>>=1}}else if(Zt.length>0){if(Vt&&de){const Z=Tt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,ft,Nt,Z.width,Z.height)}for(let Z=0,nt=Zt.length;Z<nt;Z++)Mt=Zt[Z],Vt?N&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,dt,Ot,Mt):e.texImage2D(s.TEXTURE_2D,Z,Nt,dt,Ot,Mt);C.generateMipmaps=!1}else if(Vt){if(de){const Z=Tt(lt);e.texStorage2D(s.TEXTURE_2D,ft,Nt,Z.width,Z.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,Ot,lt)}else e.texImage2D(s.TEXTURE_2D,0,Nt,dt,Ot,lt);m(C)&&p(tt),ut.__version=$.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function K(D,C,H){if(C.image.length!==6)return;const tt=Ht(D,C),st=C.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+H);const $=i.get(st);if(st.version!==$.__version||tt===!0){e.activeTexture(s.TEXTURE0+H);const ut=ae.getPrimaries(ae.workingColorSpace),ht=C.colorSpace===Cn?null:ae.getPrimaries(C.colorSpace),yt=C.colorSpace===Cn||ut===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const It=C.isCompressedTexture||C.image[0].isCompressedTexture,lt=C.image[0]&&C.image[0].isDataTexture,dt=[];for(let nt=0;nt<6;nt++)!It&&!lt?dt[nt]=g(C.image[nt],!0,n.maxCubemapSize):dt[nt]=lt?C.image[nt].image:C.image[nt],dt[nt]=$t(C,dt[nt]);const Ot=dt[0],Nt=r.convert(C.format,C.colorSpace),Mt=r.convert(C.type),Zt=y(C.internalFormat,Nt,Mt,C.colorSpace),Vt=C.isVideoTexture!==!0,de=$.__version===void 0||tt===!0,N=st.dataReady;let ft=S(C,Ot);Ct(s.TEXTURE_CUBE_MAP,C);let Z;if(It){Vt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Zt,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){Z=dt[nt].mipmaps;for(let xt=0;xt<Z.length;xt++){const vt=Z[xt];C.format!==ki?Nt!==null?Vt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,vt.width,vt.height,Nt,vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,Zt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,0,0,vt.width,vt.height,Nt,Mt,vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt,Zt,vt.width,vt.height,0,Nt,Mt,vt.data)}}}else{if(Z=C.mipmaps,Vt&&de){Z.length>0&&ft++;const nt=Tt(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,dt[nt].width,dt[nt].height,Nt,Mt,dt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,dt[nt].width,dt[nt].height,0,Nt,Mt,dt[nt].data);for(let xt=0;xt<Z.length;xt++){const zt=Z[xt].image[nt].image;Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,zt.width,zt.height,Nt,Mt,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,Zt,zt.width,zt.height,0,Nt,Mt,zt.data)}}else{Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,Mt,dt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Nt,Mt,dt[nt]);for(let xt=0;xt<Z.length;xt++){const vt=Z[xt];Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,0,0,Nt,Mt,vt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,xt+1,Zt,Nt,Mt,vt.image[nt])}}}m(C)&&p(s.TEXTURE_CUBE_MAP),$.__version=st.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function mt(D,C,H,tt,st,$){const ut=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),yt=y(H.internalFormat,ut,ht,H.colorSpace),It=i.get(C),lt=i.get(H);if(lt.__renderTarget=C,!It.__hasExternalTextures){const dt=Math.max(1,C.width>>$),Ot=Math.max(1,C.height>>$);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,$,yt,dt,Ot,C.depth,0,ut,ht,null):e.texImage2D(st,$,yt,dt,Ot,0,ut,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),Pt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,st,lt.__webglTexture,0,Et(C)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,st,lt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(D,C,H){if(s.bindRenderbuffer(s.RENDERBUFFER,D),C.depthBuffer){const tt=C.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,$=_(C.stencilBuffer,st),ut=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Et(C);Pt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,$,C.width,C.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,$,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,$,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,D)}else{const tt=C.textures;for(let st=0;st<tt.length;st++){const $=tt[st],ut=r.convert($.format,$.colorSpace),ht=r.convert($.type),yt=y($.internalFormat,ut,ht,$.colorSpace),It=Et(C);H&&Pt(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,yt,C.width,C.height):Pt(C)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,yt,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,yt,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function bt(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=i.get(C.depthTexture);tt.__renderTarget=C,(!tt.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),k(C.depthTexture,0);const st=tt.__webglTexture,$=Et(C);if(C.depthTexture.format===qs)Pt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(C.depthTexture.format===nr)Pt(C)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function wt(D){const C=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const tt=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),tt){const st=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),C.__depthDisposeCallback=st}C.__boundDepthTexture=tt}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");bt(C.__webglFramebuffer,D)}else if(H){C.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[tt]),C.__webglDepthbuffer[tt]===void 0)C.__webglDepthbuffer[tt]=s.createRenderbuffer(),ot(C.__webglDepthbuffer[tt],D,!1);else{const st=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=C.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),ot(C.__webglDepthbuffer,D,!1);else{const tt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(D,C,H){const tt=i.get(D);C!==void 0&&mt(tt.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&wt(D)}function te(D){const C=D.texture,H=i.get(D),tt=i.get(C);D.addEventListener("dispose",w);const st=D.textures,$=D.isWebGLCubeRenderTarget===!0,ut=st.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=C.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let yt=0;yt<C.mipmaps.length;yt++)H.__webglFramebuffer[ht][yt]=s.createFramebuffer()}else H.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)H.__webglFramebuffer[ht]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ut)for(let ht=0,yt=st.length;ht<yt;ht++){const It=i.get(st[ht]);It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&Pt(D)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<st.length;ht++){const yt=st[ht];H.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);const It=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),dt=y(yt.internalFormat,It,lt,yt.colorSpace,D.isXRRenderTarget===!0),Ot=Et(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,dt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Ct(s.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)mt(H.__webglFramebuffer[ht][yt],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,yt);else mt(H.__webglFramebuffer[ht],D,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(C)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){for(let ht=0,yt=st.length;ht<yt;ht++){const It=st[ht],lt=i.get(It);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),Ct(s.TEXTURE_2D,It),mt(H.__webglFramebuffer,D,It,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(It)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ht=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,tt.__webglTexture),Ct(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let yt=0;yt<C.mipmaps.length;yt++)mt(H.__webglFramebuffer[yt],D,C,s.COLOR_ATTACHMENT0,ht,yt);else mt(H.__webglFramebuffer,D,C,s.COLOR_ATTACHMENT0,ht,0);m(C)&&p(ht),e.unbindTexture()}D.depthBuffer&&wt(D)}function jt(D){const C=D.textures;for(let H=0,tt=C.length;H<tt;H++){const st=C[H];if(m(st)){const $=x(D),ut=i.get(st).__webglTexture;e.bindTexture($,ut),p($),e.unbindTexture()}}}const Gt=[],L=[];function ve(D){if(D.samples>0){if(Pt(D)===!1){const C=D.textures,H=D.width,tt=D.height;let st=s.COLOR_BUFFER_BIT;const $=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(D),ht=C.length>1;if(ht)for(let yt=0;yt<C.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let yt=0;yt<C.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[yt]);const It=i.get(C[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,It,0)}s.blitFramebuffer(0,0,H,tt,0,0,H,tt,st,s.NEAREST),l===!0&&(Gt.length=0,L.length=0,Gt.push(s.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Gt.push($),L.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let yt=0;yt<C.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[yt]);const It=i.get(C[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,It,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const C=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Et(D){return Math.min(n.maxSamples,D.samples)}function Pt(D){const C=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function _t(D){const C=o.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function $t(D,C){const H=D.colorSpace,tt=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==sr&&H!==Cn&&(ae.getTransfer(H)===fe?(tt!==ki||st!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function Tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=te,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Pt}function fx(s,t){function e(i,n=Cn){let r;const o=ae.getTransfer(n);if(i===gn)return s.UNSIGNED_BYTE;if(i===Mc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return s.BYTE;if(i===Ju)return s.SHORT;if(i===Hr)return s.UNSIGNED_SHORT;if(i===yc)return s.INT;if(i===ms)return s.UNSIGNED_INT;if(i===ji)return s.FLOAT;if(i===pn)return s.HALF_FLOAT;if(i===td)return s.ALPHA;if(i===ed)return s.RGB;if(i===ki)return s.RGBA;if(i===id)return s.LUMINANCE;if(i===nd)return s.LUMINANCE_ALPHA;if(i===qs)return s.DEPTH_COMPONENT;if(i===nr)return s.DEPTH_STENCIL;if(i===Sc)return s.RED;if(i===wc)return s.RED_INTEGER;if(i===sd)return s.RG;if(i===Tc)return s.RG_INTEGER;if(i===Ec)return s.RGBA_INTEGER;if(i===Vo||i===Wo||i===Xo||i===Yo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pl||i===Rl||i===Dl||i===Ll)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Il||i===Ol||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Il||i===Ol)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nl||i===Fl||i===Bl||i===zl||i===kl||i===Gl||i===Hl||i===Vl||i===Wl||i===Xl||i===Yl||i===ql||i===jl||i===Zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qo||i===Kl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qo)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===Jl||i===Ql||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new ni,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new kt({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vx extends vs{constructor(t,e){super();const i=this;let n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,v=null;const g=new gx,m=e.getContextAttributes();let p=null,x=null;const y=[],_=[],S=new et;let T=null;const w=new vi;w.viewport=new ge;const A=new vi;A.viewport=new ge;const M=[w,A],b=new N0;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=y[Y];return K===void 0&&(K=new Xa,y[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=y[Y];return K===void 0&&(K=new Xa,y[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=y[Y];return K===void 0&&(K=new Xa,y[Y]=K),K.getHandSpace()};function I(Y){const K=_.indexOf(Y.inputSource);if(K===-1)return;const mt=y[K];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||o),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",k);for(let Y=0;Y<y.length;Y++){const K=_[Y];K!==null&&(_[Y]=null,y[Y].disconnect(K))}R=null,U=null,g.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,x=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",V),n.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,ot=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=m.stencil?nr:qs,ot=m.stencil?ir:ms);const wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Gi(d.textureWidth,d.textureHeight,{format:ki,type:gn,depthTexture:new vd(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Gi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ht.setContext(n),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Y){for(let K=0;K<Y.removed.length;K++){const mt=Y.removed[K],ot=_.indexOf(mt);ot>=0&&(_[ot]=null,y[ot].disconnect(mt))}for(let K=0;K<Y.added.length;K++){const mt=Y.added[K];let ot=_.indexOf(mt);if(ot===-1){for(let wt=0;wt<y.length;wt++)if(wt>=_.length){_.push(mt),ot=wt;break}else if(_[wt]===null){_[wt]=mt,ot=wt;break}if(ot===-1)break}const bt=y[ot];bt&&bt.connect(mt)}}const O=new E,G=new E;function B(Y,K,mt){O.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(mt.matrixWorld);const ot=O.distanceTo(G),bt=K.projectionMatrix.elements,wt=mt.projectionMatrix.elements,St=bt[14]/(bt[10]-1),te=bt[14]/(bt[10]+1),jt=(bt[9]+1)/bt[5],Gt=(bt[9]-1)/bt[5],L=(bt[8]-1)/bt[0],ve=(wt[8]+1)/wt[0],Et=St*L,Pt=St*ve,_t=ot/(-L+ve),$t=_t*-L;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX($t),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),bt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Tt=St+_t,D=te+_t,C=Et-$t,H=Pt+(ot-$t),tt=jt*te/D*Tt,st=Gt*te/D*Tt;Y.projectionMatrix.makePerspective(C,H,tt,st,Tt,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function J(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,mt=Y.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),b.near=A.near=w.near=K,b.far=A.far=w.far=mt,(R!==b.near||U!==b.far)&&(n.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,U=b.far),w.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,b.layers.mask=w.layers.mask|A.layers.mask;const ot=Y.parent,bt=b.cameras;J(b,ot);for(let wt=0;wt<bt.length;wt++)J(bt[wt],ot);bt.length===2?B(b,w,A):b.projectionMatrix.copy(w.projectionMatrix),rt(Y,b,ot)};function rt(Y,K,mt){mt===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let pt=null;function Ct(Y,K){if(h=K.getViewerPose(c||o),v=K,h!==null){const mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ot=!1;mt.length!==b.cameras.length&&(b.cameras.length=0,ot=!0);for(let St=0;St<mt.length;St++){const te=mt[St];let jt=null;if(f!==null)jt=f.getViewport(te);else{const L=u.getViewSubImage(d,te);jt=L.viewport,St===0&&(t.setRenderTargetTextures(x,L.colorTexture,d.ignoreDepthValues?void 0:L.depthStencilTexture),t.setRenderTarget(x))}let Gt=M[St];Gt===void 0&&(Gt=new vi,Gt.layers.enable(St),Gt.viewport=new ge,M[St]=Gt),Gt.matrix.fromArray(te.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(te.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(jt.x,jt.y,jt.width,jt.height),St===0&&(b.matrix.copy(Gt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ot===!0&&b.cameras.push(Gt)}const bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&u){const St=u.getDepthInformation(mt[0]);St&&St.isValid&&St.texture&&g.init(t,St,n.renderState)}}for(let mt=0;mt<y.length;mt++){const ot=_[mt],bt=y[mt];ot!==null&&bt!==void 0&&bt.update(ot,K,c||o)}pt&&pt(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}const Ht=new Sd;Ht.setAnimationLoop(Ct),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}}const Zn=new bi,_x=new ue;function xx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ii&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ii&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,Zn.copy(_),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(Zn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function yx(s,t,e,i){let n={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;i.uniformBlockBinding(x,_)}function c(x,y){let _=n[x.id];_===void 0&&(v(x),_=h(x),n[x.id]=_,x.addEventListener("dispose",m));const S=y.program;i.updateUBOMapping(x,S);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const y=u();x.__bindingPointIndex=y;const _=s.createBuffer(),S=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,S,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=n[x.id],_=x.uniforms,S=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,w=_.length;T<w;T++){const A=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,b=A.length;M<b;M++){const R=A[M];if(f(R,T,M,S)===!0){const U=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let V=0;for(let k=0;k<I.length;k++){const O=I[k],G=g(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,U+V,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,V),V+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,_,S){const T=x.value,w=y+"_"+_;if(S[w]===void 0)return typeof T=="number"||typeof T=="boolean"?S[w]=T:S[w]=T.clone(),!0;{const A=S[w];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return S[w]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function v(x){const y=x.uniforms;let _=0;const S=16;for(let w=0,A=y.length;w<A;w++){const M=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,R=M.length;b<R;b++){const U=M[b],I=Array.isArray(U.value)?U.value:[U.value];for(let V=0,k=I.length;V<k;V++){const O=I[V],G=g(O),B=_%S,J=B%G.boundary,rt=B+J;_+=J,rt!==0&&S-rt<G.storage&&(_+=S-rt),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=G.storage}}}const T=_%S;return T>0&&(_+=S-T),x.__size=_,x.__cache={},this}function g(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function p(){for(const x in n)s.deleteBuffer(n[x]);o=[],n={},r={}}return{bind:l,update:c,dispose:p}}class Mx{constructor(t={}){const{canvas:e=Up(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Di,this.toneMapping=In,this.toneMappingExposure=1;const _=this;let S=!1,T=0,w=0,A=null,M=-1,b=null;const R=new ge,U=new ge;let I=null;const V=new Q(0);let k=0,O=e.width,G=e.height,B=1,J=null,rt=null;const pt=new ge(0,0,O,G),Ct=new ge(0,0,O,G);let Ht=!1;const Y=new Lc;let K=!1,mt=!1;this.transmissionResolutionScale=1;const ot=new ue,bt=new ue,wt=new E,St=new ge,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Gt(){return A===null?B:1}let L=i;function ve(P,F){return e.getContext(P,F)}try{const P={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),L===null){const F="webgl2";if(L=ve(F,P),L===null)throw ve(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Et,Pt,_t,$t,Tt,D,C,H,tt,st,$,ut,ht,yt,It,lt,dt,Ot,Nt,Mt,Zt,Vt,de,N;function ft(){Et=new Dv(L),Et.init(),Vt=new fx(L,Et),Pt=new wv(L,Et,t,Vt),_t=new ux(L,Et),Pt.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),$t=new Ov(L),Tt=new J_,D=new dx(L,Et,_t,Tt,Pt,Vt,$t),C=new Ev(_),H=new Rv(_),tt=new k0(L),de=new bv(L,tt),st=new Lv(L,tt,$t,de),$=new Nv(L,st,tt,$t),Nt=new Uv(L,Pt,D),lt=new Tv(Tt),ut=new $_(_,C,H,Et,Pt,de,lt),ht=new xx(_,Tt),yt=new tx,It=new ox(Et),Ot=new Mv(_,C,H,_t,$,f,l),dt=new cx(_,$,Pt),N=new yx(L,$t,Pt,_t),Mt=new Sv(L,Et,$t),Zt=new Iv(L,Et,$t),$t.programs=ut.programs,_.capabilities=Pt,_.extensions=Et,_.properties=Tt,_.renderLists=yt,_.shadowMap=dt,_.state=_t,_.info=$t}ft();const Z=new vx(_,L);this.xr=Z,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=Et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(O,G,!1))},this.getSize=function(P){return P.set(O,G)},this.setSize=function(P,F,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,G=F,e.width=Math.floor(P*B),e.height=Math.floor(F*B),q===!0&&(e.style.width=P+"px",e.style.height=F+"px"),this.setViewport(0,0,P,F)},this.getDrawingBufferSize=function(P){return P.set(O*B,G*B).floor()},this.setDrawingBufferSize=function(P,F,q){O=P,G=F,B=q,e.width=Math.floor(P*q),e.height=Math.floor(F*q),this.setViewport(0,0,P,F)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(pt)},this.setViewport=function(P,F,q,j){P.isVector4?pt.set(P.x,P.y,P.z,P.w):pt.set(P,F,q,j),_t.viewport(R.copy(pt).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Ct)},this.setScissor=function(P,F,q,j){P.isVector4?Ct.set(P.x,P.y,P.z,P.w):Ct.set(P,F,q,j),_t.scissor(U.copy(Ct).multiplyScalar(B).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(P){_t.setScissorTest(Ht=P)},this.setOpaqueSort=function(P){J=P},this.setTransparentSort=function(P){rt=P},this.getClearColor=function(P){return P.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor(...arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha(...arguments)},this.clear=function(P=!0,F=!0,q=!0){let j=0;if(P){let z=!1;if(A!==null){const X=A.texture.format;z=X===Ec||X===Tc||X===wc}if(z){const X=A.texture.type,it=X===gn||X===ms||X===Hr||X===ir||X===Mc||X===bc,at=Ot.getClearColor(),ct=Ot.getClearAlpha(),Rt=at.r,Bt=at.g,Lt=at.b;it?(v[0]=Rt,v[1]=Bt,v[2]=Lt,v[3]=ct,L.clearBufferuiv(L.COLOR,0,v)):(g[0]=Rt,g[1]=Bt,g[2]=Lt,g[3]=ct,L.clearBufferiv(L.COLOR,0,g))}else j|=L.COLOR_BUFFER_BIT}F&&(j|=L.DEPTH_BUFFER_BIT),q&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot.dispose(),yt.dispose(),It.dispose(),Tt.dispose(),C.dispose(),H.dispose(),$.dispose(),de.dispose(),N.dispose(),ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",pr),Z.removeEventListener("sessionend",mr),Oi.stop()};function nt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const P=$t.autoReset,F=dt.enabled,q=dt.autoUpdate,j=dt.needsUpdate,z=dt.type;ft(),$t.autoReset=P,dt.enabled=F,dt.autoUpdate=q,dt.needsUpdate=j,dt.type=z}function vt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function zt(P){const F=P.target;F.removeEventListener("dispose",zt),xe(F)}function xe(P){Ae(P),Tt.remove(P)}function Ae(P){const F=Tt.get(P).programs;F!==void 0&&(F.forEach(function(q){ut.releaseProgram(q)}),P.isShaderMaterial&&ut.releaseShaderCache(P))}this.renderBufferDirect=function(P,F,q,j,z,X){F===null&&(F=te);const it=z.isMesh&&z.matrixWorld.determinant()<0,at=ro(P,F,q,j,z);_t.setMaterial(j,it);let ct=q.index,Rt=1;if(j.wireframe===!0){if(ct=st.getWireframeAttribute(q),ct===void 0)return;Rt=2}const Bt=q.drawRange,Lt=q.attributes.position;let Jt=Bt.start*Rt,le=(Bt.start+Bt.count)*Rt;X!==null&&(Jt=Math.max(Jt,X.start*Rt),le=Math.min(le,(X.start+X.count)*Rt)),ct!==null?(Jt=Math.max(Jt,0),le=Math.min(le,ct.count)):Lt!=null&&(Jt=Math.max(Jt,0),le=Math.min(le,Lt.count));const De=le-Jt;if(De<0||De===1/0)return;de.setup(z,j,at,q,ct);let Te,oe=Mt;if(ct!==null&&(Te=tt.get(ct),oe=Zt,oe.setIndex(Te)),z.isMesh)j.wireframe===!0?(_t.setLineWidth(j.wireframeLinewidth*Gt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(z.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),_t.setLineWidth(Ft*Gt()),z.isLineSegments?oe.setMode(L.LINES):z.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else z.isPoints?oe.setMode(L.POINTS):z.isSprite&&oe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))oe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ft=z._multiDrawStarts,Ve=z._multiDrawCounts,ce=z._multiDrawCount,Ui=ct?tt.get(ct).bytesPerElement:1,ws=Tt.get(j).currentProgram.getUniforms();for(let fi=0;fi<ce;fi++)ws.setValue(L,"_gl_DrawID",fi),oe.render(Ft[fi]/Ui,Ve[fi])}else if(z.isInstancedMesh)oe.renderInstances(Jt,De,z.count);else if(q.isInstancedBufferGeometry){const Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ve=Math.min(q.instanceCount,Ft);oe.renderInstances(Jt,De,Ve)}else oe.render(Jt,De)};function Kt(P,F,q){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,Ji(P,F,q),P.side=Nn,P.needsUpdate=!0,Ji(P,F,q),P.side=Pe):Ji(P,F,q)}this.compile=function(P,F,q=null){q===null&&(q=P),p=It.get(q),p.init(F),y.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),P!==q&&P.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const j=new Set;return P.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const X=z.material;if(X)if(Array.isArray(X))for(let it=0;it<X.length;it++){const at=X[it];Kt(at,q,z),j.add(at)}else Kt(X,q,z),j.add(X)}),p=y.pop(),j},this.compileAsync=function(P,F,q=null){const j=this.compile(P,F,q);return new Promise(z=>{function X(){if(j.forEach(function(it){Tt.get(it).currentProgram.isReady()&&j.delete(it)}),j.size===0){z(P);return}setTimeout(X,10)}Et.get("KHR_parallel_shader_compile")!==null?X():setTimeout(X,10)})};let si=null;function Ei(P){si&&si(P)}function pr(){Oi.stop()}function mr(){Oi.start()}const Oi=new Sd;Oi.setAnimationLoop(Ei),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(P){si=P,Z.setAnimationLoop(P),P===null?Oi.stop():Oi.start()},Z.addEventListener("sessionstart",pr),Z.addEventListener("sessionend",mr),this.render=function(P,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,F,A),p=It.get(P,y.length),p.init(F),y.push(p),bt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(bt),mt=this.localClippingEnabled,K=lt.init(this.clippingPlanes,mt),m=yt.get(P,x.length),m.init(),x.push(m),Z.enabled===!0&&Z.isPresenting===!0){const X=_.xr.getDepthSensingMesh();X!==null&&yn(X,F,-1/0,_.sortObjects)}yn(P,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(J,rt),jt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,jt&&Ot.addToRenderList(m,P),this.info.render.frame++,K===!0&&lt.beginShadows();const q=p.state.shadowsArray;dt.render(q,P,F),K===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){const X=F.cameras;if(z.length>0)for(let it=0,at=X.length;it<at;it++){const ct=X[it];no(j,z,P,ct)}jt&&Ot.render(P);for(let it=0,at=X.length;it<at;it++){const ct=X[it];Hn(m,P,ct,ct.viewport)}}else z.length>0&&no(j,z,P,F),jt&&Ot.render(P),Hn(m,P,F);A!==null&&w===0&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,F),de.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],K===!0&&lt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function yn(P,F,q,j){if(P.visible===!1)return;if(P.layers.test(F.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(F);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){j&&St.setFromMatrixPosition(P.matrixWorld).applyMatrix4(bt);const it=$.update(P),at=P.material;at.visible&&m.push(P,it,at,q,St.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const it=$.update(P),at=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),St.copy(P.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),St.copy(it.boundingSphere.center)),St.applyMatrix4(P.matrixWorld).applyMatrix4(bt)),Array.isArray(at)){const ct=it.groups;for(let Rt=0,Bt=ct.length;Rt<Bt;Rt++){const Lt=ct[Rt],Jt=at[Lt.materialIndex];Jt&&Jt.visible&&m.push(P,it,Jt,q,St.z,Lt)}}else at.visible&&m.push(P,it,at,q,St.z,null)}}const X=P.children;for(let it=0,at=X.length;it<at;it++)yn(X[it],F,q,j)}function Hn(P,F,q,j){const z=P.opaque,X=P.transmissive,it=P.transparent;p.setupLightsView(q),K===!0&&lt.setGlobalState(_.clippingPlanes,q),j&&_t.viewport(R.copy(j)),z.length>0&&bs(z,F,q),X.length>0&&bs(X,F,q),it.length>0&&bs(it,F,q),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function no(P,F,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Gi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?pn:gn,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const X=p.state.transmissionRenderTarget[j.id],it=j.viewport||R;X.setSize(it.z*_.transmissionResolutionScale,it.w*_.transmissionResolutionScale);const at=_.getRenderTarget();_.setRenderTarget(X),_.getClearColor(V),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),jt&&Ot.render(q);const ct=_.toneMapping;_.toneMapping=In;const Rt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),K===!0&&lt.setGlobalState(_.clippingPlanes,j),bs(P,q,j),D.updateMultisampleRenderTarget(X),D.updateRenderTargetMipmap(X),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Lt=0,Jt=F.length;Lt<Jt;Lt++){const le=F[Lt],De=le.object,Te=le.geometry,oe=le.material,Ft=le.group;if(oe.side===Pe&&De.layers.test(j.layers)){const Ve=oe.side;oe.side=ii,oe.needsUpdate=!0,so(De,q,j,Te,oe,Ft),oe.side=Ve,oe.needsUpdate=!0,Bt=!0}}Bt===!0&&(D.updateMultisampleRenderTarget(X),D.updateRenderTargetMipmap(X))}_.setRenderTarget(at),_.setClearColor(V,k),Rt!==void 0&&(j.viewport=Rt),_.toneMapping=ct}function bs(P,F,q){const j=F.isScene===!0?F.overrideMaterial:null;for(let z=0,X=P.length;z<X;z++){const it=P[z],at=it.object,ct=it.geometry,Rt=j===null?it.material:j,Bt=it.group;at.layers.test(q.layers)&&so(at,F,q,ct,Rt,Bt)}}function so(P,F,q,j,z,X){P.onBeforeRender(_,F,q,j,z,X),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),z.onBeforeRender(_,F,q,j,P,X),z.transparent===!0&&z.side===Pe&&z.forceSinglePass===!1?(z.side=ii,z.needsUpdate=!0,_.renderBufferDirect(q,F,j,z,P,X),z.side=Nn,z.needsUpdate=!0,_.renderBufferDirect(q,F,j,z,P,X),z.side=Pe):_.renderBufferDirect(q,F,j,z,P,X),P.onAfterRender(_,F,q,j,z,X)}function Ji(P,F,q){F.isScene!==!0&&(F=te);const j=Tt.get(P),z=p.state.lights,X=p.state.shadowsArray,it=z.state.version,at=ut.getParameters(P,z.state,X,F,q),ct=ut.getProgramCacheKey(at);let Rt=j.programs;j.environment=P.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(P.isMeshStandardMaterial?H:C).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?F.environmentRotation:P.envMapRotation,Rt===void 0&&(P.addEventListener("dispose",zt),Rt=new Map,j.programs=Rt);let Bt=Rt.get(ct);if(Bt!==void 0){if(j.currentProgram===Bt&&j.lightsStateVersion===it)return Hi(P,at),Bt}else at.uniforms=ut.getUniforms(P),P.onBeforeCompile(at,_),Bt=ut.acquireProgram(at,ct),Rt.set(ct,Bt),j.uniforms=at.uniforms;const Lt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),Hi(P,at),j.needsLights=vr(P),j.lightsStateVersion=it,j.needsLights&&(Lt.ambientLightColor.value=z.state.ambient,Lt.lightProbe.value=z.state.probe,Lt.directionalLights.value=z.state.directional,Lt.directionalLightShadows.value=z.state.directionalShadow,Lt.spotLights.value=z.state.spot,Lt.spotLightShadows.value=z.state.spotShadow,Lt.rectAreaLights.value=z.state.rectArea,Lt.ltc_1.value=z.state.rectAreaLTC1,Lt.ltc_2.value=z.state.rectAreaLTC2,Lt.pointLights.value=z.state.point,Lt.pointLightShadows.value=z.state.pointShadow,Lt.hemisphereLights.value=z.state.hemi,Lt.directionalShadowMap.value=z.state.directionalShadowMap,Lt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Lt.spotShadowMap.value=z.state.spotShadowMap,Lt.spotLightMatrix.value=z.state.spotLightMatrix,Lt.spotLightMap.value=z.state.spotLightMap,Lt.pointShadowMap.value=z.state.pointShadowMap,Lt.pointShadowMatrix.value=z.state.pointShadowMatrix),j.currentProgram=Bt,j.uniformsList=null,Bt}function Ss(P){if(P.uniformsList===null){const F=P.currentProgram.getUniforms();P.uniformsList=jo.seqWithValue(F.seq,P.uniforms)}return P.uniformsList}function Hi(P,F){const q=Tt.get(P);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function ro(P,F,q,j,z){F.isScene!==!0&&(F=te),D.resetTextureUnits();const X=F.fog,it=j.isMeshStandardMaterial?F.environment:null,at=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:sr,ct=(j.isMeshStandardMaterial?H:C).get(j.envMap||it),Rt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Bt=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,le=!!q.morphAttributes.color;let De=In;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(De=_.toneMapping);const Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,oe=Te!==void 0?Te.length:0,Ft=Tt.get(j),Ve=p.state.lights;if(K===!0&&(mt===!0||P!==b)){const $e=P===b&&j.id===M;lt.setState(j,P,$e)}let ce=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Ve.state.version||Ft.outputColorSpace!==at||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==ct||j.fog===!0&&Ft.fog!==X||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==lt.numPlanes||Ft.numIntersection!==lt.numIntersection)||Ft.vertexAlphas!==Rt||Ft.vertexTangents!==Bt||Ft.morphTargets!==Lt||Ft.morphNormals!==Jt||Ft.morphColors!==le||Ft.toneMapping!==De||Ft.morphTargetsCount!==oe)&&(ce=!0):(ce=!0,Ft.__version=j.version);let Ui=Ft.currentProgram;ce===!0&&(Ui=Ji(j,F,z));let ws=!1,fi=!1,xr=!1;const ye=Ui.getUniforms(),Ai=Ft.uniforms;if(_t.useProgram(Ui.program)&&(ws=!0,fi=!0,xr=!0),j.id!==M&&(M=j.id,fi=!0),ws||b!==P){_t.buffers.depth.getReversed()?(ot.copy(P.projectionMatrix),Fp(ot),Bp(ot),ye.setValue(L,"projectionMatrix",ot)):ye.setValue(L,"projectionMatrix",P.projectionMatrix),ye.setValue(L,"viewMatrix",P.matrixWorldInverse);const ri=ye.map.cameraPosition;ri!==void 0&&ri.setValue(L,wt.setFromMatrixPosition(P.matrixWorld)),Pt.logarithmicDepthBuffer&&ye.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,fi=!0,xr=!0)}if(z.isSkinnedMesh){ye.setOptional(L,z,"bindMatrix"),ye.setOptional(L,z,"bindMatrixInverse");const $e=z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),ye.setValue(L,"boneTexture",$e.boneTexture,D))}z.isBatchedMesh&&(ye.setOptional(L,z,"batchingTexture"),ye.setValue(L,"batchingTexture",z._matricesTexture,D),ye.setOptional(L,z,"batchingIdTexture"),ye.setValue(L,"batchingIdTexture",z._indirectTexture,D),ye.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&ye.setValue(L,"batchingColorTexture",z._colorsTexture,D));const Ci=q.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&Nt.update(z,q,Ui),(fi||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,ye.setValue(L,"receiveShadow",z.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ai.envMap.value=ct,Ai.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Ai.envMapIntensity.value=F.environmentIntensity),fi&&(ye.setValue(L,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&gr(Ai,xr),X&&j.fog===!0&&ht.refreshFogUniforms(Ai,X),ht.refreshMaterialUniforms(Ai,j,B,G,p.state.transmissionRenderTarget[P.id]),jo.upload(L,Ss(Ft),Ai,D)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(jo.upload(L,Ss(Ft),Ai,D),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(L,"center",z.center),ye.setValue(L,"modelViewMatrix",z.modelViewMatrix),ye.setValue(L,"normalMatrix",z.normalMatrix),ye.setValue(L,"modelMatrix",z.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const $e=j.uniformsGroups;for(let ri=0,wa=$e.length;ri<wa;ri++){const Vn=$e[ri];N.update(Vn,Ui),N.bind(Vn,Ui)}}return Ui}function gr(P,F){P.ambientLightColor.needsUpdate=F,P.lightProbe.needsUpdate=F,P.directionalLights.needsUpdate=F,P.directionalLightShadows.needsUpdate=F,P.pointLights.needsUpdate=F,P.pointLightShadows.needsUpdate=F,P.spotLights.needsUpdate=F,P.spotLightShadows.needsUpdate=F,P.rectAreaLights.needsUpdate=F,P.hemisphereLights.needsUpdate=F}function vr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,F,q){Tt.get(P.texture).__webglTexture=F,Tt.get(P.depthTexture).__webglTexture=q;const j=Tt.get(P);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,F){const q=Tt.get(P);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};const _r=L.createFramebuffer();this.setRenderTarget=function(P,F=0,q=0){A=P,T=F,w=q;let j=!0,z=null,X=!1,it=!1;if(P){const ct=Tt.get(P);if(ct.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(ct.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(ct.__hasExternalTextures)D.rebindTextures(P,Tt.get(P.texture).__webglTexture,Tt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Lt=P.depthTexture;if(ct.__boundDepthTexture!==Lt){if(Lt!==null&&Tt.has(Lt)&&(P.width!==Lt.image.width||P.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const Rt=P.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(it=!0);const Bt=Tt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Bt[F])?z=Bt[F][q]:z=Bt[F],X=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?z=Tt.get(P).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[q]:z=Bt,R.copy(P.viewport),U.copy(P.scissor),I=P.scissorTest}else R.copy(pt).multiplyScalar(B).floor(),U.copy(Ct).multiplyScalar(B).floor(),I=Ht;if(q!==0&&(z=_r),_t.bindFramebuffer(L.FRAMEBUFFER,z)&&j&&_t.drawBuffers(P,z),_t.viewport(R),_t.scissor(U),_t.setScissorTest(I),X){const ct=Tt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,ct.__webglTexture,q)}else if(it){const ct=Tt.get(P.texture),Rt=F;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.__webglTexture,q,Rt)}else if(P!==null&&q!==0){const ct=Tt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ct.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(P,F,q,j,z,X,it){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){_t.bindFramebuffer(L.FRAMEBUFFER,at);try{const ct=P.texture,Rt=ct.format,Bt=ct.type;if(!Pt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=P.width-j&&q>=0&&q<=P.height-z&&L.readPixels(F,q,j,z,Vt.convert(Rt),Vt.convert(Bt),X)}finally{const ct=A!==null?Tt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,F,q,j,z,X,it){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Tt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&it!==void 0&&(at=at[it]),at){const ct=P.texture,Rt=ct.format,Bt=ct.type;if(!Pt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=P.width-j&&q>=0&&q<=P.height-z){_t.bindFramebuffer(L.FRAMEBUFFER,at);const Lt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.bufferData(L.PIXEL_PACK_BUFFER,X.byteLength,L.STREAM_READ),L.readPixels(F,q,j,z,Vt.convert(Rt),Vt.convert(Bt),0);const Jt=A!==null?Tt.get(A).__webglFramebuffer:null;_t.bindFramebuffer(L.FRAMEBUFFER,Jt);const le=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Np(L,le,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Lt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,X),L.deleteBuffer(Lt),L.deleteSync(le),X}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,F=null,q=0){P.isTexture!==!0&&(Qn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,P=arguments[1]);const j=Math.pow(2,-q),z=Math.floor(P.image.width*j),X=Math.floor(P.image.height*j),it=F!==null?F.x:0,at=F!==null?F.y:0;D.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,it,at,z,X),_t.unbindTexture()};const oo=L.createFramebuffer(),ao=L.createFramebuffer();this.copyTextureToTexture=function(P,F,q=null,j=null,z=0,X=null){P.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,P=arguments[1],F=arguments[2],X=arguments[3]||0,q=null),X===null&&(z!==0?(Qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),X=z,z=0):X=0);let it,at,ct,Rt,Bt,Lt,Jt,le,De;const Te=P.isCompressedTexture?P.mipmaps[X]:P.image;if(q!==null)it=q.max.x-q.min.x,at=q.max.y-q.min.y,ct=q.isBox3?q.max.z-q.min.z:1,Rt=q.min.x,Bt=q.min.y,Lt=q.isBox3?q.min.z:0;else{const Ci=Math.pow(2,-z);it=Math.floor(Te.width*Ci),at=Math.floor(Te.height*Ci),P.isDataArrayTexture?ct=Te.depth:P.isData3DTexture?ct=Math.floor(Te.depth*Ci):ct=1,Rt=0,Bt=0,Lt=0}j!==null?(Jt=j.x,le=j.y,De=j.z):(Jt=0,le=0,De=0);const oe=Vt.convert(F.format),Ft=Vt.convert(F.type);let Ve;F.isData3DTexture?(D.setTexture3D(F,0),Ve=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(D.setTexture2DArray(F,0),Ve=L.TEXTURE_2D_ARRAY):(D.setTexture2D(F,0),Ve=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const ce=L.getParameter(L.UNPACK_ROW_LENGTH),Ui=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ws=L.getParameter(L.UNPACK_SKIP_PIXELS),fi=L.getParameter(L.UNPACK_SKIP_ROWS),xr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lt);const ye=P.isDataArrayTexture||P.isData3DTexture,Ai=F.isDataArrayTexture||F.isData3DTexture;if(P.isDepthTexture){const Ci=Tt.get(P),$e=Tt.get(F),ri=Tt.get(Ci.__renderTarget),wa=Tt.get($e.__renderTarget);_t.bindFramebuffer(L.READ_FRAMEBUFFER,ri.__webglFramebuffer),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let Vn=0;Vn<ct;Vn++)ye&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(P).__webglTexture,z,Lt+Vn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,X,De+Vn)),L.blitFramebuffer(Rt,Bt,it,at,Jt,le,it,at,L.DEPTH_BUFFER_BIT,L.NEAREST);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||P.isRenderTargetTexture||Tt.has(P)){const Ci=Tt.get(P),$e=Tt.get(F);_t.bindFramebuffer(L.READ_FRAMEBUFFER,oo),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,ao);for(let ri=0;ri<ct;ri++)ye?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ci.__webglTexture,z,Lt+ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ci.__webglTexture,z),Ai?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,X,De+ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$e.__webglTexture,X),z!==0?L.blitFramebuffer(Rt,Bt,it,at,Jt,le,it,at,L.COLOR_BUFFER_BIT,L.NEAREST):Ai?L.copyTexSubImage3D(Ve,X,Jt,le,De+ri,Rt,Bt,it,at):L.copyTexSubImage2D(Ve,X,Jt,le,Rt,Bt,it,at);_t.bindFramebuffer(L.READ_FRAMEBUFFER,null),_t.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ai?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Ve,X,Jt,le,De,it,at,ct,oe,Ft,Te.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Ve,X,Jt,le,De,it,at,ct,oe,Te.data):L.texSubImage3D(Ve,X,Jt,le,De,it,at,ct,oe,Ft,Te):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,X,Jt,le,it,at,oe,Ft,Te.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,X,Jt,le,Te.width,Te.height,oe,Te.data):L.texSubImage2D(L.TEXTURE_2D,X,Jt,le,it,at,oe,Ft,Te);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ui),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ws),L.pixelStorei(L.UNPACK_SKIP_ROWS,fi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,xr),X===0&&F.generateMipmaps&&L.generateMipmap(Ve),_t.unbindTexture()},this.copyTextureToTexture3D=function(P,F,q=null,j=null,z=0){return P.isTexture!==!0&&(Qn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,P=arguments[2],F=arguments[3],z=arguments[4]||0),Qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,F,q,j,z)},this.initRenderTarget=function(P){Tt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),_t.unbindTexture()},this.resetState=function(){T=0,w=0,A=null,_t.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}const xu={type:"change"},Gc={type:"start"},Cd={type:"end"},Fo=new Qr,yu=new An,bx=Math.cos(70*qt.DEG2RAD),Ue=new E,oi=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rl=1e-6;class Sx extends B0{constructor(t,e=null){super(t,e),this.state=me.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ys.ROTATE,MIDDLE:Ys.DOLLY,RIGHT:Ys.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new gs,this._lastTargetPosition=new E,this._quat=new gs().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jh,this._sphericalDelta=new jh,this._scale=1,this._panOffset=new E,this._rotateStart=new et,this._rotateEnd=new et,this._rotateDelta=new et,this._panStart=new et,this._panEnd=new et,this._panDelta=new et,this._dollyStart=new et,this._dollyEnd=new et,this._dollyDelta=new et,this._dollyDirection=new E,this._mouse=new et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tx.bind(this),this._onPointerDown=wx.bind(this),this._onPointerUp=Ex.bind(this),this._onContextMenu=Ix.bind(this),this._onMouseWheel=Px.bind(this),this._onKeyDown=Rx.bind(this),this._onTouchStart=Dx.bind(this),this._onTouchMove=Lx.bind(this),this._onMouseDown=Ax.bind(this),this._onMouseMove=Cx.bind(this),this._interceptControlDown=Ox.bind(this),this._interceptControlUp=Ux.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xu),this.update(),this.state=me.NONE}update(t=null){const e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=oi:i>Math.PI&&(i-=oi),n<-Math.PI?n+=oi:n>Math.PI&&(n-=oi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Ue.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Fo.origin.copy(this.object.position),Fo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fo.direction))<bx?this.object.lookAt(this.target):(yu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fo.intersectPlane(yu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>rl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rl||this._lastTargetPosition.distanceToSquared(this.target)>rl?(this.dispatchEvent(xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?oi/60*this.autoRotateSpeed*t:oi/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;Ue.copy(n).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-oi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(oi*this._rotateDelta.x/e.clientHeight),this._rotateUp(oi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function wx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Tx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ex(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cd),this.state=me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ax(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ys.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=me.DOLLY;break;case Ys.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}break;case Ys.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Gc)}function Cx(s){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Px(s){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(s.preventDefault(),this.dispatchEvent(Gc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Cd))}function Rx(s){this.enabled!==!1&&this._handleKeyDown(s)}function Dx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=me.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=me.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Gc)}function Lx(s){switch(this._trackPointer(s),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=me.NONE}}function Ix(s){this.enabled!==!1&&s.preventDefault()}function Ox(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ux(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Pd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class to{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Nx=new zc(-1,1,1,-1,0,1);class Fx extends Qt{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}}const Bx=new Fx;class Rd{constructor(t){this._mesh=new W(Bx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Nx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class sc extends to{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof kt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ia.clone(t.uniforms),this.material=new kt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Rd(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Mu extends to{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class zx extends to{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class kx{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new et);this._width=i.width,this._height=i.height,e=new Gi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new sc(Pd),this.copyPass.material.blending=fn,this.clock=new bd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Mu!==void 0&&(o instanceof Mu?i=!0:o instanceof zx&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Gx extends to{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const Hx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class or extends to{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gi(r,o,{type:pn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Gi(r,o,{type:pn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Gi(r,o,{type:pn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Hx;this.highPassUniforms=ia.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Pd;this.copyUniforms=ia.clone(h.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:he,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new ti,this.fsQuad=new Rd(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=or.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new kt({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new kt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}or.BlurDirectionX=new et(1,0);or.BlurDirectionY=new et(0,1);function hn(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Dd(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Wr={duration:.5,overwrite:!1,delay:0},Hc,We,Me,Li=1e8,pe=1/Li,rc=Math.PI*2,Vx=rc/4,Wx=0,Ld=Math.sqrt,Xx=Math.cos,Yx=Math.sin,He=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},vn=function(t){return typeof t=="number"},Vc=function(t){return typeof t>"u"},$i=function(t){return typeof t=="object"},li=function(t){return t!==!1},Wc=function(){return typeof window<"u"},Bo=function(t){return Ee(t)||He(t)},Id=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ke=Array.isArray,qx=/random\([^)]+\)/g,jx=/,\s*/g,bu=/(?:-?\.?\d|\.)+/gi,Od=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ws=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,ol=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ud=/[+-]=-?[.\d]+/,Zx=/[^,'"\[\]\s]+/gi,Kx=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Se,Wi,oc,Xc,wi={},oa={},Nd,Fd=function(t){return(oa=ar(t,wi))&&di},Yc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Xr=function(t,e){return!e&&console.warn(t)},Bd=function(t,e){return t&&(wi[t]=e)&&oa&&(oa[t]=e)||wi},Yr=function(){return 0},$x={suppressEvents:!0,isStart:!0,kill:!1},Zo={suppressEvents:!0,kill:!1},Jx={suppressEvents:!0},qc={},On=[],ac={},zd,gi={},al={},Su=30,Ko=[],jc="",Zc=function(t){var e=t[0],i,n;if($i(e)||Ee(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Ko.length;n--&&!Ko[n].targetTest(e););i=Ko[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new lf(t[n],i)))||t.splice(n,1);return t},us=function(t){return t._gsap||Zc(Ii(t))[0]._gsap},kd=function(t,e,i){return(i=t[e])&&Ee(i)?t[e]():Vc(i)&&t.getAttribute&&t.getAttribute(e)||i},ci=function(t,e){return(t=t.split(",")).forEach(e)||t},Ce=function(t){return Math.round(t*1e5)/1e5||0},be=function(t){return Math.round(t*1e7)/1e7||0},Ks=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},Qx=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},aa=function(){var t=On.length,e=On.slice(0),i,n;for(ac={},On.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Kc=function(t){return!!(t._initted||t._startAt||t.add)},Gd=function(t,e,i,n){On.length&&!We&&aa(),t.render(e,i,!!(We&&e<0&&Kc(t))),On.length&&!We&&aa()},Hd=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Zx).length<2?e:He(t)?t.trim():t},Vd=function(t){return t},Ti=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},ty=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},ar=function(t,e){for(var i in e)t[i]=e[i];return t},wu=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=$i(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},la=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},zr=function(t){var e=t.parent||Se,i=t.keyframes?ty(Ke(t.keyframes)):Ti;if(li(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},ey=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},Wd=function(t,e,i,n,r){var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},Ma=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},Bn=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ds=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},iy=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},lc=function(t,e,i,n){return t._startAt&&(We?t._startAt.revert(Zo):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},ny=function s(t){return!t||t._ts&&s(t.parent)},Tu=function(t){return t._repeat?lr(t._tTime,t=t.duration()+t._rDelay)*t:0},lr=function(t,e){var i=Math.floor(t=be(t/e));return t&&i===t?i-1:i},ca=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},ba=function(t){return t._end=be(t._start+(t._tDur/Math.abs(t._ts||t._rts||pe)||0))},Sa=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=be(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),ba(t),i._dirty||ds(i,t)),t},Xd=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=ca(t.rawTime(),e),(!e._dur||eo(0,e.totalDuration(),i)-e._tTime>pe)&&e.render(i,!0)),ds(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-pe}},Yi=function(t,e,i,n){return e.parent&&Bn(e),e._start=be((vn(i)?i:!i&&ha(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Se?Ri(t,i,e):t._time)+e._delay),e._end=be(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Wd(t,e,"_first","_last",t._sort?"_start":0),ha(e)||(t._recent=e),n||Xd(t,e),t._ts<0&&Sa(t,t._tTime),t},Yd=function(t,e){return(wi.ScrollTrigger||Yc("scrollTrigger",e))&&wi.ScrollTrigger.create(e,t)},qd=function(t,e,i,n,r){if(Jc(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!We&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&zd!==_i.frame)return On.push(t),t._lazy=[r,n],1},sy=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},ha=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},ry=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&sy(t)&&!(!t._initted&&ha(t))||(t._ts<0||t._dp._ts<0)&&!ha(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=eo(0,t._tDur,e),h=lr(l,a),t._yoyo&&h&1&&(o=1-o),h!==lr(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||We||n||t._zTime===pe||!e&&t._zTime){if(!t._initted&&qd(t,e,n,i,l))return;for(u=t._zTime,t._zTime=e||(i?pe:0),i||(i=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&lc(t,e,i,!0),t._onUpdate&&!i&&xi(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&xi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Bn(t,1),!i&&!We&&(xi(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},oy=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},cr=function(t,e,i,n){var r=t._repeat,o=be(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:be(o*(r+1)+t._rDelay*r):o,a>0&&!n&&Sa(t,t._tTime=t._tDur*a),t.parent&&ba(t),i||ds(t.parent,t),t},Eu=function(t){return t instanceof ai?ds(t):cr(t,t._dur)},ay={_start:0,endTime:Yr,totalDuration:Yr},Ri=function s(t,e,i){var n=t.labels,r=t._recent||ay,o=t.duration()>=Li?r.endTime(!1):t._dur,a,l,c;return He(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(Ke(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},kr=function(t,e,i){var n=vn(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=li(l.vars.inherit)&&l.parent;o.immediateRender=li(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Oe(e[0],o,e[r+1])},Gn=function(t,e){return t||t===0?e(t):e},eo=function(t,e,i){return i<t?t:i>e?e:i},je=function(t,e){return!He(t)||!(e=Kx.exec(t))?"":e[1]},ly=function(t,e,i){return Gn(i,function(n){return eo(t,e,n)})},cc=[].slice,jd=function(t,e){return t&&$i(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&$i(t[0]))&&!t.nodeType&&t!==Wi},cy=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return He(n)&&!e||jd(n,1)?(r=i).push.apply(r,Ii(n)):i.push(n)})||i},Ii=function(t,e,i){return Me&&!e&&Me.selector?Me.selector(t):He(t)&&!i&&(oc||!hr())?cc.call((e||Xc).querySelectorAll(t),0):Ke(t)?cy(t,i):jd(t)?cc.call(t,0):t?[t]:[]},hc=function(t){return t=Ii(t)[0]||Xr("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Ii(e,i.querySelectorAll?i:i===t?Xr("Invalid scope")||Xc.createElement("div"):t)}},Zd=function(t){return t.sort(function(){return .5-Math.random()})},Kd=function(t){if(Ee(t))return t;var e=$i(t)?t:{each:t},i=fs(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,h=n,u=n;return He(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(d,f,v){var g=(v||e).length,m=o[g],p,x,y,_,S,T,w,A,M;if(!m){if(M=e.grid==="auto"?0:(e.grid||[1,Li])[1],!M){for(w=-Li;w<(w=v[M++].getBoundingClientRect().left)&&M<g;);M<g&&M--}for(m=o[g]=[],p=l?Math.min(M,g)*h-.5:n%M,x=M===Li?0:l?g*u/M-.5:n/M|0,w=0,A=Li,T=0;T<g;T++)y=T%M-p,_=x-(T/M|0),m[T]=S=c?Math.abs(c==="y"?_:y):Ld(y*y+_*_),S>w&&(w=S),S<A&&(A=S);n==="random"&&Zd(m),m.max=w-A,m.min=A,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(M>g?g-1:c?c==="y"?g/M:M:Math.max(M,g/M))||0)*(n==="edges"?-1:1),m.b=g<0?r-g:r,m.u=je(e.amount||e.each)||0,i=i&&g<0?by(i):i}return g=(m[d]-m.min)/m.max||0,be(m.b+(i?i(g):g)*m.v)+m.u}},uc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=be(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(vn(i)?0:je(i))}},$d=function(t,e){var i=Ke(t),n,r;return!i&&$i(t)&&(n=i=t.radius||Li,t.values?(t=Ii(t.values),(r=!vn(t[0]))&&(n*=n)):t=uc(t.increment)),Gn(e,i?Ee(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Li,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-a,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-a),d<c&&(c=d,h=u);return h=!n||c<=n?t[h]:o,r||h===o||vn(o)?h:h+je(o)}:uc(t))},Jd=function(t,e,i,n){return Gn(Ke(t)?!e:i===!0?!!(i=0):!n,function(){return Ke(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},hy=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},uy=function(t,e){return function(i){return t(parseFloat(i))+(e||je(i))}},dy=function(t,e,i){return tf(t,e,0,1,i)},Qd=function(t,e,i){return Gn(i,function(n){return t[~~e(n)]})},fy=function s(t,e,i){var n=e-t;return Ke(t)?Qd(t,s(0,t.length),e):Gn(i,function(r){return(n+(r-t)%n)%n+t})},py=function s(t,e,i){var n=e-t,r=n*2;return Ke(t)?Qd(t,s(0,t.length-1),e):Gn(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},qr=function(t){return t.replace(qx,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(jx);return Jd(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},tf=function(t,e,i,n,r){var o=e-t,a=n-i;return Gn(r,function(l){return i+((l-t)/o*a||0)})},my=function s(t,e,i,n){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var o=He(t),a={},l,c,h,u,d;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(Ke(t)&&!Ke(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(v){v*=u;var g=Math.min(d,~~v);return h[g](v-g)},i=e}else n||(t=ar(Ke(t)?[]:{},t));if(!h){for(l in e)$c.call(a,t,l,"get",e[l]);r=function(v){return eh(v,a)||(o?t.p:t)}}}return Gn(i,r)},Au=function(t,e,i){var n=t.labels,r=Li,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},xi=function(t,e,i){var n=t.vars,r=n[e],o=Me,a=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&On.length&&aa(),a&&(Me=a),h=l?r.apply(c,l):r.call(c),Me=o,h},Lr=function(t){return Bn(t),t.scrollTrigger&&t.scrollTrigger.kill(!!We),t.progress()<1&&xi(t,"onInterrupt"),t},Xs,ef=[],nf=function(t){if(t)if(t=!t.name&&t.default||t,Wc()||t.headless){var e=t.name,i=Ee(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:Yr,render:eh,add:$c,kill:Ly,modifier:Dy,rawVars:0},o={targetTest:0,get:0,getSetter:th,aliases:{},register:0};if(hr(),t!==n){if(gi[e])return;Ti(n,Ti(la(t,r),o)),ar(n.prototype,ar(r,la(t,o))),gi[n.prop=e]=n,t.targetTest&&(Ko.push(n),qc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Bd(e,n),t.register&&t.register(di,n,hi)}else ef.push(t)},_e=255,Ir={aqua:[0,_e,_e],lime:[0,_e,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,_e],navy:[0,0,128],white:[_e,_e,_e],olive:[128,128,0],yellow:[_e,_e,0],orange:[_e,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[_e,0,0],pink:[_e,192,203],cyan:[0,_e,_e],transparent:[_e,_e,_e,0]},ll=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*_e+.5|0},sf=function(t,e,i){var n=t?vn(t)?[t>>16,t>>8&_e,t&_e]:0:Ir.black,r,o,a,l,c,h,u,d,f,v;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ir[t])n=Ir[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&_e,n&_e,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&_e,t&_e]}else if(t.substr(0,3)==="hsl"){if(n=v=t.match(bu),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=ll(l+1/3,r,o),n[1]=ll(l,r,o),n[2]=ll(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(Od),i&&n.length<4&&(n[3]=1),n}else n=t.match(bu)||Ir.transparent;n=n.map(Number)}return e&&!v&&(r=n[0]/_e,o=n[1]/_e,a=n[2]/_e,u=Math.max(r,o,a),d=Math.min(r,o,a),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(o-a)/f+(o<a?6:0):u===o?(a-r)/f+2:(r-o)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},rf=function(t){var e=[],i=[],n=-1;return t.split(Un).forEach(function(r){var o=r.match(Ws)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},Cu=function(t,e,i){var n="",r=(t+n).match(Un),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=sf(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(h=rf(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(Un,"1").split(Ws),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split(Un),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},Un=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ir)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),gy=/hsl[a]?\(/,of=function(t){var e=t.join(" "),i;if(Un.lastIndex=0,Un.test(e))return i=gy.test(e),t[1]=Cu(t[1],i),t[0]=Cu(t[0],i,rf(t[1])),!0},jr,_i=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,d,f,v=function g(m){var p=s()-n,x=m===!0,y,_,S,T;if((p>t||p<0)&&(i+=p-e),n+=p,S=n-i,y=S-o,(y>0||x)&&(T=++u.frame,d=S-u.time*1e3,u.time=S=S/1e3,o+=y+(y>=r?0:r-y),_=1),x||(l=c(g)),_)for(f=0;f<a.length;f++)a[f](S,d,T,m)};return u={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){Nd&&(!oc&&Wc()&&(Wi=oc=window,Xc=Wi.document||{},wi.gsap=di,(Wi.gsapVersions||(Wi.gsapVersions=[])).push(di.version),Fd(oa||Wi.GreenSockGlobals||!Wi.gsap&&Wi||{}),ef.forEach(nf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,o-u.time*1e3+1|0)},jr=1,v(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),jr=0,c=Yr},lagSmoothing:function(m,p){t=m||1/0,e=Math.min(p||33,t)},fps:function(m){r=1e3/(m||240),o=u.time*1e3+r},add:function(m,p,x){var y=p?function(_,S,T,w){m(_,S,T,w),u.remove(y)}:m;return u.remove(m),a[x?"unshift":"push"](y),hr(),y},remove:function(m,p){~(p=a.indexOf(m))&&a.splice(p,1)&&f>=p&&f--},_listeners:a},u})(),hr=function(){return!jr&&_i.wake()},ie={},vy=/^[\d.\-M][\d.\-,\s]/,_y=/["']/g,xy=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(_y,"").trim():+c,n=l.substr(a+1).trim();return e},yy=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},My=function(t){var e=(t+"").split("("),i=ie[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[xy(e[1])]:yy(t).split(",").map(Hd)):ie._CE&&vy.test(t)?ie._CE("",t):i},by=function(t){return function(e){return 1-t(1-e)}},fs=function(t,e){return t&&(Ee(t)?t:ie[t]||My(t))||e},Ms=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return ci(t,function(a){ie[a]=wi[a]=r,ie[o=a.toLowerCase()]=i;for(var l in r)ie[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ie[a+"."+l]=r[l]}),r},af=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},cl=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/rc*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*Yx((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:af(a);return r=rc/r,l.config=function(c,h){return s(t,c,h)},l},hl=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:af(i);return n.config=function(r){return s(t,r)},n};ci("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Ms(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});ie.Linear.easeNone=ie.none=ie.Linear.easeIn;Ms("Elastic",cl("in"),cl("out"),cl());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Ms("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Ms("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Ms("Circ",function(s){return-(Ld(1-s*s)-1)});Ms("Sine",function(s){return s===1?1:-Xx(s*Vx)+1});Ms("Back",hl("in"),hl("out"),hl());ie.SteppedEase=ie.steps=wi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-pe;return function(a){return((n*eo(0,o,a)|0)+r)*i}}};Wr.ease=ie["quad.out"];ci("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return jc+=s+","+s+"Params,"});var lf=function(t,e){this.id=Wx++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:kd,this.set=e?e.getSetter:th},Zr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,cr(this,+e.duration,1,1),this.data=e.data,Me&&(this._ctx=Me,Me.data.push(this)),jr||_i.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,cr(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(hr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Sa(this,i),!r._dp||r.parent||Xd(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Yi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===pe||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Gd(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Tu(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Tu(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?lr(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-pe?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?ca(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-pe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(eo(-Math.abs(this._delay),a,r),n!==!1),ba(this),iy(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{hr(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==pe,o;if(r)for(this._tTime-=pe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+pe){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=be(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Yi(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(li(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?ca(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=Jx);var n=We;return We=i,Kc(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),We=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Eu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Eu(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Ri(this,i),li(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,li(n)),this._dur||(this._zTime=-pe),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-pe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-pe,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-pe)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=Ee(i)?i:Vd,l=function(){var h=n.then;n.then=null,r&&r(),Ee(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Lr(this)},s})();Ti(Zr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-pe,_prom:0,_ps:!1,_rts:1});var ai=(function(s){Dd(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=li(i.sortChildren),Se&&Yi(i.parent||Se,hn(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&Yd(hn(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return kr(0,arguments,this),this},e.from=function(n,r,o){return kr(1,arguments,this),this},e.fromTo=function(n,r,o,a){return kr(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,zr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Oe(n,r,Ri(this,o),1),this},e.call=function(n,r,o){return Yi(this,Oe.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Oe(n,o,Ri(this,l)),this},e.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,zr(o).immediateRender=li(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},e.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,zr(a).immediateRender=li(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:be(n),u=this._zTime<0!=n<0&&(this._initted||!c),d,f,v,g,m,p,x,y,_,S,T,w;if(this!==Se&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),d=h,_=this._start,y=this._ts,p=!y,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,o);if(d=be(h%m),h===l?(g=this._repeat,d=c):(S=be(h/m),g=~~S,g&&g===S&&(d=c,g--),d>c&&(d=c)),S=lr(this._tTime,m),!a&&this._tTime&&S!==g&&this._tTime-S*m-this._dur<=0&&(S=g),T&&g&1&&(d=c-d,w=1),g!==S&&!this._lock){var A=T&&S&1,M=A===(T&&g&1);if(g<S&&(A=!A),a=A?0:h%c?c:h,this._lock=1,this.render(a||(w?0:be(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,S=g),a&&a!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,M&&(this._lock=2,a=A?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=oy(this,be(a),be(d)),x&&(h-=d-(d=x._start))),this._tTime=h,this._time=d,this._act=!!y,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!S&&(xi(this,"onStart"),this._tTime!==h))return this;if(d>=a&&n>=0)for(f=this._first;f;){if(v=f._next,(f._act||d>=f._start)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,r,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,o),d!==this._time||!this._ts&&!p){x=0,v&&(h+=this._zTime=-pe);break}}f=v}else{f=this._last;for(var b=n<0?n:d;f;){if(v=f._prev,(f._act||b<=f._end)&&f._ts&&x!==f){if(f.parent!==this)return this.render(n,r,o);if(f.render(f._ts>0?(b-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(b-f._start)*f._ts,r,o||We&&Kc(f)),d!==this._time||!this._ts&&!p){x=0,v&&(h+=this._zTime=b?-pe:pe);break}}f=v}}if(x&&!r&&(this.pause(),x.render(d>=a?0:-pe)._zTime=d>=a?1:-1,this._ts))return this._start=_,ba(this),this.render(n,r,o);this._onUpdate&&!r&&xi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(_===this._start||Math.abs(y)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Bn(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(xi(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(vn(r)||(r=Ri(this,r,n)),!(n instanceof Zr)){if(Ke(n))return n.forEach(function(a){return o.add(a,r)}),this;if(He(n))return this.addLabel(n,r);if(Ee(n))n=Oe.delayedCall(0,n);else return this}return this!==n?Yi(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Li);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Oe?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return He(n)?this.removeLabel(n):Ee(n)?this.killTweensOf(n):(n.parent===this&&Ma(this,n),n===this._recent&&(this._recent=this._last),ds(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=be(_i.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Ri(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=Oe.delayedCall(0,r||Yr,o);return a.data="isPause",this._hasPause=1,Yi(this,a,Ri(this,n))},e.removePause=function(n){var r=this._first;for(n=Ri(this,n);r;)r._start===n&&r.data==="isPause"&&Bn(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Rn!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=Ii(n),l=this._first,c=vn(r),h;l;)l instanceof Oe?Qx(l._targets,a)&&(c?(!Rn||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=Ri(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,v=Oe.to(o,Ti({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||pe,onStart:function(){if(o.pause(),!f){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());v._dur!==m&&cr(v,m,0,1).render(v._time,!0,!0),f=1}h&&h.apply(v,u||[])}},r));return d?v.render(0):v},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,Ti({startAt:{time:Ri(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Au(this,Ri(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Au(this,Ri(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+pe)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=be(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return ds(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),ds(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=Li,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Yi(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=be(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;cr(o,o===Se&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Se._ts&&(Gd(Se,ca(n,Se)),zd=_i.frame),_i.frame>=Su){Su+=Si.autoSleep||120;var r=Se._first;if((!r||!r._ts)&&Si.autoSleep&&_i._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||_i.sleep()}}},t})(Zr);Ti(ai.prototype,{_lock:0,_hasPause:0,_forcing:0});var Sy=function(t,e,i,n,r,o,a){var l=new hi(this._pt,t,e,0,1,ff,null,r),c=0,h=0,u,d,f,v,g,m,p,x;for(l.b=i,l.e=n,i+="",n+="",(p=~n.indexOf("random("))&&(n=qr(n)),o&&(x=[i,n],o(x,t,e),i=x[0],n=x[1]),d=i.match(ol)||[];u=ol.exec(n);)v=u[0],g=n.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),v!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:v.charAt(1)==="="?Ks(m,v)-m:parseFloat(v)-m,m:f&&f<4?Math.round:0},c=ol.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(Ud.test(n)||p)&&(l.e=0),this._pt=l,l},$c=function(t,e,i,n,r,o,a,l,c,h){Ee(n)&&(n=n(r||0,t,o));var u=t[e],d=i!=="get"?i:Ee(u)?c?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Ee(u)?c?Cy:uf:Qc,v;if(He(n)&&(~n.indexOf("random(")&&(n=qr(n)),n.charAt(1)==="="&&(v=Ks(d,n)+(je(d)||0),(v||v===0)&&(n=v))),!h||d!==n||dc)return!isNaN(d*n)&&n!==""?(v=new hi(this._pt,t,e,+d||0,n-(d||0),typeof u=="boolean"?Ry:df,0,f),c&&(v.fp=c),a&&v.modifier(a,this,t),this._pt=v):(!u&&!(e in t)&&Yc(e,n),Sy.call(this,t,e,d,n,f,l||Si.stringFilter,c))},wy=function(t,e,i,n,r){if(Ee(t)&&(t=Gr(t,r,e,i,n)),!$i(t)||t.style&&t.nodeType||Ke(t)||Id(t))return He(t)?Gr(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=Gr(t[a],r,e,i,n);return o},cf=function(t,e,i,n,r,o){var a,l,c,h;if(gi[t]&&(a=new gi[t]).init(r,a.rawVars?e[t]:wy(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new hi(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==Xs))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Rn,dc,Jc=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,d=n.keyframes,f=n.autoRevert,v=t._dur,g=t._startAt,m=t._targets,p=t.parent,x=p&&p.data==="nested"?p.vars.targets:m,y=t._overwrite==="auto"&&!Hc,_=t.timeline,S=n.easeReverse||u,T,w,A,M,b,R,U,I,V,k,O,G,B;if(_&&(!d||!r)&&(r="none"),t._ease=fs(r,Wr.ease),t._rEase=S&&(fs(S)||t._ease),t._from=!_&&!!n.runBackwards,t._from&&(t.ratio=1),!_||d&&!n.stagger){if(I=m[0]?us(m[0]).harness:0,G=I&&n[I.prop],T=la(n,qc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&a&&!f?g.render(-1,!0):g.revert(h&&v?Zo:$x),g._lazy=0),o){if(Bn(t._startAt=Oe.set(m,Ti({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!g&&li(l),startAt:null,delay:0,onUpdate:c&&function(){return xi(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We||!a&&!f)&&t._startAt.revert(Zo),a&&v&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&v&&!g){if(e&&(a=!1),A=Ti({overwrite:!1,data:"isFromStart",lazy:a&&!g&&li(l),immediateRender:a,stagger:0,parent:p},T),G&&(A[I.prop]=G),Bn(t._startAt=Oe.set(m,A)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(We?t._startAt.revert(Zo):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,pe,pe);else if(!e)return}for(t._pt=t._ptCache=0,l=v&&li(l)||l&&!v,w=0;w<m.length;w++){if(b=m[w],U=b._gsap||Zc(m)[w]._gsap,t._ptLookup[w]=k={},ac[U.id]&&On.length&&aa(),O=x===m?w:x.indexOf(b),I&&(V=new I).init(b,G||T,t,O,x)!==!1&&(t._pt=M=new hi(t._pt,b,V.name,0,1,V.render,V,0,V.priority),V._props.forEach(function(J){k[J]=M}),V.priority&&(R=1)),!I||G)for(A in T)gi[A]&&(V=cf(A,T,t,O,b,x))?V.priority&&(R=1):k[A]=M=$c.call(t,b,A,"get",T[A],O,x,0,n.stringFilter);t._op&&t._op[w]&&t.kill(b,t._op[w]),y&&t._pt&&(Rn=t,Se.killTweensOf(b,k,t.globalTime(e)),B=!t.parent,Rn=0),t._pt&&l&&(ac[U.id]=1)}R&&pf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!B,d&&e<=0&&_.render(Li,!0,!0)},Ty=function(t,e,i,n,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return dc=1,t.vars[e]="+=0",Jc(t,a),dc=0,l?Xr(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Ce(i)+je(u.e)),u.b&&(u.b=h.s+je(u.b))},Ey=function(t,e){var i=t[0]?us(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=ar({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Ay=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(Ke(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},Gr=function(t,e,i,n,r){return Ee(t)?t.call(e,i,n,r):He(t)&&~t.indexOf("random(")?qr(t):t},ua=jc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",hf={};ci(ua+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return hf[s]=1});ua=ua.split(",");var Oe=(function(s){Dd(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:zr(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,v=l.keyframes,g=l.defaults,m=l.scrollTrigger,p=n.parent||Se,x=(Ke(i)||Id(i)?vn(i[0]):"length"in n)?[i]:Ii(i),y,_,S,T,w,A,M,b;if(a._targets=x.length?Zc(x):Xr("GSAP target "+i+" not found. https://gsap.com",!Si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,v||d||Bo(c)||Bo(h)){n=a.vars;var R=n.easeReverse||n.yoyoEase;if(y=a.timeline=new ai({data:"nested",defaults:g||{},targets:p&&p.data==="nested"?p.vars.targets:x}),y.kill(),y.parent=y._dp=hn(a),y._start=0,d||Bo(c)||Bo(h)){if(T=x.length,M=d&&Kd(d),$i(d))for(w in d)~ua.indexOf(w)&&(b||(b={}),b[w]=d[w]);for(_=0;_<T;_++)S=la(n,hf),S.stagger=0,R&&(S.easeReverse=R),b&&ar(S,b),A=x[_],S.duration=+Gr(c,hn(a),_,A,x),S.delay=(+Gr(h,hn(a),_,A,x)||0)-a._delay,!d&&T===1&&S.delay&&(a._delay=h=S.delay,a._start+=h,S.delay=0),y.to(A,S,M?M(_,A,x):0),y._ease=ie.none;y.duration()?c=h=0:a.timeline=0}else if(v){zr(Ti(y.vars.defaults,{ease:"none"})),y._ease=fs(v.ease||n.ease||"none");var U=0,I,V,k;if(Ke(v))v.forEach(function(O){return y.to(x,O,">")}),y.duration();else{S={};for(w in v)w==="ease"||w==="easeEach"||Ay(w,v[w],S,v.easeEach);for(w in S)for(I=S[w].sort(function(O,G){return O.t-G.t}),U=0,_=0;_<I.length;_++)V=I[_],k={ease:V.e,duration:(V.t-(_?I[_-1].t:0))/100*c},k[w]=V.v,y.to(x,k,U),U+=k.duration;y.duration()<c&&y.to({},{duration:c-y.duration()})}}c||a.duration(c=y.duration())}else a.timeline=0;return f===!0&&!Hc&&(Rn=hn(a),Se.killTweensOf(x),Rn=0),Yi(p,hn(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!v&&a._start===be(p._time)&&li(u)&&ny(hn(a))&&p.data!=="nested")&&(a._tTime=-pe,a.render(Math.max(0,-h)||0)),m&&Yd(hn(a),m),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-pe&&!h?l:n<pe?0:n,d,f,v,g,m,p,x,y;if(!c)ry(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,y=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,r,o);if(d=be(u%g),u===l?(v=this._repeat,d=c):(m=be(u/g),v=~~m,v&&v===m?(d=c,v--):d>c&&(d=c)),p=this._yoyo&&v&1,p&&(d=c-d),m=lr(this._tTime,g),d===a&&!o&&this._initted&&v===m)return this._tTime=u,this;v!==m&&this.vars.repeatRefresh&&!p&&!this._lock&&d!==g&&this._initted&&(this._lock=o=1,this.render(be(g*v),!0).invalidate()._lock=0)}if(!this._initted){if(qd(this,h?n:d,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==m))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var _=d<a;if(_!==this._inv){var S=_?a:c-a;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=S?(_?-1:1)/S:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(d/c);if(this._from&&(this.ratio=x=1-x),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!m&&(xi(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(x,f.d),f=f._next;y&&y.render(n<0?n:y._dur*y._ease(d/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&lc(this,n,r,o),xi(this,"onUpdate")),this._repeat&&v!==m&&this.vars.onRepeat&&!r&&this.parent&&xi(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&lc(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Bn(this,1),!r&&!(h&&!a)&&(u||a||p)&&(xi(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){jr||_i.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Jc(this,c),h=this._ease(c/this._dur),Ty(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(Sa(this,0),this.parent||Wd(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Lr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!We),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Rn&&Rn.vars.overwrite!==!0)._first||Lr(this),this.parent&&o!==this.timeline.totalDuration()&&cr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Ii(n):a,c=this._ptLookup,h=this._pt,u,d,f,v,g,m,p;if((!r||r==="all")&&ey(a,l))return r==="all"&&(this._pt=0),Lr(this);for(u=this._op=this._op||[],r!=="all"&&(He(r)&&(g={},ci(r,function(x){return g[x]=1}),r=g),r=Ey(a,r)),p=a.length;p--;)if(~l.indexOf(a[p])){d=c[p],r==="all"?(u[p]=r,v=d,f={}):(f=u[p]=u[p]||{},v=r);for(g in v)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Ma(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&Lr(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return kr(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return kr(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return Se.killTweensOf(n,r,o)},t})(Zr);Ti(Oe.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ci("staggerTo,staggerFrom,staggerFromTo",function(s){Oe[s]=function(){var t=new ai,e=cc.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Qc=function(t,e,i){return t[e]=i},uf=function(t,e,i){return t[e](i)},Cy=function(t,e,i,n){return t[e](n.fp,i)},Py=function(t,e,i){return t.setAttribute(e,i)},th=function(t,e){return Ee(t[e])?uf:Vc(t[e])&&t.setAttribute?Py:Qc},df=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Ry=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ff=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},eh=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Dy=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},Ly=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Ma(this,e,"_pt"):e.dep||(i=1),e=n;return!i},Iy=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},pf=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},hi=(function(){function s(e,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||df,this.d=l||this,this.set=c||Qc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=Iy,this.m=i,this.mt=r,this.tween=n},s})();ci(jc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return qc[s]=1});wi.TweenMax=wi.TweenLite=Oe;wi.TimelineLite=wi.TimelineMax=ai;Se=new ai({sortChildren:!1,defaults:Wr,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=of;var ps=[],$o={},Oy=[],Pu=0,Uy=0,ul=function(t){return($o[t]||Oy).map(function(e){return e()})},Kr=function(){var t=Date.now(),e=[];t-Pu>2&&(ul("matchMediaInit"),ps.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=Wi.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),ul("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Pu=t,ul("matchMedia"))},mf=(function(){function s(e,i){this.selector=i&&hc(i),this.data=[],this._r=[],this.isReverted=!1,this.id=Uy++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){Ee(i)&&(r=n,n=i,i=Ee);var o=this,a=function(){var c=Me,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=hc(r)),Me=o,u=n.apply(o,arguments),Ee(u)&&o._r.push(u),Me=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===Ee?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Me;Me=null,i(this),Me=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof Oe&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof ai?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Oe)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=ps.length;o--;)ps[o].id===this.id&&ps.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Kr):a.removeEventListener("change",Kr)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),Ny=(function(){function s(e){this.contexts=[],this.scope=e,Me&&Me.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){$i(i)||(i={matches:i});var o=new mf(0,r||this.scope),a=o.conditions={},l,c,h;Me&&!o.selector&&(o.selector=Me.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=Wi.matchMedia(i[c]),l&&(ps.indexOf(o)<0&&ps.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Kr):l.addEventListener("change",Kr),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),da={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return nf(n)})},timeline:function(t){return new ai(t)},getTweensOf:function(t,e){return Se.getTweensOf(t,e)},getProperty:function(t,e,i,n){He(t)&&(t=Ii(t)[0]);var r=us(t||{}).get,o=i?Vd:Hd;return i==="native"&&(i=""),t&&(e?o((gi[e]&&gi[e].get||r)(t,e,i,n)):function(a,l,c){return o((gi[a]&&gi[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=Ii(t),t.length>1){var n=t.map(function(h){return di.quickSetter(h,e,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}t=t[0]||{};var o=gi[e],a=us(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Xs._pt=0,u.init(t,i?h+i:h,Xs,0,[t]),u.render(1,u),Xs._pt&&eh(1,Xs)}:a.set(t,l);return o?c:function(h){return c(t,l,i?h+i:h,a,1)}},quickTo:function(t,e,i){var n,r=di.to(t,Ti((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Se.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=fs(t.ease,Wr.ease)),wu(Wr,t||{})},config:function(t){return wu(Si,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!gi[a]&&!wi[a]&&Xr(e+" effect requires "+a+" plugin.")}),al[e]=function(a,l,c){return i(Ii(a),Ti(l||{},r),c)},o&&(ai.prototype[e]=function(a,l,c){return this.add(al[e](a,$i(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){ie[t]=fs(e)},parseEase:function(t,e){return arguments.length?fs(t,e):ie},getById:function(t){return Se.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new ai(t),n,r;for(i.smoothChildTiming=li(t.smoothChildTiming),Se.remove(i),i._dp=0,i._time=i._tTime=Se._time,n=Se._first;n;)r=n._next,(e||!(!n._dur&&n instanceof Oe&&n.vars.onComplete===n._targets[0]))&&Yi(i,n,n._start-n._delay),n=r;return Yi(Se,i,0),i},context:function(t,e){return t?new mf(t,e):Me},matchMedia:function(t){return new Ny(t)},matchMediaRefresh:function(){return ps.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||Kr()},addEventListener:function(t,e){var i=$o[t]||($o[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=$o[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:fy,wrapYoyo:py,distribute:Kd,random:Jd,snap:$d,normalize:dy,getUnit:je,clamp:ly,splitColor:sf,toArray:Ii,selector:hc,mapRange:tf,pipe:hy,unitize:uy,interpolate:my,shuffle:Zd},install:Fd,effects:al,ticker:_i,updateRoot:ai.updateRoot,plugins:gi,globalTimeline:Se,core:{PropTween:hi,globals:Bd,Tween:Oe,Timeline:ai,Animation:Zr,getCache:us,_removeLinkedListItem:Ma,reverting:function(){return We},context:function(t){return t&&Me&&(Me.data.push(t),t._ctx=Me),Me},suppressOverwrites:function(t){return Hc=t}}};ci("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return da[s]=Oe[s]});_i.add(ai.updateRoot);Xs=da.to({},{duration:0});var Fy=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},By=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=Fy(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},dl=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(He(r)&&(l={},ci(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}By(a,r)}}}},di=da.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)We?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},dl("roundProps",uc),dl("modifiers"),dl("snap",$d))||da;Oe.version=ai.version=di.version="3.15.1";Nd=1;Wc()&&hr();ie.Power0;ie.Power1;ie.Power2;ie.Power3;ie.Power4;ie.Linear;ie.Quad;ie.Cubic;ie.Quart;ie.Quint;ie.Strong;ie.Elastic;ie.Back;ie.SteppedEase;ie.Bounce;ie.Sine;ie.Expo;ie.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ru,Dn,$s,ih,ls,Du,nh,zy=function(){return typeof window<"u"},_n={},es=180/Math.PI,Js=Math.PI/180,ks=Math.atan2,Lu=1e8,sh=/([A-Z])/g,ky=/(left|right|width|margin|padding|x)/i,Gy=/[\s,\(]\S/,Zi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},fc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Hy=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},Vy=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Wy=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Xy=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},gf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},vf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Yy=function(t,e,i){return t.style[e]=i},qy=function(t,e,i){return t.style.setProperty(e,i)},jy=function(t,e,i){return t._gsap[e]=i},Zy=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},Ky=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},$y=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},we="transform",ui=we+"Origin",Jy=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in _n&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Zi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=un(n,a)}):this.tfm[t]=o.x?o[t]:un(n,t),t===ui&&(this.tfm.zOrigin=o.zOrigin);else return Zi.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(we)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(ui,e,"")),t=we}(r||e)&&this.props.push(t,e,r[t])},_f=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},Qy=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(sh,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=nh(),(!r||!r.isStart)&&!i[we]&&(_f(i),n.zOrigin&&i[ui]&&(i[ui]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},xf=function(t,e){var i={target:t,props:[],revert:Qy,save:Jy};return t._gsap||di.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},yf,pc=function(t,e){var i=Dn.createElementNS?Dn.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Dn.createElement(t);return i&&i.style?i:Dn.createElement(t)},yi=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(sh,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,ur(e)||e,1)||""},Iu="O,Moz,ms,Ms,Webkit".split(","),ur=function(t,e,i){var n=e||ls,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Iu[o]+t in r););return o<0?null:(o===3?"ms":o>=0?Iu[o]:"")+t},mc=function(){zy()&&window.document&&(Ru=window,Dn=Ru.document,$s=Dn.documentElement,ls=pc("div")||{style:{}},pc("div"),we=ur(we),ui=we+"Origin",ls.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",yf=!!ur("perspective"),nh=di.core.reverting,ih=1)},Ou=function(t){var e=t.ownerSVGElement,i=pc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),$s.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),$s.removeChild(i),r},Uu=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},Mf=function(t){var e,i;try{e=t.getBBox()}catch{e=Ou(t),i=1}return e&&(e.width||e.height)||i||(e=Ou(t)),e&&!e.width&&!e.x&&!e.y?{x:+Uu(t,["x","cx","x1"])||0,y:+Uu(t,["y","cy","y1"])||0,width:0,height:0}:e},bf=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Mf(t))},zn=function(t,e){if(e){var i=t.style,n;e in _n&&e!==ui&&(e=we),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(sh,"-$1").toLowerCase())):i.removeAttribute(e)}},Ln=function(t,e,i,n,r,o){var a=new hi(t._pt,e,i,0,1,o?vf:gf);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},Nu={deg:1,rad:1,turn:1},t1={grid:1,flex:1},kn=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=ls.style,l=ky.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=n==="px",f=n==="%",v,g,m,p;if(n===o||!r||Nu[n]||Nu[o])return r;if(o!=="px"&&!d&&(r=s(t,e,i,"px")),p=t.getCTM&&bf(t),(f||o==="%")&&(_n[e]||~e.indexOf("adius")))return v=p?t.getBBox()[l?"width":"height"]:t[h],Ce(f?r/v*u:r/100*v);if(a[l?"width":"height"]=u+(d?o:n),g=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,p&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===Dn||!g.appendChild)&&(g=Dn.body),m=g._gsap,m&&f&&m.width&&l&&m.time===_i.time&&!m.uncache)return Ce(r/m.width*u);if(f&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=u+n,v=t[h],x?t.style[e]=x:zn(t,e)}else(f||o==="%")&&!t1[yi(g,"display")]&&(a.position=yi(t,"position")),g===t&&(a.position="static"),g.appendChild(ls),v=ls[h],g.removeChild(ls),a.position="absolute";return l&&f&&(m=us(g),m.time=_i.time,m.width=g[h]),Ce(d?v*r/u:v&&r?u/v*r:0)},un=function(t,e,i,n){var r;return ih||mc(),e in Zi&&e!=="transform"&&(e=Zi[e],~e.indexOf(",")&&(e=e.split(",")[0])),_n[e]&&e!=="transform"?(r=Jr(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:pa(yi(t,ui))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=fa[e]&&fa[e](t,e,i)||yi(t,e)||kd(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?kn(t,e,r,i)+i:r},e1=function(t,e,i,n){if(!i||i==="none"){var r=ur(e,t,1),o=r&&yi(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=yi(t,"borderTopColor"))}var a=new hi(this._pt,t.style,e,0,1,ff),l=0,c=0,h,u,d,f,v,g,m,p,x,y,_,S;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=yi(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=t.style[e],t.style[e]=n,n=yi(t,e)||n,g?t.style[e]=g:zn(t,e)),h=[i,n],of(h),i=h[0],n=h[1],d=i.match(Ws)||[],S=n.match(Ws)||[],S.length){for(;u=Ws.exec(n);)m=u[0],x=n.substring(l,u.index),v?v=(v+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(v=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,_=g.substr((f+"").length),m.charAt(1)==="="&&(m=Ks(f,m)+_),p=parseFloat(m),y=m.substr((p+"").length),l=Ws.lastIndex-y.length,y||(y=y||Si.units[e]||_,l===n.length&&(n+=y,a.e+=y)),_!==y&&(f=kn(t,e,g,y)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:f,c:p-f,m:v&&v<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?vf:gf;return Ud.test(n)&&(a.e=0),this._pt=a,a},Fu={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},i1=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=Fu[i]||i,e[1]=Fu[n]||n,e.join(" ")},n1=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],_n[a]&&(l=1,a=a==="transformOrigin"?ui:we),zn(i,a);l&&(zn(i,we),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Jr(i,1),o.uncache=1,_f(n)))}},fa={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new hi(t._pt,e,i,0,0,n1);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},$r=[1,0,0,1,0,0],Sf={},wf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Bu=function(t){var e=yi(t,we);return wf(e)?$r:e.substr(7).match(Od).map(Ce)},rh=function(t,e){var i=t._gsap||us(t),n=t.style,r=Bu(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?$r:r):(r===$r&&!t.offsetParent&&t!==$s&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,$s.appendChild(t)),r=Bu(t),l?n.display=l:zn(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):$s.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},gc=function(t,e,i,n,r,o){var a=t._gsap,l=r||rh(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,d=a.yOffset||0,f=l[0],v=l[1],g=l[2],m=l[3],p=l[4],x=l[5],y=e.split(" "),_=parseFloat(y[0])||0,S=parseFloat(y[1])||0,T,w,A,M;i?l!==$r&&(w=f*m-v*g)&&(A=_*(m/w)+S*(-g/w)+(g*x-m*p)/w,M=_*(-v/w)+S*(f/w)-(f*x-v*p)/w,_=A,S=M):(T=Mf(t),_=T.x+(~y[0].indexOf("%")?_/100*T.width:_),S=T.y+(~(y[1]||y[0]).indexOf("%")?S/100*T.height:S)),n||n!==!1&&a.smooth?(p=_-c,x=S-h,a.xOffset=u+(p*f+x*g)-p,a.yOffset=d+(p*v+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=_,a.yOrigin=S,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[ui]="0px 0px",o&&(Ln(o,a,"xOrigin",c,_),Ln(o,a,"yOrigin",h,S),Ln(o,a,"xOffset",u,a.xOffset),Ln(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",_+" "+S)},Jr=function(t,e){var i=t._gsap||new lf(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=yi(t,ui)||"0",h,u,d,f,v,g,m,p,x,y,_,S,T,w,A,M,b,R,U,I,V,k,O,G,B,J,rt,pt,Ct,Ht,Y,K;return h=u=d=g=m=p=x=y=_=0,f=v=1,i.svg=!!(t.getCTM&&bf(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[we]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[we]!=="none"?l[we]:"")),n.scale=n.rotate=n.translate="none"),w=rh(t,i.svg),i.svg&&(i.uncache?(B=t.getBBox(),c=i.xOrigin-B.x+"px "+(i.yOrigin-B.y)+"px",G=""):G=!e&&t.getAttribute("data-svg-origin"),gc(t,G||c,!!G||i.originIsAbsolute,i.smooth!==!1,w)),S=i.xOrigin||0,T=i.yOrigin||0,w!==$r&&(R=w[0],U=w[1],I=w[2],V=w[3],h=k=w[4],u=O=w[5],w.length===6?(f=Math.sqrt(R*R+U*U),v=Math.sqrt(V*V+I*I),g=R||U?ks(U,R)*es:0,x=I||V?ks(I,V)*es+g:0,x&&(v*=Math.abs(Math.cos(x*Js))),i.svg&&(h-=S-(S*R+T*I),u-=T-(S*U+T*V))):(K=w[6],Ht=w[7],rt=w[8],pt=w[9],Ct=w[10],Y=w[11],h=w[12],u=w[13],d=w[14],A=ks(K,Ct),m=A*es,A&&(M=Math.cos(-A),b=Math.sin(-A),G=k*M+rt*b,B=O*M+pt*b,J=K*M+Ct*b,rt=k*-b+rt*M,pt=O*-b+pt*M,Ct=K*-b+Ct*M,Y=Ht*-b+Y*M,k=G,O=B,K=J),A=ks(-I,Ct),p=A*es,A&&(M=Math.cos(-A),b=Math.sin(-A),G=R*M-rt*b,B=U*M-pt*b,J=I*M-Ct*b,Y=V*b+Y*M,R=G,U=B,I=J),A=ks(U,R),g=A*es,A&&(M=Math.cos(A),b=Math.sin(A),G=R*M+U*b,B=k*M+O*b,U=U*M-R*b,O=O*M-k*b,R=G,k=B),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,p=180-p),f=Ce(Math.sqrt(R*R+U*U+I*I)),v=Ce(Math.sqrt(O*O+K*K)),A=ks(k,O),x=Math.abs(A)>2e-4?A*es:0,_=Y?1/(Y<0?-Y:Y):0),i.svg&&(G=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!wf(yi(t,we)),G&&t.setAttribute("transform",G))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(f*=-1,x+=g<=0?180:-180,g+=g<=0?180:-180):(v*=-1,x+=x<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Ce(f),i.scaleY=Ce(v),i.rotation=Ce(g)+a,i.rotationX=Ce(m)+a,i.rotationY=Ce(p)+a,i.skewX=x+a,i.skewY=y+a,i.transformPerspective=_+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[ui]=pa(c)),i.xOffset=i.yOffset=0,i.force3D=Si.force3D,i.renderTransform=i.svg?r1:yf?Tf:s1,i.uncache=0,i},pa=function(t){return(t=t.split(" "))[0]+" "+t[1]},fl=function(t,e,i){var n=je(e);return Ce(parseFloat(e)+parseFloat(kn(t,"x",i+"px",n)))+n},s1=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Tf(t,e)},Kn="0deg",Cr="0px",$n=") ",Tf=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,d=i.skewX,f=i.skewY,v=i.scaleX,g=i.scaleY,m=i.transformPerspective,p=i.force3D,x=i.target,y=i.zOrigin,_="",S=p==="auto"&&t&&t!==1||p===!0;if(y&&(u!==Kn||h!==Kn)){var T=parseFloat(h)*Js,w=Math.sin(T),A=Math.cos(T),M;T=parseFloat(u)*Js,M=Math.cos(T),o=fl(x,o,w*M*-y),a=fl(x,a,-Math.sin(T)*-y),l=fl(x,l,A*M*-y+y)}m!==Cr&&(_+="perspective("+m+$n),(n||r)&&(_+="translate("+n+"%, "+r+"%) "),(S||o!==Cr||a!==Cr||l!==Cr)&&(_+=l!==Cr||S?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+$n),c!==Kn&&(_+="rotate("+c+$n),h!==Kn&&(_+="rotateY("+h+$n),u!==Kn&&(_+="rotateX("+u+$n),(d!==Kn||f!==Kn)&&(_+="skew("+d+", "+f+$n),(v!==1||g!==1)&&(_+="scale("+v+", "+g+$n),x.style[we]=_||"translate(0, 0)"},r1=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,d=i.scaleY,f=i.target,v=i.xOrigin,g=i.yOrigin,m=i.xOffset,p=i.yOffset,x=i.forceCSS,y=parseFloat(o),_=parseFloat(a),S,T,w,A,M;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Js,c*=Js,S=Math.cos(l)*u,T=Math.sin(l)*u,w=Math.sin(l-c)*-d,A=Math.cos(l-c)*d,c&&(h*=Js,M=Math.tan(c-h),M=Math.sqrt(1+M*M),w*=M,A*=M,h&&(M=Math.tan(h),M=Math.sqrt(1+M*M),S*=M,T*=M)),S=Ce(S),T=Ce(T),w=Ce(w),A=Ce(A)):(S=u,A=d,T=w=0),(y&&!~(o+"").indexOf("px")||_&&!~(a+"").indexOf("px"))&&(y=kn(f,"x",o,"px"),_=kn(f,"y",a,"px")),(v||g||m||p)&&(y=Ce(y+v-(v*S+g*w)+m),_=Ce(_+g-(v*T+g*A)+p)),(n||r)&&(M=f.getBBox(),y=Ce(y+n/100*M.width),_=Ce(_+r/100*M.height)),M="matrix("+S+","+T+","+w+","+A+","+y+","+_+")",f.setAttribute("transform",M),x&&(f.style[we]=M)},o1=function(t,e,i,n,r){var o=360,a=He(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?es:1),c=l-n,h=n+c+"deg",u,d;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*Lu)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*Lu)%o-~~(c/o)*o)),t._pt=d=new hi(t._pt,e,i,n,c,Hy),d.e=h,d.u="deg",t._props.push(i),d},zu=function(t,e){for(var i in e)t[i]=e[i];return t},a1=function(t,e,i){var n=zu({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,d,f,v;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[we]=e,a=Jr(i,1),zn(i,we),i.setAttribute("transform",c)):(c=getComputedStyle(i)[we],o[we]=e,a=Jr(i,1),o[we]=c);for(l in _n)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(f=je(c),v=je(h),u=f!==v?kn(i,l,c,v):parseFloat(c),d=parseFloat(h),t._pt=new hi(t._pt,a,l,u,d-u,fc),t._pt.u=v||0,t._props.push(l));zu(a,n)};ci("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});fa[t>1?"border"+s:s]=function(a,l,c,h,u){var d,f;if(arguments.length<4)return d=o.map(function(v){return un(a,v,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},o.forEach(function(v,g){return f[v]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,f,u)}});var Ef={name:"css",register:mc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,c,h,u,d,f,v,g,m,p,x,y,_,S,T,w,A,M;ih||mc(),this.styles=this.styles||xf(t),A=this.styles.props,this.tween=i;for(g in e)if(g!=="autoRound"&&(h=e[g],!(gi[g]&&cf(g,e,i,n,t,r)))){if(f=typeof h,v=fa[g],f==="function"&&(h=h.call(i,n,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=qr(h)),v)v(this,t,g,h,i)&&(w=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Un.lastIndex=0,Un.test(c)||(m=je(c),p=je(h),p?m!==p&&(c=kn(t,g,c,p)+p):m&&(h+=m)),this.add(a,"setProperty",c,h,n,r,0,0,g),o.push(g),A.push(g,0,a[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,t,r):l[g],He(c)&&~c.indexOf("random(")&&(c=qr(c)),je(c+"")||c==="auto"||(c+=Si.units[g]||je(un(t,g))||""),(c+"").charAt(1)==="="&&(c=un(t,g))):c=un(t,g),d=parseFloat(c),x=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),u=parseFloat(h),g in Zi&&(g==="autoAlpha"&&(d===1&&un(t,"visibility")==="hidden"&&u&&(d=0),A.push("visibility",0,a.visibility),Ln(this,a,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=Zi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),y=g in _n,y){if(this.styles.save(g),M=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=yi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=t.style.perspective;t.style.perspective=h,h=yi(t,"perspective"),b?t.style.perspective=b:zn(t,"perspective")}u=parseFloat(h)}if(_||(S=t._gsap,S.renderTransform&&!e.parseTransform||Jr(t,e.parseTransform),T=e.smoothOrigin!==!1&&S.smooth,_=this._pt=new hi(this._pt,a,we,0,1,S.renderTransform,S,0,-1),_.dep=1),g==="scale")this._pt=new hi(this._pt,S,"scaleY",S.scaleY,(x?Ks(S.scaleY,x+u):u)-S.scaleY||0,fc),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){A.push(ui,0,a[ui]),h=i1(h),S.svg?gc(t,h,0,T,0,this):(p=parseFloat(h.split(" ")[2])||0,p!==S.zOrigin&&Ln(this,S,"zOrigin",S.zOrigin,p),Ln(this,a,g,pa(c),pa(h)));continue}else if(g==="svgOrigin"){gc(t,h,1,T,0,this);continue}else if(g in Sf){o1(this,S,g,d,x?Ks(d,x+h):h);continue}else if(g==="smoothOrigin"){Ln(this,S,"smooth",S.smooth,h);continue}else if(g==="force3D"){S[g]=h;continue}else if(g==="transform"){a1(this,h,t);continue}}else g in a||(g=ur(g)||g);if(y||(u||u===0)&&(d||d===0)&&!Gy.test(h)&&g in a)m=(c+"").substr((d+"").length),u||(u=0),p=je(h)||(g in Si.units?Si.units[g]:m),m!==p&&(d=kn(t,g,c,p)),this._pt=new hi(this._pt,y?S:a,g,d,(x?Ks(d,x+u):u)-d,!y&&(p==="px"||g==="zIndex")&&e.autoRound!==!1?Xy:fc),this._pt.u=p||0,y&&M!==h?(this._pt.b=c,this._pt.e=M,this._pt.r=Wy):m!==p&&p!=="%"&&(this._pt.b=c,this._pt.r=Vy);else if(g in a)e1.call(this,t,g,c,x?x+h:h);else if(g in t)this.add(t,g,c||t[g],x?x+h:h,n,r);else if(g!=="parseTransform"){Yc(g,h);continue}y||(g in a?A.push(g,0,a[g]):typeof t[g]=="function"?A.push(g,2,t[g]()):A.push(g,1,c||t[g])),o.push(g)}}w&&pf(this)},render:function(t,e){if(e.tween._time||!nh())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:un,aliases:Zi,getSetter:function(t,e,i){var n=Zi[e];return n&&n.indexOf(",")<0&&(e=n),e in _n&&e!==ui&&(t._gsap.x||un(t,"x"))?i&&Du===i?e==="scale"?Zy:jy:(Du=i||{})&&(e==="scale"?Ky:$y):t.style&&!Vc(t.style[e])?Yy:~e.indexOf("-")?qy:th(t,e)},core:{_removeProperty:zn,_getMatrix:rh}};di.utils.checkPrefix=ur;di.core.getStyleSaver=xf;(function(s,t,e,i){var n=ci(s+","+t+","+e,function(r){_n[r]=1});ci(t,function(r){Si.units[r]="deg",Sf[r]=1}),Zi[n[13]]=s+","+t,ci(i,function(r){var o=r.split(":");Zi[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ci("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Si.units[s]="px"});di.registerPlugin(Ef);var Ie=di.registerPlugin(Ef)||di;Ie.core.Tween;const l1=`
  varying vec3 vWorldDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`,c1=`
  uniform float uTime;
  uniform float uBass;
  uniform float uMid;
  uniform float uReveal;
  uniform float uMorph;
  uniform float uWindowView;
  uniform float uRoseIntro;

  varying vec3 vWorldDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  // 360-degree SEAMLESS multi-scale deep-space starfield (exact integer cell wrapping around 2*PI!)
  vec3 starField(vec3 dir, float t, float cosmosBoost) {
    float az = (abs(dir.x) + abs(dir.z) > 0.0001) ? atan(dir.z, dir.x) : 0.0;
    float azNorm = fract(az / 6.2831853 + 1.0);
    float el = asin(clamp(dir.y, -1.0, 1.0));
    vec3 col = vec3(0.0);

    // Layer 1: Dense fine diamond stars (exact 720 integer azimuth cells -> zero ±PI seam!)
    vec2 uv1 = vec2(azNorm * 720.0, el * 152.0);
    vec2 id1 = floor(uv1);
    id1.x = mod(id1.x, 720.0);
    vec2 f1 = fract(uv1) - 0.5;
    float r1 = hash(id1);
    if (r1 > 0.960) {
      vec2 off = (vec2(hash(id1 + 11.3), hash(id1 + 29.7)) - 0.5) * 0.65;
      float d = length(f1 - off);
      float twinkle = 0.62 + 0.38 * sin(t * (1.6 + r1 * 3.8) + r1 * 90.0);
      float star = exp(-d * d * 270.0) * twinkle;
      vec3 tint = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.92, 0.82), hash(id1 + 71.1));
      col += tint * star * (0.88 + cosmosBoost * 0.42);
    }

    // Layer 2: Rare crisp brighter navigation stars (exact 300 integer azimuth cells -> zero ±PI seam!)
    vec2 uv2 = vec2(azNorm * 300.0, el * 63.0);
    vec2 id2 = floor(uv2);
    id2.x = mod(id2.x, 300.0);
    vec2 f2 = fract(uv2) - 0.5;
    float r2 = hash(id2 + 53.0);
    if (r2 > 0.982) {
      vec2 off = (vec2(hash(id2 + 3.1), hash(id2 + 17.9)) - 0.5) * 0.55;
      float d = length(f2 - off);
      float twinkle = 0.72 + 0.28 * sin(t * (1.2 + r2 * 2.5) + r2 * 40.0);
      float star = exp(-d * d * 165.0) * twinkle;
      vec3 tint2 = mix(vec3(0.86, 0.94, 1.0), vec3(1.0, 0.86, 0.95), hash(id2 + 19.4));
      col += tint2 * star * (1.15 + cosmosBoost * 0.35);
    }

    float lowFade = smoothstep(mix(0.03, -0.08, cosmosBoost), mix(0.22, 0.08, cosmosBoost), dir.y);
    return col * lowFade;
  }

  // 360-degree SEAMLESS alpine mountain silhouette sampled directly on continuous unit circle hDir!
  float mountainHeight(vec2 hDir) {
    float h = 0.0;
    h += noise(hDir * 2.4 + vec2(1.3, 2.7)) * 0.068;
    h += noise(hDir * 6.2 + vec2(4.7, -3.1)) * 0.026;
    h += noise(hDir * 15.0 + vec2(9.1, 6.4)) * 0.009;
    return h + 0.016;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float elev = clamp(dir.y, -0.25, 1.0);
    // Continuous 2D unit circle vector on XZ plane -> 100% immune to atan() ±PI discontinuity at ANY 360° angle!
    float hLen = length(dir.xz);
    vec2 hDir = (hLen > 0.0001) ? (dir.xz / hLen) : vec2(0.0, -1.0);
    float cosmosMode = clamp(max(uWindowView, uMorph), 0.0, 1.0);

    // 1. Deep velvet midnight / deep-space gradient -> Dreamcore Plum-Noir during Act 1 opening
    vec3 colHorizon = mix(vec3(0.028, 0.032, 0.082), vec3(0.014, 0.014, 0.044), cosmosMode);
    vec3 colMidSky  = vec3(0.009, 0.013, 0.038);
    vec3 colZenith  = vec3(0.003, 0.005, 0.016);

    vec3 roseHorizon = vec3(0.022, 0.004, 0.018);
    vec3 roseMidSky  = vec3(0.010, 0.002, 0.010);
    vec3 roseZenith  = vec3(0.003, 0.001, 0.004);

    colHorizon = mix(colHorizon, roseHorizon, uRoseIntro);
    colMidSky  = mix(colMidSky,  roseMidSky,  uRoseIntro);
    colZenith  = mix(colZenith,  roseZenith,  uRoseIntro);

    vec3 sky = mix(colHorizon, colMidSky, smoothstep(-0.04, 0.30, elev));
    sky = mix(sky, colZenith, smoothstep(0.24, 0.80, elev));

    // Seamless 360° cosmic nebula mist behind Heart & Opening view
    if (cosmosMode > 0.01) {
      float neb = fbm(hDir * 2.2 + vec2(uTime * 0.015, elev * 3.4));
      float nebMask = smoothstep(-0.12, 0.14, elev) * smoothstep(0.75, 0.12, elev);
      vec3 nebAurora = mix(vec3(0.09, 0.04, 0.18), vec3(0.03, 0.12, 0.18), neb);
      vec3 nebRose   = mix(vec3(0.04, 0.005, 0.03), vec3(0.08, 0.015, 0.06), neb);
      vec3 nebCol    = mix(nebAurora, nebRose, uRoseIntro);
      sky += nebCol * neb * nebMask * cosmosMode * mix(0.65, 0.28, uRoseIntro);
    }

    // Subtle polar twilight scatter right above ridge in Tree mode
    float horizonMist = exp(-abs(dir.y - 0.04) * 14.0) * (1.0 - cosmosMode * 0.75);
    sky += vec3(0.045, 0.065, 0.125) * horizonMist * 0.65;

    // 2. Crisp 360° seamless deep-space pinpoint stars
    sky += starField(dir, uTime, cosmosMode);

    // 3. Cinema-grade 360° SEAMLESS Silky Vertical Aurora Borealis Curtains (ZERO meridian cut!)
    if (dir.y > -0.10) {
      vec3 auroraAccum = vec3(0.0);
      float t = uTime * 0.14;
      float audioLift = 1.0 + uBass * 0.34 + uMid * 0.24;

      for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float drift = t * (0.68 + fi * 0.20) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
        float cd = cos(drift);
        float sd = sin(drift);
        // Smoothly rotate hDir on the unit circle -> strictly continuous around all 360°!
        vec2 rotDir = vec2(hDir.x * cd - hDir.y * sd, hDir.x * sd + hDir.y * cd);

        // Seamless 2D periodic wave & fbm warp using continuous rotDir
        float warp = fbm(rotDir * (1.85 + fi * 0.45) + vec2(fi * 2.3 + t * 0.22, -t * 0.18));
        float wave1 = sin(rotDir.x * (2.6 + fi * 0.5) + rotDir.y * 2.1 + warp * 2.6 + fi * 1.7);
        float wave2 = cos(rotDir.y * 3.1 - rotDir.x * 1.9 - drift * 1.4);

        float elevShift = -uWindowView * 0.065 - uMorph * 0.075;
        float baseElev = 0.16 + elevShift + fi * 0.088 + wave1 * 0.078 + wave2 * 0.036;

        float dy = elev - baseElev;
        float bottomSharp = smoothstep(-0.055, 0.018, dy);
        float topTrail = exp(-max(0.0, dy) * (4.1 - fi * 0.45));
        float curtainShape = bottomSharp * topTrail;

        // Vertical silk aurora rays sampled continuously on the unit circle (zero vertical seam!)
        vec2 rayCoord = rotDir * (7.2 + fi * 2.6) + vec2(warp * 2.1, -t * 0.32);
        float fineRays = 0.35 + 0.65 * pow(max(noise(rayCoord + vec2(0.0, elev * 1.6)), 0.0001), 1.35);
        float shimmer = 0.74 + 0.26 * sin((rotDir.x * 10.0 + rotDir.y * 8.0) + warp * 4.0 + uTime * 0.9);

        float rayHeight = clamp(dy * 2.85, 0.0, 1.0);
        vec3 cEmeraldCyan = vec3(0.18, 0.95, 0.84);
        vec3 cIceBlue     = vec3(0.32, 0.72, 0.98);
        vec3 cLavender    = vec3(0.76, 0.48, 0.98);
        vec3 cRoseVeil    = vec3(0.98, 0.44, 0.76);

        float roseBias = uMorph * 0.30 + uWindowView * 0.16;
        vec3 curtainCol = mix(cEmeraldCyan, cIceBlue, smoothstep(0.0, 0.30, rayHeight));
        curtainCol = mix(curtainCol, cLavender, smoothstep(0.22, 0.60, rayHeight + roseBias * 0.4));
        curtainCol = mix(curtainCol, cRoseVeil, smoothstep(0.50, 0.95, rayHeight + roseBias));

        float skyMask = smoothstep(mix(0.02, -0.06, cosmosMode), 0.14, elev) * smoothstep(0.92, 0.45, elev);
        float windowBoost = 1.0 + uWindowView * 0.32;
        auroraAccum += curtainCol * curtainShape * fineRays * shimmer * skyMask * (0.50 - fi * 0.075) * windowBoost;
      }

      vec3 filmicAurora = auroraAccum * audioLift * (0.48 + 0.52 * uReveal) * (1.0 - uRoseIntro * 0.92);
      filmicAurora = filmicAurora / (1.0 + filmicAurora * 0.46);
      sky += filmicAurora;
    }

    // 4. 360° Seamless Distant Nordic Alpine Ridge
    float mountainVisibility = (1.0 - smoothstep(0.12, 0.78, uMorph)) * (1.0 - smoothstep(0.1, 0.9, uWindowView));
    if (mountainVisibility > 0.005) {
      float ridgeH = mountainHeight(hDir);
      float mountainMask = smoothstep(ridgeH + 0.004, ridgeH - 0.003, dir.y) * mountainVisibility;
      if (mountainMask > 0.001) {
        float ridgeRim = smoothstep(0.018, 0.0, abs(dir.y - ridgeH)) * 0.16;
        vec3 mountainCol = vec3(0.008, 0.011, 0.028) + vec3(0.14, 0.28, 0.42) * ridgeRim;
        sky = mix(sky, mountainCol, mountainMask);
      }
    }

    gl_FragColor = vec4(sky, 1.0);
  }
`;class h1{mesh;material;constructor(){const t=new ne(110,72,48);this.material=new kt({vertexShader:l1,fragmentShader:c1,side:ii,depthWrite:!1,uniforms:{uTime:{value:0},uBass:{value:0},uMid:{value:0},uReveal:{value:.95},uMorph:{value:0},uWindowView:{value:1},uRoseIntro:{value:1}}}),this.mesh=new W(t,this.material)}update(t,e,i,n,r,o=0){this.material.uniforms.uTime.value=t,this.material.uniforms.uBass.value=e.bass,this.material.uniforms.uMid.value=e.mid,this.material.uniforms.uReveal.value=i,this.material.uniforms.uMorph.value=n,this.material.uniforms.uWindowView.value=r,this.material.uniforms.uRoseIntro.value=o}}const u1=`
  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec3 pos = position;
    vec4 wp = modelMatrix * vec4(pos, 1.0);
    float dist = length(wp.xz);

    // Smooth flat frozen clearing near the tree, gently rolling snowdrifts farther out
    float driftMask = smoothstep(3.8, 16.0, dist);
    float drift = (noise(wp.xz * 0.16) * 0.85 + noise(wp.xz * 0.45) * 0.25 - 0.5) * 1.15 * driftMask;
    wp.y += drift;

    vWorldPos = wp.xyz;
    vElev = drift;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,d1=`
  uniform float uTime;
  uniform float uGrowth;
  uniform float uMorph;
  uniform float uBass;
  uniform float uGroundAlpha;

  varying vec3 vWorldPos;
  varying float vElev;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float dist = length(vWorldPos.xz);

    // Rich dark midnight snowfield with subtle moonlit alpine drift relief
    float icePatch = noise(vWorldPos.xz * 0.35) * 0.6 + noise(vWorldPos.xz * 1.1) * 0.4;
    vec3 snowDark = vec3(0.022, 0.028, 0.062);
    vec3 snowDriftTint = vec3(0.056, 0.082, 0.148);
    vec3 col = mix(snowDark, snowDriftTint, smoothstep(-0.25, 0.55, vElev) * 0.75 + icePatch * 0.25);

    // Soft natural frozen-ice reflection of the glowing tree / heart above
    float iceMirror = smoothstep(0.28, 0.76, icePatch);
    float warmCoreRefl = exp(-dist * dist * 0.075);
    float auroraSpreadRefl = exp(-dist * dist * 0.014);

    vec3 treeWarm = vec3(0.98, 0.82, 0.52); // Champagne gold fairy light bounce
    vec3 treeAurora = mix(vec3(0.20, 0.88, 0.80), vec3(0.72, 0.48, 0.96), smoothstep(1.5, 9.0, dist));
    vec3 heartAurora = mix(vec3(0.96, 0.42, 0.72), vec3(0.70, 0.46, 0.98), smoothstep(1.5, 9.0, dist));

    vec3 reflCool = mix(treeAurora, heartAurora, uMorph);
    vec3 reflWarm = mix(treeWarm, vec3(1.0, 0.68, 0.82), uMorph);

    col += reflWarm * warmCoreRefl * (0.05 + 0.14 * uGrowth) * (0.78 + 0.45 * iceMirror) * (1.0 + uBass * 0.2);
    col += reflCool * auroraSpreadRefl * (0.04 + 0.12 * uGrowth) * (0.70 + 0.55 * iceMirror);

    // Delicate breathing frost aura right under the seed before Act 2 growth
    float seedGlow = exp(-dist * dist * 0.45) * (1.0 - uGrowth) * (0.18 + 0.08 * sin(uTime * 2.4));
    col += vec3(0.45, 0.88, 0.92) * seedGlow;

    // Micro diamond snow-crystal glints (tiny realistic frost facets)
    vec2 gUv = vWorldPos.xz * 5.8;
    vec2 cell = floor(gUv);
    vec2 f = fract(gUv) - 0.5;
    float rnd = hash(cell);
    if (rnd > 0.925) {
      vec2 jitter = (vec2(hash(cell + 13.7), hash(cell + 37.9)) - 0.5) * 0.65;
      float d = length(f - jitter);
      float dotMask = smoothstep(0.085, 0.0, d);
      float glint = pow(max(0.5 + 0.5 * sin(uTime * 2.4 + rnd * 120.0), 0.0001), 6.0);
      vec3 glintCol = mix(vec3(0.82, 0.94, 1.0), vec3(1.0, 0.92, 0.78), step(0.97, rnd));
      col += glintCol * dotMask * glint * 0.85 * exp(-dist * 0.075);
    }

    // Seamless blend into the dark alpine horizon
    float edgeFade = 1.0 - smoothstep(16.0, 44.0, dist);
    gl_FragColor = vec4(col, edgeFade * uGroundAlpha);
  }
`,f1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uWind;

  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;

  varying float vAlpha;
  varying float vBlur;

  void main() {
    vec3 pos = position;
    float heightSpan = 24.0;
    pos.y = mod(pos.y - uTime * aSpeed, heightSpan) - 0.5;
    pos.x += sin(uTime * 0.42 + aPhase + pos.y * 0.22) * (0.55 + uWind * 0.35);
    pos.z += cos(uTime * 0.38 + aPhase * 1.4) * 0.45;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    // Subtle optical depth-of-field: closer snowflakes become soft cinematic bokeh discs
    float nearBokeh = smoothstep(11.0, 3.2, dist);
    vBlur = nearBokeh;

    gl_PointSize = aScale * uPixelRatio * (26.0 / dist) * (1.0 + nearBokeh * 1.35);
    gl_PointSize = clamp(gl_PointSize, 1.0, 14.0);

    float yFade = smoothstep(-0.3, 1.6, pos.y) * smoothstep(23.5, 19.0, pos.y);
    vAlpha = yFade * smoothstep(42.0, 6.0, dist) * mix(0.58, 0.24, nearBokeh);
  }
`,p1=`
  varying float vAlpha;
  varying float vBlur;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Crisp pinpoint when in focus, silky bokeh disc when close to lens
    float crisp = exp(-d * d * 18.0);
    float bokeh = smoothstep(0.5, 0.22, d) * 0.72;
    float shape = mix(crisp, bokeh, vBlur);
    vec3 col = mix(vec3(0.84, 0.92, 1.0), vec3(1.0, 0.98, 0.96), shape);
    gl_FragColor = vec4(col, shape * vAlpha);
  }
`;class m1{group=new re;groundMaterial;snowMaterial;constructor(t){const e=new ei(92,92,96,96);e.rotateX(-Math.PI/2),this.groundMaterial=new kt({vertexShader:u1,fragmentShader:d1,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uGrowth:{value:0},uMorph:{value:0},uBass:{value:0},uGroundAlpha:{value:0}}});const i=new W(e,this.groundMaterial);i.position.y=-.02,this.group.add(i);const n=2200,r=new Float32Array(n*3),o=new Float32Array(n),a=new Float32Array(n),l=new Float32Array(n);for(let u=0;u<n;u++){const d=Math.sqrt(Math.random())*25,f=Math.random()*Math.PI*2;r[u*3]=Math.cos(f)*d,r[u*3+1]=Math.random()*24,r[u*3+2]=Math.sin(f)*d,o[u]=.55+Math.random()*1.45,a[u]=.42+Math.random()*.85,l[u]=Math.random()*Math.PI*2}const c=new Qt;c.setAttribute("position",new At(r,3)),c.setAttribute("aScale",new At(o,1)),c.setAttribute("aSpeed",new At(a,1)),c.setAttribute("aPhase",new At(l,1)),this.snowMaterial=new kt({vertexShader:f1,fragmentShader:p1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uWind:{value:0}}});const h=new Ki(c,this.snowMaterial);this.group.add(h)}setPixelRatio(t){this.snowMaterial.uniforms.uPixelRatio.value=t}update(t,e,i,n,r=1){this.groundMaterial.uniforms.uTime.value=t,this.groundMaterial.uniforms.uGrowth.value=i,this.groundMaterial.uniforms.uMorph.value=n,this.groundMaterial.uniforms.uBass.value=e.bass,this.groundMaterial.uniforms.uGroundAlpha.value=r,this.snowMaterial.uniforms.uTime.value=t,this.snowMaterial.uniforms.uWind.value=e.mid}}const g1=`
  uniform float uTime;
  uniform float uGrowTime;     // 0..1 across calm upward tree illumination
  uniform float uGiftMorph;    // 0 -> 1 Tree weaves into Giant Couture Christmas Gift Box
  uniform float uHeartMorph;   // 0 -> 1 Untied Gift Box releases leaping 3D Pulsating Aurora Heart
  uniform float uRibbonUntie;  // 0 -> 1 Champagne-gold ribbons & bow loosen and uncoil outward!
  uniform float uGiftHover;    // 0 -> 1 gentle warm shimmer when hovering the Giant Gift Box
  uniform float uMorphDir;     // 1.0 forward, -1.0 returning to Tree
  uniform float uBass;
  uniform float uMid;
  uniform float uTreble;
  uniform float uBeatPulse;
  uniform float uPixelRatio;

  attribute vec3 aTreePos;
  attribute vec3 aGiftPos;
  attribute vec3 aHeartPos;
  attribute vec3 aHeartNormal;
  attribute vec3 aTreeColor;
  attribute vec3 aGiftColor;
  attribute vec3 aHeartColor;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTierNorm;      // 0 bottom -> 1 crown
  attribute float aBranchOut;     // 0 trunk -> 1 outer branch tip
  attribute float aGiftPart;      // 0 = box base walls, 1 = overhanging lid, 2 = satin ribbons + 4-loop bow!
  attribute float aKind;          // 0 spruce needle, 1 champagne garland, 2 aurora wisp, 3 inner ember

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  mat2 rot2D(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float isGarland = step(0.5, aKind) * step(aKind, 1.5);
    float isWisp    = step(1.5, aKind) * step(aKind, 2.5);
    float isLid     = step(0.5, aGiftPart) * step(aGiftPart, 1.5);
    float isRibbon  = step(1.5, aGiftPart);

    // Shared exact lub-dub heartbeat clock (drives BOTH the trapped heart thumping inside the gift box AND the freed beating heart!)
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float lub = exp(-(dLub * dLub));
    float dub = exp(-(dDub * dDub)) * 0.64;
    float beatWave = lub + dub;

    // =========================================================================
    // 1. SERENE IN-PLACE RISING LIGHT ILLUMINATION (Tree Mode)
    // =========================================================================
    float riseFront = smoothstep(0.02, 0.68, uGrowTime);
    float tierLight = smoothstep(aTierNorm * 0.76, aTierNorm * 0.76 + 0.24, riseFront);
    float calmEase = tierLight * tierLight * (3.0 - 2.0 * tierLight);

    vec3 grownTreePos = aTreePos;
    grownTreePos.xz *= mix(0.88, 1.0, calmEase);
    grownTreePos.y -= (1.0 - calmEase) * 0.18;

    float growthAlpha = calmEase;
    float bloomFlash = sin(calmEase * 3.14159265) * 0.35;

    if (isGarland > 0.5) {
      float cascadeFront = smoothstep(0.62, 0.96, uGrowTime);
      float invTier = 1.0 - aTierNorm;
      float gLocal = smoothstep(invTier * 0.74, invTier * 0.74 + 0.26, cascadeFront);
      growthAlpha = gLocal;
      bloomFlash = sin(gLocal * 3.14159265) * 0.45;
    }

    float treeBreath = 1.0 + uBass * 0.032 + 0.008 * sin(uTime * 1.5 + aTreePos.y * 0.6);
    grownTreePos.xz *= treeBreath;
    if (isWisp > 0.5) {
      float flowAngle = uTime * 0.20 + aPhase * 0.25;
      grownTreePos.xz = rot2D(flowAngle) * grownTreePos.xz;
      grownTreePos.y += sin(uTime * 1.3 + aPhase) * 0.12;
    } else {
      grownTreePos.x += sin(uTime * 0.75 + aPhase) * 0.016;
      grownTreePos.z += cos(uTime * 0.72 + aPhase) * 0.016;
    }

    // =========================================================================
    // 2. MONUMENTAL 3D GIANT GIFT BOX — WITH LIVING HEARTBEAT THUMPING THE LID FROM INSIDE!
    // =========================================================================
    vec3 animatedGiftPos = aGiftPos;
    float boxAlive = smoothstep(0.70, 1.0, uGiftMorph) * (1.0 - smoothstep(0.0, 0.45, uHeartMorph));

    // When closed, the hidden beating heart THUMPS upward against the lid & top bow ONLY!
    // Vertical ribbons along the 4 lower box walls stay firmly anchored to the box bottom (zero floating ribbons!).
    float thump = beatWave * boxAlive * (1.0 - uRibbonUntie * 0.85);
    float upperWallFactor = smoothstep(1.2, 4.1, aGiftPos.y);
    animatedGiftPos.xz *= (1.0 + thump * 0.045 * upperWallFactor + uGiftHover * 0.024);

    // Only particles on the overhanging lid, top-lid ribbon, and bow (y >= 3.86) bump upward with the lid!
    float onLidOrBow = max(isLid, isRibbon * smoothstep(3.82, 3.98, aGiftPos.y));
    if (onLidOrBow > 0.01) {
      float lidThump = thump * onLidOrBow;
      animatedGiftPos.y += lidThump * 0.32;
      vec3 lidRel = animatedGiftPos - vec3(0.0, 4.35, 0.0);
      float wobble = lidThump * 0.060 * sin(uTime * 2.1);
      lidRel.xy = rot2D(wobble) * lidRel.xy;
      lidRel.yz = rot2D(lidThump * 0.042) * lidRel.yz;
      animatedGiftPos = vec3(0.0, 4.35, 0.0) + lidRel;
    }

    // UNWRAPPING BEAT: Champagne-gold ribbons & bow loosen, untie, and uncoil gracefully outward (NO clunky tilted lid!)
    float ribbonFade = 1.0;
    if (uRibbonUntie > 0.001) {
      float ru = uRibbonUntie * uRibbonUntie * (3.0 - 2.0 * uRibbonUntie);
      if (isRibbon > 0.5) {
        // Ribbons & 4-loop bow loosen radially, uncoil in a silky counter-rotating spiral, and float gracefully free!
        vec3 ribCenter = vec3(0.0, 3.8, 0.0);
        vec3 relR = animatedGiftPos - ribCenter;
        float heightBias = clamp((animatedGiftPos.y - 0.7) / 4.8, 0.0, 1.0);
        relR.xz = rot2D(ru * (1.85 + heightBias * 1.15)) * relR.xz;
        relR.xz *= (1.0 + ru * (0.48 + heightBias * 0.55));
        relR.y += ru * (0.55 + heightBias * 1.65) + sin(ru * 3.14159 + aPhase) * 0.25;
        animatedGiftPos = ribCenter + relR;
        ribbonFade = 1.0 - smoothstep(0.55, 1.0, ru) * 0.45;
      } else if (isLid > 0.5) {
        // Lid parts softly upward & slightly outward as the tied ribbon loosens (clean weightless release!)
        animatedGiftPos.y += ru * 0.95;
        animatedGiftPos.xz *= (1.0 + ru * 0.14);
        ribbonFade = 1.0 - smoothstep(0.60, 1.0, ru) * 0.30;
      }
    }

    // =========================================================================
    // 3. SCULPTED 3D PULSATING AURORA HEART (Leaps buoyantly out of the untied gift box!)
    // =========================================================================
    vec3 heartCenter = vec3(0.0, 5.20, 0.0);
    vec3 heartOffset = aHeartPos - heartCenter;
    float heartbeat = 1.0 + beatWave * 0.072 + uBass * 0.062 + uBeatPulse * 0.038;
    vec3 animatedHeartPos = heartCenter + heartOffset * heartbeat;
    animatedHeartPos.y += sin(uTime * 1.0) * 0.08;

    // =========================================================================
    // 4. LAYERED 3-STAGE SILK CHOREOGRAPHY (Rhythmic, Alive, ZERO Monotony & ZERO Stutter!)
    // =========================================================================
    // Distinct part-based timing: ribbons lead first into golden satin streams, walls weave cleanly, lid crowns!
    float giftPartDelay = (isRibbon > 0.5) ? 0.0 : ((isLid > 0.5) ? 0.14 : (aTierNorm * 0.20));
    float giftWaveDelay = (uMorphDir > 0.0) ? (giftPartDelay + fract(aPhase * 0.37) * 0.05) : ((1.0 - aTierNorm) * 0.20);
    float localGift = clamp(uGiftMorph * 1.28 - giftWaveDelay, 0.0, 1.0);
    float gEase = localGift * localGift * (3.0 - 2.0 * localGift);

    // Heart leap timing: inner box core leaps upward first, then ribbons/walls swirl smoothly to complete the heart!
    float heartDelay = (uMorphDir > 0.0)
      ? ((isRibbon > 0.5 ? 0.16 : aTierNorm * 0.18) + fract(aPhase * 0.41) * 0.06)
      : ((1.0 - aTierNorm) * 0.22 + fract(aPhase * 0.41) * 0.06);
    float localHeart = clamp(uHeartMorph * 1.28 - heartDelay, 0.0, 1.0);
    float hEase = localHeart * localHeart * (3.0 - 2.0 * localHeart);

    vec3 basePos = mix(grownTreePos, animatedGiftPos, gEase);
    vec3 pos = mix(basePos, animatedHeartPos, hEase);

    // 4a. Silky layered ribbon-weave swirl during Tree -> Gift Box (with slight vertical grace)
    float midGift = sin(gEase * 3.14159265);
    if (midGift > 0.002 && uHeartMorph < 0.01) {
      vec3 pivot = vec3(0.0, 4.2, 0.0);
      vec3 rel = pos - pivot;
      float swirlDir = (isRibbon > 0.5) ? -1.15 : 0.72;
      rel.xz = rot2D(midGift * swirlDir * uMorphDir) * rel.xz;
      rel.y += midGift * (isRibbon > 0.5 ? 0.55 : 0.18);
      pos = pivot + rel;
    }

    // 4b. BUOYANT HEART LEAP ARC out of the untied gift box ("跳动的心跳出来了"!)
    float midHeart = sin(hEase * 3.14159265);
    if (midHeart > 0.002) {
      vec3 pivot = vec3(0.0, 4.6, 0.0);
      vec3 rel = pos - pivot;
      if (uMorphDir > 0.0) {
        // Joyful buoyant upward spring leap out of the opened gift box!
        rel.y += midHeart * 1.65;
        rel.xz = rot2D(midHeart * 0.65) * rel.xz;
        // Subtle joyful pulse expansion at apex of the leap
        rel *= (1.0 + midHeart * 0.08);
      } else {
        // Serene laminar swirl returning to the Christmas Tree
        rel.xz = rot2D(-midHeart * 0.80) * rel.xz;
      }
      pos = pivot + rel;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.5, -mvPos.z);
    float coc = clamp(abs(dist - 14.5) / 10.5, 0.0, 1.0);
    vBokeh = coc * 0.52;

    float twinkleSpeed = mix(2.0, 4.0, isGarland) + fract(aPhase) * 2.2;
    float twinkle = mix(0.78, 0.58, isGarland) + mix(0.22, 0.42, isGarland) * sin(uTime * twinkleSpeed + aPhase * 6.283);
    float trebleSpark = 1.0 + uTreble * 0.28 * isGarland;

    // Fast 60 FPS Fresnel shading (only evaluated when Heart morph is active!)
    float heartFresnel = 0.25;
    if (uHeartMorph > 0.01) {
      vec3 viewNormal = normalize(normalMatrix * aHeartNormal);
      vec3 viewDir = normalize(-mvPos.xyz);
      float invN = 1.0 - clamp(abs(dot(viewNormal, viewDir)), 0.0, 1.0);
      heartFresnel = invN * sqrt(max(invN, 0.0001));
    }
    float heartShading = mix(0.92, 1.90, heartFresnel);

    // Lean fragment footprint during mid-morph keeps frame rate buttery smooth 60 FPS!
    float midAny = max(midGift, midHeart);
    float basePx = aSize * uPixelRatio * (45.0 / dist) * (0.5 + 0.5 * growthAlpha) * trebleSpark;
    float giftSizeBoost = 1.0 + gEase * (1.0 - hEase) * 0.12;
    gl_PointSize = clamp(basePx * giftSizeBoost * (1.0 + vBokeh * 0.42 + bloomFlash * 0.14 - midAny * 0.14), 1.35, 11.5);

    // Warm golden-rose glow leaks out of the lid seam on every internal heartbeat thump!
    float seamLeak = thump * smoothstep(3.3, 4.2, aGiftPos.y) * smoothstep(4.9, 4.1, aGiftPos.y);
    vec3 treeCol = aTreeColor * (1.14 + uMid * 0.22 + bloomFlash * 0.32) * twinkle;
    vec3 giftCol = (aGiftColor * (1.16 + uMid * 0.20 + uGiftHover * 0.22 + thump * 0.28)
                 + vec3(1.0, 0.72, 0.85) * seamLeak * 0.65) * twinkle;
    vec3 heartCol = aHeartColor * heartShading * (1.16 + uMid * 0.25 + beatWave * 0.20) * twinkle;

    vec3 col = mix(mix(treeCol, giftCol, gEase), heartCol, hEase);
    float transitSoften = 1.0 - midAny * 0.16;
    vColor = col * transitSoften;
    vKind = aKind;

    float treeAlpha = (aKind < 0.5) ? 0.38 : (aKind < 1.5 ? 0.68 : (aKind < 2.5 ? 0.32 : 0.24));
    float giftAlpha = mix(0.46, 0.64, max(isLid, isRibbon)) * ribbonFade;
    float heartAlpha = mix(0.38, 0.72, heartFresnel);
    float targetAlpha = mix(mix(treeAlpha, giftAlpha, gEase), heartAlpha, hEase);

    vAlpha = growthAlpha * targetAlpha * (0.80 + 0.20 * twinkle) * (1.0 - vBokeh * 0.20) * transitSoften;
  }
`,v1=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;

    float pinpoint = exp(-d * d * 42.0);
    float softDisc = smoothstep(0.5, 0.18, d) * 0.55;
    float halo = smoothstep(0.5, 0.0, d) * 0.22;

    float shape = mix(pinpoint * 0.85 + halo, softDisc * 0.72 + pinpoint * 0.25, vBokeh);

    float isFairy = step(0.5, vKind) * step(vKind, 1.5);
    vec3 finalCol = vColor * (0.88 + isFairy * 0.28) + vColor * pinpoint * 0.22;

    gl_FragColor = vec4(min(finalCol, vec3(2.3)), clamp(shape * vAlpha, 0.0, 1.0));
  }
`,_1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,x1=`
  uniform float uTime;
  uniform float uHeartAlpha;
  uniform float uBass;
  varying vec2 vUv;

  void main() {
    if (uHeartAlpha <= 0.003) discard;

    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float ang = (r > 0.0001) ? atan(p.y, p.x) : 0.0;

    // Exact 1:1 sync with the 3D Heart's lub-dub rhythm (uTime * 0.82)!
    float hbPhase = fract(uTime * 0.82);
    float dLub = (hbPhase - 0.12) * 14.0;
    float dDub = (hbPhase - 0.28) * 16.0;
    float beatGlow = exp(-(dLub * dLub)) + exp(-(dDub * dDub)) * 0.55;

    // Delicate organic wave undulation + subtle uneven azimuth shimmer (couture refinement!)
    float organicWave = 0.012 * sin(ang * 3.0 + uTime * 1.3) + 0.008 * cos(ang * 5.0 - uTime * 1.0);
    float azShimmer = 0.58 + 0.42 * sin(ang * 2.0 - uTime * 0.9 + r * 5.0);

    // ULTRA-FINE, WHISPER-DELICATE SILK WATER RIPPLES (3x thinner & subtler than before!)
    // Wave 0: primary lub ripple expanding 0.04 -> 0.56
    float age0 = fract(hbPhase - 0.12);
    float r0 = 0.04 + pow(max(age0, 0.0001), 0.78) * 0.52 + organicWave * age0;
    float d0 = abs(r - r0);
    float w0Sharp = exp(-(d0 * 78.0) * (d0 * 78.0)) * 0.62;
    float w0Mist  = exp(-(d0 * 24.0) * (d0 * 24.0)) * 0.16;
    float fade0 = smoothstep(0.0, 0.08, age0) * (1.0 - smoothstep(0.55, 1.0, age0));
    float wave0 = (w0Sharp + w0Mist) * fade0 * azShimmer;

    // Wave 1: previous beat continuing softly outward 0.54 -> 0.95
    float age1 = age0 + 1.0;
    float r1 = 0.54 + (age1 - 1.0) * 0.41 + organicWave * 1.2;
    float d1 = abs(r - r1);
    float w1Sharp = exp(-(d1 * 64.0) * (d1 * 64.0)) * 0.36;
    float w1Mist  = exp(-(d1 * 20.0) * (d1 * 20.0)) * 0.10;
    float fade1 = 1.0 - smoothstep(1.05, 1.98, age1);
    float wave1 = (w1Sharp + w1Mist) * fade1 * (0.62 + 0.38 * cos(ang * 3.0 + uTime * 0.7));

    // Wave 2: whisper-thin dub echo ripple trailing gently behind Wave 0
    float ageDub = fract(hbPhase - 0.28);
    float rDub = 0.03 + pow(max(ageDub, 0.0001), 0.80) * 0.42 - organicWave * 0.7 * ageDub;
    float d2 = abs(r - rDub);
    float wDub = exp(-(d2 * 92.0) * (d2 * 92.0)) * 0.34 * smoothstep(0.0, 0.08, ageDub) * (1.0 - smoothstep(0.45, 0.95, ageDub));

    // Restrained, whisper-soft reflection glow directly under the floating heart
    float underPool = exp(-(r * r) * 18.0) * (0.14 + beatGlow * 0.20 + uBass * 0.08);

    vec3 cCoreGold = vec3(1.00, 0.88, 0.82);
    vec3 cRose     = vec3(0.96, 0.48, 0.78);
    vec3 cLavender = vec3(0.76, 0.56, 0.99);
    vec3 cCyan     = vec3(0.36, 0.92, 0.90);

    vec3 radTint = mix(cRose, cLavender, smoothstep(0.18, 0.58, r));
    radTint = mix(radTint, cCyan, smoothstep(0.55, 0.92, r));

    vec3 col = mix(cRose, cCoreGold, 0.48) * underPool;
    col += mix(radTint, cCoreGold, 0.30 * (1.0 - r)) * (wave0 * 0.92 + wDub * 0.72);
    col += radTint * wave1 * 0.78;

    float outerFade = smoothstep(1.0, 0.72, r);
    vec3 finalRgb = col / (1.0 + col * 0.55);
    float alpha = clamp((underPool * 0.65 + wave0 + wave1 + wDub) * outerFade * uHeartAlpha, 0.0, 0.54);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,y1=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,M1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.2);

    vec3 lightDir = normalize(vec3(0.4, 0.8, 0.6));
    float spec = pow(max(dot(reflect(-lightDir, n), v), 0.0001), 28.0);
    float tipDist = clamp(length(vLocalPos) * 1.4, 0.0, 1.0);

    vec3 champagneGold = vec3(0.95, 0.80, 0.52);
    vec3 diamondIce = vec3(0.86, 0.94, 1.0);
    vec3 warmCore = vec3(1.0, 0.92, 0.76);

    vec3 baseCol = mix(warmCore, champagneGold, tipDist * 0.75);
    baseCol = mix(baseCol, diamondIce, fresnel * 0.65);

    float pulse = 0.92 + 0.08 * sin(uTime * 2.8);
    vec3 col = baseCol * (0.72 + 0.22 * ndotv) + vec3(1.0, 0.96, 0.88) * (spec * 0.55 + fresnel * 0.35);
    col *= pulse * (1.0 + uHover * 0.22);

    gl_FragColor = vec4(min(col, vec3(1.35)), clamp(uOpacity, 0.0, 1.0));
  }
`,b1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,S1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uTreble;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);

    float core = exp(-r * r * 145.0) * 0.72;
    float anamorphicH = exp(-abs(p.y) * 95.0) * exp(-abs(p.x) * 3.8) * 0.65;
    float needleV = exp(-abs(p.x) * 110.0) * exp(-abs(p.y) * 7.5) * 0.48;
    vec2 dp = mat2(0.707, -0.707, 0.707, 0.707) * p;
    float diag = (exp(-abs(dp.y) * 130.0) * exp(-abs(dp.x) * 14.0) +
                  exp(-abs(dp.x) * 130.0) * exp(-abs(dp.y) * 14.0)) * 0.22;

    float shimmer = 0.9 + 0.1 * sin(uTime * 3.2) + uTreble * 0.14 + uHover * 0.2;

    vec3 colCore = vec3(1.0, 0.94, 0.80);
    vec3 colStreak = mix(vec3(0.45, 0.92, 0.88), vec3(0.96, 0.76, 0.52), smoothstep(0.42, 0.04, abs(p.x)));

    vec3 col = colCore * (core + needleV + diag) + colStreak * anamorphicH;
    float alpha = clamp((core + anamorphicH + needleV + diag) * shimmer, 0.0, 0.88) * uOpacity;

    gl_FragColor = vec4(min(col * shimmer * 0.85, vec3(1.5)), alpha);
  }
`,w1=`
  uniform float uPixelRatio;
  attribute float aTrailFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aTrailFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.5, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (56.0 / dist), 1.5, 18.0);
  }
`,T1=`
  uniform vec3 uHeadColor;
  uniform vec3 uTailColor;
  uniform float uOpacity;
  varying float vFrac;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 26.0);
    float fade = pow(max(vFrac, 0.0001), 1.7);
    vec3 col = mix(uTailColor, uHeadColor, vFrac);
    gl_FragColor = vec4(min(col * (0.9 + core * 0.8), vec3(1.8)), core * fade * uOpacity);
  }
`;function E1(){const s=[],t=(o,a,l)=>{s.push(o.x,o.y,o.z,a.x,a.y,a.z,l.x,l.y,l.z)},e=(o,a,l)=>{const c=o.clone().normalize().multiplyScalar(a),h=Math.abs(o.y)>.9?new E(1,0,0):new E(0,1,0),u=new E().crossVectors(o,h).normalize().multiplyScalar(l),d=new E().crossVectors(o,u).normalize().multiplyScalar(l),f=u.clone(),v=d.clone(),g=u.clone().negate(),m=d.clone().negate();t(f,v,c),t(v,g,c),t(g,m,c),t(m,f,c)};e(new E(0,1,0),.58,.055),e(new E(0,-1,0),.44,.052),e(new E(1,0,0),.42,.048),e(new E(-1,0,0),.42,.048),e(new E(0,0,1),.24,.045),e(new E(0,0,-1),.24,.045);const i=.27,n=.032;e(new E(1,1,0),i,n),e(new E(-1,1,0),i,n),e(new E(1,-1,0),i,n),e(new E(-1,-1,0),i,n);const r=new Qt;return r.setAttribute("position",new Ut(s,3)),r.computeVertexNormals(),r}function A1(s,t){const e=new Q("#8c2464"),i=new Q("#f472b6"),n=new Q("#b86bff"),r=new Q("#42d9cf"),o=new Q("#ffe8ad"),a=new Q("#f7bc62"),l=new Q("#fff5fb"),c=.72,h=2.25,u=3.45,d=2.44,f=3.92,v=.76,g=.34,m=Math.random();if(m<.52){if(Math.random()<.24){const _=Math.floor(Math.random()*8),S=Math.random()*2-1,T=(Math.random()-.5)*.06;if(_<4){const w=_%2===0?-1:1,A=_<2?-1:1;s.set(w*h+T,c+Math.random()*u,A*h+T)}else{const w=_-4;w<2?s.set(S*h,c+T,(w===0?-1:1)*h+T):s.set((w===2?-1:1)*h+T,c+T,S*h)}t.copy(i).lerp(l,.35+Math.random()*.3)}else{const _=Math.floor(Math.random()*4),S=(Math.random()*2-1)*h,T=Math.random()*u,w=(Math.random()-.5)*.08;if(_===0?s.set(S,c+T,h+w):_===1?s.set(S,c+T,-h+w):_===2?s.set(h+w,c+T,S):s.set(-h+w,c+T,S),Math.abs(S)<g)return t.copy(o).lerp(a,Math.abs(S)/g*.55),2;{const M=T/u;t.copy(e).lerp(n,M*.55),Math.random()<.18&&t.lerp(r,.42)}}return 0}if(m<.64){const y=Math.floor(Math.random()*4),_=(Math.random()*2-1)*g,S=Math.random()*u,T=.045;return y===0?s.set(_,c+S,h+T):y===1?s.set(_,c+S,-h-T):y===2?s.set(h+T,c+S,_):s.set(-h-T,c+S,_),t.copy(o).lerp(a,Math.random()*.45),2}if(m<.84){if(Math.random()<.48){const _=(Math.random()*2-1)*d,S=(Math.random()*2-1)*d;if(s.set(_,f+v+(Math.random()-.5)*.06,S),Math.abs(_)<g||Math.abs(S)<g)return t.copy(o).lerp(a,.35),2;t.copy(i).lerp(n,.45)}else{const _=Math.floor(Math.random()*4),S=(Math.random()*2-1)*d,T=Math.random()*v;_===0?s.set(S,f+T,d):_===1?s.set(S,f+T,-d):_===2?s.set(d,f+T,S):s.set(-d,f+T,S);const w=Math.abs(S)<g,A=T<.09||T>v-.09;if(w)return t.copy(o),2;A?t.copy(l).lerp(i,.45):t.copy(i).lerp(e,.45)}return 1}const p=f+v+.08,x=Math.random();if(x<.76){const _=Math.floor(Math.random()*4)*(Math.PI*.5)+Math.PI*.25,S=Math.random()*Math.PI*2,T=1.48,w=1.05,A=Math.abs(Math.sin(S*.5))*T,M=Math.sin(S)*.5+.5,b=p+Math.pow(M,.72)*w*Math.sin(S*.5),R=(Math.random()-.5)*.34,U=_+Math.PI*.5;s.set(Math.cos(_)*A+Math.cos(U)*R,Math.max(p,b+(Math.random()-.5)*.08),Math.sin(_)*A+Math.sin(U)*R),t.copy(o).lerp(l,Math.random()*.28)}else if(x<.9){const y=Math.random()<.5?1:-1,_=Math.random(),S=y>0?.65:Math.PI-.65,T=.25+_*1.95,w=S+Math.PI*.5,A=(Math.random()-.5)*.26;s.set(Math.cos(S)*T+Math.cos(w)*A,p+.05+Math.sin(_*Math.PI)*.16,Math.sin(S)*T+Math.sin(w)*A),t.copy(a).lerp(o,.55)}else{const y=Math.random()*Math.PI*2,_=Math.acos(2*Math.random()-1),S=.16+Math.random()*.26;s.set(Math.sin(_)*Math.cos(y)*S,p+.22+Math.cos(_)*S*.75,Math.sin(_)*Math.sin(y)*S),t.copy(o).lerp(a,.35)}return 2}function C1(s,t){const e=Math.random(),i=Math.random(),n=2*Math.PI*e,r=Math.acos(2*i-1),o=Math.sin(r)*Math.cos(n),a=Math.cos(r),l=Math.sin(r)*Math.sin(n);let c=0,h=1.65;for(let M=0;M<9;M++){const b=.5*(c+h),R=o*b,U=a*b,I=l*b,V=R*R+2.25*I*I+U*U-1,k=U*U*U;V*V*V-R*R*k-.1125*I*I*k<0?c=b:h=b}const u=.5*(c+h),d=o*u,f=a*u,v=l*u,g=d*d+2.25*v*v+f*f-1,m=g*g,p=f*f,x=p*f,y=6*m*d-2*d*x,_=6*m*f-3*d*d*p-.3375*v*v*p,S=13.5*m*v-.225*v*x;t.set(y,_,S),t.lengthSq()<1e-6?t.set(o,a,l):t.normalize();const T=Math.random()<.82?1:0,w=T>.5?.975+Math.random()*.045:.48+Math.random()*.48,A=3.3;return s.set(d*w*A,f*w*A+5.15,v*w*A),T}class P1{group=new re;northStarHitTarget;giftBoxHitTarget;heartHitTarget;seedHitTarget;particleMaterial;floorRippleMesh;floorRippleMat;starGroup=new re;starSculptureMat;starFlareMaterial;starSculptureMesh;seedGroup=new re;growthComets=[];constructor(t){const i=new Float32Array(114e3),n=new Float32Array(38e3*3),r=new Float32Array(38e3*3),o=new Float32Array(38e3*3),a=new Float32Array(38e3*3),l=new Float32Array(38e3*3),c=new Float32Array(38e3*3),h=new Float32Array(38e3*3),u=new Float32Array(38e3),d=new Float32Array(38e3),f=new Float32Array(38e3),v=new Float32Array(38e3),g=new Float32Array(38e3),m=new Float32Array(38e3),p=new Q("#136f7e"),x=new Q("#5ef2df"),y=new Q("#66b5ff"),_=new Q("#c588ff"),S=new Q("#f772b6"),T=new Q("#fde2f3"),w=new Q("#ffe9b5"),A=new Q("#fac475"),M=new Q("#c84498"),b=new Q,R=new E,U=new Q,I=new E,V=new E,k=9.05,O=3.45,G=12,B=[];for(let Y=0;Y<G;Y++){const K=Y/(G-1),mt=.65+K*(k-.55),ot=Math.max(5,Math.round(17-K*11)),bt=O*Math.pow(1-K*.91,.94);for(let wt=0;wt<ot;wt++){const St=wt/ot*Math.PI*2+Y*.78+(Math.random()-.5)*.24,te=bt*(.86+Math.random()*.28),jt=(.34+Math.random()*.18)*(1-K*.55);B.push({tierY:mt,tierNorm:K,angle:St,length:te,droop:jt})}}for(let Y=0;Y<38e3;Y++){const K=Y*3,mt=Math.random();let ot=0,bt=.5,wt=0,St=0,te=0,jt=0;if(mt<.65){jt=0;const ve=Math.floor(Math.pow(Math.random(),.85)*B.length),Et=B[Math.min(B.length-1,ve)],Pt=Math.pow(Math.random(),.72);bt=Pt;const _t=Et.length*Pt,$t=-Et.droop*(Pt*Pt)+.14*Math.pow(Pt,4),Tt=(.38*(1-Pt*.65)+.06)*(1-Et.tierNorm*.45),D=Et.angle+Math.PI*.5,C=(Math.random()-.5)*2*Tt,H=(Math.random()-.42)*.28*(1-Pt*.5);wt=Math.cos(Et.angle)*_t+Math.cos(D)*C,te=Math.sin(Et.angle)*_t+Math.sin(D)*C,St=Et.tierY+$t+H,ot=qt.clamp((St-.4)/k,0,1),u[Y]=.65+Math.random()*.95;const tt=qt.clamp(ot+(Math.random()-.5)*.15,0,1);tt<.36?b.copy(x).lerp(y,tt/.36):tt<.7?b.copy(y).lerp(_,(tt-.36)/.34):b.copy(_).lerp(S,(tt-.7)/.3),b.lerp(p,(1-Pt)*.34),Pt>.84&&Math.random()<.22&&b.lerp(T,.38)}else if(mt<.8){jt=1;const ve=Math.floor(Math.random()*2),Et=Math.pow(Math.random(),.78),_t=Et*Math.PI*2*5.5+ve*Math.PI,$t=O*Math.pow(1-Et*.94,.92)+.08,D=-.22*(1-Math.abs(Math.sin(_t*3.5)))*(1-Et*.65),C=(Math.random()-.5)*.09;wt=Math.cos(_t)*($t+C),te=Math.sin(_t)*($t+C),St=.62+Et*(k-.55)+D+(Math.random()-.5)*.06,ot=qt.clamp((St-.4)/k,0,1),bt=1;const H=Math.random()<.22;u[Y]=H?1.55+Math.random()*.95:.55+Math.random()*.65,b.copy(H?w:A)}else if(mt<.91){jt=2;const ve=Math.random()<.5?0:Math.PI,Et=Math.random(),Pt=Et*Math.PI*2*3.2+ve+(Math.random()-.5)*.38,_t=O*Math.pow(1-Et*.9,.92)+.32+Math.random()*.48;wt=Math.cos(Pt)*_t,te=Math.sin(Pt)*_t,St=.45+Et*(k+.15)+(Math.random()-.5)*.25,ot=qt.clamp(Et,0,1),bt=.95,u[Y]=.48+Math.random()*.95,Et<.45?b.copy(x).lerp(_,Et/.45):b.copy(_).lerp(S,(Et-.45)/.55)}else{jt=3;const ve=Math.random(),Pt=O*(1-ve)*.38*Math.sqrt(Math.random()),_t=Math.random()*Math.PI*2;wt=Math.cos(_t)*Pt,te=Math.sin(_t)*Pt,St=.3+ve*(k-.4),ot=ve,bt=.25,u[Y]=.7+Math.random()*.9,b.copy(p).lerp(A,Math.random()*.35)}i[K]=wt,i[K+1]=St,i[K+2]=te,n[K]=wt,n[K+1]=St,n[K+2]=te,l[K]=b.r,l[K+1]=b.g,l[K+2]=b.b;const Gt=A1(R,U);r[K]=R.x,r[K+1]=R.y,r[K+2]=R.z,c[K]=U.r,c[K+1]=U.g,c[K+2]=U.b,g[Y]=Gt,C1(I,V),o[K]=I.x,o[K+1]=I.y,o[K+2]=I.z,a[K]=V.x,a[K+1]=V.y,a[K+2]=V.z;const L=qt.clamp((I.y-1.8)/6.8,0,1);jt===1?b.copy(w):Math.random()<.15?b.copy(x).lerp(_,.3):L<.38?b.copy(M).lerp(S,L/.38):L<.72?b.copy(S).lerp(_,(L-.38)/.34):b.copy(_).lerp(T,(L-.72)/.28),h[K]=b.r,h[K+1]=b.g,h[K+2]=b.b,d[Y]=Math.random()*6.283,f[Y]=ot,v[Y]=bt,m[Y]=jt}const J=new Qt;J.setAttribute("position",new At(i,3)),J.setAttribute("aTreePos",new At(n,3)),J.setAttribute("aGiftPos",new At(r,3)),J.setAttribute("aHeartPos",new At(o,3)),J.setAttribute("aHeartNormal",new At(a,3)),J.setAttribute("aTreeColor",new At(l,3)),J.setAttribute("aGiftColor",new At(c,3)),J.setAttribute("aHeartColor",new At(h,3)),J.setAttribute("aSize",new At(u,1)),J.setAttribute("aPhase",new At(d,1)),J.setAttribute("aTierNorm",new At(f,1)),J.setAttribute("aBranchOut",new At(v,1)),J.setAttribute("aGiftPart",new At(g,1)),J.setAttribute("aKind",new At(m,1)),this.particleMaterial=new kt({vertexShader:g1,fragmentShader:v1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uGrowTime:{value:0},uGiftMorph:{value:0},uHeartMorph:{value:0},uRibbonUntie:{value:0},uGiftHover:{value:0},uMorphDir:{value:1},uBass:{value:0},uMid:{value:0},uTreble:{value:0},uBeatPulse:{value:0},uPixelRatio:{value:t}}});const rt=new Ki(J,this.particleMaterial);rt.frustumCulled=!1,this.group.add(rt);const pt=new ei(26,26);pt.rotateX(-Math.PI/2),this.floorRippleMat=new kt({vertexShader:_1,fragmentShader:x1,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uHeartAlpha:{value:0},uBass:{value:0}}}),this.floorRippleMesh=new W(pt,this.floorRippleMat),this.floorRippleMesh.position.set(0,.16,0),this.floorRippleMesh.renderOrder=2,this.floorRippleMesh.visible=!1,this.group.add(this.floorRippleMesh),this.giftBoxHitTarget=new W(new Ge(5.2,5.4,5.2),new ti({visible:!1})),this.giftBoxHitTarget.position.set(0,3.1,0),this.group.add(this.giftBoxHitTarget),this.heartHitTarget=new W(new ne(3.4,14,14),new ti({visible:!1})),this.heartHitTarget.position.set(0,5.15,0),this.group.add(this.heartHitTarget),this.createGrowthComet(t,0,"#fff7de","#5eead4"),this.starGroup.position.set(0,9.55,0);const Ct=E1();this.starSculptureMat=new kt({vertexShader:y1,fragmentShader:M1,transparent:!0,depthWrite:!0,uniforms:{uTime:{value:0},uOpacity:{value:0},uHover:{value:0}}}),this.starSculptureMesh=new W(Ct,this.starSculptureMat),this.starGroup.add(this.starSculptureMesh),this.starFlareMaterial=new kt({vertexShader:b1,fragmentShader:S1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uOpacity:{value:0},uTreble:{value:0},uHover:{value:0}}});const Ht=new W(new ei(3.2,1.8),this.starFlareMaterial);Ht.name="starFlare",this.starGroup.add(Ht),this.northStarHitTarget=new W(new ne(.85,16,16),new ti({visible:!1})),this.starGroup.add(this.northStarHitTarget),this.group.add(this.starGroup),this.seedHitTarget=new W(new ne(.1,8,8),new ti({visible:!1})),this.seedGroup.visible=!1,this.seedGroup.add(this.seedHitTarget),this.group.add(this.seedGroup)}createGrowthComet(t,e,i,n){const o=new Float32Array(270),a=new Float32Array(90),l=new Float32Array(90);for(let d=0;d<90;d++){const f=d/89;a[d]=f,l[d]=.65+f*f*2.8}const c=new Qt;c.setAttribute("position",new At(o,3)),c.setAttribute("aTrailFrac",new At(a,1)),c.setAttribute("aSize",new At(l,1));const h=new kt({vertexShader:w1,fragmentShader:T1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uPixelRatio:{value:t},uHeadColor:{value:new Q(i)},uTailColor:{value:new Q(n)},uOpacity:{value:0}}}),u=new Ki(c,h);u.frustumCulled=!1,this.group.add(u),this.growthComets.push({points:u,material:h,angleOffset:e})}setMorphDirection(t){this.particleMaterial.uniforms.uMorphDir.value=t}setPixelRatio(t){this.particleMaterial.uniforms.uPixelRatio.value=t,this.growthComets.forEach(e=>{e.material.uniforms.uPixelRatio.value=t})}update(t,e,i,n,r,o,a,l,c,h){const u=this.particleMaterial.uniforms;u.uTime.value=t,u.uGrowTime.value=r,u.uGiftMorph.value=o,u.uHeartMorph.value=a,u.uRibbonUntie.value=l;const d=u.uGiftHover.value;u.uGiftHover.value=d+((h?1:0)-d)*.12,u.uBass.value=n.bass,u.uMid.value=n.mid,u.uTreble.value=n.treble,u.uBeatPulse.value=n.beatPulse;const f=a>.5?.11:o>.5?.085:.064;this.group.rotation.y+=e*f;const v=qt.smoothstep(a,.35,.92);this.floorRippleMesh.visible=v>.004,this.floorRippleMesh.visible&&(this.floorRippleMat.uniforms.uTime.value=t,this.floorRippleMat.uniforms.uHeartAlpha.value=v,this.floorRippleMat.uniforms.uBass.value=n.bass);const g=qt.smoothstep(r,.02,.66),m=qt.smoothstep(r,.01,.08),p=1-qt.smoothstep(r,.6,.72),x=m*p*.85;for(const w of this.growthComets){if(w.material.uniforms.uOpacity.value=x,x<=.005)continue;const A=w.points.geometry.getAttribute("position"),M=.24,b=A.count;for(let R=0;R<b;R++){const U=R/(b-1),I=Math.max(0,g-(1-U)*M),V=.45+I*9.1,k=3.65*Math.pow(1-I*.96,.9)*(.25+.75*Math.min(1,I*5)),O=I*Math.PI*2*3.8+w.angleOffset,G=(1-U)*.14;A.setXYZ(R,Math.cos(O)*k+Math.sin(R*1.7+t*10)*G,V+Math.cos(R*1.3)*G*.5,Math.sin(O)*k+Math.cos(R*1.9+t*10)*G)}A.needsUpdate=!0}const y=Math.max(o,a),_=qt.smoothstep(r,.61,.7),S=1-qt.smoothstep(y,0,.38),T=_*S;if(this.starGroup.visible=T>.01,this.starGroup.visible){this.starSculptureMesh.rotation.y=t*.65;const w=this.starSculptureMat.uniforms.uHover.value,A=w+((c?1:0)-w)*.12;this.starSculptureMat.uniforms.uHover.value=A,this.starSculptureMat.uniforms.uTime.value=t,this.starSculptureMat.uniforms.uOpacity.value=T;const b=(.65+.35*qt.smoothstep(r,.61,.74))*(1+A*.22)*(.98+.03*Math.sin(t*2.5));this.starGroup.scale.setScalar(b),this.starFlareMaterial.uniforms.uTime.value=t,this.starFlareMaterial.uniforms.uOpacity.value=T*.82,this.starFlareMaterial.uniforms.uTreble.value=n.treble,this.starFlareMaterial.uniforms.uHover.value=A;const R=this.starGroup.getObjectByName("starFlare");R&&R.lookAt(i.position)}}}const R1=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,D1=`
  uniform float uTime;
  uniform float uVisited;
  uniform float uHover;
  uniform float uOpacity;
  uniform float uPhase;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewDir);
    float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);

    // Ultra-crisp lead-crystal Fresnel profile: glassy clear center, luminous prismatic edge!
    float fresnelSharp = pow(max(1.0 - ndotv, 0.0001), 3.2);
    float fresnelSoft  = pow(max(1.0 - ndotv, 0.0001), 1.65);

    // Prismatic chromatic dispersion along the curved glass rim (subtle sapphire -> aqua -> pearl -> rose)
    float dispPhase = vLocalPos.y * 9.0 + vLocalPos.x * 5.0 + uTime * 1.15 + uPhase;
    vec3 prismA = vec3(0.46, 0.96, 0.94); // arctic diamond aqua
    vec3 prismB = vec3(0.98, 0.62, 0.88); // sakura rose-quartz fire
    vec3 prismC = vec3(0.84, 0.88, 1.00); // pure optical ice-white
    vec3 unvisitedRim = mix(mix(prismA, prismB, 0.5 + 0.5 * sin(dispPhase)), prismC, fresnelSharp * 0.55);

    vec3 visitedRim = mix(vec3(1.0, 0.88, 0.58), vec3(1.0, 0.96, 0.84), 0.5 + 0.5 * sin(dispPhase));
    vec3 rimCol = mix(unvisitedRim, visitedRim, uVisited);

    // Twin optical studio key-light reflections on curved blown glass
    vec3 L1 = normalize(vec3(0.55, 0.72, 0.65));
    vec3 H1 = normalize(L1 + V);
    float spec1 = pow(max(dot(N, H1), 0.0001), 96.0);

    vec3 L2 = normalize(vec3(-0.62, -0.35, 0.70));
    vec3 H2 = normalize(L2 + V);
    float spec2 = pow(max(dot(N, H2), 0.0001), 42.0) * 0.45;

    // Subtle internal caustic band across lower crystal bowl (100% NaN-safe!)
    float cDy = (vLocalPos.y + 0.09) * 14.0;
    float caustic = exp(-(cDy * cDy)) * fresnelSoft * 0.35;

    float pulse = 0.88 + 0.12 * sin(uTime * 2.1 + uPhase);
    vec3 col = rimCol * (fresnelSharp * 1.08 + fresnelSoft * 0.20 + caustic) * pulse
             + vec3(1.0, 0.98, 0.96) * (spec1 * 1.25 + spec2 * 0.55);
    col *= (1.0 + uHover * 0.38);

    float alpha = (fresnelSharp * 0.78 + fresnelSoft * 0.14 + spec1 * 0.85 + spec2 * 0.35 + caustic * 0.4) * (1.0 + uHover * 0.25) * uOpacity;
    gl_FragColor = vec4(min(col, vec3(1.55)), clamp(alpha, 0.0, 0.92));
  }
`,L1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;

  attribute float aRadius;
  attribute float aAngle;
  attribute float aY;
  attribute float aSpeed;
  attribute float aSize;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float ang = aAngle + uTime * aSpeed + uPhase;
    vec3 p = vec3(
      cos(ang) * aRadius,
      aY + sin(uTime * 1.7 + aAngle * 2.0) * 0.015,
      sin(ang) * aRadius
    );

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.0, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (20.0 / dist), 1.2, 6.2);

    vec3 cUnvisited = mix(vec3(0.45, 0.96, 0.92), vec3(0.98, 0.62, 0.88), 0.5 + 0.5 * sin(aAngle + uPhase));
    vec3 cVisited = mix(vec3(1.0, 0.92, 0.64), vec3(1.0, 0.80, 0.88), 0.5 + 0.5 * cos(aAngle));
    vColor = mix(cUnvisited, cVisited, uVisited) * (1.18 + uHover * 0.42);
    vAlpha = 0.80 + 0.20 * sin(uTime * 3.4 + aAngle * 4.0);
  }
`,I1=`
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    gl_FragColor = vec4(min(vColor * (0.92 + core * 0.55), vec3(1.55)), core * vAlpha * uOpacity);
  }
`,O1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,U1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uVisited;
  uniform float uHover;
  uniform float uPhase;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - 0.5;
    float r = length(p);
    float core = exp(-r * r * 150.0);
    float rayH = exp(-abs(p.y) * 72.0) * exp(-abs(p.x) * 8.5);
    float rayV = exp(-abs(p.x) * 72.0) * exp(-abs(p.y) * 8.5);

    float twinkle = 0.62 + 0.38 * sin(uTime * 2.4 + uPhase);
    float lum = (core * 0.88 + (rayH + rayV) * (0.42 + uHover * 0.55)) * twinkle;

    vec3 cUnvisited = vec3(0.90, 0.96, 1.0);
    vec3 cVisited = vec3(1.0, 0.93, 0.72);
    vec3 col = mix(cUnvisited, cVisited, uVisited);

    gl_FragColor = vec4(min(col * lum * 0.95, vec3(1.38)), clamp(lum, 0.0, 0.85) * uOpacity);
  }
`;function N1(s){const t=new ra(s),e=new Dc;e.background=new Q("#040612"),[{pos:[6,5,4],scale:[6.5,2.8,.2],color:"#5eead4"},{pos:[-6,6,3],scale:[7.5,2.8,.2],color:"#c084fc"},{pos:[0,7,-6],scale:[9.5,3.2,.2],color:"#f472b6"},{pos:[4,-2,6],scale:[4.5,1.4,.2],color:"#ffe9b0"},{pos:[-5,1,-5],scale:[5.5,1.6,.2],color:"#38bdf8"},{pos:[0,8,2],scale:[3.5,3.5,.2],color:"#fff8e6"}].forEach(({pos:r,scale:o,color:a})=>{const l=new W(new Ge(1,1,1),new ti({color:a}));l.position.set(...r),l.scale.set(...o),l.lookAt(0,0,0),e.add(l)});const n=t.fromScene(e,.04);return t.dispose(),n.texture}function F1(s){const t=new Zs(s,0);return t.scale(.82,1.42,.82),t}function B1(){const s=[new et(.001,-.095),new et(.024,-.068),new et(.032,-.042),new et(.022,-.015),new et(.006,.002),new et(.001,.002)];return new Pn(s,8)}class z1{group=new re;nodes=[];hitMeshes=[];envMap;pluckedOrbId=null;constructor(t,e,i){this.envMap=N1(e);const n=.238,r=new ne(n,48,48),o=new ne(n+.004,48,48),a=new ee(n+.011,.0048,10,56),l=new ee(n+.009,.0054,10,56),c=new ne(.011,10,10),h=new ee(.078,.011,10,28),u=new Ne(.058,.084,.036,12),d=new Ne(.032,.052,.044,16),f=new ee(.025,.006,10,22),v=new Ne(.0038,.0038,.36,6),g=new Fn(.052,.048,12),m=new ee(.015,.004,8,16),p=B1(),x=F1(.072),y=new ee(.095,.0035,8,36),_=new ei(.76,.76),S=new ne(.5,14,14),T=t.length;t.forEach((w,A)=>{const M=(A+.55)/(T+.55),b=1.45+M*6.9,R=3.44*Math.pow(1-(b-.5)/9.1,.92),U=Math.max(.74,R+.2),I=A*2.34+.55,V=new E(Math.cos(I)*U,b,Math.sin(I)*U),k=new re;k.position.copy(V);const O=new hs({color:new Q("#d8f0ff"),emissive:new Q("#283c68"),emissiveIntensity:.14,roughness:.02,metalness:.04,ior:1.54,reflectivity:1,clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.42,iridescenceThicknessRange:[160,480],envMap:this.envMap,envMapIntensity:2.2,transparent:!0,opacity:0,depthWrite:!1}),G=new W(r,O);G.renderOrder=3,G.frustumCulled=!1,k.add(G);const B=new kt({vertexShader:R1,fragmentShader:D1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uVisited:{value:0},uHover:{value:0},uOpacity:{value:0},uPhase:{value:A*1.25}}}),J=new W(o,B);J.renderOrder=4,J.frustumCulled=!1,k.add(J);const rt=64,pt=new Float32Array(rt*3),Ct=new Float32Array(rt),Ht=new Float32Array(rt),Y=new Float32Array(rt),K=new Float32Array(rt),mt=new Float32Array(rt);for(let It=0;It<rt;It++){const lt=It%2===0?0:Math.PI,dt=It/rt,Ot=.042+Math.sin(dt*Math.PI)*.135,Nt=dt*Math.PI*4+lt+(Math.random()-.5)*.45,Mt=(dt-.5)*.25+(Math.random()-.5)*.03;pt[It*3]=Math.cos(Nt)*Ot,pt[It*3+1]=Mt,pt[It*3+2]=Math.sin(Nt)*Ot,Ct[It]=Ot,Ht[It]=Nt,Y[It]=Mt,K[It]=(.42+Math.random()*.65)*(It%2===0?1:-1),mt[It]=.55+Math.random()*1.05}const ot=new Qt;ot.setAttribute("position",new At(pt,3)),ot.setAttribute("aRadius",new At(Ct,1)),ot.setAttribute("aAngle",new At(Ht,1)),ot.setAttribute("aY",new At(Y,1)),ot.setAttribute("aSpeed",new At(K,1)),ot.setAttribute("aSize",new At(mt,1));const bt=new kt({vertexShader:L1,fragmentShader:I1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:i},uVisited:{value:0},uHover:{value:0},uOpacity:{value:0},uPhase:{value:A*1.37}}});k.add(new Ki(ot,bt));const wt=new Fc({color:new Q("#f2d69b"),metalness:.94,roughness:.16,envMap:this.envMap,envMapIntensity:2.2,emissive:new Q("#704e18"),emissiveIntensity:.34,transparent:!0,opacity:0}),St=new re,te=new W(l,wt);te.rotation.x=Math.PI/2,St.add(te);for(let It=0;It<12;It++){const lt=It/12*Math.PI*2,dt=new W(c,wt);dt.position.set(Math.cos(lt)*(n+.011),0,Math.sin(lt)*(n+.011)),St.add(dt)}const jt=new W(a,wt);jt.rotation.y=Math.PI*.25,jt.rotation.x=.18;const Gt=new W(a,wt);Gt.rotation.y=-Math.PI*.25,Gt.rotation.x=-.18,St.add(jt,Gt),k.add(St);const L=new W(h,wt);L.rotation.x=Math.PI/2,L.position.y=n-.012;const ve=new W(u,wt);ve.position.y=n+.008;const Et=new W(d,wt);Et.position.y=n+.044;const Pt=new W(f,wt);Pt.position.y=n+.082;const _t=new W(v,wt);_t.position.y=n+.275,k.add(L,ve,Et,Pt,_t);const $t=new W(g,wt);$t.rotation.x=Math.PI,$t.position.y=-.25;const Tt=new W(m,wt);Tt.position.y=-.283,k.add($t,Tt);const D=new hs({color:new Q("#c8f6ff"),emissive:new Q("#80d4f8"),emissiveIntensity:.48,roughness:.06,metalness:.18,clearcoat:1,iridescence:1,envMap:this.envMap,envMapIntensity:2.2,transparent:!0,opacity:0}),C=new W(p,D);C.position.y=-.294,k.add(C);const H=new re,tt=new W(x,D),st=new W(x,D);st.rotation.z=Math.PI/2;const $=new W(y,wt);$.rotation.x=Math.PI*.35,H.add(tt,st,$),k.add(H);const ut=new kt({vertexShader:O1,fragmentShader:U1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uOpacity:{value:0},uVisited:{value:0},uHover:{value:0},uPhase:{value:A*1.25}}}),ht=new W(_,ut);ht.position.set(.085,.105,.105),k.add(ht);const yt=new W(S,new ti({visible:!1}));yt.userData={memoryId:w.id},k.add(yt),this.group.add(k),this.hitMeshes.push(yt),this.nodes.push({item:w,pivot:k,hitMesh:yt,glassMaterial:O,rimMaterial:B,coreMaterial:D,nebulaMaterial:bt,glintMesh:ht,glintMaterial:ut,goldMaterial:wt,filigreeGroup:St,innerStarGroup:H,basePos:V,tierNorm:M,phase:A*1.25,visited:!1,hoverAmount:0})})}setPixelRatio(t){this.nodes.forEach(e=>{e.nebulaMaterial.uniforms.uPixelRatio.value=t})}setPluckedOrbId(t){this.pluckedOrbId=t}markVisited(t){const e=this.nodes.find(r=>r.item.id===t);let i=!1;e&&!e.visited&&(e.visited=!0,i=!0,e.glassMaterial.color.set("#ffe8b8"),e.glassMaterial.emissive.set("#8a5a1e"),e.coreMaterial.color.set("#fff3cc"),e.coreMaterial.emissive.set("#f2be68"));const n=this.nodes.filter(r=>r.visited).length;return{newlyVisited:i,visitedCount:n}}getNodeById(t){return this.nodes.find(e=>e.item.id===t)}getOrbScreenPosition(t,e){const i=this.getNodeById(t);if(!i||!i.pivot.visible)return null;const n=new E;return i.pivot.getWorldPosition(n),n.project(e),n.z>1?null:{x:(n.x*.5+.5)*window.innerWidth,y:(-n.y*.5+.5)*window.innerHeight}}update(t,e,i,n,r,o,a){this.group.rotation.y+=e*(o>.5?.12:.064);const l=qt.smoothstep(r,.66,.98),c=1-qt.smoothstep(o,.02,.34);this.nodes.forEach(h=>{const u=1-h.tierNorm,d=qt.smoothstep(l,u*.72,u*.72+.28),f=d*c,v=this.pluckedOrbId===h.item.id;if(h.pivot.visible=!v&&f>.01,!h.pivot.visible)return;const g=a===h.item.id;h.hoverAmount+=((g?1:0)-h.hoverAmount)*.14,h.pivot.position.y=h.basePos.y+Math.sin(t*1.45+h.phase)*.028+h.hoverAmount*.065,h.pivot.rotation.z=Math.sin(t*1.15+h.phase)*.035,h.filigreeGroup.rotation.y=t*.22+h.phase,h.innerStarGroup.rotation.y=-t*1.15+h.phase,h.innerStarGroup.rotation.x=Math.sin(t*.85+h.phase)*.32;const m=(.72+.28*d)*(1+h.hoverAmount*.26);h.pivot.scale.setScalar(m);const p=h.nebulaMaterial.uniforms.uVisited.value,x=p+((h.visited?1:0)-p)*.08;h.glassMaterial.opacity=f*(.2+h.hoverAmount*.1),h.glassMaterial.emissiveIntensity=(h.visited?.28:.14)+h.hoverAmount*.28+n.mid*.12,h.rimMaterial.uniforms.uTime.value=t,h.rimMaterial.uniforms.uVisited.value=x,h.rimMaterial.uniforms.uHover.value=h.hoverAmount,h.rimMaterial.uniforms.uOpacity.value=f,h.goldMaterial.opacity=f*.98,h.coreMaterial.opacity=f*(.86+h.hoverAmount*.14),h.nebulaMaterial.uniforms.uTime.value=t,h.nebulaMaterial.uniforms.uVisited.value=x,h.nebulaMaterial.uniforms.uHover.value=h.hoverAmount,h.nebulaMaterial.uniforms.uOpacity.value=f,h.glintMesh.lookAt(i.position),h.glintMaterial.uniforms.uTime.value=t,h.glintMaterial.uniforms.uOpacity.value=f*(.68+h.hoverAmount*.3),h.glintMaterial.uniforms.uVisited.value=x,h.glintMaterial.uniforms.uHover.value=h.hoverAmount})}}const k1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,G1=`
  uniform vec3 uColorHead;
  uniform vec3 uColorTail;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // vUv.x: 0.0 at tail end -> 1.0 at bright meteor head
    // vUv.y: 0.0 .. 1.0 across ribbon width (0.5 is centerline)
    float along = clamp(vUv.x, 0.0, 1.0);
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at edge

    // Taper width gracefully from sleek pinpoint head into whisper-thin tail
    float widthProfile = mix(0.18, 1.0, pow(max(along, 0.0001), 0.75));
    float radial = smoothstep(widthProfile, 0.0, across);

    // Safe pow() clamp eliminates NaN poisoning in UnrealBloomPass!
    float tailFalloff = pow(max(along, 0.0001), 2.4);
    float headCore = exp(-pow((along - 0.96) * 14.0, 2.0)) * exp(-across * across * 10.0);

    vec3 col = mix(uColorTail, uColorHead, pow(max(along, 0.0001), 1.3));
    col += vec3(1.0, 0.98, 0.96) * headCore * 0.85;

    float alpha = (radial * tailFalloff * 0.82 + headCore * 0.95) * clamp(uOpacity, 0.0, 1.0);
    // Keep peak luminance bounded so Bloom stays silky and NEVER flashes or turns black
    gl_FragColor = vec4(min(col * (0.95 + headCore * 0.55), vec3(2.2)), clamp(alpha, 0.0, 1.0));
  }
`;class H1{group=new re;meteors=[];showerIntensity=0;showerTimer=0;finaleDirectedMode=!1;ambientTimer=1.6;windowScenicMode=!1;tmpDir=new E;tmpToCam=new E;tmpSide=new E;tmpMid=new E;tmpTail=new E;constructor(t=24){const e=[["#fff9ed","#5eead4"],["#fff5f8","#f472b6"],["#f5f3ff","#c084fc"],["#fef3c7","#60a5fa"]];for(let i=0;i<t;i++){const n=new Float32Array(12),r=new Float32Array([0,0,0,1,1,0,1,1]),o=[0,2,1,1,2,3],a=new Qt;a.setAttribute("position",new At(n,3)),a.setAttribute("uv",new At(r,2)),a.setIndex(o);const[l,c]=e[i%e.length],h=new kt({vertexShader:k1,fragmentShader:G1,transparent:!0,depthWrite:!1,side:Pe,blending:he,uniforms:{uColorHead:{value:new Q(l)},uColorTail:{value:new Q(c)},uOpacity:{value:0}}}),u=new W(a,h);u.visible=!0,u.frustumCulled=!1,this.group.add(u),this.meteors.push({mesh:u,material:h,head:new E(0,-100,0),velocity:new E(-1,-.5,0),tailLength:5.5,width:.14,age:0,life:1.2,active:!1})}}setWindowScenicMode(t){this.windowScenicMode=t,t&&(this.ambientTimer=.45,this.spawnMeteor("window"))}triggerGrandShower(t=18,e=!1){this.showerIntensity=t,this.finaleDirectedMode=e;for(let i=0;i<6;i++)this.spawnMeteor("shower")}spawnMeteor(t){const e=this.meteors.find(i=>!i.active);if(e){if(t==="window"){const i=4.5+Math.random()*8.5,n=12.5+Math.random()*7.5,r=-18-Math.random()*14;e.head.set(i,n,r);const o=11.5+Math.random()*5;e.velocity.set(-(.92+Math.random()*.1),-(.46+Math.random()*.08),(Math.random()-.5)*.06).normalize().multiplyScalar(o),e.tailLength=5.6+Math.random()*3.2,e.width=.15+Math.random()*.05,e.life=1.15+Math.random()*.65}else if(t==="shower"&&this.finaleDirectedMode){const i=-4+Math.random()*28,n=14.5+Math.random()*11.5,r=-22-Math.random()*16;e.head.set(i,n,r);const o=15.5+Math.random()*7.5;e.velocity.set(-(.86+Math.random()*.1),-(.52+Math.random()*.08),-.18+(Math.random()-.5)*.06).normalize().multiplyScalar(o),e.tailLength=6.8+Math.random()*4.4,e.width=.17+Math.random()*.07,e.life=1.15+Math.random()*.75}else{const i=t==="shower",n=-2+Math.random()*34,r=14.5+Math.random()*13.5,o=-14-Math.random()*22;e.head.set(n,r,o);const a=i?17+Math.random()*9:14+Math.random()*6;e.velocity.set(-(.92+Math.random()*.1),-(.46+Math.random()*.08),(Math.random()-.5)*.08).normalize().multiplyScalar(a),e.tailLength=i?6.4+Math.random()*4.2:4.8+Math.random()*2.6,e.width=i?.16+Math.random()*.07:.13+Math.random()*.05,e.life=1+Math.random()*.85}e.age=0,e.active=!0,e.mesh.visible=!0}}update(t,e,i){this.showerIntensity>0?(this.showerIntensity=Math.max(0,this.showerIntensity-t),this.showerTimer-=t,this.showerTimer<=0&&(this.spawnMeteor("shower"),this.showerTimer=.16+Math.random()*.22)):this.windowScenicMode?(this.ambientTimer-=t,this.ambientTimer<=0&&(this.spawnMeteor("window"),this.ambientTimer=1.15+Math.random()*1.15)):i&&(this.ambientTimer-=t,this.ambientTimer<=0&&(this.spawnMeteor("ambient"),this.ambientTimer=5.5+Math.random()*5));for(const n of this.meteors){if(!n.active){n.material.uniforms.uOpacity.value!==0&&(n.material.uniforms.uOpacity.value=0);continue}if(n.age+=t,n.age>=n.life){n.active=!1,n.material.uniforms.uOpacity.value=0;continue}n.head.addScaledVector(n.velocity,t),this.tmpDir.copy(n.velocity).normalize(),this.tmpTail.copy(n.head).addScaledVector(this.tmpDir,-n.tailLength),this.tmpMid.copy(n.head).add(this.tmpTail).multiplyScalar(.5),this.tmpToCam.copy(e.position).sub(this.tmpMid),this.tmpToCam.lengthSq()<1e-4?this.tmpToCam.set(0,0,1):this.tmpToCam.normalize(),this.tmpSide.crossVectors(this.tmpDir,this.tmpToCam),this.tmpSide.lengthSq()<1e-5?this.tmpSide.set(0,1,0):this.tmpSide.normalize(),this.tmpSide.multiplyScalar(n.width);const r=n.mesh.geometry.getAttribute("position");r.setXYZ(0,this.tmpTail.x-this.tmpSide.x,this.tmpTail.y-this.tmpSide.y,this.tmpTail.z-this.tmpSide.z),r.setXYZ(1,this.tmpTail.x+this.tmpSide.x,this.tmpTail.y+this.tmpSide.y,this.tmpTail.z+this.tmpSide.z),r.setXYZ(2,this.tmpHeadX(n)-this.tmpSide.x,this.tmpHeadY(n)-this.tmpSide.y,this.tmpHeadZ(n)-this.tmpSide.z),r.setXYZ(3,this.tmpHeadX(n)+this.tmpSide.x,this.tmpHeadY(n)+this.tmpSide.y,this.tmpHeadZ(n)+this.tmpSide.z),r.needsUpdate=!0;const o=n.age/n.life,a=qt.smoothstep(o,0,.14),l=1-qt.smoothstep(o,.56,1);n.material.uniforms.uOpacity.value=a*l}}tmpHeadX(t){return t.head.x}tmpHeadY(t){return t.head.y}tmpHeadZ(t){return t.head.z}}function V1(s){const t=new ra(s),e=new Dc;e.background=new Q("#020104"),[{pos:[12,9,10],scale:[14,1.1,.2],color:"#ffffff"},{pos:[-11,7,9],scale:[12,.9,.2],color:"#ffd6ee"},{pos:[0,13,4],scale:[18,.8,.2],color:"#ff9fd2"},{pos:[11,-8,9],scale:[11,1,.2],color:"#f472b6"},{pos:[-10,-7,6],scale:[10,.9,.2],color:"#a5f3fc"},{pos:[0,4,-14],scale:[16,1.2,.2],color:"#e9d5ff"},{pos:[7,11,-8],scale:[9,.8,.2],color:"#fde68a"}].forEach(({pos:r,scale:o,color:a})=>{const l=new W(new Ge(1,1,1),new ti({color:a}));l.position.set(...r),l.scale.set(...o),l.lookAt(0,0,0),e.add(l)});const n=t.fromScene(e,.015);return t.dispose(),n.texture}const W1=`
  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;
    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif
    vec4 wp = modelMatrix * localPos;
    vWorldPos = wp.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
    vec4 mvPos = viewMatrix * wp;
    vViewNormal = normalize(mat3(viewMatrix) * vWorldNormal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,X1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform vec3 uCoreTint;      // Rich sheer internal gem body hue
  uniform vec3 uEdgeTint;      // Luminous grazing chromatic rim hue
  uniform vec3 uAbsorption;    // Beer-Lambert optical density
  uniform float uClarity;      // Higher = clearer diamond glass, lower = deeper jewel tone

  varying vec3 vWorldNormal;
  varying vec3 vWorldPos;
  varying vec3 vViewNormal;
  varying vec3 vViewDir;

  vec3 safeNormalize(vec3 v, vec3 fallback) {
    float len = length(v);
    return len > 0.0001 ? (v / len) : fallback;
  }

  vec3 sampleCrystalStudio(vec3 dir, float t) {
    vec3 d = safeNormalize(dir, vec3(0.0, 0.0, 1.0));
    vec3 env = vec3(0.018, 0.005, 0.024);

    float sb1 = pow(max(dot(d, normalize(vec3( 0.56,  0.74,  0.38))), 0.0001), 36.0);
    float sb2 = pow(max(dot(d, normalize(vec3(-0.74,  0.32,  0.58))), 0.0001), 24.0);
    float sb3 = pow(max(dot(d, normalize(vec3( 0.24, -0.82,  0.52))), 0.0001), 26.0);
    float sb4 = pow(max(dot(d, normalize(vec3(-0.32, -0.40, -0.86))), 0.0001), 16.0);

    float dy1 = d.y - 0.26 * sin(d.x * 2.2 + t * 0.28);
    float dx2 = d.x + 0.30 * cos(d.y * 2.5 - t * 0.24);
    float tube1 = exp(-(dy1 * dy1) * 115.0);
    float tube2 = exp(-(dx2 * dx2) * 125.0) * 0.78;

    // Rich multi-chromatic studio light strips for layered crystal color depth (pearl, sakura rose, orchid, ice-cyan)
    env += vec3(1.00, 0.97, 0.99) * (sb1 * 3.1 + tube1 * 1.25);
    env += vec3(1.00, 0.62, 0.86) * (sb2 * 2.5 + tube2 * 1.15);
    env += vec3(0.80, 0.56, 1.00) * (sb3 * 2.0);
    env += vec3(0.66, 0.94, 1.00) * (sb4 * 1.6);
    return env;
  }

  void main() {
    vec3 N = safeNormalize(vViewNormal, vec3(0.0, 0.0, 1.0));
    vec3 V = safeNormalize(vViewDir, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) N = -N;

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float invN = max(1.0 - ndotv, 0.0001);

    // Physical crystal Fresnel: very transparent face-on, razor-bright along beveled facets!
    float fresnel = 0.05 + 0.95 * pow(invN, 3.1);
    float bevelEdge = pow(invN, 4.6);

    vec3 WN = safeNormalize(vWorldNormal, vec3(0.0, 0.0, 1.0));
    if (!gl_FrontFacing) WN = -WN;
    vec3 WV = safeNormalize(cameraPosition - vWorldPos, vec3(0.0, 0.0, 1.0));

    // 1. First-bounce mirror reflection
    vec3 R1 = reflect(-WV, WN);
    vec3 refl1 = sampleCrystalStudio(R1, uTime);

    // 2. 100% NaN-Safe RGB Cauchy Chromatic Dispersion Refraction
    vec3 rawTr = refract(-WV, WN, 1.0 / 1.50);
    vec3 rawTg = refract(-WV, WN, 1.0 / 1.62);
    vec3 rawTb = refract(-WV, WN, 1.0 / 1.76);
    vec3 T_r = dot(rawTr, rawTr) > 0.0001 ? rawTr : R1;
    vec3 T_g = dot(rawTg, rawTg) > 0.0001 ? rawTg : R1;
    vec3 T_b = dot(rawTb, rawTb) > 0.0001 ? rawTb : R1;

    vec3 backN = safeNormalize(mix(-WN, vec3(0.0, 0.0, 1.0), 0.25), -WN);
    vec3 dispInternal = vec3(
      sampleCrystalStudio(T_r, uTime).r * 0.55 + sampleCrystalStudio(reflect(T_r, backN), uTime).r * 0.55,
      sampleCrystalStudio(T_g, uTime).g * 0.55 + sampleCrystalStudio(reflect(T_g, backN), uTime).g * 0.55,
      sampleCrystalStudio(T_b, uTime).b * 0.55 + sampleCrystalStudio(reflect(T_b, backN), uTime).b * 0.55
    );

    float pathLen = mix(0.95, 0.22, ndotv);
    vec3 transmittance = exp(-uAbsorption * pathLen);
    vec3 glassInterior = (uCoreTint * 0.36 + dispInternal * 1.22) * transmittance;

    // 3. Sharp micro-facet diamond fire (strictly controlled -> jewel glint, ZERO neon blowout!)
    vec3 l1 = normalize(vec3( 0.48,  0.82,  0.50));
    vec3 l2 = normalize(vec3(-0.70, -0.32,  0.64));
    vec3 h1 = safeNormalize(l1 + V, N);
    vec3 h2 = safeNormalize(l2 + V, N);
    float spec1 = pow(max(dot(N, h1), 0.0001), 130.0) * 1.95;
    float spec2 = pow(max(dot(N, h2), 0.0001), 95.0) * 1.15;

    // Subtle iridescent prismatic edge shift (rose -> orchid -> pale ice)
    vec3 prismShift = mix(uEdgeTint, vec3(0.86, 0.96, 1.0), pow(invN, 2.2) * 0.35);

    vec3 col = mix(glassInterior, refl1, clamp(fresnel * 0.88, 0.0, 0.94));
    col += prismShift * bevelEdge * (1.28 + uEnergy * 0.35);
    col += vec3(1.0, 0.96, 0.99) * (spec1 + spec2);

    // Filmic shoulder keeps highlights jewel-clean & prevents Bloom overexposure!
    col = col / (1.0 + col * 0.46);

    // TRUE CRYSTAL TRANSPARENCY: sheer luminous interior (~0.24..0.36) -> gleaming bevel edges (~0.92)!
    float baseAlpha = mix(0.36, 0.22, uClarity);
    float alpha = (gl_FrontFacing ? (baseAlpha + fresnel * 0.58 + spec1 * 0.32) : (baseAlpha * 0.55 + fresnel * 0.30)) * uOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.90));
  }
`,Y1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,q1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float breath = 0.88 + 0.12 * sin(uTime * 1.75);
    float boost = breath * (1.0 + uEnergy * 0.45);

    // 1. Razor-pure optical inverse-square star nucleus + subtle Mie blush aureole
    float rc = r / 0.022;
    float psfCore = 1.0 / (1.0 + rc * rc);
    float rm = r / 0.10;
    float mieHalo = (0.20 / (1.0 + rm * rm)) * exp(-r * 3.8);

    // 2. Crisp optical 4-point diffraction needles (pure light physics, ZERO cartoon polygon!)
    float ax = max(abs(p.x), 0.0001);
    float ay = max(abs(p.y), 0.0001);
    float spikeH = (1.0 / (1.0 + pow(ay * 110.0, 1.85))) * (1.0 / (1.0 + pow(ax * 3.8, 1.85))) * 0.88;
    float spikeV = (1.0 / (1.0 + pow(ax * 110.0, 1.85))) * (1.0 / (1.0 + pow(ay * 3.4, 1.85))) * 0.88;

    // Subtle 45° micro crystal scintillation rays
    vec2 d45 = vec2(p.x + p.y, p.x - p.y) * 0.70710678;
    float adx = max(abs(d45.x), 0.0001);
    float ady = max(abs(d45.y), 0.0001);
    float spikeDiag = (
      (1.0 / (1.0 + pow(ady * 155.0, 1.85))) * (1.0 / (1.0 + pow(adx * 10.5, 1.9))) +
      (1.0 / (1.0 + pow(adx * 155.0, 1.85))) * (1.0 / (1.0 + pow(ady * 10.5, 1.9)))
    ) * 0.22;

    vec3 cHotCore   = vec3(1.00, 0.99, 1.00);
    vec3 cMidPearl  = vec3(1.00, 0.80, 0.92);
    vec3 cOuterRose = vec3(0.90, 0.38, 0.72);

    vec3 col = cHotCore * psfCore * 1.25
             + mix(cMidPearl, cOuterRose, smoothstep(0.03, 0.36, r)) * mieHalo
             + mix(cHotCore, cMidPearl, clamp(r * 1.5, 0.0, 1.0)) * (spikeH + spikeV + spikeDiag) * 0.96;
    col *= boost;

    float edgeFade = smoothstep(1.0, 0.56, r);
    vec3 finalRgb = col / (1.0 + col * 0.40);
    float alpha = clamp((psfCore + mieHalo * 0.85 + (spikeH + spikeV + spikeDiag) * 0.85) * boost * edgeFade * uOpacity, 0.0, 0.94);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,j1=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Z1=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uEnergy;
  uniform float uSpeed;
  uniform float uPhase;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    float across = abs(vUv.y - 0.5) * 2.0; // 0 at center, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;
    vec2 ringDir = vec2(cos(ang), sin(ang));

    float nBreak = noise(ringDir * 2.6 + vec2(uPhase * 1.7, -uPhase * 0.9));
    float nFine  = noise(ringDir * 7.0 + vec2(-uTime * uSpeed * 0.14, uPhase));

    // Clean shattered breaks along each ring
    float gapWave1 = sin(ang * 2.0 + uPhase * 1.3 + nBreak * 1.7);
    float gapWave2 = cos(ang * 3.0 - uPhase * 2.1 + nFine * 1.1);
    float intactMask = smoothstep(-0.18, 0.44, gapWave1 * 0.70 + gapWave2 * 0.36);

    // ULTRA-FINE gossamer light filament + tight subtle optical aureole (ZERO blurry wide smudge!)
    float dCore = across - (nBreak - 0.5) * 0.12;
    float razorThread = exp(-(dCore * dCore) * 145.0) * (0.65 + 0.35 * nFine);
    float tightAura   = exp(-(dCore * dCore) * 18.0) * 0.24;

    float pulse = 0.58 + 0.42 * sin(ang * 2.0 - uTime * uSpeed + uPhase);

    vec3 cRose   = vec3(0.92, 0.42, 0.72);
    vec3 cSilver = vec3(1.00, 0.90, 0.96);

    vec3 col = cRose * tightAura * (0.75 + 0.35 * pulse) + cSilver * razorThread * (0.85 + 0.35 * pulse);
    col *= (0.95 + uEnergy * 0.22);

    vec3 finalRgb = col / (1.0 + col * 0.65);
    float alpha = clamp((razorThread * 0.72 + tightAura * 0.42) * intactMask * uOpacity, 0.0, 0.66);
    gl_FragColor = vec4(finalRgb, alpha);
  }
`,K1=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uOpacity;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(2.0, -mvPos.z);
    float twinkle = pow(max(0.5 + 0.5 * sin(uTime * (2.0 + fract(aPhase) * 2.6) + aPhase * 6.283), 0.0001), 2.4);
    gl_PointSize = clamp(aSize * uPixelRatio * (46.0 / dist) * (0.55 + 0.45 * twinkle), 2.0, 11.0);
    vColor = aColor;
    vAlpha = (0.24 + 0.76 * twinkle) * uOpacity;
  }
`,$1=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 82.0) * 0.95;
    float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.78;
    float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.78;
    float shape = core + rayH + rayV;
    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), clamp(core * 0.75, 0.0, 1.0));
    gl_FragColor = vec4(min(col * shape, vec3(1.05)), clamp(shape * vAlpha, 0.0, 0.82));
  }
`;function J1(s,t,e,i,n,r,o,a=28){const l=[[.5,0],[.3,.5],[-.3,.5],[-.5,0],[-.3,-.5],[.3,-.5]],c=l.length,h=[];for(let x=0;x<c;x++){const y=(x+1)%c,_=(l[y][0]-l[x][0])*i,S=(l[y][1]-l[x][1])*n,T=Math.hypot(_,S)||1;let w=S/T,A=-_/T;const M=(l[x][0]+l[y][0])*.5,b=(l[x][1]+l[y][1])*.5;w*M+A*b<0&&(w=-w,A=-A),h.push([w,A])}const u=[];for(let x=0;x<=a;x++){const y=x/a,_=.65+.35*Math.sin(y*Math.PI*.8+.3),S=t+y*e,T=[];for(let w=0;w<c;w++){const A=l[w][0],M=(1-y)*(A*r)+y*(A*o),b=S+M,R=s+A*i*_,U=l[w][1]*n;T.push(new E(Math.cos(b)*R,Math.sin(b)*R,U))}u.push({pts:T,cosA:Math.cos(S),sinA:Math.sin(S)})}const d=[],f=[];for(let x=0;x<c;x++){const y=(x+1)%c,[_,S]=h[x];for(let T=0;T<a;T++){const w=u[T],A=u[T+1],M=w.cosA*_,b=w.sinA*_,R=S,U=A.cosA*_,I=A.sinA*_,V=S,k=w.pts[x],O=A.pts[x],G=A.pts[y],B=w.pts[y];d.push(k.x,k.y,k.z,O.x,O.y,O.z,G.x,G.y,G.z),f.push(M,b,R,U,I,V,U,I,V),d.push(k.x,k.y,k.z,G.x,G.y,G.z,B.x,B.y,B.z),f.push(M,b,R,U,I,V,M,b,R)}}const v=(x,y,_)=>{const S=new E().subVectors(y,x),T=new E().subVectors(_,x),w=new E().crossVectors(S,T);w.lengthSq()<1e-8?w.set(0,0,1):w.normalize(),d.push(x.x,x.y,x.z,y.x,y.y,y.z,_.x,_.y,_.z),f.push(w.x,w.y,w.z,w.x,w.y,w.z,w.x,w.y,w.z)},g=new E,m=new E;for(let x=0;x<c;x++)g.add(u[0].pts[x]),m.add(u[a].pts[x]);g.divideScalar(c),m.divideScalar(c);for(let x=0;x<c;x++){const y=(x+1)%c;v(g,u[0].pts[y],u[0].pts[x]),v(m,u[a].pts[x],u[a].pts[y])}const p=new Qt;return p.setAttribute("position",new Ut(d,3)),p.setAttribute("normal",new Ut(f,3)),p}function ku(s,t){const e=s*.5,i=s*.22,n=6,r=new E(e,0,0),o=new E(-e,0,0),a=[],l=[];for(let d=0;d<n;d++){const f=d/n*Math.PI*2;a.push(new E(i,Math.cos(f)*t,Math.sin(f)*t*.72)),l.push(new E(-i,Math.cos(f)*t,Math.sin(f)*t*.72))}const c=[],h=(d,f,v)=>{c.push(d.x,d.y,d.z,f.x,f.y,f.z,v.x,v.y,v.z)};for(let d=0;d<n;d++){const f=(d+1)%n;h(l[d],a[d],a[f]),h(l[d],a[f],l[f]),h(r,a[f],a[d]),h(o,l[d],l[f])}const u=new Qt;return u.setAttribute("position",new Ut(c,3)),u.computeVertexNormals(),u}function Gu(s,t,e){const i=new E(s*.62,0,0),n=new E(-s*.38,-t*.18,0),r=new E(-s*.04,t*.56,0),o=new E(s*.1,-t*.44,0),a=new E(s*.04,t*.04,e*.5),l=new E(s*.04,t*.04,-e*.5),c=[i,r,n,o],h=[],u=(f,v,g)=>{h.push(f.x,f.y,f.z,v.x,v.y,v.z,g.x,g.y,g.z)};for(let f=0;f<4;f++){const v=(f+1)%4;u(a,c[f],c[v]),u(l,c[v],c[f])}const d=new Qt;return d.setAttribute("position",new Ut(h,3)),d.computeVertexNormals(),d}function Q1(s,t,e){const i=new Uc(1,0).toNonIndexed();return i.scale(s,t,e),i.computeVertexNormals(),i}function tM(s,t,e){const i=[],n=[],r=[];for(let a=0;a<=e;a++){const l=a/e,c=l*Math.PI*2,h=Math.cos(c),u=Math.sin(c),d=Math.sin(c*2)*.14;if(i.push(h*s,u*s,d),n.push(l,0),i.push(h*t,u*t,-d),n.push(l,1),a<e){const f=a*2;r.push(f,f+1,f+2,f+1,f+3,f+2)}}const o=new Qt;return o.setAttribute("position",new Ut(i,3)),o.setAttribute("uv",new Ut(n,2)),o.setIndex(r),o}class eM{group=new re;hitTarget;orbits=[];crystalMaterials=[];glintMaterial;coreStarMaterial;coreStarPlane;lastElapsed=0;state={opacity:1,coreOpacity:1,energy:0,alignFlat:0,expand:0};constructor(t,e){this.group.position.set(0,5.2,22);const i=(A,M,b,R,U=!1)=>new kt({vertexShader:W1,fragmentShader:X1,transparent:!0,depthWrite:U,side:Pe,blending:cs,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0},uCoreTint:{value:new Q(A)},uEdgeTint:{value:new Q(M)},uAbsorption:{value:b},uClarity:{value:R}}}),n=i("#fff5fb","#e2f4ff",new E(.06,.14,.08),.92),r=i("#f472b6","#ffb8e2",new E(.18,1.05,.42),.72),o=i("#a855f7","#e9d5ff",new E(.45,1.15,.25),.65),a=i("#fde68a","#ffd6ec",new E(.1,.32,.28),.84),l=[r,n,o,a];this.crystalMaterials.push(...l);const c=ku(.56,.11),h=ku(.38,.082),u=Gu(.5,.16,.055),d=Gu(.34,.11,.042),f=Q1(.085,.045,.028),v=[{r:4.55,aspectX:1.44,offset:new E(-.18,.04,2.15),tilt:new bi(.22,-.09,.06),speed:.12,trailHalfW:.26,shards:[[.15,.3,.04,.07,.22],[.72,.22,-.07,-.05,.19],[1.52,.32,.06,.08,.23],[2.12,.2,-.05,-.04,.18],[2.88,.28,.05,.06,.21],[3.62,.24,-.08,-.06,.19],[4.38,.34,.03,.05,.22],[5.18,.22,-.06,-.04,.18]],crystalCount:28,chipCount:58},{r:3.74,aspectX:1.4,offset:new E(.16,.06,0),tilt:new bi(.18,.08,-.05),speed:-.16,trailHalfW:.22,shards:[[.42,.3,.05,.07,.2],[1.18,.22,-.06,-.05,.17],[1.98,.28,.04,.06,.19],[2.78,.24,-.05,-.04,.18],[3.56,.32,.05,.05,.2],[4.48,.2,-.07,-.05,.16],[5.32,.28,.04,.04,.18]],crystalCount:24,chipCount:54},{r:2.94,aspectX:1.36,offset:new E(-.08,-.02,-2.35),tilt:new bi(.25,-.05,.03),speed:.2,trailHalfW:.19,shards:[[.12,.28,.04,.05,.17],[1.15,.26,-.05,-.04,.16],[2.28,.3,.05,.05,.18],[3.42,.24,-.04,-.05,.16],[4.62,.28,.04,.04,.17]],crystalCount:20,chipCount:48}],g=[],m=[],p=[],x=[],y=[new Q("#ffffff"),new Q("#ffe0f2"),new Q("#e0f2fe"),new Q("#f5d0fe")];let _=7919;const S=()=>(_=_*16807%2147483647,(_-1)/2147483646);v.forEach((A,M)=>{const b=new re;b.position.copy(A.offset),b.rotation.copy(A.tilt),b.scale.set(A.aspectX,1,1);const R=new kt({vertexShader:j1,fragmentShader:Z1,transparent:!0,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0},uSpeed:{value:A.speed*2.2},uPhase:{value:M*2.25}}}),U=tM(A.r-A.trailHalfW,A.r+A.trailHalfW,144);b.add(new W(U,R));const I=[];A.shards.forEach(([O,G,B,J,rt],pt)=>{I.push(O,O+G);const Ct=pt%2===0?.085:-.075,Ht=pt%2===0?-.09:.08,Y=J1(A.r+B,O,G,rt,.088,Ct,Ht,28),K=l[(pt+M)%l.length],mt=new W(Y,K);mt.position.z=J,mt.rotation.x=(pt%2===0?1:-1)*.08,b.add(mt),[O,O+G].forEach(ot=>{const bt=new E(Math.cos(ot)*(A.r+B)*A.aspectX,Math.sin(ot)*(A.r+B),J);bt.applyEuler(A.tilt).add(A.offset),g.push(bt.x,bt.y,bt.z),m.push(.58+S()*.42),p.push(S()*Math.PI*2);const wt=y[Math.floor(S()*y.length)];x.push(wt.r,wt.g,wt.b)})});for(let O=0;O<A.crystalCount;O++){const B=O<Math.floor(A.crystalCount*.74)?I[O%I.length]+(S()-.5)*.24:S()*Math.PI*2,J=A.r+(S()-.5)*.58,rt=O%4===0?c:O%4===1?u:O%4===2?h:d,pt=l[(O+M*2)%l.length],Ct=new W(rt,pt);Ct.position.set(Math.cos(B)*J,Math.sin(B)*J,(S()-.5)*.54),Ct.rotation.set((S()-.5)*.9,(S()-.5)*.9,B+Math.PI*.5+(S()-.5)*.68),b.add(Ct)}const V=l.map(()=>[]),k=new Fe;for(let O=0;O<A.chipCount;O++){const G=O<Math.floor(A.chipCount*.7)?I[O%I.length]+(S()-.5)*.44:S()*Math.PI*2,B=A.r+(S()-.5)*1.15;k.position.set(Math.cos(G)*B,Math.sin(G)*B,(S()-.5)*.92),k.rotation.set(S()*Math.PI,S()*Math.PI,S()*Math.PI);const J=(O%5===0?1.35:O%2===0?1:.72)*(.68+S()*.88);k.scale.set(J,J*.85,J*.75),k.updateMatrix(),V[O%l.length].push(k.matrix.clone())}V.forEach((O,G)=>{if(O.length===0)return;const B=new h0(f,l[G],O.length);O.forEach((J,rt)=>B.setMatrixAt(rt,J)),B.instanceMatrix.needsUpdate=!0,b.add(B)}),this.group.add(b),this.orbits.push({group:b,baseTilt:A.tilt.clone(),baseOffset:A.offset.clone(),aspectX:A.aspectX,spinSpeed:A.speed*.45,spinAngle:A.tilt.z,trailMat:R})}),this.coreStarMaterial=new kt({vertexShader:Y1,fragmentShader:q1,transparent:!0,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uOpacity:{value:1},uEnergy:{value:0}}}),this.coreStarPlane=new W(new ei(3.4,3.4),this.coreStarMaterial),this.coreStarPlane.position.set(0,0,-.32),this.coreStarPlane.renderOrder=3,this.group.add(this.coreStarPlane);for(let A=0;A<190;A++){const M=2+S()*4,b=S()*Math.PI*2;g.push(Math.cos(b)*M*1.42,Math.sin(b)*M,(S()-.5)*5.2),m.push(.4+S()*.62),p.push(S()*Math.PI*2);const R=y[A%y.length];x.push(R.r,R.g,R.b)}const T=new Qt;T.setAttribute("position",new Ut(g,3)),T.setAttribute("aSize",new Ut(m,1)),T.setAttribute("aPhase",new Ut(p,1)),T.setAttribute("aColor",new Ut(x,3)),this.glintMaterial=new kt({vertexShader:K1,fragmentShader:$1,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uOpacity:{value:.9}}});const w=new Ki(T,this.glintMaterial);w.frustumCulled=!1,this.group.add(w),this.hitTarget=new W(new Oc(6.6,32),new ti({visible:!1,side:Pe})),this.hitTarget.position.z=2.2,this.group.add(this.hitTarget)}setPixelRatio(t){this.glintMaterial.uniforms.uPixelRatio.value=t}update(t,e){const i=Math.min(Math.max(t-this.lastElapsed,0),.05);this.lastElapsed=t;const n=this.state.opacity>.004;if(this.group.visible=n,!n)return;this.crystalMaterials.forEach(a=>{a.uniforms.uTime.value=t,a.uniforms.uOpacity.value=this.state.opacity,a.uniforms.uEnergy.value=this.state.energy+e.mid*.2}),this.coreStarPlane.visible=this.state.coreOpacity>.005,this.coreStarPlane.visible&&(this.coreStarMaterial.uniforms.uTime.value=t,this.coreStarMaterial.uniforms.uOpacity.value=this.state.opacity*this.state.coreOpacity,this.coreStarMaterial.uniforms.uEnergy.value=this.state.energy+e.mid*.25);const r=1+this.state.energy*.75,o=1+this.state.expand*1.08;this.orbits.forEach((a,l)=>{const c=Math.sin(t*.36+l*1.6)*.016;a.spinAngle+=i*a.spinSpeed*r,a.group.rotation.x=qt.lerp(a.baseTilt.x+c,0,this.state.alignFlat),a.group.rotation.y=qt.lerp(a.baseTilt.y-c,0,this.state.alignFlat),a.group.rotation.z=a.spinAngle,a.group.position.lerpVectors(a.baseOffset,new E(0,0,a.baseOffset.z),this.state.alignFlat),a.group.scale.set(a.aspectX*o,o,o),a.trailMat.uniforms.uTime.value=t,a.trailMat.uniforms.uOpacity.value=this.state.opacity,a.trailMat.uniforms.uEnergy.value=this.state.energy+e.mid*.2}),this.glintMaterial.uniforms.uTime.value=t,this.glintMaterial.uniforms.uOpacity.value=this.state.opacity*.88}}function iM(s,t=1,e=76,i=14){const n=[],r=[],o=[];for(let c=0;c<=e;c++){const h=c/e,u=qt.lerp(-5,25.5,h),d=1.4+Math.pow(h,1.44)*11.4,f=Math.pow(h,.72),v=(Math.sin(h*Math.PI*3.1+s)*.95+Math.cos(h*Math.PI*5.2-s*.65)*.44)*f,g=(Math.sin(h*Math.PI*2.7-s*.5)*.25+Math.cos(h*Math.PI*4.8+s*.8)*.11)*f,m=s+h*3.05+g,p=qt.lerp(.84,1.92*t,Math.pow(h,.8));for(let x=0;x<=i;x++){const y=x/i,_=(y-.5)*2,S=m+_*p*.5,T=Math.sin(h*Math.PI*4+y*Math.PI*2+s)*(.24+h*.78),w=d+v+Math.sin(y*Math.PI)*(.44+h*1.35)+T,A=u+_*(.38+h*1.42)+Math.cos(h*Math.PI*3.4+y*2.2)*.36*h,M=Math.cos(S)*w*1.2,b=Math.sin(S)*w*.94;n.push(M,b,A),r.push(h,y)}}const a=i+1;for(let c=0;c<e;c++)for(let h=0;h<i;h++){const u=c*a+h,d=(c+1)*a+h,f=(c+1)*a+(h+1),v=c*a+(h+1);o.push(u,d,f,u,f,v)}const l=new Qt;return l.setAttribute("position",new Ut(n,3)),l.setAttribute("uv",new Ut(r,2)),l.setIndex(o),l}const nM=`
  uniform float uTime;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec3 p = position;
    // Subtle living silk undulation along the 3D ribbon surface
    float wave = sin(uv.x * 8.0 - uTime * 1.6 + uv.y * 4.0) * 0.18 * uv.x;
    p.x += wave;
    p.y += cos(uv.x * 7.0 - uTime * 1.3 + uv.y * 3.0) * 0.14 * uv.x;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`,sM=`
  uniform float uTime;
  uniform float uIntensity;
  uniform float uAuroraShift;
  uniform float uPhase;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    if (uIntensity <= 0.002) discard;

    // Soft feathered edges along both ribbon width (v) and far/near tunnel ends (u)
    float edgeV = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.78, vUv.y);
    float edgeU = smoothstep(0.02, 0.22, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float nearFade = smoothstep(0.8, 3.8, vDepth);

    // Ultra-fast silky analytic organic flow (ZERO expensive per-pixel hash noise -> locked 60 FPS!)
    float flow1 = 0.5 + 0.5 * sin(vUv.x * 9.5 - uTime * 1.35 + vUv.y * 5.2 + uPhase);
    float flow2 = 0.5 + 0.5 * cos(vUv.x * 16.0 - uTime * 2.10 - vUv.y * 9.0 - uPhase);

    // 6 CRISP, LAYERED TRANSLUCENT SILK CONTOUR STRATA curving naturally in 3D perspective!
    float strataCoord = vUv.y * 6.0 + (flow1 - 0.5) * 0.72 + sin(vUv.x * 4.5 - uTime * 0.85) * 0.34;
    float wave = sin(strataCoord * 3.14159265);
    float terraceBody = 0.38 + 0.62 * smoothstep(-0.55, 0.65, wave);
    float fCrest = 0.5 + 0.5 * sin(strataCoord * 6.2831853);
    float f2 = fCrest * fCrest;
    float crispFoldLine = (f2 * f2 * f2) * 0.75;

    // Brighter leading silk edges (pure multiplication -> zero pow overhead!)
    float de1 = (vUv.y - 0.20) * 12.0;
    float de2 = (vUv.y - 0.80) * 14.0;
    float leadEdge1 = exp(-(de1 * de1)) * 0.68;
    float leadEdge2 = exp(-(de2 * de2)) * 0.48;
    float satinFlow = 0.68 + 0.32 * sin(vUv.x * 7.0 - uTime * 1.35 + flow2 * 2.0);

    // Palette 0: Deep Wine-Plum & Luminous Rose-Orchid Silk
    vec3 roseDeep  = vec3(0.50, 0.08, 0.34);
    vec3 roseMid   = vec3(0.88, 0.26, 0.62);
    vec3 rosePearl = vec3(1.00, 0.82, 0.95);

    // Palette 1: Signature Aurora Emerald-Cyan & Orchid-Lavender
    vec3 aurDeep   = vec3(0.08, 0.40, 0.52);
    vec3 aurMid    = vec3(0.24, 0.84, 0.84);
    vec3 aurPearl  = vec3(0.86, 0.76, 1.00);

    vec3 cDeep  = mix(roseDeep,  aurDeep,  uAuroraShift);
    vec3 cMid   = mix(roseMid,   aurMid,   uAuroraShift);
    vec3 cPearl = mix(rosePearl, aurPearl, uAuroraShift);

    vec3 col = mix(cDeep, cMid, clamp(terraceBody * 0.82 + flow2 * 0.24, 0.0, 1.0));
    col += cPearl * (crispFoldLine * 0.72 + leadEdge1 * 0.80 + leadEdge2 * 0.58) * satinFlow;

    vec3 finalRgb = col / (1.0 + col * 0.44);

    float alpha = edgeV * edgeU * nearFade * (0.42 + terraceBody * 0.42 + crispFoldLine * 0.34 + leadEdge1 * 0.38) * uIntensity;
    gl_FragColor = vec4(finalRgb, clamp(alpha, 0.0, 0.84));
  }
`;function rM(s=160){const t=[],e=[],i=[];for(let r=0;r<=s;r++){const o=r/s,a=o*Math.PI*2,l=Math.cos(a),c=Math.sin(a);if(t.push(l*.9,c*.9,0),e.push(o,0),t.push(l*1.1,c*1.1,0),e.push(o,1),r<s){const h=r*2;i.push(h,h+1,h+2,h+1,h+3,h+2)}}const n=new Qt;return n.setAttribute("position",new Ut(t,3)),n.setAttribute("uv",new Ut(e,2)),n.setIndex(i),n}const oM=`
  uniform float uTime;
  uniform float uProgress;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 p = position;
    float ang = uv.x * 6.2831853;

    // Pronounced asymmetric convex/concave organic ripple ("有凹凸的圆环", NOT a uniform circle!)
    float ripple = 0.115 * sin(ang * 2.0 + 0.75 + uTime * 1.45 + uProgress * 2.1)
                 + 0.088 * cos(ang * 3.0 - 1.15 - uTime * 1.15)
                 + 0.056 * sin(ang * 5.0 + 2.10 + uTime * 1.85)
                 + 0.032 * cos(ang * 7.0 - 0.55 - uTime * 1.40);
    float radScale = 1.0 + ripple;
    p.xy *= radScale;
    p.z += (sin(ang * 3.0 - uTime * 1.5) * 0.12 + cos(ang * 4.0 + uTime * 1.2) * 0.06);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`,aM=`
  uniform float uTime;
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;

    // Razor-delicate slim energy thread + varied asymmetric luminance around perimeter (bright crests & misty troughs!)
    float d = abs(vUv.y - 0.5) * 2.0; // 0 at exact center line, 1 at ribbon edges
    float ang = vUv.x * 6.2831853;

    // Uneven brightness variation around different sections of the ring (like real aurora energy!)
    float brightWave1 = 0.5 + 0.5 * sin(ang * 2.0 - uTime * 1.25 + 0.8);
    float brightWave2 = 0.5 + 0.5 * cos(ang * 3.0 + uTime * 0.90 - 1.3);
    float brightSpot  = pow(max(0.5 + 0.5 * sin(ang + uTime * 0.7 - 0.4), 0.0001), 2.5);
    float lumVar = 0.24 + 0.76 * (brightWave1 * 0.58 + brightWave2 * 0.30 + brightSpot * 0.42);

    float thinWire = exp(-(d * d) * 34.0) * 1.22;
    float softEdge = exp(-(d * d) * 7.2) * 0.34;

    vec3 cRose  = vec3(0.98, 0.58, 0.84);
    vec3 cPearl = vec3(1.00, 0.95, 0.99);
    vec3 cAur   = vec3(0.62, 0.96, 0.95);

    vec3 tint = mix(cRose, cAur, uAuroraShift);
    vec3 col = (tint * softEdge + mix(tint, cPearl, clamp(0.45 + lumVar * 0.45, 0.0, 0.92)) * thinWire) * lumVar;
    col = col / (1.0 + col * 0.38);

    float alpha = clamp((thinWire * 0.90 + softEdge * 0.44) * (0.36 + 0.64 * lumVar) * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`,lM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,cM=`
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    // Serene small pearlescent star (exact soft glowing point in the center of screenshot #3!)
    float rc = r / 0.11;
    float core = 0.92 / (1.0 + rc * rc);
    float halo = exp(-r * 4.2) * 0.30;
    float edgeFade = smoothstep(1.0, 0.55, r);

    vec3 cCore = vec3(1.00, 0.97, 0.99);
    vec3 cTint = mix(vec3(0.98, 0.62, 0.86), vec3(0.60, 0.96, 0.94), uAuroraShift);
    vec3 col = mix(cTint, cCore, clamp(core * 0.9, 0.0, 1.0)) * (core + halo);
    col = col / (1.0 + col * 0.38);

    gl_FragColor = vec4(col, clamp((core + halo) * edgeFade * uOpacity, 0.0, 0.92));
  }
`,hM=`
  uniform float uTime;
  uniform float uProgress;
  attribute float aZOffset;
  attribute float aSpeed;
  attribute float aEnd;       // 0 = head, 1 = tail
  varying float vEnd;
  varying float vFade;

  void main() {
    vec3 p = position;
    // Continuous smooth forward flow along the 3D Z tunnel!
    float cycle = fract(aZOffset + uProgress * aSpeed * 1.4 + uTime * aSpeed * 0.18);
    float zBase = mix(-4.0, 25.0, cycle);
    float streakLen = 1.6 + aSpeed * 1.8;
    p.z = zBase - aEnd * streakLen;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vEnd = aEnd;
    vFade = smoothstep(0.0, 0.18, cycle) * smoothstep(1.0, 0.80, cycle);
  }
`,uM=`
  uniform float uOpacity;
  uniform float uAuroraShift;
  varying float vEnd;
  varying float vFade;

  void main() {
    float taper = 1.0 - vEnd;
    vec3 col = mix(vec3(1.0, 0.88, 0.96), vec3(0.82, 0.98, 1.0), uAuroraShift);
    gl_FragColor = vec4(col, taper * taper * vFade * uOpacity * 0.88);
  }
`,dM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uProgress;
  uniform float uOpacity;
  uniform float uAuroraShift;

  attribute vec3 aBurstPos;
  attribute vec3 aTreeGatherPos;
  attribute float aSize;
  attribute float aPhase;
  attribute float aTier;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  mat2 rot2(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float expand = 1.0 - pow(max(1.0 - min(1.0, uProgress * 2.2), 0.0001), 2.1);
    float gather = smoothstep(0.48, 0.98, uProgress);

    vec3 center = vec3(0.0, 4.9, 2.0);
    vec3 outPos = center + aBurstPos * (0.28 + 0.72 * expand);
    vec3 pos = mix(outPos, aTreeGatherPos, gather);

    vec3 rel = pos - center;
    float spinAmt = (uProgress * 1.1 + uTime * 0.12) * (aTier > 1.5 ? 1.0 : 0.62);
    rel.xz = rot2(spinAmt) * rel.xz;
    pos = center + rel;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(2.2, -mvPos.z);
    float twinkle = 0.56 + 0.44 * sin(uTime * (2.4 + fract(aPhase) * 3.2) + aPhase * 6.283);

    float sizeScale = aTier < 0.5 ? 160.0 : (aTier < 1.5 ? 140.0 : 84.0);
    float maxPx = aTier < 0.5 ? 26.0 : (aTier < 1.5 ? 20.0 : 9.0);
    float minPx = aTier < 0.5 ? 7.0 : (aTier < 1.5 ? 5.0 : 2.5);
    gl_PointSize = clamp(aSize * uPixelRatio * (sizeScale / dist) * (0.60 + 0.40 * expand), minPx, maxPx);

    vec3 cRoseStar = mix(vec3(1.0, 0.94, 0.98), vec3(0.98, 0.64, 0.86), fract(aPhase * 3.7));
    vec3 cAuroraStar = mix(vec3(0.58, 0.96, 0.92), vec3(0.84, 0.68, 1.0), fract(aPhase * 5.3));
    if (fract(aPhase * 9.1) > 0.78) {
      cAuroraStar = vec3(1.0, 0.94, 0.78);
    }

    vColor = mix(cRoseStar, cAuroraStar, uAuroraShift);
    float tierAlpha = aTier < 0.5 ? 0.96 : (aTier < 1.5 ? 0.42 : 0.86);
    float ndcR = length(gl_Position.xy / max(gl_Position.w, 0.001));
    float centerSafe = mix(0.38, 1.0, smoothstep(0.02, 0.16, ndcR));
    vAlpha = twinkle * uOpacity * tierAlpha * centerSafe * smoothstep(0.0, 0.12, uProgress) * (1.0 - smoothstep(0.78, 1.0, uProgress));
    vTier = aTier;
  }
`,fM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vTier;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;

    float shape = 0.0;
    float coreMix = 0.0;

    if (vTier < 0.5) {
      float core = exp(-r * r * 68.0) * 1.02;
      float bokehHalo = smoothstep(0.46, 0.12, r) * 0.18;
      float rayH = exp(-abs(p.y) * 34.0) * exp(-abs(p.x) * 3.8) * 0.94;
      float rayV = exp(-abs(p.x) * 34.0) * exp(-abs(p.y) * 3.8) * 0.94;
      shape = core + bokehHalo + rayH + rayV;
      coreMix = clamp(core * 0.78 + (rayH + rayV) * 0.35, 0.0, 1.0);
    } else if (vTier < 1.5) {
      float disc = smoothstep(0.50, 0.22, r) * 0.62 + exp(-r * r * 14.0) * 0.26;
      float drRim = (r - 0.34) * 16.0;
      float subtleRim = exp(-(drRim * drRim)) * 0.26;
      shape = disc + subtleRim;
      coreMix = 0.24;
    } else {
      float core = exp(-r * r * 84.0) * 1.0;
      float rayH = exp(-abs(p.y) * 40.0) * exp(-abs(p.x) * 4.8) * 0.68;
      float rayV = exp(-abs(p.x) * 40.0) * exp(-abs(p.y) * 4.8) * 0.68;
      shape = core + rayH + rayV;
      coreMix = clamp(core * 0.80, 0.0, 1.0);
    }

    vec3 col = mix(vColor, vec3(1.0, 0.98, 0.99), coreMix);
    gl_FragColor = vec4(min(col * shape, vec3(1.15)), clamp(shape * vAlpha, 0.0, 0.86));
  }
`;class pM{group=new re;vortexGroup=new re;ribbonMaterials=[];energyRingMesh;energyRingMat;corePearlMesh;corePearlMat;streaksLines;streaksMat;bokehPoints;bokehMaterial;state={curtainIntensity:0,bokehProgress:0,bokehOpacity:0,auroraShift:0};constructor(t){this.vortexGroup.position.set(0,4.9,0),this.group.add(this.vortexGroup),[{phase:0,widthBias:.88},{phase:Math.PI,widthBias:1.18}].forEach(({phase:p,widthBias:x},y)=>{const _=new kt({vertexShader:nM,fragmentShader:sM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uIntensity:{value:0},uAuroraShift:{value:0},uPhase:{value:y*3.14159}}});this.ribbonMaterials.push(_);const S=iM(p,x,76,14),T=new W(S,_);T.frustumCulled=!1,T.renderOrder=1,this.vortexGroup.add(T)}),this.energyRingMat=new kt({vertexShader:oM,fragmentShader:aM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.energyRingMesh=new W(rM(160),this.energyRingMat),this.energyRingMesh.position.set(0,4.9,7.8),this.energyRingMesh.frustumCulled=!1,this.energyRingMesh.renderOrder=2,this.group.add(this.energyRingMesh),this.corePearlMat=new kt({vertexShader:lM,fragmentShader:cM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uOpacity:{value:0},uAuroraShift:{value:0}}}),this.corePearlMesh=new W(new ei(2.6,2.6),this.corePearlMat),this.corePearlMesh.position.set(0,4.9,4.2),this.corePearlMesh.renderOrder=2,this.group.add(this.corePearlMesh);const i=86,n=new Float32Array(i*2*3),r=new Float32Array(i*2),o=new Float32Array(i*2),a=new Float32Array(i*2);for(let p=0;p<i;p++){const x=Math.random()*Math.PI*2,y=1.3+Math.pow(Math.random(),.7)*8.2,_=Math.cos(x)*y*1.25,S=4.9+Math.sin(x)*y*.92,T=Math.random(),w=.55+Math.random()*.85;for(let A=0;A<2;A++){const M=p*2+A;n[M*3]=_,n[M*3+1]=S,n[M*3+2]=0,r[M]=T,o[M]=w,a[M]=A}}const l=new Qt;l.setAttribute("position",new At(n,3)),l.setAttribute("aZOffset",new At(r,1)),l.setAttribute("aSpeed",new At(o,1)),l.setAttribute("aEnd",new At(a,1)),this.streaksMat=new kt({vertexShader:hM,fragmentShader:uM,transparent:!0,depthTest:!1,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.streaksLines=new m0(l,this.streaksMat),this.streaksLines.frustumCulled=!1,this.streaksLines.renderOrder=2,this.group.add(this.streaksLines);const c=480,h=new Float32Array(c*3),u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c),v=new Float32Array(c),g=new Float32Array(c);for(let p=0;p<c;p++){const x=p*3,y=Math.random(),_=y<.18?0:y<.44?1:2;g[p]=_;const S=Math.random()*Math.PI*2,T=Math.acos(2*Math.random()-1),w=_<1.5?1.8:.9,A=_<1.5?9.4:8.2,M=w+Math.pow(Math.random(),.65)*A;u[x]=Math.sin(T)*Math.cos(S)*M*1.38,u[x+1]=Math.cos(T)*M*.86,u[x+2]=Math.sin(T)*Math.sin(S)*M*1.15;const b=Math.random(),R=3.55*Math.pow(1-b,.9)*(.35+.72*Math.random()),U=Math.random()*Math.PI*2;d[x]=Math.cos(U)*R,d[x+1]=.4+b*9,d[x+2]=Math.sin(U)*R,_<.5?f[p]=1.15+Math.random()*1:_<1.5?f[p]=1.05+Math.random()*1.2:f[p]=.56+Math.random()*.86,v[p]=Math.random()*Math.PI*2}const m=new Qt;m.setAttribute("position",new At(h,3)),m.setAttribute("aBurstPos",new At(u,3)),m.setAttribute("aTreeGatherPos",new At(d,3)),m.setAttribute("aSize",new At(f,1)),m.setAttribute("aPhase",new At(v,1)),m.setAttribute("aTier",new At(g,1)),this.bokehMaterial=new kt({vertexShader:dM,fragmentShader:fM,transparent:!0,depthTest:!1,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uProgress:{value:0},uOpacity:{value:0},uAuroraShift:{value:0}}}),this.bokehPoints=new Ki(m,this.bokehMaterial),this.bokehPoints.frustumCulled=!1,this.bokehPoints.renderOrder=3,this.group.add(this.bokehPoints)}setAspect(t){}setPixelRatio(t){this.bokehMaterial.uniforms.uPixelRatio.value=t}update(t){const e=this.state.curtainIntensity>.003,i=this.state.bokehOpacity>.003&&this.state.bokehProgress>.001&&this.state.bokehProgress<.999;if(this.vortexGroup.visible=e,this.energyRingMesh.visible=e,this.corePearlMesh.visible=e,this.streaksLines.visible=e,e){const n=this.state.bokehProgress;this.vortexGroup.rotation.x=.08-n*.04,this.vortexGroup.rotation.y=-.14+n*.08,this.vortexGroup.rotation.z=-.25+n*1.65;const r=.85+Math.pow(n,1.35)*1.15;this.vortexGroup.scale.set(r,r,1),this.ribbonMaterials.forEach(c=>{c.uniforms.uTime.value=t,c.uniforms.uIntensity.value=this.state.curtainIntensity,c.uniforms.uAuroraShift.value=this.state.auroraShift});const o=.65+qt.smoothstep(n,0,.85)*3.2;this.energyRingMesh.scale.set(o*1.12,o,1),this.energyRingMesh.rotation.z=-n*.45;const a=qt.smoothstep(n,0,.12)*(1-qt.smoothstep(n,.62,.94));this.energyRingMat.uniforms.uTime.value=t,this.energyRingMat.uniforms.uProgress.value=n,this.energyRingMat.uniforms.uOpacity.value=this.state.curtainIntensity*a,this.energyRingMat.uniforms.uAuroraShift.value=this.state.auroraShift;const l=1-qt.smoothstep(n,.5,.88);this.corePearlMat.uniforms.uOpacity.value=this.state.curtainIntensity*l,this.corePearlMat.uniforms.uAuroraShift.value=this.state.auroraShift,this.streaksMat.uniforms.uTime.value=t,this.streaksMat.uniforms.uProgress.value=n,this.streaksMat.uniforms.uOpacity.value=this.state.curtainIntensity*(1-qt.smoothstep(n,.6,.95)),this.streaksMat.uniforms.uAuroraShift.value=this.state.auroraShift}this.bokehPoints.visible=i,i&&(this.bokehMaterial.uniforms.uTime.value=t,this.bokehMaterial.uniforms.uProgress.value=this.state.bokehProgress,this.bokehMaterial.uniforms.uOpacity.value=this.state.bokehOpacity,this.bokehMaterial.uniforms.uAuroraShift.value=this.state.auroraShift)}}class mM{group=new re;materials=[];constructor(t){[{x:-3.35,y:0,z:.95,rotY:.36,shape:"box",w:.88,h:.62,d:.82,bodyColor:"#3a142a",ribbonColor:"#ecd094",sheenColor:"#a84478"},{x:-3.32,y:.64,z:.92,rotY:.12,shape:"box",w:.52,h:.36,d:.5,bodyColor:"#bfb6ce",ribbonColor:"#c98ca7",sheenColor:"#f5eefc"},{x:-2.62,y:0,z:1.42,rotY:-.25,shape:"hatbox",w:.62,h:.44,d:.62,bodyColor:"#15203d",ribbonColor:"#f2d99f",sheenColor:"#4c75c4"},{x:-3.95,y:0,z:.25,rotY:.62,shape:"box",w:.68,h:.78,d:.66,bodyColor:"#123a40",ribbonColor:"#e8d4a6",sheenColor:"#4bc0b8"},{x:-2.68,y:0,z:.22,rotY:.85,shape:"box",w:.54,h:.32,d:.46,bodyColor:"#2d1c48",ribbonColor:"#e6e8f4",sheenColor:"#8d64d4"},{x:3.45,y:0,z:.82,rotY:-.42,shape:"box",w:.82,h:.56,d:.78,bodyColor:"#142340",ribbonColor:"#f0d49a",sheenColor:"#5688d6"},{x:3.48,y:.58,z:.8,rotY:-.15,shape:"hatbox",w:.46,h:.32,d:.46,bodyColor:"#441630",ribbonColor:"#f5dfad",sheenColor:"#c45288"},{x:2.88,y:0,z:1.25,rotY:.28,shape:"box",w:.58,h:.34,d:.54,bodyColor:"#bfb6ce",ribbonColor:"#d9b775",sheenColor:"#f5eefc"},{x:4.05,y:0,z:.08,rotY:-.7,shape:"box",w:.64,h:.7,d:.6,bodyColor:"#2b1944",ribbonColor:"#ebd098",sheenColor:"#986ae0"},{x:2.85,y:0,z:.05,rotY:-.2,shape:"box",w:.48,h:.3,d:.44,bodyColor:"#133d42",ribbonColor:"#f5b8d4",sheenColor:"#5eead4"},{x:1.85,y:0,z:-2.45,rotY:.48,shape:"box",w:.86,h:.6,d:.8,bodyColor:"#3f132c",ribbonColor:"#f2d99f",sheenColor:"#c44b86"},{x:1.82,y:.62,z:-2.42,rotY:.18,shape:"hatbox",w:.5,h:.36,d:.5,bodyColor:"#c2b9d1",ribbonColor:"#d4a668",sheenColor:"#f5eefc"},{x:2.68,y:0,z:-1.95,rotY:-.32,shape:"box",w:.62,h:.76,d:.6,bodyColor:"#113b40",ribbonColor:"#f0d8a8",sheenColor:"#52c8be"},{x:.92,y:0,z:-2.85,rotY:.75,shape:"hatbox",w:.66,h:.46,d:.66,bodyColor:"#1a2548",ribbonColor:"#f5c2dc",sheenColor:"#6b94e0"},{x:-1.35,y:0,z:-2.68,rotY:-.55,shape:"box",w:.74,h:.52,d:.68,bodyColor:"#2e1a4a",ribbonColor:"#f0d49a",sheenColor:"#9d6ee6"}].forEach(i=>this.buildGift(i,t))}buildGift(t,e){const i=new re;i.position.set(t.x,t.y,t.z),i.rotation.y=t.rotY;const n=new hs({color:new Q(t.bodyColor),emissive:new Q(t.bodyColor),emissiveIntensity:.12,roughness:.78,metalness:.03,sheen:.75,sheenRoughness:.52,sheenColor:new Q(t.sheenColor),envMap:e,envMapIntensity:.65,transparent:!0,opacity:0}),r=new hs({color:new Q(t.ribbonColor),emissive:new Q(t.ribbonColor),emissiveIntensity:.24,roughness:.2,metalness:.88,clearcoat:.65,clearcoatRoughness:.16,envMap:e,envMapIntensity:2.1,transparent:!0,opacity:0});this.materials.push(n,r);const o=Math.min(.11,t.h*.24),a=t.h-o*.55,l=Math.max(.045,Math.min(t.w,t.d)*.11);if(t.shape==="hatbox"){const p=t.w*.5,x=new W(new Ne(p,p,a,32),n);x.position.y=a*.5,i.add(x);const y=new W(new Ne(p+.022,p+.022,o,32),n);y.position.y=t.h-o*.5,i.add(y);const _=new W(new ee(p+.023,.008,10,36),r);_.rotation.x=Math.PI/2,_.position.y=t.h-o+.012,i.add(_);const S=new W(new Ge(t.w+.055,t.h+.014,l),r);S.position.y=t.h*.5;const T=new W(new Ge(l,t.h+.014,t.w+.055),r);T.position.y=t.h*.5,i.add(S,T)}else{const p=new W(new Ge(t.w,a,t.d),n);p.position.y=a*.5,i.add(p);const x=new W(new Ge(t.w+.036,o,t.d+.036),n);x.position.y=t.h-o*.5,i.add(x);const y=new W(new Ge(t.w+.048,t.h+.014,l),r);y.position.y=t.h*.5;const _=new W(new Ge(l,t.h+.014,t.d+.048),r);_.position.y=t.h*.5,i.add(y,_)}const c=new re;c.position.y=t.h+.01;const h=Math.max(.065,Math.min(t.w,t.d)*.14),u=new ee(h,l*.28,12,24);u.scale(1.25,.72,.65),[.25,Math.PI-.25,Math.PI*.5+.25,-Math.PI*.5-.25].forEach((p,x)=>{const y=new W(u,r),_=h*.85;y.position.set(Math.cos(p)*_,h*.45,Math.sin(p)*_),y.rotation.y=-p,y.rotation.z=x<2?.35:.28,c.add(y)});const f=new W(new ne(l*.52,14,14),r);f.position.y=l*.38,c.add(f);const v=new Ge(h*1.45,.008,l*.75),g=new W(v,r);g.position.set(h*.85,.012,h*.45),g.rotation.y=-.45;const m=new W(v,r);m.position.set(-h*.8,.012,h*.55),m.rotation.y=.55,c.add(g,m),i.add(c),this.group.add(i)}update(t,e,i){const n=qt.smoothstep(e,.7,.96)*(1-qt.smoothstep(i,0,.32));this.group.visible=n>.01,this.group.visible&&this.materials.forEach(r=>{r.opacity=n;const o=n<.985;r.transparent!==o&&(r.transparent=o,r.depthWrite=!o,r.needsUpdate=!0)})}}const gM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;   // 0 = dispersed stardust, 1 = crisp sculpted Santa & Reindeer (summon)
  uniform float uDissolve; // 0 = intact sculpture, 1 = poetic bottom-to-top aurora firefly ascension exit!
  uniform float uPose;     // 0 = idle, 1 = gallop up ribbon, 2 = joyful run/glide down ribbon
  uniform float uHandReach;// 0 = normal ride, 1 = Santa reaches arm forward to pluck / hand orb to Girl!

  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSeed;
  attribute float aPart;   // 0 = body/santa/antlers, 1..4 = reindeer legs, 5 = cape/hat/reins, 6 = Santa reaching right arm!
  attribute vec3 aPivot;   // local joint pivot for articulated leg/arm animation

  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    vec3 pos = position;
    float origY = pos.y;

    // 1. Articulated GPU Leg & Body Motion
    float runWeight = clamp(1.0 - abs(uPose - 1.0), 0.0, 1.0);
    float slideWeight = clamp(uPose - 1.0, 0.0, 1.0);

    if (aPart >= 0.5 && aPart <= 4.5) {
      float stride = uTime * 19.0;
      float phaseSign = (aPart < 1.5 || aPart > 3.5) ? 1.0 : -1.0;
      float runAngle = sin(stride) * 0.68 * phaseSign;
      float isFront = step(aPart, 2.5);
      float slideAngle = mix(0.62, -0.68, isFront);
      float idleAngle = sin(uTime * 2.4 + aPart * 1.3) * 0.05;

      float ang = idleAngle * (1.0 - max(runWeight, slideWeight))
                + runAngle * runWeight
                + slideAngle * slideWeight;

      vec3 rel = pos - aPivot;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s;
      pos.z = aPivot.z + rel.y * s + rel.z * c;
    } else if (aPart > 5.5) {
      float reach = clamp(uHandReach, 0.0, 1.0);
      vec3 rel = pos - aPivot;
      float ang = -reach * 0.65;
      float c = cos(ang);
      float s = sin(ang);
      pos.y = aPivot.y + rel.y * c - rel.z * s + reach * 0.04;
      pos.z = aPivot.z + rel.y * s + rel.z * c + reach * 0.14;
    } else if (aPart > 4.5) {
      float flutter = sin(uTime * 10.0 + aSeed * 12.0 - pos.z * 8.0) * (0.012 + 0.022 * max(runWeight, slideWeight));
      pos.x += flutter;
      pos.y += abs(flutter) * 0.5;
    }

    float gallopBob = abs(sin(uTime * 19.0)) * 0.055 * runWeight;
    pos.y += gallopBob;

    // 2. Magical Spiral Stardust Summon (uReveal: 0 -> 1)
    float rev = clamp(uReveal, 0.0, 1.0);
    float disperse = 1.0 - rev;
    float disperseSq = disperse * disperse;
    if (disperse > 0.001) {
      float swirlAng = disperse * (4.2 + aSeed * 3.5);
      float cs = cos(swirlAng);
      float sn = sin(swirlAng);
      vec2 xz = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
      float expand = 1.0 + disperseSq * (1.4 + aSeed * 1.1);
      pos.x = xz.x * expand + sin(aSeed * 25.0 + uTime * 3.0) * disperseSq * 0.35;
      pos.z = xz.y * expand + cos(aSeed * 19.0 + uTime * 2.6) * disperseSq * 0.35;
      pos.y += disperseSq * (0.45 + aSeed * 0.95);
    }

    // 3. POETIC FAIRY-TALE EXIT: Bottom-to-Top Aurora Firefly Ascension (uDissolve: 0 -> 1)!
    // Hooves unravel FIRST into golden embers; crown antlers & Santa's hat linger a half-beat longer before ascending!
    float dis = clamp(uDissolve, 0.0, 1.0);
    float pDis = 0.0;
    if (dis > 0.001) {
      float hNorm = clamp(origY / 1.25, 0.0, 1.0);
      float delay = hNorm * 0.38 + aSeed * 0.22;
      pDis = smoothstep(delay, min(0.99, delay + 0.44), dis);

      // Silky helical Arctic night breeze curling upward into a ribbon of fireflies!
      float p2 = pDis * pDis;
      float ribbonAng = pDis * (2.6 + aSeed * 2.8) + aSeed * 6.2831;
      float windSpread = pDis * (0.18 + aSeed * 0.48) + p2 * 0.55;
      pos.x += cos(ribbonAng) * windSpread + sin(uTime * 2.8 + aSeed * 14.0) * pDis * 0.14;
      pos.z += sin(ribbonAng) * windSpread * 0.72 - p2 * 0.42;
      pos.y += pDis * (0.55 + aSeed * 0.75) + p2 * (1.25 + aSeed * 1.15);
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(1.2, -mvPos.z);
    float twinkle = 0.84 + 0.16 * sin(uTime * 7.2 + aSeed * 31.4);
    // Released fireflies stay fine & airy (no additive white blowout!) so individual gold/cyan/rose sparks shimmer clearly!
    float fireflySwell = 1.0 + sin(pDis * 3.14159) * (0.18 + aSeed * 0.28);
    float exitShrink = 1.0 - smoothstep(0.55, 1.0, pDis) * 0.55;
    gl_PointSize = clamp(
      aSize * uPixelRatio * (34.0 / dist) * (0.75 + 0.25 * rev) * fireflySwell * exitShrink,
      1.35,
      8.0
    );

    // Color metamorphosis during poetic exit: sculpture tones -> airy champagne-gold, arctic-cyan & rose fireflies!
    vec3 magicTint = mix(vec3(1.0, 0.90, 0.62), vec3(0.45, 0.96, 0.92), fract(aSeed * 7.3));
    vec3 baseCol = mix(magicTint * 1.12, aColor * twinkle, smoothstep(0.15, 0.85, rev));
    vec3 fireflyPalette = (aSeed < 0.40)
      ? vec3(1.00, 0.88, 0.56)   // warm champagne-gold ember
      : (aSeed < 0.74)
      ? vec3(0.38, 0.95, 0.92)   // arctic aurora cyan firefly
      : vec3(0.98, 0.58, 0.84);  // dreamcore rose stardust
    float sparkleTwinkle = 0.65 + 0.35 * sin(uTime * 13.0 + aSeed * 40.0);
    vColor = mix(baseCol, fireflyPalette * (0.72 + 0.28 * sparkleTwinkle), smoothstep(0.05, 0.50, pDis));

    // Soften additive density smoothly as particles release so zero white clump ever forms!
    float densityThin = mix(1.0, 0.38, smoothstep(0.04, 0.32, pDis));
    float exitAlpha = (1.0 - smoothstep(0.36, 1.0, pDis)) * densityThin;
    vAlpha = smoothstep(0.0, 0.35, rev) * exitAlpha * (0.86 + 0.14 * twinkle);
    vBokeh = smoothstep(0.12, 0.60, pDis);
  }
`,vM=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBokeh;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;

    float core = exp(-d * d * 28.0);
    float halo = smoothstep(0.5, 0.05, d) * 0.34;
    // Delicate airy bokeh firefly dot + ultra-fine 4-point star glint!
    float softOrb = smoothstep(0.5, 0.14, d) * 0.42;
    float starGlint = (exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 4.8) + exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 4.8)) * 0.34;
    float shape = mix(core * 0.82 + halo, core * 0.72 + softOrb + starGlint, vBokeh);
    gl_FragColor = vec4(min(vColor * (0.88 + core * 0.28), vec3(1.08)), clamp(shape * vAlpha, 0.0, 0.88));
  }
`;function rs(s,t,e,i,n,r,o=0,a=0,l=0,c=0){s.positions.push(t,e,i),s.colors.push(n.r,n.g,n.b),s.sizes.push(r),s.seeds.push(Math.random()),s.parts.push(o),s.pivots.push(a,l,c)}function rn(s,t,e,i,n,r,o,a,l,c,h,u,d=0,f=[0,0,0],v=0){const g=new Q,m=Math.cos(v),p=Math.sin(v);for(let x=0;x<t;x++){const y=Math.random()*Math.PI*2,_=Math.acos(2*Math.random()-1),S=.84+Math.random()*.16,T=Math.sin(_)*Math.cos(y)*r*S,w=Math.cos(_)*o*S,A=Math.sin(_)*Math.sin(y)*a*S,M=w*m-A*p,b=w*p+A*m;g.copy(l).lerp(c,Math.random()),rs(s,e+T,i+M,n+b,g,h+Math.random()*(u-h),d,f[0],f[1],f[2])}}function qe(s,t,e,i,n,r,o,a,l,c=0,h=[0,0,0]){const u=new _a(t),d=new E,f=new E,v=new E,g=new E,m=new E(0,1,0),p=new Q;for(let x=0;x<e;x++){const y=Math.random();u.getPoint(y,d),u.getTangent(y,f).normalize(),Math.abs(f.dot(m))>.94?v.set(1,0,0).cross(f).normalize():v.copy(m).cross(f).normalize(),g.copy(f).cross(v).normalize();const _=qt.lerp(i,n,y)*(.76+Math.random()*.24),S=Math.random()*Math.PI*2,T=(v.x*Math.cos(S)+g.x*Math.sin(S))*_,w=(v.y*Math.cos(S)+g.y*Math.sin(S))*_,A=(v.z*Math.cos(S)+g.z*Math.sin(S))*_;p.copy(r).lerp(o,y),rs(s,d.x+T,d.y+w,d.z+A,p,a+Math.random()*(l-a),c,h[0],h[1],h[2])}}class _M{points;material;constructor(t){const e={positions:[],colors:[],sizes:[],seeds:[],parts:[],pivots:[]},i=new Q("#d89362"),n=new Q("#f0bc88"),r=new Q("#fae4cc"),o=new Q("#543528"),a=new Q("#ffe599"),l=new Q("#fff7d6"),c=new Q("#ff3868"),h=new Q("#eb2f52"),u=new Q("#b8193b"),d=new Q("#fff6f2"),f=new Q("#ffdcc8"),v=new Q("#2c2438"),g=new Q("#6ef5eb");qe(e,[new E(0,.43,-.28),new E(0,.4,-.1),new E(0,.43,.12),new E(0,.47,.25)],480,.135,.15,i,n,.85,1.35),rn(e,140,0,.34,.02,.11,.065,.23,r,n,.75,1.15),qe(e,[new E(0,.46,.2),new E(0,.6,.27),new E(0,.74,.32)],280,.11,.068,i,n,.82,1.32),rn(e,190,0,.78,.35,.082,.078,.105,n,i,.82,1.28),qe(e,[new E(0,.77,.39),new E(0,.74,.49),new E(0,.73,.54)],120,.062,.036,n,r,.75,1.15),rn(e,72,0,.74,.565,.036,.034,.034,c,new Q("#ff8aa6"),1.05,1.65),[-1,1].forEach(x=>{qe(e,[new E(x*.06,.83,.31),new E(x*.12,.89,.29),new E(x*.15,.92,.28)],48,.028,.01,i,r,.7,1.05)}),[-1,1].forEach(x=>{qe(e,[new E(x*.045,.84,.34),new E(x*.11,.96,.3),new E(x*.19,1.08,.26),new E(x*.23,1.2,.31)],150,.018,.008,a,l,.92,1.5),qe(e,[new E(x*.085,.92,.32),new E(x*.12,.99,.4),new E(x*.11,1.05,.44)],65,.013,.006,a,l,.85,1.35),qe(e,[new E(x*.15,1.02,.28),new E(x*.23,1.09,.35),new E(x*.26,1.15,.38)],65,.013,.006,a,l,.85,1.35),qe(e,[new E(x*.2,1.12,.28),new E(x*.27,1.21,.24)],48,.011,.006,a,l,.82,1.32)}),qe(e,[new E(0,.46,-.32),new E(0,.54,-.38),new E(0,.6,-.37)],68,.044,.022,i,d,.85,1.35),[{part:1,x:-.092,z:.18,isFront:!0},{part:2,x:.092,z:.18,isFront:!0},{part:3,x:-.095,z:-.22,isFront:!1},{part:4,x:.095,z:-.22,isFront:!1}].forEach(({part:x,x:y,z:_,isFront:S})=>{const T=[y,.36,_],w=S?[new E(y,.36,_),new E(y,.22,_+.02),new E(y,.08,_+.01),new E(y,.02,_+.03)]:[new E(y,.38,_),new E(y,.24,_-.04),new E(y,.1,_-.01),new E(y,.02,_+.01)];qe(e,w,145,.048,.02,i,n,.78,1.2,x,T),rn(e,28,y,.02,_+(S?.03:.01),.026,.022,.032,o,a,.78,1.15,x,T)}),rn(e,165,0,.45,-.03,.165,.1,.155,h,u,.85,1.3);for(let x=0;x<64;x++){const y=x/64*Math.PI*2;rs(e,Math.cos(y)*.168,.41+Math.sin(y*2)*.015,-.03+Math.sin(y)*.155,a,1.15)}for(let x=0;x<64;x++){const y=x/64*Math.PI*2,_=x%10===0;rs(e,Math.cos(y)*.115,.53+Math.sin(y)*.03,.24+Math.sin(y)*.105,_?l:h,_?1.75:1.05)}[-1,1].forEach(x=>{qe(e,[new E(x*.04,.73,.48),new E(x*.13,.68,.25),new E(x*.12,.76,.05)],52,.008,.008,a,g,.75,1.15,5)}),qe(e,[new E(0,.54,-.04),new E(0,.68,-.03),new E(0,.84,-.02)],380,.165,.115,u,h,.88,1.38),qe(e,[new E(0,.82,-.08),new E(0,.72,-.24),new E(0,.65,-.4)],220,.11,.18,h,u,.82,1.3,5);for(let x=0;x<84;x++){const y=x/84*Math.PI*2;rs(e,Math.cos(y)*.168,.545+(Math.random()-.5)*.025,-.04+Math.sin(y)*.158,d,1.22)}for(let x=0;x<56;x++){const y=x/56*Math.PI*2,_=Math.abs(y-Math.PI*.5)<.24;rs(e,Math.cos(y)*.148,.655,-.03+Math.sin(y)*.142,_?l:v,_?1.55:1.05)}qe(e,[new E(-.12,.8,-.02),new E(-.15,.75,.05),new E(-.12,.76,.11)],90,.045,.035,h,d,.82,1.2),qe(e,[new E(.12,.8,-.02),new E(.16,.88,.06),new E(.14,.94,.14)],110,.045,.036,h,d,.85,1.26,6,[.12,.8,-.02]),rn(e,130,0,.93,-.01,.092,.092,.09,f,new Q("#ffbca8"),.85,1.25),rn(e,190,0,.85,.055,.096,.105,.068,d,new Q("#eef6ff"),.92,1.38),[-1,1].forEach(x=>{rn(e,32,x*.042,.9,.082,.042,.02,.024,d,d,.85,1.2)});for(let x=0;x<84;x++){const y=x/84*Math.PI*2;rs(e,Math.cos(y)*.102,1+(Math.random()-.5)*.022,-.01+Math.sin(y)*.102,d,1.25)}qe(e,[new E(0,1.01,-.01),new E(0,1.13,-.04),new E(.02,1.21,-.13),new E(.04,1.18,-.22)],195,.098,.018,h,u,.85,1.32,5),rn(e,72,.04,1.17,-.24,.046,.046,.046,d,l,1,1.55,5);const p=new Qt;p.setAttribute("position",new Ut(e.positions,3)),p.setAttribute("aColor",new Ut(e.colors,3)),p.setAttribute("aSize",new Ut(e.sizes,1)),p.setAttribute("aSeed",new Ut(e.seeds,1)),p.setAttribute("aPart",new Ut(e.parts,1)),p.setAttribute("aPivot",new Ut(e.pivots,3)),this.material=new kt({vertexShader:gM,fragmentShader:vM,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uReveal:{value:0},uDissolve:{value:0},uPose:{value:0},uHandReach:{value:0}}}),this.points=new Ki(p,this.material),this.points.frustumCulled=!1,this.points.renderOrder=4}setPixelRatio(t){this.material.uniforms.uPixelRatio.value=t}setReveal(t){this.material.uniforms.uReveal.value=t}setDissolve(t){this.material.uniforms.uDissolve.value=t}setPose(t){this.material.uniforms.uPose.value=t}setHandReach(t){this.material.uniforms.uHandReach.value=t}update(t){this.material.uniforms.uTime.value=t}}const xM=`
  uniform float uPixelRatio;
  attribute float aFrac;
  attribute float aSize;
  varying float vFrac;
  void main() {
    vFrac = aFrac;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float dist = max(1.2, -mvPos.z);
    gl_PointSize = clamp(aSize * uPixelRatio * (44.0 / dist), 1.5, 14.0);
  }
`,yM=`
  uniform float uOpacity;
  uniform float uSliding;
  varying float vFrac;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float r = length(p);
    if (r > 0.5) discard;
    float core = exp(-r * r * 30.0);
    float fade = vFrac * vFrac;
    vec3 cGold = vec3(1.00, 0.90, 0.65);
    vec3 cCyan = vec3(0.45, 0.96, 0.92);
    vec3 cRose = vec3(1.00, 0.64, 0.86);
    vec3 col = mix(mix(cRose, cGold, vFrac), mix(cCyan, cGold, vFrac), uSliding);
    gl_FragColor = vec4(min(col * (0.95 + core * 0.7), vec3(1.6)), core * fade * uOpacity);
  }
`,zo=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,MM=`
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float core = exp(-r * r * 26.0) * 0.48;
    float halo = exp(-r * r * 5.2) * 0.28;
    float rayH = exp(-abs(p.y) * 30.0) * exp(-abs(p.x) * 3.0) * 0.52;
    float rayV = exp(-abs(p.x) * 30.0) * exp(-abs(p.y) * 3.0) * 0.52;
    float dr = (r - 0.58) * 20.0;
    float ring = exp(-(dr * dr)) * 0.42;
    vec3 col = mix(vec3(0.45, 0.95, 0.92), vec3(1.0, 0.88, 0.68), 0.5 + 0.5 * sin(uTime * 3.0 + r * 4.0));
    col = mix(col, vec3(1.0, 0.96, 0.99), clamp(core * 0.6, 0.0, 1.0));
    float lum = core + halo + rayH + rayV + ring;
    gl_FragColor = vec4(min(col * lum, vec3(1.05)), clamp(lum * smoothstep(1.0, 0.65, r) * uOpacity, 0.0, 0.82));
  }
`,bM=`
  uniform float uProgress;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    if (uOpacity <= 0.002) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;
    float r1 = 0.14 + uProgress * 0.78;
    float r2 = 0.06 + max(0.0, uProgress - 0.26) * 0.80;
    float d1 = (r - r1) * 28.0;
    float d2 = (r - r2) * 30.0;
    float ring1 = exp(-(d1 * d1)) * smoothstep(1.0, 0.14, uProgress);
    float ring2 = exp(-(d2 * d2)) * smoothstep(0.26, 0.38, uProgress) * smoothstep(1.0, 0.28, uProgress);
    vec3 col = mix(vec3(1.0, 0.88, 0.58), vec3(0.45, 0.94, 0.92), smoothstep(0.14, 0.85, r));
    float lum = ring1 * 0.62 + ring2 * 0.48;
    gl_FragColor = vec4(min(col * lum, vec3(0.76)), clamp(lum * uOpacity, 0.0, 0.78));
  }
`,SM=`
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`,wM=`
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vLocalPos;
  void main() {
    float ndotv = clamp(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndotv, 0.0001), 2.8);
    vec3 rimCol = mix(
      vec3(0.36, 0.92, 0.88),
      vec3(0.95, 0.56, 0.84),
      0.5 + 0.5 * sin(uTime * 1.8 + vLocalPos.y * 8.0)
    );
    // Clamped cleanly below bloom threshold -> razor-crisp crystal glass rim with ZERO light pollution!
    gl_FragColor = vec4(min(rimCol * 0.88, vec3(0.72)), clamp(fresnel * 0.76, 0.0, 0.78));
  }
`;function on(s,t,e,i){const a=s*Math.PI*2*5.5+t,l=3.45*Math.pow(Math.max(.04,1-s*.94),.92)+.22,c=-.22*(1-Math.abs(Math.sin(a*3.5)))*(1-s*.65),h=a-e,u=.62+s*(9.05-.55)+c;return i.set(Math.cos(h)*l,u,Math.sin(h)*l),i}function Pr(s,t,e,i,n=.58,r=14,o=10){const a=new _a(s),l=a.computeFrenetFrames(r,!1),c=[],h=[],u=new E,d=new E;for(let g=0;g<=r;g++){const m=g/r;a.getPointAt(m,u);const p=l.normals[g],x=l.binormals[g],y=m<.42?qt.lerp(t,e,Math.sin(m/.42*Math.PI*.5)):qt.lerp(e,i,Math.pow((m-.42)/.58,1.35));for(let _=0;_<=o;_++){const S=_/o*Math.PI*2,T=Math.cos(S)*y*1.28,w=Math.sin(S)*y*n;d.copy(u).addScaledVector(p,w).addScaledVector(x,T),c.push(d.x,d.y,d.z)}}const f=o+1;for(let g=0;g<r;g++)for(let m=0;m<o;m++){const p=g*f+m,x=(g+1)*f+m,y=(g+1)*f+(m+1),_=g*f+(m+1);h.push(p,x,_,x,y,_)}const v=new Qt;return v.setAttribute("position",new Ut(c,3)),v.setIndex(h),v.computeVertexNormals(),v}function Hu(s){const t=[];for(let i=0;i<=20;i++){const n=i/20,r=(n-.5)*Math.PI;let o=Math.cos(r)*s;const a=Math.sin(r)*s*.97;if(n<.42){const l=n/.42;o*=.85+.15*Math.sin(l*Math.PI*.5)}else n<.62&&(o*=1.02);t.push(new et(Math.max(.001,o),a))}return new Pn(t,32)}function ko(s,t,e,i,n){const r=new E().subVectors(t,s),o=r.length(),a=new Ne(e,i,o,14),l=new W(a,n);return l.position.copy(s).add(t).multiplyScalar(.5),l.quaternion.setFromUnitVectors(new E(0,-1,0),r.normalize()),l}function Vu(s,t,e,i,n){const r=e*.92,o=e*.34,a=t-e*.05;[-1,1].forEach(h=>{const u=new W(new ne(e*.15,12,10),n.skin);u.scale.set(.55,.92,.62),u.position.set(h*e*.94,t-e*.07,-e*.04),s.add(u)}),[-1,1].forEach(h=>{const u=h*o,d=new re;d.position.set(u,a,r),d.rotation.y=h*.24;const f=e*(i?.162:.142),v=new W(new ne(f,16,14),n.iris);v.scale.set(.92,1.12,.42),d.add(v);const g=new W(new ee(f*1.02,e*(i?.026:.02),8,16,Math.PI*.92),n.lash);if(g.rotation.z=.12,g.position.set(0,f*.14,f*.32),d.add(g),i){const _=new W(new Fn(e*.02,e*.07,6),n.lash);_.position.set(h*f*.98,f*.42,f*.22),_.rotation.z=-h*.85,d.add(_)}const m=new W(new ne(f*.32,10,10),n.catchlight);m.scale.set(1,1,.45),m.position.set(-f*.28,f*.34,f*.42),d.add(m);const p=new W(new ne(f*.16,8,8),n.catchlight);p.scale.set(1,1,.45),p.position.set(f*.24,-f*.3,f*.4),d.add(p);const x=new W(new ee(f*1.15,e*.016,6,14,Math.PI*.58),n.brow);x.rotation.z=Math.PI*.21,x.position.set(0,f*1.12,f*.12),d.add(x),s.add(d);const y=new W(new ne(e*(i?.15:.115),12,10),n.blush);y.scale.set(1.25,.65,.22),y.position.set(h*e*.54,t-e*.25,e*.82),y.rotation.y=h*.42,s.add(y)});const l=new W(new ne(e*.055,12,10),n.skin);l.scale.set(.95,.85,1.15),l.position.set(0,t-e*.17,e*.99),s.add(l);const c=new W(new ee(e*.15,e*.018,8,16,Math.PI*.72),n.lip);c.rotation.z=Math.PI+Math.PI*.14,c.position.set(0,t-e*.25,e*.935),s.add(c)}class TM{group=new re;coupleGroup=new re;boyGroup=new re;girlGroup=new re;girlOuterArm=new re;boyOuterArm=new re;coupleMaterials=[];catchlightMat;lanternGlowMat;clearingGlowMat;handHeartMat;handHeartPlane;whistleWaveMat;whistleWavePlane;coupleSpotLight;courierGroup=new re;particleCourier;carriedOrbGroup=new re;carriedOrbRimMat;carriedOrbCoreGem;carriedOrbGalaxy;carriedOrbBloomMat;carriedOrbPlane;trailPoints;trailPositions;trailMat;trailHistory=[];trailLen=58;isCoupleUnlocked=!1;isFetching=!1;coupleReveal=0;courierReveal=0;courierDissolve=0;courierPoseVal=0;santaHandReachVal=0;courierPose="idle";girlReceiveAmount=0;boyWhistleAmount=0;boyLookUpAmount=0;finalePointTarget=0;finalePointAmount=0;summonCourierPos=new E(1.42,.08,2.55);girlReceiveWorldPos=new E(.58,.88,2.96);santaLocalHandOffset=new E(.18,1.18,.24);tmpVecA=new E;tmpVecB=new E;tmpVecC=new E;tmpHandWorld=new E;constructor(t,e){const i=(X,it={})=>{const at=new hs({color:new Q(X),emissive:new Q(it.emissive??X),emissiveIntensity:it.emissiveIntensity??.14,roughness:it.roughness??.62,metalness:it.metalness??.04,sheen:it.sheen??.65,sheenRoughness:.48,sheenColor:new Q(it.sheenColor??"#fff0f6"),clearcoat:it.clearcoat??.12,envMap:t,envMapIntensity:.5,transparent:!0,opacity:0});return this.coupleMaterials.push(at),at};this.coupleGroup.position.set(0,.04,2.75),this.coupleGroup.visible=!1,this.group.add(this.coupleGroup);const n=i("#ecc4ae",{roughness:.52,emissive:"#784e3d",emissiveIntensity:.07,sheen:.25,clearcoat:.15}),r=i("#1a2342",{roughness:.12,emissive:"#0e1630",emissiveIntensity:.15,clearcoat:1}),o=i("#2a1c3b",{roughness:.12,emissive:"#1d1030",emissiveIntensity:.16,clearcoat:1}),a=i("#1b121c",{roughness:.42,emissive:"#100a12",emissiveIntensity:.06}),l=i("#ea8fa8",{roughness:.72,emissive:"#b55678",emissiveIntensity:.1}),c=i("#d46d7a",{roughness:.45,emissive:"#943c4a",emissiveIntensity:.1});this.catchlightMat=new ti({color:"#ffffff",transparent:!0,opacity:0});const h=i("#241a2e",{roughness:.46,emissive:"#171020",emissiveIntensity:.12,sheen:.85,sheenColor:"#8d7db5",clearcoat:.25}),u=i("#422733",{roughness:.44,emissive:"#26141e",emissiveIntensity:.13,sheen:.9,sheenColor:"#c88ba2",clearcoat:.28}),d=i("#182b56",{roughness:.74,emissive:"#101f42",emissiveIntensity:.19,sheenColor:"#6da0f5"}),f=i("#132245",{roughness:.68,emissive:"#0c1836",emissiveIntensity:.18,sheenColor:"#8eb5ff"}),v=i("#e3d7ce",{roughness:.8,emissive:"#75685e",emissiveIntensity:.1,sheenColor:"#fff5ec"}),g=i("#9e2046",{roughness:.8,emissive:"#6e1432",emissiveIntensity:.22,sheenColor:"#f7a4c6"}),m=i("#222638",{roughness:.72,emissive:"#141724",emissiveIntensity:.12}),p=i("#2c1d22",{roughness:.42,emissive:"#180f12",emissiveIntensity:.1,clearcoat:.35}),x=i("#c8b2ba",{roughness:.8,emissive:"#594850",emissiveIntensity:.06,sheenColor:"#f5cde0"}),y=i("#baa0ac",{roughness:.78,emissive:"#54424c",emissiveIntensity:.07,sheenColor:"#f5c2dc"}),_=i("#cf5e8c",{roughness:.72,emissive:"#7d2f50",emissiveIntensity:.14,sheenColor:"#ffbdd8"}),S=i("#d6c8ce",{roughness:.86,emissive:"#665a60",emissiveIntensity:.07,sheenColor:"#ffeef6"}),T=i("#6b2d47",{roughness:.56,emissive:"#42192b",emissiveIntensity:.15,sheenColor:"#e88eb2"}),w=i("#e5c47c",{roughness:.22,metalness:.86,emissive:"#8f6620",emissiveIntensity:.24,clearcoat:.7});this.boyGroup.position.set(-.29,0,0),this.boyGroup.rotation.y=.09,[-.075,.075].forEach(X=>{const it=new W(new Ne(.056,.048,.26,14),m);it.position.set(X,.27,0),this.boyGroup.add(it);const at=new W(new Ne(.05,.046,.14,14),p);at.position.set(X,.08,.005),this.boyGroup.add(at);const ct=new W(new ne(.052,14,12),p);ct.scale.set(.95,.65,1.45),ct.position.set(X,.035,.036),this.boyGroup.add(ct);const Rt=new W(new ee(.049,.014,8,16),v);Rt.rotation.x=Math.PI/2,Rt.position.set(X,.15,.005),this.boyGroup.add(Rt)});const A=[new et(.001,.3),new et(.225,.3),new et(.195,.48),new et(.155,.64),new et(.172,.8),new et(.162,.91),new et(.092,.96),new et(.001,.96)];this.boyGroup.add(new W(new Pn(A,28),d));const M=new W(new Ne(.072,.082,.09,18),v);M.position.y=.975;const b=new W(new Ne(.045,.052,.12,18),n);b.position.y=1.035,this.boyGroup.add(M,b),[-1,1].forEach(X=>{const it=new W(new Ge(.068,.21,.024),f);it.position.set(X*.062,.83,.148),it.rotation.z=X*.24,it.rotation.y=X*.28,this.boyGroup.add(it),[.54,.66,.77].forEach(at=>{const ct=new W(new ne(.017,10,10),w);ct.scale.set(1,1,.55),ct.position.set(X*.052,at,.168-(at-.54)*.04),this.boyGroup.add(ct)})});const R=new W(new ee(.158,.018,10,28),p);R.rotation.x=Math.PI/2,R.position.y=.63;const U=new W(new Ge(.056,.044,.02),w);U.position.set(0,.63,.168),this.boyGroup.add(R,U);const I=new W(new ee(.114,.04,14,28),g);I.rotation.x=Math.PI/2,I.position.y=.96;const V=new _a([new E(.075,.935,.125),new E(.095,.8,.168),new E(.115,.66,.162)]),k=new W(new Nc(V,14,.032,10,!1),g);k.scale.set(1.25,1,.52),this.boyGroup.add(I,k);const O=1.195,G=.168,B=new W(Hu(G),n);B.position.y=O,this.boyGroup.add(B),Vu(this.boyGroup,O,G,!1,{skin:n,iris:r,lash:a,catchlight:this.catchlightMat,blush:l,lip:c,brow:h});const J=new W(new ne(G*1.075,28,22,0,Math.PI*2,0,Math.PI*.62),h);J.scale.set(1.03,1.04,1.04),J.position.set(0,O+.018,-.02),J.rotation.x=-.3,this.boyGroup.add(J);const rt=new W(new ne(G*1.06,22,18),h);rt.scale.set(1.04,.94,.88),rt.position.set(0,O+.004,-.052),this.boyGroup.add(rt),[{pts:[[-.052,.148,.068],[.025,.132,.148],[.07,.068,.174],[.032,.025,.168]],r0:.03,rm:.038,r1:.007},{pts:[[-.042,.152,.058],[.062,.136,.134],[.124,.072,.144],[.106,.018,.145]],r0:.032,rm:.04,r1:.008},{pts:[[-.028,.156,.028],[.096,.14,.095],[.164,.062,.088],[.154,-.026,.08]],r0:.032,rm:.04,r1:.008},{pts:[[-.05,.146,.072],[-.018,.118,.16],[-.008,.052,.176]],r0:.024,rm:.028,r1:.006},{pts:[[-.058,.148,.062],[-.118,.124,.13],[-.142,.054,.14],[-.112,.014,.146]],r0:.03,rm:.038,r1:.007},{pts:[[-.062,.154,.026],[-.148,.126,.076],[-.174,.042,.068],[-.16,-.038,.062]],r0:.032,rm:.039,r1:.008},{pts:[[-.155,.035,.04],[-.164,-.045,.042],[-.145,-.105,.028]],r0:.024,rm:.024,r1:.006},{pts:[[.155,.035,.04],[.164,-.045,.042],[.145,-.105,.028]],r0:.024,rm:.024,r1:.006},{pts:[[-.095,.04,-.148],[-.102,-.08,-.152],[-.085,-.165,-.128]],r0:.034,rm:.036,r1:.009},{pts:[[0,.05,-.165],[0,-.08,-.168],[0,-.172,-.135]],r0:.038,rm:.04,r1:.01},{pts:[[.095,.04,-.148],[.102,-.08,-.152],[.085,-.165,-.128]],r0:.034,rm:.036,r1:.009}].forEach(({pts:X,r0:it,rm:at,r1:ct})=>{const Rt=X.map(([Bt,Lt,Jt])=>new E(Bt,O+Lt,Jt));this.boyGroup.add(new W(Pr(Rt,it,at,ct,.62,12,9),h))}),this.boyOuterArm.position.set(-.168,.885,.01);const Ct=ko(new E(0,0,0),new E(-.025,-.32,.025),.048,.042,d),Ht=new W(new ee(.044,.012,8,16),f);Ht.rotation.x=Math.PI/2,Ht.position.set(-.025,-.32,.025);const Y=new W(new ne(.044,12,12),g);Y.scale.set(.92,1.12,.88),Y.position.set(-.028,-.365,.032),this.boyOuterArm.add(Ct,Ht,Y),this.boyGroup.add(this.boyOuterArm);const K=new E(.158,.885,.01),mt=new E(.275,.545,.088),ot=ko(K,mt,.047,.04,d),bt=new W(new ee(.042,.011,8,16),f);bt.rotation.x=Math.PI/2,bt.position.copy(mt).add(new E(-.012,.028,-.008)),this.boyGroup.add(ot,bt),this.whistleWaveMat=new kt({vertexShader:zo,fragmentShader:bM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uProgress:{value:0},uOpacity:{value:0}}}),this.whistleWavePlane=new W(new ei(1.75,1.75),this.whistleWaveMat),this.whistleWavePlane.position.set(.22,O+.18,.28),this.whistleWavePlane.renderOrder=6,this.boyGroup.add(this.whistleWavePlane);const wt=new re;wt.position.set(-.34,0,.18);const St=new W(new Ne(.065,.078,.035,14),w);St.position.y=.018;const te=new W(new Fn(.072,.055,14),w);te.position.y=.165;const jt=new W(new ee(.042,.007,8,16,Math.PI),w);jt.position.y=.195,this.lanternGlowMat=new ti({color:"#ffe3a3",transparent:!0,opacity:0});const Gt=new W(new Ne(.046,.046,.11,14),this.lanternGlowMat);Gt.position.y=.088,wt.add(St,te,jt,Gt),this.boyGroup.add(wt),this.coupleGroup.add(this.boyGroup),this.girlGroup.position.set(.29,0,0),this.girlGroup.rotation.y=-.09,[-.068,.068].forEach(X=>{const it=new W(new Ne(.044,.038,.25,14),v);it.position.set(X,.24,0),this.girlGroup.add(it);const at=new W(new Ne(.044,.04,.13,14),T);at.position.set(X,.075,.004),this.girlGroup.add(at);const ct=new W(new ne(.045,14,12),T);ct.scale.set(.95,.65,1.42),ct.position.set(X,.032,.032),this.girlGroup.add(ct);const Rt=new W(new ee(.045,.015,8,16),S);Rt.rotation.x=Math.PI/2,Rt.position.set(X,.145,.004),this.girlGroup.add(Rt)});const L=[new et(.001,.26),new et(.275,.26),new et(.245,.4),new et(.185,.56),new et(.132,.68),new et(.148,.8),new et(.136,.89),new et(.078,.935),new et(.001,.935)];this.girlGroup.add(new W(new Pn(L,30),x));const ve=[new et(.068,.915),new et(.062,.955),new et(.056,.992),new et(.052,1.005),new et(.042,1.005)],Et=new W(new Pn(ve,22),v),Pt=new W(new ee(.054,.013,10,22),v);Pt.rotation.x=Math.PI/2,Pt.position.y=.998;const _t=new W(new ee(.062,.004,8,22),w);_t.rotation.x=Math.PI/2+.18,_t.position.set(0,.968,.006);const $t=new W(new ne(.014,12,10),w);$t.position.set(0,.956,.068);const Tt=new W(new Ne(.039,.044,.11,20),n);Tt.position.y=1.032,this.girlGroup.add(Et,Pt,_t,$t,Tt);const D=[new et(.078,.925),new et(.175,.84),new et(.215,.72)];this.girlGroup.add(new W(new Pn(D,28),y));const C=new W(new ee(.212,.02,10,28),S);C.rotation.x=Math.PI/2,C.position.y=.72,this.girlGroup.add(C);const H=new W(new ee(.095,.032,12,24),S);H.rotation.x=Math.PI/2,H.position.y=.932,this.girlGroup.add(H);const tt=new W(new ee(.272,.028,12,32),S);tt.rotation.x=Math.PI/2,tt.position.y=.265,this.girlGroup.add(tt);const st=new W(new ee(.136,.022,10,28),_);st.rotation.x=Math.PI/2,st.position.y=.675,this.girlGroup.add(st);const $=new re;$.position.set(.04,.675,.142),[-1,1].forEach(X=>{const it=new W(new ee(.028,.011,8,16),_);it.scale.set(1.25,.75,.7),it.position.set(X*.028,.004,.006),it.rotation.z=X*.22,$.add(it);const at=new W(new Ge(.022,.105,.008),_);at.position.set(X*.024,-.055,.005),at.rotation.z=-X*.22,$.add(at)}),$.add(new W(new ne(.018,10,10),w)),this.girlGroup.add($);const ut=1.155,ht=.162,yt=new W(Hu(ht),n);yt.position.y=ut,this.girlGroup.add(yt),Vu(this.girlGroup,ut,ht,!0,{skin:n,iris:o,lash:a,catchlight:this.catchlightMat,blush:l,lip:c,brow:u});const It=new W(new ne(ht*1.06,26,20,0,Math.PI*2,0,Math.PI*.62),u);It.position.set(0,ut+.022,-.018),It.rotation.x=-.26,this.girlGroup.add(It),[{pts:[[-.015,.152,.058],[-.09,.126,.136],[-.126,.056,.146],[-.132,.004,.134]],r0:.028,rm:.034,r1:.007},{pts:[[-.012,.154,.064],[-.058,.122,.154],[-.074,.046,.165]],r0:.025,rm:.031,r1:.006},{pts:[[-.004,.156,.068],[-.018,.12,.162],[-.022,.044,.172]],r0:.024,rm:.03,r1:.006},{pts:[[.008,.156,.068],[.024,.12,.162],[.026,.045,.172]],r0:.024,rm:.03,r1:.006},{pts:[[.015,.154,.062],[.064,.122,.152],[.08,.048,.162]],r0:.025,rm:.031,r1:.006},{pts:[[.018,.152,.054],[.096,.126,.134],[.128,.056,.144],[.134,.004,.132]],r0:.028,rm:.034,r1:.007}].forEach(({pts:X,r0:it,rm:at,r1:ct})=>{const Rt=X.map(([Bt,Lt,Jt])=>new E(Bt,ut+Lt,Jt));this.girlGroup.add(new W(Pr(Rt,it,at,ct,.52,12,9),u))}),[-1,1].forEach(X=>{const it=[new E(X*.135,ut+.075,.042),new E(X*.172,ut-.055,.062),new E(X*.162,ut-.195,.078),new E(X*.138,ut-.305,.092)];this.girlGroup.add(new W(Pr(it,.032,.036,.008,.58,14,10),u));const at=[new E(X*.148,ut+.045,-.015),new E(X*.188,ut-.105,-.01),new E(X*.196,ut-.255,.022),new E(X*.165,ut-.385,.045)];this.girlGroup.add(new W(Pr(at,.034,.04,.01,.6,14,10),u))}),[-.135,-.09,-.045,0,.045,.09,.135].forEach((X,it)=>{const at=(it%2===0?1:-1)*.02,ct=[new E(X*.92,ut+.065,-.098),new E(X*1.12,ut-.095,-.158+at*.5),new E(X*1.24,ut-.255,-.148-at),new E(X*1.32,ut-.405,-.182+at),new E(X*1.22,ut-.505,-.165)];this.girlGroup.add(new W(Pr(ct,.038,.048,.011,.62,16,10),u))});const dt=new re;dt.position.set(.03,ut+.142,-.016),dt.rotation.z=-.22,dt.rotation.x=-.1;const Ot=new W(new ee(.14,.021,10,26),_);Ot.rotation.x=Math.PI/2,Ot.position.y=-.015;const Nt=new W(new ne(.178,24,16),_);Nt.scale.set(1.08,.46,1.08),Nt.position.y=.022;const Mt=new W(new ne(.038,12,12),S);Mt.position.set(0,.11,0);const Zt=new W(new Zs(.025,0),w);Zt.scale.set(1,1,.45),Zt.position.set(.115,.015,.125),dt.add(Ot,Nt,Mt,Zt),this.girlGroup.add(dt);const Vt=new E(-.142,.84,.01),de=new E(-.275,.545,.088),N=ko(Vt,de,.042,.036,x),ft=new W(new ee(.039,.013,8,16),S);ft.rotation.x=Math.PI/2,ft.position.copy(de).add(new E(.012,.026,-.008)),this.girlGroup.add(N,ft),this.girlOuterArm.position.set(.148,.84,.01);const Z=ko(new E(0,0,0),new E(.03,-.29,.025),.042,.036,x),nt=new W(new ee(.039,.014,8,16),S);nt.rotation.x=Math.PI/2,nt.position.set(.03,-.29,.025);const xt=new W(new ne(.04,12,12),_);xt.scale.set(.92,1.1,.88),xt.position.set(.034,-.33,.03),this.girlOuterArm.add(Z,nt,xt),this.girlGroup.add(this.girlOuterArm),this.coupleGroup.add(this.girlGroup);const vt=new re;vt.position.set(0,.535,.092);const zt=new W(new ne(.044,14,12),g);zt.scale.set(1.12,.92,.92),zt.position.set(-.022,0,.005);const xe=new W(new ne(.041,14,12),_);xe.scale.set(1.1,.9,.92),xe.position.set(.022,-.004,.012),vt.add(zt,xe),this.coupleGroup.add(vt),this.handHeartMat=new kt({vertexShader:zo,fragmentShader:`
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float core = exp(-r * r * 18.0) * 0.52;
          float rayH = exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 3.5) * 0.35;
          float rayV = exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 3.5) * 0.35;
          float pulse = 0.72 + 0.28 * sin(uTime * 2.6);
          vec3 col = mix(vec3(1.0, 0.72, 0.86), vec3(1.0, 0.92, 0.72), core);
          float lum = (core + rayH + rayV) * pulse;
          gl_FragColor = vec4(col * lum, clamp(lum * uOpacity, 0.0, 0.65));
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1,blending:he,uniforms:{uOpacity:{value:0},uTime:{value:0}}}),this.handHeartPlane=new W(new ei(.42,.42),this.handHeartMat),this.handHeartPlane.position.set(0,.62,.14),this.handHeartPlane.renderOrder=4,this.coupleGroup.add(this.handHeartPlane),this.coupleSpotLight=new Md("#ffdca8",0,6.2,1.6),this.coupleSpotLight.position.set(0,2.35,2.25),this.coupleGroup.add(this.coupleSpotLight),this.clearingGlowMat=new kt({vertexShader:zo,fragmentShader:`
        uniform float uOpacity;
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          if (uOpacity <= 0.002) discard;
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          float pool = exp(-r * r * 4.5) * 0.24;
          float dr = (r - 0.72) * 26.0;
          float rim = exp(-(dr * dr)) * 0.20 * (0.85 + 0.15 * sin(uTime * 2.0));
          vec3 col = mix(vec3(1.0, 0.88, 0.68), vec3(0.56, 0.92, 0.94), smoothstep(0.3, 0.9, r));
          gl_FragColor = vec4(col * (pool + rim), clamp((pool + rim) * uOpacity, 0.0, 0.48));
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1,blending:he,uniforms:{uOpacity:{value:0},uTime:{value:0}}});const Ae=new W(new ei(3.2,3.2),this.clearingGlowMat);Ae.rotation.x=-Math.PI/2,Ae.position.set(0,.03,.02),Ae.renderOrder=1,this.coupleGroup.add(Ae),this.particleCourier=new _M(e),this.courierGroup.add(this.particleCourier.points),this.courierGroup.position.copy(this.summonCourierPos),this.courierGroup.scale.setScalar(1.22),this.courierGroup.visible=!1,this.group.add(this.courierGroup),this.carriedOrbGroup.visible=!1;const Kt=.142,si=new W(new ne(Kt,36,32),new hs({color:new Q("#d8f0ff"),emissive:new Q("#283c68"),emissiveIntensity:.14,roughness:.02,metalness:.04,ior:1.54,clearcoat:1,clearcoatRoughness:.02,iridescence:1,iridescenceIOR:1.42,envMap:t,envMapIntensity:1.8,transparent:!0,opacity:.22,depthWrite:!1}));si.renderOrder=4,this.carriedOrbGroup.add(si),this.carriedOrbRimMat=new kt({vertexShader:SM,fragmentShader:wM,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0}}});const Ei=new W(new ne(Kt+.003,32,28),this.carriedOrbRimMat);Ei.renderOrder=5,this.carriedOrbGroup.add(Ei);const pr=new Zs(.046,0);pr.scale(.82,1.38,.82);const mr=new hs({color:new Q("#c8f6ff"),emissive:new Q("#80d4f8"),emissiveIntensity:.44,roughness:.06,metalness:.22,clearcoat:1,iridescence:1,envMap:t,envMapIntensity:1.9});this.carriedOrbCoreGem=new W(pr,mr),this.carriedOrbGroup.add(this.carriedOrbCoreGem);const Oi=40,yn=new Float32Array(Oi*3),Hn=new Float32Array(Oi*3),no=new Q("#67e8f9"),bs=new Q("#f472b6"),so=new Q("#fde68a"),Ji=new Q;for(let X=0;X<Oi;X++){const it=.032+Math.random()*.078,at=Math.random()*Math.PI*2,ct=(Math.random()-.5)*.14;yn[X*3]=Math.cos(at)*it,yn[X*3+1]=ct,yn[X*3+2]=Math.sin(at)*it,Ji.copy(X%3===0?no:X%3===1?bs:so),Hn[X*3]=Ji.r,Hn[X*3+1]=Ji.g,Hn[X*3+2]=Ji.b}const Ss=new Qt;Ss.setAttribute("position",new At(yn,3)),Ss.setAttribute("color",new At(Hn,3)),this.carriedOrbGalaxy=new Ki(Ss,new gd({size:.02,vertexColors:!0,transparent:!0,opacity:.9,blending:he,depthWrite:!1})),this.carriedOrbGroup.add(this.carriedOrbGalaxy);const Hi=new Fc({color:new Q("#f2d69b"),metalness:.94,roughness:.16,envMap:t,envMapIntensity:2,emissive:new Q("#704e18"),emissiveIntensity:.3}),ro=new W(new ee(Kt+.006,.0036,8,42),Hi);ro.rotation.x=Math.PI/2;const gr=new W(new ee(Kt+.007,.0032,8,42),Hi);gr.rotation.y=Math.PI*.25,gr.rotation.x=.18;const vr=new W(new ee(Kt+.007,.0032,8,42),Hi);vr.rotation.y=-Math.PI*.25,vr.rotation.x=-.18;const _r=new W(new ee(.048,.008,10,24),Hi);_r.rotation.x=Math.PI/2,_r.position.y=Kt-.006;const oo=new W(new Ne(.024,.046,.042,14),Hi);oo.position.y=Kt+.014;const ao=new W(new ee(.017,.0045,8,18),Hi);ao.position.y=Kt+.044;const P=new W(new Fn(.032,.03,10),Hi);P.rotation.x=Math.PI,P.position.y=-.15;const F=new W(new Zs(.022,0),mr);F.scale.set(.75,1.55,.75),F.position.y=-.188,this.carriedOrbGroup.add(ro,gr,vr,_r,oo,ao,P,F),this.carriedOrbBloomMat=new kt({vertexShader:zo,fragmentShader:MM,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,blending:he,uniforms:{uOpacity:{value:0},uTime:{value:0}}}),this.carriedOrbPlane=new W(new ei(1.75,1.75),this.carriedOrbBloomMat),this.carriedOrbPlane.renderOrder=6,this.carriedOrbGroup.add(this.carriedOrbPlane),this.group.add(this.carriedOrbGroup),this.trailPositions=new Float32Array(this.trailLen*3);const q=new Float32Array(this.trailLen),j=new Float32Array(this.trailLen);for(let X=0;X<this.trailLen;X++){const it=X/(this.trailLen-1);q[X]=it,j[X]=.55+it*it*2.2,this.trailHistory.push(this.summonCourierPos.clone())}const z=new Qt;z.setAttribute("position",new At(this.trailPositions,3)),z.setAttribute("aFrac",new At(q,1)),z.setAttribute("aSize",new At(j,1)),this.trailMat=new kt({vertexShader:xM,fragmentShader:yM,transparent:!0,depthWrite:!1,blending:he,uniforms:{uPixelRatio:{value:e},uOpacity:{value:0},uSliding:{value:0}}}),this.trailPoints=new Ki(z,this.trailMat),this.trailPoints.frustumCulled=!1,this.trailPoints.renderOrder=4,this.trailPoints.visible=!1,this.group.add(this.trailPoints)}setPixelRatio(t){this.trailMat.uniforms.uPixelRatio.value=t,this.particleCourier.setPixelRatio(t)}getSantaHandWorldPos(t){return t.copy(this.santaLocalHandOffset),this.courierGroup.localToWorld(t),t}unlockCouple(){if(this.isCoupleUnlocked)return;this.isCoupleUnlocked=!0;const t={v:0};Ie.to(t,{v:1,duration:1.5,ease:"back.out(1.22)",onUpdate:()=>{this.coupleReveal=t.v}})}dispatchFetchOrb(t,e,i,n){if(this.isFetching)return;this.isFetching=!0,this.courierGroup.position.copy(this.summonCourierPos),this.courierGroup.lookAt(0,this.summonCourierPos.y,0),this.courierGroup.visible=!1,this.courierReveal=0,this.courierDissolve=0,this.particleCourier.setReveal(0),this.particleCourier.setDissolve(0),this.courierPoseVal=0,this.santaHandReachVal=0,this.trailPoints.visible=!1;for(let O=0;O<this.trailLen;O++)this.trailHistory[O].copy(this.summonCourierPos);const r=e(),o=i(),a=qt.clamp((r.y-.62)/8.5,.1,.9),l=on(a,0,o,new E),c=on(a,Math.PI,o,new E),h=l.distanceToSquared(r)<=c.distanceToSquared(r)?0:Math.PI,u=1.18,d=1.65+a*2.85,f=u+d,g=f+.5,m=1.5+a*2.35,p=g+m,y=p+.8,_=1.15,S=y+.84,T=.38,w=S+T,A=new E(1.16,.04,3.42),M=Ie.timeline(),b={v:0},R={v:0},U={p:0};M.call(()=>{this.courierPose="whistle",this.whistleWaveMat.uniforms.uOpacity.value=.92,this.whistleWaveMat.uniforms.uProgress.value=0,n.onBoyWhistle()},void 0,0),M.to(U,{p:1,duration:.96,ease:"power1.out",onUpdate:()=>{this.whistleWaveMat.uniforms.uProgress.value=U.p},onComplete:()=>{this.whistleWaveMat.uniforms.uOpacity.value=0}},.08),M.call(()=>{this.courierPose="summon",this.courierGroup.visible=!0,this.trailPoints.visible=!0,this.trailMat.uniforms.uSliding.value=0},void 0,.5),M.to(b,{v:1,duration:.64,ease:"power2.out",onUpdate:()=>{this.courierReveal=b.v}},.5);const I={p:0};M.call(()=>{this.courierPose="run_up"},void 0,u),M.to(this.trailMat.uniforms.uOpacity,{value:.85,duration:.32},u),M.to(I,{p:1,duration:d,ease:"none",onUpdate:()=>{const O=i();if(I.p<.09){const G=I.p/.09;on(.02,h,O,this.tmpVecA),this.courierGroup.position.lerpVectors(this.summonCourierPos,this.tmpVecA,G),this.courierGroup.position.y+=Math.sin(G*Math.PI)*.45,this.courierGroup.lookAt(this.tmpVecA.x,this.courierGroup.position.y,this.tmpVecA.z)}else if(I.p<.91){const G=(I.p-.09)/.82,B=qt.lerp(.02,a,G),J=Math.min(.98,B+.018);on(B,h,O,this.tmpVecA),on(J,h,O,this.tmpVecB),this.courierGroup.position.copy(this.tmpVecA);const rt=qt.clamp(this.tmpVecB.y-this.tmpVecA.y,-.14,.14);this.courierGroup.lookAt(this.tmpVecB.x,this.tmpVecA.y+rt,this.tmpVecB.z)}else{const G=(I.p-.91)/.09,B=e();on(a,h,O,this.tmpVecA),this.tmpVecC.copy(B),this.tmpVecC.y-=.78,this.courierGroup.position.lerpVectors(this.tmpVecA,this.tmpVecC,G),this.courierGroup.lookAt(B.x,this.courierGroup.position.y,B.z)}}},u),M.call(()=>{this.courierPose="pluck";const O=e();this.carriedOrbGroup.position.copy(O),this.carriedOrbGroup.scale.setScalar(1),this.carriedOrbGroup.visible=!0,this.carriedOrbBloomMat.uniforms.uOpacity.value=.32,n.onPlucked()},void 0,f+.08);const V={k:0};M.to(V,{k:1,duration:.36,ease:"power2.out",onUpdate:()=>{this.getSantaHandWorldPos(this.tmpHandWorld),this.carriedOrbGroup.position.lerp(this.tmpHandWorld,V.k)}},f+.1),M.to(this.carriedOrbBloomMat.uniforms.uOpacity,{value:0,duration:.24},f+.18);const k={p:0};M.call(()=>{this.courierPose="slide_down",this.trailMat.uniforms.uSliding.value=1},void 0,g),M.to(k,{p:1,duration:m,ease:"none",onUpdate:()=>{const O=i();if(k.p<.84){const G=k.p/.84,B=qt.lerp(a,.02,G),J=Math.max(0,B-.018);on(B,h,O,this.tmpVecA),on(J,h,O,this.tmpVecB),this.courierGroup.position.copy(this.tmpVecA);const rt=qt.clamp(this.tmpVecB.y-this.tmpVecA.y,-.14,.14);this.courierGroup.lookAt(this.tmpVecB.x,this.tmpVecA.y+rt,this.tmpVecB.z)}else{const G=(k.p-.84)/.16,B=1-Math.pow(1-G,2);on(.02,h,O,this.tmpVecA),this.courierGroup.position.lerpVectors(this.tmpVecA,A,B),this.courierGroup.position.y+=Math.sin(G*Math.PI)*.22*(1-G),this.courierGroup.lookAt(this.girlReceiveWorldPos.x,this.courierGroup.position.y,this.girlReceiveWorldPos.z),G>.65&&(this.courierPose="deliver")}this.getSantaHandWorldPos(this.carriedOrbGroup.position)}},g),M.call(()=>{this.courierPose="deliver",this.courierGroup.position.copy(A),this.courierGroup.lookAt(this.girlReceiveWorldPos.x,A.y,this.girlReceiveWorldPos.z),n.onDelivered()},void 0,p),M.to(this.trailMat.uniforms.uOpacity,{value:0,duration:.35},p-.08),M.to(this.carriedOrbGroup.position,{x:this.girlReceiveWorldPos.x,y:this.girlReceiveWorldPos.y+.04,z:this.girlReceiveWorldPos.z,duration:.56,ease:"power2.inOut"},p+.08),M.call(()=>{this.courierPose="dissolve"},void 0,y),M.to(R,{v:1,duration:_,ease:"power1.inOut",onUpdate:()=>{this.courierDissolve=R.v},onComplete:()=>{this.courierReveal=0,this.courierDissolve=0,this.courierGroup.visible=!1}},y),M.call(()=>{this.courierPose="bloom"},void 0,S),M.to(this.carriedOrbGroup.position,{x:.34,y:1.54,z:4.1,duration:T,ease:"power2.in"},S),M.to(this.carriedOrbGroup.scale,{x:2.35,y:2.35,z:2.35,duration:T,ease:"power2.in"},S),M.to(this.carriedOrbBloomMat.uniforms.uOpacity,{value:.82,duration:.26,ease:"power2.out"},S),M.call(()=>{this.carriedOrbGroup.visible=!1,this.carriedOrbBloomMat.uniforms.uOpacity.value=0,this.trailPoints.visible=!1,n.onOpenReady()},void 0,w)}enterFinaleBackViewPose(){if(!this.isCoupleUnlocked){this.isCoupleUnlocked=!0;const t={v:this.coupleReveal};Ie.to(t,{v:1,duration:1.2,ease:"power2.out",onUpdate:()=>{this.coupleReveal=t.v}})}Ie.to(this.coupleGroup.rotation,{y:Math.PI,duration:1.5,ease:"power2.inOut"})}setPointingAtMeteors(t){this.finalePointTarget=t?1:0}resetCoupleToFront(){this.finalePointTarget=0,Ie.to(this.coupleGroup.rotation,{y:0,duration:1.25,ease:"power2.inOut"})}finishDelivery(){this.isFetching=!1,this.courierPose="idle",this.courierReveal=0,this.courierDissolve=0,this.particleCourier.setReveal(0),this.particleCourier.setDissolve(0),this.courierGroup.visible=!1,this.carriedOrbGroup.visible=!1,this.trailPoints.visible=!1,this.whistleWaveMat.uniforms.uOpacity.value=0}update(t,e,i){const n=1-qt.smoothstep(i,.02,.34),r=this.coupleReveal*n;if(this.coupleGroup.visible=r>.01,this.coupleSpotLight.intensity=r*.62,this.lanternGlowMat.opacity=r*(.85+.15*Math.sin(t*3.6)),this.catchlightMat.opacity=r*.96,this.clearingGlowMat.uniforms.uOpacity.value=r,this.clearingGlowMat.uniforms.uTime.value=t,this.handHeartMat.uniforms.uOpacity.value=r*.72,this.handHeartMat.uniforms.uTime.value=t,this.handHeartPlane.lookAt(e.position),this.whistleWavePlane.lookAt(e.position),this.coupleGroup.visible){const a=.35+.65*Math.min(1,this.coupleReveal);this.coupleGroup.scale.setScalar(a*1.15),this.coupleMaterials.forEach(f=>{f.opacity=r;const v=r<.985;f.transparent!==v&&(f.transparent=v,f.depthWrite=!v,f.needsUpdate=!0)});const l=this.courierPose==="whistle"?1:0,c=this.courierPose==="deliver"||this.courierPose==="dissolve"||this.courierPose==="bloom"?1:0,h=this.courierPose==="run_up"||this.courierPose==="pluck"||this.courierPose==="slide_down"?1:0;this.boyWhistleAmount+=(l-this.boyWhistleAmount)*.36,this.girlReceiveAmount+=(c-this.girlReceiveAmount)*.14,this.boyLookUpAmount+=(h-this.boyLookUpAmount)*.12,this.finalePointAmount+=(this.finalePointTarget-this.finalePointAmount)*.07;const u=Math.sin(t*1.45)*.008;this.boyGroup.position.y=u,this.girlGroup.position.y=u;const d=this.finalePointAmount;this.boyOuterArm.rotation.x=-this.boyWhistleAmount*1.72-this.boyLookUpAmount*.48-d*2.22,this.boyOuterArm.rotation.z=-.04+this.boyWhistleAmount*.62-this.boyLookUpAmount*.12+d*.76,this.boyGroup.rotation.y=.09-this.boyWhistleAmount*.12+this.girlReceiveAmount*.2+d*.28,this.girlOuterArm.rotation.x=-this.girlReceiveAmount*1.08,this.girlOuterArm.rotation.z=.04+this.girlReceiveAmount*.16,this.girlGroup.rotation.y=-.09+this.girlReceiveAmount*.28+d*.24}const o=this.courierReveal*n;if(this.courierGroup.visible=o>.005&&this.courierDissolve<.998,this.courierGroup.visible){const a=this.courierPose==="run_up"?1:this.courierPose==="slide_down"?1.72:0,l=this.courierPose==="pluck"||this.courierPose==="deliver"?1:0,c=this.courierPose==="deliver"?.34:.18;this.courierPoseVal+=(a-this.courierPoseVal)*c,this.santaHandReachVal+=(l-this.santaHandReachVal)*.22,this.particleCourier.setReveal(o),this.particleCourier.setDissolve(this.courierDissolve),this.particleCourier.setPose(this.courierPoseVal),this.particleCourier.setHandReach(this.santaHandReachVal),this.particleCourier.update(t)}if(this.carriedOrbGroup.visible&&(this.carriedOrbRimMat.uniforms.uTime.value=t,this.carriedOrbCoreGem.rotation.y=t*2.2,this.carriedOrbCoreGem.rotation.x=Math.sin(t*1.4)*.4,this.carriedOrbGalaxy.rotation.y=-t*1.6,this.carriedOrbBloomMat.uniforms.uTime.value=t,this.carriedOrbPlane.lookAt(e.position)),this.trailPoints.visible){for(let a=0;a<this.trailLen-1;a++)this.trailHistory[a].copy(this.trailHistory[a+1]);this.trailHistory[this.trailLen-1].copy(this.courierGroup.position),this.trailHistory[this.trailLen-1].y+=.36;for(let a=0;a<this.trailLen;a++){const l=this.trailHistory[a];this.trailPositions[a*3]=l.x,this.trailPositions[a*3+1]=l.y,this.trailPositions[a*3+2]=l.z}this.trailPoints.geometry.getAttribute("position").needsUpdate=!0}}}const EM=`
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uHover;

  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float localVis = smoothstep(aDelay, min(0.99, aDelay + 0.36), uReveal);
    vec3 pos = position;
    // Whisper-gentle mountain air shimmer
    pos.y += sin(uTime * 1.4 + aPhase) * 0.08 * localVis;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float dist = max(8.0, -mvPos.z);
    float twinkle = 0.55 + 0.45 * sin(uTime * (2.2 + fract(aPhase) * 2.4) + aPhase * 12.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (92.0 / dist) * (1.0 + uHover * 0.32), 1.8, 12.0);

    vColor = aColor * (0.95 + twinkle * 0.45 + uHover * 0.28);
    vAlpha = localVis * (0.45 + 0.55 * twinkle);
  }
`,AM=`
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (vAlpha <= 0.004) discard;
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float core = exp(-d * d * 24.0);
    float crossRay = (exp(-abs(p.y) * 24.0) * exp(-abs(p.x) * 4.5) + exp(-abs(p.x) * 24.0) * exp(-abs(p.y) * 4.5)) * 0.42;
    float shape = core * 0.88 + crossRay;
    gl_FragColor = vec4(min(vColor * (0.95 + core * 0.4), vec3(1.45)), clamp(shape * vAlpha, 0.0, 0.96));
  }
`,CM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,PM=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uHover;
  varying vec2 vUv;

  void main() {
    if (uReveal <= 0.005) discard;
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float pulse = 0.78 + 0.22 * sin(uTime * 2.1);
    float core = exp(-r * r * 18.0) * 0.72;
    float rayH = exp(-abs(p.y) * 28.0) * exp(-abs(p.x) * 2.6) * (0.58 + uHover * 0.35);
    float rayV = exp(-abs(p.x) * 28.0) * exp(-abs(p.y) * 2.6) * (0.58 + uHover * 0.35);

    // Delicate breathing interactive sonar ring inviting a click!
    float ringPhase = fract(uTime * 0.42);
    float rRing = 0.22 + ringPhase * 0.68;
    float dr = (r - rRing) * 24.0;
    float ring = exp(-(dr * dr)) * (1.0 - smoothstep(0.45, 1.0, ringPhase)) * (0.42 + uHover * 0.42);

    vec3 col = mix(vec3(1.0, 0.90, 0.68), vec3(0.98, 0.64, 0.86), smoothstep(0.12, 0.82, r));
    col = mix(col, vec3(0.55, 0.95, 0.92), uHover * 0.35);
    float lum = (core + rayH + rayV + ring) * pulse;
    gl_FragColor = vec4(min(col * lum, vec3(1.25)), clamp(lum * uReveal, 0.0, 0.88));
  }
`;class RM{group=new re;hitTarget;beaconWorldPos=new E(-15,3.65,-33.2);motesMat;haloMat;haloPlane;reveal=0;hoverAmount=0;isInteractive=!1;constructor(t){const e=new Fn(12.5,5.2,7);e.scale(1.35,1,.65);const i=new ti({color:new Q("#070b1a"),transparent:!0,opacity:.92,depthWrite:!0}),n=new W(e,i);n.position.set(-15.2,2.1,-35.8),n.rotation.y=.45,this.group.add(n);const r=new Fn(9.5,3.5,6);r.scale(1.5,1,.6);const o=new W(r,i);o.position.set(-22.5,1.35,-37.2),o.rotation.y=-.3,this.group.add(o);const a=130,l=new Float32Array(a*3),c=new Float32Array(a*3),h=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a),f=new Q("#ffe8a6"),v=new Q("#fff4e4"),g=new Q("#ffb0d8"),m=new Q("#7cf5eb"),p=new Q;for(let _=0;_<a;_++){const S=Math.pow(Math.random(),1.35),T=Math.random()*Math.PI*2,w=S*4.8,A=(Math.random()-.52)*2.4*(1-S*.35);l[_*3]=this.beaconWorldPos.x+Math.cos(T)*w,l[_*3+1]=Math.max(1.25,this.beaconWorldPos.y+A-S*.85),l[_*3+2]=this.beaconWorldPos.z+Math.sin(T)*(w*.35);const M=Math.random();M<.48?p.copy(f):M<.72?p.copy(v):M<.88?p.copy(g):p.copy(m),c[_*3]=p.r,c[_*3+1]=p.g,c[_*3+2]=p.b,h[_]=_<18?2.4+Math.random()*1.8:.95+Math.random()*1.45,u[_]=Math.random()*Math.PI*2,d[_]=S*.58+Math.random()*.14}const x=new Qt;x.setAttribute("position",new At(l,3)),x.setAttribute("aColor",new At(c,3)),x.setAttribute("aSize",new At(h,1)),x.setAttribute("aPhase",new At(u,1)),x.setAttribute("aDelay",new At(d,1)),this.motesMat=new kt({vertexShader:EM,fragmentShader:AM,transparent:!0,depthWrite:!1,blending:he,uniforms:{uTime:{value:0},uPixelRatio:{value:t},uReveal:{value:0},uHover:{value:0}}});const y=new Ki(x,this.motesMat);y.frustumCulled=!1,y.renderOrder=3,this.group.add(y),this.haloMat=new kt({vertexShader:CM,fragmentShader:PM,transparent:!0,depthWrite:!1,side:Pe,blending:he,uniforms:{uTime:{value:0},uReveal:{value:0},uHover:{value:0}}}),this.haloPlane=new W(new ei(5.8,5.8),this.haloMat),this.haloPlane.position.copy(this.beaconWorldPos),this.haloPlane.renderOrder=4,this.group.add(this.haloPlane),this.hitTarget=new W(new ne(4.4,14,14),new ti({visible:!1})),this.hitTarget.position.copy(this.beaconWorldPos),this.group.add(this.hitTarget)}setPixelRatio(t){this.motesMat.uniforms.uPixelRatio.value=t}ignite(){this.isInteractive=!0;const t={v:this.reveal};Ie.to(t,{v:1,duration:2.4,ease:"power2.out",onUpdate:()=>{this.reveal=t.v}})}getScreenPosition(t){if(!this.isInteractive||this.reveal<.25)return null;const e=this.beaconWorldPos.clone().project(t);return e.z>1?null:{x:(e.x*.5+.5)*window.innerWidth,y:(-e.y*.5+.5)*window.innerHeight}}update(t,e,i){this.hoverAmount+=((i&&this.isInteractive?1:0)-this.hoverAmount)*.14,this.motesMat.uniforms.uTime.value=t,this.motesMat.uniforms.uReveal.value=this.reveal,this.motesMat.uniforms.uHover.value=this.hoverAmount,this.haloMat.uniforms.uTime.value=t,this.haloMat.uniforms.uReveal.value=this.reveal,this.haloMat.uniforms.uHover.value=this.hoverAmount,this.haloPlane.lookAt(e.position)}}class DM{constructor(t,e,i,n){this.canvas=t,this.audioEngine=i,this.callbacks=n;const r=window.innerWidth,o=window.innerHeight,a=Math.min(window.devicePixelRatio,this.isMobileDevice?1.25:1.5);this.renderer=new Mx({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(r,o),this.renderer.setPixelRatio(a),this.renderer.toneMapping=Zu,this.renderer.toneMappingExposure=1.02,this.scene=new Dc,this.scene.fog=new Rc("#04050e",.008);const l=new U0("#b8c8f8",.72),c=new Io("#fff4f9",2.4);c.position.set(10,16,40);const h=new Io("#67e8f9",1.25);h.position.set(-12,12,14);const u=new Io("#f472b6",1.85);u.position.set(-10,-8,34);const d=new Io("#ffd6ee",1.65);d.position.set(12,-6,16);const f=new Md("#ffe8b5",2.6,16,1.4);f.position.set(0,3.6,4.8),this.scene.add(l,c,h,u,d,f);const v=this.getPortraitMetrics();this.camera=new vi(46+v.fovBoost*.75,r/o,.1,240),this.camera.position.set(0,5.2,35.6+v.pull*1.15),this.controls=new Sx(this.camera,this.canvas),this.controls.enableDamping=!0,this.controls.dampingFactor=.055,this.controls.enablePan=!1,this.controls.minDistance=6,this.controls.maxDistance=36+v.pull*1.5,this.controls.minPolarAngle=.35,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.set(0,5.2,22),this.controls.enabled=!1,this.composer=new kx(this.renderer),this.composer.addPass(new Gx(this.scene,this.camera));const g=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          vec4 texel = texture2D(tDiffuse, vUv);
          vec3 c = texel.rgb;
          vec3 safe = vec3(
            (c.r >= 0.0 && c.r <= 32.0) ? c.r : 0.0,
            (c.g >= 0.0 && c.g <= 32.0) ? c.g : 0.0,
            (c.b >= 0.0 && c.b <= 32.0) ? c.b : 0.0
          );
          gl_FragColor = vec4(safe, clamp(texel.a, 0.0, 1.0));
        }
      `});this.composer.addPass(g),this.bloomPass=new or(new et(r,o),.34,.58,.74),this.composer.addPass(this.bloomPass);const m=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec2 vUv;
        void main() {
          vec4 texel = texture2D(tDiffuse, vUv);
          vec3 col = max(texel.rgb, vec3(0.0));
          vec2 uvCentered = vUv - 0.5;
          float vig = 1.0 - dot(uvCentered, uvCentered) * 0.46;
          col *= clamp(vig, 0.72, 1.0);
          col = mix(col, smoothstep(0.0, 1.0, col), 0.10);
          gl_FragColor = vec4(col, texel.a);
        }
      `});this.composer.addPass(m);const p=V1(this.renderer);this.auroraSky=new h1,this.auroraSky.mesh.renderOrder=0,this.scene.add(this.auroraSky.mesh),this.snowEnv=new m1(a),this.snowEnv.group.renderOrder=0,this.scene.add(this.snowEnv.group),this.meteorShower=new H1(24),this.meteorShower.setWindowScenicMode(!1),this.meteorShower.group.renderOrder=0,this.scene.add(this.meteorShower.group),this.portal=new eM(a,p),this.scene.add(this.portal.group),this.radialCurtain=new pM(a),this.scene.add(this.radialCurtain.group),this.treeSystem=new P1(a),this.treeSystem.group.traverse(x=>{x.renderOrder=2}),this.scene.add(this.treeSystem.group),this.giftCluster=new mM(p),this.giftCluster.group.traverse(x=>{x.renderOrder=2}),this.scene.add(this.giftCluster.group),this.fairytaleCourier=new TM(p,a),this.scene.add(this.fairytaleCourier.group),this.distantMountain=new RM(a),this.scene.add(this.distantMountain.group),this.memoryOrbs=new z1(e,this.renderer,a),this.scene.add(this.memoryOrbs.group),this.isMobileDevice&&(this.treeSystem.northStarHitTarget.scale.multiplyScalar(1.45),this.distantMountain.hitTarget.scale.multiplyScalar(1.45),this.memoryOrbs.hitMeshes.forEach(x=>x.scale.multiplyScalar(1.38))),this.controls.update(),this.renderer.compile(this.scene,this.camera),this.composer.render(),this.bindEvents(),this.animate()}renderer;scene;camera;composer;bloomPass;controls;auroraSky;snowEnv;portal;radialCurtain;giftCluster;fairytaleCourier;distantMountain;treeSystem;memoryOrbs;meteorShower;raycaster=new F0;pointer=new et(-99,-99);pointerDownPos={x:0,y:0};clock=new bd;rafId=0;state={reveal:.98,windowView:1,roseIntro:1,groundAlpha:0,growTime:0,giftMorph:0,heartMorph:0,lidOpen:0,camRoll:0};interactionStage="stargate";morphStage="tree";isMorphing=!1;isModalOpen=!1;hasReturnedFromHeartOnce=!1;hoveredOrbId=null;isNorthStarHovered=!1;isGiftBoxHovered=!1;isMountainHovered=!1;isStargateHovered=!1;gateParallaxTarget={x:0,y:0};gateParallaxCur={x:0,y:0};savedCameraPos=new E(0,5.05,16.2);savedTarget=new E(0,4.35,0);isMobileDevice=window.matchMedia("(pointer: coarse)").matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||Math.min(window.innerWidth,window.innerHeight)<640;getPortraitMetrics(){const t=window.innerWidth/Math.max(1,window.innerHeight);if(t>=.92)return{pull:0,fovBoost:0};const e=qt.clamp((.92-t)/.48,0,1);return{pull:e*6.8,fovBoost:e*9}}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("pointermove",this.handleGlobalPointerMove),this.canvas.addEventListener("pointerdown",this.handlePointerDown),this.canvas.addEventListener("pointerup",this.handlePointerUp)}handleResize=()=>{const t=window.innerWidth,e=window.innerHeight,i=Math.min(window.devicePixelRatio,this.isMobileDevice?1.25:1.5),n=this.getPortraitMetrics();this.camera.aspect=t/e,this.interactionStage==="explore"?this.camera.fov=42+n.fovBoost:this.interactionStage==="stargate"&&(this.camera.fov=46+n.fovBoost*.75),this.controls.maxDistance=36+n.pull*1.5,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.renderer.setPixelRatio(i),this.composer.setSize(t,e),this.bloomPass.setSize(t,e),this.snowEnv.setPixelRatio(i),this.portal.setPixelRatio(i),this.radialCurtain.setPixelRatio(i),this.radialCurtain.setAspect(t/Math.max(1,e)),this.treeSystem.setPixelRatio(i),this.memoryOrbs.setPixelRatio(i),this.fairytaleCourier.setPixelRatio(i),this.distantMountain.setPixelRatio(i)};updatePointer(t){const e=this.canvas.getBoundingClientRect();this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1}handleGlobalPointerMove=t=>{if(this.updatePointer(t),this.interactionStage==="stargate"){this.gateParallaxTarget.x=(t.clientX/window.innerWidth-.5)*2,this.gateParallaxTarget.y=(t.clientY/window.innerHeight-.5)*2,this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObject(this.portal.hitTarget,!1);this.isStargateHovered=e.length>0,this.canvas.style.cursor=this.isStargateHovered?"pointer":"default";return}if(this.isModalOpen||this.fairytaleCourier.isFetching||this.interactionStage!=="explore"){this.canvas.style.cursor="default",this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isMountainHovered&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null)),this.isNorthStarHovered=!1;return}if(this.raycaster.setFromCamera(this.pointer,this.camera),this.morphStage==="tree"){this.isGiftBoxHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.northStarHitTarget,!1);this.isNorthStarHovered=e.length>0;const i=this.raycaster.intersectObjects(this.memoryOrbs.hitMeshes,!1),n=i.length>0?i[0].object.userData.memoryId:null;if(this.hoveredOrbId=n,n!==null){const r=this.memoryOrbs.getNodeById(n),o=this.memoryOrbs.getOrbScreenPosition(n,this.camera);this.callbacks.onMemoryOrbHover(r?r.item:null,o)}else this.callbacks.onMemoryOrbHover(null,null);if(this.distantMountain.isInteractive&&n===null){const r=this.raycaster.intersectObject(this.distantMountain.hitTarget,!1);this.isMountainHovered=r.length>0,this.callbacks.onMountainBeaconHover(this.isMountainHovered?this.distantMountain.getScreenPosition(this.camera):null)}else this.isMountainHovered&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null));this.canvas.style.cursor=this.hoveredOrbId!==null||this.isNorthStarHovered||this.isMountainHovered?"pointer":"grab"}else if(this.morphStage==="giftbox"){this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isNorthStarHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.giftBoxHitTarget,!1);this.isGiftBoxHovered=!this.isMorphing&&e.length>0,this.canvas.style.cursor=this.isGiftBoxHovered?"pointer":"grab"}else{this.hoveredOrbId!==null&&(this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null)),this.isNorthStarHovered=!1,this.isGiftBoxHovered=!1;const e=this.raycaster.intersectObject(this.treeSystem.heartHitTarget,!1);this.canvas.style.cursor=!this.isMorphing&&e.length>0?"pointer":"grab"}};handlePointerDown=t=>{this.pointerDownPos={x:t.clientX,y:t.clientY}};handlePointerUp=t=>{if(this.isModalOpen||this.fairytaleCourier.isFetching)return;const e=t.clientX-this.pointerDownPos.x,i=t.clientY-this.pointerDownPos.y,n=t.pointerType==="touch"?16:8;if(!(Math.hypot(e,i)>n)){if(this.updatePointer(t),this.raycaster.setFromCamera(this.pointer,this.camera),this.interactionStage==="stargate"){this.raycaster.intersectObject(this.portal.hitTarget,!1).length>0&&this.activateStargateOneTake();return}if(this.interactionStage==="explore"&&this.morphStage==="tree"){if(this.raycaster.intersectObject(this.treeSystem.northStarHitTarget,!1).length>0){this.callbacks.onNorthStarClick();return}const o=this.raycaster.intersectObjects(this.memoryOrbs.hitMeshes,!1);if(o.length>0){const a=o[0].object.userData.memoryId,l=this.memoryOrbs.getNodeById(a);l&&(this.callbacks.onMemoryOrbHover(null,null),this.callbacks.onMemoryOrbClick(l.item));return}this.distantMountain.isInteractive&&this.raycaster.intersectObject(this.distantMountain.hitTarget,!1).length>0&&(this.isMountainHovered=!1,this.callbacks.onMountainBeaconHover(null),this.callbacks.onMountainBeaconClick())}else this.interactionStage==="explore"&&this.morphStage==="giftbox"&&!this.isMorphing?this.raycaster.intersectObject(this.treeSystem.giftBoxHitTarget,!1).length>0&&this.callbacks.onGiftBoxClick():this.interactionStage==="explore"&&this.morphStage==="heart"&&!this.isMorphing&&this.raycaster.intersectObject(this.treeSystem.heartHitTarget,!1).length>0&&this.callbacks.onGiftBoxClick()}};activateStargateOneTake(){if(this.interactionStage!=="stargate")return;this.interactionStage="transiting",this.canvas.style.cursor="default",this.callbacks.onStargateActivate();const t=this.portal.state,e=this.radialCurtain.state,i=Ie.timeline();i.to(t,{coreOpacity:0,duration:.48,ease:"power2.in"},.06),i.to(t,{energy:1,duration:1,ease:"power2.inOut"},0),i.to(t,{alignFlat:1,duration:.95,ease:"power2.inOut"},.05),i.to(t,{expand:1.18,duration:1.3,ease:"power2.in"},.08),i.to(t,{opacity:0,duration:.5,ease:"power2.in"},.88),i.to(this.camera.position,{x:0,y:5,z:14.2,duration:1.35,ease:"power2.inOut"},0),i.to(this.controls.target,{x:0,y:4.9,z:0,duration:1.3,ease:"power2.inOut"},0),i.to(this.state,{camRoll:-.065,duration:1.15,ease:"power2.inOut"},.18),i.to(this.state,{camRoll:0,duration:1.8,ease:"power2.out"},1.45);const n=this.getPortraitMetrics(),r={fov:this.camera.fov};i.to(r,{fov:58+n.fovBoost*.5,duration:1.25,ease:"power2.inOut",onUpdate:()=>{this.camera.fov=r.fov,this.camera.updateProjectionMatrix()}},.12),i.to(r,{fov:42+n.fovBoost,duration:2.6,ease:"power2.out",onUpdate:()=>{this.camera.fov=r.fov,this.camera.updateProjectionMatrix()}},1.45),i.call(()=>this.callbacks.onStargateAlign(),void 0,.95),i.call(()=>this.callbacks.onWormholeLaunch(),void 0,1.25),i.to(e,{curtainIntensity:.94,duration:.56,ease:"power2.out"},.88),i.to(e,{curtainIntensity:0,duration:1.65,ease:"power2.inOut"},2.48),i.to(e,{bokehOpacity:.96,duration:.42,ease:"power2.out"},.95),i.to(e,{bokehProgress:1,duration:3.3,ease:"power1.inOut"},.95),i.to(e,{bokehOpacity:0,duration:.95,ease:"power2.inOut"},3.35),i.to(this.camera.position,{x:0,y:5.15,z:18.6,duration:1.5,ease:"power2.out"},1.38),i.to(e,{auroraShift:1,duration:1.7,ease:"power2.inOut"},2.15),i.to(this.state,{roseIntro:0,duration:1.85,ease:"power2.inOut"},2.05),i.to(this.bloomPass,{strength:.36,radius:.6,threshold:.74,duration:.55,ease:"power2.out"},1),i.to(this.bloomPass,{strength:.32,radius:.56,threshold:.74,duration:1.85,ease:"power2.inOut"},2.35),i.to(this.state,{windowView:0,groundAlpha:1,duration:2,ease:"power2.inOut"},2),i.to(this.camera.position,{x:0,y:5.05,z:16.2+n.pull,duration:2.45,ease:"power2.inOut"},2.9),i.to(this.controls.target,{x:0,y:4.35,z:0,duration:2.45,ease:"power2.inOut"},2.9);let o=!1;i.to(this.state,{growTime:1,duration:3.6,ease:"power1.inOut",onUpdate:()=>{!o&&this.state.growTime>=.64&&(o=!0,this.callbacks.onGrowthStarIgnite())},onComplete:()=>{this.interactionStage="explore",this.controls.enabled=!0,this.callbacks.onExploreReady()}},1.85)}advanceMorphStage(){if(this.interactionStage!=="explore"||this.isMorphing||this.fairytaleCourier.isFetching)return this.morphStage;if(this.isMorphing=!0,this.hoveredOrbId=null,this.isGiftBoxHovered=!1,this.callbacks.onMemoryOrbHover(null,null),this.morphStage==="tree"){this.morphStage="giftbox",this.treeSystem.setMorphDirection(1),this.state.lidOpen=0;const n=Math.atan2(this.camera.position.x,this.camera.position.z)-.58,r=this.treeSystem.group.rotation.y,o=Math.atan2(Math.sin(n-r),Math.cos(n-r)),a=Ie.timeline({onComplete:()=>{this.isMorphing=!1,this.callbacks.onGiftFormed()}});return a.to(this.treeSystem.group.rotation,{y:r+o,duration:1.95,ease:"power3.inOut"},0),a.to(this.state,{giftMorph:1,heartMorph:0,lidOpen:0,duration:1.95,ease:"power3.inOut"},0),a.to(this.controls.target,{x:0,y:3.45,z:0,duration:1.85,ease:"power3.inOut"},0),this.morphStage}if(this.morphStage==="giftbox"){this.morphStage="heart",this.treeSystem.setMorphDirection(1);const i=Math.atan2(this.camera.position.x,this.camera.position.z),n=this.treeSystem.group.rotation.y,r=Math.atan2(Math.sin(i-n),Math.cos(i-n));let o=!1;const a=Ie.timeline({onComplete:()=>{this.isMorphing=!1}});return a.to(this.state,{lidOpen:1,duration:.95,ease:"power2.out"},0),a.to(this.treeSystem.group.rotation,{y:n+r,duration:2.15,ease:"power2.inOut"},.35),a.to(this.state,{heartMorph:1,duration:2.1,ease:"power2.out",onUpdate:()=>{!o&&this.state.heartMorph>=.88&&(o=!0,this.callbacks.onHeartFormed())}},.48),a.to(this.controls.target,{x:0,y:4.3,z:0,duration:2,ease:"power2.out"},.4),this.morphStage}this.morphStage="tree",this.treeSystem.setMorphDirection(-1);const t=Ie.timeline({onComplete:()=>{this.state.lidOpen=0,this.isMorphing=!1,this.hasReturnedFromHeartOnce||(this.hasReturnedFromHeartOnce=!0,this.fairytaleCourier.unlockCouple(),this.callbacks.onCoupleArrived())}}),e=this.getPortraitMetrics();return t.to(this.state,{giftMorph:0,heartMorph:0,duration:2.6,ease:"power2.inOut"},0),t.to(this.camera.position,{x:0,y:5.2,z:17+e.pull,duration:2.4,ease:"power2.inOut"},0),t.to(this.controls.target,{x:0,y:3.78,z:.55,duration:2.3,ease:"power2.inOut"},0),this.morphStage}getMorphStage(){return this.morphStage}flyToMemoryOrb(t,e){const i=this.memoryOrbs.getNodeById(t);if(!i||this.fairytaleCourier.isFetching)return;this.isModalOpen=!0,this.controls.enabled=!1,this.hoveredOrbId=null,this.callbacks.onMemoryOrbHover(null,null),this.savedCameraPos.copy(this.camera.position),this.savedTarget.copy(this.controls.target),Ie.to(this.camera.position,{x:.15,y:5.05,z:16.8,duration:.95,ease:"power2.out"}),Ie.to(this.controls.target,{x:0,y:3.72,z:.75,duration:.95,ease:"power2.out"});const n=new E;this.fairytaleCourier.dispatchFetchOrb(t,()=>(i.pivot.getWorldPosition(n),n),()=>this.treeSystem.group.rotation.y,{onBoyWhistle:()=>{this.callbacks.onBoyWhistle()},onPlucked:()=>{this.memoryOrbs.setPluckedOrbId(t),this.callbacks.onCourierPluck()},onDelivered:()=>{this.callbacks.onCourierDeliver(),Ie.to(this.camera.position,{x:.28,y:1.72,z:6.15,duration:.68,ease:"power2.out"}),Ie.to(this.controls.target,{x:.24,y:1.06,z:2.78,duration:.68,ease:"power2.out"})},onOpenReady:()=>{e()}})}returnFromMemoryOrb(){this.isModalOpen=!1,this.memoryOrbs.setPluckedOrbId(null),this.fairytaleCourier.finishDelivery(),Ie.to(this.camera.position,{x:this.savedCameraPos.x,y:this.savedCameraPos.y,z:this.savedCameraPos.z,duration:1.1,ease:"power2.inOut"}),Ie.to(this.controls.target,{x:this.savedTarget.x,y:this.savedTarget.y,z:this.savedTarget.z,duration:1.1,ease:"power2.inOut",onComplete:()=>{this.isModalOpen||(this.controls.enabled=!0)}})}playFinalePanorama(){this.isModalOpen=!0,this.controls.enabled=!1,this.memoryOrbs.setPluckedOrbId(null),this.fairytaleCourier.finishDelivery(),this.fairytaleCourier.enterFinaleBackViewPose();const t=Ie.timeline(),e=this.getPortraitMetrics();t.to(this.camera.position,{x:1.65,y:4.15,z:21.2+e.pull*1.1,duration:2.35,ease:"power2.inOut"},0),t.to(this.controls.target,{x:-2.4,y:4.45,z:-8,duration:2.35,ease:"power2.inOut"},0),t.call(()=>{this.meteorShower.triggerGrandShower(24,!0),this.fairytaleCourier.setPointingAtMeteors(!0),this.callbacks.onFinaleMeteorsStart()},void 0,2.45),t.call(()=>{this.distantMountain.ignite(),this.isModalOpen=!1,this.controls.enabled=!0,this.callbacks.onFinaleMountainIgnite()},void 0,5.3)}resetViewAndCouple(){if(this.interactionStage!=="explore"||this.isMorphing||this.fairytaleCourier.isFetching||this.isModalOpen)return!1;this.fairytaleCourier.resetCoupleToFront();const t=this.getPortraitMetrics(),e=this.morphStage==="giftbox"?3.45:this.morphStage==="heart"?4.3:3.8,i=this.morphStage==="tree"?.55:0,n=(this.morphStage==="tree"?16.8:16.2)+t.pull;return Ie.to(this.camera.position,{x:0,y:5.15,z:n,duration:1.35,ease:"power2.inOut"}),Ie.to(this.controls.target,{x:0,y:e,z:i,duration:1.35,ease:"power2.inOut"}),!0}setModalOpen(t){this.isModalOpen=t,!t&&this.interactionStage==="explore"?this.controls.enabled=!0:t&&(this.controls.enabled=!1)}animate=()=>{this.rafId=window.requestAnimationFrame(this.animate);const t=Math.min(this.clock.getDelta(),.05),e=this.clock.getElapsedTime(),i=this.audioEngine.update(e);if(this.interactionStage==="stargate"&&(this.gateParallaxCur.x+=(this.gateParallaxTarget.x-this.gateParallaxCur.x)*.05,this.gateParallaxCur.y+=(this.gateParallaxTarget.y-this.gateParallaxCur.y)*.05,this.camera.position.x=this.gateParallaxCur.x*.85,this.camera.position.y=5.2-this.gateParallaxCur.y*.52,this.controls.target.set(0,5.2,22)),this.hoveredOrbId!==null&&this.interactionStage==="explore"&&!this.isModalOpen){const r=this.memoryOrbs.getNodeById(this.hoveredOrbId),o=this.memoryOrbs.getOrbScreenPosition(this.hoveredOrbId,this.camera);this.callbacks.onMemoryOrbHover(r?r.item:null,o)}this.isMountainHovered&&this.interactionStage==="explore"&&!this.isModalOpen&&this.callbacks.onMountainBeaconHover(this.distantMountain.getScreenPosition(this.camera));const n=Math.max(this.state.giftMorph,this.state.heartMorph);this.auroraSky.update(e,i,this.state.reveal,n,this.state.windowView,this.state.roseIntro),this.portal.update(e,i),this.radialCurtain.update(e),this.snowEnv.group.visible=this.state.groundAlpha>.01,this.snowEnv.update(e,i,qt.smoothstep(this.state.growTime,.15,.75),n,this.state.groundAlpha),this.giftCluster.update(t,this.state.growTime,n),this.fairytaleCourier.update(e,this.camera,n),this.distantMountain.update(e,this.camera,this.isMountainHovered),this.treeSystem.update(e,t,this.camera,i,this.state.growTime,this.state.giftMorph,this.state.heartMorph,this.state.lidOpen,this.isNorthStarHovered,this.isGiftBoxHovered),this.memoryOrbs.update(e,t,this.camera,i,this.state.growTime,n,this.hoveredOrbId),this.meteorShower.update(t,this.camera,this.state.growTime>.85),!this.isMorphing&&this.interactionStage==="explore"&&(this.bloomPass.strength=.3+i.bass*.1+i.beatPulse*.06),this.controls.update(),Math.abs(this.state.camRoll)>5e-4&&this.camera.rotateZ(this.state.camRoll),this.composer.render()};dispose(){window.cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.handleResize),window.removeEventListener("pointermove",this.handleGlobalPointerMove),this.canvas.removeEventListener("pointerdown",this.handlePointerDown),this.canvas.removeEventListener("pointerup",this.handlePointerUp),this.controls.dispose(),this.renderer.dispose()}}const Wu=new Map;function vc(s){const t=Wu.get(s.id);if(t)return t;const e=document.createElement("canvas");e.width=760,e.height=570;const i=e.getContext("2d");if(!i)return"";const n=[["#151924","#1f2536","#2c2938"],["#141c26","#1e2c3a","#2b2c3d"],["#132024","#1d3236","#28363c"],["#1b1824","#2a2234","#382a38"],["#191b26","#262538","#352d3c"],["#121d28","#1b2c3d","#293544"],["#161b29","#232940","#333146"],["#1c1822","#2d2130","#3c2b38"],["#121d24","#1b2e35","#2a3342"]],[r,o,a]=n[(s.id-1)%n.length],l=i.createLinearGradient(0,0,e.width,e.height);l.addColorStop(0,r),l.addColorStop(.55,o),l.addColorStop(1,a),i.fillStyle=l,i.fillRect(0,0,e.width,e.height);const c=i.createRadialGradient(e.width*.56,e.height*.36,20,e.width*.52,e.height*.44,e.width*.62);c.addColorStop(0,"rgba(222, 214, 198, 0.14)"),c.addColorStop(.45,"rgba(154, 186, 196, 0.08)"),c.addColorStop(1,"rgba(18, 22, 34, 0.0)"),i.fillStyle=c,i.fillRect(0,0,e.width,e.height);let h=s.id*9973+131;const u=()=>(h=h*16807%2147483647,(h-1)/2147483646);for(let p=0;p<42;p++){const x=44+u()*(e.width-88),y=44+u()*(e.height-120),_=.6+u()*1.15,S=.18+u()*.45;i.fillStyle=`rgba(244, 238, 226, ${S.toFixed(3)})`,i.beginPath(),i.arc(x,y,_,0,Math.PI*2),i.fill()}for(let p=0;p<1800;p++){const x=u()*e.width,y=u()*e.height,_=u()>.5?255:0;i.fillStyle=`rgba(${_}, ${_}, ${_}, ${(.015+u()*.025).toFixed(3)})`,i.fillRect(x,y,1.3,1.3)}const d=28;i.strokeStyle="rgba(235, 225, 206, 0.18)",i.lineWidth=1,i.strokeRect(d,d,e.width-d*2,e.height-d*2);const f=8;i.strokeStyle="rgba(235, 225, 206, 0.36)",[[d,d],[e.width-d,d],[d,e.height-d],[e.width-d,e.height-d]].forEach(([p,x])=>{i.beginPath(),i.moveTo(p-f,x),i.lineTo(p+f,x),i.moveTo(p,x-f),i.lineTo(p,x+f),i.stroke()});const v=String(s.id).padStart(2,"0");i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(222, 204, 174, 0.72)",i.font='400 13px "Cinzel", "Cormorant Garamond", serif',i.fillText(`PLATE  NO. ${v}`,e.width/2,e.height/2-44),i.strokeStyle="rgba(222, 204, 174, 0.32)",i.beginPath(),i.moveTo(e.width/2-22,e.height/2-22),i.lineTo(e.width/2+22,e.height/2-22),i.stroke(),i.fillStyle="rgba(246, 240, 230, 0.92)",i.font='400 24px "Noto Serif SC", serif',i.fillText(s.title,e.width/2,e.height/2+8),i.fillStyle="rgba(222, 204, 174, 0.62)",i.font='italic 400 16px "Cormorant Garamond", serif',i.fillText(s.date,e.width/2,e.height/2+44),i.fillStyle="rgba(232, 224, 212, 0.42)",i.font='300 12px "Noto Serif SC", sans-serif',i.fillText(`放置照片至 public/photos/${s.id}.jpg 即可冲印替换`,e.width/2,e.height-52);const g=i.createRadialGradient(e.width/2,e.height/2,e.width*.25,e.width/2,e.height/2,e.width*.68);g.addColorStop(0,"rgba(0, 0, 0, 0)"),g.addColorStop(1,"rgba(8, 10, 16, 0.46)"),i.fillStyle=g,i.fillRect(0,0,e.width,e.height);const m=e.toDataURL("image/png");return Wu.set(s.id,m),m}class LM{memoryModal=document.getElementById("memory-modal");orbOpenBurst=document.getElementById("orb-open-burst");polaroidCard=document.getElementById("polaroid-card");memoryImg=document.getElementById("memory-img");memoryIndex=document.getElementById("memory-index");memoryDate=document.getElementById("memory-date");memoryTitle=document.getElementById("memory-title");memoryCaption=document.getElementById("memory-caption");memoryCloseBtn=document.getElementById("memory-close-btn");envelopeModal=document.getElementById("envelope-modal");mountainRevealModal=document.getElementById("mountain-reveal-modal");mountainRevealCard=document.getElementById("mountain-reveal-card");mountainRevealMessage=document.getElementById("mountain-reveal-message");mountainRevealSub=document.getElementById("mountain-reveal-sub");mountainRevealCloseBtn=document.getElementById("mountain-reveal-close-btn");mountainOpenLetterBtn=document.getElementById("mountain-open-letter-btn");envelopeStage=document.getElementById("envelope-stage");waxEnvelopeBtn=document.getElementById("wax-envelope-btn");envelopeTo=document.getElementById("envelope-to");letterPaper=document.getElementById("letter-paper");letterHeading=document.getElementById("letter-heading");letterDateLine=document.getElementById("letter-date-line");letterContent=document.getElementById("letter-content");letterFooter=document.querySelector(".letter-footer");letterSignature=document.getElementById("letter-signature");letterCloseBtn=document.getElementById("letter-close-btn");toastEl=document.getElementById("toast");toastTimer=null;typewriterTimer=null;onMemoryClosedCb=null;onLetterClosedCb=null;onEnvelopeOpenedCb=null;onMountainClosedCb=null;onMountainOpenLetterCb=null;constructor(){this.syncFromConfig(),this.memoryCloseBtn.addEventListener("click",()=>this.closeMemoryModal()),this.memoryModal.addEventListener("click",t=>{t.target===this.memoryModal&&this.closeMemoryModal()}),this.waxEnvelopeBtn.addEventListener("click",()=>this.openLetterFromEnvelope()),this.letterCloseBtn.addEventListener("click",()=>this.closeLetterModal()),this.envelopeModal.addEventListener("click",t=>{t.target===this.envelopeModal&&!this.letterPaper.classList.contains("hidden")&&this.closeLetterModal()}),this.mountainRevealCloseBtn.addEventListener("click",()=>this.closeMountainReveal()),this.mountainRevealModal.addEventListener("click",t=>{t.target===this.mountainRevealModal&&this.closeMountainReveal()}),this.mountainOpenLetterBtn.addEventListener("click",()=>{const t=this.onMountainOpenLetterCb;this.onMountainClosedCb=null,this.onMountainOpenLetterCb=null,this.mountainRevealModal.classList.add("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","true"),t&&t()}),window.addEventListener("keydown",t=>{t.key==="Escape"&&(this.memoryModal.classList.contains("hidden")?this.mountainRevealModal.classList.contains("hidden")?!this.envelopeModal.classList.contains("hidden")&&!this.letterPaper.classList.contains("hidden")&&this.closeLetterModal():this.closeMountainReveal():this.closeMemoryModal())})}syncFromConfig(){this.mountainRevealMessage.textContent=Dt.mountainReveal.message,this.mountainRevealSub.textContent=Dt.mountainReveal.subtitle,this.envelopeTo.textContent=`致 ${Dt.recipientName}`,this.letterHeading.textContent=Dt.loveLetter.heading,this.letterDateLine.textContent=Dt.loveLetter.dateLine,this.letterSignature.textContent=Dt.loveLetter.signature}showToast(t,e=3400){this.toastEl.textContent=t,this.toastEl.classList.remove("hidden"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.add("hidden")},e)}openMemoryModal(t,e){this.onMemoryClosedCb=e;const i=String(t.id).padStart(2,"0");this.memoryIndex.textContent=`NO. ${i} / 09`,this.memoryDate.textContent=t.date,this.memoryTitle.textContent=t.title,this.memoryCaption.textContent=t.caption,this.polaroidCard.classList.remove("is-landscape","is-portrait","is-tall"),this.polaroidCard.style.width="";const n=()=>{const o=this.memoryImg.naturalWidth,a=this.memoryImg.naturalHeight;if(!o||!a)return;const l=o/a,c=window.innerHeight,h=window.innerWidth;if(this.polaroidCard.classList.remove("is-landscape","is-portrait","is-tall"),l<.64&&h>=540)this.polaroidCard.classList.add("is-tall"),this.polaroidCard.style.width="";else if(l<1.12){this.polaroidCard.classList.add("is-portrait");const u=Math.min(c*.54,450),d=Math.min(372,Math.max(250,Math.round(u*l))),f=Math.floor(h*.9);this.polaroidCard.style.width=`${Math.min(d+36,f)}px`}else{this.polaroidCard.classList.add("is-landscape");const u=Math.min(c*.54,390),d=Math.min(520,Math.max(320,Math.round(u*l))),f=Math.floor(h*.9);this.polaroidCard.style.width=`${Math.min(d+36,f)}px`}},r=vc(t);this.memoryImg.onload=n,this.memoryImg.onerror=()=>{this.memoryImg.onerror=null,this.memoryImg.src=r},this.memoryImg.src=t.photo,this.memoryImg.complete&&this.memoryImg.naturalWidth>0&&n(),this.memoryModal.classList.remove("hidden"),this.memoryModal.setAttribute("aria-hidden","false"),this.orbOpenBurst.classList.remove("active"),this.polaroidCard.classList.remove("orb-opening"),this.polaroidCard.offsetWidth,this.orbOpenBurst.classList.add("active"),this.polaroidCard.classList.add("orb-opening")}closeMemoryModal(){if(this.memoryModal.classList.contains("hidden"))return;this.orbOpenBurst.classList.remove("active"),this.polaroidCard.classList.remove("orb-opening"),this.memoryModal.classList.add("hidden"),this.memoryModal.setAttribute("aria-hidden","true");const t=this.onMemoryClosedCb;this.onMemoryClosedCb=null,t&&t()}openMountainReveal(t,e){this.onMountainOpenLetterCb=t,this.onMountainClosedCb=e,this.mountainRevealModal.classList.remove("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","false"),this.mountainRevealCard.classList.remove("revealing"),this.mountainRevealCard.offsetWidth,this.mountainRevealCard.classList.add("revealing")}closeMountainReveal(){if(this.mountainRevealModal.classList.contains("hidden"))return;this.mountainRevealModal.classList.add("hidden"),this.mountainRevealModal.setAttribute("aria-hidden","true"),this.mountainRevealCard.classList.remove("revealing");const t=this.onMountainClosedCb;this.onMountainClosedCb=null,this.onMountainOpenLetterCb=null,t&&t()}openFinaleEnvelope(t,e){this.onEnvelopeOpenedCb=t,this.onLetterClosedCb=e,this.envelopeStage.classList.remove("hidden"),this.letterPaper.classList.add("hidden"),this.envelopeModal.classList.remove("hidden"),this.envelopeModal.setAttribute("aria-hidden","false")}reopenLetterDirectly(t){this.onLetterClosedCb=t,this.envelopeStage.classList.add("hidden"),this.letterPaper.classList.remove("hidden"),this.envelopeModal.classList.remove("hidden"),this.envelopeModal.setAttribute("aria-hidden","false"),this.renderLetterImmediately()}openLetterFromEnvelope(){this.onEnvelopeOpenedCb&&(this.onEnvelopeOpenedCb(),this.onEnvelopeOpenedCb=null),this.envelopeStage.classList.add("hidden"),this.letterPaper.classList.remove("hidden"),this.startTypewriter()}startTypewriter(){this.typewriterTimer!==null&&window.clearInterval(this.typewriterTimer),this.letterContent.innerHTML="",this.letterFooter.classList.remove("visible");const t=Dt.loveLetter.paragraphs;let e=0,i=0,n=document.createElement("p");this.letterContent.appendChild(n),this.typewriterTimer=window.setInterval(()=>{if(e>=t.length){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.letterFooter.classList.add("visible");return}const r=t[e];i++,n.textContent=r.slice(0,i),i>=r.length&&(e++,i=0,e<t.length&&(n=document.createElement("p"),this.letterContent.appendChild(n)))},46)}renderLetterImmediately(){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.letterContent.innerHTML="",Dt.loveLetter.paragraphs.forEach(t=>{const e=document.createElement("p");e.textContent=t,this.letterContent.appendChild(e)}),this.letterFooter.classList.add("visible")}closeLetterModal(){this.typewriterTimer!==null&&(window.clearInterval(this.typewriterTimer),this.typewriterTimer=null),this.envelopeModal.classList.add("hidden"),this.envelopeModal.setAttribute("aria-hidden","true");const t=this.onLetterClosedCb;this.onLetterClosedCb=null,t&&t()}isAnyModalOpen(){return!this.memoryModal.classList.contains("hidden")||!this.mountainRevealModal.classList.contains("hidden")||!this.envelopeModal.classList.contains("hidden")}}const IM="aurora_christmas_tree_custom_v1",OM=1,an="kv",Jn="photos";class UM{dbPromise=null;photoUrls=new Map;customBgmUrl=null;customBgmName=null;openDb(){return this.dbPromise?this.dbPromise:(this.dbPromise=new Promise((t,e)=>{const i=indexedDB.open(IM,OM);i.onupgradeneeded=()=>{const n=i.result;n.objectStoreNames.contains(an)||n.createObjectStore(an),n.objectStoreNames.contains(Jn)||n.createObjectStore(Jn)},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)}),this.dbPromise)}async getRecord(t,e){try{const i=await this.openDb();return await new Promise((n,r)=>{const a=i.transaction(t,"readonly").objectStore(t).get(e);a.onsuccess=()=>n(a.result),a.onerror=()=>r(a.error)})}catch{return}}async putRecord(t,e,i){const n=await this.openDb();await new Promise((r,o)=>{const a=n.transaction(t,"readwrite");a.objectStore(t).put(i,e),a.oncomplete=()=>r(),a.onerror=()=>o(a.error)})}async deleteRecord(t,e){const i=await this.openDb();await new Promise((n,r)=>{const o=i.transaction(t,"readwrite");o.objectStore(t).delete(e),o.oncomplete=()=>n(),o.onerror=()=>r(o.error)})}async hydrateFromStorage(){const t=await this.getRecord(an,"textConfig");t&&this.applyTextConfigToRuntime(t);for(const i of Dt.memories){const n=await this.getRecord(Jn,i.id);n instanceof Blob&&this.setPhotoUrlInRuntime(i.id,n)}const e=await this.getRecord(an,"bgm");return e&&e.blob instanceof Blob&&this.setBgmBlobInRuntime(e.blob,e.name),{customBgmUrl:this.customBgmUrl,customBgmName:this.customBgmName}}applyTextConfigToRuntime(t){Dt.recipientName=t.recipientName,Dt.senderName=t.senderName,Dt.mountainReveal.message=t.mountainReveal.message,Dt.mountainReveal.subtitle=t.mountainReveal.subtitle,Dt.loveLetter.heading=t.loveLetter.heading,Dt.loveLetter.dateLine=t.loveLetter.dateLine,Dt.loveLetter.paragraphs=[...t.loveLetter.paragraphs],Dt.loveLetter.signature=t.loveLetter.signature;for(const e of t.memoriesMeta){const i=Dt.memories.find(n=>n.id===e.id);i&&(i.title=e.title,i.date=e.date,i.caption=e.caption)}}async saveTextConfig(t){this.applyTextConfigToRuntime(t),await this.putRecord(an,"textConfig",t)}async compressPhotoFile(t){const e=URL.createObjectURL(t);try{const i=await new Promise((h,u)=>{const d=new Image;d.onload=()=>h(d),d.onerror=()=>u(new Error("无法读取图片")),d.src=e}),n=1400;let r=i.naturalWidth||i.width,o=i.naturalHeight||i.height;if(Math.max(r,o)>n){const h=n/Math.max(r,o);r=Math.max(1,Math.round(r*h)),o=Math.max(1,Math.round(o*h))}const a=document.createElement("canvas");a.width=r,a.height=o;const l=a.getContext("2d");return l?(l.drawImage(i,0,0,r,o),await new Promise(h=>a.toBlob(u=>h(u),"image/jpeg",.86))??t):t}finally{URL.revokeObjectURL(e)}}setPhotoUrlInRuntime(t,e){const i=this.photoUrls.get(t);i&&URL.revokeObjectURL(i);const n=URL.createObjectURL(e);this.photoUrls.set(t,n);const r=Dt.memories.find(o=>o.id===t);return r&&(r.photo=n),n}async savePhoto(t,e){const i=await this.compressPhotoFile(e);return await this.putRecord(Jn,t,i),this.setPhotoUrlInRuntime(t,i)}async clearPhoto(t){const e=this.photoUrls.get(t);e&&(URL.revokeObjectURL(e),this.photoUrls.delete(t)),await this.deleteRecord(Jn,t);const i=Rr.memories.find(r=>r.id===t),n=Dt.memories.find(r=>r.id===t);i&&n&&(n.photo=i.photo)}hasCustomPhoto(t){return this.photoUrls.has(t)}setBgmBlobInRuntime(t,e){return this.customBgmUrl&&URL.revokeObjectURL(this.customBgmUrl),this.customBgmUrl=URL.createObjectURL(t),this.customBgmName=e,Dt.bgmPath=this.customBgmUrl,Dt.bgmLabel=e,this.customBgmUrl}async saveBgm(t){const e=t.name.replace(/\.[^.]+$/,"").slice(0,22)||"我的圣诞旋律";return await this.putRecord(an,"bgm",{blob:t,name:e}),{url:this.setBgmBlobInRuntime(t,e),name:e}}async clearBgm(){this.customBgmUrl&&(URL.revokeObjectURL(this.customBgmUrl),this.customBgmUrl=null,this.customBgmName=null),await this.deleteRecord(an,"bgm"),Dt.bgmPath=Rr.bgmPath,Dt.bgmLabel=Rr.bgmLabel}getCustomBgmInfo(){return{url:this.customBgmUrl,name:this.customBgmName}}async resetAll(){const t=await this.openDb();await new Promise((i,n)=>{const r=t.transaction([an,Jn],"readwrite");r.objectStore(an).clear(),r.objectStore(Jn).clear(),r.oncomplete=()=>i(),r.onerror=()=>n(r.error)});for(const i of this.photoUrls.values())URL.revokeObjectURL(i);this.photoUrls.clear(),this.customBgmUrl&&(URL.revokeObjectURL(this.customBgmUrl),this.customBgmUrl=null,this.customBgmName=null);const e=Yu(Rr);Dt.recipientName=e.recipientName,Dt.senderName=e.senderName,Dt.bgmPath=e.bgmPath,Dt.bgmLabel=e.bgmLabel,Dt.mountainReveal.message=e.mountainReveal.message,Dt.mountainReveal.subtitle=e.mountainReveal.subtitle,Dt.loveLetter.heading=e.loveLetter.heading,Dt.loveLetter.dateLine=e.loveLetter.dateLine,Dt.loveLetter.paragraphs=[...e.loveLetter.paragraphs],Dt.loveLetter.signature=e.loveLetter.signature,e.memories.forEach((i,n)=>{const r=Dt.memories[n];r&&(r.title=i.title,r.date=i.date,r.caption=i.caption,r.photo=i.photo)})}}const Vi=new UM;class NM{constructor(t){this.callbacks=t,this.bindEvents()}modal=document.getElementById("customizer-modal");closeBtn=document.getElementById("customizer-close-btn");memoryGrid=document.getElementById("customizer-memory-grid");bgmNameEl=document.getElementById("customizer-bgm-name");bgmInput=document.getElementById("customizer-bgm-input");bgmResetBtn=document.getElementById("customizer-bgm-reset-btn");saveBtn=document.getElementById("customizer-save-btn");resetAllBtn=document.getElementById("customizer-reset-all-btn");mountainMsgInput=document.getElementById("cust-mountain-msg");mountainSubInput=document.getElementById("cust-mountain-sub");recipientInput=document.getElementById("cust-recipient");letterHeadingInput=document.getElementById("cust-letter-heading");letterDateInput=document.getElementById("cust-letter-dateline");letterBodyInput=document.getElementById("cust-letter-body");letterSigInput=document.getElementById("cust-letter-signature");tabs=Array.from(document.querySelectorAll(".customizer-tab"));panes={memories:document.getElementById("customizer-pane-memories"),music:document.getElementById("customizer-pane-music"),letter:document.getElementById("customizer-pane-letter")};bindEvents(){this.closeBtn.addEventListener("click",()=>this.close()),this.modal.addEventListener("click",t=>{t.target===this.modal&&this.close()}),window.addEventListener("keydown",t=>{t.key==="Escape"&&this.isOpen()&&this.close()}),this.tabs.forEach(t=>{t.addEventListener("click",()=>{const e=t.dataset.tab||"memories";this.tabs.forEach(i=>i.classList.toggle("active",i===t)),Object.entries(this.panes).forEach(([i,n])=>{n.classList.toggle("active",i===e)})})}),this.bgmInput.addEventListener("change",async()=>{const t=this.bgmInput.files?.[0];if(this.bgmInput.value="",!!t)try{const{url:e,name:i}=await Vi.saveBgm(t);this.bgmNameEl.textContent=`本地音乐 · ${i}`,await this.callbacks.onBgmChanged(e,i),this.callbacks.showToast(`♪ 已切换为你的音乐「${i}」`,3e3)}catch{this.callbacks.showToast("音频读取失败，请换一个 MP3 / WAV / M4A 文件试试",3200)}}),this.bgmResetBtn.addEventListener("click",async()=>{await Vi.clearBgm(),this.bgmNameEl.textContent="内置 · 星夜八音盒",await this.callbacks.onBgmChanged(null,null),this.callbacks.showToast("♪ 已恢复内置星夜八音盒",2600)}),this.saveBtn.addEventListener("click",async()=>{await this.saveFormToStore()}),this.resetAllBtn.addEventListener("click",async()=>{await Vi.resetAll(),await this.callbacks.onResetAll(),this.renderFormFromConfig(),this.callbacks.showToast("✦ 已恢复默认浪漫示例数据 ✦",2800)})}isOpen(){return!this.modal.classList.contains("hidden")}open(){this.renderFormFromConfig(),this.modal.classList.remove("hidden"),this.modal.setAttribute("aria-hidden","false"),this.callbacks.onOpenChange(!0)}close(){this.isOpen()&&(this.modal.classList.add("hidden"),this.modal.setAttribute("aria-hidden","true"),this.callbacks.onOpenChange(!1))}renderFormFromConfig(){this.memoryGrid.innerHTML="",Dt.memories.forEach(e=>{const i=document.createElement("div");i.className="cust-mem-card";const n=document.createElement("div");n.className="cust-mem-thumb-wrap";const r=document.createElement("img");r.className="cust-mem-thumb",r.alt=e.title;const o=vc(e);r.onerror=()=>{r.onerror=null,r.src=o},r.src=Vi.hasCustomPhoto(e.id)?e.photo:o;const a=document.createElement("span");a.className="cust-mem-num",a.textContent=`✦ ${String(e.id).padStart(2,"0")}`;const l=document.createElement("div");l.className="cust-mem-photo-actions";const c=document.createElement("label");c.className="cust-mini-btn",c.textContent="上传照片";const h=document.createElement("input");h.type="file",h.accept="image/*",h.hidden=!0,c.appendChild(h);const u=document.createElement("button");u.type="button",u.className="cust-mini-btn cust-mini-clear",u.textContent="还原",u.style.display=Vi.hasCustomPhoto(e.id)?"inline-flex":"none",h.addEventListener("change",async()=>{const p=h.files?.[0];if(h.value="",!!p)try{const x=await Vi.savePhoto(e.id,p);r.src=x,u.style.display="inline-flex",this.callbacks.showToast(`✦ 已更新第 ${e.id} 颗水晶球的照片`,2400)}catch{this.callbacks.showToast("图片处理失败，请换一张 JPG / PNG 试试",2800)}}),u.addEventListener("click",async()=>{await Vi.clearPhoto(e.id),r.src=vc(e),u.style.display="none",this.callbacks.showToast(`已还原第 ${e.id} 颗水晶球的默认插画`,2200)}),l.append(c,u),n.append(r,a,l);const d=document.createElement("div");d.className="cust-mem-fields";const f=document.createElement("div");f.className="cust-mem-row";const v=document.createElement("input");v.type="text",v.className="cust-input cust-input-date",v.value=e.date,v.placeholder="日期",v.dataset.memId=String(e.id),v.dataset.field="date";const g=document.createElement("input");g.type="text",g.className="cust-input cust-input-title",g.value=e.title,g.placeholder="回忆标题",g.dataset.memId=String(e.id),g.dataset.field="title",f.append(v,g);const m=document.createElement("textarea");m.className="cust-textarea",m.rows=2,m.value=e.caption,m.placeholder="写下一句关于这张照片的悄悄话…",m.dataset.memId=String(e.id),m.dataset.field="caption",d.append(f,m),i.append(n,d),this.memoryGrid.appendChild(i)});const t=Vi.getCustomBgmInfo();this.bgmNameEl.textContent=t.name?`本地音乐 · ${t.name}`:"内置 · 星夜八音盒",this.mountainMsgInput.value=Dt.mountainReveal.message,this.mountainSubInput.value=Dt.mountainReveal.subtitle,this.recipientInput.value=Dt.recipientName,this.letterHeadingInput.value=Dt.loveLetter.heading,this.letterDateInput.value=Dt.loveLetter.dateLine,this.letterBodyInput.value=Dt.loveLetter.paragraphs.join(`
`),this.letterSigInput.value=Dt.loveLetter.signature}async saveFormToStore(){const t=Dt.memories.map(n=>{const r=this.memoryGrid.querySelector(`input[data-mem-id="${n.id}"][data-field="date"]`),o=this.memoryGrid.querySelector(`input[data-mem-id="${n.id}"][data-field="title"]`),a=this.memoryGrid.querySelector(`textarea[data-mem-id="${n.id}"][data-field="caption"]`);return{id:n.id,date:(r?.value||n.date).trim(),title:(o?.value||n.title).trim(),caption:(a?.value||n.caption).trim()}}),e=this.letterBodyInput.value.split(/\r?\n/).map(n=>n.trim()).filter(Boolean),i={recipientName:this.recipientInput.value.trim()||Dt.recipientName,senderName:Dt.senderName,mountainReveal:{message:this.mountainMsgInput.value.trim()||"I love you",subtitle:this.mountainSubInput.value.trim()||"流星坠落的方向，也是我永远望向你的方向"},memoriesMeta:t,loveLetter:{heading:this.letterHeadingInput.value.trim()||"致我最爱的你",dateLine:this.letterDateInput.value.trim()||"2026 年圣诞夜 · 极光流星雨下",paragraphs:e.length>0?e:Dt.loveLetter.paragraphs,signature:this.letterSigInput.value.trim()||Dt.loveLetter.signature}};await Vi.saveTextConfig(i),this.callbacks.onConfigSaved(),this.close(),this.callbacks.showToast("✦ 专属定制已保存并生效，点开水晶球看看吧 ✦",3e3)}}const FM=document.getElementById("preloader"),BM=document.getElementById("webgl-canvas"),zM=document.getElementById("stargate-ui"),kM=document.getElementById("stargate-enter-btn"),GM=document.getElementById("hud"),pl=document.getElementById("orb-counter"),Af=document.getElementById("orb-count-text"),HM=document.getElementById("customize-btn"),Go=document.getElementById("orb-tooltip"),VM=document.getElementById("orb-tooltip-num"),WM=document.getElementById("orb-tooltip-title"),Or=document.getElementById("mountain-tooltip"),XM=document.getElementById("audio-toggle-btn"),YM=document.getElementById("audio-bars"),ma=document.getElementById("audio-label"),Jo=document.getElementById("hud-tip"),Cf=document.getElementById("hud-whisper-bar"),Ho=document.getElementById("reset-view-btn"),ln=document.getElementById("merry-christmas-banner"),oh=window.matchMedia("(pointer: coarse)").matches||/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);oh&&(Cf.classList.add("is-mobile-action"),Jo.textContent="单指旋转 · 拾枝间九枚水晶 · 点此或北极星启封礼盒");const se=new Lf(Dt.bgmPath),Re=new LM,ah=new NM({onOpenChange:s=>{Ze.setModalOpen(s)},onConfigSaved:()=>{Re.syncFromConfig()},onBgmChanged:async(s,t)=>{s?await se.setCustomAudioUrl(s,t||"自定义旋律"):se.useBuiltInMusicBox(Dt.bgmPath),se.getMuted()||(ma.textContent=se.getModeLabel())},onResetAll:async()=>{Re.syncFromConfig(),se.useBuiltInMusicBox(Dt.bgmPath),se.getMuted()||(ma.textContent=se.getModeLabel())},showToast:(s,t)=>Re.showToast(s,t)});Vi.hydrateFromStorage().then(({customBgmUrl:s,customBgmName:t})=>{Re.syncFromConfig(),s&&se.setCustomAudioUrl(s,t||"自定义旋律").catch(()=>{})});let Pf=!1,_c=!1,io=!1,ml=null;async function Rf(){await se.unlockAndStart(),ma.textContent=se.getModeLabel()}function Xu(s=4600){ln.classList.remove("hidden","dissolving"),ln.setAttribute("aria-hidden","false"),ln.offsetWidth,ln.classList.add("showing"),ml!==null&&window.clearTimeout(ml),ml=window.setTimeout(()=>{ln.classList.remove("showing"),ln.classList.add("dissolving"),window.setTimeout(()=>{ln.classList.add("hidden"),ln.classList.remove("dissolving"),ln.setAttribute("aria-hidden","true")},1050)},s)}function is(s){Jo.classList.add("fading"),window.setTimeout(()=>{Jo.textContent=s,Jo.classList.remove("fading")},200)}function qM(s){if(oh){is(s==="giftbox"?"轻点眼前礼盒或点此 · 解开缎带，唤醒心底炽热":s==="heart"?"单指旋赏极光之心 · 轻点爱心或点此重聚星树":"单指旋转 · 拾枝间九枚水晶 · 点此或北极星启封礼盒");return}is(s==="giftbox"?"轻触眼前礼盒或按空格 · 解开缎带，唤醒心底炽热":s==="heart"?"旋赏跃动极光之心 · 轻触爱心或按空格重聚星树":"旋镜赏星芒 · 拾枝间九枚水晶 · 轻触北极星或空格启封冬夜礼盒")}function ga(){if(!io||Re.isAnyModalOpen()||ah.isOpen())return;const s=Ze.getMorphStage(),t=Ze.advanceMorphStage();t!==s&&(se.playChime(t==="heart"?1.28:1.12),qM(t),t==="heart"?Re.showToast("♥ 丝带轻解，跃动的极光之心为你而出 ♥",3400):t==="tree"&&Re.showToast("❄ 万千星尘回旋，重聚在你的极光树下 ❄",2800))}function Df(){Pf=!0,_c=!1,se.playChime(1.22),Re.showToast("✦ 九枚星光已尽数珍藏 · 与他共望极光夜空 ✦",3200),Ze.playFinalePanorama()}function jM(s){if(!s){Or.classList.add("hidden");return}Or.style.left=`${s.x.toFixed(1)}px`,Or.style.top=`${s.y.toFixed(1)}px`,Or.classList.remove("hidden")}function ZM(){Re.isAnyModalOpen()||(Or.classList.add("hidden"),se.playChime(1.38),Ze.setModalOpen(!0),Ze.meteorShower.triggerGrandShower(14,!0),Re.openMountainReveal(()=>{Re.openFinaleEnvelope(()=>{se.playChime(1),Ze.meteorShower.triggerGrandShower(14,!0)},()=>{Ze.setModalOpen(!1),Re.showToast("✦ 轻触远处山巅微光，可随时重温星光告白与信笺 ✦",3400)})},()=>{Ze.setModalOpen(!1)}))}function KM(s){if(Re.isAnyModalOpen())return;se.playChime(.95+s.id*.04);const{newlyVisited:t,visitedCount:e}=Ze.memoryOrbs.markVisited(s.id);Af.textContent=`${e} / ${Dt.memories.length}`,t&&(pl.classList.remove("orb-pulse"),pl.offsetWidth,pl.classList.add("orb-pulse")),t&&e===Dt.memories.length&&!Pf&&(_c=!0),Ze.flyToMemoryOrb(s.id,()=>{se.playChime(1.34),Re.openMemoryModal(s,()=>{_c?Df():Ze.returnFromMemoryOrb()})})}function $M(s,t){if(!s||!t){Go.classList.add("hidden");return}VM.textContent=`✦ ${String(s.id).padStart(2,"0")}`,WM.textContent=s.title,Go.style.left=`${t.x.toFixed(1)}px`,Go.style.top=`${t.y.toFixed(1)}px`,Go.classList.remove("hidden")}const Ze=new DM(BM,Dt.memories,se,{onStargateActivate:()=>{Rf(),se.playChime(.92),zM.classList.add("hidden")},onStargateAlign:()=>{se.playChime(1.26)},onWormholeLaunch:()=>{se.playChime(1.48)},onGrowthStarIgnite:()=>{se.playChime(1.32)},onExploreReady:()=>{io=!0,GM.classList.remove("hidden"),new URLSearchParams(window.location.search).get("previewFinale")==="1"?(Dt.memories.forEach(s=>Ze.memoryOrbs.markVisited(s.id)),Af.textContent=`${Dt.memories.length} / ${Dt.memories.length}`,Xu(2400),window.setTimeout(()=>Df(),650)):Xu(4800)},onGiftFormed:()=>{se.playChime(1.18)},onHeartFormed:()=>{se.playChime(1.32)},onCoupleArrived:()=>{se.playChime(1.22),Re.showToast("✦ 星雪落下，树下多了一对牵手看极光的身影 · 点一颗水晶球听他吹口哨召唤小鹿吧 ✦",5200)},onBoyWhistle:()=>{se.playWhistle()},onCourierPluck:()=>{se.playChime(1.42)},onCourierDeliver:()=>{se.playChime(1.18)},onFinaleMeteorsStart:()=>{se.playChime(1.35),Re.showToast("✦ 极光流星雨正悄然划落天际，顺着他指的方向看去… ✦",3200)},onFinaleMountainIgnite:()=>{se.playChime(1.44),is("顺着流星坠落的远方 · 轻触山巅点点微光"),Re.showToast("✦ 远处山巅亮起了点点微光 · 轻触那束星光看看吧 ✦",5200)},onMountainBeaconHover:jM,onMountainBeaconClick:ZM,onNorthStarClick:ga,onGiftBoxClick:ga,onMemoryOrbClick:KM,onMemoryOrbHover:$M});kM.addEventListener("click",()=>{Ze.activateStargateOneTake()});window.requestAnimationFrame(()=>{window.requestAnimationFrame(()=>{FM.classList.add("hidden")})});HM.addEventListener("click",()=>{!io||Re.isAnyModalOpen()||(se.playChime(1.18),ah.open())});Cf.addEventListener("click",()=>{oh&&ga()});XM.addEventListener("click",()=>{Rf().then(()=>{const s=se.toggleMute();YM.classList.toggle("muted",s),ma.textContent=s?"音乐已静音":se.getModeLabel()})});Ho.addEventListener("click",()=>{!io||Re.isAnyModalOpen()||Ze.resetViewAndCouple()&&(Ho.classList.remove("spinning"),Ho.offsetWidth,Ho.classList.add("spinning"),se.playChime(1.15),Re.showToast("✦ 视角与牵手身影已轻柔归位 ✦",2400))});window.addEventListener("keydown",s=>{s.code==="Space"&&io&&!Re.isAnyModalOpen()&&!ah.isOpen()&&(s.preventDefault(),ga())});window.addEventListener("pagehide",()=>{se.dispose(),Ze.dispose()});
