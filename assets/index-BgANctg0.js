(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();class gu{ctx=null;master=null;noise=null;enabled=!0;sirenGain=null;chopGain=null;voices=0;unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.22,this.master.connect(this.ctx.destination);const e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);const i=this.noise.getChannelData(0);for(let s=0;s<e;s++)i[s]=Math.random()*2-1;this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenGain.connect(this.master),this.chopGain=this.ctx.createGain(),this.chopGain.gain.value=0,this.chopGain.connect(this.master),this.startSiren(),this.startChop()}this.ctx.state==="suspended"&&this.ctx.resume()}setEnabled(t){this.enabled=t,this.master&&(this.master.gain.value=t?.22:0)}update(t,e){if(!this.ctx||!this.sirenGain||!this.chopGain||!this.enabled)return;const i=this.ctx.currentTime;this.sirenGain.gain.cancelScheduledValues(i),this.sirenGain.gain.setTargetAtTime(t?.18:0,i,.08),this.chopGain.gain.cancelScheduledValues(i),this.chopGain.gain.setTargetAtTime(e?.12:0,i,.1)}play(t){if(!(!this.enabled||!this.ctx||!this.master))for(const e of t)this.one(e.id)}startSiren(){if(!this.ctx||!this.sirenGain)return;const t=this.ctx.createOscillator(),e=this.ctx.createOscillator();t.type="sine",e.type="sine",t.frequency.value=520,e.frequency.value=700;const i=this.ctx.createGain(),s=this.ctx.createGain();t.connect(i),e.connect(s),i.connect(this.sirenGain),s.connect(this.sirenGain),t.start(),e.start();const r=()=>{if(!this.ctx)return;const o=this.ctx.currentTime;i.gain.setValueAtTime(.15,o),i.gain.linearRampToValueAtTime(.85,o+.45),i.gain.linearRampToValueAtTime(.15,o+.9),s.gain.setValueAtTime(.85,o),s.gain.linearRampToValueAtTime(.15,o+.45),s.gain.linearRampToValueAtTime(.85,o+.9)};r(),window.setInterval(r,900)}startChop(){if(!this.ctx||!this.chopGain||!this.noise)return;const t=this.ctx.createBufferSource();t.buffer=this.noise,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="lowpass",e.frequency.value=180;const i=this.ctx.createGain();t.connect(e),e.connect(i),i.connect(this.chopGain),t.start();const s=()=>{if(!this.ctx)return;const r=this.ctx.currentTime;i.gain.cancelScheduledValues(r),i.gain.setValueAtTime(.2,r),i.gain.linearRampToValueAtTime(1,r+.04),i.gain.linearRampToValueAtTime(.25,r+.12)};s(),window.setInterval(s,120)}one(t){if(!this.ctx||!this.master||this.voices>12)return;const e=this.ctx.currentTime,i=(s,r,o,a=.2,l=s)=>{const c=this.ctx.createOscillator(),u=this.ctx.createGain();c.type=o,c.frequency.setValueAtTime(s,e),c.frequency.exponentialRampToValueAtTime(Math.max(40,l),e+r),u.gain.setValueAtTime(a,e),u.gain.exponentialRampToValueAtTime(.001,e+r),c.connect(u),u.connect(this.master),c.start(e),c.stop(e+r+.02),this.voices++,c.onended=()=>{this.voices--}};t==="blorp"?i(380,.16,"sine",.22,120):t==="pop"?i(880,.08,"sine",.12,440):t==="giggle"?(i(520,.08,"triangle",.12,640),i(700,.1,"triangle",.1,520)):t==="waddle"?i(150,.18,"triangle",.16,90):t==="sparkle"?(i(660,.08,"sine",.1,880),i(990,.12,"sine",.08,1320)):t==="ice"?i(1400,.12,"triangle",.1,880):t==="pew"?i(720,.07,"square",.06,240):t==="splat"?this.noiseBurst(.12,600,.18):t==="cure"?(i(523,.1,"sine",.1,523),i(659,.12,"sine",.08,784)):t==="eep"?i(760,.09,"sine",.1,980):t==="star"?i(880,.1,"triangle",.12,1320):t==="net"?i(220,.1,"triangle",.12,140):t==="bonk"?i(110,.1,"square",.08,70):t==="click"&&i(640,.04,"sine",.08,640)}noiseBurst(t,e,i){if(!this.ctx||!this.master||!this.noise)return;const s=this.ctx.currentTime,r=this.ctx.createBufferSource();r.buffer=this.noise;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=e;const a=this.ctx.createGain();a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+t),r.connect(o),o.connect(a),a.connect(this.master),r.start(s),r.stop(s+t)}}const Ee={slime:{id:"slime",name:"Green Slime",color:"#3dce4a",speed:1.05,touch:.92,notice:7.4,wear:0,blob:2.25,chain:0,chainEvery:0},bubble:{id:"bubble",name:"Bubble Bug",color:"#3aa0ff",speed:.95,touch:.88,notice:7.2,wear:0,blob:2.05,chain:0,chainEvery:0},giggle:{id:"giggle",name:"Giggle Germ",color:"#ffc93c",speed:1.62,touch:1,notice:8,wear:8.5,blob:2.35,chain:0,chainEvery:0},waddle:{id:"waddle",name:"Zombie Waddle",color:"#b06bff",speed:.68,touch:.9,notice:6.6,wear:0,blob:1.85,chain:0,chainEvery:0},rainbow:{id:"rainbow",name:"Rainbow Sparkle",color:"#ff5ad1",speed:1.15,touch:.84,notice:7.3,wear:0,blob:2,chain:7.6,chainEvery:1.28},ice:{id:"ice",name:"Ice Freeze",color:"#7adfff",speed:.82,touch:.9,notice:6.9,wear:0,blob:2.1,chain:0,chainEvery:0}},es=["slime","bubble","giggle","waddle","rainbow","ice"],gn={slow:{move:.62,range:.72,time:.8},normal:{move:1,range:1,time:1},super:{move:1.55,range:1.4,time:1.32}};function mo(n,t,e){return Math.max(t,Math.min(e,n))}function Mc(n,t,e){let i=t-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*e}function be(n,t,e,i){const s=n-e,r=t-i;return s*s+r*r}function _u(n,t){return Math.hypot(n,t)}function Ne(n,t,e,i,s){const r=Math.abs(Math.cos(s)),o=Math.abs(Math.sin(s));return{x:n,z:t,w:e*r+i*o,d:e*o+i*r}}function Be(n,t,e,i=0){return Math.abs(n-e.x)<=e.w/2+i&&Math.abs(t-e.z)<=e.d/2+i}function go(n,t,e){return Be(n,t,e,0)}function gr(n,t){const e=t/2+.55;return{x:Math.sin(n)*e,z:Math.cos(n)*e}}function vn(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}const ys=[{id:"small",name:"Small Town",emoji:"🏘️",seed:101},{id:"bigcity",name:"Big City",emoji:"🏙️",seed:202},{id:"farm",name:"Farm",emoji:"🚜",seed:303},{id:"beach",name:"Beach",emoji:"🏖️",seed:404},{id:"snow",name:"Snow",emoji:"⛷️",seed:505},{id:"desert",name:"Desert",emoji:"🌵",seed:606},{id:"island",name:"Islands",emoji:"🏝️",seed:707},{id:"military",name:"FBI HQ",emoji:"🛡️",seed:808},{id:"random",name:"Surprise",emoji:"🎲",seed:909},{id:"blank",name:"Blank",emoji:"➕",seed:1}],Ya=["small","bigcity","farm","beach","snow","desert","island","military"];function Nn(n){return{population:28,animals:0,skyTop:"#7ec8ff",skyBottom:"#e7f6ff",fog:"#e7f6ff",ground:"#6fce58",ground2:"#5cb84a",walk:"all",pads:[],waters:[],ponds:[],fields:[],parks:[],roads:[],buildings:[],props:[],barriers:[],spawns:[],animalSpawns:[],hangouts:[],entries:[],padColor:"#f0d59a",style:n.id,...n}}function Ke(n,t,e){const i=n.size-.6;if(t<-i||t>i||e<-i||e>i)return!1;const s=n.pads.some(r=>go(t,e,r));if(n.walk==="pads"&&!s||n.waters.some(r=>go(t,e,r))&&!s)return!1;for(const r of n.ponds)if(Math.hypot(t-r.x,e-r.z)<r.r)return!1;return!0}function xu(n,t,e,i,s,r){const o=s-e,a=r-i,l=o*o+a*a||1;let c=((n-e)*o+(t-i)*a)/l;return c=Math.max(0,Math.min(1,c)),Math.hypot(n-(e+c*o),t-(i+c*a))}function pa(n,t,e){let i=1e9;for(const s of n.roads)i=Math.min(i,xu(t,e,s.ax,s.az,s.bx,s.bz)-s.width/2);return i}function vu(n,t,e){let i=1e9,s=t,r=e-1;for(const o of n.roads){const a=o.bx-o.ax,l=o.bz-o.az,c=a*a+l*l||1;let u=((t-o.ax)*a+(e-o.az)*l)/c;u=Math.max(0,Math.min(1,u));const h=o.ax+u*a,f=o.az+u*l,m=Math.hypot(t-h,e-f);m<i&&(i=m,s=h,r=f)}return{x:s,z:r}}function Mu(n,t,e){if(!n.roads.length)return 0;const i=vu(n,t,e),s=Math.atan2(i.x-t,i.z-e);return Math.round(s/(Math.PI/2))*(Math.PI/2)}function yc(n){return Ne(n.x,n.z,n.w,n.d,n.rot)}function yu(n,t,e,i,s,r,o){const a=Ne(t,e,i,s,r),l=[[a.x-a.w/2,a.z-a.d/2],[a.x+a.w/2,a.z-a.d/2],[a.x-a.w/2,a.z+a.d/2],[a.x+a.w/2,a.z+a.d/2],[a.x,a.z]];for(const[c,u]of l)if(!Ke(n,c,u))return!1;if(pa(n,t,e)<Math.max(a.w,a.d)/2+.65)return!1;for(const c of n.parks)if(Math.hypot(t-c.x,e-c.z)<c.r+Math.max(i,s)*.42)return!1;for(const c of n.ponds)if(Math.hypot(t-c.x,e-c.z)<c.r+Math.max(i,s)*.5)return!1;for(const c of n.buildings){const u=yc(c);if(Math.abs(a.x-u.x)<(a.w+u.w)/2+o&&Math.abs(a.z-u.z)<(a.d+u.d)/2+o)return!1}for(const c of n.barriers)if(Math.abs(a.x-c.x)<(a.w+c.w)/2+.4&&Math.abs(a.z-c.z)<(a.d+c.d)/2+.4)return!1;return!0}function ar(n,t,e,i){for(const s of n.buildings)if(Su(t,e,yc(s),i))return!0;return!1}function Su(n,t,e,i){return Math.abs(n-e.x)<=e.w/2+i&&Math.abs(t-e.z)<=e.d/2+i}function ae(n,t,e,i){const s=Mu(n,t,e);return yu(n,t,e,i.w,i.d,s,i.gap??1.05)?(n.buildings.push({x:t,z:e,w:i.w,d:i.d,h:i.h,rot:s,color:i.color,roof:i.roof,kind:i.kind,enterable:i.enterable}),!0):!1}function qn(n,t,e,i,s){n.buildings.push({x:t,z:e,w:s.w,d:s.d,h:s.h,rot:i,color:s.color,roof:s.roof,kind:s.kind,enterable:s.enterable})}function me(n,t,e,i,s,r,o,a){const l={ax:t,az:e,bx:i,bz:s,width:r,color:o,dashes:a};n.roads.push(l)}function fn(n,t){n.barriers.push(t)}function Fe(n,t,e,i,s={}){let r=0;const o=s.gap??2.4;for(;e>0&&r<900;){r++;const a=(i()*2-1)*(n.size-3),l=(i()*2-1)*(n.size-3);if(!Ke(n,a,l)||pa(n,a,l)<(s.road??1.8)||ar(n,a,l,1.3)||n.props.some(f=>Math.hypot(f.x-a,f.z-l)<o)||s.park&&!n.parks.some(f=>Math.hypot(f.x-a,f.z-l)<f.r-1)||s.field&&!n.fields.some(f=>go(a,l,f)))continue;const c=s.scale?.[0]??.85,u=s.scale?.[1]??1.25,h={kind:t,x:a,z:l,scale:c+i()*(u-c),rot:i()*Math.PI*2,color:s.color};n.props.push(h),e--}}function bu(n,t){for(const s of n.roads){const r=s.bx-s.ax,o=s.bz-s.az,a=Math.hypot(r,o)||1,l=r/a,c=o/a,u=-c,h=l,f=s.width/2+1.5;for(let m=2.5;m<a-2.5;m+=3.3)for(const p of[-1,1]){const x=s.ax+l*m+u*f*p,g=s.az+c*m+h*f*p;Ke(n,x,g)&&(ar(n,x,g,.35)||n.spawns.push({x,z:g}))}}const e=n.population+n.animals+8;let i=0;for(;n.spawns.length<e&&i<2e3;){i++;const s=(t()*2-1)*(n.size-2),r=(t()*2-1)*(n.size-2);Ke(n,s,r)&&(ar(n,s,r,.4)||(pa(n,s,r)<.4&&n.roads.length,n.spawns.push({x:s,z:r})))}if(n.animals>0&&n.animalSpawns.length<n.animals){for(const s of n.fields)for(let r=0;r<6;r++){const o=s.x+(t()-.5)*s.w*.7,a=s.z+(t()-.5)*s.d*.7;Ke(n,o,a)&&!ar(n,o,a,.5)&&n.animalSpawns.push({x:o,z:a})}for(;n.animalSpawns.length<n.animals;){const s=n.spawns[n.animalSpawns.length%n.spawns.length];n.animalSpawns.push({x:s.x,z:s.z})}}}function Eu(n){for(const t of n.buildings){if(!t.enterable)continue;const e=gr(t.rot,t.d),i=t.x+e.x,s=t.z+e.z;Ke(n,i,s)&&n.hangouts.push({x:i,z:s})}for(const t of n.parks)n.hangouts.push({x:t.x+t.r*.3,z:t.z}),n.hangouts.push({x:t.x,z:t.z+t.r*.25});if(n.hangouts.length<4)for(let t=0;t<Math.min(8,n.spawns.length);t++)n.hangouts.push(n.spawns[t])}function Tu(n){for(const t of n.roads){const e=[[t.ax,t.az,t.bx,t.bz],[t.bx,t.bz,t.ax,t.az]];for(const[i,s,r,o]of e){if(Math.max(Math.abs(i),Math.abs(s))<n.size*.55)continue;const a=r-i,l=o-s,c=Math.hypot(a,l)||1,u=a/c,h=l/c,f=Math.min(c*.62,Math.max(12,c-12)),m={x:i+u*f,z:s+h*f};if(!Ke(n,m.x,m.z))continue;const p={x:i-u*8,z:s-h*8};n.entries.push({points:[p,m]})}}if(!n.entries.length){const t=n.size,e=Math.min(10,t*.35);n.entries.push({points:[{x:0,z:t+8},{x:0,z:e}]}),n.entries.push({points:[{x:0,z:-t-8},{x:0,z:-e}]}),n.entries.push({points:[{x:t+8,z:0},{x:e,z:0}]}),n.entries.push({points:[{x:-t-8,z:0},{x:-e,z:0}]})}}function Fn(n,t){return bu(n,t),Eu(n),Tu(n),n}const _r=["#fff3d6","#ffd0c8","#c9ecff","#ffe7a3","#e4d4ff","#ffd6ea","#d9f5c8"],Za=["#e15b4c","#3d7ec9","#de8a2a","#6a8f3c","#8d5a3b","#d4537e"];function ki(n,t="house"){const e=t==="tower";return{w:e?7.2:4.3+n()*.8,d:e?7.2:3.8+n()*.7,h:e?8+n()*14:2.5+n()*.7,color:_r[n()*_r.length|0],roof:Za[n()*Za.length|0],kind:t,enterable:t!=="silo"}}function wu(n){const t=Nn({id:"small",name:"Small Town",emoji:"🏘️",seed:n,size:36,population:34,skyTop:"#79c8ff",skyBottom:"#e9f7ff",fog:"#e9f7ff",ground:"#67c84f",ground2:"#58b343"}),e=t.size,i=vn(n);me(t,-e,0,e,0,5.6,"#5c656e",!0),me(t,0,-e,0,e,5.6,"#5c656e",!0),t.parks.push({x:16,z:15,r:8,color:"#8edc68"}),t.ponds.push({x:17.2,z:16.2,r:2.05});const s={w:6.2,d:4.6,h:3.1,color:"#fff6ea",roof:"#e15b4c",kind:"shop",enterable:!0,gap:1.2};ae(t,-12,-10,s),ae(t,10,-12,{...s,color:"#e7f4ff",roof:"#3d7ec9"});const r=[-26,-16,-9,9,16,26];for(const o of r)for(const a of r)ae(t,o,a,ki(i,"house"));return Fe(t,"tree",10,i,{park:!0,road:1.2,gap:2.8,scale:[.9,1.35]}),Fe(t,"tree",8,i,{road:3.2,gap:4,scale:[.8,1.2]}),Fe(t,"bench",4,i,{park:!0,road:.5,gap:3}),Fn(t,i)}function Au(n){const t=Nn({id:"bigcity",name:"Big City",emoji:"🏙️",seed:n,size:58,population:60,skyTop:"#8ec6e6",skyBottom:"#e7eef3",fog:"#e7eef3",ground:"#c5ccd3",ground2:"#b7c0c8"}),e=t.size,i=vn(n);me(t,-e,0,e,0,8,"#4a515a",!0),me(t,0,-e,0,e,8,"#4a515a",!0);for(const r of[-24,24,-42,42])me(t,-e,r,e,r,5,"#555d67",!0),me(t,r,-e,r,e,5,"#555d67",!0);t.parks.push({x:24,z:24,r:6.5,color:"#7dce62"}),t.ponds.push({x:24,z:26.2,r:1.6});const s=[-48,-33,-15,15,33,48];for(const r of s)for(const o of s){const a=Math.hypot(r,o),l=ki(i,"tower");l.w=a<26?8:6.4,l.d=a<26?8:6.4,l.h=a<22?16+i()*14:a<40?7+i()*8:4.5+i()*3,l.color=["#d5e4f2","#c9d5e4","#ece7df","#b9cbe0","#f2efe8","#9fb4c9"][i()*6|0],l.roof="#8ea0b3",i()<.18&&a>30&&(l.kind="shop",l.h=3.4,l.w=7,l.d=5,l.roof="#de5d4e"),ae(t,r,o,l)}return qn(t,14,-14,Math.PI,{w:10,d:8,h:22,color:"#dfeaf5",roof:"#7f93a8",kind:"tower",enterable:!0}),Fe(t,"tree",7,i,{park:!0,road:1,gap:2.5}),Fe(t,"car",14,i,{road:.2,gap:7,scale:[.9,1.05]}),Fn(t,i)}function Ru(n){const t=Nn({id:"farm",name:"Farm",emoji:"🚜",seed:n,size:50,population:22,animals:8,skyTop:"#8fd4ff",skyBottom:"#f4ffe8",fog:"#f4ffe8",ground:"#86c85a",ground2:"#74b84c"}),e=t.size,i=vn(n);me(t,-e,4,e,4,5,"#c4a574",!1),me(t,-6,-e,-6,e,4.5,"#c4a574",!1),t.fields.push({x:18,z:-16,w:22,d:16,color:"#e2c84a"}),t.fields.push({x:20,z:22,w:20,d:14,color:"#6aaa3a"}),t.fields.push({x:-28,z:-18,w:16,d:18,color:"#d8b84a"}),t.fields.push({x:-30,z:20,w:18,d:16,color:"#7dba48"}),fn(t,{x:-30,z:12,w:18,d:.4,h:1.1,mode:"slow"}),fn(t,{x:-30,z:28,w:18,d:.4,h:1.1,mode:"slow"}),fn(t,{x:-39,z:20,w:.4,d:16,h:1.1,mode:"slow"}),fn(t,{x:-21,z:24,w:.4,d:8,h:1.1,mode:"slow"}),fn(t,{x:-21,z:14,w:.4,d:4,h:1.1,mode:"slow"});const s={w:10,d:7,h:4.2,color:"#c0392b",roof:"#7b241c",kind:"barn",enterable:!0,gap:1.4},r={w:5.2,d:4.4,h:3,color:"#fff1d6",roof:"#8d5a3b",kind:"house",enterable:!0};qn(t,16,-18,0,s),qn(t,22,18,Math.PI,{...s,w:8,d:6,color:"#a93226"}),qn(t,-16,-16,0,r),qn(t,14,22,Math.PI,{...r,color:"#f3e2c4"}),qn(t,28,-16,Math.PI/2,ki(i)),qn(t,-18,14,Math.PI/2,ki(i)),qn(t,12,-8,0,{w:3.2,d:3.2,h:7.5,color:"#d5d8dc",roof:"#e74c3c",kind:"silo",enterable:!1}),Fe(t,"tractor",3,i,{field:!0,road:2,gap:6,scale:[1,1.1],color:"#d35400"}),Fe(t,"tree",6,i,{road:3,gap:5});const o=i;for(let a=0;a<10;a++){const l=-30+(o()-.5)*12,c=20+(o()-.5)*10;Ke(t,l,c)&&t.animalSpawns.push({x:l,z:c})}return Fn(t,i)}function Cu(n){const t=Nn({id:"beach",name:"Beach",emoji:"🏖️",seed:n,size:46,population:30,skyTop:"#79d6ff",skyBottom:"#fff6df",fog:"#fff6df",ground:"#f0d08a",ground2:"#e4c27a",padColor:"#e7bf86"}),e=t.size,i=vn(n);t.waters.push({x:0,z:(16+e)/2,w:e*2,d:e-16,color:"#3ec4ea"}),t.pads.push({x:0,z:24,w:5,d:22,color:"#e0b56a"}),me(t,-e,8,e,8,4.2,"#e0b56a",!1),me(t,0,-e,0,8,5,"#d8c39a",!1);const s={w:6,d:4.4,h:3,color:"#fff0ea",roof:"#ff8fab",kind:"shop",enterable:!0};ae(t,-14,-2,s),ae(t,14,-4,{...s,color:"#e5fbff",roof:"#48b6d6"}),ae(t,-8,-14,{w:4.4,d:4,h:2.8,color:"#fff6d8",roof:"#f2a65a",kind:"hut",enterable:!0});for(const r of[-28,-20,20,28,-32,32])ae(t,r,-8,{w:4.6,d:4,h:2.7,color:_r[i()*7|0],roof:"#ffffff",kind:"hut",enterable:!0}),ae(t,r,-18,ki(i,"hut"));return ae(t,0,-16,{w:7,d:5,h:3.2,color:"#fffaf2",roof:"#ff6b6b",kind:"shop",enterable:!0}),Fe(t,"umbrella",8,i,{road:1.2,gap:3.2,scale:[.9,1.2]}),Fe(t,"palm",8,i,{road:2.5,gap:4,scale:[.9,1.3]}),Fn(t,i)}function Pu(n){const t=Nn({id:"snow",name:"Snow",emoji:"⛷️",seed:n,size:46,population:24,skyTop:"#c5e4ff",skyBottom:"#f7fbff",fog:"#f7fbff",ground:"#f4f7fb",ground2:"#e4eaf2"}),e=t.size,i=vn(n);me(t,-e,0,e,0,5.2,"#d5dde8",!1),me(t,2,-e,2,18,4.6,"#d5dde8",!1),t.parks.push({x:6,z:30,r:9,color:"#e7f2fb"}),t.ponds.push({x:-16,z:14,r:3.2}),t.lift={x1:-2,z1:8,x2:8,z2:34};const s={w:5,d:4.2,h:2.8,color:"#8d5a3b",roof:"#f7f7f7",kind:"cabin",enterable:!0};for(const[r,o]of[[-16,-8],[-24,-14],[-28,6],[16,-10],[24,-6],[18,8],[-18,-18],[28,6]])ae(t,r,o,{...s,color:i()>.5?"#8d5a3b":"#a97449"});return ae(t,-8,-12,{w:9,d:6,h:4,color:"#7a4e32",roof:"#efefef",kind:"lodge",enterable:!0,gap:1.3}),Fe(t,"pine",16,i,{road:2.2,gap:3.4,scale:[.8,1.45]}),Fe(t,"rock",5,i,{road:3,gap:4,scale:[.7,1.3],color:"#9aa7b5"}),Fn(t,i)}function Lu(n){const t=Nn({id:"desert",name:"Desert",emoji:"🌵",seed:n,size:48,population:22,skyTop:"#7ec0ea",skyBottom:"#ffe7c2",fog:"#ffe7c2",ground:"#e6c07a",ground2:"#dbb46c"}),e=t.size,i=vn(n);me(t,-e,2,e,2,5.4,"#c9b48a",!1),me(t,0,-e,0,e,4.6,"#c9b48a",!1);const s={w:5,d:4.4,h:2.9,color:"#e09858",roof:"#c47b3a",kind:"adobe",enterable:!0};for(const[r,o]of[[-14,-12],[-22,-10],[-16,14],[-24,16],[14,-14],[22,-12],[16,16],[24,12],[-8,18],[8,-18]])ae(t,r,o,{...s,color:i()>.5?"#e09858":"#d4844a",h:2.6+i()*1.2});return ae(t,12,6,{w:7,d:5,h:3.2,color:"#f4f1ea",roof:"#e74c3c",kind:"gas",enterable:!0,gap:1.4}),ae(t,-10,-16,{w:8,d:5.5,h:3.4,color:"#e8a15c",roof:"#f6e2b3",kind:"adobe",enterable:!0}),Fe(t,"cactus",14,i,{road:2.4,gap:3.6,scale:[.75,1.35]}),Fe(t,"rock",7,i,{road:3,gap:4.5,scale:[.6,1.4],color:"#c4a882"}),Fn(t,i)}function Iu(n){const t=Nn({id:"island",name:"Islands",emoji:"🏝️",seed:n,size:52,population:28,skyTop:"#6fd4ff",skyBottom:"#d9f7ff",fog:"#d9f7ff",ground:"#2eb6dc",ground2:"#49c6e6",walk:"pads",padColor:"#f2d59a"}),e=vn(n),i=[{x:-14,z:-2,w:26,d:24},{x:20,z:6,w:20,d:18},{x:-8,z:26,w:16,d:14},{x:4,z:2,w:14,d:4.6},{x:-12,z:14,w:4.6,d:12},{x:-8,z:40,w:5.2,d:24}];t.pads.push(...i),me(t,-8,52,-8,18,4.2,"#e0b56a",!1),me(t,-24,-2,-2,-2,4,"#e7d2a2",!1);const s={w:4.2,d:3.8,h:2.6,color:"#fff6ea",roof:"#ff7b7b",kind:"hut",enterable:!0,gap:1.1},r=[[-20,-6],[-18,4],[-8,-8],[-10,4],[16,2],[22,10],[24,4],[-10,24],[-4,28]],o=["#ff7b7b","#49c6e6","#ffe066","#b388ff"];for(const[a,l]of r)ae(t,a,l,{...s,color:_r[e()*7|0],roof:o[e()*o.length|0]});return ae(t,-6,-8,{w:3.2,d:3.2,h:8,color:"#fffaf2",roof:"#e74c3c",kind:"tower",enterable:!0,gap:1}),Fe(t,"palm",12,e,{road:1.5,gap:3.2,scale:[.85,1.3]}),Fn(t,e)}function Du(n){const t=Nn({id:"military",name:"FBI HQ",emoji:"🛡️",seed:n,size:50,population:34,skyTop:"#a9c6d8",skyBottom:"#e6eef2",fog:"#e6eef2",ground:"#9aa3ad",ground2:"#8d979f"}),e=t.size,i=vn(n);me(t,0,e,0,-10,6,"#4e555c",!0),me(t,-e,0,e,0,5.5,"#4e555c",!0),me(t,-30,-e,-30,e,4.5,"#555d66",!0),me(t,28,-20,28,e,4.5,"#555d66",!0),fn(t,{x:0,z:-40,w:70,d:.6,h:2.2,mode:"block"}),fn(t,{x:-38,z:0,w:.6,d:70,h:2.2,mode:"block"}),fn(t,{x:38,z:0,w:.6,d:70,h:2.2,mode:"block"}),fn(t,{x:-20,z:40,w:36,d:.6,h:2.2,mode:"block"}),fn(t,{x:20,z:40,w:30,d:.6,h:2.2,mode:"block"}),t.helipad={x:22,z:-18,r:6};const s={w:12,d:5,h:3.3,color:"#6d7a4e",roof:"#4e5838",kind:"hangar",enterable:!0,gap:1.3};return ae(t,-16,-16,s),ae(t,-16,16,{...s,color:"#5f6b46"}),ae(t,10,18,{w:8,d:6,h:5.5,color:"#243044",roof:"#1b2433",kind:"tower",enterable:!0,gap:1.4}),ae(t,16,6,{w:14,d:8,h:4.2,color:"#6a7270",roof:"#545c5a",kind:"hangar",enterable:!0,gap:1.5}),ae(t,-8,28,{w:6,d:5,h:3.2,color:"#d9dde2",roof:"#243044",kind:"house",enterable:!0}),ae(t,8,-8,ki(i,"house")),ae(t,-24,6,{w:5,d:4,h:3,color:"#cfd4c4",roof:"#4e5838",kind:"house",enterable:!0}),Fe(t,"crate",6,i,{road:2,gap:4,scale:[.7,1.1]}),Fn(t,i)}function Uu(n){const t=Nn({id:"blank",name:"Blank",emoji:"➕",seed:n,size:34,population:16,skyTop:"#8fd4ff",skyBottom:"#e7f8ff",fog:"#e7f8ff",ground:"#7ed957",ground2:"#69c84a"}),e=vn(n);return t.parks.push({x:0,z:0,r:4,color:"#8ee86a"}),Fn(t,e)}const Ja={small:wu,bigcity:Au,farm:Ru,beach:Cu,snow:Pu,desert:Lu,island:Iu,military:Du,blank:Uu};function _o(n,t){if(n==="random"){const s=t??909,r=Ya[Math.abs(s)%Ya.length],o=Ja[r](s);return o.style=r,o.id="random",o.name="Surprise",o.emoji="🎲",o}const e=ys.find(s=>s.id===n),i=t??e?.seed??1;return Ja[n](i)}const zu=14,Nu=460,Fu=40,$a=[1,7,16,28],xo=[16735603,3842303,16763196,8215807,3064446,16747586,16775146,3494e3,16743094,5032432],vo=[3494e3,2829634,7166330,1914199,4869737,2236987],Ss=[16769218,15843965,14724201,13010498,9262372,16767916],Mo=[2825490,5911320,13934615,1710618,10697515,3811946,7028522],Ka=["#ffb4a2","#ffe08a","#b8f2a2","#a0d8ff","#e0c3fc","#ffd6e8"],Ou=new Set(["tree","pine","palm","cactus","rock"]);function ja(n){const t={slime:0,bubble:0,giggle:0,waddle:0,rainbow:0,ice:0};let e=0,i=0;for(const r of n.people)if(r.alive){if(r.kind==="agent"){r.infection?t[r.infection]++:i++;continue}r.infection?t[r.infection]++:e++}let s=0;for(const r of Object.keys(t))s+=t[r];return{healthy:e,fbi:i,infected:s,byType:t}}function ma(n){let t=0;for(const e of n.people)e.alive&&e.infection&&t++;return t}function Se(n,t,e=0){n.silent||(t==="blorp"||t==="eep"||t==="giggle")&&n.sfx.some(i=>i.id===t)||n.sfx.length<10&&n.sfx.push({id:t,n:e})}function yo(n){return{id:n,alive:!0,kind:"person",x:0,z:0,y:0,yaw:0,aim:0,state:"wander",infection:null,wearOffAt:0,freezeUntil:0,dizzyUntil:0,immuneUntil:0,hideUntil:0,hideId:-1,alert:0,flash:0,hits:0,nettedUntil:0,grab:0,phase:0,wait:0,tx:0,tz:0,ox:0,oz:0,lx:0,lz:0,stuck:0,fleeT:0,cool:0,speedMul:1,scale:1,shirt:xo[0],pants:vo[0],skin:Ss[0],hair:Mo[0],hairStyle:0,vehicle:-1,shootCd:0,soapCd:0,netCd:0,hopUntil:0,knockX:0,knockZ:0,pinned:!1,sunglasses:!1}}function Bu(){return{alive:!1,skip:!1,kind:"poof",x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,scale:.3,color:16777215,rot:0,target:-1,inf:null}}function Qa(n,t){const e=t?.seed??n.seed,i=vn(e^2654435769),s={town:n,time:0,seed:e,rand:i,strength:t?.strength??"normal",fbiEnabled:t?.fbi!==!1,silent:!1,people:[],blobs:[],particles:Array.from({length:Nu},Bu),vehicles:[],placed:[],blockers:[],rains:[],removed:n.buildings.map(()=>!1),heli:{active:!1,x:0,y:16,z:0,yaw:0,mode:"in",angle:0,bomb:3},wavesSent:0,dispatchCount:0,sinceWave:10,nextId:1,nextBlob:1,siren:!1,chop:!1,banner:"",bannerT:0,geomDirty:!0,blockerDirty:!0,sfx:[],partCursor:0},r=n.spawns.length?n.spawns.slice():[{x:0,z:0}];for(let a=r.length-1;a>0;a--){const l=i()*(a+1)|0,c=r[a];r[a]=r[l],r[l]=c}for(let a=0;a<n.population;a++){const l=r[a%r.length],c=yo(s.nextId++),u=.4,h=Dn(s,l.x+(i()-.5)*u,l.z+(i()-.5)*u);c.x=h.x,c.z=h.z,c.lx=c.x,c.lz=c.z,c.yaw=i()*Math.PI*2,c.phase=i()*6,c.wait=i()*2.2,c.scale=.86+i()*.24,c.speedMul=.92+i()*.16,c.shirt=xo[i()*xo.length|0],c.pants=vo[i()*vo.length|0],c.skin=Ss[i()*Ss.length|0],c.hair=Mo[i()*Mo.length|0],c.hairStyle=i()*3|0,vr(s,c),s.people.push(c)}const o=n.animalSpawns.length?n.animalSpawns:r;for(let a=0;a<n.animals;a++){const l=o[a%o.length],c=yo(s.nextId++),u=Dn(s,l.x,l.z);c.kind="cow",c.x=u.x,c.z=u.z,c.lx=c.x,c.lz=c.z,c.scale=1,c.speedMul=.8,c.shirt=i()>.25?16775406:9063215,c.pants=6045744,c.skin=16775406,c.hair=6045744,c.yaw=i()*Math.PI*2,vr(s,c),s.people.push(c)}return s}function Le(n){const t=n.particles.length;for(let e=0;e<t;e++){const i=(n.partCursor+e)%t;if(!n.particles[i].alive){n.partCursor=(i+1)%t;const s=n.particles[i];return s.alive=!0,s.skip=!0,s.vx=s.vy=s.vz=0,s.rot=0,s.target=-1,s.inf=null,s.y=.2,s}}return null}function an(n,t,e,i,s,r,o,a="poof"){for(let l=0;l<r;l++){const c=Le(n);if(!c)return;const u=n.rand()*Math.PI*2,h=o*(.4+n.rand());c.kind=a,c.x=t,c.y=e,c.z=i,c.vx=Math.cos(u)*h,c.vz=Math.sin(u)*h,c.vy=.8+n.rand()*2.2,c.life=c.max=.35+n.rand()*.35,c.scale=.22+n.rand()*.22,c.color=s}}function ga(n,t,e,i){const s=Le(n);s&&(s.kind="ripple",s.x=t,s.y=.08,s.z=e,s.life=s.max=.6,s.scale=.4,s.color=i)}function Jn(n){return Number.parseInt(n.slice(1),16)}function xr(n,t,e,i,s=.32){const r=n.town,o=r.size-.4;if(t<-o||t>o||e<-o||e>o||!Ke(r,t,e))return!0;for(let a=0;a<r.buildings.length;a++){if(n.removed[a])continue;const l=r.buildings[a];if(Be(t,e,Ne(l.x,l.z,l.w,l.d,l.rot),s))return!0}for(const a of n.placed)if(!(!a.alive||a.kind==="fence")&&Be(t,e,Ne(a.x,a.z,a.w,a.d,a.rot),s))return!0;for(const a of r.barriers)if(a.mode==="block"&&Be(t,e,a,s))return!0;for(const a of n.blockers)if(!(!a.alive||!a.zombiesOnly)&&i&&Be(t,e,a,s))return!0;for(const a of n.vehicles)if(a.alive&&Be(t,e,Sc(a),s))return!0;for(const a of r.props){if(!Ou.has(a.kind))continue;const l=.28*a.scale+s;if(be(t,e,a.x,a.z)<l*l)return!0}return!1}function Ui(n,t,e){const i=n.town.size;if(Math.abs(t)>i||Math.abs(e)>i)return!0;for(let s=0;s<n.town.buildings.length;s++){if(n.removed[s])continue;const r=n.town.buildings[s];if(Be(t,e,Ne(r.x,r.z,r.w,r.d,r.rot),0))return!0}for(const s of n.placed)if(!(!s.alive||s.kind==="fence")&&Be(t,e,Ne(s.x,s.z,s.w,s.d,s.rot),0))return!0;for(const s of n.town.barriers)if(s.mode==="block"&&Be(t,e,s,0))return!0;return!1}function _n(n,t,e,i,s){for(let r=1;r<=5;r++){const o=r/6;if(Ui(n,t+(i-t)*o,e+(s-e)*o))return!0}return!1}function ku(n,t,e,i){let s=!1;for(const r of n.placed)!r.alive||r.kind!=="fence"||Be(t,e,Ne(r.x,r.z,r.w,r.d,r.rot),.15)&&(s=!0);for(const r of n.town.barriers)r.mode==="slow"&&Be(t,e,r,.15)&&(s=!0);return s?i?.28:.62:1}function Sc(n){return Math.abs(Math.cos(n.yaw))>=Math.abs(Math.sin(n.yaw))?{x:n.x,z:n.z,w:2.2,d:4.6}:{x:n.x,z:n.z,w:4.6,d:2.2}}function Dn(n,t,e){const i=n.town.size-1.1,s=(l,c)=>({x:mo(l,-i,i),z:mo(c,-i,i)}),r=(l,c)=>Ke(n.town,l,c)&&!xr(n,l,c,!1,.16),o=s(t,e);if(r(o.x,o.z))return{...o,ok:!0};for(let l=.7;l<=16;l+=.85)for(let c=0;c<10;c++){const u=c/10*Math.PI*2+l*.4,h=s(t+Math.cos(u)*l,e+Math.sin(u)*l);if(r(h.x,h.z))return{...h,ok:!0}}const a=n.town.spawns[0];return a&&r(a.x,a.z)?{x:a.x,z:a.z,ok:!0}:{...o,ok:!1}}function We(n,t){return!(!t.alive||t.infection||t.state==="hide"||t.state==="dizzy"||t.state==="hop"||t.immuneUntil>n.time)}function mn(n,t,e,i=0){if(!We(n,t))return!1;const s=Ee[e],r=gn[n.strength];t.infection=e,t.hits=0,t.grab=0,t.fleeT=0,t.cool=.35+n.rand()*.3,t.wearOffAt=s.wear>0?n.time+s.wear*r.time:0,e==="ice"?(t.state="frozen",t.freezeUntil=n.time+1.65):t.state="zombie";const o=Jn(s.color);return an(n,t.x,1,t.z,o,8,2.4),ga(n,t.x,t.z,o),Se(n,e==="giggle"?"giggle":e==="bubble"?"pop":e==="ice"?"ice":e==="rainbow"?"sparkle":e==="waddle"?"waddle":"blorp",o),i<2&&Hu(n,t,e,i+1),!0}function Hu(n,t,e,i){const r=.95*gn[n.strength].range;for(const o of n.people)o===t||o.kind==="agent"||We(n,o)&&(be(t.x,t.z,o.x,o.z)>r*r||_n(n,t.x,t.z,o.x,o.z)||mn(n,o,e,i))}function ps(n,t,e){if(!t.alive||!t.infection)return!1;if(Jn(Ee[t.infection].color),t.infection=null,t.state="dizzy",t.dizzyUntil=n.time+2.3,t.immuneUntil=n.time+3.3,t.hits=0,t.wearOffAt=0,t.freezeUntil=0,t.nettedUntil=0,t.grab=0,e==="gun"){const i=_u(t.knockX,t.knockZ)||1;t.knockX=t.knockX/i*3.2,t.knockZ=t.knockZ/i*3.2,an(n,t.x,1.2,t.z,16769354,7,3.4,"star"),Se(n,"star")}else an(n,t.x,1,t.z,14087423,8,2.2,"soap"),Se(n,"cure");return ga(n,t.x,t.z,e==="gun"?16769354:10147839),!0}function lr(n,t,e,i,s){for(const o of n.people)!o.alive||o.state==="hide"||!o.infection||be(o.x,o.z,t,e)>i*i||_n(n,t,e,o.x,o.z)||ps(n,o,s==="blast"?"blast":"soap");for(const o of n.blobs)o.alive&&be(o.x,o.z,t,e)<=i*i&&!_n(n,t,e,o.x,o.z)&&(o.alive=!1,an(n,o.x,.4,o.z,Jn(Ee[o.type].color),6,2));for(const o of n.particles)o.alive&&(o.kind!=="puddle"&&o.kind!=="bubble"&&o.kind!=="sparkle"||be(o.x,o.z,t,e)<=i*i&&(o.alive=!1));const r=Le(n);r&&(r.kind="dome",r.x=t,r.y=.2,r.z=e,r.life=r.max=s==="blast"?1.35:.45,r.scale=i,r.color=12577279),Se(n,"cure")}function Ds(n,t,e,i){let s=0,r=null;for(const p of n.blobs)p.alive&&(s++,(!r||p.age>r.age)&&(r=p));s>=zu&&r&&(r.alive=!1);const o=Dn(n,e,i);if(!o.ok&&!Ke(n.town,o.x,o.z))return Se(n,"bonk"),!1;const a=Ee[t],l=gn[n.strength];for(const p of n.people){if(!We(n,p))continue;const x=be(p.x,p.z,e,i),g=be(p.x,p.z,o.x,o.z);Math.min(x,g)<=1.35*1.35&&mn(n,p,t)}const c={id:n.nextBlob++,alive:!0,type:t,x:o.x,z:o.z,age:0,cool:.25,radius:a.blob},u=n.blobs.find(p=>!p.alive);u?Object.assign(u,c):n.blobs.push(c);const h=a.blob*l.range;for(const p of n.people)We(n,p)&&be(p.x,p.z,o.x,o.z)<=h*h&&!_n(n,o.x,o.z,p.x,p.z)&&mn(n,p,t);let f=null,m=6.5;for(const p of n.people){if(!We(n,p)||p.kind==="agent")continue;const x=Math.hypot(p.x-o.x,p.z-o.z);x<m&&!_n(n,o.x,o.z,p.x,p.z)&&(f=p,m=x)}return f&&mn(n,f,t),an(n,o.x,.5,o.z,Jn(a.color),10,2.6),ga(n,o.x,o.z,Jn(a.color)),Se(n,"splat"),!0}function bc(n){return n==="house"?{w:4.4,d:4,h:2.8}:n==="wall"?{w:4.6,d:.42,h:1.7}:{w:4.6,d:.28,h:1.05}}function Ec(n,t,e,i,s){if(n.placed.filter(u=>u.alive).length>=Fu)return!1;const r=bc(t),o=Ne(e,i,r.w,r.d,s),a=n.town.size-1;if(Math.abs(o.x)+o.w/2>a||Math.abs(o.z)+o.d/2>a)return!1;const l=[[o.x,o.z],[o.x-o.w/2,o.z-o.d/2],[o.x+o.w/2,o.z+o.d/2]];for(const[u,h]of l)if(!Ke(n.town,u,h))return!1;const c=.25;for(let u=0;u<n.town.buildings.length;u++){if(n.removed[u])continue;const h=n.town.buildings[u],f=Ne(h.x,h.z,h.w,h.d,h.rot);if(Math.abs(o.x-f.x)<(o.w+f.w)/2+c&&Math.abs(o.z-f.z)<(o.d+f.d)/2+c)return!1}for(const u of n.placed){if(!u.alive)continue;const h=Ne(u.x,u.z,u.w,u.d,u.rot);if(Math.abs(o.x-h.x)<(o.w+h.w)/2+c&&Math.abs(o.z-h.z)<(o.d+h.d)/2+c)return!1}return!0}function Gu(n,t,e,i,s){if(!Ec(n,t,e,i,s))return Se(n,"bonk"),!1;const r=bc(t),o=t==="house"?Ka[n.placed.length%Ka.length]:t==="wall"?"#e08b6a":"#f0d7a2";return n.placed.push({alive:!0,kind:t,x:e,z:i,w:r.w,d:r.d,h:r.h,rot:s,color:o,roof:t==="house"?"#e15b4c":o}),n.geomDirty=!0,Se(n,"click"),!0}function tl(n,t,e,i){for(const s of n.people)if(s.alive&&s.state==="hide"&&s.hideId===t){const r=Dn(n,e,i);s.x=r.x,s.z=r.z,s.state="wander",s.hideId=-1}}function Vu(n,t,e){for(let i=n.placed.length-1;i>=0;i--){const s=n.placed[i];if(s.alive&&Be(t,e,Ne(s.x,s.z,s.w,s.d,s.rot),.4))return s.alive=!1,s.kind==="house"&&tl(n,1e3+i,s.x,s.z),n.geomDirty=!0,Se(n,"click"),!0}for(let i=0;i<n.town.buildings.length;i++){if(n.removed[i])continue;const s=n.town.buildings[i];if(Be(t,e,Ne(s.x,s.z,s.w,s.d,s.rot),.3))return n.removed[i]=!0,tl(n,i,s.x,s.z),n.geomDirty=!0,Se(n,"click"),!0}return Se(n,"bonk"),!1}function Wu(n,t){if(t>=1e3){const s=n.placed[t-1e3];if(!s||!s.alive||s.kind!=="house")return null;const r=gr(s.rot,s.d);return{x:s.x,z:s.z,d:s.d,rot:s.rot,doorX:s.x+r.x,doorZ:s.z+r.z}}if(t<0||t>=n.town.buildings.length||n.removed[t])return null;const e=n.town.buildings[t],i=gr(e.rot,e.d);return{x:e.x,z:e.z,d:e.d,rot:e.rot,doorX:e.x+i.x,doorZ:e.z+i.z}}function Xu(n,t){let e=0;for(const i of n.people)i.alive&&i.state==="hide"&&i.hideId===t&&e++;return e}function qu(n,t,e){let i=null;const s=(r,o,a)=>{if(!a||Xu(n,r)>=3)return;const l=gr(o.rot,o.d),c=o.x+l.x,u=o.z+l.z,h=Math.hypot(c-t.x,u-t.z);h>e||(!i||h<i.d)&&(i={id:r,x:c,z:u,d:h})};for(let r=0;r<n.town.buildings.length;r++)n.removed[r]||s(r,n.town.buildings[r],n.town.buildings[r].enterable);for(let r=0;r<n.placed.length;r++){const o=n.placed[r];o.alive&&s(1e3+r,o,o.kind==="house")}return i}function vr(n,t){const e=n.town.hangouts.length?n.town.hangouts:n.town.spawns;if(e.length&&n.rand()<.8){const s=e[n.rand()*e.length|0];t.tx=s.x,t.tz=s.z;return}const i=Dn(n,t.x+(n.rand()-.5)*14,t.z+(n.rand()-.5)*14);t.tx=i.x,t.tz=i.z}function ms(n,t,e,i,s){let r=e,o=-1e9;const a=1.45,l=t.kind==="cow"?.45:.32,c=[0,.45,-.45,.95,-.95,1.5,-1.5,2.3,-2.3,Math.PI];for(const u of c){const h=e+u,f=t.x+Math.sin(h)*a,m=t.z+Math.cos(h)*a;if(xr(n,f,m,i,l))continue;const p=s(f,m)-Math.abs(u)*.1;p>o&&(o=p,r=h)}return r}function Yu(n,t,e,i,s){const r=t.kind==="cow"?.45:.32;xr(n,t.x+e,t.z,s,r)||(t.x+=e),xr(n,t.x,t.z+i,s,r)||(t.z+=i)}function bs(n,t,e,i,s,r){let o=i*ku(n,t.x,t.z,!!t.infection);t.nettedUntil>n.time&&(o*=.18);const a=Math.sin(e)*o*s+t.knockX*s*5,l=Math.cos(e)*o*s+t.knockZ*s*5;t.knockX*=Math.exp(-s*3.2),t.knockZ*=Math.exp(-s*3.2),Yu(n,t,a,l,r),t.phase+=s*(7+o*1.6),t.yaw=Mc(t.yaw,e,1-Math.exp(-s*7))}function Zu(n,t){const e=gn[n.strength];let i=null,s=1/0;for(const r of n.people){if(r===t||!r.alive||!r.infection||r.state==="hide")continue;const o=Ee[r.infection].notice*e.range*(t.kind==="cow"?.72:1),a=Math.hypot(r.x-t.x,r.z-t.z);a<o&&a<s&&(s=a,i=r)}for(const r of n.blobs){if(!r.alive)continue;const o=(Ee[r.type].notice+.2)*e.range,a=Math.hypot(r.x-t.x,r.z-t.z);a<o&&a<s&&(s=a,i=r)}for(const r of n.particles){if(!r.alive||r.kind!=="puddle")continue;const o=2.45*e.range,a=Math.hypot(r.x-t.x,r.z-t.z);a<o&&a<s&&(s=a,i=r)}return i}function Ju(n,t,e){let i=null,s=e;for(const r of n.people){if(r===t||!We(n,r))continue;const o=Math.hypot(r.x-t.x,r.z-t.z);o<s&&(s=o,i=r)}return i}function $u(n,t,e){if(!t.infection||t.state!=="zombie")return;const i=Ee[t.infection],s=gn[n.strength];if(t.cool-=e,!(t.cool>0))if(t.infection==="slime"){t.cool=.5;const r=Le(n);r&&(r.kind="puddle",r.inf="slime",r.x=t.x,r.z=t.z,r.y=.05,r.life=r.max=6.5,r.scale=.85,r.color=Jn(i.color))}else if(t.infection==="bubble")t.cool=1.05/s.move,Tc(n,t.x,t.z,n.rand()*Math.PI*2,i.color);else if(t.infection==="rainbow"){t.cool=i.chainEvery/Math.max(.4,s.move);const r=i.chain*s.range;let o=null,a=r;for(const l of n.people){if(!We(n,l))continue;const c=Math.hypot(l.x-t.x,l.z-t.z);c<a&&!_n(n,t.x,t.z,l.x,l.z)&&(a=c,o=l)}o&&wc(n,t.x,t.z,o)}else if(t.infection==="giggle"){t.cool=.45;const r=Le(n);r&&(r.kind="note",r.x=t.x,r.y=1.6,r.z=t.z,r.vy=1.4,r.life=r.max=.8,r.scale=.22,r.color=16769354),n.rand()<.4&&Se(n,"giggle")}else t.cool=.8}function Tc(n,t,e,i,s){const r=Le(n);r&&(r.kind="bubble",r.inf="bubble",r.x=t,r.y=1.1,r.z=e,r.vx=Math.sin(i)*2.4,r.vz=Math.cos(i)*2.4,r.vy=1.6,r.life=r.max=2.3,r.scale=.28,r.color=Jn(s))}function wc(n,t,e,i){const s=Le(n);s&&(s.kind="sparkle",s.inf="rainbow",s.x=t,s.y=1.3,s.z=e,s.target=n.people.indexOf(i),s.life=s.max=1.8,s.scale=.28,s.color=16734929)}function Ku(n,t,e){if(!t.alive)return;const i=gn[n.strength];if(t.infection&&t.state==="zombie"&&$u(n,t,e),t.kind==="agent"&&!t.infection&&(t.state==="agent"||t.state==="hop")){t.state==="hop"?ju(n,t):th(n,t,e);return}if(t.pinned)return;if(t.state==="hide"||t.state==="frozen"||t.state==="dizzy"){t.y=0;return}if(!t.infection&&t.state!=="zombie"){const c=Zu(n,t);if(c){t.state!=="flee"&&(t.state="flee",t.alert<=0&&(t.alert=1.25,Se(n,"eep"))),t.fleeT+=e;let u;const h=t.kind==="person"&&t.fleeT>.85?qu(n,t,8):null;if(h&&h.d<.85){t.state="hide",t.hideId=h.id,t.hideUntil=n.time+4.2+n.rand()*3.4,t.fleeT=0,t.y=0,an(n,h.x,.8,h.z,16777215,5,1.5);return}if(h&&h.d<7){const m=Math.atan2(h.x-t.x,h.z-t.z);u=ms(n,t,m,!1,(p,x)=>-Math.hypot(p-h.x,x-h.z))}else{const m=Math.atan2(t.x-c.x,t.z-c.z);u=ms(n,t,m,!1,(p,x)=>Math.hypot(p-c.x,x-c.z))}const f=(t.kind==="cow"?1.35:3.15)*t.speedMul;bs(n,t,u,f,e,!1)}else(t.kind==="cow"||t.state==="flee"||t.state==="wander")&&(t.state==="flee"&&(t.state="wander",t.fleeT=0,t.wait=.2),Lr(n,t,e,t.kind==="cow"?.55:1.32));return}if(t.kind==="cow"){Lr(n,t,e,.4);return}const s=20*i.range,r=Ju(n,t,s);if(!r){Lr(n,t,e,.7*Ee[t.infection].speed);return}const o=Math.atan2(r.x-t.x,r.z-t.z),a=ms(n,t,o,!0,(c,u)=>-Math.hypot(c-r.x,u-r.z)),l=1.28*Ee[t.infection].speed*i.move*t.speedMul;bs(n,t,a,l,e,!0)}function Lr(n,t,e,i){if(t.y=0,t.state!=="flee"&&(t.state=t.infection?"zombie":"wander"),t.wait>0){t.wait-=e,t.phase+=e*2;return}if(Math.hypot(t.tx-t.x,t.tz-t.z)<1.15){t.wait=.7+n.rand()*2.4,vr(n,t);return}const r=Math.atan2(t.tx-t.x,t.tz-t.z),o=ms(n,t,r,!!t.infection,()=>0);bs(n,t,o,i*t.speedMul,e,!!t.infection)}function ju(n,t,e){const s=1-(t.hopUntil-n.time)/.6,r=mo(s,0,1);t.x=t.ox+(t.tx-t.ox)*r,t.z=t.oz+(t.tz-t.oz)*r,t.y=Math.sin(r*Math.PI)*1.15,t.yaw=Math.atan2(t.tx-t.ox,t.tz-t.oz),n.time>=t.hopUntil&&(t.state="agent",t.y=0,t.x=t.tx,t.z=t.tz,t.shootCd=.35,t.soapCd=1.4,t.netCd=2.2)}function Qu(n,t){let e=null,i=16;for(const s of n.people){if(s===t||!s.alive||!s.infection||s.state==="hide")continue;const r=Math.hypot(s.x-t.x,s.z-t.z);r<i&&!_n(n,t.x,t.z,s.x,s.z)&&(e=s,i=r)}return e}function th(n,t,e){t.y=0,t.shootCd-=e,t.soapCd-=e,t.netCd-=e;let i=0,s=null,r=99;for(const a of n.people){if(a===t||!a.alive||!a.infection||a.state==="hide")continue;const l=Math.hypot(a.x-t.x,a.z-t.z);l<1.25&&i++,l<r&&(r=l,s=a)}if(s&&r<.85?t.grab+=e:t.grab=Math.max(0,t.grab-e*2),s&&t.immuneUntil<=n.time&&(t.grab>.72||i>=2&&r<1.05)){mn(n,t,s.infection),t.grab=0;return}const o=Qu(n,t);if(o){const a=Math.atan2(o.x-t.x,o.z-t.z);t.aim=Mc(t.aim,a,1-Math.exp(-e*10));const l=Math.hypot(o.x-t.x,o.z-t.z);if(t.shootCd<=0&&l<16){t.shootCd=.88;const c=(n.rand()-.5)*.1,u=a+c,h=18,f=Le(n);f&&(f.kind="dart",f.x=t.x+Math.sin(u)*.4,f.y=1.05,f.z=t.z+Math.cos(u)*.4,f.vx=Math.sin(u)*h,f.vz=Math.cos(u)*h,f.life=f.max=1.15,f.scale=.2,f.color=16769354,f.target=t.id);const m=Le(n);m&&(m.kind="muzzle",m.x=t.x+Math.sin(t.aim)*.55,m.y=1.05,m.z=t.z+Math.cos(t.aim)*.55,m.life=m.max=.08,m.scale=.45,m.color=16773544),Se(n,"pew")}if(t.soapCd<=0&&l<3.5){t.soapCd=3.4;for(let c=0;c<4;c++){const u=Le(n);if(!u)break;const h=a+(c-1.5)*.18;u.kind="soap",u.x=t.x+Math.sin(h)*.4,u.y=1,u.z=t.z+Math.cos(h)*.4,u.vx=Math.sin(h)*8,u.vz=Math.cos(h)*8,u.life=u.max=.45,u.scale=.22,u.color=14284543}Se(n,"pop")}if(t.netCd<=0&&l<11&&o.nettedUntil<=n.time){t.netCd=6.5;const c=Le(n);if(c){const u=a;c.kind="net",c.x=t.x,c.y=1,c.z=t.z,c.vx=Math.sin(u)*11,c.vz=Math.cos(u)*11,c.life=c.max=.9,c.scale=.55,c.color=16173381,c.target=n.people.indexOf(o)}}if(!t.pinned){let c=0,u=0;l<5?(c=t.x-o.x,u=t.z-o.z):l>8.2&&(c=o.x-t.x,u=o.z-t.z);const h=n.vehicles[t.vehicle];if(h&&h.alive&&l<6&&(c+=h.x-o.x,u+=h.z-o.z),c!==0||u!==0){const f=Math.atan2(c,u),m=ms(n,t,f,!1,()=>0);bs(n,t,m,l<5?2.5:2.35,e,!1)}}}else if(!t.pinned){const a=n.vehicles[t.vehicle];if(a&&a.alive&&Math.hypot(a.x-t.x,a.z-t.z)>3){const l=Math.atan2(a.x-t.x,a.z-t.z);bs(n,t,l,2,e,!1)}}}function eh(n,t,e){if(!t.alive)return;t.age+=e,t.cool-=e;const i=Ee[t.type],s=gn[n.strength];if(!(t.cool>0))if(t.type==="slime"){t.cool=.55;const r=Le(n);r&&(r.kind="puddle",r.inf="slime",r.x=t.x+(n.rand()-.5)*.4,r.z=t.z+(n.rand()-.5)*.4,r.y=.05,r.life=r.max=6.5,r.scale=1,r.color=Jn(i.color))}else if(t.type==="bubble")t.cool=.85,Tc(n,t.x,t.z,n.rand()*Math.PI*2,i.color);else if(t.type==="rainbow"){t.cool=i.chainEvery/Math.max(.45,s.move);const r=i.chain*s.range;let o=null,a=r;for(const l of n.people){if(!We(n,l))continue;const c=Math.hypot(l.x-t.x,l.z-t.z);c<a&&!_n(n,t.x,t.z,l.x,l.z)&&(a=c,o=l)}o&&wc(n,t.x,t.z,o)}else if(t.type==="giggle"){t.cool=.35;const r=Le(n);r&&(r.kind="note",r.x=t.x,r.y=.8,r.z=t.z,r.vy=1.2,r.life=r.max=.7,r.scale=.24,r.color=16769354)}else if(t.type==="ice"){t.cool=.4;const r=Le(n);r&&(r.kind="snow",r.x=t.x,r.y=.6,r.z=t.z,r.vy=.8,r.life=r.max=.8,r.scale=.16,r.color=15334399)}else t.cool=.6}function nh(n,t,e){if(!(!t.alive||t.skip)){if(t.life-=e,t.life<=0){t.alive=!1;return}if(t.kind==="dart"){const i=Math.hypot(t.vx,t.vz)*e,s=Math.max(1,Math.ceil(i/.45)),r=e/s;for(let o=0;o<s&&t.alive;o++){const a=t.x+t.vx*r,l=t.z+t.vz*r;if(Ui(n,a,l)){an(n,t.x,t.y,t.z,t.color,4,1.4,"splat"),t.alive=!1;break}t.x=a,t.z=l;for(const c of n.people)if(!(!c.alive||!c.infection||c.state==="hide")&&be(c.x,c.z,t.x,t.z)<.75*.75){c.hits++,c.flash=.14,c.knockX=t.vx*.12,c.knockZ=t.vz*.12,c.hits>=3?ps(n,c,"gun"):an(n,c.x,1.1,c.z,16773544,3,1.6,"star"),t.alive=!1;break}}return}if(t.kind==="net"){t.x+=t.vx*e,t.z+=t.vz*e;const i=n.people[t.target];if(i&&i.alive&&i.infection&&be(i.x,i.z,t.x,t.z)<.8*.8){i.nettedUntil=n.time+2.3;const s=Le(n);s&&(s.kind="netlock",s.target=t.target,s.life=s.max=2.3,s.scale=.9,s.color=16173381,s.x=i.x,s.z=i.z,s.y=.7),Se(n,"net"),t.alive=!1}return}if(t.kind==="netlock"){const i=n.people[t.target];if(!i||!i.alive||i.nettedUntil<n.time){t.alive=!1;return}t.x=i.x,t.z=i.z,t.y=.7;return}if(t.kind==="sparkle"){const i=n.people[t.target];if(!i||!i.alive||!We(n,i)){t.alive=!1;return}const s=i.x-t.x,r=i.z-t.z,o=Math.hypot(s,r)||.001,a=12*gn[n.strength].move,l=t.x+s/o*a*e,c=t.z+r/o*a*e;if(Ui(n,l,c)){t.alive=!1;return}t.x=l,t.z=c,t.y=1.15+Math.sin((t.max-t.life)*16)*.15,o<.7&&(mn(n,i,"rainbow"),t.alive=!1);return}if(t.kind==="bubble"){if(t.vy-=e*1.4,t.x+=t.vx*e,t.z+=t.vz*e,t.y+=t.vy*e,t.y<.2||Ui(n,t.x,t.z)){an(n,t.x,.4,t.z,t.color,3,1,"splat"),t.alive=!1;return}for(const i of n.people)if(We(n,i)&&be(i.x,i.z,t.x,t.z)<.55*.55){mn(n,i,"bubble"),t.alive=!1;return}return}if(t.kind==="soap"){if(t.vy<0){if(t.y+=t.vy*e,t.y>.35)return;for(const i of n.people)!i.alive||!i.infection||i.state==="hide"||be(i.x,i.z,t.x,t.z)<1.05*1.05&&ps(n,i,"soap");for(const i of n.blobs)i.alive&&be(i.x,i.z,t.x,t.z)<.9*.9&&(i.alive=!1);an(n,t.x,.2,t.z,14152703,3,1.2,"splat"),t.alive=!1;return}if(t.x+=t.vx*e,t.z+=t.vz*e,Ui(n,t.x,t.z)){t.alive=!1;return}for(const i of n.people)if(!(!i.alive||!i.infection||i.state==="hide")&&be(i.x,i.z,t.x,t.z)<.6*.6){ps(n,i,"soap"),t.alive=!1;return}return}if(t.kind==="puddle"){const i=.74*gn[n.strength].range;for(const s of n.people)We(n,s)&&be(s.x,s.z,t.x,t.z)<=i*i&&mn(n,s,t.inf??"slime");return}t.kind==="dome"||t.kind==="ripple"||t.kind==="muzzle"||(t.vy-=e*3,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.y<.05&&t.kind!=="splat"&&(t.y=.05))}}function ih(n){const t=gn[n.strength];for(const e of n.people){if(!e.alive||!e.infection||e.state==="hide")continue;const i=Ee[e.infection].touch*t.range;for(const s of n.people)s.kind!=="agent"&&We(n,s)&&be(s.x,s.z,e.x,e.z)<=i*i&&!_n(n,e.x,e.z,s.x,s.z)&&mn(n,s,e.infection)}for(const e of n.blobs){if(!e.alive)continue;const i=e.radius*t.range;for(const s of n.people)We(n,s)&&be(s.x,s.z,e.x,e.z)<=i*i&&!_n(n,e.x,e.z,s.x,s.z)&&mn(n,s,e.type)}}function sh(n,t){for(const e of n.people)if(e.alive){if(e.alert>0&&(e.alert-=t),e.flash>0&&(e.flash-=t),e.state==="frozen"&&n.time>=e.freezeUntil&&(e.state="zombie"),e.infection&&e.wearOffAt>0&&n.time>=e.wearOffAt&&ps(n,e,"wear"),e.state==="dizzy"&&n.time>=e.dizzyUntil&&(e.state=e.kind==="agent"&&!e.infection?"agent":"wander",e.wait=.3,e.y=0),e.state==="hide"&&n.time>=e.hideUntil){const i=Wu(n,e.hideId);if(i){const s=Dn(n,i.doorX,i.doorZ);e.x=s.x,e.z=s.z}e.state="wander",e.hideId=-1,e.wait=.2,e.fleeT=0}!e.pinned&&e.state!=="hide"&&e.state!=="hop"&&(Math.hypot(e.x-e.lx,e.z-e.lz)<.02?e.stuck+=t:e.stuck=0,e.lx=e.x,e.lz=e.z,e.stuck>.75&&e.state!=="frozen"&&e.state!=="dizzy"&&(e.yaw+=(n.rand()-.5)*2.5,vr(n,e),e.stuck=0))}}function _a(n){let t=0,e=0,i=0;for(const s of n.people)s.alive&&s.infection&&(t+=s.x,e+=s.z,i++);for(const s of n.blobs)s.alive&&(t+=s.x,e+=s.z,i++);return i?{x:t/i,z:e/i}:null}function Ac(n,t){let e=t;for(let o=0;o<n.length-1;o++){const a=n[o],l=n[o+1],c=l.x-a.x,u=l.z-a.z,h=Math.hypot(c,u)||1e-4;if(e<=h){const f=e/h;return{x:a.x+c*f,z:a.z+u*f,yaw:Math.atan2(c,u),done:!1}}e-=h}const i=n.length,s=n[Math.max(0,i-2)],r=n[i-1];return{x:r.x,z:r.z,yaw:Math.atan2(r.x-s.x,r.z-s.z),done:!0}}function rh(n){const t=_a(n)??{x:0,z:0},e=n.town.entries;if(!e.length)return[{x:0,z:n.town.size+8},{x:t.x*.2,z:Math.min(n.town.size-6,8)}];const i=e.map((r,o)=>{const a=r.points[r.points.length-1];return{i:o,d:Math.hypot(a.x-t.x,a.z-t.z)}}).sort((r,o)=>r.d-o.d),s=i[n.dispatchCount%i.length];return e[s.i].points.map(r=>({x:r.x,z:r.z}))}function Rc(n){if(n.dispatchCount>=6)return;const t=rh(n),e=Ac(t,0),i={alive:!0,x:e.x,z:e.z,yaw:e.yaw,path:t,dist:0,state:"drive",dropped:!1,wave:n.wavesSent,agents:n.wavesSent>=2?4:3};n.vehicles.push(i),n.dispatchCount++,n.banner="FBI incoming!",n.bannerT=3.2,Se(n,"click")}function oh(n){return n.vehicles.some(t=>t.alive)?!0:n.people.some(t=>t.alive&&t.kind==="agent"&&!t.infection)}function ah(n){for(const t of n.vehicles)t.alive=!1;for(const t of n.people)t.alive&&t.kind==="agent"&&!t.infection&&(an(n,t.x,1,t.z,10147839,4,1.5),t.alive=!1);for(const t of n.blockers)t.alive=!1;n.heli.active=!1,n.blockerDirty=!0,n.siren=!1,n.chop=!1}function lh(n,t){if(n.fbiEnabled=t,!t){ah(n),n.banner="",n.bannerT=0;return}ma(n)>0&&!oh(n)&&n.dispatchCount<6&&(Rc(n),n.sinceWave=0)}function ch(n,t){n.sinceWave+=t,n.fbiEnabled&&(n.wavesSent>=$a.length||n.dispatchCount>=6||ma(n)<$a[n.wavesSent]||n.wavesSent>0&&n.sinceWave<3||(Rc(n),n.wavesSent++,n.sinceWave=0))}function uh(n,t){const e=_a(n)??{x:t.x+Math.sin(t.yaw)*8,z:t.z+Math.cos(t.yaw)*8};let i=e.x-t.x,s=e.z-t.z;const r=Math.hypot(i,s)||1;i/=r,s/=r,t.yaw=Math.atan2(i,s);const o=Math.cos(t.yaw),a=-Math.sin(t.yaw),l=Math.abs(s)>=Math.abs(i),c=t.x+i*3.3,u=t.z+s*3.3,h={alive:!0,x:c,z:u,w:l?3.4:.28,d:l?.28:3.4,h:.9,kind:"tape",zombiesOnly:!0},f={alive:!0,x:c,z:u,w:l?2.8:.5,d:l?.5:2.8,h:.85,kind:"barricade",zombiesOnly:!0};n.blockers.push(h,f),n.blockerDirty=!0;const m=t.agents;for(let p=0;p<m&&!(n.people.length>=150);p++){const x=(p-(m-1)/2)*1.35,g=Dn(n,t.x-i*1.2+o*x,t.z-s*1.2+a*x),d=yo(n.nextId++);d.kind="agent",d.state="hop",d.sunglasses=!0,d.shirt=1976900,d.pants=1316896,d.skin=Ss[n.rand()*Ss.length|0],d.hair=1710618,d.hairStyle=0,d.scale=.98+n.rand()*.08,d.x=t.x+o*x*.3,d.z=t.z+a*x*.3,d.ox=d.x,d.oz=d.z,d.tx=g.x,d.tz=g.z,d.hopUntil=n.time+.6,d.immuneUntil=n.time+.7,d.vehicle=n.vehicles.indexOf(t),d.yaw=t.yaw,d.aim=t.yaw,n.people.push(d)}}function hh(n,t){n.siren=!1;for(const e of n.vehicles)if(e.alive&&e.state==="drive"){n.siren=!0,e.dist+=t*13;const i=Ac(e.path,e.dist);e.dist>8&&Ui(n,i.x,i.z)?(e.state="park",e.x=i.x,e.z=i.z,e.yaw=i.yaw):(e.x=i.x,e.z=i.z,e.yaw=i.yaw),i.done&&(e.state="park"),e.state==="park"&&!e.dropped&&(e.dropped=!0,uh(n,e))}for(const e of n.people)if(!(!e.alive||e.state==="hide"||e.state==="hop"||e.pinned))for(const i of n.vehicles){if(!i.alive)continue;const s=Sc(i),r=e.kind==="cow"?.45:.32;if(!Be(e.x,e.z,s,r))continue;const o=e.x-s.x,a=e.z-s.z,l=s.w/2+r-Math.abs(o),c=s.d/2+r-Math.abs(a);l<c?e.x+=Math.sign(o||1)*(l+.02):e.z+=Math.sign(a||1)*(c+.02)}}function fh(n,t){const e=ma(n),i=n.fbiEnabled&&e>=14,s=n.heli;if(!n.fbiEnabled){s.active=!1,n.chop=!1;return}if(i&&!s.active&&(s.active=!0,s.mode="in",s.x=-n.town.size-12,s.z=0,s.y=16,s.bomb=2.5,s.angle=0),!s.active){n.chop=!1;return}n.chop=!0;const r=_a(n)??{x:0,z:0};if(!i&&s.mode!=="out"&&(s.mode="out"),s.mode==="in"){const o=r.x+16,a=r.z,l=o-s.x,c=a-s.z,u=Math.hypot(l,c)||1,h=Math.min(u,22*t);s.x+=l/u*h,s.z+=c/u*h,s.yaw=Math.atan2(l,c),s.y=16,u<2&&(s.mode="circle")}else if(s.mode==="circle"){s.angle+=t*.45;const o=16;s.x=r.x+Math.cos(s.angle)*o,s.z=r.z+Math.sin(s.angle)*o,s.y=14.5+Math.sin(n.time*.8)*.35,s.yaw=s.angle+Math.PI/2,s.bomb-=t,s.bomb<=0&&(s.bomb=7.5,lr(n,r.x+Math.cos(s.angle)*3,r.z+Math.sin(s.angle)*3,3.2,"soap"))}else{const o=-n.town.size-20-s.x,a=-s.z,l=Math.hypot(o,a)||1;s.x+=o/l*22*t,s.z+=a/l*22*t,s.yaw=Math.atan2(o,a),Math.abs(s.x)>n.town.size+14&&(s.active=!1)}}function dh(n,t){for(const e of n.rains){if(e.life-=t,e.next-=t,e.life<=0||e.next>0)continue;e.next=.09;const i=n.rand()*Math.PI*2,s=Math.sqrt(n.rand())*e.radius,r=e.x+Math.cos(i)*s,o=e.z+Math.sin(i)*s,a=Le(n);a&&(a.kind="soap",a.x=r,a.y=7,a.z=o,a.vy=-9,a.life=a.max=1.1,a.scale=.2,a.color=14152703)}n.rains.some(e=>e.life<=0)&&(n.rains=n.rains.filter(e=>e.life>0))}function ph(n,t,e){const i=Dn(n,t,e);n.rains.push({x:i.x,z:i.z,life:3.3,next:0,radius:7}),Se(n,"cure")}function Ir(n,t){if(!(t<=0)){t=Math.min(t,.05),n.time+=t,ch(n,t),hh(n,t),fh(n,t);for(const e of n.particles)nh(n,e,t);for(const e of n.blobs)eh(n,e,t);dh(n,t);for(const e of n.people)Ku(n,e,t);ih(n),sh(n,t);for(const e of n.particles)e.skip=!1}}function Cc(n,t,e){const i=t.size;n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,e,e),n.fillStyle=t.ground,n.fillRect(0,0,e,e),n.setTransform(e/(2*i),0,0,-e/(2*i),e/2,e/2);const s=mh(t.seed);n.save(),n.fillStyle=t.ground2;for(let r=0;r<420;r++){const o=(s()*2-1)*i,a=(s()*2-1)*i,l=.15+s()*.55;n.globalAlpha=.18+s()*.2,n.beginPath(),n.ellipse(o,a,l,l*(.6+s()*.6),s()*3,0,Math.PI*2),n.fill()}n.restore();for(const r of t.fields){n.fillStyle=r.color||"#d8c056",n.fillRect(r.x-r.w/2,r.z-r.d/2,r.w,r.d),n.strokeStyle="rgba(255,255,255,0.25)",n.lineWidth=.12;const o=Math.max(2,Math.floor(r.d/1.4));for(let a=1;a<o;a++){const l=r.z-r.d/2+r.d*a/o;n.beginPath(),n.moveTo(r.x-r.w/2+.3,l),n.lineTo(r.x+r.w/2-.3,l),n.stroke()}}for(const r of t.parks)n.fillStyle=r.color,n.beginPath(),n.arc(r.x,r.z,r.r,0,Math.PI*2),n.fill();for(const r of t.pads)_h(n,r.x-r.w/2,r.z-r.d/2,r.w,r.d,.4),n.fillStyle=t.padColor,n.fill();for(const r of t.waters)n.fillStyle=r.color||"#3ec4ea",n.globalAlpha=.95,n.fillRect(r.x-r.w/2,r.z-r.d/2,r.w,r.d),n.globalAlpha=1;for(const r of t.ponds){const o=n.createRadialGradient(r.x,r.z,r.r*.1,r.x,r.z,r.r);o.addColorStop(0,"#d8f7ff"),o.addColorStop(1,"#3aa7d6"),n.fillStyle=o,n.beginPath(),n.arc(r.x,r.z,r.r,0,Math.PI*2),n.fill()}for(const r of t.roads)n.strokeStyle=gh(r.color,-18),n.lineWidth=r.width+.7,n.lineCap="round",n.beginPath(),n.moveTo(r.ax,r.az),n.lineTo(r.bx,r.bz),n.stroke(),n.strokeStyle=r.color,n.lineWidth=r.width,n.beginPath(),n.moveTo(r.ax,r.az),n.lineTo(r.bx,r.bz),n.stroke(),r.dashes&&(n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=.18,n.setLineDash([1.1,1.3]),n.beginPath(),n.moveTo(r.ax,r.az),n.lineTo(r.bx,r.bz),n.stroke(),n.setLineDash([]));for(const r of t.barriers)n.fillStyle=r.mode==="block"?"#6a7380":"#e6d2a2",n.fillRect(r.x-r.w/2,r.z-r.d/2,r.w,r.d);if(t.helipad){const r=t.helipad;n.strokeStyle="#f2d34a",n.lineWidth=.45,n.beginPath(),n.arc(r.x,r.z,r.r,0,Math.PI*2),n.stroke(),n.beginPath(),n.arc(r.x,r.z,r.r*.55,0,Math.PI*2),n.stroke()}for(const r of t.buildings){const o=Ne(r.x,r.z,r.w,r.d,r.rot);n.fillStyle="rgba(0,0,0,0.08)",n.fillRect(o.x-o.w/2,o.z-o.d/2,o.w,o.d)}n.setTransform(1,0,0,1,0,0)}function mh(n){let t=n>>>0||1;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function gh(n,t){const e=Number.parseInt(n.slice(1),16),i=Math.max(0,Math.min(255,(e>>16&255)+t)),s=Math.max(0,Math.min(255,(e>>8&255)+t)),r=Math.max(0,Math.min(255,(e&255)+t));return`rgb(${i},${s},${r})`}function _h(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}const xh={slime:"#3dce4a",bubble:"#3aa0ff",giggle:"#ffc93c",waddle:"#b06bff",rainbow:"#ff5ad1",ice:"#7adfff"};function $t(n){return`<svg viewBox="0 0 64 64" aria-hidden="true">${n}</svg>`}const tn={slime:$t('<ellipse cx="32" cy="38" rx="18" ry="14" fill="#7dff57"/><circle cx="25" cy="36" r="3" fill="#173024"/><circle cx="39" cy="36" r="3" fill="#173024"/><path d="M26 44 Q32 49 38 44" stroke="#173024" stroke-width="2.4" fill="none" stroke-linecap="round"/>'),bubble:$t('<circle cx="24" cy="40" r="12" fill="#7ecbff"/><circle cx="42" cy="30" r="9" fill="#d7f4ff" stroke="#3aa0ff" stroke-width="3"/><circle cx="34" cy="18" r="5" fill="#fff" stroke="#3aa0ff" stroke-width="2"/>'),giggle:$t('<circle cx="32" cy="32" r="20" fill="#ffe14a"/><path d="M20 28 Q24 22 28 28" stroke="#243044" stroke-width="3" fill="none"/><path d="M36 28 Q40 22 44 28" stroke="#243044" stroke-width="3" fill="none"/><path d="M22 38 Q32 50 42 38" stroke="#243044" stroke-width="3" fill="none" stroke-linecap="round"/>'),waddle:$t('<circle cx="32" cy="16" r="8" fill="#c9a0ff"/><path d="M32 24 v16" stroke="#7a45c4" stroke-width="6" stroke-linecap="round"/><path d="M14 30 H50" stroke="#7a45c4" stroke-width="6" stroke-linecap="round"/><path d="M24 40 l-6 14 M40 40 l6 14" stroke="#7a45c4" stroke-width="6" stroke-linecap="round"/>'),rainbow:$t('<path d="M10 40 Q32 8 54 40" stroke="#ff5a5a" stroke-width="5" fill="none"/><path d="M16 40 Q32 16 48 40" stroke="#ffd23a" stroke-width="5" fill="none"/><path d="M22 40 Q32 24 42 40" stroke="#3dce4a" stroke-width="5" fill="none"/><path d="M27 40 Q32 32 37 40" stroke="#3aa0ff" stroke-width="5" fill="none"/>'),ice:$t('<rect x="16" y="16" width="32" height="32" rx="8" fill="#dff7ff" stroke="#7adfff" stroke-width="4"/><circle cx="26" cy="30" r="3" fill="#246"/> <circle cx="38" cy="30" r="3" fill="#246"/><path d="M26 40 Q32 44 38 40" stroke="#246" stroke-width="2" fill="none"/>'),slow:$t('<ellipse cx="34" cy="40" rx="16" ry="10" fill="#8fd18a"/><circle cx="18" cy="36" r="8" fill="#b6e6a8"/><circle cx="15" cy="35" r="1.6" fill="#243"/><path d="M12 30 q8-10 14-2" stroke="#243" stroke-width="2" fill="none"/>'),normal:$t('<circle cx="32" cy="14" r="8" fill="#ffd0b5"/><path d="M32 22 v16 M22 30 h20 M26 38 l-4 14 M38 38 l4 14" stroke="#3aa0ff" stroke-width="6" stroke-linecap="round"/>'),super:$t('<path d="M34 6 L26 30 h12 L28 58 L46 26 H32 Z" fill="#ffb703" stroke="#243044" stroke-width="3" stroke-linejoin="round"/>'),cure:$t('<circle cx="32" cy="34" r="16" fill="#d7f4ff" stroke="#3aa0ff" stroke-width="3"/><circle cx="22" cy="28" r="4" fill="#fff"/><circle cx="40" cy="24" r="3" fill="#fff"/><path d="M32 18 v-8 M32 10 h-6 M32 10 h6" stroke="#3aa0ff" stroke-width="3"/>'),rain:$t('<ellipse cx="32" cy="26" rx="16" ry="10" fill="#fff"/><path d="M22 40 q2 8 0 10 M32 38 q2 10 0 14 M42 40 q2 8 0 10" stroke="#3aa0ff" stroke-width="3" stroke-linecap="round"/>'),build:$t('<path d="M10 30 L32 14 L54 30 V52 H10 Z" fill="#ffb4a2" stroke="#243044" stroke-width="3"/><rect x="26" y="36" width="12" height="16" fill="#fff"/>'),spectate:$t('<ellipse cx="32" cy="32" rx="20" ry="12" fill="#fff" stroke="#243044" stroke-width="3"/><circle cx="32" cy="32" r="6" fill="#3aa0ff"/>'),slowmo:$t('<circle cx="32" cy="32" r="18" fill="#fff" stroke="#243044" stroke-width="3"/><path d="M32 18 v16 l10 6" stroke="#243044" stroke-width="3" stroke-linecap="round"/>'),pause:$t('<rect x="18" y="14" width="8" height="36" rx="3" fill="#243044"/><rect x="38" y="14" width="8" height="36" rx="3" fill="#243044"/>'),reset:$t('<path d="M32 12 a18 18 0 1 1-12 30" stroke="#243044" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M18 14 v12 h12" fill="none" stroke="#243044" stroke-width="5" stroke-linejoin="round"/>'),towns:$t('<path d="M8 34 L22 20 L36 34 V52 H8 Z" fill="#ffd0c8"/><path d="M30 30 L46 18 L60 30 V52 H30 Z" fill="#c9ecff"/>'),orbit:$t('<path d="M32 14 a16 16 0 1 1-12 8" stroke="#243044" stroke-width="4" fill="none"/><path d="M18 14 l6 8 l8-4" fill="#ffb703"/>'),pan:$t('<path d="M32 8 v48 M8 32 h48" stroke="#243044" stroke-width="5"/><path d="M32 8 l-7 8 h14 z M32 56 l-7-8 h14 z M8 32 l8-7 v14 z M56 32 l-8-7 v14 z" fill="#3aa0ff"/>'),fbi:$t('<path d="M32 8 L52 16 V32 C52 46 32 56 32 56 C32 56 12 46 12 32 V16 Z" fill="#1e2a44"/><text x="32" y="36" text-anchor="middle" font-size="14" font-weight="700" fill="#ffe14a">FBI</text>'),sound:$t('<path d="M12 26 h10 l12-10 v32 L22 38 H12 Z" fill="#243044"/><path d="M42 24 q8 8 0 16" stroke="#243044" stroke-width="4" fill="none"/><path d="M46 18 q14 14 0 28" stroke="#3dce4a" stroke-width="4" fill="none"/>'),mute:$t('<path d="M12 26 h10 l12-10 v32 L22 38 H12 Z" fill="#243044"/><path d="M40 24 l16 16 M56 24 L40 40" stroke="#ff5a5a" stroke-width="4"/>'),house:$t('<path d="M8 30 L32 12 L56 30 V54 H8 Z" fill="#ffd0c8" stroke="#243044" stroke-width="3"/><rect x="26" y="36" width="12" height="18" fill="#6b3f2a"/>'),wall:$t('<rect x="8" y="18" width="48" height="30" rx="3" fill="#e08b6a" stroke="#243044" stroke-width="3"/><path d="M8 28 h48 M8 38 h48 M24 18 v30 M40 18 v30" stroke="#243044" stroke-width="2"/>'),fence:$t('<path d="M12 20 v32 M32 16 v36 M52 20 v32 M8 28 h48 M8 42 h48" stroke="#c4894a" stroke-width="5" stroke-linecap="round"/>'),erase:$t('<path d="M18 40 L34 16 L50 28 L34 52 Z" fill="#ff8fab" stroke="#243044" stroke-width="3"/><path d="M14 50 h22" stroke="#243044" stroke-width="4" stroke-linecap="round"/>'),rotate:$t('<path d="M18 24 a16 16 0 1 1-4 14" stroke="#243044" stroke-width="5" fill="none"/><path d="M18 12 v14 h12" fill="none" stroke="#ffb703" stroke-width="5"/>'),prev:$t('<path d="M40 12 L20 32 L40 52" fill="none" stroke="#243044" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),next:$t('<path d="M24 12 L44 32 L24 52" fill="none" stroke="#243044" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'),play:$t('<path d="M22 12 L52 32 L22 52 Z" fill="#243044"/>'),close:$t('<path d="M16 16 L48 48 M48 16 L16 48" stroke="#243044" stroke-width="6" stroke-linecap="round"/>')};function vh(){const n=document.createElement("div");n.id="ui",n.innerHTML=`
    <div id="topbar"></div>
    <div id="banner"></div>
    <div id="spectatebar"></div>
    <div id="buildbar"></div>
    <div id="toolbar"></div>
    <div id="pauseoverlay"><button type="button" data-act="pause" aria-label="Play">${tn.play}</button></div>
    <div id="lobby">
      <div class="hero"><div class="mascot"></div><h1>Slime Town</h1></div>
      <div class="sheet">
        <div id="townrow"></div>
        <div class="lobby-actions">
          <button type="button" id="play" data-act="play">Play</button>
          <button type="button" class="btn" data-act="fbi" aria-label="FBI">${tn.fbi}</button>
          <button type="button" class="btn" data-act="sound" aria-label="Sound">${tn.sound}</button>
          <button type="button" class="btn" data-act="closemenu" aria-label="Back" hidden>${tn.close}</button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(n);const t=n.querySelector("#topbar"),e=[],i=(p,x,g)=>{const d=document.createElement("div");d.className="chip",d.innerHTML=`<i style="background:${x}"></i><b>0</b>`,d.setAttribute("aria-label",g),t.appendChild(d),e.push({key:p,el:d,num:d.querySelector("b")})};i("healthy","#8fd36a","Healthy");for(const p of es)i(p,xh[p],p);i("fbi","#1e2a44","FBI"),i("time","#ffd36b","Time");const s=n.querySelector("#toolbar"),r=(p,x,g,d="")=>{const M=document.createElement("button");return M.type="button",M.className="btn",M.dataset.act=p,d&&(M.dataset.type=d),(p==="infect"||p==="cure"||p==="rain"||p==="house"||p==="wall"||p==="fence")&&(M.dataset.drag="1"),M.setAttribute("aria-label",g),M.innerHTML=tn[x]||"",s.appendChild(M),M};for(const p of es)r("infect",p,p,p);for(const p of["slow","normal","super"]){const x=r("strength",p==="normal"?"normal":p==="slow"?"slow":"super",p,p);x.classList.add("stack");const g=p==="slow"?"Slow":p==="normal"?"Normal":"Super";x.insertAdjacentHTML("beforeend",`<span class="lbl">${g}</span>`)}r("cure","cure","Cure blast"),r("rain","rain","Soap rain"),r("build","build","Build"),r("spectate","spectate","Watch"),r("slowmo","slowmo","Slow motion"),r("pause","pause","Pause"),r("reset","reset","Reset"),r("towns","towns","Towns"),r("cam","orbit","Camera"),r("fbi","fbi","FBI"),r("sound","sound","Sound");const o=n.querySelector("#buildbar");for(const[p,x,g]of[["house","house","House"],["wall","wall","Wall"],["fence","fence","Fence"],["rotate","rotate","Turn"],["erase","erase","Erase"]]){const d=document.createElement("button");d.type="button",d.className="btn",d.dataset.act=p,p!=="rotate"&&(d.dataset.drag="1"),d.setAttribute("aria-label",g),d.innerHTML=tn[x],o.appendChild(d)}const a=n.querySelector("#spectatebar");for(const[p,x,g]of[["prev","prev","Previous"],["next","next","Next"],["spectate","close","Stop watching"]]){const d=document.createElement("button");d.type="button",d.className="btn",d.dataset.act=p,d.setAttribute("aria-label",g),d.innerHTML=tn[x],a.appendChild(d)}const l=n.querySelector("#townrow");for(const p of ys){const x=document.createElement("button");x.type="button",x.className="town-card",x.dataset.act="card",x.dataset.town=p.id,x.innerHTML=`<canvas width="480" height="480"></canvas><div class="name"><span>${p.name}</span><span class="pop"></span></div>`,l.appendChild(x)}const c=n.querySelector("#banner"),u=n.querySelector("#lobby"),h=n.querySelector("#pauseoverlay"),f=n.querySelector('[data-act="closemenu"]');function m(p,x){const g=l.querySelector(`[data-town="${p}"]`),d=g.querySelector("canvas"),M=_o(p,x);Cc(d.getContext("2d"),M,480);const S=g.querySelector(".pop");S.textContent=`${M.population+M.animals}`}for(const p of ys)m(p.id,p.seed);return{root:n,setLobby(p,x){u.style.display=p?"flex":"none",t.style.display=p?"none":"flex",s.style.display=p?"none":"flex",f.hidden=!x},setPaused(p){h.classList.toggle("show",p)},setTool(p){n.querySelectorAll("#toolbar .btn, #buildbar .btn").forEach(x=>{const g=x,d=g.dataset.type||g.dataset.act;g.classList.toggle("on",!!p&&d===p)})},setStrength(p){n.querySelectorAll('[data-act="strength"]').forEach(x=>{x.classList.toggle("on",x.dataset.type===p)})},setFlags(p){n.querySelectorAll('[data-act="fbi"]').forEach(g=>g.classList.toggle("on",p.fbi)),n.querySelectorAll('[data-act="sound"]').forEach(g=>{g.classList.toggle("on",p.sound),g.innerHTML=p.sound?tn.sound:tn.mute}),n.querySelector('[data-act="slowmo"]')?.classList.toggle("on",p.slow),n.querySelector('#toolbar [data-act="spectate"]')?.classList.toggle("on",p.spectate),n.querySelector('[data-act="build"]')?.classList.toggle("on",p.build);const x=n.querySelector('#toolbar [data-act="cam"]');x&&(x.innerHTML=p.cam==="orbit"?tn.orbit:tn.pan),o.classList.toggle("show",p.build),a.classList.toggle("show",p.spectate)},setCounts(p,x){const g={healthy:String(p.healthy),fbi:String(p.fbi),time:Mh(x)};for(const M of es)g[M]=String(p.byType[M]);let d=0;for(const M of es)d+=p.byType[M];t.dataset.healthy=String(p.healthy),t.dataset.infected=String(d),t.dataset.fbi=String(p.fbi);for(const M of e){const S=g[M.key];M.num.textContent!==S&&(M.num.textContent=S,M.el.classList.remove("pop"),M.el.offsetWidth,M.el.classList.add("pop")),es.includes(M.key)&&M.el.classList.toggle("dim",S==="0")}},setBanner(p){c.textContent=p,c.classList.toggle("show",!!p)},nudge(p){n.querySelector('[data-type="slime"]')?.classList.toggle("nudge",p)},paintCard:m,selectCard(p){l.querySelectorAll(".town-card").forEach(x=>x.classList.toggle("on",x.dataset.town===p))}}}function Mh(n){const t=Math.max(0,Math.floor(n)),e=Math.floor(t/60),i=t%60;return`${e}:${i.toString().padStart(2,"0")}`}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="170",yh=0,el=1,Sh=2,Pc=1,bh=2,Rn=3,$n=0,ke=1,ze=2,Zn=0,Fi=1,nl=2,il=3,sl=4,Eh=5,oi=100,Th=101,wh=102,Ah=103,Rh=104,Ch=200,Ph=201,Lh=202,Ih=203,So=204,bo=205,Dh=206,Uh=207,zh=208,Nh=209,Fh=210,Oh=211,Bh=212,kh=213,Hh=214,Eo=0,To=1,wo=2,Hi=3,Ao=4,Ro=5,Co=6,Po=7,va=0,Gh=1,Vh=2,Ln=0,Wh=1,Xh=2,qh=3,Yh=4,Zh=5,Jh=6,$h=7,Lc=300,Gi=301,Vi=302,Lo=303,Io=304,wr=306,Do=1e3,li=1001,Uo=1002,Xe=1003,Kh=1004,Us=1005,dn=1006,Dr=1007,ci=1008,Un=1009,Ic=1010,Dc=1011,Es=1012,Ma=1013,ui=1014,pn=1015,Cs=1016,ya=1017,Sa=1018,Wi=1020,Uc=35902,zc=1021,Nc=1022,ln=1023,Fc=1024,Oc=1025,Oi=1026,Xi=1027,ba=1028,Ea=1029,Bc=1030,Ta=1031,wa=1033,cr=33776,ur=33777,hr=33778,fr=33779,zo=35840,No=35841,Fo=35842,Oo=35843,Bo=36196,ko=37492,Ho=37496,Go=37808,Vo=37809,Wo=37810,Xo=37811,qo=37812,Yo=37813,Zo=37814,Jo=37815,$o=37816,Ko=37817,jo=37818,Qo=37819,ta=37820,ea=37821,dr=36492,na=36494,ia=36495,kc=36283,sa=36284,ra=36285,oa=36286,jh=3200,Qh=3201,Hc=0,tf=1,Yn="",Pe="srgb",Zi="srgb-linear",Ar="linear",te="srgb",xi=7680,rl=519,ef=512,nf=513,sf=514,Gc=515,rf=516,of=517,af=518,lf=519,ol=35044,al="300 es",Pn=2e3,Mr=2001;class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ll=1234567;const gs=Math.PI/180,Ts=180/Math.PI;function mi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]).toLowerCase()}function Te(n,t,e){return Math.max(t,Math.min(e,n))}function Aa(n,t){return(n%t+t)%t}function cf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function uf(n,t,e){return n!==t?(e-n)/(t-n):0}function _s(n,t,e){return(1-e)*n+e*t}function hf(n,t,e,i){return _s(n,t,1-Math.exp(-e*i))}function ff(n,t=1){return t-Math.abs(Aa(n,t*2)-t)}function df(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function pf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function mf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function gf(n,t){return n+Math.random()*(t-n)}function _f(n){return n*(.5-Math.random())}function xf(n){n!==void 0&&(ll=n);let t=ll+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vf(n){return n*gs}function Mf(n){return n*Ts}function yf(n){return(n&n-1)===0&&n!==0}function Sf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ef(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function De(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ns={DEG2RAD:gs,RAD2DEG:Ts,generateUUID:mi,clamp:Te,euclideanModulo:Aa,mapLinear:cf,inverseLerp:uf,lerp:_s,damp:hf,pingpong:ff,smoothstep:df,smootherstep:pf,randInt:mf,randFloat:gf,randFloatSpread:_f,seededRandom:xf,degToRad:vf,radToDeg:Mf,isPowerOfTwo:yf,ceilPowerOfTwo:Sf,floorPowerOfTwo:bf,setQuaternionFromProperEuler:Ef,normalize:De,denormalize:Di};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,i,s,r,o,a,l,c){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],p=i[8],x=s[0],g=s[3],d=s[6],M=s[1],S=s[4],_=s[7],R=s[2],w=s[5],A=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*g+a*S+l*w,r[6]=o*d+a*_+l*A,r[1]=c*x+u*M+h*R,r[4]=c*g+u*S+h*w,r[7]=c*d+u*_+h*A,r[2]=f*x+m*M+p*R,r[5]=f*g+m*S+p*w,r[8]=f*d+m*_+p*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,p=e*h+i*f+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ur.makeScale(t,e)),this}rotate(t){return this.premultiply(Ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ur=new zt;function Vc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){const n=yr("canvas");return n.style.display="block",n}const cl={};function hs(n){n in cl||(cl[n]=!0,console.warn(n))}function wf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Af(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Rf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Yt={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(n.r=In(n.r),n.g=In(n.g),n.b=In(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(n.r=Bi(n.r),n.g=Bi(n.g),n.b=Bi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yn?Ar:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Bi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ul=[.64,.33,.3,.6,.15,.06],hl=[.2126,.7152,.0722],fl=[.3127,.329],dl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Zi]:{primaries:ul,whitePoint:fl,transfer:Ar,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:hl,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:ul,whitePoint:fl,transfer:te,toXYZ:dl,fromXYZ:pl,luminanceCoefficients:hl,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let vi;class Cf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=yr("canvas")),vi.width=t.width,vi.height=t.height;const i=vi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Pf=0;class Wc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zr(s[o].image)):r.push(zr(s[o]))}else r=zr(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function zr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lf=0;class Ie extends Ji{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,i=li,s=li,r=dn,o=ci,a=ln,l=Un,c=Ie.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=mi(),this.name="",this.source=new Wc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Do:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Do:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Lc;Ie.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],p=l[9],x=l[2],g=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(m+1)/2,R=(d+1)/2,w=(u+f)/4,A=(h+x)/4,P=(p+g)/4;return S>_&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=A/i):_>R?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=P/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=A/r,s=P/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class If extends Ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ie(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends If{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xc extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Df extends Ie{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],m=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==f||c!==m||u!==p){let g=1-a;const d=l*f+c*m+u*p+h*x,M=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const R=Math.sqrt(S),w=Math.atan2(R,d*M);g=Math.sin(g*w)/R,a=Math.sin(a*w)/R}const _=a*M;if(l=l*g+f*_,c=c*g+m*_,u=u*g+p*_,h=h*g+x*_,g===1-a){const R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*m-c*f,t[e+1]=l*p+u*f+c*h-a*m,t[e+2]=c*p+u*m+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*p,this._y=c*m*h-f*u*p,this._z=c*u*p+f*m*h,this._w=c*u*h-f*m*p;break;case"YXZ":this._x=f*u*h+c*m*p,this._y=c*m*h-f*u*p,this._z=c*u*p-f*m*h,this._w=c*u*h+f*m*p;break;case"ZXY":this._x=f*u*h-c*m*p,this._y=c*m*h+f*u*p,this._z=c*u*p+f*m*h,this._w=c*u*h-f*m*p;break;case"ZYX":this._x=f*u*h-c*m*p,this._y=c*m*h+f*u*p,this._z=c*u*p-f*m*h,this._w=c*u*h+f*m*p;break;case"YZX":this._x=f*u*h+c*m*p,this._y=c*m*h+f*u*p,this._z=c*u*p-f*m*h,this._w=c*u*h-f*m*p;break;case"XZY":this._x=f*u*h-c*m*p,this._y=c*m*h-f*u*p,this._z=c*u*p+f*m*h,this._w=c*u*h+f*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,i=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Nr.copy(this).projectOnVector(t),this.sub(Nr)}reflect(t){return this.sub(Nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Nr=new I,ml=new fi;class gi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(en.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(en.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=en.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,en):en.fromBufferAttribute(r,o),en.applyMatrix4(t.matrixWorld),this.expandByPoint(en);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zs.copy(i.boundingBox)),zs.applyMatrix4(t.matrixWorld),this.union(zs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,en),en.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Ns.subVectors(this.max,is),Mi.subVectors(t.a,is),yi.subVectors(t.b,is),Si.subVectors(t.c,is),kn.subVectors(yi,Mi),Hn.subVectors(Si,yi),jn.subVectors(Mi,Si);let e=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-jn.z,jn.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,jn.z,0,-jn.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-jn.y,jn.x,0];return!Fr(e,Mi,yi,Si,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Fr(e,Mi,yi,Si,Ns))?!1:(Fs.crossVectors(kn,Hn),e=[Fs.x,Fs.y,Fs.z],Fr(e,Mi,yi,Si,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,en).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(en).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const bn=[new I,new I,new I,new I,new I,new I,new I,new I],en=new I,zs=new gi,Mi=new I,yi=new I,Si=new I,kn=new I,Hn=new I,jn=new I,is=new I,Ns=new I,Fs=new I,Qn=new I;function Fr(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qn.fromArray(n,r);const a=s.x*Math.abs(Qn.x)+s.y*Math.abs(Qn.y)+s.z*Math.abs(Qn.z),l=t.dot(Qn),c=e.dot(Qn),u=i.dot(Qn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Uf=new gi,ss=new I,Or=new I;class $i{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Uf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);const e=ss.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ss,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(Or)),this.expandByPoint(ss.copy(t.center).sub(Or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const En=new I,Br=new I,Os=new I,Gn=new I,kr=new I,Bs=new I,Hr=new I;class Ra{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Br.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Gn.copy(this.origin).sub(Br);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=Gn.dot(this.direction),l=-Gn.dot(Os),c=Gn.lengthSq(),u=Math.abs(1-o*o);let h,f,m,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Br).addScaledVector(Os,f),m}intersectSphere(t,e){En.subVectors(t.center,this.origin);const i=En.dot(this.direction),s=En.dot(En)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,i,s,r){kr.subVectors(e,t),Bs.subVectors(i,t),Hr.crossVectors(kr,Bs);let o=this.direction.dot(Hr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Gn.subVectors(this.origin,t);const l=a*this.direction.dot(Bs.crossVectors(Gn,Bs));if(l<0)return null;const c=a*this.direction.dot(kr.cross(Gn));if(c<0||l+c>o)return null;const u=-a*Gn.dot(Hr);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,i,s,r,o,a,l,c,u,h,f,m,p,x,g){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,m,p,x,g)}set(t,e,i,s,r,o,a,l,c,u,h,f,m,p,x,g){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=p,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/bi.setFromMatrixColumn(t,0).length(),r=1/bi.setFromMatrixColumn(t,1).length(),o=1/bi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,m=l*h,p=c*u,x=c*h;e[0]=f+x*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,m=l*h,p=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,m=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-m,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=p*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+p,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*l,m=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-p,e[2]=p*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,Nf)}lookAt(t,e,i){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Vn.crossVectors(i,Ge),Vn.lengthSq()===0&&(Math.abs(i.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Vn.crossVectors(i,Ge)),Vn.normalize(),ks.crossVectors(Ge,Vn),s[0]=Vn.x,s[4]=ks.x,s[8]=Ge.x,s[1]=Vn.y,s[5]=ks.y,s[9]=Ge.y,s[2]=Vn.z,s[6]=ks.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],p=i[2],x=i[6],g=i[10],d=i[14],M=i[3],S=i[7],_=i[11],R=i[15],w=s[0],A=s[4],P=s[8],b=s[12],v=s[1],C=s[5],k=s[9],F=s[13],X=s[2],G=s[6],Y=s[10],J=s[14],V=s[3],rt=s[7],at=s[11],xt=s[15];return r[0]=o*w+a*v+l*X+c*V,r[4]=o*A+a*C+l*G+c*rt,r[8]=o*P+a*k+l*Y+c*at,r[12]=o*b+a*F+l*J+c*xt,r[1]=u*w+h*v+f*X+m*V,r[5]=u*A+h*C+f*G+m*rt,r[9]=u*P+h*k+f*Y+m*at,r[13]=u*b+h*F+f*J+m*xt,r[2]=p*w+x*v+g*X+d*V,r[6]=p*A+x*C+g*G+d*rt,r[10]=p*P+x*k+g*Y+d*at,r[14]=p*b+x*F+g*J+d*xt,r[3]=M*w+S*v+_*X+R*V,r[7]=M*A+S*C+_*G+R*rt,r[11]=M*P+S*k+_*Y+R*at,r[15]=M*b+S*F+_*J+R*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],m=t[14],p=t[3],x=t[7],g=t[11],d=t[15];return p*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*m-i*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+g*(+e*c*h-e*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+d*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],m=t[11],p=t[12],x=t[13],g=t[14],d=t[15],M=h*g*c-x*f*c+x*l*m-a*g*m-h*l*d+a*f*d,S=p*f*c-u*g*c-p*l*m+o*g*m+u*l*d-o*f*d,_=u*x*c-p*h*c+p*a*m-o*x*m-u*a*d+o*h*d,R=p*h*l-u*x*l-p*a*f+o*x*f+u*a*g-o*h*g,w=e*M+i*S+s*_+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return t[0]=M*A,t[1]=(x*f*r-h*g*r-x*s*m+i*g*m+h*s*d-i*f*d)*A,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*d+i*l*d)*A,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*m-i*l*m)*A,t[4]=S*A,t[5]=(u*g*r-p*f*r+p*s*m-e*g*m-u*s*d+e*f*d)*A,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*d-e*l*d)*A,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*m+e*l*m)*A,t[8]=_*A,t[9]=(p*h*r-u*x*r-p*i*m+e*x*m+u*i*d-e*h*d)*A,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*d+e*a*d)*A,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*m-e*a*m)*A,t[12]=R*A,t[13]=(u*x*s-p*h*s+p*i*f-e*x*f-u*i*g+e*h*g)*A,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*A,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*A,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,p=r*h,x=o*u,g=o*h,d=a*h,M=l*c,S=l*u,_=l*h,R=i.x,w=i.y,A=i.z;return s[0]=(1-(x+d))*R,s[1]=(m+_)*R,s[2]=(p-S)*R,s[3]=0,s[4]=(m-_)*w,s[5]=(1-(f+d))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(p+S)*A,s[9]=(g-M)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=bi.set(s[0],s[1],s[2]).length();const o=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],nn.copy(this);const c=1/r,u=1/o,h=1/a;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=u,nn.elements[5]*=u,nn.elements[6]*=u,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,e.setFromRotationMatrix(nn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Pn){const l=this.elements,c=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let m,p;if(a===Pn)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Mr)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Pn){const l=this.elements,c=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*c,m=(i+s)*u;let p,x;if(a===Pn)p=(o+r)*h,x=-2*h;else if(a===Mr)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const bi=new I,nn=new ee,zf=new I(0,0,0),Nf=new I(1,1,1),Vn=new I,ks=new I,Ge=new I,gl=new ee,_l=new fi;class xn{constructor(t=0,e=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _l.setFromEuler(this),this.setFromQuaternion(_l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Ca{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ff=0;const xl=new I,Ei=new fi,Tn=new ee,Hs=new I,rs=new I,Of=new I,Bf=new fi,vl=new I(1,0,0),Ml=new I(0,1,0),yl=new I(0,0,1),Sl={type:"added"},kf={type:"removed"},Ti={type:"childadded",child:null},Gr={type:"childremoved",child:null};class _e extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_e.DEFAULT_UP.clone();const t=new I,e=new xn,i=new fi,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new zt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=_e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(t,e){return Ei.setFromAxisAngle(t,e),this.quaternion.premultiply(Ei),this}rotateX(t){return this.rotateOnAxis(vl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return xl.copy(t).applyQuaternion(this.quaternion),this.position.add(xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hs.copy(t):Hs.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(rs,Hs,this.up):Tn.lookAt(Hs,rs,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Tn),this.quaternion.premultiply(Ei.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sl),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sl),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}_e.DEFAULT_UP=new I(0,1,0);_e.DEFAULT_MATRIX_AUTO_UPDATE=!0;_e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const sn=new I,wn=new I,Vr=new I,An=new I,wi=new I,Ai=new I,bl=new I,Wr=new I,Xr=new I,qr=new I,Yr=new de,Zr=new de,Jr=new de;class on{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),sn.subVectors(t,e),s.cross(sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){sn.subVectors(s,e),wn.subVectors(i,e),Vr.subVectors(t,e);const o=sn.dot(sn),a=sn.dot(wn),l=sn.dot(Vr),c=wn.dot(wn),u=wn.dot(Vr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-m-p,p,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(o,An.y),l.addScaledVector(a,An.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yr.setScalar(0),Zr.setScalar(0),Jr.setScalar(0),Yr.fromBufferAttribute(t,e),Zr.fromBufferAttribute(t,i),Jr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yr,r.x),o.addScaledVector(Zr,r.y),o.addScaledVector(Jr,r.z),o}static isFrontFacing(t,e,i,s){return sn.subVectors(i,e),wn.subVectors(t,e),sn.cross(wn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),sn.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return on.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return on.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return on.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return on.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return on.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;wi.subVectors(s,i),Ai.subVectors(r,i),Wr.subVectors(t,i);const l=wi.dot(Wr),c=Ai.dot(Wr);if(l<=0&&c<=0)return e.copy(i);Xr.subVectors(t,s);const u=wi.dot(Xr),h=Ai.dot(Xr);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(wi,o);qr.subVectors(t,r);const m=wi.dot(qr),p=Ai.dot(qr);if(p>=0&&m<=p)return e.copy(r);const x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Ai,a);const g=u*p-m*h;if(g<=0&&h-u>=0&&m-p>=0)return bl.subVectors(r,s),a=(h-u)/(h-u+(m-p)),e.copy(s).addScaledVector(bl,a);const d=1/(g+x+f);return o=x*d,a=f*d,e.copy(i).addScaledVector(wi,o).addScaledVector(Ai,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function $r(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Tt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Yt.workingColorSpace){if(t=Aa(t,1),e=Te(e,0,1),i=Te(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=$r(o,r,t+1/3),this.g=$r(o,r,t),this.b=$r(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const i=qc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Yt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Te(Ce.r*255,0,255))*65536+Math.round(Te(Ce.g*255,0,255))*256+Math.round(Te(Ce.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Pe){Yt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,s=Ce.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Gs);const i=_s(Wn.h,Gs.h,e),s=_s(Wn.s,Gs.s,e),r=_s(Wn.l,Gs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new Tt;Tt.NAMES=qc;let Hf=0;class Ki extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=mi(),this.name="",this.blending=Fi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=So,this.blendDst=bo,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xi,this.stencilZFail=xi,this.stencilZPass=xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(i.blending=this.blending),this.side!==$n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==So&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Je extends Ki{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pe=new I,Vs=new pt;class qe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Vs.fromBufferAttribute(this,e),Vs.applyMatrix3(t),this.setXY(e,Vs.x,Vs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix3(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyMatrix4(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.applyNormalMatrix(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pe.fromBufferAttribute(this,e),pe.transformDirection(t),this.setXYZ(e,pe.x,pe.y,pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Di(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=De(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),i=De(i,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}}class Yc extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Zc extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Gf=0;const Ze=new ee,Kr=new _e,Ri=new I,Ve=new gi,os=new gi,ye=new I;class we extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vc(t)?Zc:Yc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,i){return Ze.makeTranslation(t,e,i),this.applyMatrix4(Ze),this}scale(t,e,i){return Ze.makeScale(t,e,i),this.applyMatrix4(Ze),this}lookAt(t){return Kr.lookAt(t),Kr.updateMatrix(),this.applyMatrix4(Kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const i=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];os.setFromBufferAttribute(a),this.morphTargetsRelative?(ye.addVectors(Ve.min,os.min),Ve.expandByPoint(ye),ye.addVectors(Ve.max,os.max),Ve.expandByPoint(ye)):(Ve.expandByPoint(os.min),Ve.expandByPoint(os.max))}Ve.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ye));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ye.fromBufferAttribute(a,c),l&&(Ri.fromBufferAttribute(t,c),ye.add(Ri)),s=Math.max(s,i.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new I,l[P]=new I;const c=new I,u=new I,h=new I,f=new pt,m=new pt,p=new pt,x=new I,g=new I;function d(P,b,v){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,v),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,b),p.fromBufferAttribute(r,v),u.sub(c),h.sub(c),m.sub(f),p.sub(f);const C=1/(m.x*p.y-p.x*m.y);isFinite(C)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-m.y).multiplyScalar(C),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(C),a[P].add(x),a[b].add(x),a[v].add(x),l[P].add(g),l[b].add(g),l[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,b=M.length;P<b;++P){const v=M[P],C=v.start,k=v.count;for(let F=C,X=C+k;F<X;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const S=new I,_=new I,R=new I,w=new I;function A(P){R.fromBufferAttribute(s,P),w.copy(R);const b=a[P];S.copy(b),S.sub(R.multiplyScalar(R.dot(b))).normalize(),_.crossVectors(w,b);const C=_.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,C)}for(let P=0,b=M.length;P<b;++P){const v=M[P],C=v.start,k=v.count;for(let F=C,X=C+k;F<X;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let d=0;d<u;d++)f[p++]=c[m++]}return new qe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=t(f,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const El=new ee,ti=new Ra,Ws=new $i,Tl=new I,Xs=new I,qs=new I,Ys=new I,jr=new I,Zs=new I,wl=new I,Js=new I;class Ht extends _e{constructor(t=new we,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Zs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(jr.fromBufferAttribute(h,t),o?Zs.addScaledVector(jr,u):Zs.addScaledVector(jr.sub(e),u))}e.add(Zs)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ws.copy(i.boundingSphere),Ws.applyMatrix4(r),ti.copy(t.ray).recast(t.near),!(Ws.containsPoint(ti.origin)===!1&&(ti.intersectSphere(Ws,Tl)===null||ti.origin.distanceToSquared(Tl)>(t.far-t.near)**2))&&(El.copy(r).invert(),ti.copy(t.ray).applyMatrix4(El),!(i.boundingBox!==null&&ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ti)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],d=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=M,R=S;_<R;_+=3){const w=a.getX(_),A=a.getX(_+1),P=a.getX(_+2);s=$s(this,d,t,i,c,u,h,w,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){const M=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=$s(this,o,t,i,c,u,h,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){const g=f[p],d=o[g.materialIndex],M=Math.max(g.start,m.start),S=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=M,R=S;_<R;_+=3){const w=_,A=_+1,P=_+2;s=$s(this,d,t,i,c,u,h,w,A,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=p,d=x;g<d;g+=3){const M=g,S=g+1,_=g+2;s=$s(this,o,t,i,c,u,h,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Vf(n,t,e,i,s,r,o,a){let l;if(t.side===ke?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===$n,a),l===null)return null;Js.copy(a),Js.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Js);return c<e.near||c>e.far?null:{distance:c,point:Js.clone(),object:n}}function $s(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Xs),n.getVertexPosition(l,qs),n.getVertexPosition(c,Ys);const u=Vf(n,t,e,i,Xs,qs,Ys,wl);if(u){const h=new I;on.getBarycoord(wl,Xs,qs,Ys,h),s&&(u.uv=on.getInterpolatedAttribute(s,a,l,c,h,new pt)),r&&(u.uv1=on.getInterpolatedAttribute(r,a,l,c,h,new pt)),o&&(u.normal=on.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};on.getNormal(Xs,qs,Ys,f.normal),u.face=f,u.barycoord=h}return u}class fe extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(h,2));function p(x,g,d,M,S,_,R,w,A,P,b){const v=_/A,C=R/P,k=_/2,F=R/2,X=w/2,G=A+1,Y=P+1;let J=0,V=0;const rt=new I;for(let at=0;at<Y;at++){const xt=at*C-F;for(let It=0;It<G;It++){const Bt=It*v-k;rt[x]=Bt*M,rt[g]=xt*S,rt[d]=X,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[g]=0,rt[d]=w>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(It/A),h.push(1-at/P),J+=1}}for(let at=0;at<P;at++)for(let xt=0;xt<A;xt++){const It=f+xt+G*at,Bt=f+xt+G*(at+1),Z=f+(xt+1)+G*(at+1),et=f+(xt+1)+G*at;l.push(It,Bt,et),l.push(Bt,Z,et),V+=6}a.addGroup(m,V,b),m+=V,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qi(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ue(n){const t={};for(let e=0;e<n.length;e++){const i=qi(n[e]);for(const s in i)t[s]=i[s]}return t}function Wf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jc(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}const Xf={clone:qi,merge:Ue};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends Ki{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=Wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class $c extends _e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new I,Al=new pt,Rl=new pt;class $e extends $c{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xn.x,Xn.y).multiplyScalar(-t/Xn.z)}getViewSize(t,e){return this.getViewBounds(t,Al,Rl),e.subVectors(Rl,Al)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ci=-90,Pi=1;class Zf extends _e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $e(Ci,Pi,t,e);s.layers=this.layers,this.add(s);const r=new $e(Ci,Pi,t,e);r.layers=this.layers,this.add(r);const o=new $e(Ci,Pi,t,e);o.layers=this.layers,this.add(o);const a=new $e(Ci,Pi,t,e);a.layers=this.layers,this.add(a);const l=new $e(Ci,Pi,t,e);l.layers=this.layers,this.add(l);const c=new $e(Ci,Pi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Pn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Kc extends Ie{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Gi,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jf extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fe(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Zn});r.uniforms.tEquirect.value=e;const o=new Ht(s,r),a=e.minFilter;return e.minFilter===ci&&(e.minFilter=dn),new Zf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const Qr=new I,$f=new I,Kf=new zt;class si{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Qr.subVectors(i,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Qr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(Qr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new $i,Ks=new I;class Pa{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Pn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],p=s[9],x=s[10],g=s[11],d=s[12],M=s[13],S=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,g-m,_-d).normalize(),i[1].setComponents(l+r,f+c,g+m,_+d).normalize(),i[2].setComponents(l+o,f+u,g+p,_+M).normalize(),i[3].setComponents(l-o,f-u,g-p,_-M).normalize(),i[4].setComponents(l-a,f-h,g-x,_-S).normalize(),e===Pn)i[5].setComponents(l+a,f+h,g+x,_+S).normalize();else if(e===Mr)i[5].setComponents(a,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(t){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jc(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function jf(n){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<h.length;m++){const p=h[f],x=h[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,p=h.length;m<p;m++){const x=h[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class Cn extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,m=[],p=[],x=[],g=[];for(let d=0;d<u;d++){const M=d*f-o;for(let S=0;S<c;S++){const _=S*h-r;p.push(_,-M,0),x.push(0,0,1),g.push(S/a),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<a;M++){const S=M+c*d,_=M+c*(d+1),R=M+1+c*(d+1),w=M+1+c*d;m.push(S,_,w),m.push(_,R,w)}this.setIndex(m),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,dd=`#ifdef USE_BUMPMAP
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sd=`#define PI 3.141592653589793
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
} // validated`,bd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ed=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Od=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,Kd=`struct PhysicalMaterial {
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
}`,jd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,np=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ip=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lp=`#if defined( USE_POINTS_UV )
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
#endif`,cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pp=`#ifdef USE_MORPHTARGETS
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
#endif`,mp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yp=`#ifdef USE_NORMALMAP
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
#endif`,Sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ip=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fp=`float getShadowMask() {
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
}`,Op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bp=`#ifdef USE_SKINNING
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
#endif`,kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qp=`#ifdef USE_TRANSMISSION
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
#endif`,Yp=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,_m=`#define MATCAP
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
}`,xm=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,Mm=`#define PHONG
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
}`,ym=`#define PHONG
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Tm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Pm=`uniform float rotation;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:Qf,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ad,batching_vertex:ld,begin_vertex:cd,beginnormal_vertex:ud,bsdfs:hd,iridescence_fragment:fd,bumpmap_pars_fragment:dd,clipping_planes_fragment:pd,clipping_planes_pars_fragment:md,clipping_planes_pars_vertex:gd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:vd,color_pars_vertex:Md,color_vertex:yd,common:Sd,cube_uv_reflection_fragment:bd,defaultnormal_vertex:Ed,displacementmap_pars_vertex:Td,displacementmap_vertex:wd,emissivemap_fragment:Ad,emissivemap_pars_fragment:Rd,colorspace_fragment:Cd,colorspace_pars_fragment:Pd,envmap_fragment:Ld,envmap_common_pars_fragment:Id,envmap_pars_fragment:Dd,envmap_pars_vertex:Ud,envmap_physical_pars_fragment:Xd,envmap_vertex:zd,fog_vertex:Nd,fog_pars_vertex:Fd,fog_fragment:Od,fog_pars_fragment:Bd,gradientmap_pars_fragment:kd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Vd,lights_pars_begin:Wd,lights_toon_fragment:qd,lights_toon_pars_fragment:Yd,lights_phong_fragment:Zd,lights_phong_pars_fragment:Jd,lights_physical_fragment:$d,lights_physical_pars_fragment:Kd,lights_fragment_begin:jd,lights_fragment_maps:Qd,lights_fragment_end:tp,logdepthbuf_fragment:ep,logdepthbuf_pars_fragment:np,logdepthbuf_pars_vertex:ip,logdepthbuf_vertex:sp,map_fragment:rp,map_pars_fragment:op,map_particle_fragment:ap,map_particle_pars_fragment:lp,metalnessmap_fragment:cp,metalnessmap_pars_fragment:up,morphinstance_vertex:hp,morphcolor_vertex:fp,morphnormal_vertex:dp,morphtarget_pars_vertex:pp,morphtarget_vertex:mp,normal_fragment_begin:gp,normal_fragment_maps:_p,normal_pars_fragment:xp,normal_pars_vertex:vp,normal_vertex:Mp,normalmap_pars_fragment:yp,clearcoat_normal_fragment_begin:Sp,clearcoat_normal_fragment_maps:bp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Tp,opaque_fragment:wp,packing:Ap,premultiplied_alpha_fragment:Rp,project_vertex:Cp,dithering_fragment:Pp,dithering_pars_fragment:Lp,roughnessmap_fragment:Ip,roughnessmap_pars_fragment:Dp,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:zp,shadowmap_vertex:Np,shadowmask_pars_fragment:Fp,skinbase_vertex:Op,skinning_pars_vertex:Bp,skinning_vertex:kp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Vp,tonemapping_fragment:Wp,tonemapping_pars_fragment:Xp,transmission_fragment:qp,transmission_pars_fragment:Yp,uv_pars_fragment:Zp,uv_pars_vertex:Jp,uv_vertex:$p,worldpos_vertex:Kp,background_vert:jp,background_frag:Qp,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:nm,cube_frag:im,depth_vert:sm,depth_frag:rm,distanceRGBA_vert:om,distanceRGBA_frag:am,equirect_vert:lm,equirect_frag:cm,linedashed_vert:um,linedashed_frag:hm,meshbasic_vert:fm,meshbasic_frag:dm,meshlambert_vert:pm,meshlambert_frag:mm,meshmatcap_vert:gm,meshmatcap_frag:_m,meshnormal_vert:xm,meshnormal_frag:vm,meshphong_vert:Mm,meshphong_frag:ym,meshphysical_vert:Sm,meshphysical_frag:bm,meshtoon_vert:Em,meshtoon_frag:Tm,points_vert:wm,points_frag:Am,shadow_vert:Rm,shadow_frag:Cm,sprite_vert:Pm,sprite_frag:Lm},ot={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},un={basic:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ue([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ue([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ue([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ue([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ue([ot.points,ot.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ue([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ue([ot.common,ot.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ue([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ue([ot.sprite,ot.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ue([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ue([ot.lights,ot.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};un.physical={uniforms:Ue([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const js={r:0,b:0,g:0},ni=new xn,Im=new ee;function Dm(n,t,e,i,s,r,o){const a=new Tt(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function p(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function x(M){let S=!1;const _=p(M);_===null?d(a,l):_&&_.isColor&&(d(_,1),S=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,S){const _=p(S);_&&(_.isCubeTexture||_.mapping===wr)?(u===void 0&&(u=new Ht(new fe(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:qi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ni.copy(S.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(ni)),u.material.toneMapped=Yt.getTransfer(_.colorSpace)!==te,(h!==_||f!==_.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ht(new Cn(2,2),new zn({name:"BackgroundMaterial",uniforms:qi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(_.colorSpace)!==te,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function d(M,S){M.getRGB(js,Jc(n)),i.buffers.color.setClear(js.r,js.g,js.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),l=S,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,d(a,l)},render:x,addToRenderList:g}}function Um(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(v,C,k,F,X){let G=!1;const Y=h(F,k,C);r!==Y&&(r=Y,c(r.object)),G=m(v,F,k,X),G&&p(v,F,k,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(v,C,k,F),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,C,k){const F=k.wireframe===!0;let X=i[v.id];X===void 0&&(X={},i[v.id]=X);let G=X[C.id];G===void 0&&(G={},X[C.id]=G);let Y=G[F];return Y===void 0&&(Y=f(l()),G[F]=Y),Y}function f(v){const C=[],k=[],F=[];for(let X=0;X<e;X++)C[X]=0,k[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:k,attributeDivisors:F,object:v,attributes:{},index:null}}function m(v,C,k,F){const X=r.attributes,G=C.attributes;let Y=0;const J=k.getAttributes();for(const V in J)if(J[V].location>=0){const at=X[V];let xt=G[V];if(xt===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),at===void 0||at.attribute!==xt||xt&&at.data!==xt.data)return!0;Y++}return r.attributesNum!==Y||r.index!==F}function p(v,C,k,F){const X={},G=C.attributes;let Y=0;const J=k.getAttributes();for(const V in J)if(J[V].location>=0){let at=G[V];at===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(at=v.instanceColor));const xt={};xt.attribute=at,at&&at.data&&(xt.data=at.data),X[V]=xt,Y++}r.attributes=X,r.attributesNum=Y,r.index=F}function x(){const v=r.newAttributes;for(let C=0,k=v.length;C<k;C++)v[C]=0}function g(v){d(v,0)}function d(v,C){const k=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;k[v]=1,F[v]===0&&(n.enableVertexAttribArray(v),F[v]=1),X[v]!==C&&(n.vertexAttribDivisor(v,C),X[v]=C)}function M(){const v=r.newAttributes,C=r.enabledAttributes;for(let k=0,F=C.length;k<F;k++)C[k]!==v[k]&&(n.disableVertexAttribArray(k),C[k]=0)}function S(v,C,k,F,X,G,Y){Y===!0?n.vertexAttribIPointer(v,C,k,X,G):n.vertexAttribPointer(v,C,k,F,X,G)}function _(v,C,k,F){x();const X=F.attributes,G=k.getAttributes(),Y=C.defaultAttributeValues;for(const J in G){const V=G[J];if(V.location>=0){let rt=X[J];if(rt===void 0&&(J==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),J==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),rt!==void 0){const at=rt.normalized,xt=rt.itemSize,It=t.get(rt);if(It===void 0)continue;const Bt=It.buffer,Z=It.type,et=It.bytesPerElement,L=Z===n.INT||Z===n.UNSIGNED_INT||rt.gpuType===Ma;if(rt.isInterleavedBufferAttribute){const W=rt.data,K=W.stride,st=rt.offset;if(W.isInstancedInterleavedBuffer){for(let vt=0;vt<V.locationSize;vt++)d(V.location+vt,W.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let vt=0;vt<V.locationSize;vt++)g(V.location+vt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let vt=0;vt<V.locationSize;vt++)S(V.location+vt,xt/V.locationSize,Z,at,K*et,(st+xt/V.locationSize*vt)*et,L)}else{if(rt.isInstancedBufferAttribute){for(let W=0;W<V.locationSize;W++)d(V.location+W,rt.meshPerAttribute);v.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let W=0;W<V.locationSize;W++)g(V.location+W);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let W=0;W<V.locationSize;W++)S(V.location+W,xt/V.locationSize,Z,at,xt*et,xt/V.locationSize*W*et,L)}}else if(Y!==void 0){const at=Y[J];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(V.location,at);break;case 3:n.vertexAttrib3fv(V.location,at);break;case 4:n.vertexAttrib4fv(V.location,at);break;default:n.vertexAttrib1fv(V.location,at)}}}}M()}function R(){P();for(const v in i){const C=i[v];for(const k in C){const F=C[k];for(const X in F)u(F[X].object),delete F[X];delete C[k]}delete i[v]}}function w(v){if(i[v.id]===void 0)return;const C=i[v.id];for(const k in C){const F=C[k];for(const X in F)u(F[X].object),delete F[X];delete C[k]}delete i[v.id]}function A(v){for(const C in i){const k=i[C];if(k[v.id]===void 0)continue;const F=k[v.id];for(const X in F)u(F[X].object),delete F[X];delete k[v.id]}}function P(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function zm(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let p=0;p<h;p++)m+=u[p];e.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)o(c[p],u[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==ln&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const P=A===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Un&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==pn&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:w}}function Fm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new si,a=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,d=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{const M=r?0:i,S=M*4;let _=d.clippingState||null;l.value=_,_=u(p,f,S,m);for(let R=0;R!==S;++R)_[R]=e[R];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,p){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const d=m+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<d)&&(g=new Float32Array(d));for(let S=0,_=m;S!==x;++S,_+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Om(n){let t=new WeakMap;function e(o,a){return a===Lo?o.mapping=Gi:a===Io&&(o.mapping=Vi),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lo||a===Io)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Jf(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class Qc extends $c{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const zi=4,Cl=[.125,.215,.35,.446,.526,.582],ai=20,to=new Qc,Pl=new Tt;let eo=null,no=0,io=0,so=!1;const ri=(1+Math.sqrt(5))/2,Li=1/ri,Ll=[new I(-ri,Li,0),new I(ri,Li,0),new I(-Li,0,ri),new I(Li,0,ri),new I(0,ri,-Li),new I(0,ri,Li),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Il{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ul(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eo,no,io),this._renderer.xr.enabled=so,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Gi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eo=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Cs,format:ln,colorSpace:Zi,depthBuffer:!1},s=Dl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bm(r)),this._blurMaterial=km(r,t,e)}return s}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,to)}_sceneToCubeUV(t,e,i,s){const a=new $e(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Pl),u.toneMapping=Ln,u.autoClear=!1;const m=new Je({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),p=new Ht(new fe,m);let x=!1;const g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,x=!0):(m.color.copy(Pl),x=!0);for(let d=0;d<6;d++){const M=d%3;M===0?(a.up.set(0,l[d],0),a.lookAt(c[d],0,0)):M===1?(a.up.set(0,0,l[d]),a.lookAt(0,c[d],0)):(a.up.set(0,l[d],0),a.lookAt(0,0,c[d]));const S=this._cubeSize;Qs(s,M*S,d>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Gi||t.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ul());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Qs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,to)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ll[(s-r-1)%Ll.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ht(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ai-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):ai;g>ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ai}`);const d=[];let M=0;for(let A=0;A<ai;++A){const P=A/x,b=Math.exp(-P*P/2);d.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-i;const _=this._sizeLods[s],R=3*_*(s>S-zi?s-S+zi:0),w=4*(this._cubeSize-_);Qs(e,R,w,3*_,2*_),l.setRenderTarget(e),l.render(h,to)}}function Bm(n){const t=[],e=[],i=[];let s=n;const r=n-zi+1+Cl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-zi?l=Cl[o-n+zi-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,p=6,x=3,g=2,d=1,M=new Float32Array(x*p*m),S=new Float32Array(g*p*m),_=new Float32Array(d*p*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,P=w>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(b,x*p*w),S.set(f,g*p*w);const v=[w,w,w,w,w,w];_.set(v,d*p*w)}const R=new we;R.setAttribute("position",new qe(M,x)),R.setAttribute("uv",new qe(S,g)),R.setAttribute("faceIndex",new qe(_,d)),t.push(R),s>zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Dl(n,t,e){const i=new hi(n,t,e);return i.texture.mapping=wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function km(n,t,e){const i=new Float32Array(ai),s=new I(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:La(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Ul(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:La(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function zl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:La(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function La(){return`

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
	`}function Hm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Lo||l===Io,u=l===Gi||l===Vi;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Il(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Il(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Gm(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vm(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let g=0,d=x.length;g<d;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)t.update(f[p],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const p in m){const x=m[p];for(let g=0,d=x.length;g<d;g++)t.update(x[g],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,p=h.attributes.position;let x=0;if(m!==null){const M=m.array;x=m.version;for(let S=0,_=M.length;S<_;S+=3){const R=M[S+0],w=M[S+1],A=M[S+2];f.push(R,w,w,A,A,R)}}else if(p!==void 0){const M=p.array;x=p.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const R=S+0,w=S+1,A=S+2;f.push(R,w,w,A,A,R)}}else return;const g=new(Vc(f)?Zc:Yc)(f,1);g.version=x;const d=r.get(h);d&&t.remove(d),r.set(h,g)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Wm(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function c(f,m,p){p!==0&&(n.drawElementsInstanced(i,m,r,f*o,p),e.update(m,i,p))}function u(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,p);let g=0;for(let d=0;d<p;d++)g+=m[d];e.update(g,i,1)}function h(f,m,p,x){if(p===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<f.length;d++)c(f[d]/o,m[d],x[d]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,p);let d=0;for(let M=0;M<p;M++)d+=m[M]*x[M];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Xm(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qm(n,t,e){const i=new WeakMap,s=new de;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let v=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",v)};var m=v;f!==void 0&&f.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let _=0;p===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let R=a.attributes.position.count*_,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*w*4*h),P=new Xc(A,R,w,h);P.type=pn,P.needsUpdate=!0;const b=_*4;for(let C=0;C<h;C++){const k=d[C],F=M[C],X=S[C],G=R*w*4*C;for(let Y=0;Y<k.count;Y++){const J=Y*b;p===!0&&(s.fromBufferAttribute(k,Y),A[G+J+0]=s.x,A[G+J+1]=s.y,A[G+J+2]=s.z,A[G+J+3]=0),x===!0&&(s.fromBufferAttribute(F,Y),A[G+J+4]=s.x,A[G+J+5]=s.y,A[G+J+6]=s.z,A[G+J+7]=0),g===!0&&(s.fromBufferAttribute(X,Y),A[G+J+8]=s.x,A[G+J+9]=s.y,A[G+J+10]=s.z,A[G+J+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new pt(R,w)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];const x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ym(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class tu extends Ie{constructor(t,e,i,s,r,o,a,l,c,u=Oi){if(u!==Oi&&u!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Oi&&(i=ui),i===void 0&&u===Xi&&(i=Wi),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const eu=new Ie,Nl=new tu(1,1),nu=new Xc,iu=new Df,su=new Kc,Fl=[],Ol=[],Bl=new Float32Array(16),kl=new Float32Array(9),Hl=new Float32Array(4);function ji(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Fl[s];if(r===void 0&&(r=new Float32Array(s),Fl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function xe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rr(n,t){let e=Ol[t];e===void 0&&(e=new Int32Array(t),Ol[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Zm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2fv(this.addr,t),ve(e,t)}}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;n.uniform3fv(this.addr,t),ve(e,t)}}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4fv(this.addr,t),ve(e,t)}}function jm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;Hl.set(i),n.uniformMatrix2fv(this.addr,!1,Hl),ve(e,i)}}function Qm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;kl.set(i),n.uniformMatrix3fv(this.addr,!1,kl),ve(e,i)}}function t0(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(xe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,i))return;Bl.set(i),n.uniformMatrix4fv(this.addr,!1,Bl),ve(e,i)}}function e0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2iv(this.addr,t),ve(e,t)}}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;n.uniform3iv(this.addr,t),ve(e,t)}}function s0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4iv(this.addr,t),ve(e,t)}}function r0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;n.uniform2uiv(this.addr,t),ve(e,t)}}function a0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;n.uniform3uiv(this.addr,t),ve(e,t)}}function l0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;n.uniform4uiv(this.addr,t),ve(e,t)}}function c0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Nl.compareFunction=Gc,r=Nl):r=eu,e.setTexture2D(t||r,s)}function u0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||iu,s)}function h0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||su,s)}function f0(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nu,s)}function d0(n){switch(n){case 5126:return Zm;case 35664:return Jm;case 35665:return $m;case 35666:return Km;case 35674:return jm;case 35675:return Qm;case 35676:return t0;case 5124:case 35670:return e0;case 35667:case 35671:return n0;case 35668:case 35672:return i0;case 35669:case 35673:return s0;case 5125:return r0;case 36294:return o0;case 36295:return a0;case 36296:return l0;case 35678:case 36198:case 36298:case 36306:case 35682:return c0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return f0}}function p0(n,t){n.uniform1fv(this.addr,t)}function m0(n,t){const e=ji(t,this.size,2);n.uniform2fv(this.addr,e)}function g0(n,t){const e=ji(t,this.size,3);n.uniform3fv(this.addr,e)}function _0(n,t){const e=ji(t,this.size,4);n.uniform4fv(this.addr,e)}function x0(n,t){const e=ji(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v0(n,t){const e=ji(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function M0(n,t){const e=ji(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y0(n,t){n.uniform1iv(this.addr,t)}function S0(n,t){n.uniform2iv(this.addr,t)}function b0(n,t){n.uniform3iv(this.addr,t)}function E0(n,t){n.uniform4iv(this.addr,t)}function T0(n,t){n.uniform1uiv(this.addr,t)}function w0(n,t){n.uniform2uiv(this.addr,t)}function A0(n,t){n.uniform3uiv(this.addr,t)}function R0(n,t){n.uniform4uiv(this.addr,t)}function C0(n,t,e){const i=this.cache,s=t.length,r=Rr(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eu,r[o])}function P0(n,t,e){const i=this.cache,s=t.length,r=Rr(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||iu,r[o])}function L0(n,t,e){const i=this.cache,s=t.length,r=Rr(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||su,r[o])}function I0(n,t,e){const i=this.cache,s=t.length,r=Rr(e,s);xe(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||nu,r[o])}function D0(n){switch(n){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return _0;case 35674:return x0;case 35675:return v0;case 35676:return M0;case 5124:case 35670:return y0;case 35667:case 35671:return S0;case 35668:case 35672:return b0;case 35669:case 35673:return E0;case 5125:return T0;case 36294:return w0;case 36295:return A0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}class U0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d0(e.type)}}class z0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D0(e.type)}}class N0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ro=/(\w+)(\])?(\[|\.)?/g;function Gl(n,t){n.seq.push(t),n.map[t.id]=t}function F0(n,t,e){const i=n.name,s=i.length;for(ro.lastIndex=0;;){const r=ro.exec(i),o=ro.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gl(e,c===void 0?new U0(a,n,t):new z0(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new N0(a),Gl(e,h)),e=h}}}class pr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F0(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Vl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const O0=37297;let B0=0;function k0(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Wl=new zt;function H0(n){Yt._getMatrix(Wl,Yt.workingColorSpace,n);const t=`mat3( ${Wl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(n)){case Ar:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Xl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+k0(n.getShaderSource(t),o)}else return s}function G0(n,t){const e=H0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function V0(n,t){let e;switch(t){case Wh:e="Linear";break;case Xh:e="Reinhard";break;case qh:e="Cineon";break;case Yh:e="ACESFilmic";break;case Jh:e="AgX";break;case $h:e="Neutral";break;case Zh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const tr=new I;function W0(){Yt.getLuminanceCoefficients(tr);const n=tr.x.toFixed(4),t=tr.y.toFixed(4),e=tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function q0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function fs(n){return n!==""}function ql(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function aa(n){return n.replace(Z0,$0)}const J0=new Map;function $0(n,t){let e=Ft[t];if(e===void 0){const i=J0.get(t);if(i!==void 0)e=Ft[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return aa(e)}const K0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(n){return n.replace(K0,j0)}function j0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jl(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function tg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Gi:case Vi:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function ng(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case va:t="ENVMAP_BLENDING_MULTIPLY";break;case Gh:t="ENVMAP_BLENDING_MIX";break;case Vh:t="ENVMAP_BLENDING_ADD";break}return t}function ig(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function sg(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Q0(e),c=tg(e),u=eg(e),h=ng(e),f=ig(e),m=X0(e),p=q0(r),x=s.createProgram();let g,d,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fs).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(fs).join(`
`),d.length>0&&(d+=`
`)):(g=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),d=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Ln?V0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,G0("linearToOutputTexel",e.outputColorSpace),W0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fs).join(`
`)),o=aa(o),o=ql(o,e),o=Yl(o,e),a=aa(a),a=ql(a,e),a=Yl(a,e),o=Zl(o),a=Zl(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=M+g+o,_=M+d+a,R=Vl(s,s.VERTEX_SHADER,S),w=Vl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,R),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(n.debug.checkShaderErrors){const k=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(R).trim(),X=s.getShaderInfoLog(w).trim();let G=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,R,w);else{const J=Xl(s,R,"vertex"),V=Xl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+J+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||X==="")&&(Y=!1);Y&&(C.diagnostics={runnable:G,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:X,prefix:d}})}s.deleteShader(R),s.deleteShader(w),P=new pr(s,x),b=Y0(s,x)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,O0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}let rg=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ag(t),e.set(t,i)),i}}class ag{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}}function lg(n,t,e,i,s,r,o){const a=new Ca,l=new og,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,v,C,k,F){const X=k.fog,G=F.geometry,Y=b.isMeshStandardMaterial?k.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||Y),V=J&&J.mapping===wr?J.image.height:null,rt=p[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=at!==void 0?at.length:0;let It=0;G.morphAttributes.position!==void 0&&(It=1),G.morphAttributes.normal!==void 0&&(It=2),G.morphAttributes.color!==void 0&&(It=3);let Bt,Z,et,L;if(rt){const Qt=un[rt];Bt=Qt.vertexShader,Z=Qt.fragmentShader}else Bt=b.vertexShader,Z=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),L=l.getFragmentShaderID(b);const W=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),st=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Gt=!!b.map,mt=!!b.matcap,Xt=!!J,U=!!b.aoMap,Me=!!b.lightMap,kt=!!b.bumpMap,Vt=!!b.normalMap,Rt=!!b.displacementMap,se=!!b.emissiveMap,wt=!!b.metalnessMap,T=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,j=b.dispersion>0,tt=b.iridescence>0,$=b.sheen>0,bt=b.transmission>0,ct=y&&!!b.anisotropyMap,dt=O&&!!b.clearcoatMap,qt=O&&!!b.clearcoatNormalMap,nt=O&&!!b.clearcoatRoughnessMap,gt=tt&&!!b.iridescenceMap,Ct=tt&&!!b.iridescenceThicknessMap,Pt=$&&!!b.sheenColorMap,_t=$&&!!b.sheenRoughnessMap,Wt=!!b.specularMap,Nt=!!b.specularColorMap,ne=!!b.specularIntensityMap,D=bt&&!!b.transmissionMap,lt=bt&&!!b.thicknessMap,q=!!b.gradientMap,Q=!!b.alphaMap,ft=b.alphaTest>0,ut=!!b.alphaHash,Dt=!!b.extensions;let ce=Ln;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ce=n.toneMapping);const Ae={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Bt,fragmentShader:Z,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:L,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:st,instancingColor:st&&F.instanceColor!==null,instancingMorph:st&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?n.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Zi,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:mt,envMap:Xt,envMapMode:Xt&&J.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Me,bumpMap:kt,normalMap:Vt,displacementMap:f&&Rt,emissiveMap:se,normalMapObjectSpace:Vt&&b.normalMapType===tf,normalMapTangentSpace:Vt&&b.normalMapType===Hc,metalnessMap:wt,roughnessMap:T,anisotropy:y,anisotropyMap:ct,clearcoat:O,clearcoatMap:dt,clearcoatNormalMap:qt,clearcoatRoughnessMap:nt,dispersion:j,iridescence:tt,iridescenceMap:gt,iridescenceThicknessMap:Ct,sheen:$,sheenColorMap:Pt,sheenRoughnessMap:_t,specularMap:Wt,specularColorMap:Nt,specularIntensityMap:ne,transmission:bt,transmissionMap:D,thicknessMap:lt,gradientMap:q,opaque:b.transparent===!1&&b.blending===Fi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ft,alphaHash:ut,combine:b.combine,mapUv:Gt&&x(b.map.channel),aoMapUv:U&&x(b.aoMap.channel),lightMapUv:Me&&x(b.lightMap.channel),bumpMapUv:kt&&x(b.bumpMap.channel),normalMapUv:Vt&&x(b.normalMap.channel),displacementMapUv:Rt&&x(b.displacementMap.channel),emissiveMapUv:se&&x(b.emissiveMap.channel),metalnessMapUv:wt&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:ct&&x(b.anisotropyMap.channel),clearcoatMapUv:dt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(b.sheenRoughnessMap.channel),specularMapUv:Wt&&x(b.specularMap.channel),specularColorMapUv:Nt&&x(b.specularColorMap.channel),specularIntensityMapUv:ne&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:lt&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Vt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Gt||Q),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:K,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:It,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:se&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===ze,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Dt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&b.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function d(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)v.push(C),v.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(M(v,b),S(v,b),v.push(n.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const v=p[b.type];let C;if(v){const k=un[v];C=Xf.clone(k.uniforms)}else C=b.uniforms;return C}function R(b,v){let C;for(let k=0,F=u.length;k<F;k++){const X=u[k];if(X.cacheKey===v){C=X,++C.usedTimes;break}}return C===void 0&&(C=new sg(n,v,b,r),u.push(C)),C}function w(b){if(--b.usedTimes===0){const v=u.indexOf(b);u[v]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:_,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:P}}function cg(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ug(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function $l(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Kl(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,m,p,x,g){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=p,d.renderOrder=h.renderOrder,d.z=x,d.group=g),t++,d}function a(h,f,m,p,x,g){const d=o(h,f,m,p,x,g);m.transmission>0?i.push(d):m.transparent===!0?s.push(d):e.push(d)}function l(h,f,m,p,x,g){const d=o(h,f,m,p,x,g);m.transmission>0?i.unshift(d):m.transparent===!0?s.unshift(d):e.unshift(d)}function c(h,f){e.length>1&&e.sort(h||ug),i.length>1&&i.sort(f||$l),s.length>1&&s.sort(f||$l)}function u(){for(let h=t,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function hg(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Kl,n.set(i,[o])):s>=r.length?(o=new Kl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Tt};break;case"SpotLight":e={position:new I,direction:new I,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function dg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let pg=0;function mg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gg(n){const t=new fg,e=dg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);const s=new I,r=new ee,o=new ee;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,p=0,x=0,g=0,d=0,M=0,S=0,_=0,R=0,w=0,A=0;c.sort(mg);for(let b=0,v=c.length;b<v;b++){const C=c[b],k=C.color,F=C.intensity,X=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=k.r*F,h+=k.g*F,f+=k.b*F;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],F);A++}else if(C.isDirectionalLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[m]=V,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=C.shadow.matrix,M++}i.directional[m]=Y,m++}else if(C.isSpotLight){const Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(k).multiplyScalar(F),Y.distance=X,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[x]=Y;const J=C.shadow;if(C.map&&(i.spotLightMap[R]=C.map,R++,J.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=J.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=G,_++}x++}else if(C.isRectAreaLight){const Y=t.get(C);Y.color.copy(k).multiplyScalar(F),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=Y,g++}else if(C.isPointLight){const Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=G,i.pointShadowMatrix[p]=C.shadow.matrix,S++}i.point[p]=Y,p++}else if(C.isHemisphereLight){const Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar(F),Y.groundColor.copy(C.groundColor).multiplyScalar(F),i.hemi[d]=Y,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==m||P.pointLength!==p||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==d||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==R||P.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+R-w,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,P.directionalLength=m,P.pointLength=p,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=d,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=R,P.numLightProbes=A,i.version=pg++)}function l(c,u){let h=0,f=0,m=0,p=0,x=0;const g=u.matrixWorldInverse;for(let d=0,M=c.length;d<M;d++){const S=c[d];if(S.isDirectionalLight){const _=i.directional[h];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(S.isSpotLight){const _=i.spot[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const _=i.rectArea[p];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const _=i.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function jl(n){const t=new gg(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _g(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new jl(n),t.set(s,[a])):r>=o.length?(a=new jl(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class xg extends Ki{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vg extends Ki{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function Sg(n,t,e){let i=new Pa;const s=new pt,r=new pt,o=new de,a=new xg({depthPacking:Qh}),l=new vg,c={},u=e.maxTextureSize,h={[$n]:ke,[ke]:$n,[ze]:ze},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Mg,fragmentShader:yg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new we;p.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ht(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let d=this.type;this.render=function(w,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),v=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Zn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=d!==Rn&&this.type===Rn,X=d===Rn&&this.type!==Rn;for(let G=0,Y=w.length;G<Y;G++){const J=w[G],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const rt=V.getFrameExtents();if(s.multiply(rt),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,V.mapSize.y=r.y)),V.map===null||F===!0||X===!0){const xt=this.type!==Rn?{minFilter:Xe,magFilter:Xe}:{};V.map!==null&&V.map.dispose(),V.map=new hi(s.x,s.y,xt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();const at=V.getViewportCount();for(let xt=0;xt<at;xt++){const It=V.getViewport(xt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),k.viewport(o),V.updateMatrices(J,xt),i=V.getFrustum(),_(A,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Rn&&M(V,P),V.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(b,v,C)};function M(w,A){const P=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,P,f,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,P,m,x,null)}function S(w,A,P,b){let v=null;const C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)v=C;else if(v=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=v.uuid,F=A.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let G=X[F];G===void 0&&(G=v.clone(),X[F]=G,A.addEventListener("dispose",R)),v=G}if(v.visible=A.visible,v.wireframe=A.wireframe,b===Rn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:h[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=n.properties.get(v);k.light=P}return v}function _(w,A,P,b,v){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===Rn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const F=t.update(w),X=w.material;if(Array.isArray(X)){const G=F.groups;for(let Y=0,J=G.length;Y<J;Y++){const V=G[Y],rt=X[V.materialIndex];if(rt&&rt.visible){const at=S(w,rt,b,v);w.onBeforeShadow(n,w,A,P,F,at,V),n.renderBufferDirect(P,null,F,at,w,V),w.onAfterShadow(n,w,A,P,F,at,V)}}}else if(X.visible){const G=S(w,X,b,v);w.onBeforeShadow(n,w,A,P,F,G,null),n.renderBufferDirect(P,null,F,G,w,null),w.onAfterShadow(n,w,A,P,F,G,null)}}const k=w.children;for(let F=0,X=k.length;F<X;F++)_(k[F],A,P,b,v)}function R(w){w.target.removeEventListener("dispose",R);for(const P in c){const b=c[P],v=w.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}const bg={[Eo]:To,[wo]:Co,[Ao]:Po,[Hi]:Ro,[To]:Eo,[Co]:wo,[Po]:Ao,[Ro]:Hi};function Eg(n,t){function e(){let D=!1;const lt=new de;let q=null;const Q=new de(0,0,0,0);return{setMask:function(ft){q!==ft&&!D&&(n.colorMask(ft,ft,ft,ft),q=ft)},setLocked:function(ft){D=ft},setClear:function(ft,ut,Dt,ce,Ae){Ae===!0&&(ft*=ce,ut*=ce,Dt*=ce),lt.set(ft,ut,Dt,ce),Q.equals(lt)===!1&&(n.clearColor(ft,ut,Dt,ce),Q.copy(lt))},reset:function(){D=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let D=!1,lt=!1,q=null,Q=null,ft=null;return{setReversed:function(ut){if(lt!==ut){const Dt=t.get("EXT_clip_control");lt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const ce=ft;ft=null,this.setClear(ce)}lt=ut},getReversed:function(){return lt},setTest:function(ut){ut?W(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(ut){q!==ut&&!D&&(n.depthMask(ut),q=ut)},setFunc:function(ut){if(lt&&(ut=bg[ut]),Q!==ut){switch(ut){case Eo:n.depthFunc(n.NEVER);break;case To:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case Hi:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Ro:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ft!==ut&&(lt&&(ut=1-ut),n.clearDepth(ut),ft=ut)},reset:function(){D=!1,q=null,Q=null,ft=null,lt=!1}}}function s(){let D=!1,lt=null,q=null,Q=null,ft=null,ut=null,Dt=null,ce=null,Ae=null;return{setTest:function(Qt){D||(Qt?W(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(Qt){lt!==Qt&&!D&&(n.stencilMask(Qt),lt=Qt)},setFunc:function(Qt,je,yn){(q!==Qt||Q!==je||ft!==yn)&&(n.stencilFunc(Qt,je,yn),q=Qt,Q=je,ft=yn)},setOp:function(Qt,je,yn){(ut!==Qt||Dt!==je||ce!==yn)&&(n.stencilOp(Qt,je,yn),ut=Qt,Dt=je,ce=yn)},setLocked:function(Qt){D=Qt},setClear:function(Qt){Ae!==Qt&&(n.clearStencil(Qt),Ae=Qt)},reset:function(){D=!1,lt=null,q=null,Q=null,ft=null,ut=null,Dt=null,ce=null,Ae=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,M=null,S=null,_=null,R=null,w=null,A=new Tt(0,0,0),P=0,b=!1,v=null,C=null,k=null,F=null,X=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,J=0;const V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),Y=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),Y=J>=2);let rt=null,at={};const xt=n.getParameter(n.SCISSOR_BOX),It=n.getParameter(n.VIEWPORT),Bt=new de().fromArray(xt),Z=new de().fromArray(It);function et(D,lt,q,Q){const ft=new Uint8Array(4),ut=n.createTexture();n.bindTexture(D,ut),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Dt=0;Dt<q;Dt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(lt,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(lt+Dt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return ut}const L={};L[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),L[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),L[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(n.DEPTH_TEST),o.setFunc(Hi),kt(!1),Vt(el),W(n.CULL_FACE),U(Zn);function W(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function K(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function st(D,lt){return h[D]!==lt?(n.bindFramebuffer(D,lt),h[D]=lt,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=lt),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=lt),!0):!1}function vt(D,lt){let q=m,Q=!1;if(D){q=f.get(lt),q===void 0&&(q=[],f.set(lt,q));const ft=D.textures;if(q.length!==ft.length||q[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Dt=ft.length;ut<Dt;ut++)q[ut]=n.COLOR_ATTACHMENT0+ut;q.length=ft.length,Q=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,Q=!0);Q&&n.drawBuffers(q)}function Gt(D){return p!==D?(n.useProgram(D),p=D,!0):!1}const mt={[oi]:n.FUNC_ADD,[Th]:n.FUNC_SUBTRACT,[wh]:n.FUNC_REVERSE_SUBTRACT};mt[Ah]=n.MIN,mt[Rh]=n.MAX;const Xt={[Ch]:n.ZERO,[Ph]:n.ONE,[Lh]:n.SRC_COLOR,[So]:n.SRC_ALPHA,[Fh]:n.SRC_ALPHA_SATURATE,[zh]:n.DST_COLOR,[Dh]:n.DST_ALPHA,[Ih]:n.ONE_MINUS_SRC_COLOR,[bo]:n.ONE_MINUS_SRC_ALPHA,[Nh]:n.ONE_MINUS_DST_COLOR,[Uh]:n.ONE_MINUS_DST_ALPHA,[Oh]:n.CONSTANT_COLOR,[Bh]:n.ONE_MINUS_CONSTANT_COLOR,[kh]:n.CONSTANT_ALPHA,[Hh]:n.ONE_MINUS_CONSTANT_ALPHA};function U(D,lt,q,Q,ft,ut,Dt,ce,Ae,Qt){if(D===Zn){x===!0&&(K(n.BLEND),x=!1);return}if(x===!1&&(W(n.BLEND),x=!0),D!==Eh){if(D!==g||Qt!==b){if((d!==oi||_!==oi)&&(n.blendEquation(n.FUNC_ADD),d=oi,_=oi),Qt)switch(D){case Fi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFunc(n.ONE,n.ONE);break;case il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,S=null,R=null,w=null,A.set(0,0,0),P=0,g=D,b=Qt}return}ft=ft||lt,ut=ut||q,Dt=Dt||Q,(lt!==d||ft!==_)&&(n.blendEquationSeparate(mt[lt],mt[ft]),d=lt,_=ft),(q!==M||Q!==S||ut!==R||Dt!==w)&&(n.blendFuncSeparate(Xt[q],Xt[Q],Xt[ut],Xt[Dt]),M=q,S=Q,R=ut,w=Dt),(ce.equals(A)===!1||Ae!==P)&&(n.blendColor(ce.r,ce.g,ce.b,Ae),A.copy(ce),P=Ae),g=D,b=!1}function Me(D,lt){D.side===ze?K(n.CULL_FACE):W(n.CULL_FACE);let q=D.side===ke;lt&&(q=!q),kt(q),D.blending===Fi&&D.transparent===!1?U(Zn):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const Q=D.stencilWrite;a.setTest(Q),Q&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),se(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?W(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(D){v!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),v=D)}function Vt(D){D!==yh?(W(n.CULL_FACE),D!==C&&(D===el?n.cullFace(n.BACK):D===Sh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),C=D}function Rt(D){D!==k&&(Y&&n.lineWidth(D),k=D)}function se(D,lt,q){D?(W(n.POLYGON_OFFSET_FILL),(F!==lt||X!==q)&&(n.polygonOffset(lt,q),F=lt,X=q)):K(n.POLYGON_OFFSET_FILL)}function wt(D){D?W(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function T(D){D===void 0&&(D=n.TEXTURE0+G-1),rt!==D&&(n.activeTexture(D),rt=D)}function y(D,lt,q){q===void 0&&(rt===null?q=n.TEXTURE0+G-1:q=rt);let Q=at[q];Q===void 0&&(Q={type:void 0,texture:void 0},at[q]=Q),(Q.type!==D||Q.texture!==lt)&&(rt!==q&&(n.activeTexture(q),rt=q),n.bindTexture(D,lt||L[D]),Q.type=D,Q.texture=lt)}function O(){const D=at[rt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(D){Bt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Bt.copy(D))}function _t(D){Z.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Wt(D,lt){let q=c.get(lt);q===void 0&&(q=new WeakMap,c.set(lt,q));let Q=q.get(D);Q===void 0&&(Q=n.getUniformBlockIndex(lt,D.name),q.set(D,Q))}function Nt(D,lt){const Q=c.get(lt).get(D);l.get(lt)!==Q&&(n.uniformBlockBinding(lt,Q,D.__bindingPointIndex),l.set(lt,Q))}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},rt=null,at={},h={},f=new WeakMap,m=[],p=null,x=!1,g=null,d=null,M=null,S=null,_=null,R=null,w=null,A=new Tt(0,0,0),P=0,b=!1,v=null,C=null,k=null,F=null,X=null,Bt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:W,disable:K,bindFramebuffer:st,drawBuffers:vt,useProgram:Gt,setBlending:U,setMaterial:Me,setFlipSided:kt,setCullFace:Vt,setLineWidth:Rt,setPolygonOffset:se,setScissorTest:wt,activeTexture:T,bindTexture:y,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:tt,texImage2D:gt,texImage3D:Ct,updateUBOMapping:Wt,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:nt,texSubImage2D:$,texSubImage3D:bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:dt,scissor:Pt,viewport:_t,reset:ne}}function Ql(n,t,e,i){const s=Tg(i);switch(e){case zc:return n*t;case Fc:return n*t;case Oc:return n*t*2;case ba:return n*t/s.components*s.byteLength;case Ea:return n*t/s.components*s.byteLength;case Bc:return n*t*2/s.components*s.byteLength;case Ta:return n*t*2/s.components*s.byteLength;case Nc:return n*t*3/s.components*s.byteLength;case ln:return n*t*4/s.components*s.byteLength;case wa:return n*t*4/s.components*s.byteLength;case cr:case ur:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hr:case fr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case No:case Oo:return Math.max(n,16)*Math.max(t,8)/4;case zo:case Fo:return Math.max(n,8)*Math.max(t,8)/2;case Bo:case ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Qo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ta:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ea:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case dr:case na:case ia:return Math.ceil(n/4)*Math.ceil(t/4)*16;case kc:case sa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case oa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(n){switch(n){case Un:case Ic:return{byteLength:1,components:1};case Es:case Dc:case Cs:return{byteLength:2,components:1};case ya:case Sa:return{byteLength:2,components:4};case ui:case Ma:case pn:return{byteLength:4,components:1};case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function wg(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(T,y){return m?new OffscreenCanvas(T,y):yr("canvas")}function x(T,y,O){let j=1;const tt=wt(T);if((tt.width>O||tt.height>O)&&(j=O/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(j*tt.width),bt=Math.floor(j*tt.height);h===void 0&&(h=p($,bt));const ct=y?p($,bt):h;return ct.width=$,ct.height=bt,ct.getContext("2d").drawImage(T,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+bt+")."),ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function g(T){return T.generateMipmaps}function d(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(T,y,O,j,tt=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=y;if(y===n.RED&&(O===n.FLOAT&&($=n.R32F),O===n.HALF_FLOAT&&($=n.R16F),O===n.UNSIGNED_BYTE&&($=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.R8UI),O===n.UNSIGNED_SHORT&&($=n.R16UI),O===n.UNSIGNED_INT&&($=n.R32UI),O===n.BYTE&&($=n.R8I),O===n.SHORT&&($=n.R16I),O===n.INT&&($=n.R32I)),y===n.RG&&(O===n.FLOAT&&($=n.RG32F),O===n.HALF_FLOAT&&($=n.RG16F),O===n.UNSIGNED_BYTE&&($=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RG8UI),O===n.UNSIGNED_SHORT&&($=n.RG16UI),O===n.UNSIGNED_INT&&($=n.RG32UI),O===n.BYTE&&($=n.RG8I),O===n.SHORT&&($=n.RG16I),O===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGB8UI),O===n.UNSIGNED_SHORT&&($=n.RGB16UI),O===n.UNSIGNED_INT&&($=n.RGB32UI),O===n.BYTE&&($=n.RGB8I),O===n.SHORT&&($=n.RGB16I),O===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&($=n.RGBA8UI),O===n.UNSIGNED_SHORT&&($=n.RGBA16UI),O===n.UNSIGNED_INT&&($=n.RGBA32UI),O===n.BYTE&&($=n.RGBA8I),O===n.SHORT&&($=n.RGBA16I),O===n.INT&&($=n.RGBA32I)),y===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),y===n.RGBA){const bt=tt?Ar:Yt.getTransfer(j);O===n.FLOAT&&($=n.RGBA32F),O===n.HALF_FLOAT&&($=n.RGBA16F),O===n.UNSIGNED_BYTE&&($=bt===te?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(T,y){let O;return T?y===null||y===ui||y===Wi?O=n.DEPTH24_STENCIL8:y===pn?O=n.DEPTH32F_STENCIL8:y===Es&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ui||y===Wi?O=n.DEPTH_COMPONENT24:y===pn?O=n.DEPTH_COMPONENT32F:y===Es&&(O=n.DEPTH_COMPONENT16),O}function R(T,y){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xe&&T.minFilter!==dn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function w(T){const y=T.target;y.removeEventListener("dispose",w),P(y),y.isVideoTexture&&u.delete(y)}function A(T){const y=T.target;y.removeEventListener("dispose",A),v(y)}function P(T){const y=i.get(T);if(y.__webglInit===void 0)return;const O=T.source,j=f.get(O);if(j){const tt=j[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(T),Object.keys(j).length===0&&f.delete(O)}i.remove(T)}function b(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const O=T.source,j=f.get(O);delete j[y.__cacheKey],o.memory.textures--}function v(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let tt=0;tt<y.__webglFramebuffer[j].length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[j][tt]);else n.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)n.deleteFramebuffer(y.__webglFramebuffer[j]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let j=0,tt=O.length;j<tt;j++){const $=i.get(O[j]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(O[j])}i.remove(T)}let C=0;function k(){C=0}function F(){const T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function X(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function G(T,y){const O=i.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(O,T,y);return}}e.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function Y(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function J(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Z(O,T,y);return}e.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function V(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){et(O,T,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const rt={[Do]:n.REPEAT,[li]:n.CLAMP_TO_EDGE,[Uo]:n.MIRRORED_REPEAT},at={[Xe]:n.NEAREST,[Kh]:n.NEAREST_MIPMAP_NEAREST,[Us]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Dr]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},xt={[ef]:n.NEVER,[lf]:n.ALWAYS,[nf]:n.LESS,[Gc]:n.LEQUAL,[sf]:n.EQUAL,[af]:n.GEQUAL,[rf]:n.GREATER,[of]:n.NOTEQUAL};function It(T,y){if(y.type===pn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===dn||y.magFilter===Dr||y.magFilter===Us||y.magFilter===ci||y.minFilter===dn||y.minFilter===Dr||y.minFilter===Us||y.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,rt[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,rt[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,rt[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,at[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,at[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xe||y.minFilter!==Us&&y.minFilter!==ci||y.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Bt(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",w));const j=y.source;let tt=f.get(j);tt===void 0&&(tt={},f.set(j,tt));const $=X(y);if($!==T.__cacheKey){tt[$]===void 0&&(tt[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[$].usedTimes++;const bt=tt[T.__cacheKey];bt!==void 0&&(tt[T.__cacheKey].usedTimes--,bt.usedTimes===0&&b(y)),T.__cacheKey=$,T.__webglTexture=tt[$].texture}return O}function Z(T,y,O){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);const tt=Bt(T,y),$=y.source;e.bindTexture(j,T.__webglTexture,n.TEXTURE0+O);const bt=i.get($);if($.version!==bt.__version||tt===!0){e.activeTexture(n.TEXTURE0+O);const ct=Yt.getPrimaries(Yt.workingColorSpace),dt=y.colorSpace===Yn?null:Yt.getPrimaries(y.colorSpace),qt=y.colorSpace===Yn||ct===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let nt=x(y.image,!1,s.maxTextureSize);nt=se(y,nt);const gt=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type);let Pt=S(y.internalFormat,gt,Ct,y.colorSpace,y.isVideoTexture);It(j,y);let _t;const Wt=y.mipmaps,Nt=y.isVideoTexture!==!0,ne=bt.__version===void 0||tt===!0,D=$.dataReady,lt=R(y,nt);if(y.isDepthTexture)Pt=_(y.format===Xi,y.type),ne&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,Pt,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,nt.width,nt.height,0,gt,Ct,null));else if(y.isDataTexture)if(Wt.length>0){Nt&&ne&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,Wt[0].width,Wt[0].height);for(let q=0,Q=Wt.length;q<Q;q++)_t=Wt[q],Nt?D&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,_t.width,_t.height,gt,Ct,_t.data):e.texImage2D(n.TEXTURE_2D,q,Pt,_t.width,_t.height,0,gt,Ct,_t.data);y.generateMipmaps=!1}else Nt?(ne&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,nt.width,nt.height),D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,nt.width,nt.height,gt,Ct,nt.data)):e.texImage2D(n.TEXTURE_2D,0,Pt,nt.width,nt.height,0,gt,Ct,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Nt&&ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,Wt[0].width,Wt[0].height,nt.depth);for(let q=0,Q=Wt.length;q<Q;q++)if(_t=Wt[q],y.format!==ln)if(gt!==null)if(Nt){if(D)if(y.layerUpdates.size>0){const ft=Ql(_t.width,_t.height,y.format,y.type);for(const ut of y.layerUpdates){const Dt=_t.data.subarray(ut*ft/_t.data.BYTES_PER_ELEMENT,(ut+1)*ft/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,ut,_t.width,_t.height,1,gt,Dt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,nt.depth,gt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,Pt,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?D&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,_t.width,_t.height,nt.depth,gt,Ct,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,Pt,_t.width,_t.height,nt.depth,0,gt,Ct,_t.data)}else{Nt&&ne&&e.texStorage2D(n.TEXTURE_2D,lt,Pt,Wt[0].width,Wt[0].height);for(let q=0,Q=Wt.length;q<Q;q++)_t=Wt[q],y.format!==ln?gt!==null?Nt?D&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,q,Pt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,_t.width,_t.height,gt,Ct,_t.data):e.texImage2D(n.TEXTURE_2D,q,Pt,_t.width,_t.height,0,gt,Ct,_t.data)}else if(y.isDataArrayTexture)if(Nt){if(ne&&e.texStorage3D(n.TEXTURE_2D_ARRAY,lt,Pt,nt.width,nt.height,nt.depth),D)if(y.layerUpdates.size>0){const q=Ql(nt.width,nt.height,y.format,y.type);for(const Q of y.layerUpdates){const ft=nt.data.subarray(Q*q/nt.data.BYTES_PER_ELEMENT,(Q+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,gt,Ct,ft)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Ct,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,nt.width,nt.height,nt.depth,0,gt,Ct,nt.data);else if(y.isData3DTexture)Nt?(ne&&e.texStorage3D(n.TEXTURE_3D,lt,Pt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Ct,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,nt.width,nt.height,nt.depth,0,gt,Ct,nt.data);else if(y.isFramebufferTexture){if(ne)if(Nt)e.texStorage2D(n.TEXTURE_2D,lt,Pt,nt.width,nt.height);else{let q=nt.width,Q=nt.height;for(let ft=0;ft<lt;ft++)e.texImage2D(n.TEXTURE_2D,ft,Pt,q,Q,0,gt,Ct,null),q>>=1,Q>>=1}}else if(Wt.length>0){if(Nt&&ne){const q=wt(Wt[0]);e.texStorage2D(n.TEXTURE_2D,lt,Pt,q.width,q.height)}for(let q=0,Q=Wt.length;q<Q;q++)_t=Wt[q],Nt?D&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,gt,Ct,_t):e.texImage2D(n.TEXTURE_2D,q,Pt,gt,Ct,_t);y.generateMipmaps=!1}else if(Nt){if(ne){const q=wt(nt);e.texStorage2D(n.TEXTURE_2D,lt,Pt,q.width,q.height)}D&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Ct,nt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,gt,Ct,nt);g(y)&&d(j),bt.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function et(T,y,O){if(y.image.length!==6)return;const j=Bt(T,y),tt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);const $=i.get(tt);if(tt.version!==$.__version||j===!0){e.activeTexture(n.TEXTURE0+O);const bt=Yt.getPrimaries(Yt.workingColorSpace),ct=y.colorSpace===Yn?null:Yt.getPrimaries(y.colorSpace),dt=y.colorSpace===Yn||bt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const qt=y.isCompressedTexture||y.image[0].isCompressedTexture,nt=y.image[0]&&y.image[0].isDataTexture,gt=[];for(let Q=0;Q<6;Q++)!qt&&!nt?gt[Q]=x(y.image[Q],!0,s.maxCubemapSize):gt[Q]=nt?y.image[Q].image:y.image[Q],gt[Q]=se(y,gt[Q]);const Ct=gt[0],Pt=r.convert(y.format,y.colorSpace),_t=r.convert(y.type),Wt=S(y.internalFormat,Pt,_t,y.colorSpace),Nt=y.isVideoTexture!==!0,ne=$.__version===void 0||j===!0,D=tt.dataReady;let lt=R(y,Ct);It(n.TEXTURE_CUBE_MAP,y);let q;if(qt){Nt&&ne&&e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Wt,Ct.width,Ct.height);for(let Q=0;Q<6;Q++){q=gt[Q].mipmaps;for(let ft=0;ft<q.length;ft++){const ut=q[ft];y.format!==ln?Pt!==null?Nt?D&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ut.width,ut.height,Pt,ut.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Wt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,0,0,ut.width,ut.height,Pt,_t,ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft,Wt,ut.width,ut.height,0,Pt,_t,ut.data)}}}else{if(q=y.mipmaps,Nt&&ne){q.length>0&&lt++;const Q=wt(gt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,lt,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Nt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,gt[Q].width,gt[Q].height,Pt,_t,gt[Q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,gt[Q].width,gt[Q].height,0,Pt,_t,gt[Q].data);for(let ft=0;ft<q.length;ft++){const Dt=q[ft].image[Q].image;Nt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Dt.width,Dt.height,Pt,_t,Dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Wt,Dt.width,Dt.height,0,Pt,_t,Dt.data)}}else{Nt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pt,_t,gt[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,Pt,_t,gt[Q]);for(let ft=0;ft<q.length;ft++){const ut=q[ft];Nt?D&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,0,0,Pt,_t,ut.image[Q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ft+1,Wt,Pt,_t,ut.image[Q])}}}g(y)&&d(n.TEXTURE_CUBE_MAP),$.__version=tt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function L(T,y,O,j,tt,$){const bt=r.convert(O.format,O.colorSpace),ct=r.convert(O.type),dt=S(O.internalFormat,bt,ct,O.colorSpace),qt=i.get(y),nt=i.get(O);if(nt.__renderTarget=y,!qt.__hasExternalTextures){const gt=Math.max(1,y.width>>$),Ct=Math.max(1,y.height>>$);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,dt,gt,Ct,y.depth,0,bt,ct,null):e.texImage2D(tt,$,dt,gt,Ct,0,bt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,tt,nt.__webglTexture,0,kt(y)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,tt,nt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function W(T,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){const j=y.depthTexture,tt=j&&j.isDepthTexture?j.type:null,$=_(y.stencilBuffer,tt),bt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=kt(y);Vt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,$,y.width,y.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,$,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,$,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,T)}else{const j=y.textures;for(let tt=0;tt<j.length;tt++){const $=j[tt],bt=r.convert($.format,$.colorSpace),ct=r.convert($.type),dt=S($.internalFormat,bt,ct,$.colorSpace),qt=kt(y);O&&Vt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,dt,y.width,y.height):Vt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,dt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,dt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);const tt=j.__webglTexture,$=kt(y);if(y.depthTexture.format===Oi)Vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Xi)Vt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function st(T){const y=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const j=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");K(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),W(y.__webglDepthbuffer[j],T,!1);else{const tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,$)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),W(y.__webglDepthbuffer,T,!1);else{const j=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,tt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(T,y,O){const j=i.get(T);y!==void 0&&L(j.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&st(T)}function Gt(T){const y=T.texture,O=i.get(T),j=i.get(y);T.addEventListener("dispose",A);const tt=T.textures,$=T.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,o.memory.textures++),$){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let dt=0;dt<y.mipmaps.length;dt++)O.__webglFramebuffer[ct][dt]=n.createFramebuffer()}else O.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)O.__webglFramebuffer[ct]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(bt)for(let ct=0,dt=tt.length;ct<dt;ct++){const qt=i.get(tt[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&Vt(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const dt=tt[ct];O.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const qt=r.convert(dt.format,dt.colorSpace),nt=r.convert(dt.type),gt=S(dt.internalFormat,qt,nt,dt.colorSpace,T.isXRRenderTarget===!0),Ct=kt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),W(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),It(n.TEXTURE_CUBE_MAP,y);for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)L(O.__webglFramebuffer[ct][dt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,dt);else L(O.__webglFramebuffer[ct],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);g(y)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ct=0,dt=tt.length;ct<dt;ct++){const qt=tt[ct],nt=i.get(qt);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture),It(n.TEXTURE_2D,qt),L(O.__webglFramebuffer,T,qt,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,0),g(qt)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,j.__webglTexture),It(ct,y),y.mipmaps&&y.mipmaps.length>0)for(let dt=0;dt<y.mipmaps.length;dt++)L(O.__webglFramebuffer[dt],T,y,n.COLOR_ATTACHMENT0,ct,dt);else L(O.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,ct,0);g(y)&&d(ct),e.unbindTexture()}T.depthBuffer&&st(T)}function mt(T){const y=T.textures;for(let O=0,j=y.length;O<j;O++){const tt=y[O];if(g(tt)){const $=M(T),bt=i.get(tt).__webglTexture;e.bindTexture($,bt),d($),e.unbindTexture()}}}const Xt=[],U=[];function Me(T){if(T.samples>0){if(Vt(T)===!1){const y=T.textures,O=T.width,j=T.height;let tt=n.COLOR_BUFFER_BIT;const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(T),ct=y.length>1;if(ct)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);const qt=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,O,j,0,0,O,j,tt,n.NEAREST),l===!0&&(Xt.length=0,U.length=0,Xt.push(n.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Xt.push($),U.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);const qt=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function kt(T){return Math.min(s.maxSamples,T.samples)}function Vt(T){const y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(T){const y=o.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function se(T,y){const O=T.colorSpace,j=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Zi&&O!==Yn&&(Yt.getTransfer(O)===te?(j!==ln||tt!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=vt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=L,this.useMultisampledRTT=Vt}function Ag(n,t){function e(i,s=Yn){let r;const o=Yt.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ic)return n.BYTE;if(i===Dc)return n.SHORT;if(i===Es)return n.UNSIGNED_SHORT;if(i===Ma)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===Cs)return n.HALF_FLOAT;if(i===zc)return n.ALPHA;if(i===Nc)return n.RGB;if(i===ln)return n.RGBA;if(i===Fc)return n.LUMINANCE;if(i===Oc)return n.LUMINANCE_ALPHA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===ba)return n.RED;if(i===Ea)return n.RED_INTEGER;if(i===Bc)return n.RG;if(i===Ta)return n.RG_INTEGER;if(i===wa)return n.RGBA_INTEGER;if(i===cr||i===ur||i===hr||i===fr)if(o===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===No||i===Fo||i===Oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bo||i===ko||i===Ho)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bo||i===ko)return o===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ho)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===Jo||i===$o||i===Ko||i===jo||i===Qo||i===ta||i===ea)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Go)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$o)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ko)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qo)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ta)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ea)return o===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dr||i===na||i===ia)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dr)return o===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ia)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===sa||i===ra||i===oa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Rg extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class hn extends _e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cg={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,i),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,p=.005;c.inputState.pinching&&f>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Ig{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Ie,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new zn({vertexShader:Pg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dg extends Ji{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,p=null;const x=new Ig,g=e.getContextAttributes();let d=null,M=null;const S=[],_=[],R=new pt;let w=null;const A=new $e;A.viewport=new de;const P=new $e;P.viewport=new de;const b=[A,P],v=new Rg;let C=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=S[Z];return et===void 0&&(et=new oo,S[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=S[Z];return et===void 0&&(et=new oo,S[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=S[Z];return et===void 0&&(et=new oo,S[Z]=et),et.getHandSpace()};function F(Z){const et=_.indexOf(Z.inputSource);if(et===-1)return;const L=S[et];L!==void 0&&(L.update(Z.inputSource,Z.frame,c||o),L.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let Z=0;Z<S.length;Z++){const et=_[Z];et!==null&&(_[Z]=null,S[Z].disconnect(et))}C=null,k=null,x.reset(),t.setRenderTarget(d),m=null,f=null,h=null,s=null,M=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new hi(m.framebufferWidth,m.framebufferHeight,{format:ln,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,L=null,W=null;g.depth&&(W=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Xi:Oi,L=g.stencil?Wi:ui);const K={colorFormat:e.RGBA8,depthFormat:W,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new hi(f.textureWidth,f.textureHeight,{format:ln,type:Un,depthTexture:new tu(f.textureWidth,f.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(Z){for(let et=0;et<Z.removed.length;et++){const L=Z.removed[et],W=_.indexOf(L);W>=0&&(_[W]=null,S[W].disconnect(L))}for(let et=0;et<Z.added.length;et++){const L=Z.added[et];let W=_.indexOf(L);if(W===-1){for(let st=0;st<S.length;st++)if(st>=_.length){_.push(L),W=st;break}else if(_[st]===null){_[st]=L,W=st;break}if(W===-1)break}const K=S[W];K&&K.connect(L)}}const Y=new I,J=new I;function V(Z,et,L){Y.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(L.matrixWorld);const W=Y.distanceTo(J),K=et.projectionMatrix.elements,st=L.projectionMatrix.elements,vt=K[14]/(K[10]-1),Gt=K[14]/(K[10]+1),mt=(K[9]+1)/K[5],Xt=(K[9]-1)/K[5],U=(K[8]-1)/K[0],Me=(st[8]+1)/st[0],kt=vt*U,Vt=vt*Me,Rt=W/(-U+Me),se=Rt*-U;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(se),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),K[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const wt=vt+Rt,T=Gt+Rt,y=kt-se,O=Vt+(W-se),j=mt*Gt/T*wt,tt=Xt*Gt/T*wt;Z.projectionMatrix.makePerspective(y,O,j,tt,wt,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function rt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let et=Z.near,L=Z.far;x.texture!==null&&(x.depthNear>0&&(et=x.depthNear),x.depthFar>0&&(L=x.depthFar)),v.near=P.near=A.near=et,v.far=P.far=A.far=L,(C!==v.near||k!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,k=v.far),A.layers.mask=Z.layers.mask|2,P.layers.mask=Z.layers.mask|4,v.layers.mask=A.layers.mask|P.layers.mask;const W=Z.parent,K=v.cameras;rt(v,W);for(let st=0;st<K.length;st++)rt(K[st],W);K.length===2?V(v,A,P):v.projectionMatrix.copy(A.projectionMatrix),at(Z,v,W)};function at(Z,et,L){L===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(L.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let xt=null;function It(Z,et){if(u=et.getViewerPose(c||o),p=et,u!==null){const L=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let W=!1;L.length!==v.cameras.length&&(v.cameras.length=0,W=!0);for(let st=0;st<L.length;st++){const vt=L[st];let Gt=null;if(m!==null)Gt=m.getViewport(vt);else{const Xt=h.getViewSubImage(f,vt);Gt=Xt.viewport,st===0&&(t.setRenderTargetTextures(M,Xt.colorTexture,f.ignoreDepthValues?void 0:Xt.depthStencilTexture),t.setRenderTarget(M))}let mt=b[st];mt===void 0&&(mt=new $e,mt.layers.enable(st),mt.viewport=new de,b[st]=mt),mt.matrix.fromArray(vt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(vt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),st===0&&(v.matrix.copy(mt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),W===!0&&v.cameras.push(mt)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){const st=h.getDepthInformation(L[0]);st&&st.isValid&&st.texture&&x.init(t,st,s.renderState)}}for(let L=0;L<S.length;L++){const W=_[L],K=S[L];W!==null&&K!==void 0&&K.update(W,et,c||o)}xt&&xt(Z,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}const Bt=new jc;Bt.setAnimationLoop(It),this.setAnimationLoop=function(Z){xt=Z},this.dispose=function(){}}}const ii=new xn,Ug=new ee;function zg(n,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Jc(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,M,S,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),h(g,d)):d.isMeshPhongMaterial?(r(g,d),u(g,d)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&m(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),p(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&a(g,d)):d.isPointsMaterial?l(g,d,M,S):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===ke&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===ke&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const M=t.get(d),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,ii.copy(_),ii.x*=-1,ii.y*=-1,ii.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),g.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(ii)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function a(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,M,S){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*M,g.scale.value=S*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function u(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function h(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function m(g,d,M){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ke&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){const M=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ng(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const _=S.program;i.uniformBlockBinding(M,_)}function c(M,S){let _=s[M.id];_===void 0&&(p(M),_=u(M),s[M.id]=_,M.addEventListener("dispose",g));const R=S.program;i.updateUBOMapping(M,R);const w=t.render.frame;r[M.id]!==w&&(f(M),r[M.id]=w)}function u(M){const S=h();M.__bindingPointIndex=S;const _=n.createBuffer(),R=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,R,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],_=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,A=_.length;w<A;w++){const P=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,v=P.length;b<v;b++){const C=P[b];if(m(C,w,b,R)===!0){const k=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let G=0;G<F.length;G++){const Y=F[G],J=x(Y);typeof Y=="number"||typeof Y=="boolean"?(C.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+X,C.__data)):Y.isMatrix3?(C.__data[0]=Y.elements[0],C.__data[1]=Y.elements[1],C.__data[2]=Y.elements[2],C.__data[3]=0,C.__data[4]=Y.elements[3],C.__data[5]=Y.elements[4],C.__data[6]=Y.elements[5],C.__data[7]=0,C.__data[8]=Y.elements[6],C.__data[9]=Y.elements[7],C.__data[10]=Y.elements[8],C.__data[11]=0):(Y.toArray(C.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,S,_,R){const w=M.value,A=S+"_"+_;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const P=R[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return R[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function p(M){const S=M.uniforms;let _=0;const R=16;for(let A=0,P=S.length;A<P;A++){const b=Array.isArray(S[A])?S[A]:[S[A]];for(let v=0,C=b.length;v<C;v++){const k=b[v],F=Array.isArray(k.value)?k.value:[k.value];for(let X=0,G=F.length;X<G;X++){const Y=F[X],J=x(Y),V=_%R,rt=V%J.boundary,at=V+rt;_+=rt,at!==0&&R-at<J.storage&&(_+=R-at),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=J.storage}}}const w=_%R;return w>0&&(_+=R-w),M.__size=_,M.__cache={},this}function x(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function g(M){const S=M.target;S.removeEventListener("dispose",g);const _=o.indexOf(S.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(const M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}class Fg{constructor(t={}){const{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const p=new Uint32Array(4),x=new Int32Array(4);let g=null,d=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Ln,this.toneMappingExposure=1;const _=this;let R=!1,w=0,A=0,P=null,b=-1,v=null;const C=new de,k=new de;let F=null;const X=new Tt(0);let G=0,Y=e.width,J=e.height,V=1,rt=null,at=null;const xt=new de(0,0,Y,J),It=new de(0,0,Y,J);let Bt=!1;const Z=new Pa;let et=!1,L=!1;const W=new ee,K=new ee,st=new I,vt=new de,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function Xt(){return P===null?V:1}let U=i;function Me(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xa}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){const z="webgl2";if(U=Me(z,E),U===null)throw Me(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,Vt,Rt,se,wt,T,y,O,j,tt,$,bt,ct,dt,qt,nt,gt,Ct,Pt,_t,Wt,Nt,ne,D;function lt(){kt=new Gm(U),kt.init(),Nt=new Ag(U,kt),Vt=new Nm(U,kt,t,Nt),Rt=new Eg(U,kt),Vt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),se=new Xm(U),wt=new cg,T=new wg(U,kt,Rt,wt,Vt,Nt,se),y=new Om(_),O=new Hm(_),j=new jf(U),ne=new Um(U,j),tt=new Vm(U,j,se,ne),$=new Ym(U,tt,j,se),Pt=new qm(U,Vt,T),nt=new Fm(wt),bt=new lg(_,y,O,kt,Vt,ne,nt),ct=new zg(_,wt),dt=new hg,qt=new _g(kt),Ct=new Dm(_,y,O,Rt,$,m,l),gt=new Sg(_,$,Vt),D=new Ng(U,se,Vt,Rt),_t=new zm(U,kt,se),Wt=new Wm(U,kt,se),se.programs=bt.programs,_.capabilities=Vt,_.extensions=kt,_.properties=wt,_.renderLists=dt,_.shadowMap=gt,_.state=Rt,_.info=se}lt();const q=new Dg(_,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(Y,J,!1))},this.getSize=function(E){return E.set(Y,J)},this.setSize=function(E,z,B=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=E,J=z,e.width=Math.floor(E*V),e.height=Math.floor(z*V),B===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Y*V,J*V).floor()},this.setDrawingBufferSize=function(E,z,B){Y=E,J=z,V=B,e.width=Math.floor(E*B),e.height=Math.floor(z*B),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(xt)},this.setViewport=function(E,z,B,H){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,z,B,H),Rt.viewport(C.copy(xt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(It)},this.setScissor=function(E,z,B,H){E.isVector4?It.set(E.x,E.y,E.z,E.w):It.set(E,z,B,H),Rt.scissor(k.copy(It).multiplyScalar(V).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(E){Rt.setScissorTest(Bt=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,z=!0,B=!0){let H=0;if(E){let N=!1;if(P!==null){const it=P.texture.format;N=it===wa||it===Ta||it===Ea}if(N){const it=P.texture.type,ht=it===Un||it===ui||it===Es||it===Wi||it===ya||it===Sa,Mt=Ct.getClearColor(),yt=Ct.getClearAlpha(),Lt=Mt.r,Ut=Mt.g,St=Mt.b;ht?(p[0]=Lt,p[1]=Ut,p[2]=St,p[3]=yt,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Lt,x[1]=Ut,x[2]=St,x[3]=yt,U.clearBufferiv(U.COLOR,0,x))}else H|=U.COLOR_BUFFER_BIT}z&&(H|=U.DEPTH_BUFFER_BIT),B&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),dt.dispose(),qt.dispose(),wt.dispose(),y.dispose(),O.dispose(),$.dispose(),ne.dispose(),D.dispose(),bt.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ba),q.removeEventListener("sessionend",ka),Kn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=se.autoReset,z=gt.enabled,B=gt.autoUpdate,H=gt.needsUpdate,N=gt.type;lt(),se.autoReset=E,gt.enabled=z,gt.autoUpdate=B,gt.needsUpdate=H,gt.type=N}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){const z=E.target;z.removeEventListener("dispose",Dt),ce(z)}function ce(E){Ae(E),wt.remove(E)}function Ae(E){const z=wt.get(E).programs;z!==void 0&&(z.forEach(function(B){bt.releaseProgram(B)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,B,H,N,it){z===null&&(z=Gt);const ht=N.isMesh&&N.matrixWorld.determinant()<0,Mt=du(E,z,B,H,N);Rt.setMaterial(H,ht);let yt=B.index,Lt=1;if(H.wireframe===!0){if(yt=tt.getWireframeAttribute(B),yt===void 0)return;Lt=2}const Ut=B.drawRange,St=B.attributes.position;let Zt=Ut.start*Lt,ie=(Ut.start+Ut.count)*Lt;it!==null&&(Zt=Math.max(Zt,it.start*Lt),ie=Math.min(ie,(it.start+it.count)*Lt)),yt!==null?(Zt=Math.max(Zt,0),ie=Math.min(ie,yt.count)):St!=null&&(Zt=Math.max(Zt,0),ie=Math.min(ie,St.count));const re=ie-Zt;if(re<0||re===1/0)return;ne.setup(N,H,Mt,B,yt);let Oe,Kt=_t;if(yt!==null&&(Oe=j.get(yt),Kt=Wt,Kt.setIndex(Oe)),N.isMesh)H.wireframe===!0?(Rt.setLineWidth(H.wireframeLinewidth*Xt()),Kt.setMode(U.LINES)):Kt.setMode(U.TRIANGLES);else if(N.isLine){let Et=H.linewidth;Et===void 0&&(Et=1),Rt.setLineWidth(Et*Xt()),N.isLineSegments?Kt.setMode(U.LINES):N.isLineLoop?Kt.setMode(U.LINE_LOOP):Kt.setMode(U.LINE_STRIP)}else N.isPoints?Kt.setMode(U.POINTS):N.isSprite&&Kt.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Et=N._multiDrawStarts,Sn=N._multiDrawCounts,jt=N._multiDrawCount,Qe=yt?j.get(yt).bytesPerElement:1,_i=wt.get(H).currentProgram.getUniforms();for(let He=0;He<jt;He++)_i.setValue(U,"_gl_DrawID",He),Kt.render(Et[He]/Qe,Sn[He])}else if(N.isInstancedMesh)Kt.renderInstances(Zt,re,N.count);else if(B.isInstancedBufferGeometry){const Et=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Sn=Math.min(B.instanceCount,Et);Kt.renderInstances(Zt,re,Sn)}else Kt.render(Zt,re)};function Qt(E,z,B){E.transparent===!0&&E.side===ze&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,Is(E,z,B),E.side=$n,E.needsUpdate=!0,Is(E,z,B),E.side=ze):Is(E,z,B)}this.compile=function(E,z,B=null){B===null&&(B=E),d=qt.get(B),d.init(z),S.push(d),B.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),E!==B&&E.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();const H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const it=N.material;if(it)if(Array.isArray(it))for(let ht=0;ht<it.length;ht++){const Mt=it[ht];Qt(Mt,B,N),H.add(Mt)}else Qt(it,B,N),H.add(it)}),S.pop(),d=null,H},this.compileAsync=function(E,z,B=null){const H=this.compile(E,z,B);return new Promise(N=>{function it(){if(H.forEach(function(ht){wt.get(ht).currentProgram.isReady()&&H.delete(ht)}),H.size===0){N(E);return}setTimeout(it,10)}kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let je=null;function yn(E){je&&je(E)}function Ba(){Kn.stop()}function ka(){Kn.start()}const Kn=new jc;Kn.setAnimationLoop(yn),typeof self<"u"&&Kn.setContext(self),this.setAnimationLoop=function(E){je=E,q.setAnimationLoop(E),E===null?Kn.stop():Kn.start()},q.addEventListener("sessionstart",Ba),q.addEventListener("sessionend",ka),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,z,P),d=qt.get(E,S.length),d.init(z),S.push(d),K.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(K),L=this.localClippingEnabled,et=nt.init(this.clippingPlanes,L),g=dt.get(E,M.length),g.init(),M.push(g),q.enabled===!0&&q.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Pr(it,z,-1/0,_.sortObjects)}Pr(E,z,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(rt,at),mt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,mt&&Ct.addToRenderList(g,E),this.info.render.frame++,et===!0&&nt.beginShadows();const B=d.state.shadowsArray;gt.render(B,E,z),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=g.opaque,N=g.transmissive;if(d.setupLights(),z.isArrayCamera){const it=z.cameras;if(N.length>0)for(let ht=0,Mt=it.length;ht<Mt;ht++){const yt=it[ht];Ga(H,N,E,yt)}mt&&Ct.render(E);for(let ht=0,Mt=it.length;ht<Mt;ht++){const yt=it[ht];Ha(g,E,yt,yt.viewport)}}else N.length>0&&Ga(H,N,E,z),mt&&Ct.render(E),Ha(g,E,z);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,z),ne.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],et===!0&&nt.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Pr(E,z,B,H){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){H&&vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(K);const ht=$.update(E),Mt=E.material;Mt.visible&&g.push(E,ht,Mt,B,vt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const ht=$.update(E),Mt=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),vt.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),vt.copy(ht.boundingSphere.center)),vt.applyMatrix4(E.matrixWorld).applyMatrix4(K)),Array.isArray(Mt)){const yt=ht.groups;for(let Lt=0,Ut=yt.length;Lt<Ut;Lt++){const St=yt[Lt],Zt=Mt[St.materialIndex];Zt&&Zt.visible&&g.push(E,ht,Zt,B,vt.z,St)}}else Mt.visible&&g.push(E,ht,Mt,B,vt.z,null)}}const it=E.children;for(let ht=0,Mt=it.length;ht<Mt;ht++)Pr(it[ht],z,B,H)}function Ha(E,z,B,H){const N=E.opaque,it=E.transmissive,ht=E.transparent;d.setupLightsView(B),et===!0&&nt.setGlobalState(_.clippingPlanes,B),H&&Rt.viewport(C.copy(H)),N.length>0&&Ls(N,z,B),it.length>0&&Ls(it,z,B),ht.length>0&&Ls(ht,z,B),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ga(E,z,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new hi(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Cs:Un,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));const it=d.state.transmissionRenderTarget[H.id],ht=H.viewport||C;it.setSize(ht.z,ht.w);const Mt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(X),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),mt&&Ct.render(B);const yt=_.toneMapping;_.toneMapping=Ln;const Lt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),et===!0&&nt.setGlobalState(_.clippingPlanes,H),Ls(E,B,H),T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let St=0,Zt=z.length;St<Zt;St++){const ie=z[St],re=ie.object,Oe=ie.geometry,Kt=ie.material,Et=ie.group;if(Kt.side===ze&&re.layers.test(H.layers)){const Sn=Kt.side;Kt.side=ke,Kt.needsUpdate=!0,Va(re,B,H,Oe,Kt,Et),Kt.side=Sn,Kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(T.updateMultisampleRenderTarget(it),T.updateRenderTargetMipmap(it))}_.setRenderTarget(Mt),_.setClearColor(X,G),Lt!==void 0&&(H.viewport=Lt),_.toneMapping=yt}function Ls(E,z,B){const H=z.isScene===!0?z.overrideMaterial:null;for(let N=0,it=E.length;N<it;N++){const ht=E[N],Mt=ht.object,yt=ht.geometry,Lt=H===null?ht.material:H,Ut=ht.group;Mt.layers.test(B.layers)&&Va(Mt,z,B,yt,Lt,Ut)}}function Va(E,z,B,H,N,it){E.onBeforeRender(_,z,B,H,N,it),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,z,B,H,E,it),N.transparent===!0&&N.side===ze&&N.forceSinglePass===!1?(N.side=ke,N.needsUpdate=!0,_.renderBufferDirect(B,z,H,N,E,it),N.side=$n,N.needsUpdate=!0,_.renderBufferDirect(B,z,H,N,E,it),N.side=ze):_.renderBufferDirect(B,z,H,N,E,it),E.onAfterRender(_,z,B,H,N,it)}function Is(E,z,B){z.isScene!==!0&&(z=Gt);const H=wt.get(E),N=d.state.lights,it=d.state.shadowsArray,ht=N.state.version,Mt=bt.getParameters(E,N.state,it,z,B),yt=bt.getProgramCacheKey(Mt);let Lt=H.programs;H.environment=E.isMeshStandardMaterial?z.environment:null,H.fog=z.fog,H.envMap=(E.isMeshStandardMaterial?O:y).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Lt===void 0&&(E.addEventListener("dispose",Dt),Lt=new Map,H.programs=Lt);let Ut=Lt.get(yt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===ht)return Xa(E,Mt),Ut}else Mt.uniforms=bt.getUniforms(E),E.onBeforeCompile(Mt,_),Ut=bt.acquireProgram(Mt,yt),Lt.set(yt,Ut),H.uniforms=Mt.uniforms;const St=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(St.clippingPlanes=nt.uniform),Xa(E,Mt),H.needsLights=mu(E),H.lightsStateVersion=ht,H.needsLights&&(St.ambientLightColor.value=N.state.ambient,St.lightProbe.value=N.state.probe,St.directionalLights.value=N.state.directional,St.directionalLightShadows.value=N.state.directionalShadow,St.spotLights.value=N.state.spot,St.spotLightShadows.value=N.state.spotShadow,St.rectAreaLights.value=N.state.rectArea,St.ltc_1.value=N.state.rectAreaLTC1,St.ltc_2.value=N.state.rectAreaLTC2,St.pointLights.value=N.state.point,St.pointLightShadows.value=N.state.pointShadow,St.hemisphereLights.value=N.state.hemi,St.directionalShadowMap.value=N.state.directionalShadowMap,St.directionalShadowMatrix.value=N.state.directionalShadowMatrix,St.spotShadowMap.value=N.state.spotShadowMap,St.spotLightMatrix.value=N.state.spotLightMatrix,St.spotLightMap.value=N.state.spotLightMap,St.pointShadowMap.value=N.state.pointShadowMap,St.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function Wa(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Xa(E,z){const B=wt.get(E);B.outputColorSpace=z.outputColorSpace,B.batching=z.batching,B.batchingColor=z.batchingColor,B.instancing=z.instancing,B.instancingColor=z.instancingColor,B.instancingMorph=z.instancingMorph,B.skinning=z.skinning,B.morphTargets=z.morphTargets,B.morphNormals=z.morphNormals,B.morphColors=z.morphColors,B.morphTargetsCount=z.morphTargetsCount,B.numClippingPlanes=z.numClippingPlanes,B.numIntersection=z.numClipIntersection,B.vertexAlphas=z.vertexAlphas,B.vertexTangents=z.vertexTangents,B.toneMapping=z.toneMapping}function du(E,z,B,H,N){z.isScene!==!0&&(z=Gt),T.resetTextureUnits();const it=z.fog,ht=H.isMeshStandardMaterial?z.environment:null,Mt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,yt=(H.isMeshStandardMaterial?O:y).get(H.envMap||ht),Lt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ut=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),St=!!B.morphAttributes.position,Zt=!!B.morphAttributes.normal,ie=!!B.morphAttributes.color;let re=Ln;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(re=_.toneMapping);const Oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Kt=Oe!==void 0?Oe.length:0,Et=wt.get(H),Sn=d.state.lights;if(et===!0&&(L===!0||E!==v)){const Ye=E===v&&H.id===b;nt.setState(H,E,Ye)}let jt=!1;H.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==Sn.state.version||Et.outputColorSpace!==Mt||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==yt||H.fog===!0&&Et.fog!==it||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==nt.numPlanes||Et.numIntersection!==nt.numIntersection)||Et.vertexAlphas!==Lt||Et.vertexTangents!==Ut||Et.morphTargets!==St||Et.morphNormals!==Zt||Et.morphColors!==ie||Et.toneMapping!==re||Et.morphTargetsCount!==Kt)&&(jt=!0):(jt=!0,Et.__version=H.version);let Qe=Et.currentProgram;jt===!0&&(Qe=Is(H,z,N));let _i=!1,He=!1,Qi=!1;const oe=Qe.getUniforms(),cn=Et.uniforms;if(Rt.useProgram(Qe.program)&&(_i=!0,He=!0,Qi=!0),H.id!==b&&(b=H.id,He=!0),_i||v!==E){Rt.buffers.depth.getReversed()?(W.copy(E.projectionMatrix),Af(W),Rf(W),oe.setValue(U,"projectionMatrix",W)):oe.setValue(U,"projectionMatrix",E.projectionMatrix),oe.setValue(U,"viewMatrix",E.matrixWorldInverse);const On=oe.map.cameraPosition;On!==void 0&&On.setValue(U,st.setFromMatrixPosition(E.matrixWorld)),Vt.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&oe.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,He=!0,Qi=!0)}if(N.isSkinnedMesh){oe.setOptional(U,N,"bindMatrix"),oe.setOptional(U,N,"bindMatrixInverse");const Ye=N.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),oe.setValue(U,"boneTexture",Ye.boneTexture,T))}N.isBatchedMesh&&(oe.setOptional(U,N,"batchingTexture"),oe.setValue(U,"batchingTexture",N._matricesTexture,T),oe.setOptional(U,N,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",N._indirectTexture,T),oe.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",N._colorsTexture,T));const ts=B.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Pt.update(N,B,Qe),(He||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,oe.setValue(U,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(cn.envMap.value=yt,cn.flipEnvMap.value=yt.isCubeTexture&&yt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),He&&(oe.setValue(U,"toneMappingExposure",_.toneMappingExposure),Et.needsLights&&pu(cn,Qi),it&&H.fog===!0&&ct.refreshFogUniforms(cn,it),ct.refreshMaterialUniforms(cn,H,V,J,d.state.transmissionRenderTarget[E.id]),pr.upload(U,Wa(Et),cn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pr.upload(U,Wa(Et),cn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&oe.setValue(U,"center",N.center),oe.setValue(U,"modelViewMatrix",N.modelViewMatrix),oe.setValue(U,"normalMatrix",N.normalMatrix),oe.setValue(U,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ye=H.uniformsGroups;for(let On=0,Bn=Ye.length;On<Bn;On++){const qa=Ye[On];D.update(qa,Qe),D.bind(qa,Qe)}}return Qe}function pu(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function mu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,z,B){wt.get(E.texture).__webglTexture=z,wt.get(E.depthTexture).__webglTexture=B;const H=wt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const B=wt.get(E);B.__webglFramebuffer=z,B.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,B=0){P=E,w=z,A=B;let H=!0,N=null,it=!1,ht=!1;if(E){const yt=wt.get(E);if(yt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),H=!1;else if(yt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(yt.__hasExternalTextures)T.rebindTextures(E,wt.get(E.texture).__webglTexture,wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const St=E.depthTexture;if(yt.__boundDepthTexture!==St){if(St!==null&&wt.has(St)&&(E.width!==St.image.width||E.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(ht=!0);const Ut=wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?N=Ut[z][B]:N=Ut[z],it=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?N=wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[B]:N=Ut,C.copy(E.viewport),k.copy(E.scissor),F=E.scissorTest}else C.copy(xt).multiplyScalar(V).floor(),k.copy(It).multiplyScalar(V).floor(),F=Bt;if(Rt.bindFramebuffer(U.FRAMEBUFFER,N)&&H&&Rt.drawBuffers(E,N),Rt.viewport(C),Rt.scissor(k),Rt.setScissorTest(F),it){const yt=wt.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,yt.__webglTexture,B)}else if(ht){const yt=wt.get(E.texture),Lt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,B||0,Lt)}b=-1},this.readRenderTargetPixels=function(E,z,B,H,N,it,ht){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(Mt=Mt[ht]),Mt){Rt.bindFramebuffer(U.FRAMEBUFFER,Mt);try{const yt=E.texture,Lt=yt.format,Ut=yt.type;if(!Vt.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-H&&B>=0&&B<=E.height-N&&U.readPixels(z,B,H,N,Nt.convert(Lt),Nt.convert(Ut),it)}finally{const yt=P!==null?wt.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(E,z,B,H,N,it,ht){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ht!==void 0&&(Mt=Mt[ht]),Mt){const yt=E.texture,Lt=yt.format,Ut=yt.type;if(!Vt.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-H&&B>=0&&B<=E.height-N){Rt.bindFramebuffer(U.FRAMEBUFFER,Mt);const St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(z,B,H,N,Nt.convert(Lt),Nt.convert(Ut),0);const Zt=P!==null?wt.get(P).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Zt);const ie=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await wf(U,ie,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(St),U.deleteSync(ie),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,B=0){E.isTexture!==!0&&(hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-B),N=Math.floor(E.image.width*H),it=Math.floor(E.image.height*H),ht=z!==null?z.x:0,Mt=z!==null?z.y:0;T.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,ht,Mt,N,it),Rt.unbindTexture()},this.copyTextureToTexture=function(E,z,B=null,H=null,N=0){E.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],z=arguments[2],N=arguments[3]||0,B=null);let it,ht,Mt,yt,Lt,Ut,St,Zt,ie;const re=E.isCompressedTexture?E.mipmaps[N]:E.image;B!==null?(it=B.max.x-B.min.x,ht=B.max.y-B.min.y,Mt=B.isBox3?B.max.z-B.min.z:1,yt=B.min.x,Lt=B.min.y,Ut=B.isBox3?B.min.z:0):(it=re.width,ht=re.height,Mt=re.depth||1,yt=0,Lt=0,Ut=0),H!==null?(St=H.x,Zt=H.y,ie=H.z):(St=0,Zt=0,ie=0);const Oe=Nt.convert(z.format),Kt=Nt.convert(z.type);let Et;z.isData3DTexture?(T.setTexture3D(z,0),Et=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Et=U.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Et=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const Sn=U.getParameter(U.UNPACK_ROW_LENGTH),jt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Qe=U.getParameter(U.UNPACK_SKIP_PIXELS),_i=U.getParameter(U.UNPACK_SKIP_ROWS),He=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,re.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,re.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Lt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ut);const Qi=E.isDataArrayTexture||E.isData3DTexture,oe=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const cn=wt.get(E),ts=wt.get(z),Ye=wt.get(cn.__renderTarget),On=wt.get(ts.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,Ye.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Bn=0;Bn<Mt;Bn++)Qi&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(E).__webglTexture,N,Ut+Bn),E.isDepthTexture?(oe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(z).__webglTexture,N,ie+Bn),U.blitFramebuffer(yt,Lt,it,ht,St,Zt,it,ht,U.DEPTH_BUFFER_BIT,U.NEAREST)):oe?U.copyTexSubImage3D(Et,N,St,Zt,ie+Bn,yt,Lt,it,ht):U.copyTexSubImage2D(Et,N,St,Zt,ie+Bn,yt,Lt,it,ht);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else oe?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Et,N,St,Zt,ie,it,ht,Mt,Oe,Kt,re.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,N,St,Zt,ie,it,ht,Mt,Oe,re.data):U.texSubImage3D(Et,N,St,Zt,ie,it,ht,Mt,Oe,Kt,re):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,St,Zt,it,ht,Oe,Kt,re.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,St,Zt,re.width,re.height,Oe,re.data):U.texSubImage2D(U.TEXTURE_2D,N,St,Zt,it,ht,Oe,Kt,re);U.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,_i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,He),N===0&&z.generateMipmaps&&U.generateMipmap(Et),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,z,B=null,H=null,N=0){return E.isTexture!==!0&&(hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,E=arguments[2],z=arguments[3],N=arguments[4]||0),hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,B,H,N)},this.initRenderTarget=function(E){wt.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,Rt.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}}class Ia{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=i}clone(){return new Ia(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Og extends _e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bg extends Ie{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xe,u=Xe,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tc extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ii=new ee,ec=new ee,er=[],nc=new gi,kg=new ee,as=new Ht,ls=new $i;class Hg extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ii),nc.copy(t.boundingBox).applyMatrix4(Ii),this.boundingBox.union(nc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ii),ls.copy(t.boundingSphere).applyMatrix4(Ii),this.boundingSphere.union(ls)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ls.copy(this.boundingSphere),ls.applyMatrix4(i),t.ray.intersectsSphere(ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ii),ec.multiplyMatrices(i,Ii),as.matrixWorld=ec,as.raycast(t,er);for(let o=0,a=er.length;o<a;o++){const l=er[o];l.instanceId=r,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bg(new Float32Array(s*this.count),s,this.count,ba,pn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ru extends Ki{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Sr=new I,br=new I,ic=new ee,cs=new Ra,nr=new $i,ao=new I,sc=new I;class Gg extends _e{constructor(t=new we,e=new ru){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Sr.fromBufferAttribute(e,s-1),br.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Sr.distanceTo(br);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(s),nr.radius+=r,t.ray.intersectsSphere(nr)===!1)return;ic.copy(s).invert(),cs.copy(t.ray).applyMatrix4(ic);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=m,g=p-1;x<g;x+=c){const d=u.getX(x),M=u.getX(x+1),S=ir(this,t,cs,l,d,M);S&&e.push(S)}if(this.isLineLoop){const x=u.getX(p-1),g=u.getX(m),d=ir(this,t,cs,l,x,g);d&&e.push(d)}}else{const m=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=m,g=p-1;x<g;x+=c){const d=ir(this,t,cs,l,x,x+1);d&&e.push(d)}if(this.isLineLoop){const x=ir(this,t,cs,l,p-1,m);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ir(n,t,e,i,s,r){const o=n.geometry.attributes.position;if(Sr.fromBufferAttribute(o,s),br.fromBufferAttribute(o,r),e.distanceSqToSegment(Sr,br,ao,sc)>i)return;ao.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ao);if(!(l<t.near||l>t.far))return{distance:l,point:sc.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const rc=new I,oc=new I;class Vg extends Gg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)rc.fromBufferAttribute(e,s),oc.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+rc.distanceTo(oc);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class la extends Ie{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new I,s=[],r=[],o=[],a=new I,l=new ee;for(let m=0;m<=t;m++){const p=m/t;s[m]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Te(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Te(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Da extends Mn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wg extends Da{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ua(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,m*=u,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const sr=new I,lo=new Ua,co=new Ua,uo=new Ua;class Xg extends Mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new I){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sr.subVectors(s[0],s[1]).add(s[0]),c=sr);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),lo.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,g),co.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,g),uo.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(lo.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),co.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),uo.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(lo.calc(l),co.calc(l),uo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ac(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function qg(n,t){const e=1-n;return e*e*t}function Yg(n,t){return 2*(1-n)*n*t}function Zg(n,t){return n*n*t}function xs(n,t,e,i){return qg(n,t)+Yg(n,e)+Zg(n,i)}function Jg(n,t){const e=1-n;return e*e*e*t}function $g(n,t){const e=1-n;return 3*e*e*n*t}function Kg(n,t){return 3*(1-n)*n*n*t}function jg(n,t){return n*n*n*t}function vs(n,t,e,i,s){return Jg(n,t)+$g(n,e)+Kg(n,i)+jg(n,s)}class ou extends Mn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qg extends Mn{constructor(t=new I,e=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(vs(t,s.x,r.x,o.x,a.x),vs(t,s.y,r.y,o.y,a.y),vs(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class au extends Mn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class t_ extends Mn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lu extends Mn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xs(t,s.x,r.x,o.x),xs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class e_ extends Mn{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xs(t,s.x,r.x,o.x),xs(t,s.y,r.y,o.y),xs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cu extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(ac(a,l.x,c.x,u.x,h.x),ac(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:Wg,CatmullRomCurve3:Xg,CubicBezierCurve:ou,CubicBezierCurve3:Qg,EllipseCurve:Da,LineCurve:au,LineCurve3:t_,QuadraticBezierCurve:lu,QuadraticBezierCurve3:e_,SplineCurve:cu});class n_ extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new lc[s.type]().fromJSON(s))}return this}}class ca extends n_{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new au(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new lu(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new ou(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new cu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){const c=new Da(t,e,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class za extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const m=i+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new za(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ps extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],m=[];let p=0;const x=[],g=i/2;let d=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(f,3)),this.setAttribute("uv",new Jt(m,2));function M(){const _=new I,R=new I;let w=0;const A=(e-t)/i;for(let P=0;P<=r;P++){const b=[],v=P/r,C=v*(e-t)+t;for(let k=0;k<=s;k++){const F=k/s,X=F*l+a,G=Math.sin(X),Y=Math.cos(X);R.x=C*G,R.y=-v*i+g,R.z=C*Y,h.push(R.x,R.y,R.z),_.set(G,A,Y).normalize(),f.push(_.x,_.y,_.z),m.push(F,1-v),b.push(p++)}x.push(b)}for(let P=0;P<s;P++)for(let b=0;b<r;b++){const v=x[b][P],C=x[b+1][P],k=x[b+1][P+1],F=x[b][P+1];(t>0||b!==0)&&(u.push(v,C,F),w+=3),(e>0||b!==r-1)&&(u.push(C,k,F),w+=3)}c.addGroup(d,w,0),d+=w}function S(_){const R=p,w=new pt,A=new I;let P=0;const b=_===!0?t:e,v=_===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,g*v,0),f.push(0,v,0),m.push(.5,.5),p++;const C=p;for(let k=0;k<=s;k++){const X=k/s*l+a,G=Math.cos(X),Y=Math.sin(X);A.x=b*Y,A.y=g*v,A.z=b*G,h.push(A.x,A.y,A.z),f.push(0,v,0),w.x=G*.5+.5,w.y=Y*.5*v+.5,m.push(w.x,w.y),p++}for(let k=0;k<s;k++){const F=R+k,X=C+k;_===!0?u.push(X,X+1,F):u.push(X+1,X,F),P+=3}c.addGroup(d,P,_===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ps(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Yi extends Ps{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Yi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Na extends we{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new I,_=new I,R=new I;for(let w=0;w<e.length;w+=3)m(e[w+0],S),m(e[w+1],_),m(e[w+2],R),l(S,_,R,M)}function l(M,S,_,R){const w=R+1,A=[];for(let P=0;P<=w;P++){A[P]=[];const b=M.clone().lerp(_,P/w),v=S.clone().lerp(_,P/w),C=w-P;for(let k=0;k<=C;k++)k===0&&P===w?A[P][k]=b:A[P][k]=b.clone().lerp(v,k/C)}for(let P=0;P<w;P++)for(let b=0;b<2*(w-P)-1;b++){const v=Math.floor(b/2);b%2===0?(f(A[P][v+1]),f(A[P+1][v]),f(A[P][v])):(f(A[P][v+1]),f(A[P+1][v+1]),f(A[P+1][v]))}}function c(M){const S=new I;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function u(){const M=new I;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const _=g(M)/2/Math.PI+.5,R=d(M)/Math.PI+.5;o.push(_,1-R)}p(),h()}function h(){for(let M=0;M<o.length;M+=6){const S=o[M+0],_=o[M+2],R=o[M+4],w=Math.max(S,_,R),A=Math.min(S,_,R);w>.9&&A<.1&&(S<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,S){const _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function p(){const M=new I,S=new I,_=new I,R=new I,w=new pt,A=new pt,P=new pt;for(let b=0,v=0;b<r.length;b+=9,v+=6){M.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),w.set(o[v+0],o[v+1]),A.set(o[v+2],o[v+3]),P.set(o[v+4],o[v+5]),R.copy(M).add(S).add(_).divideScalar(3);const C=g(R);x(w,v+0,M,C),x(A,v+2,S,C),x(P,v+4,_,C)}}function x(M,S,_,R){R<0&&M.x===1&&(o[S]=M.x-1),_.x===0&&_.z===0&&(o[S]=R/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Na(t.vertices,t.indices,t.radius,t.details)}}class ua extends ca{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new ca().fromJSON(s))}return this}}const i_={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=uu(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,m;if(i&&(r=l_(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let p=e;p<s;p+=e)h=n[p],f=n[p+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return ws(r,o,e,a,l,m,0),o}};function uu(n,t,e,i,s){let r,o;if(s===v_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=cc(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=cc(r,n[r],n[r+1],o);return o&&Cr(o,o.next)&&(Rs(o),o=o.next),o}function di(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Cr(e,e.next)||le(e.prev,e,e.next)===0)){if(Rs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ws(n,t,e,i,s,r,o){if(!n)return;!o&&r&&d_(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?r_(n,i,s,r):s_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Rs(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=o_(di(n),t,e),ws(n,t,e,i,s,r,2)):o===2&&a_(n,t,e,i,s,r):ws(di(n),t,e,i,s,r,1);break}}}function s_(n){const t=n.prev,e=n,i=n.next;if(le(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c;let p=i.next;for(;p!==t;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=m&&Ni(s,a,r,l,o,c,p.x,p.y)&&le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function r_(n,t,e,i){const s=n.prev,r=n,o=n.next;if(le(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,p=u<h?u<f?u:f:h<f?h:f,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,d=ha(m,p,t,e,i),M=ha(x,g,t,e,i);let S=n.prevZ,_=n.nextZ;for(;S&&S.z>=d&&_&&_.z<=M;){if(S.x>=m&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ni(a,u,l,h,c,f,S.x,S.y)&&le(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=m&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ni(a,u,l,h,c,f,_.x,_.y)&&le(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=d;){if(S.x>=m&&S.x<=x&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Ni(a,u,l,h,c,f,S.x,S.y)&&le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&Ni(a,u,l,h,c,f,_.x,_.y)&&le(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function o_(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Cr(s,r)&&hu(s,i,i.next,r)&&As(s,r)&&As(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Rs(i),Rs(i.next),i=n=r),i=i.next}while(i!==n);return di(i)}function a_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g_(o,a)){let l=fu(o,a);o=di(o,o.next),l=di(l,l.next),ws(o,t,e,i,s,r,0),ws(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function l_(n,t,e,i){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=uu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(m_(c));for(s.sort(c_),r=0;r<s.length;r++)e=u_(s[r],e);return e}function c_(n,t){return n.x-t.x}function u_(n,t){const e=h_(n,t);if(!e)return t;const i=fu(e,n);return di(i,i.next),di(e,e.next)}function h_(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ni(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),As(e,n)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&f_(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function f_(n,t){return le(n.prev,n,t.prev)<0&&le(t.next,n,n.next)<0}function d_(n,t,e,i){let s=n;do s.z===0&&(s.z=ha(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,p_(s)}function p_(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function ha(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function m_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ni(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function g_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!__(n,t)&&(As(n,t)&&As(t,n)&&x_(n,t)&&(le(n.prev,n,t.prev)||le(n,t.prev,t))||Cr(n,t)&&le(n.prev,n,n.next)>0&&le(t.prev,t,t.next)>0)}function le(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Cr(n,t){return n.x===t.x&&n.y===t.y}function hu(n,t,e,i){const s=or(le(n,t,e)),r=or(le(n,t,i)),o=or(le(e,i,n)),a=or(le(e,i,t));return!!(s!==r&&o!==a||s===0&&rr(n,e,t)||r===0&&rr(n,i,t)||o===0&&rr(e,n,i)||a===0&&rr(e,t,i))}function rr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function or(n){return n>0?1:n<0?-1:0}function __(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function As(n,t){return le(n.prev,n,n.next)<0?le(n,t,n.next)>=0&&le(n,n.prev,t)>=0:le(n,t,n.prev)<0||le(n,n.next,t)<0}function x_(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fu(n,t){const e=new fa(n.i,n.x,n.y),i=new fa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function cc(n,t,e,i){const s=new fa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function v_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Ms{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];uc(t),hc(i,t);let o=t.length;e.forEach(uc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hc(i,e[l]);const a=i_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function uc(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function hc(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class Fa extends Na{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fa(t.radius,t.detail)}}class Er extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,m=new I,p=new pt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const d=r+g/i*o;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){const g=x*(i+1);for(let d=0;d<i;d++){const M=d+g,S=M,_=M+i+1,R=M+i+2,w=M+1;a.push(S,_,w),a.push(_,R,w)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tr extends we{constructor(t=new ua([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(u){const h=s.length/3,f=u.extractPoints(e);let m=f.shape;const p=f.holes;Ms.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,d=p.length;g<d;g++){const M=p[g];Ms.isClockWise(M)===!0&&(p[g]=M.reverse())}const x=Ms.triangulateShape(m,p);for(let g=0,d=p.length;g<d;g++){const M=p[g];m=m.concat(M)}for(let g=0,d=m.length;g<d;g++){const M=m[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,d=x.length;g<d;g++){const M=x[g],S=M[0]+h,_=M[1]+h,R=M[2]+h;i.push(S,_,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return M_(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new Tr(i,t.curveSegments)}}function M_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class he extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,f=new I,m=[],p=[],x=[],g=[];for(let d=0;d<=i;d++){const M=[],S=d/i;let _=0;d===0&&o===0?_=.5/e:d===i&&l===Math.PI&&(_=-.5/e);for(let R=0;R<=e;R++){const w=R/e;h.x=-t*Math.cos(s+w*r)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(s+w*r)*Math.sin(o+S*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(w+_,1-S),M.push(c++)}u.push(M)}for(let d=0;d<i;d++)for(let M=0;M<e;M++){const S=u[d][M+1],_=u[d][M],R=u[d+1][M],w=u[d+1][M+1];(d!==0||o>0)&&m.push(S,_,w),(d!==i-1||l<Math.PI)&&m.push(_,R,w)}this.setIndex(m),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(x,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new he(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ue extends Ki{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=va,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Oa extends _e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class y_ extends Oa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ho=new ee,fc=new I,dc=new I;class S_{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pa,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;fc.setFromMatrixPosition(t.matrixWorld),e.position.copy(fc),dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dc),e.updateMatrixWorld(),ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class b_ extends S_{constructor(){super(new Qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E_ extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_e.DEFAULT_UP),this.updateMatrix(),this.target=new _e,this.shadow=new b_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class T_ extends Oa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const pc=new ee;class w_{constructor(t,e,i=0,s=1/0){this.ray=new Ra(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pc),this}intersectObject(t,e=!0,i=[]){return da(t,this,i,e),i.sort(mc),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)da(t[s],this,i,e);return i.sort(mc),i}}function mc(n,t){return n.distance-t.distance}function da(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)da(r[o],t,e,!0)}}class A_ extends Vg{constructor(t=10,e=10,i=4473924,s=8947848){i=new Tt(i),s=new Tt(s);const r=e/2,o=t/e,a=t/2,l=[],c=[];for(let f=0,m=0,p=-a;f<=e;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);const x=f===r?i:s;x.toArray(c,m),m+=3,x.toArray(c,m),m+=3,x.toArray(c,m),m+=3,x.toArray(c,m),m+=3}const u=new we;u.setAttribute("position",new Jt(l,3)),u.setAttribute("color",new Jt(c,3));const h=new ru({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);function mr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new we;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m])}if(t){let m;if(e)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0;const h=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let p=0;p<m.count;++p)h.push(m.getX(p)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=gc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let x=0;x<o[u].length;++x)m.push(o[u][x][f]);const p=gc(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function gc(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){const u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const o=new t(r),a=new qe(o,e,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,m=u.count;f<m;f++)for(let p=0;p<e;p++){const x=u.getComponent(f,p);a.setComponent(f+h,p,x)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}const ge=150,us=16;function pi(n,t){const e=n.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b;return n.setAttribute("color",new qe(i,3)),n}function At(n,t,e,i,s,r,o,a,l,c){const u=pi(new fe(n,t,e),new Tt(i));return u.translate(s,r,o),u.rotateY(a),u.translate(l,0,c),u}function rn(n,t,e,i,s,r,o,a,l,c,u){const h=pi(new Ps(n,t,e,i),new Tt(s));return h.translate(r,o,a),h.rotateY(l),h.translate(c,0,u),h}function ds(n,t=128){const e=document.createElement("canvas");e.width=e.height=t;const i=e.getContext("2d");n(i,t);const s=new la(e);return s.colorSpace=Pe,s}function Ot(n,t,e){const i=new Hg(n,t,e),s=new Tt(1,1,1);for(let r=0;r<e;r++)i.setColorAt(r,s);return i.frustumCulled=!1,i.count=0,i}class R_{renderer;scene=new Og;camera=new $e(48,1,.1,400);target=new I;theta=.8;phi=.92;radius=28;userMoved=!1;ghost=null;highlight=-1;spectateId=-1;showGrid=!1;world=null;dummy=new _e;townRoot=new hn;hemi;grid;waterMat;humans;cows;fx;rings;alerts;specRing;ghostGroup=new hn;blobPool=[];suvs=[];heli;rotor;chairs=[];lift=null;clouds=[];cA=new Tt;cB=new Tt;white=new Tt(16777215);constructor(t){this.renderer=new Fg({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Pe,this.renderer.toneMapping=Ln,this.renderer.setClearColor(12971263,1),t.addEventListener("webglcontextlost",R=>R.preventDefault()),this.hemi=new y_(16774368,8240738,.95),this.scene.add(this.hemi),this.scene.add(new T_(16777215,.28));const e=new E_(16775920,1.15);e.position.set(28,48,16),this.scene.add(e),this.scene.add(this.townRoot),this.grid=new A_(80,40,16769162,16777215),this.grid.material.transparent=!0,this.grid.material.opacity=.35,this.grid.visible=!1,this.grid.position.y=.03,this.scene.add(this.grid),this.waterMat=new zn({transparent:!0,depthWrite:!1,side:ze,uniforms:{uTime:{value:0},uColor:{value:new Tt("#3ec8ea")}},vertexShader:`
        uniform float uTime;
        varying float vH;
        void main() {
          vec3 p = position;
          float h = sin(position.x * 0.35 + uTime * 1.5) * 0.08 + cos(position.y * 0.28 + uTime) * 0.06;
          p.z += h;
          vH = h;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 uColor;
        varying float vH;
        void main() {
          gl_FragColor = vec4(uColor + vH, 0.86);
        }`});const i=new ue({color:16777215}),s=new ue({color:16777215}),r=ds((R,w)=>{const A=R.createRadialGradient(w/2,w/2,4,w/2,w/2,w/2);A.addColorStop(0,"rgba(255,255,255,0.9)"),A.addColorStop(1,"rgba(255,255,255,0)"),R.fillStyle=A,R.fillRect(0,0,w,w)}),o=ds((R,w)=>{R.clearRect(0,0,w,w),R.strokeStyle="rgba(255,255,255,0.45)",R.lineWidth=5,R.beginPath(),R.arc(w/2,w/2,w/2-8,0,Math.PI*2),R.stroke()}),a=ds((R,w)=>{R.translate(w/2,w/2),R.fillStyle="white",R.beginPath();for(let A=0;A<10;A++){const P=A/10*Math.PI*2-Math.PI/2,b=A%2===0?w*.46:w*.2;R.lineTo(Math.cos(P)*b,Math.sin(P)*b)}R.closePath(),R.fill()}),l=ds((R,w)=>{R.fillStyle="#ffe14a",R.beginPath(),R.arc(w/2,w/2,w*.42,0,Math.PI*2),R.fill(),R.fillStyle="#243044",R.font=`bold ${Math.floor(w*.62)}px sans-serif`,R.textAlign="center",R.textBaseline="middle",R.fillText("!",w/2,w*.54)}),c=R=>new Je({map:R,transparent:!0,depthWrite:!1,color:16777215}),u=new fe(.12,.42,.12);u.translate(0,-.21,0);const h=new fe(.14,.46,.15);h.translate(0,-.23,0),this.humans={body:Ot(new fe(.46,.52,.28),s,ge),head:Ot(new he(.2,10,8),i,ge),hair:Ot(new he(.18,8,6),s,ge),armL:Ot(u,i,ge),armR:Ot(u,i,ge),legL:Ot(h,s,ge),legR:Ot(h,s,ge),eyeL:Ot(new he(.045,6,6),s,ge),eyeR:Ot(new he(.045,6,6),s,ge),slime:Ot(new he(.16,8,6),s,ge),party:Ot(new Yi(.12,.28,6),s,ge),crystal:Ot(new Fa(.14,0),s,ge),glasses:Ot(new fe(.28,.08,.06),s,ge),badge:Ot(new Cn(.32,.16),new Je({map:fo(),transparent:!0}),ge),gun:Ot(P_(),new ue({vertexColors:!0}),ge),ice:Ot(new fe(.85,1.15,.7),new ue({color:16777215,transparent:!0,opacity:.45,depthWrite:!1}),ge),bubble:Ot(new he(.55,10,8),new ue({color:16777215,transparent:!0,opacity:.28,depthWrite:!1}),ge),shadow:Ot(new Cn(1,1),c(r),ge)};const f=new fe(.42,.4,.95),m=new fe(.32,.32,.36),p=new fe(.12,.28,.12);this.cows={body:Ot(f,s,us),head:Ot(m,i,us),leg:Ot(p,s,us*4),eye:Ot(new he(.04,6,6),s,us*2)};const x=new Cn(1,1);this.fx={puddle:Ot(x,c(r),180),bubble:Ot(new he(.22,8,6),new ue({color:16777215,transparent:!0,opacity:.55,depthWrite:!1}),80),sparkle:Ot(x,c(a),80),dart:Ot(new he(.12,6,6),s,40),poof:Ot(x,c(r),80),star:Ot(x,c(a),80),soap:Ot(new he(.16,6,6),new ue({color:16777215,transparent:!0,opacity:.8,depthWrite:!1}),80),ripple:Ot(x,c(o),40),splat:Ot(x,c(r),40),note:Ot(new he(.12,6,6),s,40),net:Ot(x,c(o),20),snow:Ot(new he(.08,5,4),s,40),dome:Ot(new he(1,18,14),new ue({color:8050687,transparent:!0,opacity:.42,depthWrite:!1,side:ze}),4),muzzle:Ot(x,c(a),20)},this.rings=Ot(x,c(o),40),this.alerts=Ot(x,c(l),40);for(const R of[...Object.values(this.humans),...Object.values(this.cows),...Object.values(this.fx),this.rings,this.alerts])this.scene.add(R);this.specRing=new Ht(new Er(.55,.75,20),new Je({color:16769354,side:ze,transparent:!0,opacity:.9})),this.specRing.rotation.x=-Math.PI/2,this.specRing.visible=!1,this.scene.add(this.specRing);const g=new ue({color:16777215,transparent:!0,opacity:.72}),d=new Ht(new he(.7,12,10),g);d.position.y=.7;const M=new Ht(new he(.1,8,6),new ue({color:1519652}));M.position.set(-.18,.82,.48);const S=M.clone();S.position.x=.18;const _=new Ht(new Er(.85,1.05,24),new Je({color:16777215,side:ze,transparent:!0,opacity:.9}));_.rotation.x=-Math.PI/2,_.position.y=.08,_.name="mark",this.ghostGroup.add(d,M,S,_),this.ghostGroup.visible=!1,this.scene.add(this.ghostGroup);for(let R=0;R<14;R++)this.blobPool.push(this.makeBlob());for(let R=0;R<6;R++)this.suvs.push(this.makeSUV());this.heli=new hn,this.rotor=new hn,this.buildHeli(),this.scene.add(this.heli);for(let R=0;R<5;R++){const w=new Ht(new he(1,8,6),new ue({color:16777215,transparent:!0,opacity:.85}));w.scale.set(3.2+R*.3,1.1,1.8),w.position.set(-20+R*12,22+R%3*2,-10+R%2*14),this.scene.add(w),this.clouds.push(w)}}resize(){const t=this.renderer.domElement,e=t.clientWidth||window.innerWidth,i=t.clientHeight||window.innerHeight;this.renderer.setSize(e,i,!1),this.camera.aspect=e/Math.max(1,i),this.camera.updateProjectionMatrix()}setWorld(t){this.world=t,this.rebuildTown(t),t.geomDirty=!1,t.blockerDirty=!1,this.frameTown()}frameTown(){const t=this.world?.town.size??30;this.target.set(0,0,0),this.radius=ns.clamp(t*.78,16,80),this.phi=.9,this.theta=.65,this.userMoved=!1}focus(t,e,i){this.target.set(t,0,e),i&&(this.radius=i),this.userMoved=!0}follow(t,e,i){const s=1-Math.exp(-i*4);this.target.x+=(t-this.target.x)*s,this.target.z+=(e-this.target.z)*s,this.target.y=.6}orbit(t,e){this.theta-=t*.005,this.phi=ns.clamp(this.phi-e*.004,.28,1.18),this.userMoved=!0}pan(t,e){const i=Math.sin(this.theta),s=Math.cos(this.theta),r=this.radius*.0016;this.target.x+=(-t*s-e*i)*r,this.target.z+=(t*i-e*s)*r;const o=(this.world?.town.size??40)*.9;this.target.x=ns.clamp(this.target.x,-o,o),this.target.z=ns.clamp(this.target.z,-o,o),this.userMoved=!0}zoom(t){const e=this.world?.town.size??40;this.radius=ns.clamp(this.radius*t,8,e*2.1),this.userMoved=!0}raycast(t,e){const s=this.renderer.domElement.getBoundingClientRect(),r=new pt((t-s.left)/s.width*2-1,-((e-s.top)/s.height)*2+1),o=new w_;o.setFromCamera(r,this.camera);const a=o.ray.origin,l=o.ray.direction;let c=1/0,u=null;if(Math.abs(l.y)>1e-4){const f=-a.y/l.y;f>0&&(c=f,u={x:a.x+l.x*f,z:a.z+l.z*f,t:f})}const h=this.boxes();for(const f of h){const m=D_(a.x,a.y,a.z,l.x,l.y,l.z,f);m!==null&&m>0&&m<c&&(c=m,u={x:a.x+l.x*m,z:a.z+l.z*m,t:m})}return u}sync(t,e){this.world=t,(t.geomDirty||t.blockerDirty)&&(this.rebuildTown(t),t.geomDirty=!1,t.blockerDirty=!1),this.waterMat.uniforms.uTime.value+=e,this.applyCamera(),this.drawPeople(t,e),this.drawFx(t),this.drawBlobs(t),this.drawVehicles(t,e),this.drawHeli(t,e),this.drawGhost(),this.grid.visible=this.showGrid;for(let i=0;i<this.clouds.length;i++){const s=this.clouds[i];s.position.x+=e*(1.2+i*.15),s.position.x>t.town.size+10&&(s.position.x=-t.town.size-10)}for(let i=0;i<this.chairs.length&&this.lift;i++){const s=(t.time*.08+i/this.chairs.length)%1,r=this.lift;this.chairs[i].position.set(r.x1+(r.x2-r.x1)*s,2.2+s*4.5,r.z1+(r.z2-r.z1)*s)}}render(){this.renderer.render(this.scene,this.camera)}applyCamera(){const t=Math.sin(this.phi);this.camera.position.set(this.target.x+this.radius*t*Math.sin(this.theta),this.target.y+this.radius*Math.cos(this.phi),this.target.z+this.radius*t*Math.cos(this.theta)),this.camera.lookAt(this.target)}put(t,e,i,s,r,o,a,l,c,u,h,f){this.dummy.position.set(i,s,r),this.dummy.rotation.order="YXZ",this.dummy.rotation.set(o,a,l),this.dummy.scale.set(c,u,h),this.dummy.updateMatrix(),t.setMatrixAt(e,this.dummy.matrix),f&&t.setColorAt(e,f)}drawPeople(t,e){let i=0,s=0,r=0;const o=t.time;for(const l of t.people)if(l.alive){if(l.kind==="cow"){if(s>=us)continue;this.drawCow(l,s,t),s++;continue}if(!(i>=ge)){if(this.drawHuman(l,i,t,o),l.alert>0&&l.state!=="hide"){const c=1.85*l.scale+l.y+(l.infection==="bubble"?.25:0);this.put(this.alerts,r,l.x,c,l.z,0,0,0,.55,.55,.55,this.cA.set("#ffe14a")),this.alerts.setMatrixAt(r,C_(this.dummy.matrix,this.camera)),r++}i++}}for(const l of Object.keys(this.humans))this.humans[l].count=i;this.alerts.count=r,this.cows.body.count=s,this.cows.head.count=s,this.cows.eye.count=s*2,this.cows.leg.count=s*4;for(const l of[...Object.values(this.humans),...Object.values(this.cows),this.alerts])l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);const a=this.spectateId>=0?t.people.find(l=>l.id===this.spectateId&&l.alive):void 0;this.specRing.visible=!!a&&a.state!=="hide",a&&a.state!=="hide"&&this.specRing.position.set(a.x,.09,a.z)}drawHuman(t,e,i,s){const r=t.scale;let o=Math.abs(Math.sin(t.phase))*.05,a=t.y;t.infection==="bubble"&&t.state!=="frozen"&&t.state!=="hide"&&(a+=.22+Math.sin(s*3+t.id)*.1);const l=t.infection;let c=t.yaw;l==="giggle"&&t.state==="zombie"&&(c=s*5+t.id),t.state==="dizzy"&&(c+=Math.sin(s*9)*.35);const u=l&&t.state==="zombie"?Math.sin(t.phase)*.12:0,h=this.tint(t.shirt,l,s,t,.86),f=this.tint(t.skin,l,s,t,.62),m=this.tint(t.pants,l,s,t,.35),p=new Tt(t.hair);t.flash>0&&(h.lerp(this.white,.75),f.lerp(this.white,.75));const x=t.state==="hide",g=Math.sin(c),d=Math.cos(c),M=a;if(x){const F=this.hideWindow(i,t),X=F.x,G=F.z,Y=1.45;this.put(this.humans.head,e,X,Y,G,0,F.yaw,0,r,r,r,f),this.put(this.humans.hair,e,X,Y+.12*r,G,0,F.yaw,0,r,r*.6,r,p),this.put(this.humans.body,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.armL,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.armR,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.legL,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.legR,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.shadow,e,F.x,.04,F.z,-Math.PI/2,0,0,.35,.35,.35,this.cA.set("#000000"))}else{const F=Math.sin(t.phase),X=t.state==="zombie"||l&&t.state!=="dizzy"&&t.state!=="frozen"?-1.15:F*.7,G=t.state==="zombie"||l&&t.state!=="dizzy"&&t.state!=="frozen"?-1.15:-F*.7,Y=t.state==="frozen"?0:F*.65,J=(.48+o)*r+M,V=(1.12+o)*r+M,rt=(.92+o)*r+M,at=(1.32+o)*r+M;this.put(this.humans.body,e,t.x,rt,t.z,0,c,u,r,r,r,h),this.put(this.humans.head,e,t.x,at,t.z,0,c,0,r,r,r,f);const xt=at+.12*r,It=t.hairStyle===1?1.25:t.hairStyle===2?.9:.75;this.put(this.humans.hair,e,t.x-g*.02,xt,t.z-d*.02,0,c,0,r*It,r*(t.hairStyle===1?.9:.55),r*It,p);const Bt=this.local(t.x,V,t.z,c,-.3*r,0,0),Z=this.local(t.x,V,t.z,c,.3*r,0,0);this.put(this.humans.armL,e,Bt.x,Bt.y,Bt.z,X,c,0,r,r,r,f),this.put(this.humans.armR,e,Z.x,Z.y,Z.z,G,c,0,r,r,r,f);const et=this.local(t.x,J,t.z,c,-.12*r,0,0),L=this.local(t.x,J,t.z,c,.12*r,0,0);this.put(this.humans.legL,e,et.x,et.y,et.z,Y,c,0,r,r,r,m),this.put(this.humans.legR,e,L.x,L.y,L.z,-Y,c,0,r,r,r,m),this.put(this.humans.shadow,e,t.x,.035,t.z,-Math.PI/2,0,0,.7*r,.7*r,.7*r,this.cA.set("#1b2430"))}const S=x?null:{y:(1.32+o)*r+M},_=l&&t.state!=="frozen"?1.35:1,R=l&&t.state!=="frozen"?this.cB.set("#fff7d6"):this.cB.set("#1c1c1c");if(!x&&S){const F=S.y+.04*r,X=this.local(t.x,F,t.z,c,-.07*r,0,.16*r),G=this.local(t.x,F,t.z,c,.07*r,0,.16*r);this.put(this.humans.eyeL,e,X.x,X.y,X.z,0,c,0,r*_,r*_,r*_,R),this.put(this.humans.eyeR,e,G.x,G.y,G.z,0,c,0,r*_,r*_,r*_,R)}else this.put(this.humans.eyeL,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.eyeR,e,0,-10,0,0,0,0,0,0,0);const w=l==="slime"&&!x,A=l==="giggle"&&!x,P=l==="ice"&&t.state!=="frozen"&&!x,b=l==="ice"&&t.state==="frozen"&&!x,v=l==="bubble"&&!x&&t.state!=="frozen",C=t.kind==="agent";if(w&&S?this.put(this.humans.slime,e,t.x,S.y+.28*r,t.z,0,c,0,r*1.1,r*.7,r*1.1,this.cA.set("#7dff57")):this.put(this.humans.slime,e,0,-10,0,0,0,0,0,0,0),A&&S?this.put(this.humans.party,e,t.x,S.y+.32*r,t.z,0,c,0,r,r,r,this.cA.set("#ff4d6d")):this.put(this.humans.party,e,0,-10,0,0,0,0,0,0,0),P&&S?this.put(this.humans.crystal,e,t.x,S.y+.3*r,t.z,0,c,0,r,r,r,this.cA.set("#dff7ff")):this.put(this.humans.crystal,e,0,-10,0,0,0,0,0,0,0),b?this.put(this.humans.ice,e,t.x,.7*r+a,t.z,0,c,0,r,r,r,this.cA.set("#c8f4ff")):this.put(this.humans.ice,e,0,-10,0,0,0,0,0,0,0),v?this.put(this.humans.bubble,e,t.x,.9*r+a,t.z,0,0,0,r,r,r,this.cA.set("#d7f1ff")):this.put(this.humans.bubble,e,0,-10,0,0,0,0,0,0,0),C&&!x){const F=(x?1.4:(1.32+o)*r+M)-.02,X=this.local(t.x,F,t.z,c,0,0,.18*r);this.put(this.humans.glasses,e,X.x,X.y,X.z,0,c,0,r,r,r,this.cA.set("#141414"));const G=this.local(t.x,(.98+o)*r+M,t.z,c,0,0,.16*r);this.put(this.humans.badge,e,G.x,G.y,G.z,0,c,0,r,r,r,this.white)}else this.put(this.humans.glasses,e,0,-10,0,0,0,0,0,0,0),this.put(this.humans.badge,e,0,-10,0,0,0,0,0,0,0);if(C&&!l&&(t.state==="agent"||t.state==="hop")){const F=t.aim,X=t.x+Math.cos(F)*.22*r+Math.sin(F)*.28*r,G=t.z-Math.sin(F)*.22*r+Math.cos(F)*.28*r;this.put(this.humans.gun,e,X,.95*r+M,G,0,F,0,r,r,r,this.white)}else this.put(this.humans.gun,e,0,-10,0,0,0,0,0,0,0)}drawCow(t,e,i){const s=t.yaw,r=this.tint(t.shirt,t.infection,i.time,t,.7);this.put(this.cows.body,e,t.x,.52,t.z,0,s,0,1,1,1,r);const a=this.local(t.x,.72,t.z,s,0,0,.58);this.put(this.cows.head,e,a.x,a.y,a.z,0,s,0,1,1,1,r);const l=[[-.14,.22,.28],[.14,.22,.28],[-.14,.22,-.28],[.14,.22,-.28]];for(let c=0;c<4;c++){const u=l[c],h=this.local(t.x,u[1],t.z,s,u[0],0,u[2]);this.put(this.cows.leg,e*4+c,h.x,h.y,h.z,0,s,0,1,1,1,this.cA.set("#6b4a32"))}for(let c=0;c<2;c++){const u=c===0?-.08:.08,h=this.local(t.x,.8,t.z,s,u,0,.74);this.put(this.cows.eye,e*2+c,h.x,h.y,h.z,0,s,0,1,1,1,this.cB.set("#1c1c1c"))}}tint(t,e,i,s,r){const o=this.cA.clone();if(o.setHex(t),!e)return o;if(e==="rainbow"){const a=(i*.25+s.id*.07)%1;this.cB.setHSL(a,.85,.55)}else this.cB.set(Ee[e].color);return o.lerp(this.cB,s.state==="frozen"?r*.45:r),o}local(t,e,i,s,r,o,a){const l=Math.sin(s),c=Math.cos(s),u=Math.cos(s),h=-Math.sin(s);return{x:t+u*r+l*a,y:e+o,z:i+h*r+c*a}}hideWindow(t,e){if(e.hideId>=1e3){const s=t.placed[e.hideId-1e3];if(s)return{x:s.x+Math.sin(s.rot)*(s.d/2-.2),z:s.z+Math.cos(s.rot)*(s.d/2-.2),yaw:s.rot}}const i=t.town.buildings[e.hideId];return i?{x:i.x+Math.sin(i.rot)*(i.d/2-.2),z:i.z+Math.cos(i.rot)*(i.d/2-.2),yaw:i.rot}:{x:e.x,z:e.z,yaw:e.yaw}}drawFx(t){const e={};for(const a of Object.keys(this.fx))e[a]=0;let i=0;const s=this.camera.quaternion;for(const a of t.particles){if(!a.alive)continue;const l=this.fx[a.kind==="netlock"?"net":a.kind];if(!l)continue;const c=a.kind==="netlock"?"net":a.kind,u=e[c];if(u>=l.instanceMatrix.count&&u>=(l.instanceColor?.count??200)||u>=160&&c==="puddle")continue;const h=a.kind==="ripple"||a.kind==="dome"?1-a.life/a.max:1;let f=a.scale*(a.kind==="dome"?a.scale*h:a.kind==="ripple"?.6+h*6:1);a.kind==="dome"&&(f=Math.max(.2,a.scale*h));const m=a.kind==="puddle"||a.kind==="ripple"||a.kind==="splat",p=a.kind==="star"||a.kind==="muzzle"||a.kind==="poof"||a.kind==="sparkle";this.cA.setHex(a.color),this.put(l,u,a.x,m?.06:a.y,a.z,m?-Math.PI/2:0,a.rot,0,f,a.kind==="dart"?f*.7:f,a.kind==="dart"?f*1.4:f,this.cA),p&&(this.dummy.position.set(a.x,a.y,a.z),this.dummy.quaternion.copy(s),this.dummy.scale.set(f,f,f),this.dummy.updateMatrix(),l.setMatrixAt(u,this.dummy.matrix)),e[c]=u+1}const r=t.strength==="super"?1.2:t.strength==="slow"?.8:1;for(const a of t.blobs){if(!a.alive||i>=12)continue;const l=Math.min(4.4,Ee[a.type].notice*.5*r);this.put(this.rings,i++,a.x,.07,a.z,-Math.PI/2,0,0,l*2,l*2,l*2,this.cA.set(Ee[a.type].color))}let o=0;for(const a of t.people){if(!a.alive||!a.infection||a.state==="hide"||o>10||i>=24)continue;const l=Math.min(3.4,Ee[a.infection].notice*.42*r);this.put(this.rings,i++,a.x,.07,a.z,-Math.PI/2,0,0,l*2,l*2,l*2,this.cA.set(Ee[a.infection].color)),o++}this.rings.count=i,this.rings.instanceMatrix.needsUpdate=!0,this.rings.instanceColor&&(this.rings.instanceColor.needsUpdate=!0);for(const a of Object.keys(this.fx))this.fx[a].count=e[a]||0,this.fx[a].instanceMatrix.needsUpdate=!0,this.fx[a].instanceColor&&(this.fx[a].instanceColor.needsUpdate=!0)}drawBlobs(t){let e=0;for(const i of t.blobs){if(!i.alive)continue;const s=this.blobPool[e++];if(!s)break;s.visible=!0;const r=1+Math.sin(t.time*4+i.id)*.08;s.position.set(i.x,0,i.z),s.scale.set(r,1+Math.sin(t.time*5+i.id)*.12,r);const o=i.type==="rainbow"?this.cA.setHSL(t.time*.3%1,.8,.55):this.cA.set(Ee[i.type].color);s.children[0].material.color.copy(o),s.children[0].material.opacity=.95}for(let i=e;i<this.blobPool.length;i++)this.blobPool[i].visible=!1}drawVehicles(t,e){let i=0;for(const s of t.vehicles){const r=this.suvs[i++];if(!r)break;if(r.g.visible=s.alive,!s.alive)continue;r.g.position.set(s.x,0,s.z),r.g.rotation.y=s.yaw;const o=Math.sin(t.time*16+i);r.red.material.color.set(o>0?16723245:4855061),r.blue.material.color.set(o>0?1714773:4025343)}for(let s=i;s<this.suvs.length;s++)this.suvs[s].g.visible=!1}drawHeli(t,e){const i=t.heli;this.heli.visible=i.active,i.active&&(this.heli.position.set(i.x,i.y,i.z),this.heli.rotation.y=i.yaw,this.rotor.rotation.y+=e*28)}drawGhost(){const t=this.ghost;if(!t||!t.visible){this.ghostGroup.visible=!1;return}this.ghostGroup.visible=!0,this.ghostGroup.position.set(t.x,0,t.z);const e=this.ghostGroup.children[0];if(e.material.color.set(t.ok?t.color:"#ff5a5a"),this.ghostGroup.getObjectByName("mark").material.color.set(t.ok?"#ffe14a":"#ff5a5a"),t.kind==="blob"||t.kind==="cure"||t.kind==="rain")e.visible=!0,e.scale.set(1,t.kind==="cure"?.6:1,1);else{e.visible=t.kind!=="erase";const r=t.kind==="wall"||t.kind==="fence"?2.2:1.6,o=t.kind==="wall"||t.kind==="fence"?.35:1.5,a=Math.abs(Math.cos(t.rot)),l=Math.abs(Math.sin(t.rot));e.scale.set((r*a+o*l)*.5,t.kind==="fence"?.45:.9,(r*l+o*a)*.5)}}boxes(){const t=this.world;if(!t)return[];const e=[];for(let i=0;i<t.town.buildings.length;i++){if(t.removed[i])continue;const s=t.town.buildings[i],r=Ne(s.x,s.z,s.w,s.d,s.rot);e.push({minX:r.x-r.w/2,maxX:r.x+r.w/2,minY:0,maxY:s.h+1.4,minZ:r.z-r.d/2,maxZ:r.z+r.d/2})}for(const i of t.placed){if(!i.alive||i.kind==="fence")continue;const s=Ne(i.x,i.z,i.w,i.d,i.rot);e.push({minX:s.x-s.w/2,maxX:s.x+s.w/2,minY:0,maxY:i.h,minZ:s.z-s.d/2,maxZ:s.z+s.d/2})}return e}rebuildTown(t){for(;this.townRoot.children.length;)this.townRoot.children.pop().traverse(R=>{const w=R;w.geometry&&w.geometry.dispose();const A=w.material;A&&"map"in A&&A.map&&w.userData.disposeMap&&(A.map.dispose(),A.dispose())});const e=t.town,i=1024,s=document.createElement("canvas");s.width=s.height=i;const r=s.getContext("2d");Cc(r,e,i);const o=new la(s);o.colorSpace=Pe,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());const a=new we,l=e.size;a.setAttribute("position",new Jt([-l,0,-l,-l,0,l,l,0,-l,l,0,-l,-l,0,l,l,0,l],3)),a.setAttribute("uv",new Jt([0,0,0,1,1,0,1,0,0,1,1,1],2)),a.setAttribute("normal",new Jt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));const c=new Ht(a,new ue({map:o,side:ze}));c.userData.disposeMap=!0,this.townRoot.add(c);const u=document.createElement("canvas");u.width=8,u.height=256;const h=u.getContext("2d"),f=h.createLinearGradient(0,0,0,256);f.addColorStop(0,e.skyTop),f.addColorStop(1,e.skyBottom),h.fillStyle=f,h.fillRect(0,0,8,256);const m=new la(u);m.colorSpace=Pe,this.scene.background=m,this.scene.fog=new Ia(new Tt(e.fog),e.size*.85,e.size*2.5),this.hemi.groundColor.set(e.ground);const p=[],x=[];for(let _=0;_<e.buildings.length;_++)t.removed[_]||_c(p,x,e.buildings[_]);for(const _ of t.placed)_.alive&&(_.kind==="house"?_c(p,x,{..._,kind:"house"}):_.kind==="wall"?p.push(At(_.w,_.h,_.d,_.color,0,_.h/2,0,_.rot,_.x,_.z)):(p.push(At(_.w,.12,_.d,"#f4e2b8",0,.72,0,_.rot,_.x,_.z)),p.push(At(_.w,.1,_.d,"#f4e2b8",0,.38,0,_.rot,_.x,_.z)),p.push(At(.14,_.h,.14,"#d7b98a",-_.w/2,_.h/2,0,_.rot,_.x,_.z)),p.push(At(.14,_.h,.14,"#d7b98a",_.w/2,_.h/2,0,_.rot,_.x,_.z))));for(const _ of e.barriers)p.push(At(_.w,_.h,_.d,_.mode==="block"?"#707888":"#e7d3a4",_.x,_.h/2,_.z,0,0,0));for(const _ of t.blockers)_.alive&&(_.kind==="tape"?(p.push(At(_.w,.12,_.d,"#f2d230",_.x,.85,_.z,0,0,0)),p.push(At(.12,1,.12,"#3a3a3a",_.x-_.w/2,.5,_.z-_.d/2,0,0,0)),p.push(At(.12,1,.12,"#3a3a3a",_.x+_.w/2,.5,_.z+_.d/2,0,0,0))):(p.push(At(_.w,_.h,_.d,"#f08a24",_.x,_.h/2,_.z,0,0,0)),p.push(At(_.w*.96,_.h*.28,_.d*1.02,"#fff6ea",_.x,_.h*.62,_.z,0,0,0))));for(const _ of e.props)L_(p,_);for(const _ of e.pads)Math.min(_.w,_.d)<=6.2&&p.push(At(_.w,.16,_.d,"#e0b56a",_.x,.1,_.z,0,0,0));if(e.lift){const _=e.lift,R=_.x2-_.x1,w=_.z2-_.z1,A=Math.hypot(R,w)||1,P=Math.atan2(R,w);for(let b=0;b<=4;b++){const v=b/4;p.push(At(.25,2+v*5,.25,"#8d8f97",_.x1+R*v,1+v*2.2,_.z1+w*v,0,0,0))}if(p.push(At(.08,.08,A,"#444",(_.x1+_.x2)/2,5.2,(_.z1+_.z2)/2,P,0,0)),this.lift=_,!this.chairs.length)for(let b=0;b<4;b++){const v=new Ht(new fe(.8,.08,.5),new ue({color:15883348}));this.scene.add(v),this.chairs.push(v)}}else{this.lift=null;for(const _ of this.chairs)_.visible=!1}for(const _ of this.chairs)_.visible=!!e.lift;const g=new ue({vertexColors:!0}),d=new Je({vertexColors:!0}),M=p.length?mr(p):null,S=x.length?mr(x):null;M&&this.townRoot.add(new Ht(M,g)),S&&this.townRoot.add(new Ht(S,d));for(const _ of p)_.dispose();for(const _ of x)_.dispose();this.addWater(e),this.grid.scale.set(e.size/40,1,e.size/40)}addWater(t){const e=new Tt(t.waters[0]?.color||(t.walk==="pads"?"#2eb6dc":"#3ec8ea"));this.waterMat.uniforms.uColor.value.copy(e);const i=[];if(t.walk==="pads"){const s=new ua,r=t.size;s.moveTo(-r,-r),s.lineTo(r,-r),s.lineTo(r,r),s.lineTo(-r,r),s.lineTo(-r,-r);for(const o of t.pads)xc(s,o.x,o.z,o.w,o.d);i.push(new Ht(new Tr(s),this.waterMat))}for(const s of t.waters){const r=new ua,o=s.x-s.w/2,a=s.z-s.d/2;r.moveTo(o,a),r.lineTo(o+s.w,a),r.lineTo(o+s.w,a+s.d),r.lineTo(o,a+s.d),r.lineTo(o,a);for(const l of t.pads){const c=I_(s,l);c&&xc(r,c.x,c.z,c.w,c.d)}i.push(new Ht(new Tr(r),this.waterMat))}for(const s of t.ponds){const r=new za(s.r,22),o=new Ht(r,this.waterMat);o.rotation.x=-Math.PI/2,o.position.set(s.x,.05,s.z),this.townRoot.add(o)}for(const s of i)s.rotation.x=Math.PI/2,s.position.y=.05,this.townRoot.add(s)}makeBlob(){const t=new hn,e=new Ht(new he(.62,14,12),new ue({color:4050506,transparent:!0}));e.position.y=.62,e.scale.set(1,.82,1);const i=new Ht(new he(.1,8,6),new ue({color:1519652}));i.position.set(-.16,.78,.42);const s=i.clone();return s.position.x=.16,t.add(e,i,s),t.visible=!1,this.scene.add(t),t}makeSUV(){const t=new hn,e=[At(1.7,.62,3.7,"#1a1e28",0,.62,0,0,0,0),At(1.55,.55,1.9,"#2a3344",0,1.12,-.25,0,0,0),At(1.4,.42,1.5,"#9fd0ea",0,1.16,-.2,0,0,0)],i=pi(new Ps(.32,.32,.22,10),new Tt("#222"));i.rotateZ(Math.PI/2);for(const[c,u]of[[-.8,1.15],[.8,1.15],[-.8,-1.15],[.8,-1.15]]){const h=i.clone();h.translate(c,.32,u),e.push(h)}const s=mr(e);s&&t.add(new Ht(s,new ue({vertexColors:!0})));for(const c of e)c.dispose();const r=new Ht(new fe(.28,.16,.45),new Je({color:16723245})),o=new Ht(new fe(.28,.16,.45),new Je({color:4025343}));r.position.set(-.22,1.52,-.1),o.position.set(.22,1.52,-.1);const a=new Je({map:fo(),transparent:!0}),l=new Ht(new Cn(.7,.32),a);return l.position.set(.86,.78,.1),l.rotation.y=Math.PI/2,t.add(r,o,l),t.visible=!1,this.scene.add(t),{g:t,red:r,blue:o}}buildHeli(){const t=new Ht(new fe(1.3,.7,2.6),new ue({color:1844275})),e=new Ht(new fe(.28,.28,1.8),new ue({color:1844275}));e.position.set(0,.15,-2);const i=new Ht(new fe(.08,.5,.4),new ue({color:15909198}));i.position.set(0,.45,-2.7);const s=new Ht(new fe(.08,.08,1.6),new ue({color:819}));s.position.set(-.45,-.5,0);const r=s.clone();r.position.x=.45;const o=new Ht(new fe(3.4,.05,.18),new ue({color:546})),a=o.clone();a.rotation.y=Math.PI/2,this.rotor.add(o,a),this.rotor.position.y=.55;const l=new Ht(new Yi(.7,3.2,10,1,!0),new Je({color:16774856,transparent:!0,opacity:.05,depthWrite:!1,side:ze}));l.position.y=-3.2,this.heli.add(t,e,i,s,r,this.rotor,l);const c=new Ht(new Cn(.7,.28),new Je({map:fo(),transparent:!0}));c.position.set(.66,0,.2),c.rotation.y=Math.PI/2,this.heli.add(c),this.heli.visible=!1,this.scene.add(this.heli)}}function C_(n,t){const e=new fi;t.getWorldQuaternion(e);const i=new I,s=new I;return n.decompose(i,new fi,s),n.compose(i,e,s),n}function fo(){return ds((n,t)=>{n.fillStyle="#f4c430",n.fillRect(0,0,t,t/2),n.fillStyle="#1e2a44",n.font=`bold ${Math.floor(t*.28)}px sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("FBI",t/2,t*.26)},128)}function P_(){const n=[At(.1,.16,.42,"#ff8a2a",0,.02,.16,0,0,0),At(.12,.14,.22,"#2a2a2a",0,-.02,0,0,0,0),At(.06,.16,.08,"#ffd23a",0,-.12,-.02,0,0,0),At(.08,.08,.1,"#49c6ff",0,.08,.28,0,0,0)],t=mr(n);for(const e of n)e.dispose();return t}function _c(n,t,e){const{x:i,z:s,w:r,d:o,h:a,rot:l,color:c,roof:u,kind:h}=e;if(h==="silo"){n.push(rn(r/2,r/2,a,12,c,0,a/2,0,l,i,s)),n.push(rn(r/2+.1,r/2+.1,.35,12,u,0,a+.1,0,l,i,s));return}if(n.push(At(r,a,o,c,0,a/2,0,l,i,s)),n.push(At(.7,1.15,.08,"#6b3f2a",0,.6,o/2+.02,l,i,s)),h==="tower"){n.push(At(r+.4,.35,o+.4,u,0,a+.15,0,l,i,s));const p=Math.max(2,Math.round(r/2)),x=Math.max(2,Math.round(a/2.2));for(let g=0;g<x;g++)for(let d=0;d<p;d++){const M=-r/2+(d+.5)*r/p,S=1.2+g*1.8;S>a-.4||t.push(At(.55,.7,.08,g%2===0?"#ffe9a8":"#c9ecff",M,S,o/2+.05,l,i,s))}return}if(h==="shop"||h==="gas"){n.push(At(r+.3,.28,o+.3,u,0,a+.1,0,l,i,s)),n.push(At(r*.9,.12,1.1,"#ff5d73",0,a*.72,o/2+.55,l,i,s)),t.push(At(r*.55,.8,.08,"#fff4c2",0,a*.55,o/2+.05,l,i,s)),h==="gas"&&(n.push(At(r+3.5,.18,o+2.2,"#f4f1ea",0,a+1.3,o*.2,l,i,s)),n.push(At(.18,a+1.2,.18,"#d0d4dc",-r/2-.4,(a+1.2)/2,o/2,l,i,s)),n.push(At(.18,a+1.2,.18,"#d0d4dc",r/2+.4,(a+1.2)/2,o/2,l,i,s)));return}if(h==="barn"){const p=pi(new Yi(1,2.1,4),new Tt(u));p.scale(r*.72,1,o*.78),p.rotateY(Math.PI/4+l),p.translate(i,a+.9,s),n.push(p),n.push(At(r*.45,1.6,.1,"#f7f4ee",0,.9,o/2+.04,l,i,s)),t.push(At(.7,.7,.08,"#d7f0ff",r*.28,a*.6,o/2+.05,l,i,s));return}if(h==="hangar"){n.push(At(r,.3,o,u,0,a+.1,0,l,i,s)),n.push(At(r*.55,a*.7,.08,"#dfe6ea",0,a*.4,o/2+.04,l,i,s));return}const f=h==="cabin"||h==="lodge"||h==="hut"?1.7:1.35,m=pi(new Yi(1,f,4),new Tt(u));m.scale(r*.78,1,o*.78),m.rotateY(Math.PI/4+l),m.translate(i,a+f*.35,s),n.push(m),t.push(At(.55,.55,.08,"#fff1b8",r*.22,a*.58,o/2+.05,l,i,s)),t.push(At(.55,.55,.08,"#fff1b8",-r*.22,a*.58,o/2+.05,l,i,s)),(h==="cabin"||h==="lodge")&&n.push(At(.35,.7,.35,"#6b4a3a",r*.28,a+.7,-o*.1,l,i,s))}function L_(n,t){const e=t.scale,i=t.x,s=t.z;if(t.kind==="tree")n.push(rn(.12*e,.16*e,.7*e,6,"#8a5a32",0,.35*e,0,0,i,s)),n.push(pi(new he(.55*e,8,6),new Tt("#3e9d45")).translate(i,1.05*e,s));else if(t.kind==="pine")n.push(rn(.1*e,.14*e,.5*e,5,"#6b4226",0,.25*e,0,0,i,s)),n.push(rn(.05,.55*e,.9*e,7,"#2f8a45",0,.9*e,0,0,i,s)),n.push(rn(.04,.38*e,.7*e,7,"#3caa58",0,1.45*e,0,0,i,s));else if(t.kind==="palm"){n.push(rn(.08*e,.12*e,1.5*e,5,"#c48a4a",0,.75*e,0,0,i,s));for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(At(.18*e,.05*e,.7*e,"#2f9e4a",Math.cos(o)*.35*e,1.55*e,Math.sin(o)*.35*e,o,i,s))}}else if(t.kind==="cactus")n.push(At(.28*e,1.1*e,.28*e,"#3aaa45",0,.55*e,0,0,i,s)),n.push(At(.5*e,.2*e,.2*e,"#3aaa45",0,.75*e,0,0,i,s)),n.push(At(.18*e,.4*e,.18*e,"#3aaa45",.22*e,.95*e,0,0,i,s));else if(t.kind==="rock"){const r=pi(new he(.45*e,7,5),new Tt(t.color||"#b7aa98"));r.scale(1,.7,1.1),r.translate(i,.25*e,s),n.push(r)}else if(t.kind==="bench")n.push(At(1.1,.1,.36,"#c4894a",0,.42,0,t.rot,i,s)),n.push(At(.08,.42,.08,"#8a5a32",-.45,.21,.12,t.rot,i,s)),n.push(At(.08,.42,.08,"#8a5a32",.45,.21,-.12,t.rot,i,s));else if(t.kind==="umbrella"){const r=["#ff5d73","#3aa0ff","#ffd23a","#7d5cff"];n.push(rn(.04,.04,1.1,5,"#f4f1ea",0,.55,0,0,i,s)),n.push(rn(.7,.08,.28,8,r[Math.abs(Math.floor(i*10+s))%4],0,1.15,0,0,i,s))}else if(t.kind==="tractor")n.push(At(.7,.45,1.1,t.color||"#d35400",0,.55,0,t.rot,i,s)),n.push(At(.45,.4,.45,"#f6e7c1",0,.9,-.15,t.rot,i,s)),n.push(rn(.28,.28,.16,8,"#222",.38,.28,.3,t.rot,i,s)),n.push(rn(.38,.38,.18,8,"#222",.42,.38,-.35,t.rot,i,s));else if(t.kind==="car"){const r=["#e74c3c","#3498db","#f1c40f","#ecf0f1","#9b59b6"],o=r[Math.abs(Math.floor(i*3+s*7))%r.length];n.push(At(.7,.32,1.3,o,0,.36,0,t.rot,i,s)),n.push(At(.6,.28,.6,"#d6eaf8",0,.62,-.05,t.rot,i,s))}else t.kind==="crate"&&n.push(At(.7*e,.5*e,.5*e,"#c4894a",0,.25*e,0,t.rot,i,s))}function xc(n,t,e,i,s){const r=new ca,o=t-i/2,a=e-s/2;r.moveTo(o,a),r.lineTo(o,a+s),r.lineTo(o+i,a+s),r.lineTo(o+i,a),r.lineTo(o,a),n.holes.push(r)}function I_(n,t){const e=Math.max(n.x-n.w/2,t.x-t.w/2),i=Math.min(n.x+n.w/2,t.x+t.w/2),s=Math.max(n.z-n.d/2,t.z-t.d/2),r=Math.min(n.z+n.d/2,t.z+t.d/2);return i-e<.3||r-s<.3?null:{x:(e+i)/2,z:(s+r)/2,w:i-e,d:r-s}}function D_(n,t,e,i,s,r,o){let a=0,l=1e9;const c=[n,t,e],u=[i,s,r],h=[o.minX,o.minY,o.minZ],f=[o.maxX,o.maxY,o.maxZ];for(let m=0;m<3;m++)if(Math.abs(u[m])<1e-8){if(c[m]<h[m]||c[m]>f[m])return null}else{let p=(h[m]-c[m])/u[m],x=(f[m]-c[m])/u[m];if(p>x){const g=p;p=x,x=g}if(a=Math.max(a,p),l=Math.min(l,x),l<a)return null}return a>=0?a:null}const po=["slime","bubble","giggle","waddle","rainbow","ice"];function U_(){try{const n=localStorage.getItem("slime-town-settings");if(n)return{fbi:!0,sound:!0,strength:"normal",...JSON.parse(n)}}catch{}return{fbi:!0,sound:!0,strength:"normal"}}function z_(){const n=document.getElementById("boot"),t=document.createElement("canvas");t.id="view",document.body.prepend(t);let e;try{e=new R_(t)}catch(L){n&&(n.textContent="This game needs WebGL."),console.error(L);return}const i=new gu,s=vh(),r=U_();i.setEnabled(r.sound);let o,a="small",l=ys[0].seed,c=Math.random()*1e9|0,u=!1,h=!0,f=!1,m=!1,p=null,x="orbit",g=!1,d=0,M=null,S=0,_=!1;const R=()=>{try{localStorage.setItem("slime-town-settings",JSON.stringify(r))}catch{}},w=L=>L==="random"?c:ys.find(W=>W.id===L)?.seed??1,A=(L,W)=>{a=L,l=w(L),o=Qa(_o(L,l),{fbi:r.fbi,seed:l,strength:r.strength}),e.setWorld(o),p=null,g=!1,M=null,e.spectateId=-1,W==="play"&&(u=!0,h=!1,f=!1),b()},P=()=>p?p.k==="infect"?p.type:p.k:null,b=()=>{s.setLobby(h,u),s.setPaused(f&&!h),s.setTool(P()),s.setStrength(r.strength),s.setFlags({fbi:r.fbi,sound:r.sound,slow:m,spectate:M!==null,build:g,cam:x}),s.selectCard(a);const L=o.blobs.some(K=>K.alive);s.nudge(!h&&!L&&!p),s.root.querySelector('[data-act="reset"]')?.classList.toggle("armed",performance.now()-S<2200&&S>0)},v=L=>{p=JSON.stringify(p)===JSON.stringify(L)?null:L,L&&(L.k==="house"||L.k==="wall"||L.k==="fence"||L.k==="erase")&&(g=!0),b()},C=(L,W)=>{if(!(!p||h)){if(p.k==="infect")Ds(o,p.type,L,W);else if(p.k==="cure")lr(o,L,W,8,"blast");else if(p.k==="rain")ph(o,L,W);else if(p.k==="erase")Vu(o,L,W);else{const K=p.k==="house"?Math.round(e.theta/(Math.PI/2))*(Math.PI/2):d;Gu(o,p.k,L,W,K)}i.unlock()}},k=(L,W)=>{const K={visible:!0,kind:"blob",x:L,z:W,rot:0,color:"#3dce4a",ok:!0};if(!p)return{...K,visible:!1};if(p.k==="infect"){const Gt=Dn(o,L,W),mt={slime:"#3dce4a",bubble:"#3aa0ff",giggle:"#ffc93c",waddle:"#b06bff",rainbow:"#ff5ad1",ice:"#7adfff"};return{visible:!0,kind:"blob",x:Gt.x,z:Gt.z,rot:0,color:mt[p.type],ok:Gt.ok}}if(p.k==="cure")return{...K,kind:"cure",color:"#9ad7ff"};if(p.k==="rain")return{...K,kind:"rain",color:"#7ecbff"};if(p.k==="erase")return{...K,kind:"erase",color:"#ff8fab"};const st=p.k==="house"?Math.round(e.theta/(Math.PI/2))*(Math.PI/2):d,vt=Ec(o,p.k,L,W,st);return{visible:!0,kind:p.k,x:L,z:W,rot:st,color:vt?"#ffe08a":"#ff6b6b",ok:vt}},F=L=>{const W=o.people.filter(st=>st.alive);if(!W.length)return;let K=W.findIndex(st=>st.id===M);K<0?K=Math.random()*W.length|0:K=(K+L+W.length)%W.length,M=W[K].id,e.spectateId=M,b()};A("small","preview"),s.paintCard("random",c);const G=new URLSearchParams(location.search).get("demo");if(G==="spread"||G==="cure"||G==="big"||G==="fbi"){const L=G==="big"?"bigcity":"small";if(r.fbi=G==="fbi",a=L,l=w(L),o=Qa(_o(L,l),{fbi:r.fbi,seed:l,strength:G==="spread"||G==="cure"?"super":"normal"}),o.strength=G==="spread"||G==="cure"?"super":"normal",e.setWorld(o),u=!0,h=!1,o.silent=!0,G!=="big"){const W=o.people.filter(mt=>mt.kind==="person").sort((mt,Xt)=>mt.x*mt.x+mt.z*mt.z-(Xt.x*Xt.x+Xt.z*Xt.z)),K=W[0],st=W[Math.min(8,W.length-1)],vt={x:K.x,z:K.z};Ds(o,"slime",vt.x,vt.z),(G==="spread"||G==="cure")&&st&&Ds(o,"slime",st.x,st.z);const Gt=G==="fbi"?200:G==="cure"?150:200;for(let mt=0;mt<Gt;mt++)Ir(o,1/60);if(e.phi=.82,G==="cure"){lr(o,vt.x,vt.z,7,"blast");for(let mt=0;mt<10;mt++)Ir(o,1/60);for(const mt of o.particles)mt.alive&&mt.kind==="dome"&&(mt.life=mt.max*.35,mt.color=4113663);_=!0,e.focus(vt.x,vt.z,20),e.phi=.84}else if(G==="fbi"){const mt=o.vehicles.find(Xt=>Xt.alive);mt?e.focus(mt.x,mt.z,22):e.focus(vt.x,vt.z,22),e.phi=.86,o.banner="FBI incoming!",o.bannerT=12}else{let mt=0,Xt=0,U=0;for(const Me of o.people)Me.infection&&(mt+=Me.x,Xt+=Me.z,U++);U>0&&e.focus(mt/U,Xt/U,22),e.phi=.8}}else e.radius=o.town.size*1.05,e.theta=.6,e.phi=.95,e.target.set(4,0,4);o.silent=!1,o.sfx.length=0,b()}const Y=(L,W)=>!!document.elementFromPoint(L,W)?.closest("#toolbar,#topbar,#lobby,#buildbar,#spectatebar,#pauseoverlay");let J=null;const V=new Map;let rt=0,at=!1;const xt=(L,W)=>{if(i.unlock(),L==="play"){A(a,"play");return}if(L==="closemenu"){h=!1,b();return}if(L==="card"){const K=W;K==="random"&&(a==="random"&&(c=Math.random()*1e9|0),s.paintCard("random",c)),a=K,s.selectCard(K),u?b():A(K,"preview");return}if(L==="towns"){h=!0,b();return}if(L==="pause"){f=!f,b();return}if(L==="slowmo"){m=!m,b();return}if(L==="fbi"){r.fbi=!r.fbi,lh(o,r.fbi),R(),b();return}if(L==="sound"){r.sound=!r.sound,i.setEnabled(r.sound),R(),b();return}if(L==="strength"){r.strength=W,o.strength=r.strength,R(),b();return}if(L==="cam"){x=x==="orbit"?"pan":"orbit",p=null,b();return}if(L==="build"){g=!g,g||(p=null),b();return}if(L==="rotate"){d=d===0?Math.PI/2:0;return}if(L==="spectate"){M!==null&&W===""?(M=null,e.spectateId=-1):M===null?F(1):(M=null,e.spectateId=-1),b();return}if(L==="prev")return F(-1);if(L==="next")return F(1);if(L==="reset"){const K=performance.now();K-S<2200?(S=0,A(a,"play")):(S=K,b());return}L==="infect"?v({k:"infect",type:W}):L==="cure"?v({k:"cure"}):L==="rain"?v({k:"rain"}):L==="house"?v({k:"house"}):L==="wall"?v({k:"wall"}):L==="fence"?v({k:"fence"}):L==="erase"&&v({k:"erase"})};window.addEventListener("pointerdown",L=>{const K=L.target.closest("[data-act]");if(K){!!K.closest("#townrow")||(L.preventDefault(),K.setPointerCapture?.(L.pointerId)),J={id:L.pointerId,x:L.clientX,y:L.clientY,moved:!1,act:K.dataset.act||"",type:K.dataset.type||K.dataset.town||""};return}L.target===t&&(V.set(L.pointerId,{x:L.clientX,y:L.clientY,sx:L.clientX,sy:L.clientY}),V.size===1&&(rt=0,at=!1),V.size>=2&&(at=!0))}),window.addEventListener("pointermove",L=>{if(J&&L.pointerId===J.id){if(Math.hypot(L.clientX-J.x,L.clientY-J.y)>14&&(J.moved=!0),J.moved&&J.act&&t){const K=e.raycast(L.clientX,L.clientY);if(K&&!Y(L.clientX,L.clientY)){const st=p;p=vc(J.act,J.type),e.ghost=k(K.x,K.z),p=st}else e.ghost=null}return}const W=V.get(L.pointerId);if(W){if(V.size>=2){at=!0;const st=[...V.values()].find(kt=>kt!==W)||W,vt=Math.hypot(W.x-st.x,W.y-st.y)||1,Gt=Math.hypot(L.clientX-st.x,L.clientY-st.y)||1;e.zoom(vt/Gt);const mt=(W.x+st.x)/2,Xt=(W.y+st.y)/2,U=(L.clientX+st.x)/2,Me=(L.clientY+st.y)/2;e.pan(U-mt,Me-Xt)}else if(L.pointerId===[...V.keys()][0]){const K=L.clientX-W.x,st=L.clientY-W.y;rt+=Math.hypot(K,st),x==="pan"||L.buttons===2?e.pan(K,st):e.orbit(K,st)}W.x=L.clientX,W.y=L.clientY}}),window.addEventListener("pointerup",L=>{if(J&&L.pointerId===J.id){const K=J;if(J=null,e.ghost=null,K.moved){if(!Y(L.clientX,L.clientY)){const st=e.raycast(L.clientX,L.clientY);if(st){const vt=vc(K.act,K.type);if(vt){p=vt;const Gt=k(st.x,st.z);Gt.ok?C(Gt.x,Gt.z):i.unlock(),K.act!=="infect"&&K.act!=="cure"&&K.act!=="rain"&&(p=vt)}}}}else xt(K.act,K.type);b();return}const W=V.get(L.pointerId);if(V.delete(L.pointerId),W&&V.size===0&&rt<12&&!at&&p&&!h&&L.target===t){const K=e.raycast(L.clientX,L.clientY);if(K){const st=k(K.x,K.z);st.ok&&C(st.x,st.z)}}}),window.addEventListener("pointercancel",L=>{V.delete(L.pointerId),J?.id===L.pointerId&&(J=null,e.ghost=null)}),t.addEventListener("contextmenu",L=>L.preventDefault()),t.addEventListener("wheel",L=>{L.preventDefault(),e.zoom(Math.exp(L.deltaY*.0011))},{passive:!1}),t.addEventListener("touchmove",L=>L.preventDefault(),{passive:!1});for(const L of["gesturestart","gesturechange","gestureend"])document.addEventListener(L,W=>W.preventDefault());window.addEventListener("keydown",L=>{if(L.repeat)return;const W=po.indexOf(L.key);L.key>="1"&&L.key<="6"?v({k:"infect",type:po[Number(L.key)-1]}):W>=0?v({k:"infect",type:po[W]}):L.key==="c"?v({k:"cure"}):L.key==="p"?xt("pause",""):L.key==="o"?xt("slowmo",""):L.key==="f"?xt("fbi",""):L.key==="["?F(-1):L.key==="]"&&F(1)}),window.addEventListener("resize",()=>e.resize()),e.resize();let It=performance.now(),Bt=0;const Z=L=>{const W=Math.min(.05,(L-It)/1e3);It=L,W>.04?Bt++:Bt=Math.max(0,Bt-1),Bt>40&&e.renderer.getPixelRatio()>1&&(e.renderer.setPixelRatio(1),e.resize(),Bt=0);const K=!_&&(u&&!h&&!f||!u&&h);if(K&&Ir(o,W*(m&&u?.34:1)),o.bannerT>0&&(o.bannerT=Math.max(0,o.bannerT-W)),i.update(K&&o.siren,K&&o.chop),i.play(o.sfx),o.sfx.length=0,M!==null){const st=o.people.find(vt=>vt.id===M&&vt.alive);st?e.follow(st.x,st.z,W):(M=null,e.spectateId=-1)}else h&&!u&&!e.userMoved&&(e.theta+=W*.12);e.showGrid=g&&!h,e.sync(o,W),e.render(),s.setCounts(ja(o),u?o.time:0),s.setBanner(o.bannerT>0?o.banner:""),performance.now()-S>2200&&S!==0&&(S=0,b()),requestAnimationFrame(Z)};n&&n.classList.add("hide"),document.body.dataset.ready="1",document.body.dataset.demo=G||"lobby",requestAnimationFrame(Z);const et={spawn:(L,W,K)=>Ds(o,L,W,K),cure:(L,W)=>lr(o,L,W,8,"blast"),counts:()=>ja(o),load:L=>A(L,"play"),world:()=>o};window.slimeTown=et}function vc(n,t){return n==="infect"?{k:"infect",type:t}:n==="cure"?{k:"cure"}:n==="rain"?{k:"rain"}:n==="house"?{k:"house"}:n==="wall"?{k:"wall"}:n==="fence"?{k:"fence"}:n==="erase"?{k:"erase"}:null}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});z_();
