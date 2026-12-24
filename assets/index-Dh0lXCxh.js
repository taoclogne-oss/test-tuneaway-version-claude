var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=/[#&]ph17move=([zj])([A-Za-z0-9_-]*)/;function r(e){let t=e.replace(n,``).replace(/^#&/,`#`);return t===`#`?``:t}var i=typeof location<`u`?n.exec(location.hash):null,a=!!i;i&&Promise.resolve().catch(()=>{}).then(()=>{history.replaceState(null,``,location.pathname+location.search+r(location.hash)),location.reload()});var o={nuit:[`Nuit`,`#0B1036`],galerie:[`Galerie`,`#F4F4F5`]};function s(e=location.search){let t=new URLSearchParams(e).get(`palette`);if(!t||!(t in o))return null;let n=t;return document.documentElement.dataset.pal=n,document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,o[n][1]),n}var c=e=>new Promise(t=>setTimeout(t,e));typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches;var l=e=>e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9 ]/g,` `),u=e=>String(e||``).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^\p{L}\p{N}]+/gu,``);function d(e){return()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function f(e){let t=0x811c9dc5;for(let n of String(e))t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t>>>0}var p=`modulepreload`,m=function(e,t){return new URL(e,t).href},h={},g={},_=function(e){return e.pathname.endsWith(`.css`)},v=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=m(t,n);let r=s(t),i=_(r);return v(h,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?g[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:p,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete g[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(g[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},b=[[`fr`,`Français`],[`en`,`English`],[`es`,`Español`],[`de`,`Deutsch`],[`it`,`Italiano`],[`ja`,`日本語`]],x={fr:`fr-FR`,en:`en-GB`,es:`es-ES`,de:`de-DE`,it:`it-IT`,ja:`ja-JP`},S=[`en`,`es`,`de`,`it`,`ja`],C=`ph17:lang`,w=`fr`,T=-1,E=null,D=null,ee=e=>b.some(t=>t[0]===e);function O(e){let t=e||(typeof navigator<`u`?navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language]:[]);for(let e of t){let t=String(e||``).slice(0,2).toLowerCase();if(ee(t))return t}return`fr`}function te(){try{let e=JSON.parse(localStorage.getItem(C)||`null`);return ee(e)?e:null}catch{return null}}var ne=()=>w,re=()=>x[w];function k(e,t){let n=e;if(T>=0&&E){let t=E[e];t&&t[T]&&(n=t[T])}return t&&(n=n.replace(/\{(\w+)\}/g,(e,n)=>n in t&&t[n]!=null?String(t[n]):e)),n}var A=e=>e.replace(/« /g,`«\xA0`).replace(/ ([»:;?!])/g,`\xA0$1`),j=e=>e,ie=(e,t,n,r={})=>k(Math.abs(e)>1?n:t,{n:M(e),...r}),ae=(e,t)=>({label:k(e,t),lk:e,...t?{lv:t}:{}});function oe(e,t){return T>=0&&D&&D[e]||t}var M=e=>{try{return e.toLocaleString(x[w])}catch{return String(e)}},se=e=>{if(w===`fr`)return e.toFixed(2).replace(`.`,`,`)+` €`;try{return e.toLocaleString(x[w],{style:`currency`,currency:`EUR`})}catch{return e.toFixed(2)+` €`}},ce=(e,t)=>{try{return new Date(e).toLocaleDateString(x[w],t)}catch{return String(e)}},le=null,ue=null;function de(e){if(!e||e===w)return``;let t=e;try{t=new Intl.DisplayNames([x[w]],{type:`language`}).of(e)||e}catch{}return w===`ja`?`（`+t+`）`:` (`+t+`)`}function fe(e,t){if(w===`fr`||!e)return t;try{le&&ue===w||(le=new Intl.DisplayNames([x[w]],{type:`region`}),ue=w);let n=le.of(e===`UK`?`GB`:e);return n&&n!==e?n:t}catch{return t}}var pe=new Set,me=e=>(pe.add(e),()=>pe.delete(e));async function he(e){if(e!==`fr`){E||(E=(await y(async()=>{let{UI:e}=await import(`./ui-BTRxRd7Q.js`);return{UI:e}},[],import.meta.url)).UI);try{D=await _e(e)||null}catch{D=null}}}var ge=null;async function _e(e){return ge===e&&D?D:(ge=e,(await y(()=>import(`./content-DtNQwquc.js`),[],import.meta.url)).loadContent(e))}async function ve(e,t={}){ee(e)||(e=`fr`);try{await he(e)}catch{if(e!==`fr`)return!1}if(w=e,T=S.indexOf(e),typeof document<`u`&&(document.documentElement.lang=e),t.save!==!1)try{localStorage.setItem(C,JSON.stringify(e))}catch{}return t.quiet||pe.forEach(t=>{try{t(e)}catch{}}),!0}async function ye(){await ve(te()||O(),{save:!1,quiet:!0})}var be=`ph17:`,xe=be,Se=(e,t)=>{try{return JSON.parse(localStorage.getItem(xe+e)||`null`)??t}catch{return t}},Ce=null,we=e=>{Ce=e},Te=e=>{if(Ce)try{Ce(e)}catch{}},N=(e,t)=>{try{localStorage.setItem(xe+e,JSON.stringify(t))}catch{return!1}return Te(e),!0},Ee=(e,t)=>{try{return JSON.parse(localStorage.getItem(e)||`null`)??t}catch{return t}},De=e=>String(e||``).replace(/\s*[([][^)\]]*(remaster|edition|édition|deluxe|version|anniversary|expanded|mono|stereo|bonus)[^)\]]*[)\]]/gi,``).replace(/\s+-\s+(single|ep)$/i,``),P=e=>u(e.a)+`|`+u(De(e.t));function Oe(e){return e&&{id:e.id,t:e.t,a:e.a,cover:e.cover||null,year:e.year||null,y0:e.y0||null,url:e.url||null,src:e.src||null,genre:e.genre||null,sc:e.sc||null,c1:e.c1,c2:e.c2,p:e.p}}var F=Object.assign({crackle:!0,adv:.35,dec:null,showSeen:!1,name:``},Se(`set`,{})),ke=()=>N(`set`,F),Ae=Se(`seen`,{}),je=e=>!!Ae[P(e)];function Me(e){let t=P(e);t&&t!==`|`&&!Ae[t]&&(Ae[t]=Date.now(),N(`seen`,Ae))}var Ne=()=>Object.keys(Ae).length;function Pe(){Object.keys(Ae).forEach(e=>delete Ae[e]),N(`seen`,Ae)}var Fe=new Set,Ie=e=>(Fe.add(e),()=>Fe.delete(e)),Le=e=>Fe.forEach(t=>{try{t(e)}catch{}}),Re=Se(`side`,[]),ze=()=>Ee(`vb6:fav`,[]).concat(Ee(`vb7:wish`,[]));if(!localStorage.getItem(xe+`side`)){let e=new Set;Re=ze().filter(t=>t&&t.t&&!e.has(P(t))&&e.add(P(t))).map(e=>Oe(e)).slice(0,300),N(`side`,Re)}var Be=()=>Re,Ve=e=>!!e&&Re.some(t=>P(t)===P(e));function He(e){let t=P(e),n=Re.findIndex(e=>P(e)===t);return n>=0?Re.splice(n,1):(Re.unshift({...Oe(e),at:Date.now()}),Ue(e.cover)),N(`side`,Re.slice(0,400)),Le(`side`),n<0}function Ue(e){if(e&&/^https:/.test(e))try{fetch(e,{mode:`no-cors`}).catch(()=>{})}catch{}}var We=Se(`heart`,[]),Ge=(e,t)=>P(e)+`#`+(t?u(t.t):``),Ke=()=>We,qe=(e,t)=>!!e&&We.some(n=>Ge(n,n.tr)===Ge(e,t));function Je(e,t){let n=Ge(e,t),r=We.findIndex(e=>Ge(e,e.tr)===n);return r>=0?We.splice(r,1):(We.unshift({...Oe(e),tr:t?{i:t.i,t:t.t}:null,at:Date.now()}),Ue(e.cover)),N(`heart`,We.slice(0,1e3)),Le(`heart`),r<0}var Ye=Se(`reviews`,[]),Xe=Se(`revin`,[]),Ze=e=>P(e)+`#`+u(e.tr||``),Qe=e=>{let t=Math.round(Number(e)*2)/2;return isFinite(t)?Math.max(0,Math.min(10,t)):0},$e=()=>Ye,et=()=>Xe,tt=(e,t=null)=>Ye.find(n=>Ze(n)===Ze({a:e.a,t:e.t,tr:t}))||null,nt=e=>Ye.concat(Xe).filter(t=>P(t)===P(e)).sort((e,t)=>t.at-e.at);function rt(e,t,n,r){let i=tt(e,t),a={id:i?i.id:`r`+Date.now().toString(36)+Math.random().toString(36).slice(2,6),a:e.a,t:e.t,tr:t||null,y:Number(e.y0||e.year)||null,cover:e.cover||null,al:Oe(e),note:Qe(n),text:String(r||``).trim().slice(0,600),at:Date.now(),by:null};return i&&i.pub&&(a.pub=!0),i&&Ye.splice(Ye.indexOf(i),1),Ye.unshift(a),N(`reviews`,Ye),Le(`review`),a}function it(e,t){let n=Ye.find(t=>t.id===e);n&&!!n.pub!==t&&(t?n.pub=!0:delete n.pub,N(`reviews`,Ye),Le(`review`))}function at(e){let t=Ye.findIndex(t=>t.id===e);t>=0&&(Ye.splice(t,1),N(`reviews`,Ye),Le(`review`))}function ot(e){return Xe.some(t=>t.id===e.id)||Ye.some(t=>t.id===e.id)?!1:(Xe.unshift(e),N(`revin`,Xe.slice(0,500)),Le(`review`),!0)}function st(e){let t=Xe.findIndex(t=>t.id===e);t>=0&&(Xe.splice(t,1),N(`revin`,Xe),Le(`review`))}function ct(e,t){let n={i:e.id,n:e.note,x:e.text,a:e.a,t:e.t,r:e.tr,y:e.y,b:{n:t.name,g:t.grade,k:t.gi,v:t.v}};return location.origin+location.pathname.replace(/[^/]*$/,``)+`#avis=`+gt(JSON.stringify(n))}function lt(e){let t=/#avis=([A-Za-z0-9_-]+)/.exec(e||``);if(!t)return null;try{let e=JSON.parse(_t(t[1]));if(!e||typeof e.a!=`string`||typeof e.t!=`string`||!e.a||!e.t)return null;let n=(e,t)=>String(e??``).slice(0,t),r=e.b||{};return{id:n(e.i,40)||`x`+Date.now().toString(36),a:n(e.a,80),t:n(e.t,120),tr:e.r?n(e.r,120):null,y:+e.y||null,cover:null,al:null,note:Qe(e.n),text:n(e.x,600),at:Date.now(),by:{name:n(r.n,30)||k(`Anonyme`),grade:n(r.g,30)||`Débutant`,gi:Math.max(0,Math.min(6,Math.round(+r.k||0))),v:Math.max(0,Math.min(100,Math.round(+r.v||0)))}}}catch{return null}}var ut=Se(`crates`,null);if(!ut){try{ut=(Ee(`vb7:crates`,[])||[]).map(e=>({id:e.id,name:e.name,by:``,items:(e.items||[]).map(e=>Oe(e))}))}catch{ut=[]}N(`crates`,ut)}var dt=ut,ft=()=>dt;function pt(){N(`crates`,dt),Le(`crates`)}function mt(e,t=[],n=``){let r={id:`c`+Date.now().toString(36),name:String(e).slice(0,40),by:String(n||``).slice(0,30),items:t.map(e=>Oe(e))};return dt.unshift(r),pt(),r}function ht(e,t){let n=P(t),r=e.items.findIndex(e=>P(e)===n);return r>=0?e.items.splice(r,1):e.items.unshift(Oe(t)),pt(),r<0}var gt=e=>btoa(unescape(encodeURIComponent(e))).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``),_t=e=>decodeURIComponent(escape(atob(e.replace(/-/g,`+`).replace(/_/g,`/`))));function vt(e){let t={n:e.name,b:F.name||e.by||``,i:e.items.slice(0,40).map(e=>[e.a,e.t,e.year||e.y0||0])};return location.origin+location.pathname.replace(/[^/]*$/,``)+`#bac=`+gt(JSON.stringify(t))}function yt(e){let t=/#bac=([A-Za-z0-9_-]+)/.exec(e||``);if(!t)return null;try{let e=JSON.parse(_t(t[1]));return!e||!Array.isArray(e.i)?null:{name:String(e.n||k(`Playlist partagée`)).slice(0,40),by:String(e.b||``).slice(0,30),items:e.i.slice(0,40).filter(e=>Array.isArray(e)&&!!e[0]&&!!e[1]).map(e=>({a:String(e[0]).slice(0,80),t:String(e[1]).slice(0,80),y0:+e[2]||null,year:+e[2]||null}))}}catch{return null}}var bt=e=>{let t=e&&e.ed;return t&&typeof t==`object`&&typeof t.id==`number`?t:null},xt=Se(`own`,null),St=Se(`want`,null);if(!xt){try{xt=(Ee(`vb8:own`,[])||[]).map(e=>Oe(e))}catch{xt=[]}N(`own`,xt)}if(!St){try{St=(Ee(`vb8:pw`,[])||[]).map(e=>({...Oe(e),target:e.target||null}))}catch{St=[]}N(`want`,St)}var Ct=xt,wt=St,Tt=()=>Ct,Et=()=>wt,Dt=e=>!!e&&Ct.some(t=>P(t)===P(e)),Ot=e=>!!e&&wt.some(t=>P(t)===P(e));function kt(e,t){let n=P(e),r=Ct.findIndex(e=>P(e)===n);if(r>=0)Ct.splice(r,1);else{Ct.unshift({...Oe(e),ed:t||null,at:Date.now()});let r=wt.findIndex(e=>P(e)===n);r>=0&&wt.splice(r,1)}return N(`own`,Ct),N(`want`,wt),Le(`vinyl`),r<0}function At(e){let t=P(e),n=wt.findIndex(e=>P(e)===t);return n>=0?wt.splice(n,1):wt.unshift({...Oe(e),target:null,at:Date.now()}),N(`want`,wt),Le(`vinyl`),n<0}var jt=e=>e&&Ct.find(t=>P(t)===P(e))||null,Mt=e=>e&&wt.find(t=>P(t)===P(e))||null;function Nt(e,t){let n=jt(e);if(n)n.ed=t;else{Ct.unshift({...Oe(e),ed:t,at:Date.now()});let n=wt.findIndex(t=>P(t)===P(e));n>=0&&wt.splice(n,1)}N(`own`,Ct),N(`want`,wt),Le(`vinyl`)}function Pt(e,t){let n=Mt(e);n?n.ed=t:wt.unshift({...Oe(e),target:null,ed:t,at:Date.now()}),N(`want`,wt),Le(`vinyl`)}function Ft(e,t){let n=0,r=0;return e.forEach(e=>{let t=P(e),r=Ct.find(e=>P(e)===t);r?!bt(r)&&e.ed&&(r.ed=e.ed):(Ct.push(e),n++);let i=wt.findIndex(e=>P(e)===t);i>=0&&wt.splice(i,1)}),t.forEach(e=>{let t=P(e);if(Ct.some(e=>P(e)===t))return;let n=wt.find(e=>P(e)===t);n?!bt(n)&&e.ed&&(n.ed=e.ed):(wt.push(e),r++)}),Ct.sort((e,t)=>(t.at||0)-(e.at||0)),wt.sort((e,t)=>(t.at||0)-(e.at||0)),N(`own`,Ct),N(`want`,wt),Le(`vinyl`),{own:n,want:r}}function It(e,t,n=!1){let r=wt.find(t=>P(t)===P(e));r&&(Object.assign(r,t),N(`want`,wt),n||Le(`vinyl`))}function Lt(e,t){let n=wt.find(t=>P(t)===P(e));n&&(n.target=t>0?t:null,n.last&&delete n.last.under,n.hit&&n.hit.kind===`price`&&(n.hit=null),N(`want`,wt),Le(`vinyl`))}var Rt=Se(`shopseen`,[]),zt=()=>Rt;function Bt(e){let t=P(e);!t||t===`|`||Rt[0]&&P(Rt[0])===t||(Rt=[Oe(e),...Rt.filter(e=>P(e)!==t)].slice(0,12),N(`shopseen`,Rt))}var Vt=Se(`log`,[]),Ht=1500,Ut=Object.assign({a:[],c:[],d:[],g:[]},Se(`past`,{})),Wt=()=>Ut;function Gt(e){let t=5381,n=52711;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t=(t*33^i)>>>0,n=n*31+i>>>0}return t.toString(36)+(n%1296).toString(36)}function Kt(e,t){let n=new Set(e.a),r=new Set(e.c),i=new Set(e.d),a=new Set(e.g);return t.forEach(e=>{n.add(Gt(e.k)),e.c&&r.add(e.c),e.y&&i.add(Math.floor(e.y/10)*10);let t=e.sc||e.g;t&&a.add(t)}),{a:[...n],c:[...r],d:[...i],g:[...a]}}function qt(e,t){let n=P(e),r=Date.now();Vt.length&&Vt[0].k===n&&r-Vt[0].t<108e5||(Vt.unshift({k:n,t:r,a:e.a,al:e.t,cover:e.cover||null,y:t.y||null,c:t.c||null,sc:t.sc||null,g:t.g||null,...e.id?{id:String(e.id),src:e.src||null}:{}}),Vt.length>1500&&(Ut=Kt(Ut,Vt.slice(Ht)),Vt=Vt.slice(0,Ht),N(`past`,Ut)),N(`log`,Vt),Le(`log`))}var Jt=()=>Vt;function Yt(e,t=Jt()){let n=new Set,r=[];for(let i of t)if(!n.has(i.k)&&(n.add(i.k),r.push(i),r.length===e))break;return r}var Xt=()=>Le(`log`);function Zt(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),e.getDate()),n=(t.getDay()+6)%7,r=new Date(+t-n*864e5);return[r,new Date(+r+6048e5)]}function Qt(e=new Date){let[t,n]=Zt(e),r=Vt.filter(e=>e.t>=+t&&e.t<+n),i=Vt.filter(e=>e.t<+t),a=e=>[...new Set(r.map(e).filter(e=>!!e))],o=new Set(i.flatMap(e=>[e.sc,e.g].filter(Boolean))),s=a(e=>e.sc||e.g),c=s.filter(e=>!o.has(e));return{from:t,to:new Date(n-1),n:r.length,countries:a(e=>e.c),decades:a(e=>e.y?Math.floor(e.y/10)*10:null).sort(),genres:s,fresh:c,items:r}}var $t=Object.assign({g:{},sc:{},c:{},fl:0,stops:0},Se(`explore`,{})),en=()=>$t;function tn(e){let t=Date.now(),n=!1;e.g&&!$t.g[e.g]&&($t.g[e.g]=t,n=!0),e.sc&&!$t.sc[e.sc]&&($t.sc[e.sc]=t,n=!0),e.c&&!$t.c[e.c]&&($t.c[e.c]=t,n=!0),n&&(N(`explore`,$t),Le(`log`))}function nn(e){$t.fl++,$t.stops+=e,N(`explore`,$t),Le(`log`)}var rn=()=>Ye.length,an=Object.assign({bio:``,status:``,photo:null},Se(`profile`,{})),on=()=>an;function sn(e){return e.name!==void 0&&(F.name=String(e.name).trim().slice(0,30),ke()),e.bio!==void 0&&(an.bio=String(e.bio).slice(0,160)),e.status!==void 0&&(an.status=String(e.status).slice(0,60)),e.photo!==void 0&&(an.photo=e.photo),N(`profile`,an)}var cn=Object.assign({seen:!1,at:0,install:null,tour:null},Se(`onboarding`,{}));function ln(e){return Object.assign(cn,e),N(`onboarding`,cn)}var un=()=>We.length+Re.length+Ct.length+wt.length+dt.length+Ye.length+Vt.length>0,dn=`phono-sauvegarde`;function fn(){let e={};for(let t=0;t<localStorage.length;t++){let n=localStorage.key(t);if(n&&n.startsWith(xe))try{e[n]=JSON.parse(localStorage.getItem(n)||`null`)}catch{e[n]=localStorage.getItem(n)}}return{kind:dn,v:1,at:new Date().toISOString(),data:e}}function pn(e){let t=e;if(!t||typeof t!=`object`||t.kind!==`phono-sauvegarde`||!t.data||typeof t.data!=`object`)return{ok:!1,why:k(`Ce fichier n'est pas une sauvegarde Tuneaway.`)};let n=Object.keys(t.data).filter(e=>e.startsWith(xe));return n.length?{ok:!0,keys:n}:{ok:!1,why:k(`La sauvegarde est vide.`)}}function mn(e){let t=pn(e);if(!t.ok)throw Error(t.why);let n=e.data;return t.keys.forEach(e=>localStorage.setItem(e,JSON.stringify(n[e]))),Te(`*`),t.keys.length}var hn=()=>{let e=Se(`resume`,null);return e&&Date.now()-(e.at||0)<3888e6?e:null},gn=e=>N(`resume`,{...e,at:Date.now()}),_n=()=>{try{localStorage.removeItem(xe+`resume`)}catch{}},vn=`vinyl-style`,yn={finish:`classic`,primaryColor:`#0E0E10`,secondaryColor:`#F4F4F5`,opacity:1},bn=[[`classic`,j(`Noir`),j(`Noir classique 180 g`),j(`Noir profond satiné, reflets de vinyle épais.`)],[`opaque`,j(`Opaque`),j(`Coloré opaque`),j(`Une teinte unie, satinée.`)],[`crystal`,j(`Cristal`),j(`Translucide`),j(`On devine le plateau à travers le disque.`)],[`marble`,j(`Marbré`),j(`Marbré`),j(`Deux couleurs mêlées comme une fumée.`)],[`splatter`,j(`Splatter`),j(`Splatter`),j(`Des éclaboussures d'une seconde couleur.`)]],xn={classic:[],opaque:[{name:j(`Blanc cassé`),s:{primaryColor:`#E9E3D5`}},{name:j(`Bordeaux`),s:{primaryColor:`#6B1626`}},{name:j(`Bleu cobalt`),s:{primaryColor:`#1D46A8`}},{name:j(`Vert forêt`),s:{primaryColor:`#1E4A2C`}},{name:j(`Terracotta`),s:{primaryColor:`#B95A3A`}},{name:j(`Jaune moutarde`),s:{primaryColor:`#C99A26`}}],crystal:[{name:j(`Cristal clair`),s:{primaryColor:`#DCE5EB`,opacity:.3}},{name:j(`Ambre fumé`),s:{primaryColor:`#A5611D`,opacity:.6}},{name:j(`Bleu glacier`),s:{primaryColor:`#8CC2DC`,opacity:.45}},{name:j(`Vert émeraude`),s:{primaryColor:`#14774B`,opacity:.6}}],marble:[{name:j(`Crème et noir`),s:{primaryColor:`#E6DECB`,secondaryColor:`#141416`}},{name:j(`Cobalt et blanc`),s:{primaryColor:`#1D46A8`,secondaryColor:`#ECECEC`}},{name:j(`Orange et noir`),s:{primaryColor:`#FF6B1F`,secondaryColor:`#141416`}},{name:j(`Bordeaux et rose`),s:{primaryColor:`#6B1626`,secondaryColor:`#E3A3A8`}}],splatter:[{name:j(`Crème et orange`),s:{primaryColor:`#E6DECB`,secondaryColor:`#FF6B1F`,opacity:1}},{name:j(`Noir et blanc`),s:{primaryColor:`#141416`,secondaryColor:`#ECE6D8`,opacity:1}},{name:j(`Cristal et rouge`),s:{primaryColor:`#DCE5EB`,secondaryColor:`#C21F2B`,opacity:.4}},{name:j(`Vert et noir`),s:{primaryColor:`#1E4A2C`,secondaryColor:`#0E0E10`,opacity:1}}]},Sn=e=>e===`crystal`||e===`splatter`||e===`marble`,Cn=e=>e===`marble`||e===`splatter`,wn=.2,Tn=/^#[0-9a-f]{6}$/i;function En(e){let t=e&&typeof e==`object`?e:{},n=bn.some(e=>e[0]===t.finish)?t.finish:`classic`,r=Number(t.opacity);return{finish:n,primaryColor:typeof t.primaryColor==`string`&&Tn.test(t.primaryColor)?t.primaryColor.toUpperCase():yn.primaryColor,secondaryColor:typeof t.secondaryColor==`string`&&Tn.test(t.secondaryColor)?t.secondaryColor.toUpperCase():yn.secondaryColor,opacity:isFinite(r)&&t.opacity!=null?Math.round(Math.max(wn,Math.min(1,r))*100)/100:1}}function Dn(e,t){if(t===`classic`)return{...yn};let n=xn[t][0];return En({...e,finish:t,opacity:t===`crystal`?.45:1,...n?n.s:{}})}var On=(e,t)=>En({...e,opacity:e.finish===`crystal`?e.opacity:1,...t.s}),kn=()=>En(Se(vn,null));function An(e){N(vn,En(e)),jn.forEach(t=>{try{t(e)}catch{}})}var jn=new Set;function Mn(e,t){let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${Math.round(t*100)/100})`}function Nn(e){if(e.finish===`classic`)return null;let t=Sn(e.finish)?e.opacity:1;return{"--vy-base":Mn(e.primaryColor,t),"--vy-c2":Mn(e.secondaryColor,e.finish===`marble`?Math.max(t,.85):1)}}var Pn={};function Fn(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0,t/4294967296)}function In(e){try{let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);return n?{c:t,g:n}:null}catch{return null}}function Ln(){let e=In(512);if(!e)return null;let{c:t,g:n}=e,r=Fn(7);n.fillStyle=`#fff`;let i=(e,t)=>[256+Math.cos(t)*e,256+Math.sin(t)*e];for(let e=0;e<46;e++){let e=r()*Math.PI*2,t=256*(.3+r()*.68),a=3+r()**2.2*26,[o,s]=i(t,e);n.beginPath(),n.arc(o,s,a,0,Math.PI*2),n.fill();let c=2+Math.floor(r()*7);for(let e=0;e<c;e++){let e=r()*Math.PI*2,t=a*(1.2+r()*2.6),i=.8+r()*a*.28;n.beginPath(),n.arc(o+Math.cos(e)*t,s+Math.sin(e)*t,i,0,Math.PI*2),n.fill()}if(r()<.35){let e=r()*Math.PI*2,t=a*(2+r()*3);n.save(),n.translate(o,s),n.rotate(e),n.beginPath(),n.ellipse(t*.55,0,t*.55,Math.max(1,a*.22),0,0,Math.PI*2),n.fill(),n.restore()}}try{return t.toDataURL(`image/png`)}catch{return null}}function Rn(){let e=In(256);if(!e)return null;let{c:t,g:n}=e,r=Fn(11),i=new Float32Array(4225).map(()=>r()),a=(e,t)=>i[t%64*65+e%64],o=e=>e*e*(3-2*e),s=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=o(e-n),s=o(t-r),c=(n%64+64)%64,l=(r%64+64)%64,u=a(c,l),d=a(c+1,l),f=a(c,l+1),p=a(c+1,l+1);return u+(d-u)*i+(f-u)*s+(u-d-f+p)*i*s},c=(e,t)=>s(e,t)*.55+s(e*2.1,t*2.1)*.3+s(e*4.3,t*4.3)*.15,l=n.createImageData(256,256),u=l.data;for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=t/256*4,r=e/256*4,i=c(n+1.7,r+9.2),a=c(n+8.3,r+2.8),o=c(n+3.2*i,r+3.2*a),s=.5+.5*Math.sin((o*11+i*4)*Math.PI),l=Math.max(0,Math.min(1,(s-.8)/.17)),d=Math.max(0,Math.min(1,(o-.44)/.3)),f=Math.max(l,d*d*.7),p=(e*256+t)*4;u[p]=u[p+1]=u[p+2]=255,u[p+3]=Math.round(f*255)}n.putImageData(l,0,0);try{return t.toDataURL(`image/png`)}catch{return null}}function zn(e){return e!==`marble`&&e!==`splatter`?null:(e in Pn||(Pn[e]=e===`marble`?Rn():Ln()),Pn[e]||null)}function Bn(e=kn(),t=document.documentElement){let n=Nn(e);if(!n){delete t.dataset.vy,[`--vy-base`,`--vy-c2`,`--vy-mask`].forEach(e=>t.style.removeProperty(e));return}Object.entries(n).forEach(([e,n])=>t.style.setProperty(e,n));let r=zn(e.finish);r?t.style.setProperty(`--vy-mask`,`url("${r}")`):t.style.removeProperty(`--vy-mask`),t.dataset.vy=e.finish,t.classList.toggle(`vy-nomask`,Cn(e.finish)&&!r)}var Vn=e=>document.getElementById(e);function I(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.textContent=n),r}var L=(e,t,n)=>{let r=I(`button`,e,t);return r.type=`button`,n&&r.addEventListener(`click`,n),r},R=(e,t,n,r)=>{let i=L(e,null,r);return i.innerHTML=t,n&&i.setAttribute(`aria-label`,n),i},Hn=e=>typeof e==`string`&&/^https?:\/\/[^\s"'<>\\]+$/i.test(e)?e:null,Un=(e,t,n)=>{let r=I(`a`,e,t),i=Hn(n);return i&&(r.href=i),r.target=`_blank`,r.rel=`noopener`,r},z={play:`<svg viewBox="0 0 24 24"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>`,pause:`<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.4" height="14" rx="1.2"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.2"/></svg>`,prev:`<svg viewBox="0 0 24 24"><path d="M6 5v14M19 5.5v13L9 12z"/></svg>`,next:`<svg viewBox="0 0 24 24"><path d="M18 5v14M5 5.5v13L15 12z"/></svg>`,left:`<svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg>`,right:`<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>`,down:`<svg viewBox="0 0 24 24"><path d="m5 9 7 7 7-7"/></svg>`,up:`<svg viewBox="0 0 24 24"><path d="m5 15 7-7 7 7"/></svg>`,x:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>`,plus:`<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,addc:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>`,addcOn:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.6"/><path d="m8.4 12.3 2.5 2.5 4.8-5"/></svg>`,keep:`<svg viewBox="0 0 24 24"><path d="M6.5 3.5h11v17L12 16.6l-5.5 3.9z"/></svg>`,heart:`<svg viewBox="0 0 24 24"><path d="M12 20.3s-7.8-4.7-7.8-10.4A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.8 2.7c0 5.7-7.8 10.4-7.8 10.4z"/></svg>`,bag:`<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,share:`<svg viewBox="0 0 24 24"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg>`,ext:`<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/></svg>`,deck:`<svg viewBox="0 0 24 24"><path d="M3 4h18v16H3z"/><circle cx="10.5" cy="12" r="5"/><circle cx="10.5" cy="12" r=".9" fill="currentColor" stroke="none"/><path d="M18 6.5v7.5l-3 2.5"/></svg>`,vinyl:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.2"/></svg>`,far:`<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0"/><path d="M12 3c-2.6 3.2-2.6 14.8 0 18M3.5 12h17"/><path d="m15.5 8.5 4-4M16 4.5h3.5V8"/></svg>`,plane:`<svg viewBox="0 0 24 24"><path d="M10.5 21l1.5-1 1.5 1v-2.2l-1-.8V13l7.5 3v-2l-7.5-5V4.5a1 1 0 0 0-2 0V9L3 14v2l7.5-3v5l-1 .8z"/></svg>`,notes:`<svg viewBox="0 0 24 24"><path d="M6 3.5h9l3 3v14H6z"/><path d="M9 10h6M9 13.5h6M9 17h4"/></svg>`,flip:`<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/></svg>`,crate:`<svg viewBox="0 0 24 24"><path d="M3 9h18v11H3zM3 9l2.5-5h13L21 9"/><path d="M7 9v4M10.5 9v6M14 9v4M17.5 9v5"/></svg>`,search:`<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg>`,check:`<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,info:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.8v.4"/></svg>`,star:`<svg viewBox="0 0 24 24"><path d="m12 4 2.4 5 5.4.6-4 3.8 1.1 5.4L12 16.1l-4.9 2.7 1.1-5.4-4-3.8 5.4-.6z"/></svg>`,globe:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5S9.4 5.9 12 3.5z"/></svg>`,compass:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.800 8.200l-2.300 5.300-5.300 2.300 2.300-5.300z"/></svg>`,moon:`<svg viewBox="0 0 24 24"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/></svg>`,target:`<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.800-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/></svg>`,more:`<svg viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg>`};function Wn(e,t){let n=I(`div`,`note`),r=L(`note-b`,null);r.setAttribute(`aria-expanded`,`false`),r.innerHTML=z.info,r.append(I(`span`,``,e),I(`i`,``,`▾`));let i=I(`p`,`note-more`,t);return i.hidden=!0,r.addEventListener(`click`,()=>{let e=i.hidden!==!1;i.hidden=!e,r.setAttribute(`aria-expanded`,String(e)),n.classList.toggle(`open`,e)}),n.append(r,i),n}function Gn(e){let t=I(`div`,`es`+(e.cls?` `+e.cls:``));return e.icon&&(t.innerHTML=e.icon),e.title&&t.appendChild(I(`b`,``,e.title)),t.appendChild(I(`p`,``,e.text)),e.action&&t.appendChild(e.action),t}function Kn(e){let t=I(`span`,`phono`+(e?` `+e:``));t.setAttribute(`role`,`img`),t.setAttribute(`aria-label`,`Tuneaway`);let n=new Image;return n.src=`favicon.svg?v=10`,n.alt=``,n.width=n.height=30,n.decoding=`async`,n.draggable=!1,t.append(n,I(`b`,``,`Tuneaway`)),t}var qn;function B(e){let t=document.getElementById(`toast`);t&&(t.textContent=e,t.classList.add(`on`),clearTimeout(qn),qn=setTimeout(()=>t.classList.remove(`on`),2800))}var Jn=[[`#c8553d`,`#f2b36b`],[`#2f6f73`,`#9fd6c4`],[`#6a4c93`,`#f28fad`],[`#1d3557`,`#a8c7e7`],[`#b8860b`,`#f6e27a`],[`#3b6e3b`,`#d4e79e`],[`#0f4c5c`,`#e36414`],[`#9a031e`,`#fb8b24`],[`#5f0f40`,`#e9b44c`],[`#264653`,`#e9c46a`]];function Yn(e,t){let[n,r]=Jn[f(String(t.a)+t.t)%Jn.length];e.classList.add(`fb`),e.style.background=`linear-gradient(135deg,${n},${r})`;let i=I(`em`);i.append(I(`b`,``,t.t||``),I(`span`,``,t.a||``)),e.appendChild(i)}var Xn=e=>e&&e.replace(/\/\d+x\d+bb\./,`/600x600bb.`).replace(`/250x250-`,`/500x500-`);function V(e,t,n){let r=I(`div`,`cov`+(n?` `+n:``));if(e&&e.cover){let n=new Image;n.alt=``,n.decoding=`async`,n.loading=`lazy`,n.referrerPolicy=`no-referrer`,n.onerror=()=>{n.remove(),Yn(r,e)},n.src=(t?Xn(e.cover):e.cover)||``,r.appendChild(n)}else e&&Yn(r,e);return r}var Zn=null,Qn=new Set,$n=e=>{Qn.add(e)};function H(e,t={}){let n=Vn(`sheet`),r=Vn(`sheetin`);r.textContent=``;let i=I(`div`,`grab`);if(r.append(i,e),t.closeButton){let e=R(`sheet-x`,z.down,k(`Fermer`),()=>U());e.addEventListener(`pointerdown`,e=>e.stopPropagation()),i.appendChild(e)}n.classList.toggle(`tall`,!!t.tall&&!t.half),n.classList.toggle(`half`,!!t.half),n.scrollTop=0,n.classList.add(`on`),n.setAttribute(`aria-hidden`,`false`),n.onscroll=t.half?()=>{n.scrollTop>30&&n.classList.contains(`half`)&&(n.classList.remove(`half`),n.classList.add(`tall`))}:null;let a=Vn(`scrim`);a.classList.toggle(`clear`,!!t.clear),a.classList.add(`on`),Zn=t.onClose||null,document.body.classList.add(`sheeted`);let o=null,s=0,c=0,l=1,u=-1,d=()=>typeof matchMedia==`function`&&matchMedia(`(min-width:700px)`).matches;i.onpointerdown=e=>{if(o==null){o=e.clientY,s=0,c=e.timeStamp,u=e.pointerId,l=n.getBoundingClientRect().height||innerHeight*.6||500;try{i.setPointerCapture(e.pointerId)}catch{}n.classList.add(`drag`),a.classList.add(`drag`)}},i.onpointermove=e=>{o!=null&&e.pointerId===u&&(s=er(e.clientY-o,l),n.style.transform=d()?`translate(-50%,${s}px)`:`translateY(${s}px)`,a.style.opacity=String(Math.max(0,1-Math.max(0,s)/l)))},i.onpointerup=i.onpointercancel=e=>{o!=null&&e.pointerId===u&&(o=null,n.classList.remove(`drag`),a.classList.remove(`drag`),a.style.opacity=``,n.style.transform=``,e.type===`pointerup`&&tr(s,e.timeStamp-c,l)&&U())}}function er(e,t){if(e>=0)return e;let n=-e,r=.55;return-(n*t*r)/(t+r*n)*.35}function tr(e,t,n){return e>Math.min(160,n*.3)||t>0&&e>24&&e/t>.4}function U(){let e=Vn(`sheet`);if(!e.classList.contains(`on`))return;e.classList.remove(`on`),e.setAttribute(`aria-hidden`,`true`),Vn(`scrim`).classList.remove(`on`),document.body.classList.remove(`sheeted`);let t=Zn;Zn=null,t&&t(),Qn.forEach(e=>e())}var nr=()=>Vn(`sheet`).classList.contains(`on`);typeof document<`u`&&document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!e.defaultPrevented&&document.getElementById(`sheet`)?.classList.contains(`on`)&&U()});function rr(e,t,n){let r=I(`div`,`sec`);return e&&r.appendChild(I(`i`,``,e)),r.appendChild(I(`h2`,``,t)),n!=null&&r.appendChild(I(`span`,``,String(n))),r}var ir=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,ar=e=>se(e),W={back:`atlas`,go:e=>{},view:()=>`atlas`,play:(e,t)=>{},shop:e=>{},scene:(e,t)=>{},artist:e=>{},bac:(e,t)=>{},refresh:()=>{}},or=`.tour,.guide,#lpop,.quiz,.recap,#sheet.on`,sr=e=>!!e&&typeof e==`object`&&e.t2back===1;function cr(e){let t=sr(history.state),n=()=>!!document.querySelector(or),r=()=>{if(!(t||!n()&&!e.canStep()))try{history.pushState({t2back:1},``),t=!0}catch{}},i=()=>{setTimeout(r,0),setTimeout(r,400)};document.addEventListener(`click`,i),document.addEventListener(`keyup`,e=>{(e.key===`Enter`||e.key===` `)&&i()}),window.addEventListener(`popstate`,i=>{if(sr(i.state)){t=!0;return}let a=t;if(t=!1,a){if(n())document.dispatchEvent(new KeyboardEvent(`keydown`,{key:`Escape`,bubbles:!0,cancelable:!0}));else if(e.canStep())e.step();else{history.back();return}r()}})}function lr(e){document.addEventListener(`keydown`,t=>{if(t.defaultPrevented||t.repeat||t.ctrlKey||t.metaKey||t.altKey||!e.has()||document.querySelector(`.tour,.guide,#lpop,.quiz,.recap,#sheet.on,.welcome`))return;let n=t.target;if(!(n&&n.closest&&n.closest(`input,textarea,select,[contenteditable]`))){if(t.key===` `){if(n&&n.matches&&n.matches(`button:focus-visible,a:focus-visible,[role=button]:focus-visible`))return;t.preventDefault(),e.toggle()}else e.view()===`deck`&&(t.key===`ArrowRight`||t.key===`ArrowLeft`)&&(t.preventDefault(),t.key===`ArrowRight`?e.next():e.prev())}})}var ur=[[`m`,j(`Normal`)],[`l`,j(`Grand`)],[`xl`,j(`Très grand`)]];function dr(){let e=F.text===`l`||F.text===`xl`?F.text:``;e?document.documentElement.dataset.text=e:delete document.documentElement.dataset.text}function fr(){let e=I(`div`,`langs`);e.setAttribute(`role`,`radiogroup`),e.setAttribute(`aria-label`,k(`Taille du texte`));let t=()=>{e.textContent=``;let n=F.text===`l`||F.text===`xl`?F.text:`m`;ur.forEach(([r,i])=>{let a=L(`lang tsz tsz-`+r+(r===n?` on`:``),null,()=>{F.text=r,ke(),dr(),t()});a.setAttribute(`role`,`radio`),a.setAttribute(`aria-checked`,String(r===n)),a.append(I(`b`,``,`Aa`),I(`i`,``,k(i))),e.appendChild(a)})};return t(),e}var pr={source:typeof location<`u`&&new URLSearchParams(location.search).has(`mock`)?`mock`:`itunes`,cacheDays:7,timeoutMs:6e3},mr=[[`#c8553d`,`#f2b36b`],[`#2f6f73`,`#9fd6c4`],[`#6a4c93`,`#f28fad`],[`#1d3557`,`#a8c7e7`],[`#b8860b`,`#f6e27a`],[`#3b6e3b`,`#d4e79e`],[`#0f4c5c`,`#e36414`],[`#9a031e`,`#fb8b24`],[`#5f0f40`,`#e9b44c`],[`#264653`,`#e9c46a`],[`#7b2d26`,`#f0d9b5`],[`#2b2d42`,`#ef8354`]],hr=e=>typeof e==`string`&&/^https:\/\/[^\s"'()<>\\]+$/.test(e)?e:null;function gr(e){if(!e||typeof e.t!=`string`||!e.t)return null;let[t,n]=mr[f(e.id||e.t)%mr.length];return{id:String(e.id),t:e.t.slice(0,80),a:String(e.a||``).slice(0,80),c1:t,c2:n,p:f(e.id||e.t)%6,cover:hr(e.cover),preview:hr(e.preview),url:hr(e.url),year:Number.isFinite(+e.year)&&+e.year>0?+e.year:null,genre:typeof e.genre==`string`&&e.genre?e.genre.slice(0,30):null,fmt:[`album`,`ep`,`single`].includes(e.fmt)?e.fmt:`album`}}function _r(e){return new Promise((t,n)=>{let r=`vb_`+Math.random().toString(36).slice(2),i=document.createElement(`script`),a=(e,t)=>{clearTimeout(o),delete window[r],i.remove(),e(t)},o=setTimeout(()=>a(n,Error(k(`délai dépassé`))),pr.timeoutMs);window[r]=e=>a(t,e),i.onerror=()=>a(n,Error(k(`réseau`))),i.src=e+(e.includes(`?`)?`&`:`?`)+`callback=`+r,document.head.appendChild(i)})}var vr={tokens:3,max:3,every:3500,last:performance.now(),queue:[],timer:0};function yr(){let e=performance.now(),t=Math.floor((e-vr.last)/vr.every);t>0&&(vr.tokens=Math.min(vr.max,vr.tokens+t),vr.last+=t*vr.every)}function br(){for(clearTimeout(vr.timer),yr();vr.tokens>0&&vr.queue.length;){vr.queue.sort((e,t)=>e.prio-t.prio);let e=vr.queue.shift();vr.tokens--,e.run().then(e.res,e.rej)}vr.queue.length&&(vr.timer=setTimeout(br,Math.max(200,vr.every-(performance.now()-vr.last))))}var xr=(e,t,n)=>new Promise((r,i)=>{vr.queue.push({run:e,prio:t,tag:n,res:r,rej:i}),br()}),Sr=0;async function Cr(e){Sr++;try{return await e()}finally{Sr--}}function wr(){return Sr?!0:(yr(),vr.tokens<=0&&vr.queue.length>0||vr.queue.length>=2)}function Tr(e,t=-1){let n=0;vr.queue.forEach(r=>{r.tag===e&&r.prio>t&&(r.prio=t,n++)}),n&&br()}var Er=e=>new Promise(t=>setTimeout(t,e));async function Dr(e){let t=``;for(let n=0;n<2;n++){let r=typeof AbortController<`u`?new AbortController:null,i=setTimeout(()=>r&&r.abort(),3500);try{let t=await fetch(e,{mode:`cors`,signal:r?r.signal:void 0});if(clearTimeout(i),!t.ok)throw Error(`http `+t.status);return await t.json()}catch(e){clearTimeout(i),t=`fetch : `+(e&&e.message||e),n<1&&await Er(600)}}try{return await _r(e)}catch(e){throw t+``+(e&&e.message),e}}async function Or(){let e=`https://itunes.apple.com/search?term=jack+johnson&media=music&entity=song&limit=1&country=FR`,t=[],n=performance.now();try{let r=await _r(e);t.push([`JSONP`,k(`ok ({0} résultat, {1} ms)`,{0:r.resultCount||0,1:Math.round(performance.now()-n)}),!0])}catch(e){t.push([`JSONP`,k(`échec : {0}`,{0:e&&e.message}),!1])}n=performance.now();try{let r=await fetch(e,{mode:`cors`});await r.json(),t.push([`fetch`,r.ok?`ok (`+Math.round(performance.now()-n)+` ms)`:`http `+r.status,r.ok])}catch(e){t.push([`fetch`,k(`échec : {0}`,{0:e&&e.message}),!1])}n=performance.now();try{let e=await _r(`https://api.deezer.com/search?q=daft%20punk&limit=1&output=jsonp`);t.push([`Deezer (JSONP)`,k(`ok ({0} résultat, {1} ms)`,{0:e&&e.data?e.data.length:0,1:Math.round(performance.now()-n)}),!0])}catch(e){t.push([`Deezer (JSONP)`,k(`échec : {0}`,{0:e&&e.message}),!1])}try{await fetch(`https://is1-ssl.mzstatic.com/image/thumb/Music/v4/00/00/00/00000000-0000-0000-0000-000000000000/x.jpg`,{mode:`no-cors`}),t.push([k(`images Apple`),k(`joignables`),!0])}catch(e){t.push([k(`images Apple`),k(`échec : {0}`,{0:e&&e.message}),!1])}return t}async function kr(e,t,n,r){let i=`https://itunes.apple.com/search?term=`+encodeURIComponent(e)+`&media=music&entity=song&limit=40&country=`+encodeURIComponent(t),a=await xr(()=>Dr(i),n,r);return Array.isArray(a&&a.results)?a.results:[]}var Ar=/best of|greatest|collection|essential|anthology|hits|ultimate|platinum|gold|\blive\b|the great |grandes [eé]xitos|[eé]xitos|lo mejor|sus mejores|o melhor|grandes sucessos|meilleur|succ[eè]s|int[eé]gral|antolog|colecci[oó]n|cole[cç][aã]o|i grandi successi|il meglio|a[nñ]os sin|tribute|karaoke/i;function jr(e,t){let n=new Map;for(let t of e)t.wrapperType===`track`&&t.previewUrl&&t.collectionId&&t.collectionName&&(n.has(t.collectionId)||n.set(t.collectionId,gr({id:t.collectionId,t:String(t.collectionName).replace(/\s+-\s+(Single|EP)$/i,``),a:t.artistName,cover:(t.artworkUrl100||``).replace(/\/100x100bb\./,`/400x400bb.`),preview:t.previewUrl,url:t.collectionViewUrl,year:(t.releaseDate||``).slice(0,4),genre:t.primaryGenreName,fmt:/\s-\sSingle$/i.test(t.collectionName)?`single`:/\s-\sEP$/i.test(t.collectionName)?`ep`:t.trackCount&&t.trackCount<=3?`single`:t.trackCount&&t.trackCount<=6?`ep`:`album`})));let r=e=>(t&&!(e.year>=t&&e.year<t+10)?2:0)+ +!!Ar.test(e.t);return[...n.values()].filter(Boolean).sort((e,t)=>r(e)-r(t))}function Mr(e){try{let t=JSON.parse(localStorage.getItem(e)||`null`);if(!t||Date.now()-t.at>pr.cacheDays*864e5)return null;let n=t.albums.map(gr).filter(Boolean);return n.length?n:null}catch{return null}}function Nr(e,t){try{localStorage.setItem(e,JSON.stringify({at:Date.now(),albums:t}))}catch{}}var Pr=e=>{try{let t=JSON.parse(localStorage.getItem(e)||`null`);if(t&&Date.now()-t.at<108e5)return t.albums.map(gr).filter(Boolean)}catch{}return null};async function Fr(e,t=50){let n=await _r(`https://api.deezer.com/search?q=`+encodeURIComponent(e)+`&limit=`+t+`&output=jsonp`);return Array.isArray(n&&n.data)?n.data:[]}function Ir(e,t){let n=new Map;for(let r of e)r.preview&&r.album&&r.album.id&&r.album.title&&!n.has(r.album.id)&&n.set(r.album.id,gr({id:`dz`+r.album.id,t:r.album.title.replace(/\s+-\s+(Single|EP)$/i,``),a:r.artist&&r.artist.name||``,cover:r.album.cover_big||r.album.cover_medium,preview:r.preview,url:r.link,year:t||null,genre:null}));return[...n.values()].filter(Boolean).sort((e,t)=>Ar.test(e.t)-Ar.test(t.t))}var Lr=new Map;function Rr(e,t=6){let n=String(e||``).trim().toLowerCase();if(n.length<2)return Promise.resolve({artists:[],albums:[],tracks:[]});let r=Lr.get(n);if(r&&Date.now()-r.at<6e5)return r.p;let i=e=>`https://api.deezer.com/search`+e+`?q=`+encodeURIComponent(n)+`&limit=`+t+`&output=jsonp`,a=e=>Array.isArray(e&&e.data)?e.data:[],o=(e,t)=>e&&e.id&&e.title?gr({id:`dz`+e.id,t:e.title,a:t||``,cover:e.cover_big||e.cover_medium,url:e.link,year:null,genre:null,fmt:e.record_type===`single`?`single`:e.record_type===`ep`?`ep`:`album`}):null,s=Promise.all([_r(i(`/artist`)),_r(i(`/album`)),_r(i(``))]).then(([e,t,n])=>({artists:a(e).filter(e=>e.id&&e.name).map(e=>({n:String(e.name).slice(0,80),dz:+e.id,pic:hr(e.picture_medium),fans:+e.nb_fan||0})),albums:a(t).map(e=>o(e,e.artist&&e.artist.name)).filter(Boolean),tracks:a(n).filter(e=>e.title&&e.album).map(e=>({t:String(e.title).slice(0,100),a:String(e.artist&&e.artist.name||``).slice(0,80),al:o(e.album,e.artist&&e.artist.name)})).filter(e=>e.al)}));return Lr.set(n,{at:Date.now(),p:s}),s.catch(()=>Lr.delete(n)),s}var zr=(()=>{try{let e=JSON.parse(localStorage.getItem(`vb8:itdown`)||`null`);if(e&&Date.now()-e.at<432e5)return e}catch{}return{at:0,n:0}})(),Br=()=>{zr.n=9,zr.at=Date.now();try{localStorage.setItem(`vb8:itdown`,JSON.stringify(zr))}catch{}},Vr=()=>zr.n>=1&&Date.now()-zr.at<432e5;function Hr(){return Vr()?Promise.resolve(!1):Promise.race([fetch(`https://itunes.apple.com/search?term=miles+davis&media=music&entity=album&limit=1&country=FR`,{mode:`cors`}).then(e=>e.ok),new Promise(e=>setTimeout(()=>e(!1),2500))]).catch(()=>!1).then(e=>(e||Br(),e))}var Ur=e=>String(e||``).split(/\s*(?:&|,|\/|\+|\bfeat\.?\s|\bfeaturing\b|\bwith\b)\s*/i)[0],Wr=(e,t)=>{let n=u(e),r=u(Ur(e));return n?[t.n,t.ja].filter(Boolean).map(u).some(e=>e===n||e===r):!1};function Gr(e){let t=d(f(e.n));return Array.from({length:6},(n,r)=>gr({id:`m`+f(e.n)+`-`+r,t:e.n.split(` `)[0]+` `+[`Sessions`,`Live`,`Volume 2`,`Blue Hour`,`Reissue`,`Suite`][r],a:e.n,cover:null,preview:null,url:null,year:e.dec[Math.floor(t()*e.dec.length)]+Math.floor(t()*10),genre:null,fmt:r===5?`ep`:`album`}))}var Kr=new Map;function qr(e,t=5){let n=e.n+(e.dz||e.am?`#`+(e.am||e.dz):``);if(Kr.has(n))return Kr.get(n);let r=ni(e,t).finally(()=>Kr.delete(n));return Kr.set(n,r),r}var Jr=e=>u(String(e||``).replace(/\s*[([][^)\]]*(remaster|edition|édition|deluxe|version|anniversary|expanded|mono|stereo|bonus|reissue)[^)\]]*[)\]]/gi,``).replace(/\s+-\s+(single|ep)$/i,``)),Yr=(e,t)=>{let n=u(e);return!!n&&(n===u(t.n)||!!t.ja&&n===u(t.ja))};function Xr(e){let t=new Map;return e.filter(e=>e&&e.t&&!Ar.test(e.t)&&e.fmt!==`single`).sort((e,t)=>(e.year||9999)-(t.year||9999)||e.t.length-t.t.length).forEach(e=>{let n=Jr(e.t);n&&!t.has(n)&&t.set(n,e)}),[...t.values()].slice(0,60)}var Zr=e=>{try{let t=JSON.parse(localStorage.getItem(e)||`null`);if(t&&Date.now()-t.at<pr.cacheDays*864e5&&Array.isArray(t.albums))return t.albums.map(ui).filter(Boolean)}catch{}return null},Qr=(e,t)=>{try{localStorage.setItem(e,JSON.stringify({at:Date.now(),albums:t}))}catch{}};async function $r(e,t){let n=e.ja?[[e.ja,`JP`],[e.n,`JP`],[e.n,`FR`]]:[[e.n,`FR`],[e.n,`US`]];for(let[r,i]of n){let n=await xr(()=>Dr(`https://itunes.apple.com/search?term=`+encodeURIComponent(r)+`&media=music&entity=musicArtist&limit=8&country=`+i),t,e.n),a=(n&&n.results||[]).filter(e=>e.artistId&&e.artistName).find(t=>Yr(t.artistName,e));if(!a)continue;let o=await xr(()=>Dr(`https://itunes.apple.com/lookup?id=`+a.artistId+`&entity=album&limit=200&country=`+i),t,e.n),s=Xr((o&&o.results||[]).filter(t=>t.wrapperType===`collection`&&t.collectionId&&t.collectionName&&t.collectionType!==`Compilation`&&Wr(t.artistName,e)).map(e=>ui({id:String(e.collectionId),appleId:e.collectionId,t:String(e.collectionName).replace(/\s+-\s+(Single|EP)$/i,``),a:e.artistName,cover:oi(e.artworkUrl100),year:(e.releaseDate||``).slice(0,4),url:e.collectionViewUrl,genre:e.primaryGenreName,src:`apple`,cc:i,fmt:/\s-\sSingle$/i.test(e.collectionName)||e.trackCount&&e.trackCount<=3?`single`:/\s-\sEP$/i.test(e.collectionName)||e.trackCount&&e.trackCount<=6?`ep`:`album`})));if(s.length)return s}return[]}async function ei(e){for(let t of[e.n,e.ja].filter(Boolean)){let n=await _r(`https://api.deezer.com/search/artist?q=`+encodeURIComponent(t)+`&limit=8&output=jsonp`),r=(n&&n.data||[]).filter(e=>e.id&&e.name).find(t=>Yr(t.name,e));if(!r)continue;let i=await _r(`https://api.deezer.com/artist/`+r.id+`/albums?limit=100&output=jsonp`),a=Xr((i&&i.data||[]).filter(e=>e.id&&e.title&&(e.record_type===`album`||e.record_type===`ep`)).map(e=>ui({id:`dz`+e.id,dzId:e.id,t:String(e.title).replace(/\s+-\s+(Single|EP)$/i,``),a:r.name,cover:e.cover_xl||e.cover_big||e.cover_medium,year:(e.release_date||``).slice(0,4),url:e.link,src:`deezer`,fmt:e.record_type})));if(a.length)return a}return[]}async function ti(e,t){let n=`ph17ad2:`+e.n+`#`+(e.am||e.dz),r=Zr(n);if(r&&r.length)return Xr(r);if(e.am&&!Vr()&&!wr())for(let r of[e.ja?`JP`:`FR`,`US`])try{let i=await xr(()=>Dr(`https://itunes.apple.com/lookup?id=`+e.am+`&entity=album&limit=200&country=`+r),t,e.n),a=Xr((i&&i.results||[]).filter(e=>e.wrapperType===`collection`&&e.collectionId&&e.collectionName&&e.collectionType!==`Compilation`).map(e=>ui({id:String(e.collectionId),appleId:e.collectionId,t:String(e.collectionName).replace(/\s+-\s+(Single|EP)$/i,``),a:e.artistName,cover:oi(e.artworkUrl100),year:(e.releaseDate||``).slice(0,4),url:e.collectionViewUrl,genre:e.primaryGenreName,src:`apple`,cc:r,fmt:/\s-\sSingle$/i.test(e.collectionName)||e.trackCount&&e.trackCount<=3?`single`:/\s-\sEP$/i.test(e.collectionName)||e.trackCount&&e.trackCount<=6?`ep`:`album`})));if(a.length)return Qr(n,a),a}catch{Br();break}if(e.dz)try{let t=await _r(`https://api.deezer.com/artist/`+e.dz+`/albums?limit=100&output=jsonp`),r=Xr((t&&t.data||[]).filter(e=>e.id&&e.title&&(e.record_type===`album`||e.record_type===`ep`)).map(t=>ui({id:`dz`+t.id,dzId:t.id,t:String(t.title).replace(/\s+-\s+(Single|EP)$/i,``),a:e.n,cover:t.cover_xl||t.cover_big||t.cover_medium,year:(t.release_date||``).slice(0,4),url:t.link,src:`deezer`,fmt:t.record_type})));if(r.length)return Qr(n,r),r}catch{}return[]}async function ni(e,t){if(pr.source===`mock`)return await c(150),Gr(e);if(e.dz||e.am)return ti(e,t);let n=`ph17ad2:`+e.n,r=Zr(n);if(r&&r.length)return Xr(r);if(!Vr()&&!wr())try{let r=await $r(e,t);if(r.length<6&&!wr())try{r=Xr(r.concat(jr((await kr(e.ja||e.n,e.ja?`JP`:`FR`,t,e.n)).filter(t=>Wr(t.artistName,e)),0).map(t=>({...t,cc:e.ja?`JP`:`FR`}))))}catch{}if(r.length)return Qr(n,r),r}catch{Br()}let i=`ph17dd2:`+e.n,a=Zr(i);if(a&&a.length)return Xr(a);try{let t=await ei(e);if(t.length<6)try{let n=(await Fr(`artist:"`+e.n+`"`,60)).filter(t=>Wr(t.artist&&t.artist.name,e));t=Xr(t.concat(Ir(n,0).map(e=>({...e,preview:null}))))}catch{}if(t.length)return Qr(i,t),t}catch{}let o=`ph17as:`+e.n,s=Mr(o);if(s)return s;if(!Vr())try{let n=jr((await kr(e.ja||e.n,e.ja?`JP`:`FR`,t,e.n)).filter(t=>Wr(t.artistName,e)),0).slice(0,14);if(n.length)return Nr(o,n),n}catch{Br()}let l=`ph17dsa:`+e.n,u=Pr(l);if(u)return u;for(let t of[e.n,e.ja].filter(Boolean))try{let n=Ir((await Fr(`artist:"`+t+`"`,60)).filter(t=>Wr(t.artist&&t.artist.name,e)),0).slice(0,14);if(n.length){try{localStorage.setItem(l,JSON.stringify({at:Date.now(),albums:n}))}catch{}return n}}catch{}return[]}var ri=new Map;async function ii(e){let t=`vb9r:`+u(e);if(ri.has(t))return ri.get(t);try{let e=JSON.parse(localStorage.getItem(t)||`null`);if(e&&Date.now()-e.at<6048e5)return ri.set(t,e.v),e.v}catch{}let n=[];try{let t=await _r(`https://api.deezer.com/search/artist?q=`+encodeURIComponent(e)+`&limit=3&output=jsonp`),r=(t&&t.data||[]).find(t=>l(t.name)===l(e))||(t&&t.data||[])[0];if(r){let e=await _r(`https://api.deezer.com/artist/`+r.id+`/related?limit=12&output=jsonp`);n=(e&&e.data||[]).map(e=>e.name).filter(Boolean)}}catch{n=[]}ri.set(t,n);try{localStorage.setItem(t,JSON.stringify({at:Date.now(),v:n}))}catch{}return n}var ai=e=>String(e&&e.id||``).startsWith(`dz`)?`deezer`:`apple`,oi=e=>e?String(e).replace(/\/100x100bb\./,`/600x600bb.`):null,si=e=>u(String(e||``).replace(/\s*[([].*?[)\]]/g,``)),ci=(e,t)=>{let n=u(e),r=u(t);if(!n||!r)return!1;let i=String(t||``).split(/\s+|&| and | et /).map(u).filter(e=>e.length>=3);return n.includes(r)||r.includes(n)||i.some(e=>n.includes(e))};function li(e,t,n){let r=si(t);if(!r)return null;let i=null,a=0;for(let t of e){let e=si(n(t));if(!e)continue;let o=e===r?4:(e.startsWith(r)?3:e.includes(r)||r.includes(e)&&e.length>3?2:0)-(/deluxe|anniversary|expanded|edition|live/i.test(n(t))?.5:0);o>a&&(a=o,i=t)}return a>=2?i:null}var ui=e=>{let t=gr(e);return t?{...t,y0:e.y0||null,src:e.src||ai(e),sc:e.sc||null,appleId:e.appleId||null,dzId:e.dzId||null,cc:e.cc||null}:null};async function di(e,t,n,r){let i=`https://itunes.apple.com/search?term=`+encodeURIComponent(e)+`&media=music&entity=album&limit=15&country=`+t,a=await xr(()=>Dr(i),n,r||`alb`);return Array.isArray(a&&a.results)?a.results.filter(e=>e.collectionId&&e.collectionName):[]}async function fi(e,t){let n=`artist:"`+String(e).replace(/"/g,``)+`" album:"`+String(t).replace(/"/g,``)+`"`,r=await _r(`https://api.deezer.com/search/album?q=`+encodeURIComponent(n)+`&limit=10&output=jsonp`),i=r&&Array.isArray(r.data)?r.data:[];return i.length||(r=await _r(`https://api.deezer.com/search/album?q=`+encodeURIComponent(e+` `+t)+`&limit=10&output=jsonp`),i=r&&Array.isArray(r.data)?r.data:[]),i}var pi=new Map,mi=e=>`ph17f:`+u(e.a)+`|`+u(e.t);function hi(e){try{let t=JSON.parse(localStorage.getItem(mi(e))||`null`);return!!(t&&t.v&&Date.now()-t.at<864e6)}catch{return!1}}function gi(e,t=0){let n=mi(e);if(pi.has(n))return t<-1&&Tr(n,t),pi.get(n);try{let t=JSON.parse(localStorage.getItem(n)||`null`);if(t&&Date.now()-t.at<(t.v?10:2)*864e5&&!(t.v&&t.v.src===`deezer`&&!Vr()&&Date.now()-t.at>864e5)){let r=Promise.resolve(t.v?{...t.v,sc:e.sc,y0:e.y}:null);return pi.set(n,r),r}}catch{}let r=Sr>0,i=_i(e,t,n).then(i=>i||!r||Vr()?i:_i(e,t,n,!0)).then(e=>{try{localStorage.setItem(n,JSON.stringify({at:Date.now(),v:e}))}catch{}return e},()=>(pi.delete(n),null));return pi.set(n,i),i}async function _i(e,t,n,r=!1){let i=e.q||e.a+` `+e.t;if(pr.source===`mock`)return ui({id:`m`+f(i),t:e.t,a:e.a,cover:null,year:e.y,y0:e.y,src:`apple`,sc:e.sc});if(!Vr()&&(r||!wr()))try{let r=[[i,`FR`]];e.ja?r.push([e.ja+` `+e.t,`JP`]):r.push([i,`US`]);for(let[i,a]of r){let r=li((await di(i,a,t,n)).filter(t=>ci(t.artistName,e.a)||e.ja&&ci(t.artistName,e.ja)),e.t,e=>e.collectionName);if(r)return ui({id:String(r.collectionId),appleId:r.collectionId,t:e.t,a:e.a,cover:oi(r.artworkUrl100),year:e.y,y0:e.y,url:r.collectionViewUrl,genre:r.primaryGenreName,src:`apple`,sc:e.sc,cc:a})}}catch{Br()}try{let t=li((await fi(e.a,e.q&&e.q.replace(e.a,``).trim()||e.t)).filter(t=>ci(t.artist&&t.artist.name,e.a)||e.ja&&ci(t.artist&&t.artist.name,e.ja)),e.q&&e.q.replace(e.a,``).trim()||e.t,e=>e.title);if(t)return ui({id:`dz`+t.id,dzId:t.id,t:e.t,a:e.a,cover:t.cover_xl||t.cover_big||t.cover_medium,year:e.y,y0:e.y,url:t.link,src:`deezer`,sc:e.sc})}catch{}return null}var vi=new Map;function yi(e){let t=String(e.id||``),n=`ph17t:`+t;if(vi.has(n))return vi.get(n);try{let e=JSON.parse(localStorage.getItem(n)||`null`);if(e&&Date.now()-e.at<(t.startsWith(`dz`)?72e5:6048e5)&&e.v&&e.v.length){let t=Promise.resolve(e.v);return vi.set(n,t),t}}catch{}let r=xi(e).then(e=>{if(e.length)try{localStorage.setItem(n,JSON.stringify({at:Date.now(),v:e}))}catch{}else vi.delete(n);return e},e=>{throw vi.delete(n),e});return vi.set(n,r),r}var bi=e=>String(e||``).slice(0,120);async function xi(e){let t=String(e.id||``);if(pr.source===`mock`||t.startsWith(`m`))return Array.from({length:8},(t,n)=>({i:n,n:n+1,disc:1,t:(e.t||`Piste`)+` · `+(n+1),a:e.a,ms:18e4+n*2e4,src:null,id:`m`+n}));if(/^\d+$/.test(t)&&!Vr())try{let n=await xr(()=>Dr(`https://itunes.apple.com/lookup?id=`+t+`&entity=song&limit=200&country=`+(e.cc||`FR`)),-3,`trk`),r=(n&&n.results||[]).filter(e=>e.wrapperType===`track`&&e.kind===`song`);if(r.length)return r.sort((e,t)=>(e.discNumber||1)-(t.discNumber||1)||(e.trackNumber||0)-(t.trackNumber||0)).map((e,t)=>({i:t,n:e.trackNumber||t+1,disc:e.discNumber||1,t:bi(e.trackName),a:bi(e.artistName),ms:e.trackTimeMillis||0,src:hr(e.previewUrl),id:String(e.trackId),url:hr(e.trackViewUrl)}))}catch{Br()}let n=t.startsWith(`dz`)?t.slice(2):e.dzId||null;if(!n){let t=li((await fi(e.a,e.t)).filter(t=>ci(t.artist&&t.artist.name,e.a)),e.t,e=>e.title);if(!t)return[];n=String(t.id),e.dzId=t.id}let r=await _r(`https://api.deezer.com/album/`+n+`/tracks?limit=200&output=jsonp`);return(r&&r.data||[]).map((e,t)=>({i:t,n:e.track_position||t+1,disc:e.disk_number||1,pop:+e.rank||0,t:bi(e.title),a:bi(e.artist&&e.artist.name),ms:(e.duration||0)*1e3,src:hr(e.preview),id:`dzt`+e.id,url:hr(e.link)})).sort((e,t)=>e.disc-t.disc||e.n-t.n).map((e,t)=>({...e,i:t}))}async function Si(e){try{if(String(e.id).startsWith(`dzt`)){let t=await _r(`https://api.deezer.com/track/`+String(e.id).slice(3)+`?output=jsonp`);return t&&hr(t.preview)||null}}catch{}return null}function Ci(e){let t=`ph17t:`+String(e.id||``);vi.delete(t);try{localStorage.removeItem(t)}catch{}}async function wi(e){if(pr.source===`mock`)return[ui({id:`m1`,t:e,a:e,year:1980,src:`apple`})];if(!Vr())try{let t=await di(e,`FR`,-2);if(t.length)return t.slice(0,24).map(e=>ui({id:String(e.collectionId),appleId:e.collectionId,t:String(e.collectionName).replace(/\s+-\s+(Single|EP)$/i,``),a:e.artistName,cover:oi(e.artworkUrl100),year:(e.releaseDate||``).slice(0,4),url:e.collectionViewUrl,genre:e.primaryGenreName,src:`apple`})).filter(Boolean)}catch{Br()}let t=await _r(`https://api.deezer.com/search/album?q=`+encodeURIComponent(e)+`&limit=24&output=jsonp`);return(t&&t.data||[]).map(e=>ui({id:`dz`+e.id,dzId:e.id,t:e.title,a:e.artist&&e.artist.name,cover:e.cover_xl||e.cover_big,year:null,url:e.link,src:`deezer`})).filter(Boolean)}function Ti(e){let t=[],n=65,r=()=>String.fromCharCode(n++);return[...new Set(e.map(e=>e.disc))].forEach(n=>{let i=e.filter(e=>e.disc===n);if(i.length<3){t.push({l:r(),idx:i.map(e=>e.i)});return}let a=i.map(e=>e.ms||24e4),o=a.reduce((e,t)=>e+t,0),s=0,c=1,l=1/0;for(let e=1;e<i.length;e++){s+=a[e-1];let t=Math.abs(s-o/2);t<l&&(l=t,c=e)}t.push({l:r(),idx:i.slice(0,c).map(e=>e.i)},{l:r(),idx:i.slice(c).map(e=>e.i)})}),t}var Ei=`data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=`;function Di(){let e=new Audio;e.preload=`auto`,e.setAttribute(`playsinline`,``),e.playsInline=!0;let t=()=>!!e.src&&e.src!==Ei,n=null,r=!1;return e.addEventListener(`ended`,()=>{t()&&n?.ended()}),e.addEventListener(`loadedmetadata`,()=>{t()&&n?.meta()}),e.addEventListener(`pause`,()=>{t()&&!e.ended&&n?.paused()}),e.addEventListener(`play`,()=>{t()&&n?.resumed()}),e.addEventListener(`playing`,()=>{t()&&n?.playing()}),e.addEventListener(`error`,()=>{t()&&n?.error()}),e.addEventListener(`timeupdate`,()=>n?.time()),{kind:`preview`,full:!1,load(t,n){e.src=(t.src||``)+(n&&n>0?`#t=`+n.toFixed(1):``)},play(){return e.play()},retry(){return e.load(),e.play()},pause(){e.pause()},seek(t){try{e.currentTime=Math.max(0,t)}catch{}},get t(){return e.currentTime||0},get d(){return isFinite(e.duration)&&e.duration>0?e.duration:30},isLoaded(n){return t()&&!!n&&e.src.split(`#`)[0]===n.src},unlock(){try{let e=navigator;e.audioSession&&(e.audioSession.type=`playback`)}catch{}if(!r&&(r=!0,!e.src||e.src===location.href)){e.src=Ei;let t=e.play();t&&t.then(()=>{e.src===Ei&&e.pause()}).catch(()=>{})}},bind(e){n=e}}}var Oi=1e3,ki=2e3,Ai=1500,G={al:null,tracks:[],sides:[],side:0,i:-1,state:`empty`,queue:[],ctx:null,msg:``,started:!1,pendingSeek:null},ji={},Mi=(e,t)=>((ji[e]=ji[e]||new Set).add(t),()=>ji[e].delete(t)),Ni=(e,t)=>(ji[e]||[]).forEach(e=>{try{e(t)}catch(e){console.error(e)}});function Pi(e,t){G.state=e,t!=null&&(G.msg=t),Ni(`state`,e),Na(),Ui()}var K=Di(),Fi=()=>({kind:K.kind,full:K.full}),Ii=e=>G.sides.findIndex(t=>t.idx.includes(e)),Li=e=>!!(G.tracks[e]&&G.tracks[e].src),Ri=()=>G.tracks[G.i]||null,zi=e=>{let t=G.sides[e];return t?t.idx.find(Li)??-1:-1},Bi=null,Vi=null;function Hi(){if(K.unlock(),Bi)Bi.state!==`running`&&Bi.resume().catch(()=>{});else try{Bi=new(window.AudioContext||window.webkitAudioContext);let e=Bi.sampleRate*4,t=Bi.createBuffer(1,e,Bi.sampleRate),n=t.getChannelData(0),r=0;for(let t=0;t<e;t++)r=r*.55+(Math.random()*2-1)*.45,n[t]=r*.012+(Math.random()<22e-5?(Math.random()*2-1)*.22:0);let i=Bi.createBufferSource();i.buffer=t,i.loop=!0,Vi=Bi.createGain(),Vi.gain.value=0,i.connect(Vi).connect(Bi.destination),i.start()}catch{Bi=null}}typeof document<`u`&&document.addEventListener(`pointerdown`,Hi,{once:!0,capture:!0});function Ui(){Bi&&Vi&&Vi.gain.setTargetAtTime(G.state===`playing`&&F.crackle?.07:0,Bi.currentTime,.4)}function Wi(e){F.crackle=!!e,Ui()}function Gi(e){let t=e.map((e,t)=>t).filter(Li),n=t.some(t=>e[t].pop)?t.sort((t,n)=>(e[n].pop||0)-(e[t].pop||0)).slice(0,3):t.slice(0,8);return n[Math.floor(Math.random()*n.length)]}var Ki=()=>G.ctx?.kind===`radio`;function qi(e,t=!1){t&&(G.queue=[]),G.queue.push(...e),Ni(`queue`),ka()}var Ji=0,Yi=0,Xi=()=>Ji,Zi=e=>{Ji=e},Qi=0;async function $i(e,t={}){let n=++Qi;K.pause(),clearTimeout(ea),va=!1,G.al=e,G.tracks=[],G.sides=[],G.side=0,G.i=-1,G.started=!1,G.pendingSeek=null,t.queue&&(G.queue=t.queue.slice()),t.ctx!==void 0&&(G.ctx=t.ctx),Pi(`loading`,``),Ni(`load`,e);let r=[];try{r=await yi(e)}catch{r=[]}if(n!==Qi||(G.tracks=r,G.sides=Ti(r),Ki()&&!r.some(e=>e.src)&&Yi++<4&&ga()))return!1;if(Yi=0,!r.length)return Pi(`ready`,k(`Liste des pistes introuvable pour ce disque.`)),Ni(`load`,e),!1;if(!r.some(e=>e.src))return Pi(`ready`,k(`Aucun extrait disponible pour ce disque.`)),Ni(`load`,e),!1;let i=t.at;return i&&G.tracks[i.i]?(G.i=i.i,G.side=Math.max(0,Ii(i.i)),G.pendingSeek=i.t||0,G.started=!t.autoplay):Ki()?(G.i=Gi(r),G.side=Math.max(0,Ii(G.i))):(G.side=0,G.i=zi(0)),Pi(i?`paused`:`ready`,``),Ni(`load`,e),Ni(`track`,Ri()),t.autoplay&&ta(!0),!0}var ea;function ta(e){if(!G.al||!G.tracks.length)return;if(Hi(),(G.i<0||!Li(G.i))&&(G.i=zi(G.side)),G.i<0){let e=G.sides.findIndex((e,t)=>zi(t)>=0);if(e<0)return;G.side=e,G.i=zi(e)}if(e){na(G.i,G.pendingSeek);return}clearTimeout(ea),Pi(`starting`,``);let t=G.i,n=G.pendingSeek,r=G.al;ea=setTimeout(()=>{G.al===r&&G.state===`starting`&&na(t,n)},ki)}function na(e,t){let n=G.tracks[e];if(!n)return;clearTimeout(ea),va=!1,G.i=e,G.side=Math.max(0,Ii(e)),G.pendingSeek=t||null,Oa=null,sa=!1,K.load(n,t||0),ca();let r=K.play();r&&r.catch&&r.catch(e=>{e&&e.name===`NotAllowedError`&&Pi(`paused`,k(`Touche lecture pour lancer le son.`))}),!G.started&&G.al&&(G.started=!0,qt(G.al,{y:G.al.y0||G.al.year,c:G.al.cc2||null,sc:G.al.sc||null,g:G.al.genre||null}),Me(G.al)),Pi(`playing`,``),Ni(`track`,n),ka()}var ra=5e3,ia,aa=0,oa=!1,sa=!1;function ca(){clearTimeout(ia),oa=!1;let e=++aa;ia=setTimeout(()=>la(e,1),ra)}function la(e,t){if(e!==aa||oa||G.state!==`playing`)return;if(t===1){let t=K.retry();t&&t.catch&&t.catch(()=>{}),ia=setTimeout(()=>la(e,2),ra);return}let n=G.pendingSeek??Oa??(K.t>0?K.t:null);K.pause(),sa=!0,G.pendingSeek=n,Oa=null;let r=k(`Le son ne démarre pas (réseau ?). Touche lecture pour réessayer.`);Pi(`paused`,r),Ni(`error`,r),ka()}function ua(){if(G.al){if(G.state===`starting`||G.state===`flip`)clearTimeout(ea),va=!1,Pi(`ready`,``);else if(G.state===`playing`)K.pause(),Pi(`paused`),ka();else if(G.state===`end`)G.side=0,G.i=zi(0),ta();else if(G.state===`ready`)ta();else if(G.state===`paused`&&!G.started)ta();else if(Hi(),K.isLoaded(G.tracks[G.i])&&!sa){ca();let e=K.play();e&&e.catch&&e.catch(()=>{}),Pi(`playing`,``)}else na(G.i<0?zi(G.side):G.i,G.pendingSeek)}}function da(e){Li(e)&&(Hi(),fa(e))}function fa(e){G.state===`flip`?(G.i=e,G.pendingSeek=0,Ni(`track`,Ri()),ka()):na(e,0)}function pa(){if(Ki()){if(Hi(),ga())return;let e=G.tracks.map((e,t)=>t).filter(e=>e!==G.i&&Li(e));if(e.length){Ni(`queue`),na(e[Math.floor(Math.random()*e.length)],0);return}K.pause(),Pi(`end`,k(`Je cherche l'artiste suivant…`));return}let e=G.sides[G.side];if(!e)return;let t=e.idx.indexOf(G.i),n=e.idx.slice(t+1).filter(Li);n.length?fa(n[0]):G.state!==`flip`&&ha()}function ma(){if(G.state!==`flip`&&K.t>4){K.seek(0);return}let e=G.sides[G.side];if(!e)return;let t=e.idx.indexOf(G.i),n=e.idx.slice(0,Math.max(0,t)).filter(Li);n.length?fa(n[n.length-1]):K.seek(0)}function ha(){K.pause();let e=G.sides.findIndex((e,t)=>t>G.side&&zi(t)>=0);e>=0?xa(e):ga()||(Pi(`end`,k(`Fin du disque`)),_n())}function ga(){let e=G.queue.shift();return e?(Ni(`advance`,e),$i(e,{autoplay:!0}),!0):!1}function _a(){G.queue.length&&(Hi(),ga())}var va=!1,ya={seen:()=>!0},ba=()=>!(typeof document<`u`&&document.hidden)&&ya.seen();function xa(e){let t=G.al,n=G.state===`playing`||G.state===`paused`||G.state===`starting`;clearTimeout(ea),K.pause(),G.side=e,G.i=zi(e),ba()?(G.pendingSeek=0,va=!0,Pi(`flip`,k(`Je retourne le disque · face {0}`,{0:G.sides[e].l})),Ni(`track`,Ri()),ka(),ea=setTimeout(()=>{Ni(`flip`,e),ea=setTimeout(()=>{G.al===t&&G.state===`flip`&&ta()},Ai)},n?800:0)):na(G.i,0)}function Sa(e){(e!==G.side||G.state!==`playing`&&G.state!==`flip`)&&(zi(e)<0||(Hi(),xa(e)))}function Ca(e){K.seek(e*K.d)}function wa(e){K.seek(K.t+e)}var Ta=()=>G.pendingSeek!=null&&!K.isLoaded(Ri())?{t:G.pendingSeek,d:K.d}:{t:K.t,d:K.d},Ea=0,Da=0,Oa=null;K.bind({ended(){G.state===`playing`&&(Ji&&Date.now()>=Ji?(Ji=0,sa=!0,G.pendingSeek=null,Pi(`paused`,k(`Minuteur terminé. Bonne nuit !`)),ka()):pa())},meta(){G.pendingSeek&&(K.t<G.pendingSeek-1.5&&K.seek(G.pendingSeek),Oa=G.pendingSeek,G.pendingSeek=null)},paused(){G.state===`playing`&&(Pi(`paused`),ka())},resumed(){(G.state===`paused`||G.state===`ready`)&&Pi(`playing`)},playing(){Ea=0,oa=!0,clearTimeout(ia),Oa!=null&&(K.t<Oa-1.5&&K.seek(Oa),Oa=null)},async error(){if(!G.al)return;let e=Ri();if(e){if(Ea<1){Ea++;let t=await Si(e);if(t){e.src=t,na(G.i,0);return}Ci(G.al)}Ea=0,Ni(`error`,k(`Extrait indisponible`)),pa()}},time(){Ni(`time`,Ta());let e=Date.now();e-Da>=2e3&&(Da=e,ka(),Pa())}}),typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{document.hidden&&(va?na(G.i,0):ka())}),typeof window<`u`&&window.addEventListener(`pagehide`,()=>ka());function ka(){if(!G.al||G.i<0)return;let e=G.pendingSeek==null?Oa!=null&&K.t<Oa-1.5?Oa:K.t:G.pendingSeek,t=G.pendingSeek==null&&K.isLoaded(Ri())?Math.round(K.d*10)/10:void 0;gn({al:{...Oe(G.al),dzId:G.al.dzId||null,appleId:G.al.appleId||null,cc:G.al.cc||null},i:G.i,t:Math.round(e*10)/10,d:t,side:G.side,ctx:G.ctx||null,queue:G.queue.map(e=>Oe(e))})}async function Aa(){let e=hn();if(!e||!e.al)return!1;let t=e.d&&(e.t||0)>=e.d-1?0:Math.max(0,e.t||0);return $i(e.al,{at:{i:e.i,t},ctx:e.ctx||null,queue:e.queue||[]})}var ja=typeof navigator<`u`&&`mediaSession`in navigator?navigator.mediaSession:null;if(ja){let e=(e,t)=>{try{ja.setActionHandler(e,t)}catch{}};e(`play`,()=>ua()),e(`pause`,()=>{(G.state===`playing`||G.state===`flip`)&&ua()}),e(`nexttrack`,()=>pa()),e(`previoustrack`,()=>ma()),e(`seekbackward`,e=>wa(-(e&&e.seekOffset||15))),e(`seekforward`,e=>wa(e&&e.seekOffset||15)),e(`seekto`,e=>{e&&e.seekTime!=null&&K.seek(e.seekTime)})}var Ma=``;function Na(){if(!ja)return;try{ja.playbackState=G.state===`playing`||G.state===`flip`?`playing`:G.al?`paused`:`none`}catch{}let e=Ri();if(!G.al||!e)return;let t=G.al.id+`:`+e.i;if(t!==Ma){Ma=t;try{let t=G.al.cover?[{src:G.al.cover.replace(/\/\d+x\d+bb\./,`/600x600bb.`),sizes:`600x600`,type:`image/jpeg`}]:[];ja.metadata=new MediaMetadata({title:e.t,artist:e.a||G.al.a,album:G.al.t+` · Face `+(G.sides[G.side]?G.sides[G.side].l:`A`),artwork:t})}catch{}}}function Pa(){if(ja&&ja.setPositionState)try{let{t:e,d:t}=Ta();t>0&&e<=t&&ja.setPositionState({duration:t,position:e,playbackRate:1})}catch{}}var Fa=e=>e&&(e.src||ai(e))===`deezer`?`Deezer`:`Apple Music`,Ia=e=>e,La=[Ia({id:`jazz`,catalogue:{nom:`Jazz`,sous:`Be-bop, cool, modal`,teinte:32},artistes:`
Miles Davis|567|US|3|nm
John Coltrane|56|US|3|mi
Bill Evans|56|US|3|nmi
Thelonious Monk|56|US|3|i
Charles Mingus|56|US|3|g
Dave Brubeck|56|US|3|n
Art Blakey|56|US|2|g
Herbie Hancock|67|US|3|g
Wayne Shorter|6|US|2|i
Ornette Coleman|56|US|2|i
Stan Getz|56|US|3|n
Sonny Rollins|56|US|2|g
Chet Baker|5|US|2|nm
Cannonball Adderley|56|US|2|g
Horace Silver|56|US|2|g
Lee Morgan|6|US|2|g
Wes Montgomery|6|US|2|n
Nina Simone|6|US|3|m
Ella Fitzgerald|5|US|3|n
Billie Holiday|5|US|3|m
Louis Armstrong|5|US|3|g
Duke Ellington|5|US|3|g
Count Basie|5|US|2|g
Oscar Peterson|56|CA|2|g
Dexter Gordon|6|US|2|n
Pharoah Sanders|67|US|2|i
Alice Coltrane|7|US|1|i
Sun Ra|67|US|1|i
Eric Dolphy|6|US|1|i
Jimmy Smith|6|US|2|g
Grant Green|6|US|1|g
Joe Henderson|6|US|1|n
Hank Mobley|56|US|1|g
Yusef Lateef|6|US|1|i
Roy Ayers|7|US|2|g
Weather Report|7|US|2|i
Pat Metheny|78|US|2|i
Keith Jarrett|7|US|2|i
Django Reinhardt|5|FR|2|g
Stéphane Grappelli|567|FR|2|n
Michel Petrucciani|89|FR|2|n
Tomasz Stańko|6|PL|1|m
Tubby Hayes|6|UK|1|g
Courtney Pine|89|UK|2|g
`}),Ia({id:`citypop`,catalogue:{nom:`City Pop / J-Fusion`,sous:`Tokyo, nuit et néons`,teinte:340},scene:{nom:`City Pop`,lieu:`Tokyo`,pays:`JP`,ll:[139.69,35.69],annees:`1975 – 1989`,acc:`#ff6b9d`,photo:`tokyo`,ja:!0,histoire:[`Né au milieu des années 70 autour de Sugar Babe et de Haruomi Hosono, le city pop mêle soft rock, funk et jazz-fusion américains à la mélodie japonaise.`,`Il devient la bande-son du Tokyo de la bulle économique : baladeurs, autoroutes de nuit, tours de verre.`,`Oublié dans les années 90, il renaît en ligne dans les années 2010, porté par « Plastic Love » de Mariya Takeuchi.`],selection:[[`Sugar Babe`,`Songs`,1975,`シュガー・ベイブ`],[`Haruomi Hosono`,`Tropical Dandy`,1975,`細野晴臣`],[`Minako Yoshida`,`Flapper`,1976,`吉田美奈子`],[`Taeko Onuki`,`Sunshower`,1977,`大貫妙子`],[`Tatsuro Yamashita`,`Spacy`,1977,`山下達郎`],[`Yumi Matsutoya`,`Surf & Snow`,1980,`松任谷由実`],[`Miki Matsubara`,`Pocket Park`,1980,`松原みき`],[`Eiichi Ohtaki`,`A Long Vacation`,1981,`大滝詠一`],[`Masayoshi Takanaka`,`The Rainbow Goblins`,1981,`高中正義`],[`Tatsuro Yamashita`,`For You`,1982,`山下達郎`],[`Hiroshi Sato`,`Awakening`,1982,`佐藤博`],[`Takako Mamiya`,`Love Trip`,1982,`間宮貴子`],[`Anri`,`Timely!!`,1983,`杏里`],[`Tomoko Aran`,`Fuyü-Kükan`,1983,`亜蘭知子`],[`Kiyotaka Sugiyama & Omega Tribe`,`Aqua City`,1983,`杉山清貴&オメガトライブ`],[`Mariya Takeuchi`,`Variety`,1984,`竹内まりや`],[`Toshiki Kadomatsu`,`After 5 Clash`,1984,`角松敏生`],[`Junko Ohashi`,`Magical`,1984,`大橋純子`],[`Momoko Kikuchi`,`Adventure`,1986,`菊池桃子`]]},artistes:`
Tatsuro Yamashita|78|JP|3|gn|山下達郎
Mariya Takeuchi|8|JP|3|n|竹内まりや
Toshiki Kadomatsu|8|JP|2|g|角松敏生
Junko Ohashi|78|JP|2|g|大橋純子
Taeko Onuki|78|JP|2|n|大貫妙子
Meiko Nakahara|8|JP|1|g|中原めいこ
Miki Matsubara|8|JP|2|g|松原みき
Anri|8|JP|2|g|杏里
Minako Yoshida|78|JP|2|n|吉田美奈子
Momoko Kikuchi|8|JP|1|n|菊池桃子
Haruomi Hosono|78|JP|2|ni|細野晴臣
Kiyotaka Sugiyama|8|JP|1|n|杉山清貴
Omega Tribe|8|JP|1|g|オメガトライブ
Hiroshi Sato|8|JP|1|n|佐藤博
Masayoshi Takanaka|78|JP|2|gi|高中正義
Yumi Matsutoya|78|JP|3|nm|松任谷由実
Eiichi Ohtaki|78|JP|3|ng|大滝詠一
Tomoko Aran|8|JP|1|n
Junko Yagami|78|JP|1|g|八神純子
Kingo Hamada|8|JP|1|g|濱田金吾
Hitomi Tohyama|8|JP|1|n|当山ひとみ
Makoto Matsushita|8|JP|1|n|松下誠
Yurie Kokubu|8|JP|1|ng|国分友里恵
EPO|8|JP|2|g
Piper|8|JP|1|gi|パイパー
Yasuha|8|JP|1|ng|泰葉
Rajie|7|JP|1|n|ラジ
Kaoru Akimoto|8|JP|1|n|秋元薫
Takako Mamiya|8|JP|1|n|間宮貴子
Sugar Babe|7|JP|2|g|シュガー・ベイブ
`}),Ia({id:`soul`,catalogue:{nom:`Soul / R&B`,sous:`Voix, cuivres, velours`,teinte:14},artistes:`
Aretha Franklin|67|US|3|gm
Otis Redding|6|US|3|mg
Sam Cooke|56|US|3|n
Ray Charles|56|US|3|g
Marvin Gaye|67|US|3|nm
Stevie Wonder|78|US|3|g
Al Green|7|US|3|n
Curtis Mayfield|7|US|3|g
Bill Withers|7|US|3|nm
Isaac Hayes|67|US|2|n
Barry White|7|US|2|n
Donny Hathaway|7|US|2|nm
Minnie Riperton|7|US|2|n
Gladys Knight & The Pips|67|US|2|g
The Temptations|6|US|2|g
The Supremes|6|US|2|g
Smokey Robinson|6|US|2|n
Wilson Pickett|6|US|2|g
Solomon Burke|6|US|1|m
Etta James|56|US|2|m
Dusty Springfield|6|UK|2|n
Amy Winehouse|0|UK|3|m
Sade|8|UK|3|n
Prince|8|US|3|g
D'Angelo|9|US|2|n
Erykah Badu|9|US|2|n
Lauryn Hill|9|US|3|g
Maxwell|9|US|2|n
Aaliyah|9|US|3|g
TLC|9|US|2|g
Whitney Houston|8|US|3|g
Anita Baker|8|US|2|n
Alicia Keys|0|US|3|n
Beyoncé|0|US|3|g
Usher|0|US|3|g
Mary J. Blige|9|US|2|m
Jill Scott|0|US|1|n
Bobby Womack|7|US|1|m
Bettye LaVette|6|US|1|m
Syl Johnson|7|US|1|g
Lee Fields|0|US|1|g
Sharon Jones & The Dap-Kings|0|US|1|g
Terry Callier|7|US|1|n
Marlena Shaw|6|US|1|n
Shuggie Otis|7|US|1|n
Betty Wright|7|US|1|g
Gil Scott-Heron|7|US|2|m
Labi Siffre|7|UK|1|n
`}),Ia({id:`hiphop`,catalogue:{nom:`Hip-Hop / Rap`,sous:`Boucles et rimes`,teinte:48},artistes:`
Wu-Tang Clan|9|US|3|g
Nas|9|US|3|m
A Tribe Called Quest|9|US|3|ng
The Notorious B.I.G.|9|US|3|g
2Pac|9|US|3|m
De La Soul|89|US|2|g
Public Enemy|89|US|3|g
N.W.A|8|US|3|g
Run-DMC|8|US|3|g
Beastie Boys|89|US|3|g
Eric B. & Rakim|8|US|2|g
Dr. Dre|9|US|3|g
Snoop Dogg|9|US|3|g
Mobb Deep|9|US|2|m
Gang Starr|9|US|2|n
Pete Rock & C.L. Smooth|9|US|2|n
Souls of Mischief|9|US|1|g
The Pharcyde|9|US|1|g
MF DOOM|0|UK|2|i
J Dilla|0|US|2|ni
Nujabes|0|JP|2|ni
Jay-Z|90|US|3|g
Kanye West|0|US|3|g
OutKast|90|US|3|g
Eminem|0|US|3|g
50 Cent|0|US|3|g
Missy Elliott|90|US|2|g
Common|90|US|2|n
Mos Def|90|US|2|n
Talib Kweli|0|US|1|n
The Roots|90|US|2|n
Jurassic 5|90|US|1|g
Cypress Hill|9|US|2|g
IAM|9|FR|2|m
Suprême NTM|9|FR|2|g
MC Solaar|9|FR|3|n
Oxmo Puccino|0|FR|2|nm
Booba|0|FR|2|g
Grandmaster Flash & The Furious Five|8|US|2|g
Slick Rick|8|US|2|n
LL Cool J|8|US|2|g
Big Daddy Kane|8|US|1|g
Slum Village|90|US|1|n
Little Brother|0|US|1|n
Madlib|0|US|2|ni
`}),Ia({id:`rock`,catalogue:{nom:`Rock`,sous:`Guitares, de 60 à 2000`,teinte:8},artistes:`
The Beatles|6|UK|3|g
The Rolling Stones|67|UK|3|g
The Doors|6|US|2|m
Jimi Hendrix|6|US|3|g
The Kinks|6|UK|2|g
The Who|67|UK|3|g
Led Zeppelin|7|UK|3|g
Pink Floyd|67|UK|3|nmi
Queen|78|UK|3|g
David Bowie|78|UK|3|n
Fleetwood Mac|7|UK|3|n
Deep Purple|7|UK|2|g
The Velvet Underground|6|US|2|m
The Stooges|7|US|2|g
MC5|67|US|1|g
Television|7|US|1|g
Talking Heads|8|US|3|g
Radiohead|90|UK|3|m
Nirvana|9|US|3|m
Pearl Jam|9|US|2|m
Oasis|9|UK|3|g
Blur|9|UK|2|g
The Smashing Pumpkins|9|US|2|m
Pixies|89|US|2|g
Sonic Youth|89|US|2|i
My Bloody Valentine|9|IE|2|n
Slowdive|9|UK|1|nm
Cocteau Twins|8|UK|1|n
Joy Division|78|UK|2|m
The Cure|8|UK|3|m
The Smiths|8|UK|3|m
R.E.M.|89|US|2|n
U2|8|IE|3|g
Bruce Springsteen|78|US|3|g
Dire Straits|78|UK|2|n
The Police|8|UK|2|g
The Strokes|0|US|2|g
Arctic Monkeys|0|UK|3|g
Interpol|0|US|2|m
Kings of Leon|0|US|2|g
The White Stripes|0|US|3|g
Muse|0|UK|2|g
Can|7|DE|2|i
Neu!|7|DE|1|i
Flower Travellin' Band|7|JP|1|g
Les Rita Mitsouko|8|FR|2|g
Téléphone|78|FR|2|g
Noir Désir|9|FR|2|m
Indochine|8|FR|2|g
Phoenix|0|FR|2|g
Magma|7|FR|1|i
`}),Ia({id:`electro`,catalogue:{nom:`Électronique`,sous:`Synthés et machines`,teinte:200},artistes:`
Kraftwerk|7|DE|3|i
Aphex Twin|9|UK|2|i
Boards of Canada|90|UK|2|ni
Brian Eno|789|UK|3|ni
Autechre|9|UK|1|i
The Orb|9|UK|1|n
Orbital|9|UK|2|g
Underworld|9|UK|2|g
The Prodigy|9|UK|2|g
The Chemical Brothers|90|UK|3|g
Massive Attack|9|UK|3|nm
Portishead|9|UK|3|nm
Moby|9|US|2|n
Plastikman|9|CA|1|i
Jeff Mills|9|US|1|gi
Derrick May|89|US|1|g
Carl Craig|9|US|1|g
Frankie Knuckles|8|US|1|g
Depeche Mode|8|UK|3|m
New Order|8|UK|3|g
Yellow Magic Orchestra|78|JP|2|g
Tangerine Dream|7|DE|2|i
Vangelis|78|GR|2|i
Cluster|7|DE|1|i
Harmonia|7|DE|1|ni
Basement Jaxx|90|UK|1|g
Fatboy Slim|9|UK|2|g
Röyksopp|0|NO|2|n
Four Tet|0|UK|2|ni
Burial|0|UK|2|mn
Bonobo|0|UK|2|n
Jon Hopkins|0|UK|1|ni
Squarepusher|9|UK|1|i
Stereolab|9|UK|1|n
Delia Derbyshire|6|UK|1|i
Susumu Yokota|90|JP|1|ni
`}),Ia({id:`blues`,catalogue:{nom:`Blues`,sous:`Racines et douze mesures`,teinte:220},artistes:`
Muddy Waters|5|US|3|m
Howlin' Wolf|5|US|3|g
B.B. King|56|US|3|m
John Lee Hooker|5|US|3|m
Lead Belly|5|US|2|m
Willie Dixon|5|US|2|g
Robert Johnson|5|US|2|m
Elmore James|5|US|2|g
Albert King|67|US|2|m
Freddie King|6|US|2|g
Buddy Guy|6|US|2|g
Bobby Bland|6|US|2|n
Lightnin' Hopkins|5|US|2|m
Sonny Boy Williamson II|5|US|2|g
Junior Wells|6|US|1|g
Little Walter|5|US|2|g
Otis Rush|6|US|1|m
Magic Sam|6|US|1|m
T-Bone Walker|5|US|2|n
Jimmy Reed|5|US|2|g
Big Mama Thornton|5|US|1|m
Koko Taylor|6|US|1|g
Stevie Ray Vaughan|8|US|3|g
John Mayall|6|UK|2|g
Peter Green|6|UK|2|m
Eric Clapton|67|UK|3|n
Rory Gallagher|7|IE|2|g
Gary Moore|8|UK|2|m
Joe Bonamassa|0|US|2|g
Taj Mahal|67|US|2|g
Junior Kimbrough|9|US|1|m
R.L. Burnside|9|US|1|g
The Black Keys|0|US|2|g
Skip James|5|US|1|m
Mississippi John Hurt|5|US|1|n
`}),Ia({id:`funk`,catalogue:{nom:`Funk`,sous:`Basse, groove, cuivres`,teinte:285},artistes:`
James Brown|67|US|3|g
Parliament|7|US|2|g
Funkadelic|7|US|2|g
Sly & The Family Stone|67|US|3|g
Earth, Wind & Fire|7|US|3|g
Kool & The Gang|7|US|2|g
Chic|78|US|3|g
Cameo|8|US|2|g
The Meters|67|US|2|g
Bootsy Collins|7|US|2|g
Rick James|8|US|2|g
Tower of Power|7|US|2|g
Average White Band|7|UK|2|g
Ohio Players|7|US|2|g
The Brothers Johnson|7|US|1|g
The Isley Brothers|67|US|2|g
Lakeside|8|US|1|g
Zapp|8|US|2|g
Slave|7|US|1|g
Con Funk Shun|7|US|1|g
Cymande|7|UK|1|g
The J.B.'s|7|US|1|g
Maceo Parker|79|US|1|g
Graham Central Station|7|US|1|g
Betty Davis|7|US|1|g
Lyn Collins|7|US|1|g
Incredible Bongo Band|7|US|1|g
Herbie Hancock & The Headhunters|7|US|2|gi
`}),Ia({id:`reggae`,catalogue:{nom:`Reggae`,sous:`Roots, dub, Kingston`,teinte:130},scene:{nom:`Reggae & dub`,lieu:`Kingston`,pays:`JM`,ll:[-76.79,17.99],annees:`1972 – 1982`,acc:`#ffc300`,photo:`turntable`,histoire:[`Après le ska et le rocksteady, Kingston ralentit le tempo vers 1968 : le reggae naît, porté par les sound systems et la foi rastafari.`,`Bob Marley & The Wailers le font connaître dans le monde avec « Catch a Fire » (1973).`,`Dans leurs studios, King Tubby et Lee « Scratch » Perry inventent le dub : la console de mixage devient un instrument.`],selection:[[`Jimmy Cliff`,`The Harder They Come`,1972],[`Toots & The Maytals`,`Funky Kingston`,1973],[`Bob Marley & The Wailers`,`Catch a Fire`,1973],[`The Wailers`,`Burnin'`,1973],[`King Tubby`,`Dub from the Roots`,1974],[`Burning Spear`,`Marcus Garvey`,1975],[`Augustus Pablo`,`King Tubbys Meets Rockers Uptown`,1976],[`Peter Tosh`,`Legalize It`,1976],[`The Upsetters`,`Super Ape`,1976],[`Max Romeo & The Upsetters`,`War Ina Babylon`,1976],[`Bob Marley & The Wailers`,`Exodus`,1977],[`Culture`,`Two Sevens Clash`,1977],[`The Congos`,`Heart of the Congos`,1977],[`Junior Murvin`,`Police and Thieves`,1977],[`Black Uhuru`,`Red`,1981],[`Gregory Isaacs`,`Night Nurse`,1982],[`Chronixx`,`Chronology`,2017]]},artistes:`
Bob Marley & The Wailers|7|JM|3|gn
Peter Tosh|7|JM|2|g
Burning Spear|7|JM|2|m
Toots & The Maytals|67|JM|2|g
Jimmy Cliff|67|JM|2|g
Black Uhuru|8|JM|1|g
Lee "Scratch" Perry|7|JM|2|ni
King Tubby|7|JM|1|ni
Augustus Pablo|7|JM|1|ni
Dennis Brown|7|JM|2|n
Gregory Isaacs|78|JM|2|n
The Skatalites|6|JM|2|g
Desmond Dekker|6|JM|1|g
Bunny Wailer|7|JM|2|n
Third World|7|JM|1|g
Steel Pulse|78|UK|2|g
Aswad|78|UK|1|g
UB40|8|UK|2|g
Linton Kwesi Johnson|7|UK|1|m
Alpha Blondy|8|CI|1|g
Lucky Dube|9|ZA|2|g
Yellowman|8|JM|1|g
Culture|7|JM|1|n
The Heptones|67|JM|1|n
Max Romeo|7|JM|1|g
Sly & Robbie|8|JM|1|g
Barrington Levy|8|JM|1|g
Sugar Minott|8|JM|1|n
Israel Vibration|78|JM|1|n
Dawn Penn|9|JM|1|n
The Congos|7|JM|2|n
Junior Murvin|7|JM|1|n
Horace Andy|78|JM|2|n
Johnny Clarke|7|JM|1|n
The Abyssinians|7|JM|2|m
Ken Boothe|67|JM|1|n
Alton Ellis|67|JM|2|n
John Holt|67|JM|1|n
The Mighty Diamonds|7|JM|1|n
Prince Far I|7|JM|1|m
U-Roy|7|JM|2|g
Big Youth|7|JM|1|g
I-Roy|7|JM|1|g
Mad Professor|8|UK|1|ni
Keith Hudson|7|JM|1|m
Yabby You|7|JM|1|m
Freddie McGregor|8|JM|1|n
Marcia Griffiths|7|JM|1|n
Twinkle Brothers|7|JM|1|n
Ijahman Levi|7|JM|1|n
Don Carlos|8|JM|1|n
`}),Ia({id:`chanson`,catalogue:{nom:`Chanson française`,sous:`Textes et velours`,teinte:175},artistes:`
Édith Piaf|5|FR|3|m
Yves Montand|5|FR|2|g
Charles Aznavour|56|FR|3|m
Georges Brassens|56|FR|3|n
Juliette Gréco|5|FR|2|n
Boris Vian|5|FR|1|g
Serge Gainsbourg|67|FR|3|nm
Jacques Brel|56|BE|3|m
Françoise Hardy|6|FR|3|nm
Barbara|6|FR|2|m
Léo Ferré|56|FR|2|m
Jean-Jacques Goldman|8|FR|3|g
Francis Cabrel|8|FR|3|n
Alain Bashung|89|FR|2|m
Renaud|8|FR|3|g
Daniel Balavoine|78|FR|2|g
Michel Polnareff|67|FR|2|g
Claude François|67|FR|2|g
Michel Berger|78|FR|2|n
France Gall|67|FR|2|g
Jacques Dutronc|67|FR|2|g
Nino Ferrer|67|FR|1|g
Bernard Lavilliers|78|FR|1|m
Jane Birkin|678|FR|2|nm
Brigitte Fontaine|67|FR|1|i
Henri Salvador|56|FR|2|ng
Catherine Ribeiro|7|FR|1|m
Véronique Sanson|7|FR|2|n
Alain Souchon|78|FR|2|n
Laurent Voulzy|78|FR|2|n
Étienne Daho|89|FR|2|n
Mylène Farmer|89|FR|2|m
Benjamin Biolay|0|FR|2|nm
Vincent Delerm|0|FR|1|n
Anne Sylvestre|67|FR|1|n
Dalida|67|FR|2|g
`}),Ia({id:`shibuya`,catalogue:{nom:`Shibuya-kei`,sous:`Pop de Tokyo, années 90`,teinte:300},scene:{nom:`Shibuya-kei`,lieu:`Tokyo · Shibuya`,pays:`JP`,ll:[139.7,35.658],annees:`1989 – 2001`,acc:`#ee4266`,photo:`tokyo2`,ja:!0,histoire:[`Le nom vient des grands disquaires du quartier de Shibuya, où ces disques se vendaient par piles.`,`Des fous de vinyles (Flipper's Guitar, Pizzicato Five, Cornelius) collent pop française, bossa, easy listening et samples dans une pop ironique et joyeuse.`,`Le mouvement culmine au milieu des années 90, puis se dissout dans l'électronique.`],selection:[[`Flipper's Guitar`,`Three Cheers for Our Side`,1989,`フリッパーズ・ギター`],[`Flipper's Guitar`,`Doctor Head's World Tower`,1991,`フリッパーズ・ギター`],[`Pizzicato Five`,`Bossa Nova 2001`,1993,`ピチカート・ファイヴ`],[`Pizzicato Five`,`Made in USA`,1994],[`Kenji Ozawa`,`Life`,1994,`小沢健二`],[`Towa Tei`,`Future Listening!`,1994],[`Cornelius`,`69/96`,1995],[`Pizzicato Five`,`Romantique 96`,1995],[`Original Love`,`Desire`,1996,`オリジナル・ラブ`],[`Cibo Matto`,`Viva! La Woman`,1996],[`Cornelius`,`Fantasma`,1997],[`Fantastic Plastic Machine`,`The Fantastic Plastic Machine`,1997],[`Kahimi Karie`,`Larme de crocodile`,1997],[`Buffalo Daughter`,`New Rock`,1998],[`Yoshinori Sunahara`,`Take Off and Landing`,1998,`砂原良徳`],[`Cornelius`,`Point`,2001]]},artistes:`
Pizzicato Five|9|JP|2|g|ピチカート・ファイヴ
Cornelius|90|JP|2|g|コーネリアス
Flipper's Guitar|9|JP|1|n
Kahimi Karie|9|JP|1|n|カヒミ・カリィ
Fantastic Plastic Machine|9|JP|1|g
Original Love|9|JP|1|n|オリジナル・ラブ
Towa Tei|9|JP|1|g|テイ・トウワ
Cibo Matto|9|JP|1|g
Buffalo Daughter|9|JP|1|g
Takako Minekawa|9|JP|1|n
Hideki Kaji|9|JP|1|g|カジヒデキ
Plus-Tech Squeeze Box|0|JP|1|g
`}),Ia({id:`jjazz`,catalogue:{nom:`Jazz japonais`,sous:`Tokyo, 1970`,teinte:215},artistes:`
Ryo Fukui|7|JP|1|ni|福居良
Sadao Watanabe|678|JP|2|ni|渡辺貞夫
Toshiko Akiyoshi|56|JP|2|i|秋吉敏子
Hiromasa Suzuki|7|JP|1|i|鈴木宏昌
Masabumi Kikuchi|7|JP|1|i|菊地雅章
Terumasa Hino|7|JP|1|g|日野皓正
Yosuke Yamashita|7|JP|1|i|山下洋輔
Isao Suzuki|7|JP|1|ni|鈴木勲
Hideo Shiraki|56|JP|1|n|白木秀雄
Masahiko Satoh|67|JP|1|i|佐藤允彦
Kazumi Watanabe|78|JP|1|g|渡辺香津美
Tsuyoshi Yamamoto|7|JP|1|ni|山本剛
Yuji Ohno|7|JP|2|g|大野雄二
`}),Ia({id:`bossa`,catalogue:{nom:`Bossa Nova & MPB`,sous:`Rio, Bahia`,teinte:160},scene:{nom:`Bossa nova & MPB`,lieu:`Rio de Janeiro`,pays:`BR`,ll:[-43.2,-22.95],annees:`1959 – 1982`,acc:`#e76f51`,photo:`palm`,histoire:[`En 1958, la guitare de João Gilberto et les accords d'Antônio Carlos Jobim inventent à Rio une samba chuchotée : la bossa nova.`,`« Getz/Gilberto » (1964) l'exporte dans le monde entier.`,`Sous la dictature militaire, Chico Buarque, Milton Nascimento ou Elis Regina prolongent l'héritage sous le nom de MPB.`],selection:[[`João Gilberto`,`Chega de Saudade`,1959],[`Antônio Carlos Jobim`,`The Composer of Desafinado, Plays`,1963],[`Stan Getz & João Gilberto`,`Getz/Gilberto`,1964],[`Astrud Gilberto`,`The Astrud Gilberto Album`,1965],[`Baden Powell & Vinicius de Moraes`,`Os Afro-Sambas`,1966],[`Sérgio Mendes & Brasil '66`,`Herb Alpert Presents Sergio Mendes & Brasil '66`,1966],[`Antônio Carlos Jobim`,`Wave`,1967],[`Chico Buarque`,`Construção`,1971],[`Milton Nascimento & Lô Borges`,`Clube da Esquina`,1972],[`Marcos Valle`,`Previsão do Tempo`,1973],[`Elis Regina & Antônio Carlos Jobim`,`Elis & Tom`,1974],[`Jorge Ben`,`A Tábua de Esmeralda`,1974],[`Egberto Gismonti`,`Sol do Meio Dia`,1978],[`Djavan`,`Luz`,1982],[`Bebel Gilberto`,`Tanto Tempo`,2e3]]},artistes:`
Antônio Carlos Jobim|6|BR|3|n
João Gilberto|56|BR|3|n
Astrud Gilberto|6|BR|2|n
Tamba Trio|6|BR|1|n
Elis Regina|67|BR|3|n
Vinicius de Moraes|6|BR|2|n
Baden Powell|6|BR|2|n
Nara Leão|6|BR|2|n
Toquinho|7|BR|2|n
Roberto Menescal|6|BR|1|n
Luiz Bonfá|56|BR|1|n
Carlos Lyra|6|BR|1|n
Edu Lobo|6|BR|2|n
Milton Nascimento|67|BR|3|nm
Chico Buarque|67|BR|3|nm
Djavan|8|BR|2|n
Ivan Lins|78|BR|2|n
Joyce Moreno|7|BR|1|n
Egberto Gismonti|7|BR|1|i
Maria Bethânia|67|BR|2|m
Marcos Valle|67|BR|2|gn
Sérgio Mendes|67|BR|3|g
Wanda Sá|6|BR|1|n
Os Cariocas|6|BR|1|n
Walter Wanderley|6|BR|1|gi
João Donato|67|BR|2|gi
Quarteto em Cy|6|BR|1|n
Sylvia Telles|5|BR|1|n
Leny Andrade|6|BR|1|n
Lô Borges|7|BR|2|n
Johnny Alf|5|BR|1|n
Agostinho dos Santos|5|BR|1|n
Bebel Gilberto|0|BR|2|n
Marisa Monte|90|BR|2|n
`}),Ia({id:`tropicalia`,catalogue:{nom:`Tropicália & samba-funk`,sous:`Brésil, 60-70`,teinte:95},artistes:`
Os Mutantes|6|BR|1|g
Caetano Veloso|67|BR|3|n
Gilberto Gil|67|BR|3|g
Gal Costa|67|BR|2|g
Tom Zé|67|BR|1|g
Jorge Ben Jor|67|BR|2|g
Tim Maia|7|BR|2|g
Marcos Valle|67|BR|1|g
Sérgio Mendes|6|BR|2|g
Azymuth|78|BR|1|gi
Banda Black Rio|7|BR|1|g
Cassiano|7|BR|1|g
Wilson Simonal|6|BR|1|g
João Donato|67|BR|1|ng
Eumir Deodato|7|BR|1|g
Rita Lee|7|BR|2|g
Novos Baianos|7|BR|1|g
Seu Jorge|0|BR|2|n
Jards Macalé|7|BR|1|m
Lô Borges|7|BR|1|n
`}),Ia({id:`afrobeat`,catalogue:{nom:`Afrobeat & highlife`,sous:`Lagos, Accra, Dakar`,teinte:40},scene:{nom:`Afrobeat & highlife`,lieu:`Lagos`,pays:`NG`,ll:[3.38,6.52],annees:`1966 – 1985`,acc:`#ffb400`,photo:`brass`,histoire:[`Le highlife ghanéen apporte les cuivres et les guitares ; à Lagos, Fela Kuti y ajoute le funk de James Brown, le jazz et les rythmes yoruba, avec le batteur Tony Allen.`,`L'afrobeat naît à la fin des années 60 : morceaux de quinze minutes, chant en pidgin, textes contre la dictature militaire.`,`En 1977, l'armée incendie la Kalakuta Republic, la maison-commune de Fela.`],selection:[[`Orlando Julius`,`Super Afro Soul`,1966],[`Fela Kuti`,`Shakara`,1972],[`Manu Dibango`,`Soul Makossa`,1972],[`Fela Kuti`,`Gentleman`,1973],[`Fela Kuti`,`Expensive Shit`,1975],[`Tony Allen`,`Jealousy`,1975],[`Fela Kuti`,`Zombie`,1976],[`Tony Allen`,`Progress`,1977],[`Fela Kuti`,`Sorrow, Tears and Blood`,1977],[`Ebo Taylor`,`Love and Death`,1980],[`King Sunny Adé`,`Juju Music`,1982],[`Femi Kuti`,`Shoki Shoki`,1998],[`Tony Allen`,`Black Voices`,1999],[`Orchestre Poly-Rythmo de Cotonou`,`The Vodoun Effect`,2008],[`Seun Kuti & Egypt 80`,`Many Things`,2008],[`William Onyeabor`,`Who Is William Onyeabor?`,2013],[`Pat Thomas & Kwashibu Area Band`,`Pat Thomas & Kwashibu Area Band`,2015]]},artistes:`
Fela Kuti|7|NG|2|g
Tony Allen|7|NG|1|g
Femi Kuti|9|NG|1|g
Seun Kuti|0|NG|1|g
Orlando Julius|67|NG|1|g
Lijadu Sisters|7|NG|1|n
William Onyeabor|8|NG|1|g
King Sunny Adé|78|NG|2|g
Sir Victor Uwaifo|7|NG|1|g
Ebo Taylor|7|GH|1|g
Pat Thomas|7|GH|1|g
Manu Dibango|7|CM|2|g
Orchestre Poly-Rythmo|67|BJ|1|g
Gyedu-Blay Ambolley|7|GH|1|g
K. Frimpong|7|GH|1|g
Victor Olaiya|6|NG|1|g
Rex Lawson|6|NG|1|g
Geraldo Pino|7|SL|1|g
Segun Bucknor|7|NG|1|g
Antibalas|0|US|2|g
`}),Ia({id:`frenchtouch`,catalogue:{nom:`French Touch`,sous:`Paris, filtres et basses`,teinte:250},scene:{nom:`French Touch`,lieu:`Paris`,pays:`FR`,ll:[2.35,48.86],annees:`1995 – 2013`,acc:`#ff4fd8`,photo:`dj`,histoire:[`Au milieu des années 90, des producteurs parisiens samplent le disco et le funk, puis les passent dans des filtres et des compresseurs.`,`« Homework » de Daft Punk (1997) et « Moon Safari » d'Air (1998) imposent cette French Touch dans le monde.`,`Une deuxième vague, autour du label Ed Banger et de Justice, la rend plus saturée au milieu des années 2000.`],selection:[[`St Germain`,`Boulevard`,1995],[`Étienne de Crécy`,`Super Discount`,1996],[`Motorbass`,`Pansoul`,1996],[`Daft Punk`,`Homework`,1997],[`Laurent Garnier`,`30`,1997],[`Air`,`Moon Safari`,1998],[`Bob Sinclar`,`Paradise`,1998],[`Cassius`,`1999`,1999],[`Mr. Oizo`,`Analog Worms Attack`,1999],[`St Germain`,`Tourist`,2e3],[`Daft Punk`,`Discovery`,2001],[`Modjo`,`Modjo`,2001],[`Alan Braxe & Fred Falke`,`The Upper Cuts`,2005],[`Justice`,`†`,2007,null,`Justice Cross`],[`Sébastien Tellier`,`Sexuality`,2008],[`M83`,`Hurry Up, We're Dreaming`,2011],[`Breakbot`,`By Your Side`,2012],[`Kavinsky`,`OutRun`,2013]]},artistes:`
Daft Punk|90|FR|3|g
Air|9|FR|3|n
Justice|0|FR|2|g
Cassius|9|FR|1|g
Étienne de Crécy|9|FR|1|g
Alex Gopher|9|FR|1|g
Dimitri from Paris|9|FR|1|g
Bob Sinclar|0|FR|1|g
Modjo|0|FR|1|g
Mr. Oizo|9|FR|1|g
Kavinsky|0|FR|1|g
Breakbot|0|FR|1|g
Yuksek|0|FR|1|g
Alan Braxe|90|FR|1|g
Fred Falke|0|FR|1|g
Motorbass|9|FR|1|g
Thomas Bangalter|9|FR|1|g
DJ Falcon|0|FR|1|g
Superfunk|9|FR|1|g
SebastiAn|0|FR|1|g
Busy P|0|FR|1|g
Lifelike|0|FR|1|g
`}),Ia({id:`krautrock`,catalogue:{nom:`Krautrock & Berlin`,sous:`Motorik, synthés`,teinte:190},scene:{nom:`Krautrock`,lieu:`Düsseldorf · Cologne · Berlin`,pays:`DE`,ll:[6.78,51.23],annees:`1969 – 1984`,acc:`#ff5400`,photo:`synth`,histoire:[`À la fin des années 60, une jeunesse allemande veut tourner la page de l'après-guerre et de la pop anglo-américaine.`,`À Cologne (Can), Düsseldorf (Kraftwerk, Neu!) et Berlin (Tangerine Dream), on invente le rythme « motorik », les longues improvisations et les machines.`,`Les Britanniques l'appellent « krautrock » ; Bowie, la new wave et la techno en sortiront.`],selection:[[`Can`,`Monster Movie`,1969],[`Amon Düül II`,`Yeti`,1970],[`Can`,`Tago Mago`,1971],[`Ash Ra Tempel`,`Ash Ra Tempel`,1971],[`Neu!`,`Neu!`,1972],[`Can`,`Ege Bamyasi`,1972],[`Popol Vuh`,`Hosianna Mantra`,1972],[`Faust`,`Faust IV`,1973],[`Can`,`Future Days`,1973],[`Kraftwerk`,`Autobahn`,1974],[`Tangerine Dream`,`Phaedra`,1974],[`Cluster`,`Zuckerzeit`,1974],[`Harmonia`,`Musik von Harmonia`,1974],[`Neu!`,`Neu! 75`,1975],[`Klaus Schulze`,`Timewind`,1975],[`La Düsseldorf`,`La Düsseldorf`,1976],[`Kraftwerk`,`Trans-Europe Express`,1977],[`Kraftwerk`,`Die Mensch-Maschine`,1978],[`Manuel Göttsching`,`E2-E4`,1984]]},artistes:`
Faust|7|DE|1|i
Amon Düül II|7|DE|1|i
La Düsseldorf|7|DE|1|g
Popol Vuh|7|DE|1|i
Ash Ra Tempel|7|DE|1|i
Klaus Schulze|7|DE|1|i
Michael Rother|7|DE|1|i
Neu!|7|DE|3|i
Cluster|7|DE|2|ni
Harmonia|7|DE|2|ni
Tangerine Dream|7|DE|3|ni
Manuel Göttsching|78|DE|1|ni
Guru Guru|7|DE|1|i
Agitation Free|7|DE|1|i
Brainticket|7|CH|1|i
Gila|7|DE|1|i
`}),Ia({id:`kpop`,artistes:`
Seo Taiji and Boys|9|KR|2|g
H.O.T.|9|KR|1|g
BoA|0|KR|2|g
Girls' Generation|0|KR|2|g
BIGBANG|0|KR|2|g
BTS|0|KR|3|g
BLACKPINK|0|KR|3|g
NewJeans|0|KR|2|g
IU|0|KR|3|n
G-Dragon|0|KR|2|g
2NE1|0|KR|2|g
Epik High|0|KR|2|nm
Hyukoh|0|KR|2|n
Psy|0|KR|2|g
Crush|0|KR|1|n
Dean|0|KR|1|n
Sanulrim|7|KR|1|g
Shin Joong-hyun|67|KR|1|g
Kim Jung-mi|7|KR|1|n
Day6|0|KR|1|g
`}),Ia({id:`cumbia`,artistes:`
Totó la Momposina|789|CO|2|g
Joe Arroyo|89|CO|2|g
Los Corraleros de Majagual|6|CO|1|g
Aterciopelados|9|CO|2|g
Carlos Vives|9|CO|3|g
Bomba Estéreo|0|CO|2|g
Systema Solar|0|CO|1|g
Monsieur Periné|0|CO|1|n
Lisandro Meza|67|CO|1|g
Petrona Martínez|7|CO|1|n
Shakira|90|CO|3|g
Juanes|0|CO|2|g
Fruko y sus Tesos|7|CO|1|g
ChocQuibTown|0|CO|1|g
J Balvin|0|CO|2|g
Sidestepper|0|CO|1|g
`}),Ia({id:`nordic`,artistes:`
ABBA|78|SE|3|g
Roxette|89|SE|3|g
The Cardigans|9|SE|2|n
Robyn|0|SE|3|g
Jens Lekman|0|SE|1|n
Peter Bjorn and John|0|SE|1|g
Lykke Li|0|SE|2|nm
First Aid Kit|0|SE|1|n
José González|0|SE|2|n
The Knife|0|SE|2|m
Ace of Base|9|SE|2|g
Europe|8|SE|2|g
Refused|9|SE|1|g
Swedish House Mafia|0|SE|2|g
Avicii|0|SE|3|g
Neneh Cherry|89|SE|2|g
Dungen|0|SE|1|i
Jan Johansson|6|SE|1|ni
`}),Ia({id:`mali`,artistes:`
Ali Farka Touré|89|ML|2|n
Salif Keita|8|ML|2|n
Toumani Diabaté|89|ML|2|ni
Amadou & Mariam|0|ML|2|g
Oumou Sangaré|89|ML|2|g
Tinariwen|0|ML|2|g
Rokia Traoré|0|ML|1|n
Bassekou Kouyaté|0|ML|1|g
Boubacar Traoré|6|ML|1|n
Songhoy Blues|0|ML|1|g
Fatoumata Diawara|0|ML|1|n
Rail Band|7|ML|1|g
Les Ambassadeurs|7|ML|1|g
Habib Koité|9|ML|1|n
Ballaké Sissoko|0|ML|1|ni
`}),Ia({id:`italia`,artistes:`
Ennio Morricone|67|IT|3|ni
Nino Rota|67|IT|2|ni
Piero Umiliani|6|IT|1|gi
Lucio Battisti|78|IT|3|n
Fabrizio De André|678|IT|3|m
Mina|67|IT|3|n
Paolo Conte|78|IT|2|n
Giorgio Moroder|78|IT|3|g
Raffaella Carrà|78|IT|2|g
Lucio Dalla|78|IT|2|n
Franco Battiato|78|IT|3|n
Pino Daniele|89|IT|2|g
Goblin|7|IT|1|i
Ornella Vanoni|6|IT|2|n
Piero Piccioni|6|IT|1|ni
Riz Ortolani|6|IT|1|n
Alessandro Alessandroni|6|IT|1|i
Premiata Forneria Marconi|7|IT|1|i
Area|7|IT|1|i
Stelvio Cipriani|7|IT|1|i
`}),Ia({id:`outback`,artistes:`
AC/DC|78|AU|3|g
Nick Cave|89|AU|2|m
INXS|8|AU|2|g
Midnight Oil|8|AU|2|g
The Saints|7|AU|1|g
Tame Impala|0|AU|3|n
King Gizzard & The Lizard Wizard|0|AU|2|g
Kylie Minogue|89|AU|3|g
Men at Work|8|AU|2|g
Crowded House|8|AU|2|n
Gotye|0|AU|1|n
Hiatus Kaiyote|0|AU|1|n
The Avalanches|0|AU|2|g
Courtney Barnett|0|AU|2|n
Cold Chisel|8|AU|1|g
The Triffids|8|AU|1|m
Silverchair|9|AU|1|g
Cut Copy|0|AU|1|g
Flume|0|AU|2|g
`}),Ia({id:`argentina`,artistes:`
Astor Piazzolla|678|AR|3|nm
Mercedes Sosa|67|AR|3|m
Soda Stereo|89|AR|3|g
Charly García|78|AR|2|g
Luis Alberto Spinetta|7|AR|2|n
Gustavo Cerati|9|AR|2|n
Los Fabulosos Cadillacs|9|AR|2|g
Carlos Gardel|5|AR|3|m
Atahualpa Yupanqui|56|AR|2|n
Fito Páez|89|AR|2|g
Gato Barbieri|67|AR|2|ni
Sui Generis|7|AR|1|n
Almendra|7|AR|1|n
Los Gatos|6|AR|1|g
Divididos|9|AR|1|g
Bajofondo|0|AR|1|g
Pappo's Blues|7|AR|1|g
Andrés Calamaro|9|AR|2|n
`}),Ia({id:`ethiopiques`,scene:{nom:`Éthio-jazz`,lieu:`Addis-Abeba`,pays:`ET`,ll:[38.75,9.03],annees:`1966 – 1977`,acc:`#e3a21a`,photo:`sax`,histoire:[`Dans l'Addis-Abeba des années 60-70, les orchestres de l'armée, de la police et des grands hôtels jouent jusqu'à l'aube : c'est le « Swinging Addis ».`,`Mulatu Astatke, formé à Londres, New York et Boston, y marie le jazz et les gammes pentatoniques éthiopiennes.`,`Le régime du Derg (1974) éteint les nuits d'Addis ; la série de disques « Éthiopiques », lancée en 1997, fait redécouvrir ce trésor.`],selection:[[`Mulatu Astatke`,`Afro-Latin Soul`,1966],[`Mulatu Astatke`,`Mulatu of Ethiopia`,1972],[`Mahmoud Ahmed`,`Ere Mela Mela`,1975],[`Hailu Mergia & The Walias Band`,`Tche Belew`,1977],[`Mulatu Astatke`,`Éthiopiques, Vol. 4: Ethio Jazz & Musique Instrumentale 1969-1974`,1998],[`Getatchew Mekurya`,`Éthiopiques, Vol. 14: Negus of Ethiopian Sax`,2003],[`Emahoy Tsegué-Maryam Guèbrou`,`Éthiopiques, Vol. 21: Piano Solo`,2006],[`Mulatu Astatke & The Heliocentrics`,`Inspiration Information`,2009],[`Mulatu Astatke`,`Mulatu Steps Ahead`,2010],[`Samuel Yirga`,`Guzo`,2012],[`Hailu Mergia`,`Lala Belu`,2018],[`Hailu Mergia`,`Yene Mircha`,2020]]},artistes:`
Mulatu Astatke|67|ET|2|ni
Hailu Mergia|78|ET|1|n
Alemayehu Eshete|67|ET|1|g
Mahmoud Ahmed|7|ET|2|g
Girma Bèyènè|6|ET|1|g
Tilahun Gessesse|6|ET|1|g
Getatchew Mekurya|6|ET|1|g
Menelik Wesenachew|6|ET|1|n
Samuel Yirga|0|ET|1|ni
Muluken Melesse|7|ET|1|m
Hirut Bekele|7|ET|1|m
Ayalew Mesfin|7|ET|1|g
Roha Band|8|ET|1|g
Kassa Tessema|6|ET|1|m
Asnaketch Worku|6|ET|1|m
Krar Collective|0|UK|1|g
`}),Ia({id:`bollywood`,artistes:`
R.D. Burman|78|IN|3|g
Kishore Kumar|678|IN|3|n
Asha Bhosle|6789|IN|3|g
Lata Mangeshkar|56789|IN|3|n
Mohammed Rafi|56|IN|3|n
S.D. Burman|56|IN|2|n
Ravi Shankar|6|IN|3|i
A.R. Rahman|90|IN|3|g
Bappi Lahiri|78|IN|2|g
Ilaiyaraaja|78|IN|2|n
Anoushka Shankar|90|IN|1|ni
Zakir Hussain|78|IN|2|i
Biddu|7|IN|1|g
Charanjit Singh|8|IN|1|i
Amit Trivedi|0|IN|1|g
`}),Ia({id:`anatolia`,scene:{nom:`Rock anatolien`,lieu:`Istanbul`,pays:`TR`,ll:[28.98,41.01],annees:`1973 – 1981`,acc:`#e6a23c`,photo:`psych`,histoire:[`À la fin des années 60, des musiciens turcs électrifient les chansons populaires d'Anatolie : le saz rencontre la fuzz et l'orgue.`,`Erkin Koray, Barış Manço, Cem Karaca ou Selda Bağcan en font un rock psychédélique engagé, souvent censuré après le coup d'État de 1980.`,`Depuis les années 2010, des groupes comme Altın Gün le remettent sur les platines.`],selection:[[`Erkin Koray`,`Erkin Koray`,1973],[`Mustafa Özkent ve Orkestrası`,`Gençlik ile Elele`,1973],[`Erkin Koray`,`Elektronik Türküler`,1974],[`Barış Manço`,`2023`,1975],[`Selda Bağcan`,`Selda`,1976],[`Barış Manço`,`Sözüm Meclisten Dışarı`,1981],[`Gaye Su Akyol`,`Hologram İmparatorluğu`,2016],[`Altın Gün`,`On`,2018],[`Altın Gün`,`Gece`,2019],[`Derya Yıldırım & Grup Şimşek`,`Kar Yağar`,2019],[`Altın Gün`,`Yol`,2021]]},artistes:`
Barış Manço|7|TR|2|g
Erkin Koray|67|TR|2|g
Selda Bağcan|7|TR|2|m
Cem Karaca|7|TR|2|g
Moğollar|7|TR|1|i
Altın Gün|0|TR|2|g
Baba Zula|0|TR|1|g
Gaye Su Akyol|0|TR|1|g
Mustafa Özkent|7|TR|1|gi
Fikret Kızılok|7|TR|1|m
Edip Akbayram|7|TR|1|m
3 Hürel|7|TR|1|g
Kurtalan Ekspres|7|TR|1|g
Ersen ve Dadaşlar|7|TR|1|g
`}),Ia({id:`flamenco`,artistes:`
Paco de Lucía|78|ES|3|n
Camarón de la Isla|78|ES|3|m
Rosalía|0|ES|3|g
Enrique Morente|789|ES|2|m
Tomatito|9|ES|1|n
Vicente Amigo|9|ES|1|n
Niña Pastori|0|ES|1|n
Estrella Morente|0|ES|1|m
Los Planetas|9|ES|1|g
Triana|7|ES|1|g
Ketama|8|ES|1|g
Pata Negra|8|ES|1|g
Radio Futura|8|ES|2|g
Mecano|8|ES|3|g
Joaquín Sabina|8|ES|2|n
Miguel Poveda|0|ES|1|m
Silvia Pérez Cruz|0|ES|1|n
`}),Ia({id:`iceland`,artistes:`
Björk|90|IS|3|n
Sigur Rós|90|IS|3|nm
Of Monsters and Men|0|IS|2|n
Ólafur Arnalds|0|IS|2|ni
Jóhann Jóhannsson|0|IS|2|ni
Kaleo|0|IS|1|g
The Sugarcubes|8|IS|2|g
Emilíana Torrini|0|IS|1|n
múm|0|IS|1|n
Hildur Guðnadóttir|0|IS|1|i
Amiina|0|IS|1|n
Daði Freyr|0|IS|1|g
Seabear|0|IS|1|n
GusGus|9|IS|1|g
Ásgeir|0|IS|1|n
Vök|0|IS|1|n
`}),Ia({id:`ukgarage`,artistes:`
Artful Dodger|9|UK|1|g
Craig David|90|UK|2|g
MJ Cole|0|UK|1|n
Sweet Female Attitude|0|UK|1|g
DJ Luck & MC Neat|9|UK|1|g
So Solid Crew|0|UK|1|g
Dizzee Rascal|0|UK|3|g
Skepta|0|UK|2|g
Wiley|0|UK|2|g
Stormzy|0|UK|3|g
Kano|0|UK|2|g
Roll Deep|0|UK|1|g
Shy FX|9|UK|1|g
Zed Bias|0|UK|1|g
Lethal Bizzle|0|UK|1|g
Ms. Dynamite|0|UK|2|g
The Streets|0|UK|2|nm
Jamie xx|0|UK|2|n
`}),Ia({id:`usjazz`,scene:{nom:`Jazz new-yorkais`,lieu:`New York`,pays:`US`,ll:[-73.96,40.8],annees:`1956 – 1971`,acc:`#d9a441`,photo:`sax`,histoire:[`Dans les clubs de Harlem, de la 52e Rue puis de Greenwich Village, le jazz passe du be-bop au hard bop, au jazz modal et au free.`,`Blue Note, Prestige, Riverside et Impulse! enregistrent cet âge d'or, souvent dans le studio de Rudy Van Gelder.`,`« Kind of Blue » (1959) est souvent cité comme l'album de jazz le plus vendu de l'histoire.`],selection:[[`Sonny Rollins`,`Saxophone Colossus`,1956],[`Thelonious Monk`,`Brilliant Corners`,1957],[`Cannonball Adderley`,`Somethin' Else`,1958],[`Miles Davis`,`Kind of Blue`,1959],[`The Dave Brubeck Quartet`,`Time Out`,1959],[`Charles Mingus`,`Mingus Ah Um`,1959],[`Ornette Coleman`,`The Shape of Jazz to Come`,1959],[`John Coltrane`,`Giant Steps`,1960],[`Bill Evans Trio`,`Sunday at the Village Vanguard`,1961],[`Lee Morgan`,`The Sidewinder`,1964],[`Eric Dolphy`,`Out to Lunch!`,1964],[`John Coltrane`,`A Love Supreme`,1965],[`Herbie Hancock`,`Maiden Voyage`,1965],[`Horace Silver`,`Song for My Father`,1965],[`Wayne Shorter`,`Speak No Evil`,1966],[`Pharoah Sanders`,`Karma`,1969],[`Miles Davis`,`Bitches Brew`,1970],[`Alice Coltrane`,`Journey in Satchidananda`,1971]]},artistes:`
Miles Davis|56|US|3|nm
John Coltrane|56|US|3|mi
Sonny Rollins|56|US|3|i
Thelonious Monk|56|US|3|i
Charles Mingus|56|US|3|i
Art Blakey|56|US|3|gi
Horace Silver|56|US|2|gi
Lee Morgan|6|US|2|gi
Hank Mobley|56|US|2|i
Freddie Hubbard|67|US|2|gi
McCoy Tyner|67|US|2|i
Wayne Shorter|6|US|2|i
Herbie Hancock|6|US|3|i
Eric Dolphy|6|US|2|i
Ornette Coleman|56|US|2|i
Bill Evans|56|US|3|ni
Cannonball Adderley|56|US|2|gi
Dexter Gordon|6|US|2|i
Joe Henderson|67|US|2|i
Andrew Hill|6|US|1|i
Bobby Hutcherson|6|US|1|i
Grant Green|6|US|2|gi
Kenny Burrell|56|US|1|ni
Donald Byrd|6|US|1|gi
Jackie McLean|56|US|1|i
Max Roach|56|US|2|i
Archie Shepp|67|US|1|i
Pharoah Sanders|67|US|2|ni
Alice Coltrane|7|US|2|ni
Dave Brubeck|56|US|3|i
`})],Ra=[`citypop`,`shibuya`,`afrobeat`,`bossa`,`ethiopiques`,`reggae`,`krautrock`,`frenchtouch`,`usjazz`,`anatolia`],za=new Map(La.map(e=>[e.id,e])),Ba=Ra.map(e=>{let t=za.get(e).scene,n={id:e,nom:t.nom,lieu:t.lieu,pays:t.pays,ll:t.ll,annees:t.annees,acc:t.acc,photo:t.photo,...t.ja===void 0?{}:{ja:t.ja},histoire:t.histoire,disques:t.selection};return Object.defineProperties(n,{nom:{get:()=>oe(`sc:${e}:n`,t.nom),enumerable:!0},lieu:{get:()=>oe(`sc:${e}:l`,t.lieu),enumerable:!0},histoire:{get:()=>t.histoire.map((t,n)=>oe(`sc:${e}:h${n}`,t)),enumerable:!0}})}),Va=new Map(Ba.map(e=>[e.id,e]));Ba.forEach(e=>{e.items=e.disques.map(([t,n,r,i,a])=>({a:t,t:n,y:r,ja:i||null,q:a||null,sc:e.id})),e.decs=[...new Set(e.items.map(e=>Math.floor(e.y/10)*10))].sort()});var Ha=[1950,1960,1970,1980,1990,2e3,2010,2020],Ua=e=>e>=2e3?e===2e3?`2000s`:e+`s`:String(e).slice(2)+`s`,Wa=e=>e?Math.floor(e/10)*10:null,Ga=(e,t)=>e.items.filter(e=>!t||Wa(e.y)===t),Ka=Ba.flatMap(e=>e.items);function qa(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function Ja(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function Ya(e){let t,n,r;e.length===2?(t=e===qa||e===Ja?e:Xa,n=e,r=e):(t=qa,n=(t,n)=>qa(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}function a(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}function o(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o}return{left:i,center:o,right:a}}function Xa(){return 0}function Za(e){return e===null?NaN:+e}var Qa=Ya(qa);Qa.right,Qa.left,Ya(Za).center;var $a=class{constructor(){this._partials=new Float64Array(32),this._n=0}add(e){let t=this._partials,n=0;for(let r=0;r<this._n&&r<32;r++){let i=t[r],a=e+i,o=Math.abs(e)<Math.abs(i)?e-(a-i):i-(a-e);o&&(t[n++]=o),e=a}return t[n]=e,this._n=n+1,this}valueOf(){let e=this._partials,t=this._n,n,r,i,a=0;if(t>0){for(a=e[--t];t>0&&(n=a,r=e[--t],a=n+r,i=r-(a-n),!i););t>0&&(i<0&&e[t-1]<0||i>0&&e[t-1]>0)&&(r=i*2,n=a+r,r==n-a&&(a=n))}return a}};Array.prototype.slice;function*eo(e){for(let t of e)yield*t}function to(e){return Array.from(eo(e))}var no=1e-6,ro=1e-12,q=Math.PI,io=q/2,ao=q/4,oo=q*2,so=180/q,J=q/180,co=Math.abs,lo=Math.atan,uo=Math.atan2,Y=Math.cos,fo=Math.exp,po=Math.hypot,mo=Math.log,X=Math.sin,ho=Math.sign||function(e){return e>0?1:e<0?-1:0},go=Math.sqrt,_o=Math.tan;function vo(e){return e>1?0:e<-1?q:Math.acos(e)}function yo(e){return e>1?io:e<-1?-io:Math.asin(e)}function bo(e){return(e=X(e/2))*e}function xo(){}function So(e,t){e&&wo.hasOwnProperty(e.type)&&wo[e.type](e,t)}var Co={Feature:function(e,t){So(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)So(n[r].geometry,t)}},wo={Sphere:function(e,t){t.sphere()},Point:function(e,t){e=e.coordinates,t.point(e[0],e[1],e[2])},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)e=n[r],t.point(e[0],e[1],e[2])},LineString:function(e,t){To(e.coordinates,t,0)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)To(n[r],t,0)},Polygon:function(e,t){Eo(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)Eo(n[r],t)},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)So(n[r],t)}};function To(e,t,n){var r=-1,i=e.length-n,a;for(t.lineStart();++r<i;)a=e[r],t.point(a[0],a[1],a[2]);t.lineEnd()}function Eo(e,t){var n=-1,r=e.length;for(t.polygonStart();++n<r;)To(e[n],t,1);t.polygonEnd()}function Do(e,t){e&&Co.hasOwnProperty(e.type)?Co[e.type](e,t):So(e,t)}new $a,new $a;function Oo(e){return[uo(e[1],e[0]),yo(e[2])]}function ko(e){var t=e[0],n=e[1],r=Y(n);return[r*Y(t),r*X(t),X(n)]}function Ao(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function jo(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function Mo(e,t){e[0]+=t[0],e[1]+=t[1],e[2]+=t[2]}function No(e,t){return[e[0]*t,e[1]*t,e[2]*t]}function Po(e){var t=go(e[0]*e[0]+e[1]*e[1]+e[2]*e[2]);e[0]/=t,e[1]/=t,e[2]/=t}var Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo,Jo,Yo,Xo,Zo={sphere:xo,point:Qo,lineStart:es,lineEnd:rs,polygonStart:function(){Zo.lineStart=is,Zo.lineEnd=as},polygonEnd:function(){Zo.lineStart=es,Zo.lineEnd=rs}};function Qo(e,t){e*=J,t*=J;var n=Y(t);$o(n*Y(e),n*X(e),X(t))}function $o(e,t,n){++Fo,Lo+=(e-Lo)/Fo,Ro+=(t-Ro)/Fo,zo+=(n-zo)/Fo}function es(){Zo.point=ts}function ts(e,t){e*=J,t*=J;var n=Y(t);Jo=n*Y(e),Yo=n*X(e),Xo=X(t),Zo.point=ns,$o(Jo,Yo,Xo)}function ns(e,t){e*=J,t*=J;var n=Y(t),r=n*Y(e),i=n*X(e),a=X(t),o=uo(go((o=Yo*a-Xo*i)*o+(o=Xo*r-Jo*a)*o+(o=Jo*i-Yo*r)*o),Jo*r+Yo*i+Xo*a);Io+=o,Bo+=o*(Jo+(Jo=r)),Vo+=o*(Yo+(Yo=i)),Ho+=o*(Xo+(Xo=a)),$o(Jo,Yo,Xo)}function rs(){Zo.point=Qo}function is(){Zo.point=os}function as(){ss(Ko,qo),Zo.point=Qo}function os(e,t){Ko=e,qo=t,e*=J,t*=J,Zo.point=ss;var n=Y(t);Jo=n*Y(e),Yo=n*X(e),Xo=X(t),$o(Jo,Yo,Xo)}function ss(e,t){e*=J,t*=J;var n=Y(t),r=n*Y(e),i=n*X(e),a=X(t),o=Yo*a-Xo*i,s=Xo*r-Jo*a,c=Jo*i-Yo*r,l=po(o,s,c),u=yo(l),d=l&&-u/l;Uo.add(d*o),Wo.add(d*s),Go.add(d*c),Io+=u,Bo+=u*(Jo+(Jo=r)),Vo+=u*(Yo+(Yo=i)),Ho+=u*(Xo+(Xo=a)),$o(Jo,Yo,Xo)}function cs(e){Fo=Io=Lo=Ro=zo=Bo=Vo=Ho=0,Uo=new $a,Wo=new $a,Go=new $a,Do(e,Zo);var t=+Uo,n=+Wo,r=+Go,i=po(t,n,r);return i<ro&&(t=Bo,n=Vo,r=Ho,Io<no&&(t=Lo,n=Ro,r=zo),i=po(t,n,r),i<ro)?[NaN,NaN]:[uo(n,t)*so,yo(r/i)*so]}function ls(e,t){function n(n,r){return n=e(n,r),t(n[0],n[1])}return e.invert&&t.invert&&(n.invert=function(n,r){return n=t.invert(n,r),n&&e.invert(n[0],n[1])}),n}function us(e,t){return co(e)>q&&(e-=Math.round(e/oo)*oo),[e,t]}us.invert=us;function ds(e,t,n){return(e%=oo)?t||n?ls(ps(e),ms(t,n)):ps(e):t||n?ms(t,n):us}function fs(e){return function(t,n){return t+=e,co(t)>q&&(t-=Math.round(t/oo)*oo),[t,n]}}function ps(e){var t=fs(e);return t.invert=fs(-e),t}function ms(e,t){var n=Y(e),r=X(e),i=Y(t),a=X(t);function o(e,t){var o=Y(t),s=Y(e)*o,c=X(e)*o,l=X(t),u=l*n+s*r;return[uo(c*i-u*a,s*n-l*r),yo(u*i+c*a)]}return o.invert=function(e,t){var o=Y(t),s=Y(e)*o,c=X(e)*o,l=X(t),u=l*i-c*a;return[uo(c*i+l*a,s*n+u*r),yo(u*n-s*r)]},o}function hs(e){e=ds(e[0]*J,e[1]*J,e.length>2?e[2]*J:0);function t(t){return t=e(t[0]*J,t[1]*J),t[0]*=so,t[1]*=so,t}return t.invert=function(t){return t=e.invert(t[0]*J,t[1]*J),t[0]*=so,t[1]*=so,t},t}function gs(e,t,n,r,i,a){if(n){var o=Y(t),s=X(t),c=r*n;i==null?(i=t+r*oo,a=t-c/2):(i=_s(o,i),a=_s(o,a),(r>0?i<a:i>a)&&(i+=r*oo));for(var l,u=i;r>0?u>a:u<a;u-=c)l=Oo([o,-s*Y(u),-s*X(u)]),e.point(l[0],l[1])}}function _s(e,t){t=ko(t),t[0]-=e,Po(t);var n=vo(-t[1]);return((-t[2]<0?-n:n)+oo-no)%oo}function vs(){var e=[],t;return{point:function(e,n,r){t.push([e,n,r])},lineStart:function(){e.push(t=[])},lineEnd:xo,rejoin:function(){e.length>1&&e.push(e.pop().concat(e.shift()))},result:function(){var n=e;return e=[],t=null,n}}}function ys(e,t){return co(e[0]-t[0])<no&&co(e[1]-t[1])<no}function bs(e,t,n,r){this.x=e,this.z=t,this.o=n,this.e=r,this.v=!1,this.n=this.p=null}function xs(e,t,n,r,i){var a=[],o=[],s,c;if(e.forEach(function(e){if(!((t=e.length-1)<=0)){var t,n=e[0],r=e[t],c;if(ys(n,r)){if(!n[2]&&!r[2]){for(i.lineStart(),s=0;s<t;++s)i.point((n=e[s])[0],n[1]);i.lineEnd();return}r[0]+=2*no}a.push(c=new bs(n,e,null,!0)),o.push(c.o=new bs(n,null,c,!1)),a.push(c=new bs(r,e,null,!1)),o.push(c.o=new bs(r,null,c,!0))}}),a.length){for(o.sort(t),Ss(a),Ss(o),s=0,c=o.length;s<c;++s)o[s].e=n=!n;for(var l=a[0],u,d;;){for(var f=l,p=!0;f.v;)if((f=f.n)===l)return;u=f.z,i.lineStart();do{if(f.v=f.o.v=!0,f.e){if(p)for(s=0,c=u.length;s<c;++s)i.point((d=u[s])[0],d[1]);else r(f.x,f.n.x,1,i);f=f.n}else{if(p)for(u=f.p.z,s=u.length-1;s>=0;--s)i.point((d=u[s])[0],d[1]);else r(f.x,f.p.x,-1,i);f=f.p}f=f.o,u=f.z,p=!p}while(!f.v);i.lineEnd()}}}function Ss(e){if(t=e.length){for(var t,n=0,r=e[0],i;++n<t;)r.n=i=e[n],i.p=r,r=i;r.n=i=e[0],i.p=r}}function Cs(e){return co(e[0])<=q?e[0]:ho(e[0])*((co(e[0])+q)%oo-q)}function ws(e,t){var n=Cs(t),r=t[1],i=X(r),a=[X(n),-Y(n),0],o=0,s=0,c=new $a;i===1?r=io+no:i===-1&&(r=-io-no);for(var l=0,u=e.length;l<u;++l)if(f=(d=e[l]).length)for(var d,f,p=d[f-1],m=Cs(p),h=p[1]/2+ao,g=X(h),_=Y(h),v=0;v<f;++v,m=b,g=S,_=C,p=y){var y=d[v],b=Cs(y),x=y[1]/2+ao,S=X(x),C=Y(x),w=b-m,T=w>=0?1:-1,E=T*w,D=E>q,ee=g*S;if(c.add(uo(ee*T*X(E),_*C+ee*Y(E))),o+=D?w+T*oo:w,D^m>=n^b>=n){var O=jo(ko(p),ko(y));Po(O);var te=jo(a,O);Po(te);var ne=(D^w>=0?-1:1)*yo(te[2]);(r>ne||r===ne&&(O[0]||O[1]))&&(s+=D^w>=0?1:-1)}}return(o<-no||o<no&&c<-ro)^s&1}function Ts(e,t,n,r){return function(i){var a=t(i),o=vs(),s=t(o),c=!1,l,u,d,f={point:p,lineStart:h,lineEnd:g,polygonStart:function(){f.point=_,f.lineStart=v,f.lineEnd=y,u=[],l=[]},polygonEnd:function(){f.point=p,f.lineStart=h,f.lineEnd=g,u=to(u);var e=ws(l,r);u.length?(c||(i.polygonStart(),c=!0),xs(u,Ds,e,n,i)):e&&(c||(i.polygonStart(),c=!0),i.lineStart(),n(null,null,1,i),i.lineEnd()),c&&(i.polygonEnd(),c=!1),u=l=null},sphere:function(){i.polygonStart(),i.lineStart(),n(null,null,1,i),i.lineEnd(),i.polygonEnd()}};function p(t,n){e(t,n)&&i.point(t,n)}function m(e,t){a.point(e,t)}function h(){f.point=m,a.lineStart()}function g(){f.point=p,a.lineEnd()}function _(e,t){d.push([e,t]),s.point(e,t)}function v(){s.lineStart(),d=[]}function y(){_(d[0][0],d[0][1]),s.lineEnd();var e=s.clean(),t=o.result(),n,r=t.length,a,f,p;if(d.pop(),l.push(d),d=null,r){if(e&1){if(f=t[0],(a=f.length-1)>0){for(c||(i.polygonStart(),c=!0),i.lineStart(),n=0;n<a;++n)i.point((p=f[n])[0],p[1]);i.lineEnd()}}else r>1&&e&2&&t.push(t.pop().concat(t.shift())),u.push(t.filter(Es))}}return f}}function Es(e){return e.length>1}function Ds(e,t){return((e=e.x)[0]<0?e[1]-io-no:io-e[1])-((t=t.x)[0]<0?t[1]-io-no:io-t[1])}var Os=Ts(function(){return!0},ks,js,[-q,-io]);function ks(e){var t=NaN,n=NaN,r=NaN,i;return{lineStart:function(){e.lineStart(),i=1},point:function(a,o){var s=a>0?q:-q,c=co(a-t);co(c-q)<no?(e.point(t,n=(n+o)/2>0?io:-io),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),e.point(a,n),i=0):r!==s&&c>=q&&(co(t-r)<no&&(t-=r*no),co(a-s)<no&&(a-=s*no),n=As(t,n,a,o),e.point(r,n),e.lineEnd(),e.lineStart(),e.point(s,n),i=0),e.point(t=a,n=o),r=s},lineEnd:function(){e.lineEnd(),t=n=NaN},clean:function(){return 2-i}}}function As(e,t,n,r){var i,a,o=X(e-n);return co(o)>no?lo((X(t)*(a=Y(r))*X(n)-X(r)*(i=Y(t))*X(e))/(i*a*o)):(t+r)/2}function js(e,t,n,r){var i;if(e==null)i=n*io,r.point(-q,i),r.point(0,i),r.point(q,i),r.point(q,0),r.point(q,-i),r.point(0,-i),r.point(-q,-i),r.point(-q,0),r.point(-q,i);else if(co(e[0]-t[0])>no){var a=e[0]<t[0]?q:-q;i=n*a/2,r.point(-a,i),r.point(0,i),r.point(a,i)}else r.point(t[0],t[1])}function Ms(e){var t=Y(e),n=2*J,r=t>0,i=co(t)>no;function a(t,r,i,a){gs(a,e,n,i,t,r)}function o(e,n){return Y(e)*Y(n)>t}function s(e){var t,n,a,s,u;return{lineStart:function(){s=a=!1,u=1},point:function(d,f){var p=[d,f],m,h=o(d,f),g=r?h?0:l(d,f):h?l(d+(d<0?q:-q),f):0;if(!t&&(s=a=h)&&e.lineStart(),h!==a&&(m=c(t,p),(!m||ys(t,m)||ys(p,m))&&(p[2]=1)),h!==a)u=0,h?(e.lineStart(),m=c(p,t),e.point(m[0],m[1])):(m=c(t,p),e.point(m[0],m[1],2),e.lineEnd()),t=m;else if(i&&t&&r^h){var _;!(g&n)&&(_=c(p,t,!0))&&(u=0,r?(e.lineStart(),e.point(_[0][0],_[0][1]),e.point(_[1][0],_[1][1]),e.lineEnd()):(e.point(_[1][0],_[1][1]),e.lineEnd(),e.lineStart(),e.point(_[0][0],_[0][1],3)))}!h||t&&ys(t,p)||e.point(p[0],p[1]),t=p,a=h,n=g},lineEnd:function(){a&&e.lineEnd(),t=null},clean:function(){return u|(s&&a)<<1}}}function c(e,n,r){var i=ko(e),a=ko(n),o=[1,0,0],s=jo(i,a),c=Ao(s,s),l=s[0],u=c-l*l;if(!u)return!r&&e;var d=t*c/u,f=-t*l/u,p=jo(o,s),m=No(o,d);Mo(m,No(s,f));var h=p,g=Ao(m,h),_=Ao(h,h),v=g*g-_*(Ao(m,m)-1);if(!(v<0)){var y=go(v),b=No(h,(-g-y)/_);if(Mo(b,m),b=Oo(b),!r)return b;var x=e[0],S=n[0],C=e[1],w=n[1],T;S<x&&(T=x,x=S,S=T);var E=S-x,D=co(E-q)<no,ee=D||E<no;if(!D&&w<C&&(T=C,C=w,w=T),ee?D?C+w>0^b[1]<(co(b[0]-x)<no?C:w):C<=b[1]&&b[1]<=w:E>q^(x<=b[0]&&b[0]<=S)){var O=No(h,(-g+y)/_);return Mo(O,m),[b,Oo(O)]}}}function l(t,n){var i=r?e:q-e,a=0;return t<-i?a|=1:t>i&&(a|=2),n<-i?a|=4:n>i&&(a|=8),a}return Ts(o,s,a,r?[0,-e]:[-q,e-q])}function Ns(e,t,n,r,i,a){var o=e[0],s=e[1],c=t[0],l=t[1],u=0,d=1,f=c-o,p=l-s,m=n-o;if(!(!f&&m>0)){if(m/=f,f<0){if(m<u)return;m<d&&(d=m)}else if(f>0){if(m>d)return;m>u&&(u=m)}if(m=i-o,!(!f&&m<0)){if(m/=f,f<0){if(m>d)return;m>u&&(u=m)}else if(f>0){if(m<u)return;m<d&&(d=m)}if(m=r-s,!(!p&&m>0)){if(m/=p,p<0){if(m<u)return;m<d&&(d=m)}else if(p>0){if(m>d)return;m>u&&(u=m)}if(m=a-s,!(!p&&m<0)){if(m/=p,p<0){if(m>d)return;m>u&&(u=m)}else if(p>0){if(m<u)return;m<d&&(d=m)}return u>0&&(e[0]=o+u*f,e[1]=s+u*p),d<1&&(t[0]=o+d*f,t[1]=s+d*p),!0}}}}}var Ps=1e9,Fs=-Ps;function Is(e,t,n,r){function i(i,a){return e<=i&&i<=n&&t<=a&&a<=r}function a(i,a,s,l){var u=0,d=0;if(i==null||(u=o(i,s))!==(d=o(a,s))||c(i,a)<0^s>0)do l.point(u===0||u===3?e:n,u>1?r:t);while((u=(u+s+4)%4)!==d);else l.point(a[0],a[1])}function o(r,i){return co(r[0]-e)<no?i>0?0:3:co(r[0]-n)<no?i>0?2:1:co(r[1]-t)<no?+(i>0):i>0?3:2}function s(e,t){return c(e.x,t.x)}function c(e,t){var n=o(e,1),r=o(t,1);return n===r?n===0?t[1]-e[1]:n===1?e[0]-t[0]:n===2?e[1]-t[1]:t[0]-e[0]:n-r}return function(o){var c=o,l=vs(),u,d,f,p,m,h,g,_,v,y,b,x={point:S,lineStart:E,lineEnd:D,polygonStart:w,polygonEnd:T};function S(e,t){i(e,t)&&c.point(e,t)}function C(){for(var t=0,n=0,i=d.length;n<i;++n)for(var a=d[n],o=1,s=a.length,c=a[0],l,u,f=c[0],p=c[1];o<s;++o)l=f,u=p,c=a[o],f=c[0],p=c[1],u<=r?p>r&&(f-l)*(r-u)>(p-u)*(e-l)&&++t:p<=r&&(f-l)*(r-u)<(p-u)*(e-l)&&--t;return t}function w(){c=l,u=[],d=[],b=!0}function T(){var e=C(),t=b&&e,n=(u=to(u)).length;(t||n)&&(o.polygonStart(),t&&(o.lineStart(),a(null,null,1,o),o.lineEnd()),n&&xs(u,s,e,a,o),o.polygonEnd()),c=o,u=d=f=null}function E(){x.point=ee,d&&d.push(f=[]),y=!0,v=!1,g=_=NaN}function D(){u&&(ee(p,m),h&&v&&l.rejoin(),u.push(l.result())),x.point=S,v&&c.lineEnd()}function ee(a,o){var s=i(a,o);if(d&&f.push([a,o]),y)p=a,m=o,h=s,y=!1,s&&(c.lineStart(),c.point(a,o));else if(s&&v)c.point(a,o);else{var l=[g=Math.max(Fs,Math.min(Ps,g)),_=Math.max(Fs,Math.min(Ps,_))],u=[a=Math.max(Fs,Math.min(Ps,a)),o=Math.max(Fs,Math.min(Ps,o))];Ns(l,u,e,t,n,r)?(v||(c.lineStart(),c.point(l[0],l[1])),c.point(u[0],u[1]),s||c.lineEnd(),b=!1):s&&(c.lineStart(),c.point(a,o),b=!1)}g=a,_=o,v=s}return x}}var Ls,Rs,zs,Bs,Vs={sphere:xo,point:xo,lineStart:Hs,lineEnd:xo,polygonStart:xo,polygonEnd:xo};function Hs(){Vs.point=Ws,Vs.lineEnd=Us}function Us(){Vs.point=Vs.lineEnd=xo}function Ws(e,t){e*=J,t*=J,Rs=e,zs=X(t),Bs=Y(t),Vs.point=Gs}function Gs(e,t){e*=J,t*=J;var n=X(t),r=Y(t),i=co(e-Rs),a=Y(i),o=r*X(i),s=Bs*n-zs*r*a,c=zs*n+Bs*r*a;Ls.add(uo(go(o*o+s*s),c)),Rs=e,zs=n,Bs=r}function Ks(e){return Ls=new $a,Do(e,Vs),+Ls}var qs=[null,null],Js={type:`LineString`,coordinates:qs};function Ys(e,t){return qs[0]=e,qs[1]=t,Ks(Js)}var Xs={Feature:function(e,t){return Qs(e.geometry,t)},FeatureCollection:function(e,t){for(var n=e.features,r=-1,i=n.length;++r<i;)if(Qs(n[r].geometry,t))return!0;return!1}},Zs={Sphere:function(){return!0},Point:function(e,t){return $s(e.coordinates,t)},MultiPoint:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if($s(n[r],t))return!0;return!1},LineString:function(e,t){return ec(e.coordinates,t)},MultiLineString:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(ec(n[r],t))return!0;return!1},Polygon:function(e,t){return tc(e.coordinates,t)},MultiPolygon:function(e,t){for(var n=e.coordinates,r=-1,i=n.length;++r<i;)if(tc(n[r],t))return!0;return!1},GeometryCollection:function(e,t){for(var n=e.geometries,r=-1,i=n.length;++r<i;)if(Qs(n[r],t))return!0;return!1}};function Qs(e,t){return e&&Zs.hasOwnProperty(e.type)?Zs[e.type](e,t):!1}function $s(e,t){return Ys(e,t)===0}function ec(e,t){for(var n,r,i,a=0,o=e.length;a<o;a++){if(r=Ys(e[a],t),r===0||a>0&&(i=Ys(e[a],e[a-1]),i>0&&n<=i&&r<=i&&(n+r-i)*(1-((n-r)/i)**2)<ro*i))return!0;n=r}return!1}function tc(e,t){return!!ws(e.map(nc),rc(t))}function nc(e){return e=e.map(rc),e.pop(),e}function rc(e){return[e[0]*J,e[1]*J]}function ic(e,t){return(e&&Xs.hasOwnProperty(e.type)?Xs[e.type]:Qs)(e,t)}function ac(e,t){var n=e[0]*J,r=e[1]*J,i=t[0]*J,a=t[1]*J,o=Y(r),s=X(r),c=Y(a),l=X(a),u=o*Y(n),d=o*X(n),f=c*Y(i),p=c*X(i),m=2*yo(go(bo(a-r)+o*c*bo(i-n))),h=X(m),g=m?function(e){var t=X(e*=m)/h,n=X(m-e)/h,r=n*u+t*f,i=n*d+t*p,a=n*s+t*l;return[uo(i,r)*so,uo(a,go(r*r+i*i))*so]}:function(){return[n*so,r*so]};return g.distance=m,g}var oc=e=>e,sc=new $a,cc=new $a,lc,uc,dc,fc,pc={point:xo,lineStart:xo,lineEnd:xo,polygonStart:function(){pc.lineStart=mc,pc.lineEnd=_c},polygonEnd:function(){pc.lineStart=pc.lineEnd=pc.point=xo,sc.add(co(cc)),cc=new $a},result:function(){var e=sc/2;return sc=new $a,e}};function mc(){pc.point=hc}function hc(e,t){pc.point=gc,lc=dc=e,uc=fc=t}function gc(e,t){cc.add(fc*e-dc*t),dc=e,fc=t}function _c(){gc(lc,uc)}var vc=1/0,yc=vc,bc=-vc,xc=bc,Sc={point:Cc,lineStart:xo,lineEnd:xo,polygonStart:xo,polygonEnd:xo,result:function(){var e=[[vc,yc],[bc,xc]];return bc=xc=-(yc=vc=1/0),e}};function Cc(e,t){e<vc&&(vc=e),e>bc&&(bc=e),t<yc&&(yc=t),t>xc&&(xc=t)}var wc=0,Tc=0,Ec=0,Dc=0,Oc=0,kc=0,Ac=0,jc=0,Mc=0,Nc,Pc,Fc,Ic,Lc={point:Rc,lineStart:zc,lineEnd:Hc,polygonStart:function(){Lc.lineStart=Uc,Lc.lineEnd=Wc},polygonEnd:function(){Lc.point=Rc,Lc.lineStart=zc,Lc.lineEnd=Hc},result:function(){var e=Mc?[Ac/Mc,jc/Mc]:kc?[Dc/kc,Oc/kc]:Ec?[wc/Ec,Tc/Ec]:[NaN,NaN];return wc=Tc=Ec=Dc=Oc=kc=Ac=jc=Mc=0,e}};function Rc(e,t){wc+=e,Tc+=t,++Ec}function zc(){Lc.point=Bc}function Bc(e,t){Lc.point=Vc,Rc(Fc=e,Ic=t)}function Vc(e,t){var n=e-Fc,r=t-Ic,i=go(n*n+r*r);Dc+=i*(Fc+e)/2,Oc+=i*(Ic+t)/2,kc+=i,Rc(Fc=e,Ic=t)}function Hc(){Lc.point=Rc}function Uc(){Lc.point=Gc}function Wc(){Kc(Nc,Pc)}function Gc(e,t){Lc.point=Kc,Rc(Nc=Fc=e,Pc=Ic=t)}function Kc(e,t){var n=e-Fc,r=t-Ic,i=go(n*n+r*r);Dc+=i*(Fc+e)/2,Oc+=i*(Ic+t)/2,kc+=i,i=Ic*e-Fc*t,Ac+=i*(Fc+e),jc+=i*(Ic+t),Mc+=i*3,Rc(Fc=e,Ic=t)}function qc(e){this._context=e}qc.prototype={_radius:4.5,pointRadius:function(e){return this._radius=e,this},polygonStart:function(){this._line=0},polygonEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){this._line===0&&this._context.closePath(),this._point=NaN},point:function(e,t){switch(this._point){case 0:this._context.moveTo(e,t),this._point=1;break;case 1:this._context.lineTo(e,t);break;default:this._context.moveTo(e+this._radius,t),this._context.arc(e,t,this._radius,0,oo)}},result:xo};var Jc=new $a,Yc,Xc,Zc,Qc,$c,el={point:xo,lineStart:function(){el.point=tl},lineEnd:function(){Yc&&nl(Xc,Zc),el.point=xo},polygonStart:function(){Yc=!0},polygonEnd:function(){Yc=null},result:function(){var e=+Jc;return Jc=new $a,e}};function tl(e,t){el.point=nl,Xc=Qc=e,Zc=$c=t}function nl(e,t){Qc-=e,$c-=t,Jc.add(go(Qc*Qc+$c*$c)),Qc=e,$c=t}var rl,il,al,ol,sl=class{constructor(e){this._append=e==null?cl:ll(e),this._radius=4.5,this._=``}pointRadius(e){return this._radius=+e,this}polygonStart(){this._line=0}polygonEnd(){this._line=NaN}lineStart(){this._point=0}lineEnd(){this._line===0&&(this._+=`Z`),this._point=NaN}point(e,t){switch(this._point){case 0:this._append`M${e},${t}`,this._point=1;break;case 1:this._append`L${e},${t}`;break;default:if(this._append`M${e},${t}`,this._radius!==al||this._append!==il){let e=this._radius,t=this._;this._=``,this._append`m0,${e}a${e},${e} 0 1,1 0,${-2*e}a${e},${e} 0 1,1 0,${2*e}z`,al=e,il=this._append,ol=this._,this._=t}this._+=ol}}result(){let e=this._;return this._=``,e.length?e:null}};function cl(e){let t=1;this._+=e[0];for(let n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function ll(e){let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);if(t>15)return cl;if(t!==rl){let e=10**t;rl=t,il=function(t){let n=1;this._+=t[0];for(let r=t.length;n<r;++n)this._+=Math.round(arguments[n]*e)/e+t[n]}}return il}function ul(e,t){let n=3,r=4.5,i,a;function o(e){return e&&(typeof r==`function`&&a.pointRadius(+r.apply(this,arguments)),Do(e,i(a))),a.result()}return o.area=function(e){return Do(e,i(pc)),pc.result()},o.measure=function(e){return Do(e,i(el)),el.result()},o.bounds=function(e){return Do(e,i(Sc)),Sc.result()},o.centroid=function(e){return Do(e,i(Lc)),Lc.result()},o.projection=function(t){return arguments.length?(i=t==null?(e=null,oc):(e=t).stream,o):e},o.context=function(e){return arguments.length?(a=e==null?(t=null,new sl(n)):new qc(t=e),typeof r!=`function`&&a.pointRadius(r),o):t},o.pointRadius=function(e){return arguments.length?(r=typeof e==`function`?e:(a.pointRadius(+e),+e),o):r},o.digits=function(e){if(!arguments.length)return n;if(e==null)n=null;else{let t=Math.floor(e);if(!(t>=0))throw RangeError(`invalid digits: ${e}`);n=t}return t===null&&(a=new sl(n)),o},o.projection(e).digits(n).context(t)}function dl(e){return function(t){var n=new fl;for(var r in e)n[r]=e[r];return n.stream=t,n}}function fl(){}fl.prototype={constructor:fl,point:function(e,t){this.stream.point(e,t)},sphere:function(){this.stream.sphere()},lineStart:function(){this.stream.lineStart()},lineEnd:function(){this.stream.lineEnd()},polygonStart:function(){this.stream.polygonStart()},polygonEnd:function(){this.stream.polygonEnd()}};function pl(e,t,n){var r=e.clipExtent&&e.clipExtent();return e.scale(150).translate([0,0]),r!=null&&e.clipExtent(null),Do(n,e.stream(Sc)),t(Sc.result()),r!=null&&e.clipExtent(r),e}function ml(e,t,n){return pl(e,function(n){var r=t[1][0]-t[0][0],i=t[1][1]-t[0][1],a=Math.min(r/(n[1][0]-n[0][0]),i/(n[1][1]-n[0][1])),o=+t[0][0]+(r-a*(n[1][0]+n[0][0]))/2,s=+t[0][1]+(i-a*(n[1][1]+n[0][1]))/2;e.scale(150*a).translate([o,s])},n)}function hl(e,t,n){return ml(e,[[0,0],t],n)}function gl(e,t,n){return pl(e,function(n){var r=+t,i=r/(n[1][0]-n[0][0]),a=(r-i*(n[1][0]+n[0][0]))/2,o=-i*n[0][1];e.scale(150*i).translate([a,o])},n)}function _l(e,t,n){return pl(e,function(n){var r=+t,i=r/(n[1][1]-n[0][1]),a=-i*n[0][0],o=(r-i*(n[1][1]+n[0][1]))/2;e.scale(150*i).translate([a,o])},n)}var vl=16,yl=Y(30*J);function bl(e,t){return+t?Sl(e,t):xl(e)}function xl(e){return dl({point:function(t,n){t=e(t,n),this.stream.point(t[0],t[1])}})}function Sl(e,t){function n(r,i,a,o,s,c,l,u,d,f,p,m,h,g){var _=l-r,v=u-i,y=_*_+v*v;if(y>4*t&&h--){var b=o+f,x=s+p,S=c+m,C=go(b*b+x*x+S*S),w=yo(S/=C),T=co(co(S)-1)<no||co(a-d)<no?(a+d)/2:uo(x,b),E=e(T,w),D=E[0],ee=E[1],O=D-r,te=ee-i,ne=v*O-_*te;(ne*ne/y>t||co((_*O+v*te)/y-.5)>.3||o*f+s*p+c*m<yl)&&(n(r,i,a,o,s,c,D,ee,T,b/=C,x/=C,S,h,g),g.point(D,ee),n(D,ee,T,b,x,S,l,u,d,f,p,m,h,g))}}return function(t){var r,i,a,o,s,c,l,u,d,f,p,m,h={point:g,lineStart:_,lineEnd:y,polygonStart:function(){t.polygonStart(),h.lineStart=b},polygonEnd:function(){t.polygonEnd(),h.lineStart=_}};function g(n,r){n=e(n,r),t.point(n[0],n[1])}function _(){u=NaN,h.point=v,t.lineStart()}function v(r,i){var a=ko([r,i]),o=e(r,i);n(u,d,l,f,p,m,u=o[0],d=o[1],l=r,f=a[0],p=a[1],m=a[2],vl,t),t.point(u,d)}function y(){h.point=g,t.lineEnd()}function b(){_(),h.point=x,h.lineEnd=S}function x(e,t){v(r=e,t),i=u,a=d,o=f,s=p,c=m,h.point=v}function S(){n(u,d,l,f,p,m,i,a,r,o,s,c,vl,t),h.lineEnd=y,y()}return h}}var Cl=dl({point:function(e,t){this.stream.point(e*J,t*J)}});function wl(e){return dl({point:function(t,n){var r=e(t,n);return this.stream.point(r[0],r[1])}})}function Tl(e,t,n,r,i){function a(a,o){return a*=r,o*=i,[t+e*a,n-e*o]}return a.invert=function(a,o){return[(a-t)/e*r,(n-o)/e*i]},a}function El(e,t,n,r,i,a){if(!a)return Tl(e,t,n,r,i);var o=Y(a),s=X(a),c=o*e,l=s*e,u=o/e,d=s/e,f=(s*n-o*t)/e,p=(s*t+o*n)/e;function m(e,a){return e*=r,a*=i,[c*e-l*a+t,n-l*e-c*a]}return m.invert=function(e,t){return[r*(u*e-d*t+f),i*(p-d*e-u*t)]},m}function Dl(e){return Ol(function(){return e})()}function Ol(e){var t,n=150,r=480,i=250,a=0,o=0,s=0,c=0,l=0,u,d=0,f=1,p=1,m=null,h=Os,g=null,_,v,y,b=oc,x=.5,S,C,w,T,E;function D(e){return w(e[0]*J,e[1]*J)}function ee(e){return e=w.invert(e[0],e[1]),e&&[e[0]*so,e[1]*so]}D.stream=function(e){return T&&E===e?T:T=Cl(wl(u)(h(S(b(E=e)))))},D.preclip=function(e){return arguments.length?(h=e,m=void 0,te()):h},D.postclip=function(e){return arguments.length?(b=e,g=_=v=y=null,te()):b},D.clipAngle=function(e){return arguments.length?(h=+e?Ms(m=e*J):(m=null,Os),te()):m*so},D.clipExtent=function(e){return arguments.length?(b=e==null?(g=_=v=y=null,oc):Is(g=+e[0][0],_=+e[0][1],v=+e[1][0],y=+e[1][1]),te()):g==null?null:[[g,_],[v,y]]},D.scale=function(e){return arguments.length?(n=+e,O()):n},D.translate=function(e){return arguments.length?(r=+e[0],i=+e[1],O()):[r,i]},D.center=function(e){return arguments.length?(a=e[0]%360*J,o=e[1]%360*J,O()):[a*so,o*so]},D.rotate=function(e){return arguments.length?(s=e[0]%360*J,c=e[1]%360*J,l=e.length>2?e[2]%360*J:0,O()):[s*so,c*so,l*so]},D.angle=function(e){return arguments.length?(d=e%360*J,O()):d*so},D.reflectX=function(e){return arguments.length?(f=e?-1:1,O()):f<0},D.reflectY=function(e){return arguments.length?(p=e?-1:1,O()):p<0},D.precision=function(e){return arguments.length?(S=bl(C,x=e*e),te()):go(x)},D.fitExtent=function(e,t){return ml(D,e,t)},D.fitSize=function(e,t){return hl(D,e,t)},D.fitWidth=function(e,t){return gl(D,e,t)},D.fitHeight=function(e,t){return _l(D,e,t)};function O(){var e=El(n,0,0,f,p,d).apply(null,t(a,o)),m=El(n,r-e[0],i-e[1],f,p,d);return u=ds(s,c,l),C=ls(t,m),w=ls(u,C),S=bl(C,x),te()}function te(){return T=E=null,D}return function(){return t=e.apply(this,arguments),D.invert=t.invert&&ee,O()}}function kl(e){return function(t,n){var r=Y(t),i=Y(n),a=e(r*i);return a===1/0?[2,0]:[a*i*X(t),a*X(n)]}}function Al(e){return function(t,n){var r=go(t*t+n*n),i=e(r),a=X(i),o=Y(i);return[uo(t*a,r*o),yo(r&&n*a/r)]}}var jl=kl(function(e){return go(2/(1+e))});jl.invert=Al(function(e){return 2*yo(e/2)});var Ml=kl(function(e){return(e=vo(e))&&e/X(e)});Ml.invert=Al(function(e){return e});function Nl(e,t){return[e,mo(_o((io+t)/2))]}Nl.invert=function(e,t){return[e,2*lo(fo(t))-io]};function Pl(){return Fl(Nl).scale(961/oo)}function Fl(e){var t=Dl(e),n=t.center,r=t.scale,i=t.translate,a=t.clipExtent,o=null,s,c,l;t.scale=function(e){return arguments.length?(r(e),u()):r()},t.translate=function(e){return arguments.length?(i(e),u()):i()},t.center=function(e){return arguments.length?(n(e),u()):n()},t.clipExtent=function(e){return arguments.length?(e==null?o=s=c=l=null:(o=+e[0][0],s=+e[0][1],c=+e[1][0],l=+e[1][1]),u()):o==null?null:[[o,s],[c,l]]};function u(){var n=q*r(),i=t(hs(t.rotate()).invert([0,0]));return a(o==null?[[i[0]-n,i[1]-n],[i[0]+n,i[1]+n]]:e===Nl?[[Math.max(i[0]-n,o),s],[Math.min(i[0]+n,c),l]]:[[o,Math.max(i[1]-n,s)],[c,Math.min(i[1]+n,l)]])}return u()}function Il(e,t){return[e,t]}Il.invert=Il,go(3)/2;function Ll(e,t){return[Y(t)*X(e),X(t)]}Ll.invert=Al(yo);function Rl(){return Dl(Ll).scale(249.5).clipAngle(90+no)}function zl(e){return e}function Bl(e){if(e==null)return zl;var t,n,r=e.scale[0],i=e.scale[1],a=e.translate[0],o=e.translate[1];return function(e,s){s||(t=n=0);var c=2,l=e.length,u=Array(l);for(u[0]=(t+=e[0])*r+a,u[1]=(n+=e[1])*i+o;c<l;)u[c]=e[c],++c;return u}}function Vl(e,t){for(var n,r=e.length,i=r-t;i<--r;)n=e[i],e[i++]=e[r],e[r]=n}function Hl(e,t){return typeof t==`string`&&(t=e.objects[t]),t.type===`GeometryCollection`?{type:`FeatureCollection`,features:t.geometries.map(function(t){return Ul(e,t)})}:Ul(e,t)}function Ul(e,t){var n=t.id,r=t.bbox,i=t.properties==null?{}:t.properties,a=Wl(e,t);return n==null&&r==null?{type:`Feature`,properties:i,geometry:a}:r==null?{type:`Feature`,id:n,properties:i,geometry:a}:{type:`Feature`,id:n,bbox:r,properties:i,geometry:a}}function Wl(e,t){var n=Bl(e.transform),r=e.arcs;function i(e,t){t.length&&t.pop();for(var i=r[e<0?~e:e],a=0,o=i.length;a<o;++a)t.push(n(i[a],a));e<0&&Vl(t,o)}function a(e){return n(e)}function o(e){for(var t=[],n=0,r=e.length;n<r;++n)i(e[n],t);return t.length<2&&t.push(t[0]),t}function s(e){for(var t=o(e);t.length<4;)t.push(t[0]);return t}function c(e){return e.map(s)}function l(e){var t=e.type,n;switch(t){case`GeometryCollection`:return{type:t,geometries:e.geometries.map(l)};case`Point`:n=a(e.coordinates);break;case`MultiPoint`:n=e.coordinates.map(a);break;case`LineString`:n=o(e.arcs);break;case`MultiLineString`:n=e.arcs.map(o);break;case`Polygon`:n=c(e.arcs);break;case`MultiPolygon`:n=e.arcs.map(c);break;default:return null}return{type:t,coordinates:n}}return l(t)}function Gl(e,t){var n={},r={},i={},a=[],o=-1;t.forEach(function(n,r){var i=e.arcs[n<0?~n:n],a;i.length<3&&!i[1][0]&&!i[1][1]&&(a=t[++o],t[o]=n,t[r]=a)}),t.forEach(function(e){var t=s(e),n=t[0],a=t[1],o,c;if(o=i[n]){if(delete i[o.end],o.push(e),o.end=a,c=r[a]){delete r[c.start];var l=c===o?o:o.concat(c);r[l.start=o.start]=i[l.end=c.end]=l}else r[o.start]=i[o.end]=o}else if(o=r[a]){if(delete r[o.start],o.unshift(e),o.start=n,c=i[n]){delete i[c.end];var u=c===o?o:c.concat(o);r[u.start=c.start]=i[u.end=o.end]=u}else r[o.start]=i[o.end]=o}else o=[e],r[o.start=n]=i[o.end=a]=o});function s(t){var n=e.arcs[t<0?~t:t],r=n[0],i;return e.transform?(i=[0,0],n.forEach(function(e){i[0]+=e[0],i[1]+=e[1]})):i=n[n.length-1],t<0?[i,r]:[r,i]}function c(e,t){for(var r in e){var i=e[r];delete t[i.start],delete i.start,delete i.end,i.forEach(function(e){n[e<0?~e:e]=1}),a.push(i)}}return c(i,r),c(r,i),t.forEach(function(e){n[e<0?~e:e]||a.push([e])}),a}function Kl(e){return Wl(e,ql.apply(this,arguments))}function ql(e,t,n){var r,i,a;if(arguments.length>1)r=Jl(e,t,n);else for(i=0,r=Array(a=e.arcs.length);i<a;++i)r[i]=i;return{type:`MultiLineString`,arcs:Gl(e,r)}}function Jl(e,t,n){var r=[],i=[],a;function o(e){var t=e<0?~e:e;(i[t]||(i[t]=[])).push({i:e,g:a})}function s(e){e.forEach(o)}function c(e){e.forEach(s)}function l(e){e.forEach(c)}function u(e){switch(a=e,e.type){case`GeometryCollection`:e.geometries.forEach(u);break;case`LineString`:s(e.arcs);break;case`MultiLineString`:case`Polygon`:c(e.arcs);break;case`MultiPolygon`:l(e.arcs)}}return u(t),i.forEach(n==null?function(e){r.push(e[0].i)}:function(e){n(e[0].g,e[e.length-1].g)&&r.push(e[0].i)}),r}var Yl=[{c:`AF`,n:4,name:`Afghanistan`,r:`Asie`,ll:[65.93,33.82],k:7.5},{c:`ZA`,n:710,name:`Afrique du Sud`,r:`Afrique`,ll:[25.19,-28.97],k:6.3},{c:`AL`,n:8,name:`Albanie`,r:`Europe`,ll:[20.05,41.13],k:28},{c:`DZ`,n:12,name:`Algérie`,r:`Afrique`,ll:[2.63,28.06],k:4.9},{c:`DE`,n:276,name:`Allemagne`,r:`Europe`,ll:[10.35,51.03],k:11.8},{c:`AD`,n:20,name:`Andorre`,r:`Europe`,ll:[1.56,42.54],k:28},{c:`AO`,n:24,name:`Angola`,r:`Afrique`,ll:[17.56,-12.31],k:7.4},{c:`AI`,n:660,name:`Anguilla`,r:`Amérique du Nord`,ll:[-63.07,18.22],k:28},{c:`AG`,n:28,name:`Antigua-et-Barbuda`,r:`Amérique du Nord`,ll:[-61.79,17.08],k:28},{c:`SA`,n:682,name:`Arabie saoudite`,r:`Moyen-Orient`,ll:[44.67,24.09],k:4.7},{c:`AR`,n:32,name:`Argentine`,r:`Amérique du Sud`,ll:[-64.75,-34.54],k:2.9},{c:`AM`,n:51,name:`Arménie`,r:`Europe`,ll:[44.94,40.29],k:28},{c:`AW`,n:533,name:`Aruba`,r:`Amérique du Nord`,ll:[-69.98,12.52],k:28},{c:`AU`,n:36,name:`Australie`,r:`Océanie`,ll:[134.21,-25.63],k:2.5},{c:`AT`,n:40,name:`Autriche`,r:`Europe`,ll:[14.11,47.59],k:17.5},{c:`AZ`,n:31,name:`Azerbaïdjan`,r:`Europe`,ll:[47.67,40.34],k:22},{c:`BS`,n:44,name:`Bahamas`,r:`Amérique du Nord`,ll:[-77.28,26.42],k:28},{c:`BH`,n:48,name:`Bahreïn`,r:`Moyen-Orient`,ll:[50.54,26.04],k:28},{c:`BD`,n:50,name:`Bangladesh`,r:`Asie`,ll:[90.23,23.89],k:15.6},{c:`BB`,n:52,name:`Barbade`,r:`Amérique du Nord`,ll:[-59.56,13.18],k:28},{c:`BE`,n:56,name:`Belgique`,r:`Europe`,ll:[4.65,50.64],k:28},{c:`BZ`,n:84,name:`Belize`,r:`Amérique du Nord`,ll:[-88.72,17.19],k:28},{c:`BJ`,n:204,name:`Bénin`,r:`Afrique`,ll:[2.33,9.64],k:14.6},{c:`BM`,n:60,name:`Bermudes`,r:`Amérique du Nord`,ll:[-64.76,32.31],k:28},{c:`BT`,n:64,name:`Bhoutan`,r:`Asie`,ll:[90.4,27.41],k:28},{c:`BY`,n:112,name:`Biélorussie`,r:`Europe`,ll:[28.02,53.52],k:15.9},{c:`BO`,n:68,name:`Bolivie`,r:`Amérique du Sud`,ll:[-64.7,-16.68],k:6.8},{c:`BA`,n:70,name:`Bosnie-Herzégovine`,r:`Europe`,ll:[17.77,44.17],k:28},{c:`BW`,n:72,name:`Botswana`,r:`Afrique`,ll:[23.81,-22.17],k:9.9},{c:`BR`,n:76,name:`Brésil`,r:`Amérique du Sud`,ll:[-53.24,-10.69],k:2.3},{c:`BN`,n:96,name:`Brunei`,r:`Asie`,ll:[114.59,4.49],k:28},{c:`BG`,n:100,name:`Bulgarie`,r:`Europe`,ll:[25.21,42.77],k:19.6},{c:`BF`,n:854,name:`Burkina Faso`,r:`Afrique`,ll:[-1.76,12.27],k:11.6},{c:`BI`,n:108,name:`Burundi`,r:`Afrique`,ll:[29.88,-3.36],k:28},{c:`KH`,n:116,name:`Cambodge`,r:`Asie`,ll:[104.91,12.72],k:17.4},{c:`CM`,n:120,name:`Cameroun`,r:`Afrique`,ll:[12.73,5.68],k:7.9},{c:`CA`,n:124,name:`Canada`,r:`Amérique du Nord`,ll:[-99,58.59],k:2},{c:`CV`,n:132,name:`Cap-Vert`,r:`Afrique`,ll:[-23.64,15.08],k:28},{c:`CL`,n:152,name:`Chili`,r:`Amérique du Sud`,ll:[-70.95,-34.36],k:2.5},{c:`CN`,n:156,name:`Chine`,r:`Asie`,ll:[103.35,36.76],k:1.8},{c:`CY`,n:196,name:`Chypre`,r:`Europe`,ll:[33.01,34.92],k:28},{c:`CO`,n:170,name:`Colombie`,r:`Amérique du Sud`,ll:[-73.08,3.9],k:5.4},{c:`KM`,n:174,name:`Comores`,r:`Afrique`,ll:[43.34,-11.65],k:28},{c:`CG`,n:178,name:`Congo-Brazzaville`,r:`Afrique`,ll:[15.22,-.84],k:10.4},{c:`CD`,n:180,name:`Congo-Kinshasa`,r:`Afrique`,ll:[23.64,-2.87],k:4.7},{c:`KP`,n:408,name:`Corée du Nord`,r:`Asie`,ll:[127.16,40.14],k:17},{c:`KR`,n:410,name:`Corée du Sud`,r:`Asie`,ll:[127.87,36.45],k:20.9},{c:`CR`,n:188,name:`Costa Rica`,r:`Amérique du Nord`,ll:[-84.19,9.98],k:27.3},{c:`CI`,n:384,name:`Côte d’Ivoire`,r:`Afrique`,ll:[-5.57,7.63],k:14.1},{c:`HR`,n:191,name:`Croatie`,r:`Europe`,ll:[16.42,45.16],k:21.7},{c:`CU`,n:192,name:`Cuba`,r:`Amérique du Nord`,ll:[-78.91,21.63],k:9},{c:`CW`,n:531,name:`Curaçao`,r:`Amérique du Nord`,ll:[-68.97,12.2],k:28},{c:`DK`,n:208,name:`Danemark`,r:`Europe`,ll:[9.35,56.23],k:28},{c:`DJ`,n:262,name:`Djibouti`,r:`Afrique`,ll:[42.56,11.75],k:28},{c:`DM`,n:212,name:`Dominique`,r:`Amérique du Nord`,ll:[-61.36,15.44],k:28},{c:`EG`,n:818,name:`Égypte`,r:`Afrique`,ll:[29.88,26.46],k:8.3},{c:`AE`,n:784,name:`Émirats arabes unis`,r:`Moyen-Orient`,ll:[54.3,23.9],k:20.4},{c:`EC`,n:218,name:`Équateur`,r:`Amérique du Sud`,ll:[-78.39,-1.44],k:14},{c:`ER`,n:232,name:`Érythrée`,r:`Afrique`,ll:[38.85,15.36],k:14},{c:`ES`,n:724,name:`Espagne`,r:`Europe`,ll:[-3.57,40.37],k:9.4},{c:`EE`,n:233,name:`Estonie`,r:`Europe`,ll:[25.84,58.68],k:28},{c:`SZ`,n:748,name:`Eswatini`,r:`Afrique`,ll:[31.48,-26.56],k:28},{c:`VA`,n:336,name:`État de la Cité du Vatican`,r:`Europe`,ll:[12.43,41.9],k:28},{c:`US`,n:840,name:`États-Unis`,r:`Amérique du Nord`,ll:[-98.82,39.89],k:2},{c:`ET`,n:231,name:`Éthiopie`,r:`Afrique`,ll:[39.61,8.61],k:6.1},{c:`FJ`,n:242,name:`Fidji`,r:`Océanie`,ll:[-179.96,-16.49],k:1.8},{c:`FI`,n:246,name:`Finlande`,r:`Europe`,ll:[26.21,64.26],k:8.8},{c:`FR`,n:250,name:`France`,r:`Europe`,ll:[2.46,46.57],k:10.1},{c:`GA`,n:266,name:`Gabon`,r:`Afrique`,ll:[11.79,-.59],k:14.5},{c:`GM`,n:270,name:`Gambie`,r:`Afrique`,ll:[-15.4,13.45],k:28},{c:`GE`,n:268,name:`Géorgie`,r:`Europe`,ll:[43.52,42.17],k:18.1},{c:`GH`,n:288,name:`Ghana`,r:`Afrique`,ll:[-1.22,7.95],k:14.1},{c:`GR`,n:300,name:`Grèce`,r:`Europe`,ll:[22.57,39.46],k:17},{c:`GD`,n:308,name:`Grenade`,r:`Amérique du Nord`,ll:[-61.68,12.12],k:28},{c:`GL`,n:304,name:`Groenland`,r:`Amérique du Nord`,ll:[-41.8,73.08],k:3.8},{c:`GU`,n:316,name:`Guam`,r:`Océanie`,ll:[144.77,13.44],k:28},{c:`GT`,n:320,name:`Guatemala`,r:`Amérique du Nord`,ll:[-90.37,15.69],k:22.1},{c:`GG`,n:831,name:`Guernesey`,r:`Europe`,ll:[-2.57,49.47],k:28},{c:`GN`,n:324,name:`Guinée`,r:`Afrique`,ll:[-10.93,10.44],k:12.4},{c:`GQ`,n:226,name:`Guinée équatoriale`,r:`Afrique`,ll:[10.47,1.57],k:28},{c:`GW`,n:624,name:`Guinée-Bissau`,r:`Afrique`,ll:[-14.92,12.06],k:28},{c:`GY`,n:328,name:`Guyana`,r:`Amérique du Sud`,ll:[-58.98,4.79],k:12.3},{c:`HT`,n:332,name:`Haïti`,r:`Amérique du Nord`,ll:[-72.68,18.93],k:28},{c:`HN`,n:340,name:`Honduras`,r:`Amérique du Nord`,ll:[-86.62,14.83],k:15},{c:`HU`,n:348,name:`Hongrie`,r:`Europe`,ll:[19.38,47.17],k:19.5},{c:`IM`,n:833,name:`Île de Man`,r:`Europe`,ll:[-4.54,54.22],k:28},{c:`NF`,n:574,name:`Île Norfolk`,r:`Océanie`,ll:[167.95,-29.05],k:28},{c:`AX`,n:248,name:`Îles Åland`,r:`Europe`,ll:[19.94,60.23],k:28},{c:`KY`,n:136,name:`Îles Caïmans`,r:`Amérique du Nord`,ll:[-81.29,19.32],k:28},{c:`CK`,n:184,name:`Îles Cook`,r:`Océanie`,ll:[-159.79,-21.22],k:28},{c:`FO`,n:234,name:`Îles Féroé`,r:`Europe`,ll:[-6.88,62.17],k:28},{c:`FK`,n:238,name:`Îles Malouines`,r:`Amérique du Sud`,ll:[-58.76,-51.74],k:28},{c:`MP`,n:580,name:`Îles Mariannes du Nord`,r:`Océanie`,ll:[145.74,15.18],k:28},{c:`MH`,n:584,name:`Îles Marshall`,r:`Océanie`,ll:[171.19,7.11],k:28},{c:`PN`,n:612,name:`Îles Pitcairn`,r:`Amérique du Sud`,ll:[-128.32,-24.36],k:28},{c:`SB`,n:90,name:`Îles Salomon`,r:`Océanie`,ll:[159.19,-8.03],k:28},{c:`TC`,n:796,name:`Îles Turques-et-Caïques`,r:`Amérique du Nord`,ll:[-71.74,21.81],k:28},{c:`VG`,n:92,name:`Îles Vierges britanniques`,r:`Amérique du Nord`,ll:[-64.4,18.49],k:28},{c:`VI`,n:850,name:`Îles Vierges des États-Unis`,r:`Amérique du Nord`,ll:[-64.77,17.74],k:28},{c:`IN`,n:356,name:`Inde`,r:`Asie`,ll:[79.53,22.8],k:3.3},{c:`ID`,n:360,name:`Indonésie`,r:`Asie`,ll:[101.52,-.45],k:7.8},{c:`IQ`,n:368,name:`Irak`,r:`Moyen-Orient`,ll:[43.77,33.01],k:10.8},{c:`IR`,n:364,name:`Iran`,r:`Moyen-Orient`,ll:[54.44,32.53],k:5.5},{c:`IE`,n:372,name:`Irlande`,r:`Europe`,ll:[-8.14,53.16],k:23.1},{c:`IS`,n:352,name:`Islande`,r:`Europe`,ll:[-18.58,65],k:19.5},{c:`IL`,n:376,name:`Israël`,r:`Moyen-Orient`,ll:[35,31.45],k:22.8},{c:`IT`,n:380,name:`Italie`,r:`Europe`,ll:[12.3,43.49],k:9.8},{c:`JM`,n:388,name:`Jamaïque`,r:`Amérique du Nord`,ll:[-77.31,18.16],k:28},{c:`JP`,n:392,name:`Japon`,r:`Asie`,ll:[137.88,36.63],k:10.1},{c:`JE`,n:832,name:`Jersey`,r:`Europe`,ll:[-2.13,49.22],k:28},{c:`JO`,n:400,name:`Jordanie`,r:`Moyen-Orient`,ll:[36.76,31.24],k:21.5},{c:`KZ`,n:398,name:`Kazakhstan`,r:`Asie`,ll:[67.25,48.36],k:3.3},{c:`KE`,n:404,name:`Kenya`,r:`Afrique`,ll:[37.8,.6],k:8.8},{c:`KG`,n:417,name:`Kirghizstan`,r:`Asie`,ll:[74.51,41.47],k:10.9},{c:`KI`,n:296,name:`Kiribati`,r:`Océanie`,ll:[-157.37,1.85],k:28},{c:`KW`,n:414,name:`Koweït`,r:`Moyen-Orient`,ll:[47.56,29.32],k:28},{c:`LA`,n:418,name:`Laos`,r:`Asie`,ll:[103.78,18.49],k:10.5},{c:`LS`,n:426,name:`Lesotho`,r:`Afrique`,ll:[28.23,-29.58],k:28},{c:`LV`,n:428,name:`Lettonie`,r:`Europe`,ll:[24.92,56.86],k:22.9},{c:`LB`,n:422,name:`Liban`,r:`Moyen-Orient`,ll:[35.88,33.92],k:28},{c:`LR`,n:430,name:`Liberia`,r:`Afrique`,ll:[-9.32,6.45],k:21.5},{c:`LY`,n:434,name:`Libye`,r:`Afrique`,ll:[18.07,27.02],k:6.4},{c:`LI`,n:438,name:`Liechtenstein`,r:`Europe`,ll:[9.54,47.14],k:28},{c:`LT`,n:440,name:`Lituanie`,r:`Europe`,ll:[23.9,55.32],k:27.6},{c:`LU`,n:442,name:`Luxembourg`,r:`Europe`,ll:[6.07,49.77],k:28},{c:`MK`,n:807,name:`Macédoine du Nord`,r:`Europe`,ll:[21.68,41.6],k:28},{c:`MG`,n:450,name:`Madagascar`,r:`Afrique`,ll:[46.74,-19.32],k:6.7},{c:`MY`,n:458,name:`Malaisie`,r:`Asie`,ll:[114.72,3.62],k:9.3},{c:`MW`,n:454,name:`Malawi`,r:`Afrique`,ll:[34.28,-13.21],k:11.6},{c:`MV`,n:462,name:`Maldives`,r:`Asie`,ll:[73.5,4.2],k:28},{c:`ML`,n:466,name:`Mali`,r:`Afrique`,ll:[-3.59,17.32],k:5.7},{c:`MT`,n:470,name:`Malte`,r:`Europe`,ll:[14.44,35.89],k:28},{c:`MA`,n:504,name:`Maroc`,r:`Afrique`,ll:[-8.73,29.77],k:6.2},{c:`MU`,n:480,name:`Maurice`,r:`Afrique`,ll:[57.57,-20.28],k:28},{c:`MR`,n:478,name:`Mauritanie`,r:`Afrique`,ll:[-10.37,20.22],k:7.2},{c:`MX`,n:484,name:`Mexique`,r:`Amérique du Nord`,ll:[-102.15,23.92],k:3.2},{c:`FM`,n:583,name:`Micronésie`,r:`Océanie`,ll:[158.23,6.89],k:28},{c:`MD`,n:498,name:`Moldavie`,r:`Europe`,ll:[28.47,47.19],k:28},{c:`MC`,n:492,name:`Monaco`,r:`Europe`,ll:[7.41,43.75],k:28},{c:`MN`,n:496,name:`Mongolie`,r:`Asie`,ll:[103.12,46.96],k:4.1},{c:`ME`,n:499,name:`Monténégro`,r:`Europe`,ll:[19.24,42.79],k:28},{c:`MS`,n:500,name:`Montserrat`,r:`Amérique du Nord`,ll:[-62.19,16.74],k:28},{c:`MZ`,n:508,name:`Mozambique`,r:`Afrique`,ll:[35.6,-17.2],k:5.5},{c:`MM`,n:104,name:`Myanmar (Birmanie)`,r:`Asie`,ll:[96.49,21.15],k:4.9},{c:`NA`,n:516,name:`Namibie`,r:`Afrique`,ll:[17.2,-22.07],k:7.2},{c:`NR`,n:520,name:`Nauru`,r:`Océanie`,ll:[166.93,-.52],k:28},{c:`NP`,n:524,name:`Népal`,r:`Asie`,ll:[83.95,28.26],k:12.6},{c:`NI`,n:558,name:`Nicaragua`,r:`Amérique du Nord`,ll:[-85.03,12.85],k:20.5},{c:`NE`,n:562,name:`Niger`,r:`Afrique`,ll:[9.33,17.41],k:6},{c:`NG`,n:566,name:`Nigeria`,r:`Afrique`,ll:[8.08,9.59],k:7.6},{c:`NU`,n:570,name:`Niue`,r:`Océanie`,ll:[-169.87,-19.05],k:28},{c:`NO`,n:578,name:`Norvège`,r:`Europe`,ll:[12.16,63.79],k:6.9},{c:`NC`,n:540,name:`Nouvelle-Calédonie`,r:`Océanie`,ll:[165.48,-21.32],k:28},{c:`NZ`,n:554,name:`Nouvelle-Zélande`,r:`Océanie`,ll:[170.61,-43.95],k:14.7},{c:`OM`,n:512,name:`Oman`,r:`Moyen-Orient`,ll:[56.06,20.56],k:10.8},{c:`UG`,n:800,name:`Ouganda`,r:`Afrique`,ll:[32.37,1.27],k:15.8},{c:`UZ`,n:860,name:`Ouzbékistan`,r:`Asie`,ll:[63.29,41.78],k:7},{c:`PK`,n:586,name:`Pakistan`,r:`Asie`,ll:[69.17,29.88],k:6.4},{c:`PW`,n:585,name:`Palaos`,r:`Asie`,ll:[134.58,7.51],k:28},{c:`PA`,n:591,name:`Panama`,r:`Amérique du Nord`,ll:[-80.11,8.53],k:15.6},{c:`PG`,n:598,name:`Papouasie-Nouvelle-Guinée`,r:`Océanie`,ll:[144.23,-6.6],k:9.1},{c:`PY`,n:600,name:`Paraguay`,r:`Amérique du Sud`,ll:[-58.44,-23.21],k:10.9},{c:`NL`,n:528,name:`Pays-Bas`,r:`Europe`,ll:[5.63,52.28],k:28},{c:`PE`,n:604,name:`Pérou`,r:`Amérique du Sud`,ll:[-74.42,-9.11],k:4.9},{c:`PH`,n:608,name:`Philippines`,r:`Asie`,ll:[121.42,15.95],k:14.9},{c:`PL`,n:616,name:`Pologne`,r:`Europe`,ll:[19.42,52.11],k:14.7},{c:`PF`,n:258,name:`Polynésie française`,r:`Océanie`,ll:[-149.42,-17.66],k:28},{c:`PR`,n:630,name:`Porto Rico`,r:`Amérique du Nord`,ll:[-66.48,18.23],k:28},{c:`PT`,n:620,name:`Portugal`,r:`Europe`,ll:[-7.98,39.65],k:17.5},{c:`QA`,n:634,name:`Qatar`,r:`Moyen-Orient`,ll:[51.18,25.3],k:28},{c:`HK`,n:344,name:`R.A.S. chinoise de Hong Kong`,r:`Asie`,ll:[114.14,22.44],k:28},{c:`MO`,n:446,name:`R.A.S. chinoise de Macao`,r:`Asie`,ll:[113.51,22.22],k:28},{c:`CF`,n:140,name:`République centrafricaine`,r:`Afrique`,ll:[20.46,6.57],k:7},{c:`DO`,n:214,name:`République dominicaine`,r:`Amérique du Nord`,ll:[-70.51,18.9],k:26},{c:`RO`,n:642,name:`Roumanie`,r:`Europe`,ll:[24.98,45.85],k:13.7},{c:`UK`,n:826,name:`Royaume-Uni`,r:`Europe`,ll:[-2.41,53.83],k:10.4},{c:`RU`,n:643,name:`Russie`,r:`Europe`,ll:[95.53,65.89],k:1.8},{c:`RW`,n:646,name:`Rwanda`,r:`Afrique`,ll:[29.92,-1.99],k:28},{c:`EH`,n:732,name:`Sahara occidental`,r:`Afrique`,ll:[-12.27,24.21],k:11.7},{c:`BL`,n:652,name:`Saint-Barthélemy`,r:`Amérique du Nord`,ll:[-62.84,17.9],k:28},{c:`KN`,n:659,name:`Saint-Christophe-et-Niévès`,r:`Amérique du Nord`,ll:[-62.75,17.33],k:28},{c:`SM`,n:674,name:`Saint-Marin`,r:`Europe`,ll:[12.46,43.94],k:28},{c:`MF`,n:663,name:`Saint-Martin`,r:`Amérique du Nord`,ll:[-63.06,18.09],k:28},{c:`SX`,n:534,name:`Saint-Martin (partie néerlandaise)`,r:`Amérique du Nord`,ll:[-63.06,18.05],k:28},{c:`PM`,n:666,name:`Saint-Pierre-et-Miquelon`,r:`Amérique du Nord`,ll:[-56.33,46.94],k:28},{c:`VC`,n:670,name:`Saint-Vincent-et-les Grenadines`,r:`Amérique du Nord`,ll:[-61.2,13.25],k:28},{c:`SH`,n:654,name:`Sainte-Hélène`,r:`Afrique`,ll:[-5.72,-15.96],k:28},{c:`LC`,n:662,name:`Sainte-Lucie`,r:`Amérique du Nord`,ll:[-60.97,13.89],k:28},{c:`SV`,n:222,name:`Salvador`,r:`Amérique du Nord`,ll:[-88.87,13.74],k:28},{c:`WS`,n:882,name:`Samoa`,r:`Océanie`,ll:[-172.44,-13.63],k:28},{c:`AS`,n:16,name:`Samoa américaines`,r:`Océanie`,ll:[-170.72,-14.3],k:28},{c:`ST`,n:678,name:`Sao Tomé-et-Principe`,r:`Afrique`,ll:[6.61,.24],k:28},{c:`SN`,n:686,name:`Sénégal`,r:`Afrique`,ll:[-14.47,14.36],k:15.1},{c:`RS`,n:688,name:`Serbie`,r:`Europe`,ll:[20.81,44.21],k:22.9},{c:`SC`,n:690,name:`Seychelles`,r:`Afrique`,ll:[55.48,-4.66],k:28},{c:`SL`,n:694,name:`Sierra Leone`,r:`Afrique`,ll:[-11.79,8.57],k:28},{c:`SG`,n:702,name:`Singapour`,r:`Asie`,ll:[103.82,1.36],k:28},{c:`SK`,n:703,name:`Slovaquie`,r:`Europe`,ll:[19.47,48.71],k:24},{c:`SI`,n:705,name:`Slovénie`,r:`Europe`,ll:[14.8,46.12],k:28},{c:`SO`,n:706,name:`Somalie`,r:`Afrique`,ll:[45.68,4.74],k:6.6},{c:`SD`,n:729,name:`Soudan`,r:`Afrique`,ll:[29.91,15.97],k:5.6},{c:`SS`,n:728,name:`Soudan du Sud`,r:`Afrique`,ll:[30.25,7.31],k:8.2},{c:`LK`,n:144,name:`Sri Lanka`,r:`Asie`,ll:[80.7,7.61],k:23.3},{c:`SE`,n:752,name:`Suède`,r:`Europe`,ll:[16.25,62.43],k:6.6},{c:`CH`,n:756,name:`Suisse`,r:`Europe`,ll:[8.21,46.8],k:28},{c:`SR`,n:740,name:`Suriname`,r:`Amérique du Sud`,ll:[-55.91,4.13],k:21.7},{c:`SY`,n:760,name:`Syrie`,r:`Moyen-Orient`,ll:[38.49,35.02],k:16.7},{c:`TJ`,n:762,name:`Tadjikistan`,r:`Asie`,ll:[71.03,38.53],k:14.8},{c:`TW`,n:158,name:`Taïwan`,r:`Asie`,ll:[120.96,23.75],k:26.8},{c:`TZ`,n:834,name:`Tanzanie`,r:`Afrique`,ll:[34.79,-6.27],k:8.1},{c:`TD`,n:148,name:`Tchad`,r:`Afrique`,ll:[18.64,15.28],k:5.6},{c:`CZ`,n:203,name:`Tchéquie`,r:`Europe`,ll:[15.32,49.74],k:20.7},{c:`PS`,n:275,name:`Territoires palestiniens`,r:`Moyen-Orient`,ll:[35.25,31.95],k:28},{c:`TH`,n:764,name:`Thaïlande`,r:`Asie`,ll:[101,15.1],k:6.1},{c:`TL`,n:626,name:`Timor oriental`,r:`Asie`,ll:[125.92,-8.81],k:28},{c:`TG`,n:768,name:`Togo`,r:`Afrique`,ll:[.96,8.52],k:17.9},{c:`TO`,n:776,name:`Tonga`,r:`Océanie`,ll:[-175.22,-21.17],k:28},{c:`TT`,n:780,name:`Trinité-et-Tobago`,r:`Amérique du Nord`,ll:[-61.29,10.42],k:28},{c:`TN`,n:788,name:`Tunisie`,r:`Afrique`,ll:[9.55,34.09],k:12.7},{c:`TM`,n:795,name:`Turkménistan`,r:`Asie`,ll:[59.45,39.13],k:8.2},{c:`TR`,n:792,name:`Turquie`,r:`Moyen-Orient`,ll:[35.41,39.06],k:6.2},{c:`UA`,n:804,name:`Ukraine`,r:`Europe`,ll:[31.32,49.2],k:7.7},{c:`UY`,n:858,name:`Uruguay`,r:`Amérique du Sud`,ll:[-56.03,-32.79],k:18.6},{c:`VU`,n:548,name:`Vanuatu`,r:`Océanie`,ll:[166.85,-15.23],k:28},{c:`VE`,n:862,name:`Venezuela`,r:`Amérique du Sud`,ll:[-66.18,7.12],k:6.7},{c:`VN`,n:704,name:`Viêt Nam`,r:`Asie`,ll:[106.35,16.55],k:6.1},{c:`WF`,n:876,name:`Wallis-et-Futuna`,r:`Océanie`,ll:[-178.13,-14.29],k:28},{c:`YE`,n:887,name:`Yémen`,r:`Moyen-Orient`,ll:[47.52,15.94],k:9},{c:`ZM`,n:894,name:`Zambie`,r:`Afrique`,ll:[27.81,-13.46],k:7.9},{c:`ZW`,n:716,name:`Zimbabwe`,r:`Afrique`,ll:[29.85,-19],k:12.2}],Xl=`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,Zl=`precision highp float;
uniform vec2 uC;uniform float uS;uniform vec2 uRot;uniform vec3 uSun;uniform float uFade;uniform float uHave;uniform float uTexW;
uniform sampler2D uDay;uniform sampler2D uNight;uniform sampler2D uOcean;
const float PI=3.14159265;const float TAU=6.2831853;
/* hasard stable par cellule (ne dépend que de la cellule : les points restent ancrés au sol) */
float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
vec2 h22(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.xx+p3.yz)*p3.zy);}
/* LUMIÈRES DE VILLES NETTES AU ZOOM : la texture ne donne que la densité ; chaque cellule de la grille (D cellules
   par pixel de texture) porte au plus un foyer lumineux, placé au hasard, d'autant plus probable et brillant que la
   zone est dense. Chaque foyer est un petit point net (rayon ~1 px écran) + un léger halo. */
float cityDots(vec2 uv,float lat,float D,float pxPerTexel){
  vec2 G=vec2(uTexW*D,uTexW*D*.5);vec2 g=uv*G;vec2 c0=floor(g);float pc=pxPerTexel/D;float cl=max(cos(lat),.05);float s=0.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 c=c0+vec2(float(i),float(j));
    float dens=texture2D(uNight,(c+.5)/G).r;
    if(h12(c+17.)>smoothstep(.03,.55,dens))continue;
    vec2 pt=c+.15+.7*h22(c);vec2 dd=(g-pt)*pc;dd.x*=cl;float d2=dot(dd,dd);
    s+=(.45+.75*dens)*(exp(-d2*.9)+.12*exp(-sqrt(d2)*.45));
  }
  return s;
}
void main(){
  vec2 p=(gl_FragCoord.xy-uC)/uS;float r=length(p);float aa=1.6/uS;
  vec3 L=normalize(uSun);vec2 s2=normalize(L.xy+vec2(1e-5));
  float facing=dot(p/max(r,1e-4),s2)*.5+.5;float lit=smoothstep(.18,.98,facing);
  vec3 atm=vec3(.30,.56,1.);
  float h=max(r-1.,0.);
  float g=exp(-h*46.)*(.10+1.05*lit)+exp(-h*10.)*.07*lit;
  if(r>1.+aa){ if(g<.003)discard; gl_FragColor=vec4(atm*g,min(g,1.)); return; }
  float z=sqrt(max(0.,1.-r*r));vec3 n=vec3(p,z);
  float cl=cos(uRot.y),sl=sin(uRot.y);
  float X=n.z*cl-n.y*sl;float Zg=n.z*sl+n.y*cl;
  float lat=asin(clamp(Zg,-1.,1.));float lon=atan(n.x,X)+uRot.x;
  float u=lon/TAU+.5;float uA=fract(u);float v=.5-lat/PI;
#ifdef HAVE_GRAD
  float q=max(X*X+n.x*n.x,1e-5);
  vec2 gx=vec2((X*dFdx(n.x)-n.x*dFdx(X))/q/TAU,dFdx(v));
  vec2 gy=vec2((X*dFdy(n.x)-n.x*dFdy(X))/q/TAU,dFdy(v));
  vec2 uv=vec2(uA,v);
#define S0(t) texture2DGradEXT(t,uv,gx,gy)
#define SB(t) texture2DGradEXT(t,uv,gx*4.6,gy*4.6)
#else
#ifdef HAVE_DER
  float uB=fract(u+.5)-.5;vec2 uv=vec2(fwidth(uA)<fwidth(uB)-.001?uA:uB,v);
#else
  vec2 uv=vec2(uA,v);
#endif
#define S0(t) texture2D(t,uv)
#define SB(t) texture2D(t,uv,2.2)
#endif
  float ndl=dot(n,L);
  float day=smoothstep(-.06,.22,ndl);
  vec3 dc=uHave>.5?S0(uDay).rgb:vec3(.05,.07,.1);
  float oc=uHave>.5?S0(uOcean).r:1.;
  float li=uHave>.5?S0(uNight).r:0.;
  float bl=uHave>.5?SB(uNight).r:0.;
  dc=pow(dc,vec3(1.22))*vec3(.84,.88,.96);
  vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(max(dot(n,H),0.),140.)*oc*.26;
  vec3 dayc=dc*(.05+1.08*max(ndl,0.))+sp*vec3(1.,.88,.7);
  vec3 gold=vec3(1.,.69,.33);
  vec3 lights=gold*(pow(li,1.35)*1.55+bl*.85)+vec3(1.,.93,.8)*pow(li,3.)*.6;
  /* au zoom : la texture s'étirerait en taches floues → on passe en fondu aux foyers lumineux nets */
  float ppt=uS*TAU/uTexW;float wP=uHave>.5?smoothstep(1.4,3.4,ppt):0.;
  if(wP>0.){
    float dots=cityDots(vec2(uA,v),lat,1.,ppt)+cityDots(vec2(uA,v),lat,4.,ppt)*smoothstep(10.,18.,ppt);
    vec3 sharp=gold*dots*1.35+vec3(1.,.93,.8)*pow(min(dots,1.6),3.)*.18+gold*bl*.3;
    lights=mix(lights,sharp,wP);
  }
  vec3 moon=dc*vec3(.07,.09,.15)*(1.-oc*.65);
  vec3 col=mix(moon+lights,dayc,day);
  float tw=exp(-pow((ndl-.02)/.085,2.));col+=vec3(1.,.48,.2)*tw*.075*(1.-oc*.4);
  float rim=pow(1.-z,2.6);
  col+=atm*rim*(.05+.95*smoothstep(-.25,.55,ndl+.15))*.9;
  col*=.86+.14*z;
  vec3 flt=mix(vec3(.068,.075,.092),vec3(.022,.027,.036),oc)+lights*.95;
  col=mix(col,flt,uFade);
  float a=1.-smoothstep(1.-aa,1.+aa,r);
  vec3 edge=atm*g;
  gl_FragColor=vec4(col*a+edge*(1.-a),max(a,min(g,1.)));
}`,Ql=[-.9,.32,-.16],$l=Math.PI*2;function eu(e,t){let n=7,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=e*t,a=(n,i,a,o,s,c,l,u)=>({sp:c,par:l,tw:u,s:Array.from({length:Math.round(n)},()=>({x:r()*e,y:r()*t,r:i+r()*r()*(a-i),a:o+r()*(s-o),f:.3+r()*1.4,p:r()*$l,c:r()<.12?`#ffd9a8`:r()<.2?`#bcd2ff`:`#eef2ff`}))});return[a(i/1500,.25,.6,.18,.5,.0016,.05,.25),a(i/7e3,.5,1.05,.3,.75,.0034,.12,.45),a(i/26e3,.9,1.6,.5,.95,.0062,.22,.7)]}function tu(e,t,n){let{w:r,h:i,t:a}=n;e.setTransform(n.dpr,0,0,n.dpr,0,0),e.clearRect(0,0,r,i);for(let o of t){let t=a*o.sp*60+n.lon*o.par*3,s=n.lat*o.par*1.5;for(let n of o.s){let c=(n.x-t)%r;c<0&&(c+=r);let l=(n.y+s)%i;l<0&&(l+=i);let u=1-o.tw*.5+o.tw*.5*Math.sin(a*n.f+n.p);e.globalAlpha=n.a*u,e.fillStyle=n.c,e.beginPath(),e.arc(c,l,n.r,0,$l),e.fill()}}e.globalAlpha=1}var nu=.8,ru=1.35,iu=1.9,au=e=>Math.max(0,Math.min(1,(e-ru)/.5499999999999998)),ou=(e,t=!1)=>2.9+.7*Math.max(0,Math.min(1,(e-iu)/2.1))+(t?1.3:0),su=e=>1-(1-e)**4,cu=e=>Math.max(nu,Math.min(40,e)),lu=e=>Math.max(-75,Math.min(75,e)),uu=(e,t)=>(t-e+540)%360-180,du=e=>Math.max(0,Math.min(1,(e-4.5)/3.5));function fu(e,t,n){let r=t?Math.asin(Math.min(.9,t/n))*57.2958:0;return Math.max(-70,e-r)}var pu=e=>[[9,-13],[-9-e,-13],[9,8],[9,-34],[-9-e,8],[-9-e,-34]];function mu(e,t,n,r,i,a=26){for(let[o,s]of pu(t)){let c=[e[0]+o-2,e[1]+s-2,e[0]+o+t+2,e[1]+s+a+2];if(!(c[0]<6||c[2]>r.w-6||c[1]<110||c[3]>r.h-150)&&!i.some(e=>hu(c,e)))return{x:e[0]+o,y:e[1]+s,sub:n,box:c}}return null}var hu=(e,t)=>!(e[2]<t[0]||e[0]>t[2]||e[3]<t[1]||e[1]>t[3]),gu=e=>e.lieu.split(` · `)[0]+` · `+e.annees.replace(/\s/g,``);function _u(e,t=48){let n=[];for(let r of e.coordinates)if(r.length<=t)n.push(r);else for(let e=0;e<r.length-1;e+=t-1)n.push(r.slice(e,e+t));return n.map(e=>{let t=cs({type:`LineString`,coordinates:e});isFinite(t[0])&&isFinite(t[1])||(t=[e[0][0],e[0][1]]);let n=0;for(let r of e)n=Math.max(n,Ys(t,r));return{coords:e,c:t,r:n}})}function vu(e,t,n,r){let i=Math.hypot(t/2,Math.max(r,n-r));return i>=e?Math.PI/2:Math.asin(i/e)}function yu(e,t,n){let r=[];for(let i of e)Ys(t,i.c)-i.r<n+.03&&r.push(i.coords);return{type:`MultiLineString`,coordinates:r}}var bu=Yl,xu=Math.PI*2,Su=`#FFC46B`,Cu={};bu.forEach(e=>{Cu[e.c]=e});var wu={};bu.forEach(e=>{wu[e.n]=e.c});var Tu=`-apple-system,"SF Pro Text","Helvetica Neue",sans-serif`;function Eu(e,t,n,r=[]){let i=t,a=r,o=()=>!1,s=()=>!1,c=t=>{let n=document.createElement(`canvas`);return n.className=t,e.appendChild(n),n},l=c(`g-stars`),u=c(`g-earth`),d=c(`g-vec`),f=l.getContext(`2d`),p=d.getContext(`2d`),m={w:0,h:0,dpr:1,gd:1,lon:20,lat:18,k:1,focus:null,run:!1,spin:!0,t0:performance.now(),dim:e=>!1,active:null,activeWorld:null,hover:null,ready:!1,aim:null},h=Rl().clipAngle(90).precision(.9),g=ul(h,p),_=e=>g(e),v=150,y=0,b=0,x=!0,S=0,C=null,w=null,T=.0042,E=performance.now(),D=!1,ee=T,O={lo:null,hi:null},te=!1,ne=bu.filter(e=>e.k<30).sort((e,t)=>e.k-t.k).map(e=>({c:e,name:``,ext:90/e.k})),re=()=>{for(let e of ne)e.name=fe(e.c.c,e.c.name).toUpperCase();x=!0};re(),me(re);let k=e=>{let t=e.objects.countries,n=Kl(e,t,(e,t)=>e!==t),r=Kl(e,t,(e,t)=>e===t);return{feats:Hl(e,t).features,borders:n,coast:r,bl:_u(n),cl:_u(r)}};fetch(`geo/countries-110m.json`).then(e=>e.json()).then(e=>{O.lo=k(e),x=!0}).catch(()=>{});let A=()=>{O.hi||te||(te=!0,fetch(`geo/countries-50m.json`).then(e=>e.json()).then(e=>{O.hi=k(e),x=!0}).catch(()=>{te=!1}))},j=null,ie=0,ae=2048,oe={},M={};function se(){try{j=u.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:`high-performance`})||u.getContext(`experimental-webgl`)}catch{j=null}if(!j)return!1;let t=j,r=!!t.getExtension(`OES_standard_derivatives`),i=!!t.getExtension(`EXT_shader_texture_lod`),a=(r?`#extension GL_OES_standard_derivatives : enable
#define HAVE_DER 1
`:``)+(r&&i?`#extension GL_EXT_shader_texture_lod : enable
#define HAVE_GRAD 1
`:``),o=(e,n)=>{let r=t.createShader(e);return t.shaderSource(r,n),t.compileShader(r),t.getShaderParameter(r,t.COMPILE_STATUS)?r:(console.warn(t.getShaderInfoLog(r)),null)},s=o(t.VERTEX_SHADER,Xl),c=o(t.FRAGMENT_SHADER,a+Zl);if(!s||!c)return j=null,!1;let l=t.createProgram();if(t.attachShader(l,s),t.attachShader(l,c),t.linkProgram(l),!t.getProgramParameter(l,t.LINK_STATUS))return j=null,!1;t.useProgram(l);let d=t.createBuffer();t.bindBuffer(t.ARRAY_BUFFER,d),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),t.STATIC_DRAW);let f=t.getAttribLocation(l,`a`);t.enableVertexAttribArray(f),t.vertexAttribPointer(f,2,t.FLOAT,!1,0,0),[`uC`,`uS`,`uRot`,`uSun`,`uFade`,`uHave`,`uTexW`,`uDay`,`uNight`,`uOcean`].forEach(e=>{oe[e]=t.getUniformLocation(l,e)}),t.uniform1i(oe.uDay,0),t.uniform1i(oe.uNight,1),t.uniform1i(oe.uOcean,2),ie=0,M={};let p=(t,r,i)=>{let a=new Image;a.decoding=`async`,a.onload=()=>{if(!j)return;let i=j.createTexture();j.activeTexture(j.TEXTURE0+r),j.bindTexture(j.TEXTURE_2D,i),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,!1),j.texImage2D(j.TEXTURE_2D,0,j.RGB,j.RGB,j.UNSIGNED_BYTE,a),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_WRAP_S,j.REPEAT),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_WRAP_T,j.CLAMP_TO_EDGE),j.generateMipmap(j.TEXTURE_2D),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_MIN_FILTER,j.LINEAR_MIPMAP_LINEAR),j.texParameteri(j.TEXTURE_2D,j.TEXTURE_MAG_FILTER,j.LINEAR),t===`night`&&(ae=a.naturalWidth||2048),M[t]=i,M.day&&M.night&&M.ocean&&(ie=1,m.ready=!0,e.classList.add(`tex`),n.onReady?.()),x=!0},a.onerror=()=>{console.warn(`texture`,i)},a.src=i};return p(`day`,0,`tex/earth-day.jpg`),p(`night`,1,`tex/earth-night.jpg`),p(`ocean`,2,`tex/earth-ocean.png`),!0}u.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),j=null,e.classList.add(`nogl`),x=!0}),u.addEventListener(`webglcontextrestored`,()=>{se()&&e.classList.remove(`nogl`),x=!0}),se()||e.classList.add(`nogl`);let ce=[];function le(){if(m.w=e.clientWidth,m.h=e.clientHeight,!m.w||!m.h)return;m.dpr=Math.min(window.devicePixelRatio||1,2),[l,d].forEach(e=>{e.width=Math.round(m.w*m.dpr),e.height=Math.round(m.h*m.dpr),e.style.width=m.w+`px`,e.style.height=m.h+`px`});let t=Math.min(window.devicePixelRatio||1,2);u.width=Math.round(m.w*t),u.height=Math.round(m.h*t),u.style.width=m.w+`px`,u.style.height=m.h+`px`,m.gd=t,v=Math.min(m.w*.47,m.h*.37),ce=eu(m.w,m.h),x=!0}let ue=()=>v*m.k,de=()=>m.h*.44;function pe(){h.translate([m.w/2,de()]).scale(ue()).rotate([-m.lon,-m.lat,0])}let he=e=>Ys([m.lon,m.lat],e)<Math.PI/2-.04,ge=()=>vu(ue(),m.w,m.h,de()),_e=(e,t)=>yu(e,[m.lon,m.lat],t),ve=new Map,ye=(e,t)=>{let n=e.font+`|`+t,r=ve.get(n);return r===void 0&&(ve.size>3e3&&ve.clear(),r=e.measureText(t).width,ve.set(n,r)),r};function be(){if(!j)return;j.viewport(0,0,u.width,u.height),j.clearColor(0,0,0,0),j.clear(j.COLOR_BUFFER_BIT);let e=m.gd;j.uniform2f(oe.uC,m.w/2*e,(m.h-de())*e),j.uniform1f(oe.uS,ue()*e),j.uniform2f(oe.uRot,m.lon*Math.PI/180,m.lat*Math.PI/180),j.uniform3f(oe.uSun,...Ql),j.uniform1f(oe.uFade,du(m.k)),j.uniform1f(oe.uHave,ie),j.uniform1f(oe.uTexW,ae),[`day`,`night`,`ocean`].forEach((e,t)=>{j.activeTexture(j.TEXTURE0+t),j.bindTexture(j.TEXTURE_2D,M[e]||null)}),j.drawArrays(j.TRIANGLES,0,3)}let xe=(e,t)=>{`letterSpacing`in e&&(e.letterSpacing=t)};function Se(e){let t=p,r=m.w,c=m.h,l=(e-m.t0)/1e3;pe(),t.setTransform(m.dpr,0,0,m.dpr,0,0),t.clearRect(0,0,r,c);let u=m.k>3.2&&O.hi?O.hi:O.lo;m.k>3.2&&A();let d=!j||!ie,f=du(m.k),g=r/2,v=de(),y=ue();if(d){let e=t.createRadialGradient(g-y*.35,v-y*.4,y*.05,g,v,y);e.addColorStop(0,`#0d1626`),e.addColorStop(1,`#05080f`),t.beginPath(),_({type:`Sphere`}),t.fillStyle=e,t.fill(),u&&(t.beginPath(),u.feats.forEach(e=>_(e)),t.fillStyle=`#151a24`,t.fill());let n=t.createRadialGradient(g,v,y*.98,g,v,y*1.12);n.addColorStop(0,`rgba(77,143,255,.28)`),n.addColorStop(1,`rgba(77,143,255,0)`),t.fillStyle=n,t.beginPath(),t.arc(g,v,y*1.12,0,xu),t.fill()}if(u){t.lineJoin=`round`;let e=ge();if(t.beginPath(),_(_e(u.cl,e)),t.strokeStyle=`rgba(214,226,255,${(d?.22:.06+f*.22).toFixed(3)})`,t.lineWidth=.6,t.stroke(),t.beginPath(),_(_e(u.bl,e)),t.strokeStyle=`rgba(255,232,200,${Math.min(.34,(d?.2:.09)+m.k*.03+f*.1).toFixed(3)})`,t.lineWidth=m.k>4?.7:.5,t.stroke(),m.focus){let e=u.feats.find(e=>wu[+e.id]===m.focus);e&&(t.beginPath(),_(e),t.fillStyle=`rgba(201,138,91,.10)`,t.fill(),t.strokeStyle=`rgba(224,168,119,.85)`,t.lineWidth=1,t.stroke())}}let b=y*Math.PI/180,x=[];t.font=`600 ${m.k>2?12:11}px ${Tu}`;for(let e of i){if(e._p=null,e._lab=null,!he(e.ll))continue;let n=h(e.ll);if(!n||(e._p=n,m.dim(e)))continue;let i=gu(e),a=ye(t,e.nom.toUpperCase())+e.nom.length*.6,o=i.length*6.1,s=mu(n,Math.max(a,o),i,{w:r,h:c},x);s&&(x.push(s.box),e._lab=[s.x,s.y,s.sub])}let S=au(m.k);for(let e of a)e._p=null,e._lab=null;if(S>0){let e=[];for(let t of a){if(o(t)||!he(t.ll))continue;let n=h(t.ll);n&&(t._p=n,e.push(t))}if(m.k>=2.4){let n=e=>Math.hypot(e._p[0]-g,e._p[1]-v);t.font=`600 10.5px ${Tu}`;let i=0;for(let a of e.filter(e=>!s(e)).sort((e,t)=>n(e)-n(t))){if(i>=24)break;let e=a.ville+` · `+a.annees,n=Math.max(ye(t,a.nom.toUpperCase())+a.nom.length*.5,e.length*5.6),o=mu(a._p,n,e,{w:r,h:c},x,24);o&&(x.push(o.box),a._lab=[o.x,o.y,e],i++)}}}if(t.textAlign=`center`,t.textBaseline=`middle`,m.k>=2||m.hover){t.font=`500 ${Math.min(11,8.5+m.k*.2)}px ${Tu}`;for(let e of ne){let n=m.hover===e.c.c;if(!n&&(m.k<2||e.ext*b<52)||!he(e.c.ll))continue;let i=h(e.c.ll);if(!i)continue;let a=ye(t,e.name)+e.name.length*1.4,o=[i[0]-a/2-4,i[1]-7,i[0]+a/2+4,i[1]+7];if(!(o[0]<4||o[2]>r-4)&&(n||!x.some(e=>hu(o,e)))&&(x.push(o),t.globalAlpha=n?.95:.62,t.fillStyle=`#e9dcc8`,xe(t,`1.4px`),t.fillText(e.name,i[0],i[1]),xe(t,`0px`),x.length>50))break}t.globalAlpha=1}let C=null,w=1e9;if(S>0)for(let e of a){let n=e._p;if(!n)continue;let r=s(e),i=m.activeWorld===e.id,a=ou(m.k,i),o=S*(r?.2:1);if(r||(t.globalAlpha=o*.22,t.fillStyle=e.acc,t.beginPath(),t.arc(n[0],n[1],a*2.3,0,xu),t.fill()),t.globalAlpha=o*.9,t.fillStyle=`#06080d`,t.beginPath(),t.arc(n[0],n[1],a+1.5,0,xu),t.fill(),t.globalAlpha=o,t.fillStyle=e.acc,t.beginPath(),t.arc(n[0],n[1],a,0,xu),t.fill(),i){let r=l*.7%1;t.globalAlpha=S*(1-r),t.strokeStyle=e.acc,t.lineWidth=1,t.beginPath(),t.arc(n[0],n[1],4+r*12,0,xu),t.stroke()}if(!r&&e._lab){let[n,r,a]=e._lab;t.globalAlpha=S*(i?1:.88),t.textAlign=`left`,t.textBaseline=`top`,t.shadowColor=`rgba(0,0,0,.95)`,t.shadowBlur=6,t.font=`600 10.5px ${Tu}`,t.fillStyle=e.acc,xe(t,`.5px`),t.fillText(e.nom.toUpperCase(),n,r),t.font=`400 9.5px ui-monospace,"SF Mono",Menlo,monospace`,t.fillStyle=`rgba(255,236,214,.7)`,t.fillText(a,n,r+13),xe(t,`0px`),t.shadowBlur=0,t.textAlign=`center`,t.textBaseline=`middle`}t.globalAlpha=1;let c=Math.hypot(n[0]-g,n[1]-v);!r&&S>.6&&c<w&&(w=c,C=e)}let T=null,E=1e9;for(let e of i){let n=e._p;if(!n)continue;let r=m.dim(e),i=m.active===e.id,a=.5+.5*Math.sin(l*1.6+e.ll[0]*.05),o=(m.k>3?3.4:2.8)*(r?.7:1);t.globalAlpha=r?.18:1;let s=t.createRadialGradient(n[0],n[1],0,n[0],n[1],o*(5+3*a));if(s.addColorStop(0,`rgba(255,196,107,.55)`),s.addColorStop(1,`rgba(255,196,107,0)`),t.fillStyle=s,t.beginPath(),t.arc(n[0],n[1],o*(5+3*a),0,xu),t.fill(),t.fillStyle=i?`#fff`:Su,t.beginPath(),t.arc(n[0],n[1],i?o+1:o,0,xu),t.fill(),i){let e=l*.7%1;t.globalAlpha=1-e,t.strokeStyle=Su,t.lineWidth=1,t.beginPath(),t.arc(n[0],n[1],5+e*14,0,xu),t.stroke()}if(!r&&e._lab){let[n,r,a]=e._lab;t.globalAlpha=i?1:.92,t.textAlign=`left`,t.textBaseline=`top`,t.font=`600 ${m.k>2?12:11}px ${Tu}`,t.fillStyle=`#fff3e2`,t.shadowColor=`rgba(0,0,0,.95)`,t.shadowBlur=7,xe(t,`.6px`),t.fillText(e.nom.toUpperCase(),n,r),t.font=`400 10px ui-monospace,"SF Mono",Menlo,monospace`,t.fillStyle=`rgba(255,226,186,.75)`,t.fillText(a,n,r+14),xe(t,`0px`),t.shadowBlur=0,t.textAlign=`center`,t.textBaseline=`middle`}t.globalAlpha=1;let c=Math.hypot(n[0]-g,n[1]-v);!r&&c<E&&(E=c,T=e)}let ee=!D&&(!m.spin||m.k>1.3),te=ee&&T&&E<28?T:null,re=!te&&ee&&C&&w<28?C:null,k=te||re;k!==m.aim&&(m.aim=k,re?(n.onAim?.(null),n.onAimWorld?.(re)):(n.onAimWorld?.(null),n.onAim?.(te)))}function Ce(e){if(!m.run){y=0;return}y=requestAnimationFrame(Ce);let t=Math.min(64,e-(b||e));b=e;let r=!1;if(C){let t=Math.min(1,(e-C.t0)/C.ms),n=su(t);m.lon=C.a.lon+C.dl*n,m.lat=C.a.lat+(C.b.lat-C.a.lat)*n;let i=Math.log(C.a.k)+(Math.log(C.b.k)-Math.log(C.a.k))*n-(C.arc?Math.sin(t*Math.PI)*C.arc:0);if(m.k=Math.exp(i),r=!0,t>=1){let e=C.done;C=null,e&&e()}}else w?(m.lon+=w.vx*t,m.lat=lu(m.lat+w.vy*t),w.vx*=.94,w.vy*=.94,r=!0,Math.abs(w.vx)+Math.abs(w.vy)<8e-4&&(w=null)):m.spin&&m.k<1.4&&(ee=Math.min(T,ee+t*T/1800),m.lon+=t*ee,r=!0);C||w||we.size||n.canIdle&&!n.canIdle()?E=e:!m.spin&&e-E>2e4&&P(),(r||x||we.size)&&(be(),x=!1),e-S>33?(S=e,tu(f,ce,{w:m.w,h:m.h,dpr:m.dpr,t:(e-m.t0)/1e3,lon:m.lon,lat:m.lat}),Se(e)):r&&Se(e)}let we=new Map,Te=null,N=null,Ee={x:0,y:0,t:0},De=()=>{C=null,w=null,m.spin=!1,D=!1,E=performance.now()};function P(){m.focus=null,m.active=null,m.activeWorld=null,n.onFocus?.(null);let e=Math.abs(m.lat-18)/90+Math.abs(Math.log(m.k))/2;Ne(m.lon,18,1,Math.round(1800+Math.min(1,e)*1400),()=>{D=!1,ee=0,m.spin=!0}),D=!0}e.addEventListener(`pointerdown`,t=>{if(t.target===d||t.target===e){we.set(t.pointerId,{x:t.clientX,y:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}if(De(),n.onTouch?.(),we.size===1&&(Te={x:t.clientX,y:t.clientY,t:performance.now(),moved:0},Ee={x:0,y:0,t:performance.now()}),we.size===2){let[e,t]=[...we.values()];N={d:Math.hypot(e.x-t.x,e.y-t.y),k:m.k},Te&&(Te.moved=99)}}}),e.addEventListener(`pointermove`,e=>{let t=we.get(e.pointerId);if(!t){e.pointerType===`mouse`&&je(e);return}let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,we.size===2&&N){let[e,t]=[...we.values()];m.k=cu(N.k*Math.hypot(e.x-t.x,e.y-t.y)/N.d),x=!0;return}if(!Te||(Te.moved+=Math.abs(n)+Math.abs(r),Te.moved<6))return;let i=57.2958/ue();m.lon-=n*i,m.lat=lu(m.lat+r*i),x=!0;let a=performance.now(),o=Math.max(8,a-Ee.t);Ee={x:-n*i/o*.9+Ee.x*.1,y:r*i/o*.9+Ee.y*.1,t:a}});let Oe=e=>{if(we.delete(e.pointerId)&&(we.size<2&&(N=null),we.size===0&&Te)){let t=Te;if(Te=null,t.moved<8&&performance.now()-t.t<500&&e.type===`pointerup`){Me(e.clientX,e.clientY);return}performance.now()-Ee.t<80&&Math.abs(Ee.x)+Math.abs(Ee.y)>.01&&(w={vx:Ee.x,vy:Ee.y})}};e.addEventListener(`pointerup`,Oe),e.addEventListener(`pointercancel`,Oe),e.addEventListener(`wheel`,e=>{e.preventDefault(),De(),m.k=cu(m.k*Math.exp(-e.deltaY*.0016)),x=!0},{passive:!1}),e.addEventListener(`pointerleave`,()=>{m.hover&&(m.hover=null)});let F=(t,n)=>{let r=e.getBoundingClientRect();return[t-r.left,n-r.top]};function ke(e,t){pe();let n=h.invert?.([e,t]);if(!n||!isFinite(n[0])||!he(n))return null;let r=O.hi||O.lo;if(!r)return null;for(let e of r.feats){let t=wu[+e.id];if(t&&ic(e,n))return t}return null}let Ae=0;function je(e){let t=performance.now();if(t-Ae<90)return;Ae=t;let[n,r]=F(e.clientX,e.clientY);m.hover=ke(n,r)}function Me(e,t){let[r,o]=F(e,t),c=m.k>3?24:20,l=e=>Math.hypot(e._p[0]-r,e._p[1]-o),u=i.filter(e=>e._p&&l(e)<c).sort((e,t)=>l(e)-l(t));if(u.length>1&&n.onPickMany&&Math.hypot(u[0]._p[0]-u[1]._p[0],u[0]._p[1]-u[1]._p[1])<12){n.onPickMany(u,e,t);return}if(u.length){n.onPick(u[0],e,t);return}let d=e=>Math.hypot(e._p[0]-r,e._p[1]-o),f=au(m.k)>.5?a.filter(e=>e._p&&!s(e)&&d(e)<c).sort((e,t)=>d(e)-d(t)):[];if(f.length&&n.onPickWorld){n.onPickWorld(f[0],e,t);return}let p=ke(r,o);p&&Pe(p)}function Ne(e,t,n,r=1100,i,a=0){De(),C={t0:performance.now(),ms:r,a:{lon:m.lon,lat:m.lat,k:m.k},b:{lat:t,k:n},dl:uu(m.lon,e),done:i,arc:a}}function Pe(e){let t=Cu[e];t&&(m.focus=e,Ne(t.ll[0],t.ll[1],Math.max(2.2,Math.min(9,t.k)),1e3),n.onFocus?.(e))}function Fe(e,t={}){let n=i.find(t=>t.id===e);if(!n)return;m.focus=null,m.active=e;let r=t.k||3.2,a=t.ms||1400,o=Ys([m.lon,m.lat],n.ll);Ne(n.ll[0],fu(n.ll[1],t.dy,v*r),r,a+o*300,t.done,o>.9?Math.min(1.2,o*.55):0)}function Ie(e,t={}){let n=a.find(t=>t.id===e);if(!n)return;m.focus=null,m.active=null,m.activeWorld=e;let r=t.k||3.6,i=t.ms||1400,o=Ys([m.lon,m.lat],n.ll);Ne(n.ll[0],fu(n.ll[1],t.dy,v*r),r,i+o*300,t.done,o>.9?Math.min(1.2,o*.55):0)}function Le(){m.focus=null,m.active=null,m.activeWorld=null,Ne(m.lon,18,1,900),n.onFocus?.(null)}function Re(e){Ne(m.lon,m.lat,Math.max(nu,Math.min(40,m.k*e)),380)}function ze(){m.run||(m.run=!0,b=0,le(),x=!0,y||(y=requestAnimationFrame(Ce)))}function Be(){m.run=!1}return new ResizeObserver(()=>{e.clientWidth&&le()}).observe(e),le(),y=requestAnimationFrame(Ce),{start:ze,stop:Be,flyTo:Ne,focusScene:Fe,focusCountry:Pe,reset:Le,zoomBy:Re,state:m,redraw:()=>{x=!0},setDim:e=>{m.dim=e},setActive:e=>{m.active=e,e||(m.activeWorld=null)},hasGL:()=>!!j,setWorldFilter:(e,t)=>{o=e,s=t,x=!0},focusWorld:Ie,project:e=>(pe(),he(e)?h(e):null)}}function Du(e,t,n,r){let i=()=>(window.visualViewport?.scale||1)>1.01,a=()=>e.classList.toggle(`pagezoom`,i());window.visualViewport?.addEventListener(`resize`,a),a();let o=(e,t)=>e instanceof Node&&t.contains(e),s=e=>Math.hypot(e[0].clientX-e[1].clientX,e[0].clientY-e[1].clientY)||1,c=e=>{let t=n();t&&(t.state.k=cu(e),t.redraw())},l=new Set;t.addEventListener(`pointerdown`,e=>{l.add(e.pointerId)},!0);for(let e of[`pointerup`,`pointercancel`])t.addEventListener(e,e=>{l.delete(e.pointerId)},!0);let u=null;document.addEventListener(`touchstart`,a=>{if(a.touches.length<2||!r()||i())return;let c=[...a.touches];if(!c.some(t=>o(t.target,e)))return;a.cancelable&&a.preventDefault();let d=n();d&&!c.slice(0,2).every(e=>o(e.target,t))&&([...l].forEach(e=>t.dispatchEvent(new PointerEvent(`pointercancel`,{pointerId:e}))),d.flyTo(d.state.lon,d.state.lat,d.state.k,1),u={d:s(a.touches),k:d.state.k})},{passive:!1}),document.addEventListener(`touchmove`,e=>{!u||e.touches.length<2||(e.cancelable&&e.preventDefault(),c(u.k*s(e.touches)/u.d))},{passive:!1});let d=e=>{e.touches.length<2&&(u=null)};document.addEventListener(`touchend`,d),document.addEventListener(`touchcancel`,d);for(let e of[`gesturestart`,`gesturechange`])document.addEventListener(e,e=>{r()&&!i()&&o(e.target,document.body)&&e.preventDefault()},{passive:!1});e.addEventListener(`wheel`,e=>{if(!e.ctrlKey||o(e.target,t))return;e.preventDefault();let r=n();r&&c(r.state.k*Math.exp(-e.deltaY*.0016))},{passive:!1})}var Ou=new Map(`jjazz|Ryo Fukui,93833802,,;Terumasa Hino,190451,,;Masabumi Kikuchi,4655383,,
enka|Hiroshi Itsuki,4897619,,;Rimi Natsukawa,10862752,462537086,;Shinichi Mori,5845959,275368573,;Kenichi Mikawa,389656021,,;Misaki Iwasa,10421698,,;Yuki Maeda,14562731,207350504,;MINA AOE,198715537,,;Aki Yashiro,4026004,103827518,;Fuyumi Sakamoto,243812,335459363,;Ayako Fuji,5563007,,;Takashi Hosokawa,221303325,103899257,;Kaori Mizumori,14852053,,;Hiroshi Miyama,357149362,,;Jiro Atsumi,12832413,,;Natsuko Godai,96413782,,;Masao Sen,6681929,,;Toru Funamura,4465596,,;Takuya Nakazawa,178206147,,;Toshimi Tagawa,230979945,,;Natsumi Kawano,406229962,,;Shoji Koganezawa,258133592,,;AYA SHIMAZU,256890402,,;Midori Oka,208420827,,;Hiroko Asakawa,215069775,,;Yoshio Kimura,4897367,193510659,;Yuki Tokunaga,77661062,,;YUTO TATSUMI,198377967,,;Vanesa Oshiro,215259,,;Yukino Ichikawa,208722077,,;Junko Ishihara,96399272,,
ymo|Yellow Magic Orchestra,5088,,1970.1980.1990;Haruomi Hosono,4457161,,1970.1980.1990;Miharu Koshi,8948792,,1970.1980.1990;Tomo Akikawabaya,10801066,,1970.1980.1990
kankyo|Hiroshi Yoshimura,13480371,,1980.1990;Satoshi Ashikawa,57775132,,1980.1990
jrock|Happy End,853679,,1960.1970.1980.1990.2000.2010.2020;Flower Travellin' Band,264006,,1960.1970.1980.1990.2000.2010.2020;Les Rallizes Denudes,6973369,,1960.1970.1980.1990.2000.2010.2020
noisejp|Merzbow,8583,,1980.1990.2000.2010.2020;Boredoms,5497,,1980.1990.2000.2010.2020;Keiji Haino,1235121,,1980.1990.2000.2010.2020
okinawa|Shoukichi Kina,1361053,,;Rinken Band,120910,,;Rimi Natsukawa,10862752,462537086,
kpop|BTS,6982223,883131348,2010.2020;Hyukoh,6839351,,1990.2000.2010.2020;BLACKPINK,10803980,1141774019,2010.2020;TWICE,161553,1203816887,2010.2020;JENNIE,1228100,913944,2010.2020;EXO,88684,657630070,2010.2020;Kara,70570,385160775,2000.2010;WANNA ONE,13577033,,2010;Red Velvet,338654,906961899,2010.2020;Rm,83448,1439549457,2010.2020;JIN,150688792,1191850724,2010.2020;SUPER JUNIOR,1020444,284066214,2000.2010.2020;2NE1,1492615,329155759,2000.2010.2020;SHINee,1377613,433371033,2000.2010.2020;j-hope,9031142,1354883995,2010.2020;ITZY,3649631,1451964345,2010.2020;aespa,113547672,1540251304,2020;GOT7,6209854,802694659,2010.2020;JIHYO,379431,1071369936,2010.2020;TAEYEON,2562931,435966642,2000.2010.2020;ENHYPEN,113915572,1541011620,2020;TVXQ!,63705822,540125745,2000.2010.2020;LE SSERAFIM,168158797,1616740364,2020;NewJeans,178008437,1635469693,2020;Wonder Girls,410599,289029151,2000.2010.2020;i-dle,15065941,1378887586,2010.2020;MOMO,241671,1666205004,2010.2020;CL,193587,655853528,2000.2010.2020;ATEEZ,49280302,1439301205,2010.2020;TOMORROW X TOGETHER,60552072,1454642552,2010.2020
trot|Crayon Pop,5128105,,;Tae Jin Ah,78719322,,;Lim Young Woong,90171722,,;Park Hyun Bin,101764132,,;SONG GA IN,72991322,,;YOYOMI,14181311,1466012189,;Song Hae,5792825,,;Lee Nan Young,155581202,,;Bae Ho,148729,,;Lee Chanwon,83442912,,;Jeong Kwang-Tae,5632778,,;Shin Yu,4519860,,;Choi Hee Jun,8050403,,;Jin Miryung,74614312,,;So Yumi,78797002,,;Ha Chun Hwa,150318312,,;Shin Mi Rae,116694442,,;Lee Ae Ran,176798407,,;Han Young,3542611,,;Hooni Yongi,14803787,,;Lee Ingwon,96063872,352519292,;Johnny Lee,62352,,;Kim Jeong Gu,153014782,,;Tae.1,57242832,,;Lee Jin Gwan,177627117,,;Lee Hae Ri,64753882,,;Kim Yong Man,104393302,,;Jo eunsae,242645271,,;Yangyang,56654702,,;Ma A Sung,12839475,,
kpsych|Kim Jung Mi,1407434,,;Sanullim,104397342,,
cantopop|Leslie Cheung,79503,,1970.1980.1990.2000.2010.2020;Anita Mui,4189393,,1970.1980.1990.2000.2010.2020;Faye Wong,131693,,1970.1980.1990.2000.2010.2020;Tat Ming Pair,78661,,1980.1990.2000.2010.2020;Hiromi,15354,,2000.2010.2020;C AllStar,5945418,,2000.2010.2020;Freeze,300056,,2000.2010.2020;Viva,128909,,2020;Rammie Guo,149248,,2000.2010.2020
shidaiqu|Zhou Xuan,170554,,
chinarock|Cui Jian,243128,,1980.1990.2000.2010.2020;Tang Dynasty,1302541,,1980.1990.2000.2010.2020;Dou Wei,5328105,,1980.1990.2000.2010.2020;Cold Fairyland,2933441,,2000.2010.2020
mandopop|Teresa Teng,78360,,1970.1980.1990.2000.2010.2020;Jay Chou,69175,,1970.1980.1990.2000.2010.2020;S.H.E,2348,104129527,2000.2010.2020;Power Station,1520903,593436026,1990.2000.2010.2020;Yoga Lin,4987556,436847316,2000.2010.2020;SpeXial,4251737,,2010.2020;Lala Hsu,7041413,387317532,2000.2010.2020;Popu Lady,5201400,,2010.2020;Winnie Hsin,266778,,1980.1990.2000.2010.2020;Sarah Chen,240657,,1970.1980.1990.2000.2010.2020;Bobby Chen,272723,,1970.1980.1990.2000.2010.2020;Hey Girl,1526664,,2000.2010.2020;Chyi Chin,131692,368198804,1980.1990.2000.2010.2020;Tank,114382762,549411173,2000.2010.2020;Xiao Yu,9599456,311541510,2000.2010.2020;Waa Wei,4784381,426913195,2000.2010.2020;Zheng Zhi-Hua,11154650,786431513,1970.1980.1990.2000.2010.2020;Lion,92590,,2010.2020;伍思凯,6029466,,1980.1990.2000.2010.2020;Where Chou,5297976,312520358,1990.2000.2010.2020;Comic Boyz,1400816,,2000.2010.2020;Ukulele,454887,,1990.2000.2010.2020;Twinko,5349552,,2010.2020;Real Huang,264696,,1990.2000.2010.2020;Stella Chang,5455659,,1980.1990.2000.2010.2020;Michelle Pan,264662,152297993,1970.1980.1990.2000.2010.2020;1976,320196,,1990.2000.2010.2020;PER6IX,90468842,,2020;Kevin Lin,4953538,,1980.1990.2000.2010.2020;Vash Hsu,156663192,1603793484,2010.2020
khoomei|The HU,52876842,,;Altan Urag,282923,,;Batzorig Vaanchig,7928168,,
nhacvang|Khanh Ly,4396292,,;Thanh Thuy,863452,,;Trinh Cong Son,4397551,,;Che Linh,4631632,,;Thanh Lan,1015178,,;Hoang Oanh,4396395,,;Duy Khanh,8951438,,;Giao Linh,4075518,,;Hong Van,4993830,,;Carol Kim,10598031,,
lukthung|Sayan Sanya,8743686,,;Siriporn Ampaipong,252254,,;Sornphet Sornsuphan,226769015,803697900,;Seri Rungsawang,4139756,,
molam|Rasmee,9906214,,;Siriporn Ampaipong,252254,,
dangdut|Rhoma Irama,4728609,,1970.1980.1990.2000.2010.2020;Elvy Sukaesih,4736240,,1970.1980.1990.2000.2010.2020;Inul Daratista,4674559,,1970.1980.1990.2000.2010.2020;Detty Kurnia,9857182,,1970.1980.1990.2000.2010.2020;Abiem Ngesti,5700867,,1990.2000.2010.2020;Nella Kharisma,8647884,1027929860,2010.2020;Yan Juneid,13043057,1273725094,1970.1980.1990.2000.2010.2020;Jenita Janet,4905663,,2000.2010.2020;ALAM,394821,,2000.2010.2020;Jacky Zimah,11917919,,1980.1990.2000.2010.2020;David Iztambul,49845882,1452828987,2010.2020;Ona Sutra,4653426,,1980.1990.2000.2010.2020;Aftershine,5501950,,2010.2020;Ovhi Firsty,4726888,634236532,2010.2020;Nada Soraya,4863048,,1970.1980.1990.2000.2010.2020;Wawa Marisa,5463658,,2000.2010.2020;Seruni Bahar,4711329,,2010.2020;Ratna Antika,4702226,,2000.2010.2020;Noer Halimah,4931585,,1970.1980.1990.2000.2010.2020;Arlida Putri,13105751,,2010.2020;Duo Serigala,7624024,,2010.2020;Leo Waldy,2126681,,1970.1980.1990.2000.2010;Edot Arisna,13693541,,2010.2020;Diana Sastra,10788392,,1990.2000.2010.2020;Yeni Inka,86778432,1580343671,2010.2020;Vita Alvia,9985584,1091307613,2010.2020
kroncong|Gesang,555078,,;Waldjinah,4959244,,;Hetty Koes Endang,1208674,,;Waljinah,5608901,160200189,;Sundari Soekotjo,2407701,160200160,;Payung Teduh,7002959,,;Ming Luhulima,6955935,,;TutI Maryati,2407771,,
opm|Freddie Aguilar,116092,,1970.1980.1990.2000.2010.2020;APO Hiking Society,453534,,1970.1980.1990.2000.2010.2020;Eraserheads,14979,,1970.1980.1990.2000.2010.2020;Pilita Corrales,1177344,,1970.1980.1990.2000.2010.2020;Jose Mari Chan,4156837,201055206,1970.1980.1990.2000.2010.2020;Basil Valdez,1137929,,1970.1980.1990.2000.2010.2020;Ace Banzuelo,13361713,1296603463,2010.2020;Arthur Miguel,92863932,,2010.2020;ALLMO$T,49399572,,2010.2020;WAKASA VII,369634282,,2020
malaypop|Amir Yussof,5614598,,
bollywood|Asha Bhosle,73805,,;My Geet AI Beats,285144281,1772169946,
hindustani|Ravi Shankar,2033,13219,;Ali Akbar Khan,106350,1408125472,;Zakir Hussain,1158,,;Ram Narayan,112418,,;Ustad Bismillah Khan,99897,,;Girija Devi,103207,,;Hariprasad Chaurasia,99508,,;Gangubai Hangal,126474,,;Alla Rakha,118655,,;Kishori Amonkar,103821,,;Jasraj,106066,,;Palak Muchhal,1680753,341183555,;Naushad,380610,,;Amjad Ali Khan,98160,,;Bade Ghulam Ali Khan,105952,,;Mallikarjun Mansur,106702,,;Rashid Khan,99726,,;Ghulam Ali,12613,18456274,;Ghulam Mustafa Khan,1055583,,;Kumar Gandharva,101582,,;Nikhil Banerjee,106687,,;Amir Khan,106094,,;Siddheshwari Devi,5615680,,;Pannalal Ghosh,106232,,;Ajoy Chakrabarty,111417,,;Kesarbai Kerkar,106373,,;Richa Sharma,110142,,;Sultan Khan,101691,,;Rasoolan Bai,5615679,,;Brij Bhushan Kabra,106167,,
carnatic|L. Subramaniam,8973,,;Purandara Dasa,3402361,,;Aruna Sairam,98030,,;Devi Sri Prasad,247365,273046345,;Semmangudi Srinivasa Iyer,4284370,,;Vikku Vinayakram,1569359,,;Sheik Chinna Moulana,5652025,,;Mysore Vasudevachar,343697,,;Sid Sriram,1216625,,;Suma Sudhindra,120840,,;Palghat T.S. Mani Iyer,6588243,,;Nedunuri Krishnamurthy,122135,,;Nirmala Rajasekar,3402311,,;Pantula Rama,1645372,,;Shimoga Subbanna,4284903,,;Sripada Pinakapani,10102396,,;T. Brinda,50911522,,;Vandana Srinivasan,2731041,,;Megha,269920,,;Chembai,5701246,,;G. N. Balasubramaniam,105718,,;Bombay Sisters,105571,,;Sanjay Subrahmanyan,107082,,;Sikkil Gurucharan,113180,,;T. K. Murthy,8056873,,;Haricharan,1215220,,;Abhay Jodhpurkar,4898107,,;A. K. C. Natarajan,303267,,;Jayanthi Kumaresh,883261,,;K. S. Narayanaswamy,5834624,,
bhangra|Gurdas Maan,96441,,;Daler Mehndi,16023,,;Malkit Singh,107177,18440776,;Kanika Kapoor,6854503,820888407,;Harshdeep Kaur,70669,266191448,;Jaswinder Brar,2594061,,;Miss Pooja,147420,,;Aman Hayer,323697,,;Sukhbir,113572,,;Ranjit Bawa,5368678,,;Preet Harpal,99514,,;Sukshinder Shinda,99065,,;Nachhatar Gill,99504,,;Mukhtar Sahota,115790,,;Silinder Pardesi,323692,,;Jaidev Kumar,94098,,;Preet Brar,1609793,,;Lehmber Hussainpuri,123089,,
goatrance|Hallucinogen,428521,,1990.2000.2010.2020;Infected Mushroom,1956,,1990.2000.2010.2020
qawwali|Nusrat Fateh Ali Khan,2907,465998,;Sabri Brothers,97308,,;Abida Parveen,93728,,;Amjad Sabri,1407409,,;Aziz Mian,97434,,;Fareed Ayaz,4680498,,;Farrukh Fateh Ali Khan,4932598,,;Ghulam Farid Sabri,4598646,,;Fateh Ali Khan,1479413,,;Maqbool Ahmed Sabri,122239,,;Badar Ali Khan,12578,,;Abdullah Niazi Qawwal,54992802,,
pakpop|Nazia Hassan,106769,,1980.1990.2000.2010.2020;Junoon,15548,,1980.1990.2000.2010.2020;Ali Zafar,190119,,1980.1990.2000.2010.2020;Abrar-Ul-Haq,96489,,1990.2000.2010.2020
baul|Shah Abdul Karim,5181837,,;Momtaz Begum,11099632,,
baila|Wally Bastiansz,115489782,,
nepali|Narayan Gopal,1863491,,;Aruna Lama,1864111,,
afghan|Ahmad Zahir,205422,,;Ustad Mohammad Omar,301962,,;Homayoun Sakhi,109586682,,
shashmaqam|Sevara Nazarkhan,240585,,;Turgun Alimatov,1851051,,;Monâjât Yultchieva,1199298,,
dombra|Ulytau,1486254,,;Roza Rymbaeva,4616243,,
tuva|Huun-Huur-Tu,8084,,;Yat-Kha,8083,,;Sainkho Namtchylak,54743,,
russianrock|DDT,350040,215934500,1980.1990.2000.2010.2020;Земфира,4913467,380174444,1990.2000.2010.2020;Ундервуд,4315717,362306259,1990.2000.2010.2020;The Чиж & Co,5820594,843628594,1990.2000.2010.2020;Смысловые галлюцинации,10918,,1980.1990.2000.2010.2020
estrada|Alla Pugacheva,1025491,,;Muslim Magomayev,5182377,,
arabesk|Orhan Gencebay,113766,,1970.1980.1990.2000.2010.2020;Müslüm Gürses,99563,,1970.1980.1990.2000.2010.2020;Ferdi Tayfur,97092,,1970.1980.1990.2000.2010.2020;Güllü,304663,289377317,1980.1990.2000.2010.2020;Tülay Özer,4323056,,1970.1980.1990.2000.2010;Gülden Karaböcek,299636,274333860,1970.1980.1990.2000.2010.2020;Nalan,301854,,1990.2000.2010.2020;Enver Yılmaz,304649,,1980.1990.2000.2010.2020
turkpop|Tarkan,3254,,1980.1990.2000.2010.2020;Ajda Pekkan,16628,,1980.1990.2000.2010.2020;Aynur Aydın,1643930,518877829,2010.2020;Sinan Özen,299140,,1980.1990.2000.2010.2020;Buray,8409310,608509915,2010.2020;Seden Gürel,96425,,1980.1990.2000.2010.2020;Tülay German,101931,256875326,1980.1990.2000.2010.2020;Yaşar,94825,,1990.2000.2010.2020;Çelik,112182,,1980.1990.2000.2010.2020;Ergüder Yoldaş,5794062,,1980.1990.2000.2010.2020;Emre Kaya,304648,,2000.2010.2020;Zeynep Mansur,1460331,,1990.2000.2010.2020
tarab|Mohammed Abdel Wahab,1241915,,;Abdel Halim Hafez,210960,,
mahraganat|Oka Wi Ortega,13233327,,2000.2010.2020
fairuz|Fairuz,211187,,;Ziad Rahbani,215618,,;Wadih El Safi,1104743,,;Maritta Hallani,13051681,1050544633,;Katia Harb,1449562,931936921,
dabke|Omar Souleyman,397079,,
iraqmaqam|Munir Bashir,1216523,,
persian|Hossein Alizadeh,1156478,86092117,;Kayhan Kalhor,81074,,;Mohammad Reza Shadjarian,4839666,86077445,;Homeyra,1258423,285845026,;Marzieh,1358637,90368195,;Alireza Eftekhari,1233238,122025495,;Shusha Guppy,1307099,,;Ramesh,100054,19653406,;Hamid Hiraad,12743775,1255239387,;Roozbeh Azar,1525228,483339921,;Aliasghar Shahzeidi,55029462,,;Mojtaba Asgari,5807361,,;Ali Master,133666152,1464084788,;Salman Salek,1438042,,;Sina Alam,5217796,506760560,
iranpop|Googoosh,1116739,,;Dariush,119691,,;Ebi,106083,,
mizrahi|Zohar Argov,4134223,,1970.1980.1990.2000.2010.2020;Ofra Haza,64132,,1970.1980.1990.2000.2010.2020;Sarit Hadad,451220,,1990.2000.2010.2020;Omer Adam,3618691,451953510,2000.2010.2020;Eden Ben Zaken,6595470,,2010.2020;Haïm Moshe,307743,,1970.1980.1990.2000.2010.2020;Moshe Peretz,1523810,516575068,2000.2010.2020;Avihu Medina,4162354,,1970.1980.1990.2000.2010.2020;Boaz Sharabi,101354,,1970.1980.1990.2000.2010.2020;Linet,325691,319038277,1980.1990.2000.2010.2020;עדן חסון,11443832,1180539623,2010.2020;Dudu Aharon,4162363,379679286,2000.2010.2020;Pe'er Tasi,7604590,625991443,2000.2010.2020;Itzik Kala,3618561,,1970.1980.1990.2000.2010.2020;Kobi Peretz,11217,,1990.2000.2010.2020;Ishay Levi,5483440,,1970.1980.1990.2000.2010.2020;Ahuva Ozeri,1341915,,1970.1980.1990.2000.2010;Moshik Afia,1804531,,1990.2000.2010.2020;Aviva Avidan,1341160,,1970.1980.1990.2000.2010.2020;Itay Levy,10348162,679531587,2010.2020;Itzik Dadya,6398292,,2000.2010.2020;Agam Buhbut,13201359,868587591,2010.2020;Bustan Abraham,83259,,1990.2000.2010.2020;Kfir Atia,72287122,1007686015,2000.2010.2020;Shar-el,1803911,,1990.2000.2010.2020;Avi Sinuani,4162357,,1980.1990.2000.2010.2020;Maor Edri,8351404,,2000.2010.2020;Yaniv Ben Mashiach,3618601,,1990.2000.2010.2020;Liran Aviv,4907701,,2010.2020;Chaim Israel,3210631,,1990.2000.2010.2020
amman|Autostrad,1101418,,2000.2010.2020;El Morabba3,3984461,,2000.2010.2020;Jadal,1251828,,2000.2010.2020
saudi|Abadi Al Johar,135618762,,
khaleeji|Nawal El Kuwaitia,229465965,,;Nabeel Shuail,113756,,
yemen|Abu Bakr Salem,114571,,;A-wa,8475842,,
georgia|Hamlet Gonashvili,207681,,;Trio Mandili,8730264,,;Ensemble Basiani,4500211,,
duduk|Djivan Gasparyan,253339,,;Arto Tunçboyacıyan,648901,,;Tigran Hamasyan,150420,,;Djivan Gasparyan,253339,,;Anahit Papayan,6321830,,
mugham|Alim Qasimov,1669845,,;Aziza Mustafa Zadeh,6164,,;İlkin Dövlətov,268545582,,;Arif Babayev,5451715,,;Habil Aliyev,117937,4660800,;Ramiz Guliyev,5531608,1618257778,;Islam Rzayev,7918710,,;Teymur Mustafayev,5451714,,;Məhəbbət Kazımov,115361942,,;Elçin Həşimov,104050742,,;Humay Qədimova,155826392,,;Sakhavat Mammadov,65286362,1461908783,;Elçin Hüseynov,13591221,,;Rəvanə Qurbanova,209300117,1681996820,
chanson|Serge Gainsbourg,1007,,;Barbara,3590,,;Jacques Brel,1560,,;Joe Dassin,2636,27541729,;Georges Brassens,671,13452274,;Isabelle Aubret,143987,15192119,;Léo Ferré,1626,13501672,;Frida Boccara,152262,,;Jean Ferrat,3925,,;Michèle Arnaud,84516,,;Michel Berger,4594,,;Pierre Bachelet,7537,,;Claude Nougaro,1423,14763619,;Guy Béart,166096,,;Richard Anthony,7139,,;Calogero,29,14959299,;Marcel Amont,131593,,;Gérard Lenorman,4674,15549307,;Hugues Aufray,3194,13502245,;Véronique Sanson,6263,14750172,;Michel Polnareff,1803,19074438,;Jean Philippe,1048331,,;Alain Barrière,13997,6817343,;-M-,867,7003061,;Maxime Le Forestier,3192,14785967,;Anne Sylvestre,55015,,;Michel Fugain,2900,,;Laurent Voulzy,439,20748942,;Claude Lombard,3652871,,;Didier Barbelivien,55755,,
yeye|Françoise Hardy,4676,,;Sylvie Vartan,11440,,;Eddie Barclay,87946,,;Les Parisiennes,146399,,
rapfr|IAM,48,,1990.2000.2010.2020;Suprême NTM,752,,1990.2000.2010.2020;MC Solaar,63,,1990.2000.2010.2020;Booba,390,26485617,1990.2000.2010.2020;Sinik,751,41864733,1990.2000.2010.2020;PNL,1519461,370571621,2010.2020;L'Algérino,13501,,1990.2000.2010.2020;Médine,14289,219204820,1990.2000.2010.2020;Saïan Supa Crew,234,,1990.2000.2010.2020;Lomepal,5111084,609909194,2010.2020;Gradur,5876247,,2010.2020;Freeze Corleone,13755123,1281039362,2000.2010.2020;Mafia K'1 Fry,12986,,1990.2000.2010.2020;STUPEFLIP,939,19333119,2000.2010.2020;Shurik'n,1798,17656303,1990.2000.2010.2020;SCH,162665,252981331,2000.2010.2020;Ninho,5542343,320366644,2010.2020;Tayc,12526056,1240753121,2010.2020;Chilla,4121259,1147222491,2010.2020;Alpha Wann,4428187,458552235,2000.2010.2020;Imen Es,49569672,1420761903,2010.2020;Gazo,8873540,1039356043,2010.2020;Tiakola,13918545,1334731593,2010.2020;kamelancien,13382,79400244,1990.2000.2010.2020;Barack Adama,4432583,504848557,2000.2010.2020;Dadoo,2539,,1990.2000.2010.2020;Fababy,1435566,,2000.2010.2020;Franglish,10695573,1133992199,2010.2020;Jok'air,4907510,527379198,2000.2010.2020;Zola,13962203,1367253654,2010.2020
manouche|Django Reinhardt,1609,104576,;Stéphane Grappelli,15323,,;Biréli Lagrène,8567,,;Didier Lockwood,75591,,;Richard Galliano,7888,,;Quintette Du Hot Club De France,87153,,;Babik Reinhardt,78262,,;Christian Escoudé,78808,,;Raphael Fays,86667,,;David Reinhardt,330775,,;Dorado Schmitt,68700,271644623,;Diego Imbert,288899,,;Tchan-tchou Vidal,56350,,;Coco Briaval,2582961,,;Steeve Laffont,197693,,;Frédéric Belinsky,2205621,,;Samy Daussat,5040516,,;Christine Tassan,14194549,1529951538,;Frank Anastasio,4839659,,
musette|Gus Viseur,80602,,;Tony Murena,85613,,;Jo Privat,85617,,;Yvette Horner,70293,,
coldwave|Asylum Party,4636146,,1970.1980;Trisomie 21,55287,,1970.1980;Die Form,8037,,1970.1980;Opera Multi Steel,1275748,,1980
zouk|Kassav',16242,15532121,1980.1990.2000.2010.2020;Jocelyne Béroard,55790,,1980.1990.2000.2010.2020;Zouk Machine,3184,,1980.1990.2000.2010.2020;La Compagnie Créole,4667,78950408,1980.1990.2000.2010.2020;Kaysha,741,,1990.2000.2010.2020;Francky Vincent,5609,,1980.1990.2000.2010.2020;Kalash,73018,,2000.2010.2020;Patrick Saint-Eloi,58880,,1980.1990.2000.2010;Jennifer Dias,537303,,2000.2010.2020;Fanny J,73441,,2000.2010.2020;Experience 7,452615,,1980.1990.2000.2010.2020;Soumia,85003,,1990.2000.2010.2020;Gilles Floro,57021,204348702,1980.1990.2000.2010.2020;Jocelyne Labylle,83134,,1990.2000.2010.2020;Medhy Custos,13341,,1990.2000.2010.2020;Perle Lama,142313,,2000.2010.2020;Christiane Vallejo,148869,,1980.1990.2000.2010.2020;Eddy Miath,144671,,1980.1990.2000.2010.2020;Eric Brouta,367292,,1980.1990.2000.2010;Harry Diboula,17024,,1990.2000.2010.2020;Jane Fostin,55392,32731033,1980.1990.2000.2010.2020;Jean-claude Naimro,58881,,1980.1990.2000.2010.2020;Jean-michel Rotin,84945,,1980.1990.2000.2010.2020;Jean-philippe Marthely,57018,,1980.1990.2000.2010.2020;Joyeux de Cocotier,1915321,,1980.1990.2000.2010.2020;Leila Chicot,85131,129978372,1990.2000.2010.2020;Richard birman,150356,,1980.1990.2000.2010.2020;Sonia Dersion,17194,,1990.2000.2010.2020;Claude Vamur,12620,,1980.1990.2000.2010.2020;Célia Delver,259830,,1990.2000.2010.2020
maloya|Danyel Waro,15624,,;Firmin Viry,1530657,,;Christine Salem,1449671,,;Davy Sicard,66542,,;René Lacaille,605795,,;Tiloun,4410227,,;Meddy Gerville,355741,,;Michou,441183,,;Maya Kamaty,4935263,,;Ziskakan,55617,,;Alain Péters,171327,299024947,;Francoise Guimbert,6871635,,;Jean-pierre Boyer,56464,,;Ann O'aro,50958062,,;Lindigo,158194,,;Gramoun Bébé,171144,,;Lo Rwa Kaf,661959,,;Michel Admette,646676,,;Nathalie Natiembé,70951,,;Ti-Fred,6473735,,;Benjam,377960,,;Frédéric Joron,1419010,,;Gwendoline Absalon,9175764,,;Zanmari Baré,5351421,,;Maximin Boyer,6667680,,;Tapok,68966,,;Zong,58338,,;Grèn Sémé,1631192,,;Gramoun Sello,440312,,;Jako Maron,810946,,
ukrock|The Kinks,1415,,;The Rolling Stones,11,,;David Bowie,997,,
ukelectro|808 State,4960,,1980.1990.2000.2010;The Chemical Brothers,81,,1980.1990.2000.2010;Orbital,3065,,1980.1990.2000.2010
britpop|Blur,743,528564,1990;Oasis,927,512633,1990;Pulp,2003,312518,1990
punkuk|The Clash,2,,1970.1980;Buzzcocks,2485,,1970.1980
postpunk|Joy Division,1249,,1970.1980;The Fall,10735,,1970.1980
grime|Dizzee Rascal,2388,3028529,2000.2010.2020;Wiley,2370,7057897,2000.2010.2020;Skepta,432022,167376669,2000.2010.2020
dnb|Roni Size,3618,,1990.2000.2010.2020;Goldie,5523,,1990.2000.2010.2020;LTJ Bukem,3619,,1990.2000.2010.2020
triphop|Massive Attack,612,526404,1990.2000.2010.2020;Tricky,1541,,1990.2000.2010.2020
dubstep|Skream,198649,255055183,2000.2010.2020;Burial,6281,468355684,2000.2010.2020;Benga,300357,,2000.2010.2020
idm|Aphex Twin,580,933316773,1990.2000.2010.2020;Autechre,6374,,1990.2000.2010.2020;Boards of Canada,1098,2989314,1990.2000.2010.2020
nwobhm|Black Sabbath,647,,1970.1980.1990.2000.2010.2020;Judas Priest,533,,1970.1980.1990.2000.2010.2020;Iron Maiden,931,546381,1970.1980.1990.2000.2010.2020
shoegaze|my bloody valentine,2465,206711,1980.1990;Slowdive,2021,528315,1980.1990;Ride,1303,496692,1980.1990
britfolk|Nick Drake,2062,,1960.1970.1980.1990.2000.2010.2020;Fairport Convention,74254,,1960.1970.1980.1990.2000.2010.2020;Pentangle,108402,,1960.1970.1980.1990.2000.2010.2020
asianunder|Talvin Singh,4991,,1990.2000.2010.2020;Asian Dub Foundation,1422,,1990.2000.2010.2020
welsh|Super Furry Animals,5921,,1990.2000.2010.2020;Manic Street Preachers,2498,,1990.2000.2010.2020;Gorky's Zygotic Mynci,5104,,1990.2000.2010.2020
glasgow|Orange Juice,6390,,1980.1990.2000.2010.2020;Belle and Sebastian,887535,,1980.1990.2000.2010.2020;Teenage Fanclub,2821,,1980.1990.2000.2010.2020
irishtrad|The Chieftains,3332,,;The Dubliners,3786,484873,;Planxty,103645,78429331,;Dervish,98273,155907700,;Luke Kelly,126380,,;Wolfe Tones,85146,,;John Sheahan,4311930,,;Seán Cannon,4311929,,;Patsy Watchorn,93955,,;Aimee Banks,14086959,,;Lankum,13157879,,;Johnny McEvoy,116353,,;Mícheál Ó Súilleabháin,211327,,;Iarla Ó Lionáird,211033,,;We Banjo 3,5010625,,;The Mary Wallopers,74582192,1480009717,;Brigid Mae Power,10312926,,;Grooveline,1105155,1542256011,;SexyTadhg,252164382,1727716818,;Radie Peat,13433621,,;Oisin,108394,,
technode|Basic Channel,180051,,1980.1990.2000.2010.2020;Ellen Allien,2031,,1990.2000.2010.2020;Paul Kalkbrenner,6377,,1980.1990.2000.2010.2020;Sven Väth,6567,,1980.1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;DJ Hell,146696,7283002,1980.1990.2000.2010.2020;Westbam,15813,,1980.1990.2000.2010.2020;Boys Noize,9907,,2000.2010.2020;Modeselektor,573,79932122,1990.2000.2010.2020;Zombie Nation,2603,,1990.2000.2010.2020;Ricardo Villalobos,13763,,1990.2000.2010.2020;Moritz von Oswald,202217,,1990.2000.2010.2020;DJ Quicksilver,3067,,1990.2000.2010.2020;Hardfloor,10152,,1990.2000.2010.2020;Jam & Spoon,137,13432262,1990.2000.2010.2020;Alec Empire,9902,,1990.2000.2010.2020;Darren Emerson,396064,,1980.1990.2000.2010.2020;Monika Kruse,181167,,1990.2000.2010.2020;Oliver Lieb,15256,,1980.1990.2000;DJ Dean,6656,,1990.2000.2010.2020;Robert Babicz,63380,,1990.2000.2010.2020;MEUTE,9686854,1074700244,2010.2020;Aérea Negrot,712350,,2000.2010.2020;Royal Gigolos,437,,2000.2010.2020;Dr. Motte,4457348,,1980.1990.2000.2010.2020;le Shuuk,161551,292061424,2000.2010.2020;Oliver Huntemann,292291,,1980.1990.2000.2010.2020;Members of Mayday,3722,,1990.2000.2010.2020;Ben Klock,178264,,1990.2000.2010.2020;Marek Hemmann,277650,,1990.2000.2010.2020
ndw|Nena,2211,,1980;Ideal,104352232,,1980;Peter Schilling,2488,40633216,1970.1980;Fehlfarben,67148,,1970.1980;Extrabreit,16454,,1970.1980;Der Plan,184338,,1970.1980
schlager|Udo Jürgens,70292,,;Roland Kaiser,70387,,;Helene Fischer,215668,,;Nicole,69904,,;Andrea Berg,16317,,;Ireen Sheer,81211,13498087,;Michelle,5645,4580770,;Lena Valaitis,17223,28097989,;Lou,129712,,;Tony Marshall,76956,16229114,;Andrea Jürgens,75452,17838470,;Costa Cordalis,76397,14662589,;Cindy & Bert,272520,,;Michael Holm,71195,14428311,;Kristina Bach,71177,15809797,;Werner Müller,80774,,;Michael Wendler,16674,56839534,;Bläck Fööss,5770,44827285,;Henry Valentino,142537,32950296,;Andreas Martin,70472,16304057,;Edina Pop,203079,,;Margot Hellwig,196640,,;Höhner,13585,,;Die Flippers,16899,18934574,;Andreas Holm,77216,,;Diana Sorbello,134751,,;Daniela Alfinito,364135,299818082,;Eberhard Hertel,78922,,;Wolkenfrei,4995016,674057363,;Martin Mann,450054,,
eurodance|Snap!,126,41892336,1990;Culture Beat,3182,,1990;La Bouche,6346,,1990;Dieter Bohlen,69949,2627866,1990;Blue System,13547,,1990;Mr. President,134,,1990;A Touch Of Class,77000,190723073,1990;Captain Jack,3668,72551112,1990;U96,4135,14387602,1990;E-Rotic,2958,14608962,1990;Fragma,8238,64970583,1990;Masterboy,1468,,1990;MAXX,1120023,,1990;666,41,68166258,1990;Fun Factory,2418,192627475,1990;Sin With Sebastian,14804,,1990;Yanou,152237,,1990;Captain Hollywood Project,12023,,1990;Pulsedriver,772,,1990;Bass Bumpers,86552,,1990;Loft,4486,,1990;Milk & Sugar,9961,16996830,1990;Centory,9406,,1990;Chyp-Notic,450576,,1990;Taboo,65176,,1990
gabber|Neophyte,58372,,1990.2000.2010.2020;DJ Paul Elstak,1218733,24044627,1990.2000.2010.2020;Korsakoff,468074,,2000.2010.2020;Gabber Piet,4944664,,1990.2000.2010.2020;Day-Mar,789185,,2000.2010.2020;Kasparov,1203864,,1990.2000.2010.2020
trancenl|Tiësto,434,,1990.2000.2010.2020;Armin van Buuren,10620,17976294,1990.2000.2010.2020;Ferry Corsten,4352,,1990.2000.2010.2020;Richard Durand,295935,209775796,2000.2010.2020;Jorn Van Deynhoven,470519,,2000.2010.2020
newbeat|Confetti's,86531,,1980.1990;Erotic Dissidents,1003173,,1980.1990
swisselectro|Yello,3353,,1970.1980.1990.2000.2010.2020;Grauzone,9570,,1970.1980.1990.2000.2010.2020;The Young Gods,4274,,1970.1980.1990.2000.2010.2020
austropop|Falco,8803,,1970.1980.1990.2000.2010.2020;Wolfgang Ambros,71859,,1970.1980.1990.2000.2010.2020;Rainhard Fendrich,69930,,1970.1980.1990.2000.2010.2020;Voodoo Jürgens,10384022,1450978470,2000.2010.2020;4xang,170272097,,1990.2000.2010.2020;Pauls Jets,15162853,1403090655,2010.2020
viennadub|Kruder & Dorfmeister,2612,,1990.2000.2010.2020;Parov Stelar,3452,62288424,1990.2000.2010.2020;Waldeck,8106,,1990.2000.2010.2020;Tosca,2044,,1990.2000.2010.2020
italia|Ennio Morricone,1536,,;Piero Umiliani,4916,,;Mina,9492,,
canzone|Fabrizio De André,3164,,;Lucio Battisti,3305,,;Paolo Conte,635,,
italodisco|Gazebo,8804,,1980;Righeira,4332,17049862,1980;Baltimora,12794,42176775,1980;Raf,7369,,1980;Matia Bazar,10261,,1970.1980;La Bionda,1164,,1970.1980;Koto,9229,,1980;Radiorama,83036,,1980;Albert One,379973,,1970.1980;Kano,7659574,,1970.1980;Silver Pozzoli,375435,,1980;Gary Low,86529,,1980;My Mine,260233,,1980;Baby's Gang,12993,,1980;Pink Project,422692,,1980;Mr. Flagio,10950410,,1980
napoli|Roberto Murolo,83238,,;Renato Carosone,64635,,;Pino Daniele,64816,,;Natale Galletta,78481,,;Eugenio Bennato,72218,,;Mauro Nardi,78521,,;Tony Tammaro,4787329,,;Nuova Compagnia Di Canto Popolare,12751,,;Tony Marciano,111172,,;Tamburi Del Vesuvio,10144734,,;Le Piccole Ore,103370,,
tarantella|Canzoniere Grecanico Salentino,281732,,;Officina Zoè,391610,,;Antonio Infantino,60306,,;Nuova Compagnia Di Canto Popolare,12751,,
flamenco|Paco de Lucía,3293,,1970.1980.1990.2000.2010;Camarón de la Isla,7768,,1970.1980.1990.2000.2010.2020;Lole y Manuel,12497,,1970.1980.1990.2000.2010.2020;Las Ketchup,4312,525316,2000.2010.2020;Azúcar Moreno,77176,15411979,1980.1990.2000.2010.2020;Remedios Amaya,77276,,1970.1980.1990.2000.2010.2020;Vicente Amigo,4902,,1980.1990.2000.2010.2020;Carmen Linares,134094,,1970.1980.1990.2000.2010.2020;Enrique Morente,77291,,1970.1980.1990.2000.2010;Mala Rodríguez,15373,3181420,1990.2000.2010.2020;Chambao,6623,,2000.2010.2020;Lola Indigo,48765861,1408847364,2010.2020;Tomatito,75091,,1970.1980.1990.2000.2010.2020;Paco Peña,95401,,1970.1980.1990.2000.2010.2020;Niña Pastori,11980,27407782,1990.2000.2010.2020;Martirio,250899,,1970.1980.1990.2000.2010.2020;Antonio Carbonell,1428559,,1990.2000.2010.2020;Manolo Sanlucar,75277,,1970.1980.1990.2000.2010.2020;Miguel Poveda,253903,,1990.2000.2010.2020;Dolores Vargas,877038,,1970.1980.1990.2000.2010.2020;Paco Cepero,159017,,1970.1980.1990.2000.2010.2020;María Peláe,13327367,,2010.2020;Jorge Pardo,15446,,1970.1980.1990.2000.2010.2020;Juan Martin,251691,,1970.1980.1990.2000.2010.2020;Manuel Agujetas,1710804,,1970.1980.1990.2000.2010.2020;Gerardo Nuñez,65348,,1980.1990.2000.2010.2020;El Lebrijano,74385,,1970.1980.1990.2000.2010.2020;Javier Ruibal,125989,,1970.1980.1990.2000.2010.2020;El Cabrero,153735,,1970.1980.1990.2000.2010.2020;Nino Josele,70278,,1990.2000.2010.2020
rumbacat|Peret,14540,,;Los Manolos,77274,,;La Pegatina,299712,,;Ladilla Rusa,12621593,,;La Cabra Mecánica,66403,,;Azucarillo Kings,106396,,;Argentina Coral,360495,,;Svetlana,295564311,1599351431,;La Banda del Panda,4690199,,;Gertrudis,102620,,;Xanguito,12797167,1270662623,;Serko,8308166,314375722,;Landry el rumbero,1445817,,
movida|Alaska Y Dinarama,242244,,1970.1980;Radio Futura,4802,,1970.1980;Nacha Pop,4788,,1970.1980
galicia|Carlos Núñez,7489,,;Milladoiro,248955,,;Mercedes Peón,348455,,;Uxía,174898,,
fado|Amália Rodrigues,5005,,;Carlos Do Carmo,55354,18401377,;Mariza,16455,,;Ana Moura,314634,,;Cristina Branco,4684,14968821,;Paulo De Carvalho,123002,,;Linda de Suza,273719,293259234,;Katia Guerreiro,94047,41674224,;Carminho,638273,,;Celeste Rodrigues,337776,,;Mafalda Arnauth,242045,,;Deolinda,99991,,;Camané,211401,,;Antonio Zambujo,56103,189688500,;Argentina Santos,1330483,,;Gisela João,4843819,,;Adriano Correia De Oliveira,449307,,;Raquel Tavares,396785,,;Cuca Roseta,1204719,,;Lula Pena,1368925,,;Maria Teresa De Noronha,83202,,;António Chainho,1425300,,;A Naifa,113860,,;Fernando Machado Soares,314729,,;Júlio Resende,1333212,,;Joana Amendoeira,93628,,;Maria José Valério,4149056,,;Joao Braga,85887,,;Armandinho,12941,,;Beatriz Da Conceiçao,453350,,
rebetiko|Markos Vamvakaris,78273,,;Rosa Eskenazi,551303,,;Vassilis Tsitsanis,77706,,;Roza Eskenazy,435998,68839092,;Sotiria Bellou,125038,,;Dimitrios Semsis,250648082,,;Marika Ninou,80832,,;Anestis Delias,1320133,,;Manolis Chiotis,740599,,;Yannis Papaioannou,1306856,,;Giovan Tsaous,4247579,,;Michalis Genitsaris,78275,,;Spyros Peristeris,1306857,157147540,;Antonis Diamantidis,4178447,,;Kostas Roukounas,584465,,;Grigoris Asikis,1320172,,;Stelios Perpiniadis,4519637,,;Loukas Daralas,584466,,;Stella Haskil,1306493,,;Giorgos Mitsakis,584071,,;Dimitris Gogos,1306396,,;Prodromos Tsaousakis,241049,,;Mary Linda,1643408,211306556,;Voula Gika,1480210,,;Kostas Kaplanis,584464,,;Ioanna Georgakopoulou,1306492,,;Ria Kourti,375500,,;Rena Dalia,1320674,,;Kostas Papadopoulos,70223,,;Odysseas Moschonas,1307813,263430222,
entechno|Manos Hadjidakis,80554,,;Maria Farantouri,153127,,;Haris Alexiou,80597,39701368,;Dionysis Savvopoulos,80921,,;Nikos Papazoglou,100348,,;Giannis Parios,374993,,;Fivos Delivorias,69870,172421960,;Melina Aslanidou,70468,17794419,;Kostas Chatzis,112264,270669503,;Giorgos Chatzinasios,281256,31364922,;Chronis Aidonidis,1321949,,;Stamatis Kraounakis,70101,,;Sokratis Malamas,100336,,;Miltos Pashalidis,241692,363412295,;Giorgos Karadimos,329848,,;Christos Thivaios,375264,106100891,;Thanasis Gkaifyllias,12536706,,;Haris & Panos Katsimihas,136689,26390490,;Sofia Papazoglou,79986,,;Andreas Katsigiannis,375506,208435051,;Giannis Vardis,112433,,;Lakis Chalkias,116196,,;Nikos Zoudiaris,374970,,;Stathis Drogosis,240292,,;Penny Baltatzi,5515647,,;Dimitris Kanellos,378682,,;Dimitris Mystakidis,516276,377822252,;Dimitris Zervoudakis,243369,,;Elena Leoni,153794282,,;Giorgos Papachristoudis,206984847,1689847440,
nordic|ABBA,180,,1970.1980.1990.2000.2010.2020;Roxette,1755,,1970.1980.1990.2000.2010.2020;Robyn,2648,,1970.1980.1990.2000.2010.2020
melodeath|At the Gates,5581,57658038,1990.2000.2010.2020;In Flames,120,15866128,1990.2000.2010.2020;Dark Tranquillity,3561,18243687,1990.2000.2010.2020;Arch Enemy,1392,18098340,1990.2000.2010.2020;Amon Amarth,6065,54261107,1990.2000.2010.2020;Soilwork,1786,6767103,1990.2000.2010.2020;Amaranthe,807296,421114522,2000.2010.2020;Dissection,7372,,1990.2000;Hypocrisy,3023,15788810,1990.2000.2010.2020;Sonic Syndicate,14973,80083126,2000.2010.2020;Scar Symmetry,65412,81695527,2000.2010.2020;Avatar,114366,187616241,2000.2010.2020;Niklas Sundin,4599607,,1990.2000.2010.2020;Nightrage,101130,19092957,2000.2010.2020;Dimension Zero,14643,,1990.2000.2010.2020;The Unguided,1669637,,2010.2020;The Halo Effect,149492812,1592180647,2020;Carnal Forge,161210,,1990.2000.2010.2020;Darkane,66735,,1990.2000.2010.2020;In Mourning,789040,272340162,2000.2010.2020;Skyfire,1090019,,1990.2000.2010.2020;Anders Björler,4601994,,1990.2000.2010.2020;Solution .45,1475744,,2000.2010.2020;One Man Army And The Undead Quartet,65414,,2000.2010.2020;Christian Älvestam,4429776,,1990.2000.2010.2020;Unanimated,1695980,,1990.2000.2010.2020;Peter Dolving,3912581,,1990.2000.2010.2020;Zonaria,155568,261989161,2000.2010.2020;This Ending,428403,,2000.2010.2020;Centinex,327867,,1990.2000.2010.2020
blackmetal|Darkthrone,7641,,1990.2000.2010.2020;Mayhem,6696,,1990.2000.2010.2020
ecmjazz|Jan Garbarek,7706,,1970.1980.1990.2000.2010.2020;Terje Rypdal,5149,,1970.1980.1990.2000.2010.2020;Nils Petter Molvær,76613,,1970.1980.1990.2000.2010.2020
bergen|Röyksopp,480,,1990.2000.2010.2020;Annie,576,,1990.2000.2010.2020
danishindie|Mew,2160,,1990.2000.2010.2020;Efterklang,7256,,1990.2000.2010.2020;Kashmir,4041,,1990.2000.2010.2020
suomirock|Hanoi Rocks,77982,,1980.1990.2000.2010.2020;HIM,1071,,1980.1990.2000.2010.2020;Eppu Normaali,211201,74323563,1980.1990.2000.2010.2020;YO,132118182,80716382,1980.1990.2000.2010.2020;Popeda,241068,74611549,1980.1990.2000.2010.2020;Juice Leskinen Grand Slam,4313002,,1980.1990.2000.2010.2020
fintango|Olavi Virta,249669,,;Reijo Taipale,69725,,;Eino Gron,243491,,
iceland|Björk,630,,1980.1990.2000.2010.2020;Sigur Rós,1417,,1980.1990.2000.2010.2020;múm,1672,,1980.1990.2000.2010.2020
estonia|Arvo Pärt,1613,,1970.1980.1990.2000.2010.2020;Veljo Tormis,2012671,,1970.1980.1990.2000.2010.2020
latvia|Raimonds Pauls,96930,,1970.1980.1990.2000.2010.2020;Prāta Vētra,103210,,1970.1980.1990.2000.2010.2020;Laima Vaikule,4658413,,1970.1980.1990.2000.2010.2020
vilnius|Vladimir Tarasov,1045258,,1970.1980.1990.2000.2010.2020
polishjazz|Tomasz Stanko,79685,,;Zbigniew Namysłowski,6304440,,
discopolo|Marcin Miller,4095768,,1990.2000.2010.2020;Toples,5883597,,1990.2000.2010.2020;domiNo,7549,,1990.2000.2010.2020;Top One,1158465,,1990.2000.2010.2020;Tomasz Niecik,7294754,954818004,2000.2010.2020;Classic,249171,,1990.2000.2010.2020;Skaner,5547631,,1990.2000.2010.2020;Milano,189989,,1990.2000.2010.2020
czpop|Karel Gott,79674,,;Helena Vondrackova,194231,,;Olympic,1335285,,
slovpop|Elán,5529583,,1970.1980.1990.2000.2010.2020;Marika Gombitová,1515311,,1970.1980.1990.2000.2010.2020;Miroslav Žbirka,1514381,,1970.1980.1990.2000.2010.2020
tanchaz|Muzsikas,372004,,1970.1980.1990.2000.2010.2020;Márta Sebestyén,4089,,1970.1980.1990.2000.2010.2020;Kálmán Balogh,518044,,1970.1980.1990.2000.2010.2020
lautari|Taraf de Haïdouks,10097,63357674,;Fanfare Ciocarlia,169931,,;Mahala Rai Banda,258646,,;Grigoras Dinicu,1322736,,;Tzanca Uraganu,8951156,,;Nelu Ploiesteanu,74287,,
rominimal|Rhadoo,504889,,2000.2010.2020;Petre Inspirescu,1366667,,2000.2010.2020;Raresh,432774,,2000.2010.2020
bgvoices|Le Mystère Des Voix Bulgares,148984,,;Ivo Papasov,516831,,;Valya Balkanska,1229475,,
chalga|Azis,356996,,1990.2000.2010.2020;Preslava,6937433,,2000.2010.2020;Sofi Marinova,182304,,1990.2000.2010.2020;Anelia,11979660,,2000.2010.2020;Galena,5195381,,2000.2010.2020;Desi Slava,11190584,355854717,1990.2000.2010.2020;Ivana,817030,,1990.2000.2010.2020;Gergana,56772992,,2000.2010.2020;Malina,2159021,,2000.2010.2020;Emanuela,290939,328119421,2000.2010.2020;Toni Storaro,1422393,,2000.2010.2020;Alisia,166310,,2000.2010.2020;Krum,1418014,,2000.2010.2020;Reni,1000573,,1990.2000.2010.2020;Galin,11200218,509475381,2010.2020;Teodora,51907152,,2000.2010.2020;Tzvetelina,9047698,,1990.2000.2010.2020;Tanya Boeva,400985,,1990.2000.2010.2020;Valia,5187819,,2000.2010.2020;Dimana,7216824,,2000.2010.2020;Silvia,874487,,1990.2000.2010.2020;Yanitsa,1466710,,2000.2010.2020;LUNA,113877532,,1990.2000.2010.2020;Vanya,537805,,2010.2020;Esil Duran,122885032,,1990.2000.2010.2020;Veronika,604982,,2000.2010;Emi Stambolova,356880,,1990.2000.2010.2020;AMET,53252232,,1990.2000.2010.2020;Magda,91433,,2000.2010.2020;Nelina,1250960,,1990.2000.2010.2020
turbofolk|Ceca,16554,,1990.2000.2010.2020;Lepa Brena,1128796,,1990.2000.2010.2020;Dragana Mirkovic,1118651,,1990.2000.2010.2020;Jelena Karleusa,103421,276663819,1990.2000.2010.2020;Milan Stankovic,1397506,,2000.2010.2020;Seka Aleksic,1095291,309535625,2000.2010.2020;Indira Radic,1388925,,1990.2000.2010.2020;Neda Ukraden,356932,,1990.2000.2010.2020;Stoja,1085507,272347862,1990.2000.2010.2020;Sinan Sakic,1385805,396338800,1990.2000.2010;Dara Bubamara,1388929,,1990.2000.2010.2020;Aca Lukas,553740,309427432,1990.2000.2010.2020;Viki Miljkovic,1388932,1143487193,1990.2000.2010.2020;Mile Kitic,1119010,310363401,1990.2000.2010.2020;Miroslav Ilic,432917,288032548,1990.2000.2010.2020;Nedeljko Bajic Baja,804969,,1990.2000.2010.2020;Vesna Zmijanac,1388926,,1990.2000.2010.2020;Tanja Savic,1388965,,2000.2010.2020;Goga Sekulic,1159581,,2000.2010.2020;Sandra Afrika,5170846,417977064,2000.2010.2020;Lepi Mica,4890528,,1990.2000.2010.2020;Milica Todorovic,1397522,,2000.2010.2020;Mina Kostic,1397519,,2000.2010.2020;Zlata Petrovic,1388955,,1990.2000.2010.2020;Marta Savic,1385833,352384466,1990.2000.2010.2020;Breskvica,73119332,1478616969,2010.2020;Slađa Delibašić,1560979,,1990.2000.2010.2020;đani,9280570,,1990.2000.2010.2020;Aco Pejovic,810381,391928556,2000.2010.2020;Goca Bozinovska,1385830,,1990.2000.2010.2020
guca|Boban Markovic,182309,,;Goran Bregović,640,,;Fejat Sejdic,4308896,,
klapa|Klapa Cambi,321778,,;Klapa Intrade,321784,,;Oliver Dragojevic,321900,1499026496,;KLAPA SAGENA,4652957,,
laibach|Laibach,3551,19515616,1980.1990.2000.2010.2020;Borghesia,261127,,1980.1990.2000.2010.2020;Pankrti,1552006,,1980.1990.2000.2010.2020
sevdah|Safet Isovic,3631371,291506254,;Himzo Polovina,1686502,,;Damir Imamovic,436339,,;Hanka Paldum,99871,259999677,;Sabahudin Kurt,11428580,807802748,;Mostar Sevdah Reunion,263233,,;Zaim Imamović,4125324,,;Al Dino,1397527,,;Armin Muzaferija,4313072,,;Rade Jovanovic,4877091,,;DIVANHANA,463480,771585701,;Hasiba Agic,4800856,,;Alma Subašić,142719862,,;Vinko Brnada,1397476,,
skopje|Esma Redžepova-Teodosievska,10173584,62208061,;Ferus Mustafov,182302,,;Toše Proeski,112104,,;Kočani Orkestar,11640,,;Ajnur Serbezovski,4859602,659289646,
isopoly|Saz'iso,13275393,,;Eli Fara,4031730,,
kyiv|Okean Elzy,796042,,1990.2000.2010.2020;DakhaBrakha,5492952,,1990.2000.2010.2020;Go_A,11498862,,1990.2000.2010.2020
minsk|Super Besse,7792564,,2000.2010.2020;Nurnberg,1054675,1506273916,2010.2020
moldova|O-Zone,22,,2000.2010.2020;Zdob şi Zdub,466643,,2000.2010.2020
hiphop|Public Enemy,3233,,1980.1990.2000;A Tribe Called Quest,1862,1587965,1980.1990.2000;Nas,73,,1980.1990.2000;Beastie Boys,194746,1971863,1980.1990.2000;Missy Elliott,91,162802,1980.1990.2000;will.i.am,10226,3495273,1980.1990.2000;Macklemore,152291,283347662,2000;TLC,183,17360,1990.2000;G-Unit,2544,,1990.2000;Lupe Fiasco,5047,2851441,2000;DJ Shadow,1214,133086,1980.1990.2000;Lloyd Banks,737,5499815,1990.2000;Afroman,3335,88434,1990.2000;Ghostface Killah,2528,462455,1990.2000;Swizz Beatz,15383,1244409,1990.2000;Bad Meets Evil,1272458,148485360,1990.2000;Obie Trice,397,,1990.2000;Immortal Technique,3525,,2000;Masta Killa,15340,877178,1990.2000;Tony Yayo,2533,,1990.2000;De La Soul,1312,3496517,1980.1990.2000;Biz Markie,8885,397061,1980.1990.2000;N.E.R.D,240,626510,1990.2000;Mase,5814,1413499,1990.2000;J Dilla,4064,1453916030,1990.2000;Dj Premier,290503,1209631,1980.1990.2000;Salt-N-Pepa,280,80680,1980.1990.2000;The Sugarhill Gang,299,,1980.1990.2000;U-God,13057,31967835,1990.2000;Twista,298,745519,1990.2000
soul|Marvin Gaye,1154,,;Stevie Wonder,166,,;Aretha Franklin,2059,,
blues|Muddy Waters,5414,26643,;Howlin' Wolf,8987,,;B.B. King,3614,75207,;Chuck Berry,2833,343170,;Stevie Ray Vaughan,12297,484957,;John Lee Hooker,1159,97536,;J.J. Cale,1436,,;Buddy Guy,8680,97577,;Ry Cooder,4419,,;Big Mama Thornton,8989,,;Gregg Allman,77522,,;Duane Allman,133105,,;Taj Mahal,4418,10735,;Johnny Winter,4191,474961,;Bobby Bland,134168,,;Albert King,4192,,;Sister Rosetta Tharpe,57107,83567,;Freddie King,8569,,;Little Walter,5426,,;T-bone Walker,58312,533197,;Elmore James,9522,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Junior Wells,73559,1166346,;Koko Taylor,8992,34085,;Lightnin' Hopkins,9521,179321,;Blind Willie Johnson,5397,,;Paul Butterfield,66964,,;Sonny Terry,78279,,;Mike Bloomfield,73824,897260,
funk|James Brown,1622,117118,1960.1970.1980;Parliament,909,79943,1960.1970.1980;Ohio Players,7638,133901,1960.1970.1980;Marvin Gaye,1154,,1960.1970.1980;Earth  Wind & Fire,248,290699,1970.1980;Curtis Mayfield,2027,,1960.1970.1980;Kool & The Gang,305,128491,1960.1970.1980;Rick James,5091,101367,1960.1970.1980;George Clinton,2721,291329,1960.1970.1980;Sly Stone,122028,,1960.1970.1980;Teddy Pendergrass,10808,162183,1970.1980;Kc & The Sunshine Band,86548,,1970.1980;Larry Graham,318720,722093,1960.1970.1980;Commodores,173,127282,1960.1970.1980;Aaron Neville,7445,94614,1960.1970.1980;Funkadelic,2720,32181103,1960.1970.1980;Sylvester,7179,266221530,1970.1980;Lamont Dozier,64519,,1960.1970.1980;Charles Bradley,1027239,206064023,1960.1970.1980;Jeffrey Osborne,76292,35677,1970.1980;Tower of Power,247,487841,1960.1970.1980;Parliament/Funkadelic,1019676,,1960.1970.1980;The Meters,899,7314214,1960.1970.1980;Bobby Byrd,8588,,1960.1970.1980;Frankie Beverly,243790,,1960.1970.1980;DeBarge,10812,,1970.1980;The Bar-Kays,11204,,1960.1970.1980;Archie Bell & The Drells,66486,13692062,1960.1970.1980;Zapp,251375,567602,1970.1980;Jean Knight,6686,,1960.1970.1980
usrock|The Doors,847,,1960.1970.1980.1990.2000;Fleetwood Mac,169,,1960.1970.1980.1990.2000
bebop|Charlie Parker,2692,284786497,;Dizzy Gillespie,9242,,;Thelonious Monk,5136,45058,;Sarah Vaughan,2393,79995,;Stan Getz,3458,,;Dexter Gordon,133534,,;Cannonball Adderley,5622,120183,;Kenny Clarke,57550,,;Ray Brown,75656,121207,;Clark Terry,56926,,;Clifford Brown,6163,,;Lee Konitz,66049,1386802,;J.J. Johnson,73517,,;Milt Jackson,57555,50103,;Paul Chambers,103160,2162181,;Lou Donaldson,14902,394680,;Philly Joe Jones,78502,1101553,;Oliver Nelson,5117,,;Gene Ammons,57529,,;Shirley Scott,152062,,;Andrew Hill,5137,,;Mickey Roker,4431032,,;Ted Curson,74658,,;Don Byas,57559,,;Illinois Jacquet,58321,,;Charlie Rouse,69637,,;Hampton Hawes,74577,,;Dannie Richmond,777865,,;Leroy Vinnegar,435317,,
nola|Louis Armstrong,2337,,;Jelly Roll Morton,57544,,;Sidney Bechet,55667,,
freejazz|Ornette Coleman,6531,,;Albert Ayler,5140,,;Cecil Taylor,104893,,;Charlie Haden,15424,,;Eric Dolphy,10603,,;Don Cherry,78613,,;Weather Report,2569,499809,;Pharoah Sanders,5999,27988,;Jack DeJohnette,78606,125516,;Sheila Jordan,242114,,;Tom Harrell,4680,,;Gary Peacock,14709,,;Jimmy Giuffre,64413,,;Paul Motian,76392,5324392,;Chris Potter,74604,,;Muhal Richard Abrams,105509,,;Jaki Byard,70906,,;Dewey Redman,63559,,;Ravi Coltrane,71541,3567864,;Grachan Moncur III,93664,,;Burton Greene,109142,,;Art Ensemble Of Chicago,76031,,;Amina Claudine Myers,454913,,;William Parker,615205,,;Julian Priester Pepo Mtoto,828868,,;Jeanne Lee,133127,,;Arthur Doyle,1165088,,;Joe McPhee,96871,,;Hamid Drake,615202,,;Joe Maneri,79715,,
spiritual|Pharoah Sanders,5999,,1960.1970.1980.1990.2000.2010.2020;Alice Coltrane,5145,,1960.1970.1980.1990.2000.2010.2020;Sun Ra,9317,,1960.1970.1980.1990.2000.2010.2020;Albert Heath,4462339,,1960.1970.1980.1990.2000.2010.2020
memphis|Otis Redding,2945,,;Al Green,2369,,;Bettye Crutcher,80796,,
phillysoul|The O'Jays,5451,67816,1960.1970.1980;Harold Melvin & The Blue Notes,11211,,1960.1970.1980;MFSB,3231,461544,1970.1980
disco|Chic,2640,555106,1970.1980;Donna Summer,3521,,1970.1980;Sylvester,7179,266221530,1970.1980;Village People,1089,51097,1970.1980;Barry Gibb,15500,81312551,1970.1980;Rick James,5091,101367,1970.1980;Teddy Pendergrass,10808,162183,1970.1980;Kc & The Sunshine Band,86548,,1970.1980;Sister Sledge,2397,721030,1970.1980;Lipps Inc.,160511,371100,1970.1980;Leon Ware,131782,352990,1970.1980;Van McCoy,2192,,1970.1980;Alicia Bridges,4701,,1970.1980;Oliver Cheatham,3443,,1970.1980;Peaches & Herb,4595,867627,1970.1980;Gene Page,209433,,1970.1980;Val Young,183726,2320905,1970.1980;Midnight Star,301,,1970.1980;Boys Town Gang,977,,1980;The Ritchie Family,9998,53349754,1970.1980;Keith Barrow,3120901,,1970.1980;Sandra St. Victor,253524,,1980;Dexter Wansel,1066822,,1970.1980;Taana Gardner,1279942,,1970.1980;Ecstasy  Passion & Pain,243467,,1970.1980;Double Exposure,645929,,1970.1980
gospel|Mahalia Jackson,71446,26168,;Sister Rosetta Tharpe,57107,,;Sister Rosetta Tharpe,57107,83567,;Cissy Houston,61658,,;Blind Willie Johnson,5397,,;Andrae Crouch,157589,160991,;Kirk Franklin,295,3293094,;Chanté Moore,9333,17410,;CeCe Winans,7141,655149,;Edwin Hawkins,16717,,;Ray Dalton,4868195,457021381,;Johnnie Taylor,66445,,;Jocelyn Brown,13686,7117384,;Mandisa,200257,154185311,;Shirley Caesar,64350,1904662,;Bernice Johnson Reagon,265718,,;Kierra Sheard,244886,120931396,;BeBe Winans,14318,164660,;Carman,65984,,;Bernard Wright,7672,,;Doris Akers,4434231,,;Bessie Jones,449751,,;Carolyn Franklin,158476,489720,;The Soul Stirrers,74639,2133642,;Jevetta Steele,2883,,;Kenny Lattimore,69884,72909148,;Inez Andrews,103588,,;Karen Clark Sheard,64377,790180,;Sandra Crouch,240682,,;Carline Ray,5532876,,
gogo|Trouble Funk,261802,,1970.1980.1990.2000.2010.2020;Rare Essence,876673,,1970.1980.1990.2000.2010.2020;Wale,281561,129335935,2000.2010.2020;Club Nouveau,16277,,1980.1990.2000.2010.2020;DJ Kool,269759,,1970.1980.1990.2000.2010.2020;Experience Unlimited,1088343,,1970.1980.1990.2000.2010.2020;Mambo Sauce,419889,,2000.2010.2020
doowop|The Platters,6859,,;The Drifters & Friends,8011354,,;Neil Sedaka,69696,181715,;The Shirelles,90451,,;The Chordettes,8285,,;The Tokens,7729,,;The Chiffons,1880,,;The Marvelettes,10728,,;Dion & The Belmonts,211208,,;The Teenagers,13538,,;The Dells,6176,,;The Chantels,66930,,;Little Anthony & The Imperials,7960,,;LaBelle,10894,539324,;Barry De Vorzon,14142,,;The Chords,9214,,;The Five Satins,73930,,;The Famous Flames,1647854,,;The Five Keys,147680,,;The Orioles,86393,,;The Parliaments,3670751,,;The Crests,123582,,;The Skyliners,164735,,;Randy & The Rainbows,116576,,;The Bobbettes,142943,,;The Midnighters,1037388,,;The Impalas,142941,,;The Orlons,167376,,;The Cleftones,140977,,;Shep And The Limelites,339653,,
detroittechno|Juan Atkins,210806,,1980.1990.2000.2010.2020;Derrick May,394099,,1980.1990.2000.2010.2020;Jeff Mills,8290,,1980.1990.2000.2010.2020;Claude Young,177785,,2010.2020;Mike Huckaby,396067,,1980.1990.2000.2010.2020;Jay Denham,178172,,2010.2020;Gerald Mitchell,1309100,,1980.1990.2000.2010.2020;Los Hermanos,6512541,,2000.2010.2020
chicagohouse|Frankie Knuckles,531679,,1980.1990.2000.2010.2020;Larry Heard,74753,,1980.1990.2000.2010.2020;Marshall Jefferson,411542,,1980.1990.2000.2010.2020
westcoast|Dr. Dre,763,,1980.1990.2000.2010.2020;Snoop Dogg,3,,1980.1990.2000.2010.2020;Kendrick Lamar,525046,368183298,2000.2010.2020;N.W.A,1004,569363,1980.1990.2000;Schoolboy Q,1057597,333097675,2000.2010.2020;Jay Rock,265914,204678674,2000.2010.2020;Odd Future,984385,468152555,2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Digital Underground,10139,,1980.1990.2000;Westside Connection,9139,,1990.2000;Daz Dillinger,11708,,1990.2000.2010.2020;Kid Ink,1154611,432461273,2000.2010.2020;213,783,,1990.2000.2010;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Mustard,1113629,304270345,2000.2010.2020;Ab-Soul,1155002,392386318,2000.2010.2020;DJ Quik,6658,184839847,1980.1990.2000.2010.2020;Mac Dre,464618,,1980.1990.2000.2010.2020;The Pharcyde,3831,2736420,1980.1990.2000.2010.2020;Aminé,10792606,1097595072,2010.2020;Tha Eastsidaz,13391,,1990.2000.2010.2020;Luniz,720,,1990.2000.2010.2020;Soopafly,13041,,1990.2000.2010.2020;Yukmouth,265647,2319940,1990.2000.2010.2020;Compton's Most Wanted,11517,277622845,1980.1990.2000.2010.2020;Crooked I,365201,,1990.2000.2010.2020;New Boyz,338116,318083238,2000.2010.2020;Keak da Sneak,13534,7176431,1990.2000.2010.2020;Spice 1,13685,1619591,1980.1990.2000.2010.2020;Above The Law,77986,715154,1980.1990.2000.2010.2020
southrap|Outkast,9,289550,1990.2000;T.I.,2527,,1990.2000.2010.2020;Future,165930,128050210,2000.2010.2020;Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Lil Baby,398521,1276656483,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Offset,68334,3973268,2000.2010.2020;Gunna,4344192,1236267297,2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Ken Carson,2568121,1434801023,2010.2020;Jelly Roll,613934,,2000.2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Rich The Kid,4989034,561444659,2010.2020;GloRilla,59691632,1441017729,2010.2020;Z-Ro,5481,42030420,1990.2000.2010.2020;Big K.R.I.T.,493082,159204910,2000.2010.2020;Lil' Flip,4985,1903801,1990.2000.2010.2020;Curren$y,402158,,2000.2010.2020;Jazze Pha,1411914,,1990.2000.2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Rich Homie Quan,4312845,572481429,2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Hurricane Chris,15047,,2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020
newjack|Teddy Riley,186533,,1980.1990;Ricky Bell,3805761,,1980.1990
grunge|Nirvana,415,112018,1980.1990;Soundgarden,1865,133036,1980.1990;Pearl Jam,1319,467464,1990;Alice in Chains,691,462221,1980.1990;Chris Cornell,8547,106336,1980.1990;Hole,477,115269,1980.1990;Stone Temple Pilots,4435,889772,1980.1990;Jerry Cantrell,3122,462225,1980.1990;Mark Lanegan,4738,484831,1980.1990;Scott Weiland,13446,469946,1980.1990;Mudhoney,2859,191949,1980.1990;Temple of the Dog,3416,,1990;The Presidents of the United States of America,2096,,1990;Mad Season,4335,485997,1990;Mother Love Bone,149162,,1980.1990;L7,1738,192131,1980.1990;William Duvall,4521566,,1980.1990;Bumblefoot,1991,,1980.1990;Skin Yard,1252391,,1990;Tad,66888,,1980.1990;Sunny Day Real Estate,3547,3248555,1990;Candlebox,1985,1093119,1990;Buffalo Tom,6040,,1980.1990;7 Year Bitch,64316,,1990;Love Battery,66887,,1980.1990;Grey Daze,59294822,,1990;Local H,3921,37771,1980.1990;Steve Fisk,60720,,1980.1990;Gruntruck,159347,,1980.1990;Seaweed,60700,,1980.1990
nypunk|Ramones,1725,,1970.1980
dchc|Minor Threat,2950,,1980.1990.2000.2010.2020;Bad Brains,8302,,1980.1990.2000.2010.2020;Fugazi,2873,,1980.1990.2000.2010.2020
sfpsych|Santana,553,,1960.1970
surf|Dick Dale,16895,,;The Ventures,14156,,
yacht|Steely Dan,1156,59606,1970.1980;Donald Fagen,3703,,1970.1980
rockabilly|Elvis Presley,1125,197443,;Carl Perkins,8991,251646,;Buddy Holly,1437,,;The Everly Brothers,1883,188397,;Brenda Lee,6301,592664936,;Gene Vincent,10906,,;Sam Phillips,8578,,;Wanda Jackson,6174,7036716,;Duane Eddy,9047,216289,;The Crickets,152095,,;Roy Brown,57521,252073,;Bill Black,1235193,,;Billy Lee Riley,90860,,;Buddy Knox,6074,,;Million Dollar Quartet,647263,,;Jack Scott,142946,,;Cliff Gallup,4693865,,;Boyd Bennett,1037395,,;Sanford Clark,142949,,;Ray Campi,124021,,;Charlie Gracie,63361,,;Carl Mann,93240,,;Sonny West,15574,,;Ray Sharpe,809321,,;The Tennessee Three,402877,,;Rod Bernard,383060,,;Luke Mcdaniel,316648,,;Alis Lesley,165259,,;Benny Joy,298994,,;The Fendermen,95042,,
country|Johnny Cash,405,,;Dolly Parton,8741,,;Hank Williams,8493,,;Faith Hill,1459,168620,;Patsy Cline,4602,,;Loretta Lynn,5098,59398,;Jackson Brown,1266757,388900,;George Jones,62346,17488,;Alison Krauss & Union Station,3131,170878,;Blake Shelton,8638,189204,;Chet Atkins,7635,212083,;Merle Haggard,8510,,;Kacey Musgraves,399990,466044182,;Miranda Lambert,5057,18732261,;Lady A,97638282,215542909,;Maren Morris,393541,262260873,;Brad Paisley,2554,203739,;Keith Urban,3249,549836,;The Chicks,281865,635633,;Martina McBride,3242,215278,;Bobby Helms,16032,,;Alan Jackson,517,16365,;Wanda Jackson,6174,7036716,;Jimmie Rodgers,8790,,;Gram Parsons,66235,718175,;Conway Twitty,14783,59426,;Luke Combs,9626504,815635315,;Morgan Wallen,7188840,829142092,;Kenny Chesney,347,205322,;Kitty Wells,61685,,
bluegrass|Bill Monroe,61743,,;Flatt & Scruggs,70087,,;Alison Krauss,4324,,;Alan Jackson,517,16365,;Earl Scruggs,7487,,;Doc Watson,94209,,;Vince Gill,12904,27175,;Clarence White,15640,,;Ralph Stanley,7177,,;Ricky Skaggs,7473,170861,;Tom T. Hall,80729,,;Sam Bush,7509,1412996,;Nickel Creek,3371,,;Chris Thile,15357,,;John Hartford,11216,,;Marty Stuart,7488,27422,;Dan Tyminski,7480,2519881,;Tyler Childers,5801503,473667472,;Amy Allen,3567331,,;The Stanley Brothers,71430,70981,;Sara Carter,1398199,,;Old Crow Medicine Show,6000,5253595,;Carolina Chocolate Drops,394655,159978044,;Mac Wiseman,191173,,;Wade Mainer,376347,,;Don Reno,1332636,,;Darol Anger,76106,2548124,;The Cox Family,15469,,;The Dillards,64504,,;Byron Berline,990628,,
cajun|Clifton Chenier,12720,,;Boozoo Chavis,12487,,;Chris Ardoin,603443,,;Rosie Ledet,12490,,;Nathan Williams,1187210,,;Keith Frank,410647,,;Fernest Arceneaux,1297499,,;Terrance Simien,8611,,;Geno Delafose,272178,,;Joe Walker,1297906,,;Roy Carrier,1298799,,;Donna The Buffalo,98270,,;Preston Frank,5503492,,;Jeffery Broussard,404448,,;Chubby Carrier And The Bayou Swamp Band,1455098,,;The Revelers,168805,,
tejano|Selena,5644,,;Flaco Jiménez,3610,,;Little Joe,165466,,;SIR DOUGLAS QUINTET,79892,107514870,;Patsy Torres,1105767,,;Emilio Navaira,243569,,;Shelly Lares,4441003,,;Texas Tornados,253432,,;Intocable,16644,549010,;Jay Perez,185818,,;Laura Canales,245055,,;Elida Reyna,4628852,,;Duelo,329951,,;La Mafia,9168,,;AJ Castillo,4758301,,;Ruben Ramos,524079,,;Oscar de la Rosa,2075311,,;Los Super Seven,71764,471444,;Paulino Bernal,1266733,,;La Sombra,1005071,,;La Conquista,1131334,,
salsa|Héctor Lavoe,94024,,1960.1970.1980.1990.2000.2010.2020;Willie Colón,5611,31526769,1960.1970.1980.1990.2000.2010.2020;Celia Cruz,5024,,1960.1970.1980.1990.2000.2010.2020;Eddie Palmieri,9899,,1960.1970.1980.1990.2000.2010.2020;Ray Barretto,5130,,1960.1970.1980.1990.2000;La India,487555,248953,1980.1990.2000.2010.2020;Cheo Feliciano,84997,64825211,1980.1990.2000.2010.2020;Elvis Crespo,302,326519,1980.1990.2000.2010.2020;Dave Valentin,74615,,1960.1970.1980.1990.2000.2010.2020;Frankie Ruiz,16240,,1970.1980.1990.2000.2010.2020;Jerry Rivera,7969,6764253,1980.1990.2000.2010.2020;Victor Manuelle,8650,4190895,1980.1990.2000.2010.2020;Ricardo "Richie" Ray,62267622,,1960.1970.1980.1990.2000.2010.2020;Gilberto Santa Rosa,2314,,1970.1980.1990.2000.2010.2020;Tito Rojas,190482,,1970.1980.1990.2000.2010.2020;Willie Rosario,14624,,1960.1970.1980.1990.2000.2010.2020;Ismael Rivera,55868,,1960.1970.1980.1990.2000.2010.2020;Tito Nieves,6717,,1970.1980.1990.2000.2010.2020;Bobby Cruz,97295,133593,1960.1970.1980.1990.2000.2010.2020;Giovanni Hidalgo,155368,,1980.1990.2000.2010.2020;El Gran Combo de Puerto Rico,9676,28451929,1960.1970.1980.1990.2000.2010.2020;Son by Four,6563,,1990.2000.2010.2020;Tony Succar,1084754,269542939,2000.2010.2020;Andy Montañez,95238,86766,1960.1970.1980.1990.2000.2010.2020;Tommy Olivencia,112230,305162795,1960.1970.1980.1990.2000.2010.2020;Joe Cuba,14856,,1960.1970.1980.1990.2000.2010.2020;Lalo Rodriguez,93555,,1970.1980.1990.2000.2010.2020;Fania All Stars,55870,,1960.1970.1980.1990.2000.2010.2020;Joe Bataan,9672,,1960.1970.1980.1990.2000.2010.2020;Bobby Valentin,97139,,1960.1970.1980.1990.2000.2010.2020
slackkey|Gabby Pahinui,154194,,;Keola Beamer,120772,,
canfolk|Joni Mitchell,3283,,;Neil Young,1379,,;Gordon Lightfoot,3097,,
quebec|Felix Leclerc,57795,,;Robert Charlebois,15593,,;Harmonium,1553,,;Sylvain Lelièvre,54182,,;Isabelle Pierre,5797149,,;Oktopus,5909289,266602653,;Alphonse Bisaillon,107321572,,
toronto|The Weeknd,4050205,,2010.2020;Drake,246791,,2010.2020;PARTYNEXTDOOR,4925172,,2010.2020
inuit|Tanya Tagaq,123309,,;Elisapie,2987531,,;The Jerry Cans,4401496,,;Silla + Rise,11002352,1458204572,;Iva and Angu,227287035,,;Qattuu,184008217,1645841534,
mariachi|Vicente Fernández,8798,,;Mariachi Vargas De Tecalitlan,72035,164188070,;Lola Beltrán,197006,,;Juan Gabriel,71813,295294,;Angela Aguilar,4028765,,;José Alfredo Jiménez,343074,332254,;Ruben Fuentes,3349601,,;Las Jilguerillas,575534,,;Beto Peña,8411864,1016846417,;Toño Lizarraga,4482419,352482530,
norteno|Los Tigres del Norte,13611,34829626,;Ramón Ayala,115142,,;Los Alegres De Teran,245205,,;El Chapo De Sinaloa,147292,,;Grupo Frontera,7201102,,;Calibre 50,1530946,,;Lalo Mora,290543,,;Grupo Limite,373940,,;El Fantasma,5230088,,;Remmy Valenzuela,4044277,,;Los Titanes De Durango,373924,,;Grupo Exterminador,345061,,;Grupo Arranke,11690581,1194855234,;Los Alameños De La Sierra,2462501,384236193,;Luis Angel "El Flaco",85216072,1497949275,;Gutty Quezada y Su 2zero6,12104284,1531754141,;Catarino Leos,1705837,,;Retoños Del Rio,9267456,,;Los Viejones De Linares,48923751,682157848,;Los 2 Plebes Y Su Tuba De Oro,51908942,1438694430,;Los Gorriones Del Topo Chico,438257,64810549,;Los Rancheritos Del Topo Chico,539405,568518,;El Flaco Elizalde,1819261,220236718,;Charly Pérez,4596645,319761741,
bolero|Trio Los Panchos,171043,,;Agustin Lara,71805,,;Javier Solis,10400,,;Roberto Cantoral,123793,,;Maria Enriqueta,5146846,,;Yrma Lydya,78377282,,;Los Tres Reyes,328880,,;Gilberto Puente,1194441,109501960,;Mario Quintero,1255470,28477881,
jarocho|Son De Madera,67320,,;Los Cojolites,287840,,;Andrés Vega Delfín,3944861,,;Alberto de la Rosa,5779109,,;Tembembe Ensamble Continuo,7423712,,;VIBRA MUCHÁ,1177899,,;Mono Blanco,1270563,,;Andrés Alfonso,5219962,,;Los Aguas Aguas,5897747,,;Los Vega,1361218,,;Los Utrera,498352,,
punta|Andy Palacio,12442,,1980.1990.2000.2010.2020;Pen Cayetano,15102849,,1980.1990.2000.2010.2020;aurelio martinez,1085023,,1980.1990.2000.2010.2020
nicaragua|Carlos Mejia Godoy,306013,,1970.1980.1990.2000.2010.2020;Luis Enrique Mejía Godoy,1180068,,1970.1980.1990.2000.2010.2020;Katia Cardenal,1136637,,1970.1980.1990.2000.2010.2020
panama|Nando Boom,1256393,,1980.1990.2000.2010.2020;Predikador,5998770,,1990.2000.2010.2020
son|Trío Matamoros,82488,,;Compay Segundo,809,,;Arsenio Rodriguez,93495,,;Ibrahím Ferrer,3583,17264530,;Buena Vista Social Club,2799,5620149,;Rubén González,174381,152715293,;Cachao,77344,,;Manuel Galbán,2712921,,;Monguito ,1336051,,;Orquesta Aragon,56280,,;Sierra Maestra,12404,,;Felix Chappottin,3368301,,;Jóvenes Clásicos Del Son,116052,,;Marta Valdés,353657,,;Adonis Puentes,4037062,,;Hector Casanova,4907974,,;Grupo Manguaré,349666,,;Niño Rivera,364941,,;Lilí Martínez,350062,,;Los Guaracheros de Oriente,12612,,;SEPTETO NABORI,472556,,
mambo|Pérez Prado,10399,,;Benny Moré,83154,,;Orquesta Aragon,56280,,;Rene Touzet,15316,,
afrocuban|Irakere,12514,,;Chucho Valdes,66774,,;Machito,81742,,;Candido Camero,143978,,;AMADITO VALDES,766485,250513534,;Anga Diaz,307676,,;Alfredo Rodriguez,101372,,;Daniel Ponce,1347467,,;Ignacio Berroa,244293,,;Dayramir Gonzalez,11721509,,;Axel Tosca Laugart,9647928,,
rumbacuba|Los Muñequitos De Matanzas,100867,,;Los Papines,123940,,;Yoruba Andabo,109609,,
ska|The Skatalites,2693,,;Desmond Dekker,4511,,;Jimmy Cliff,2425,30804,;Peter Tosh,2326,461717,;Toots & The Maytals,5871,,;Laurel Aitken,8423,,;Toots Hibbert,81092,,;The Wailers,7010,2532511,;Jackie Mittoo,7072,,;Ken Boothe,2768,,;Don Drummond,93364,,;Boris Gardiner,11353,,;Tommy McCook,11978,,;The Melodians,16183,,;The Paragons,93344,,;Derrick Morgan,123623,,;Delroy Wilson,9131,,;Stranger Cole,167275,,;Doreen Shaffer,143925,,;Lester Sterling,167307,,;Joe Higgs,123595,,;Byron Lee,85139,,;Lloyd Brevett,4414914,,;The Pioneers,69386,,;Owen Gray,193946,,;Slim Smith,93404,,;Lloyd Charmers,182956,,;Justin Hinds,93366,,;Lord Tanamo,167266,,;Baba Brooks,6449,,
rocksteady|The Paragons,93344,,1960;Peter Tosh,2326,461717,1960;Toots & The Maytals,5871,,1960;The Heptones,2764,,1960;Tommy McCook,11978,,1960;Stranger Cole,167275,,1960;The Techniques,167280,,1960;Lloyd Charmers,182956,,1960;The Uniques,167305,,1960;Lloyd Parks,185913,,1960
dancehall|Yellowman,3606,2531410,1980.1990.2000.2010.2020;Shabba Ranks,71712,,1980.1990.2000.2010.2020;Vybz Kartel,100675,79371544,2000.2010.2020;Sizzla,806,,1990.2000.2010.2020;Bounty Killer,10762,,1990.2000.2010.2020;Spice,17008,62804092,1990.2000.2010.2020;Lady Saw,13364,1610046,1980.1990.2000.2010.2020;Tanya Stephens,431,,1990.2000.2010.2020;Shenseea,10668885,1132311326,2010.2020;Junior Kelly,15075,,1980.1990.2000.2010.2020;Ziggy Marley & The Melody Makers,6317,,1980.1990.2000.2010.2020;Alaine,156225,,2000.2010.2020;Scientist,1714,,1980.1990.2000.2010.2020;Super Cat,11677,485563,1980.1990.2000.2010.2020;Sister Nancy,7054,,1980.1990.2000.2010.2020;Original Koffee,514127,,2010.2020;Popcaan,377827,,2000.2010.2020;Mavado,156229,,2000.2010.2020;Tenor Saw,202983,,1980.1990.2000.2010.2020;Sister Carol,332947,2507691,1980.1990.2000.2010.2020;Rvssian,4660899,628716915,2000.2010.2020;Cutty Ranks,61235,,1980.1990.2000.2010.2020;Lady G,202428,,1980.1990.2000.2010.2020;Johnny Osbourne,5348,,1980.1990.2000.2010.2020;Tommy Lee Sparta,4112751,,2000.2010.2020;FyaVerse,276335961,1441579316,2010.2020;Dirtsman,474592,,1980.1990.2000.2010.2020;Kiprich,171696,5536839,1990.2000.2010.2020;Konshens,164002,201225044,2000.2010.2020;Turbulence,62393,3218524,1990.2000.2010.2020
kompa|Tabou Combo,12767,,;T-vice,55383,,;Michel Martelly,57178,,;Alan Cavé,368263,,;Webert Sicot,1066047,,;Dadou Pasquet,57176,,;Dieudonné Larose,4011941,,;Rayy Raymond,7953464,,;Magnum Band,56679,,;Carimi,15157,,;Djakout Mizik,85057,,;Ti Manno,85062,,;Rutshelle Guillaume,6746413,1094836985,;Gérard Daniel,5537887,,;Kelly Krow,8413164,,;Oswald,82110,,;Zafem,77296522,,
rasin|Boukman Eksperyans,146052,,1980.1990.2000.2010.2020;Boukan Ginen,331885,,1990.2000.2010.2020;Ram,73927352,,1990.2000.2010.2020
merengue|Johnny Ventura,360318,301745,;Wilfrido Vargas,331848,,;Juan Luis Guerra,4527779,6786499,;Milly Quezada,380533,,;Los Hermanos Rosario,367462,,;rubby perez,802345,,;Fernando Villalona,449158,,;El Cata,350043,,;Sergio Vargas,448830,,;Chichi Peralta,16468,4513363,;Rita Indiana,1594935,,;Alex Bueno,260094,,;Toño Rosario,67488,332988,;Eddy Herrera,260084,,;Las Chicas Del Can,449191,,;Luis Alberti,1460321,,;Bonny Cepeda,244534162,,;El Jeffrey,1332685,,;Félix Cumbé,6246308,,;Fulanito,16492,,;Jochy Hernandez,8970820,,;Manny Cruz,5090991,,;Freddy Kenton,380470,,;Tony Seval,8058747,,;Sujeto Oro 24,6546307,,;Oscar Dominic,13752451,1512545049,
bachata|Aventura,700,38495706,;Romeo Santos,1272674,,;Antony Santos,496454,,;Juan Luis Guerra,4527779,6786499,;Anthony Santos,1311276,,;Ramón Tórres El Poeta,165639207,,;Frank Reyes,8797,303334,;Zacarías Ferreira,260107,,;Yoskar Sarante,260101,,;Henry Santos,1473894,,;Félix Cumbé,6246308,,;Joan Soriano,1032052,,;Monchy & Alexandra,16235,,;El Chaval De La Bachata,440530,,;Leonardo Paniagua,195771,,;Wason Brazoban,4475571,,;Luis Miguel del Amargue,358295,264569080,;Monchy,100937012,1522562024,;Silvestre Peguero,9082624,1029509618,
reggaeton|Rkm & Ken-y,271530,80994594,2000.2010.2020;Ñejo & Dálmata,671073,252651680,2000.2010.2020;Casa De Leones,265298,,2000.2010.2020;Erre Xi,271531,,2000.2010.2020
calypso|Mighty Sparrow,186789,,;Lord Kitchener,92584,,;Calypso Rose,361476,,;David Rudder,277732,,;Black Stalin,502168,,;Crazy,179949,,;Black Prince,5499748,,
soca|Machel Montano,186783,41954608,1980.1990.2000.2010.2020;Destra Garcia,250718,,1990.2000.2010.2020;Calypso Rose,361476,,1970.1980.1990.2000.2010.2020;Bunji Garlin,81698,,1990.2000.2010.2020;Patrice Roberts,158803,,1990.2000.2010.2020;Shurwayne Winchester,327336,,1990.2000.2010.2020
cumbia|Lucho Bermudez,306027,,;Andrés Landero,1259223,,;Totó La Momposina,12626,,;Joe Arroyo,331851,,;Bomba Estéreo,472353,250837405,;Pastor Lopez,16331,,;Doctor Krapula,877980,,;Los Gaiteros de San Jacinto,301973,,;Adolfo Echeverria,4490555,,;Armando Hernandez,1236664,,;Nacho Paredes,4482369,,;Amparito Jiménez,6097616,,;Tres Pasos,70051792,1473636014,
champeta|Charles King,5471999,,1980.1990.2000.2010.2020;Mr Black,1629859,,1980.1990.2000.2010.2020;Viviano Torres,4785166,,1980.1990.2000.2010.2020;Systema Solar,472354,334649558,2000.2010.2020;La Perla,67812,,2010.2020
vallenato|Alejo Durán,1220750,,;Diomedes Diaz,1373920,73026993,;Carlos Vives,7343,,;Fonseca,243761,,;Rafael Escalona,1238722,,;Jorge Oñate,1198500,,;Jorge Celedón,94686,,;Israel Romero,4596609,,;Leandro Diaz,4680450,,;Yeison Jimenez,8642854,957975178,;Guillermo Buitrago,1220588,,;Calixto Ochoa,991951,,;Kaleth Morales,1399506,267954942,;Egidio Cuadrado,5396881,,;Silvestre Dangond,525343,311205761,;Antonio Rivas,420056,,;Jean Carlos Centeno,245918,,;Ivan Villazon,449183,,;El Gran Martin Elias,5862597,878703476,;Binomio de Oro de América,102352,,;Ivan Zuleta,4702254,,;Los Hermanos Zuleta,451731,,;Poncho Zuleta,1403326,176334682,;Felipe Peláez,460250,250194015,;Didier Moreno,4861659,,;Luis Mateus,4288705,,;Ilan Camargo,13449423,,;Deiner Florez,51323992,,;Rafa Perez,10579847,,;Los Inquietos del Vallenato,12251454,1198353172,
salsacali|Grupo Niche,16107,,1970.1980.1990.2000.2010.2020;Joe Arroyo,331851,,1970.1980.1990.2000.2010.2020;Fruko Y Sus Tesos,152107,,1970.1980.1990.2000.2010.2020
joropo|Simon Diaz,321122,,;Reynaldo Armas,1220862,,;Cecilia Todd,117531,,;Luis Silva,102108,,;Armando Martínez,1314561,,;Fernando Tovar,6746139,911542174,;Miguelito Díaz,5435308,,;Cimarrones del Joropo,423491601,,
pasillo|Julio Jaramillo,67781,,;Carlota Jaramillo,4175298,,;Hermanos Miño Naranjo,4230983,,;Fresia Saavedra,4230051,,
chicha|Los Destellos,815912,,1960.1970.1980.1990.2000.2010.2020;Los Mirlos,83786,,1960.1970.1980.1990.2000.2010.2020;Juaneco Y Su Combo,2366331,,1960.1970.1980.1990.2000.2010.2020;Tongo,1335090,,1980.1990.2000.2010.2020;Los Shapis,815921,,1980.1990.2000.2010.2020;Cachuca,253864422,,1980.1990.2000.2010.2020;Brunella Torpoco,87747042,1501703684,2010.2020;Mauricio Mesones,13214773,1227534572,1990.2000.2010.2020;Pintura Roja,6882355,931701195,1980.1990.2000.2010.2020;Pascualillo Coronado,7016599,592539323,1970.1980.1990.2000.2010.2020;Chechito,96187032,1751030418,2010.2020;Carlos Miguel,1516034,,1990.2000.2010.2020
afroperu|Susana Baca,12491,3736941,;Chabuca Granda,242914,,;Peru Negro,896899,,
andean|Los Kjarkas,128856,,;Savia Andina,1096228,,;Ernesto Cavour,331854,,;Sukay,1084359,,;Zulma Yugar,1328601,,;Wayra JaponAndes,118823072,1547439715,;Inkuyo,1245620,,;Los Jairas,4477331,,;Ruphay,7205462,,;Chila Jatun,9921028,,;Awatiñas,10748304,,;Rumillajta,166467,,;Inca  The Peruvian Ensemble,96280,,;Proyección,6898387,,;Anata Bolivia,5296184,729182502,;Llajtaymanta,7205472,,;Inti Punchai,165609,,
nuevacancion|Víctor Jara,12527,,1960.1970;Violeta Parra,55106,,1960;Quilapayún,114790,,1960.1970
argentina|Charly García,4300,,;Luis Alberto Spinetta,75041,,
folkarg|Mercedes Sosa,10606,,;Atahualpa Yupanqui,103609,,;Los Chalchaleros,101644,,
rockarg|Soda Stereo,4345,,1960.1970.1980.1990.2000.2010.2020;Sui Generis,8355,,1960.1970.1980.1990.2000.2010.2020;Callejeros,12134,,1990.2000.2010.2020;JAF,1021321,,1970.1980.1990.2000.2010.2020;Claudia Puyó,1418419,,1970.1980.1990.2000.2010.2020;Pedro Y Pablo,274359,267839795,1960.1970.1980.1990.2000.2010.2020;Juan Terrenal,6701113,,2000.2010.2020;Inmigrantes,438379,,2000.2010.2020;La Mississippi,98605,213300044,1980.1990.2000.2010.2020;Los Alfiles,355137,,1970.1980.1990.2000.2010.2020;La Grecia,255986612,1756140006,2020
candombe|Ruben Rada,12483,,;Jaime Roos,112321,,;Eduardo Mateo,4867612,,;Alfredo Zitarrosa,821587,33251395,;Beto Satragni,284836,,;Jorge Trasante,5608523,,;Pedro Restuccia,5850889,,;Limonada,9355086,,
guarania|Luis Alberto Del Paraná,303805,,;Los Paraguayos,133225,,;Berta Rojas,415647,,;Ricardo Flecha,11686519,,;Mimados,112648302,1540345518,
samba|Cartola,15551,26496483,;Clara Nunes,12524,3735743,;Martinho da Vila,12762,,;João Gilberto,5168,43976,;Astrud Gilberto,1293,117128,;Elis Regina,15827,117940,;Zeca Pagodinho,188053,2722877,;Maria Bethânia,15588,82810,;Toquinho,80624,1105787,;Elza Soares,9727,,;Beth Carvalho,12449,178430361,;Clementina De Jesus,211191,,;Cássia Eller,13576,406399,;Maria Rita,4334,6748928,;Noël Rosa,81756,,;Marcos Valle,9728,138939,;Djavan,14687,10416,;Jamelão,15866,22704774,;Dona Ivone Lara,434727,,;Fernanda Abreu,454426,90232835,;Nelson Gonçalves,526197,,;Bezerra Da Silva,16016,,;Jair Rodrigues,99132,,;Jackson do Pandeiro,92620,,;Sandra De Sá,67655,,;Nelson Cavaquinho,69670,27676760,;Heitor dos Prazeres,4715713,,;Jorge Aragão,12530,14780249,;Arlindo Cruz,494525,,;Francis Hime,353854,,
choro|Zequinha de Abreu,1638979,,;Ernesto Nazareth,1621364,,;Radamés Gnatalli,1592417,,;Joao Pernambuco,1640950,,;Rogério Guimarães,12830593,,;Tia Amélia,5794532,,;Emiliano Sampaio,5156575,,;Época de Ouro,7850468,,;Freire Junior,3432361,,;João Dias Carrasqueira,10685939,,
forro|Luiz Gonzaga,54185,,;Jackson do Pandeiro,92620,,;Dominguinhos,13682,,;Sivuca,131716,,;Carrapicho,284654651,,;Genival Lacerda,186343,,;Marinês,1498429,,;Aviões do Forró,1092645,,;Matheus Fernandes,5566782,828255811,;Dorgival Dantas,314746,,;Eliezer Setton,456386,,;Frank Aguiar,243782,,;Zezo,5550166,,;Millane Hora,4055498,,;Catuaba Com Amendoim,1505065,,;Papangu,135683702,,;Del Feliz,7246060,,;Adelmário Coelho,5082517,,;Alcymar Monteiro,281607,,;Alíce Maciel,7063099,,;Biliu de Campina,5309929,,;Clemilda,1256668,,;Elino Julião,1528689,,;Jorge De Altinho,1562250,,;Anastacia,5673779,,;Francis Dalva,4917977,663518804,;Pedro Sertanejo,3429031,,;Trio Forrozão,503985,,;Banda Styllus,5387361,,;Bonde do Forro,14604,,
funkcarioca|DJ Marlboro,4107425,,1980.1990.2000.2010.2020;Anitta,4390053,,1980.1990.2000.2010.2020;Pabllo Vittar,11301722,1171421960,2010.2020;Fernanda Abreu,454426,90232835,1980.1990.2000.2010.2020;Mc Carol,5055625,491679005,2010.2020;Tati Quebra Barraco,379106,,1990.2000.2010.2020;Lia Clark,9762450,,2010.2020;Jojo Maronttinni,13027401,1271810770,2010.2020;L7NNON,45663272,1383158892,2010.2020;Bonde das Maravilhas,4730344,643574454,2020;Fabiana Masili,5831445,,1990.2000.2010.2020;Bonde do Tigrão,14631,,2000.2010.2020;MC Pelé,8872364,,1980.1990.2000.2010.2020;MC Beth,4448283,,1990.2000.2010.2020;Mc Duduzinho,4842382,,2010.2020;Delano,276228,,2010.2020;Dornelles,8665050,,2010.2020
axe|Olodum,65531,,1980.1990.2000.2010.2020;Daniela Mercury,8649,,1980.1990.2000.2010.2020;Ivete Sangalo,8647,,1980.1990.2000.2010.2020;Carlinhos Brown,12745,,1980.1990.2000.2010.2020;Netinho,188608,,1980.1990.2000.2010.2020;Timbalada,152180,,1990.2000.2010.2020;Chiclete Com Banana,298143,,1980.1990.2000.2010.2020;Ilê Aiyê,264888,,1980.1990.2000.2010.2020;Luiz Caldas,200190,,1980.1990.2000.2010.2020;Durval Lelys,3431371,,1980.1990.2000.2010.2020;Ara Ketu,448690,268453768,1980.1990.2000.2010.2020;Asa De Águia,362980,,1980.1990.2000.2010.2020;Axé Blond,1430619,310216129,1990.2000.2010.2020;Márcia Freire,1410893,,1980.1990.2000.2010.2020;Millane Hora,4055498,,2000.2010.2020;Jammil E Uma Noites,362606,163342538,1990.2000.2010.2020;Rafa & Pipo Marques,11204022,,2010.2020;Gigi,173711,,1980.1990.2000.2010.2020;Tatau,873967,,1980.1990.2000.2010.2020;Filhos De Jorge,4326531,590254058,2000.2010.2020
mangue|Mundo Livre S/A,495846,,1990.2000.2010.2020;Chico Science,242950,,1990.2000.2010.2020;Nação Zumbi,99156,,1990.2000.2010.2020;Jorge Du Peixe,4835274,,1990.2000.2010.2020;Lucio Maia,1451656,,1990.2000.2010.2020;Sheik Tosado,124183,,1990.2000.2010.2020
afrobeats|Burna Boy,4338602,,2000.2010.2020;Wizkid,3933641,309335750,2000.2010.2020;DaVido,125372,254654363,2010.2020;Rema,5259966,1304716885,2010.2020;Tems,13905711,1413909060,2010.2020;CKay,903536,1168769616,2010.2020;Ada Ehi,8292430,,2000.2010.2020;D'banj,303670,119240106,2000.2010.2020;Joeboy,11888005,,2010.2020;9ice,1539994,,2000.2010.2020;Olamide,3744641,,2010.2020;Timaya,1449654,,2000.2010.2020;Korede Bello,5587929,,2000.2010.2020;Omah lay,56094992,,2010.2020;MohBad,52433712,,2010.2020;Runtown,2597231,,2010.2020;Tekno,1363197,,2010.2020;BNXN,161314272,,2010.2020;Wande Coal,299718,,2000.2010.2020;LADIPOE,12461772,,2010.2020;CDQ,6971511,,2000.2010.2020;Blaqbonez,8774338,,2010.2020;Odumodublvck,61550652,1447195099,2010.2020;Nonso Amadi,8785664,,2010.2020;Laycon,13220213,,2010.2020;Oxlade,7548984,,2010.2020;Asuquomo,60947882,,2010.2020;Ajebo Hustlers,12852519,,2010.2020;Darkoo,8481356,,2010.2020;Magixx,14216835,,2010.2020
juju|King Sunny Ade,79773,77539,;Ebenezer Obey,243474,,;Ayinde Bakare,575561,,;Kokoro,1634031,,
fuji|9ice,1539994,,2000.2010.2020;Abass Akande Obesere,1702978,,1980.1990.2000.2010.2020
highlife|Ebo Taylor,336332,,;Pat Thomas,300491,,;Cina Soul,12860585,1262099186,;KiDi,6109722,1158209017,;Kofi Kinaata,5571690,,;Kuami Eugene,12379688,,;Abiana,51466192,,;Moliy,82018452,1493122482,;Nana Ampadu,1696828,,;Akwaboah,6032684,,;Amakye Dede,1696756,,;Kwabena Kwabena,302817,,;Nana Tuffour,1796491,,;Keche,3112331,,;Daasebre Gyamenah,10801372,,;K. K. Kabobo,173284597,,;Boabis,67348592,1468272633,
hiplife|Reggie Rockstone,1796071,,1990.2000.2010.2020;Sarkodie,4101336,326184896,2000.2010.2020;Obrafour,2133441,,1990.2000.2010.2020;Kwesi Arthur,11743249,,2010.2020;Kofi Kinaata,5571690,,2010.2020;Eno Barony,13904389,,2010.2020;Keche,3112331,,2000.2010.2020;Pappy Kojo,7349448,,2010.2020;Kirani Ayat,14622029,,2000.2010.2020;DopeNation,12629835,,2010.2020;Sony Achiba,152828382,,2000.2010.2020;Capasta,8535674,,2010.2020
mbalax|Youssou N'Dour,203,153580,1970.1980.1990.2000.2010.2020;Omar Pene,80407,,1970.1980.1990.2000.2010.2020;Thione Seck,55428,,1970.1980.1990.2000.2010.2020;Cheikh Lo,198440,21442743,1970.1980.1990.2000.2010.2020;Viviane Chidid,4101594,,1990.2000.2010.2020;Touré Kunda,3569,,1970.1980.1990.2000.2010.2020;Super Diamono,372138,,1970.1980.1990;Élage Diouf,436145,208493447,1970.1980.1990.2000.2010.2020;Pape Diouf,5244770,,1990.2000.2010.2020;Etoile de Dakar,372140,,1970.1980.1990.2000.2010.2020;Souleymane Faye,55430,,1970.1980.1990.2000.2010.2020;Wally B. Seck,5796893,,2000.2010.2020
baobab|Orchestra Baobab,9143,,1970.1980.1990.2000.2010.2020;Star Band De Dakar,84415,,1970.1980.1990.2000.2010.2020;Xalam,84342,,1970.1980.1990.2000.2010.2020
mali|Terakaft,54490,,
guinea|Bembeya Jazz National,55398,,;Mory Kanté,4656,,;Sona Diabate,1024508,,
coupedecale|Dj Arafat,55440,,1990.2000.2010.2020;MAGIC SYSTEM,734,15160978,1990.2000.2010.2020;Douk Saga,55438,,1990.2000.2010.2020;Soum Bill,68805,,1990.2000.2010.2020;l'enfant Siro,6149018,,1990.2000.2010.2020;Petit Denis,196881,,1990.2000.2010.2020;Petit Yodé,6134918,,1990.2000.2010.2020;Lato crespino,194215,,2000.2010.2020;Molière,66738,,2000.2010.2020;Yodé & Siro,68598,,1990.2000.2010.2020;Dezy Champion,1237925,141995109,1990.2000.2010.2020
burkina|Amadou Balake,74517,,;Victor Démé,68684,,
tuareg|BOMBINO,1201007,,2000.2010.2020;Mdou Moctar,3787071,552742374,2000.2010.2020;Group Inerane,366082342,,2000.2010.2020
benin|Angélique Kidjo,6165,,1960.1970.1980.1990.2000.2010.2020
togo|Bella Bellow,4507434,,1970.1980.1990.2000.2010.2020;King mensah,289360,,1970.1980.1990.2000.2010.2020;Jimi Hope,5050733,,1970.1980.1990.2000.2010.2020
makossa|Manu Dibango,4929,5361622,;Moni Bile,1243669,,;Petit pays,209218,,;Francis Bebey,376157,,;Sam Fan Thomas,127280,,;Charlotte Mbango,1221316,,;Diboué Black,1366674,,;Kaïssa,12496,,;Ekambi Brillant,4508277,,;Penda Dalle,1380314,1630862310,;Djene Djento,7102939,,;Prince Eyango,616977,,;Ben Decca,1227055,,;Dora Decca,1243672,,;Emile Kangue,5131178,,;Nar6 Pryze,15176053,,;Pierre De Moussy,1315979,,;Nono Flavy,126896,,;Ulanda,57134202,,;Black Styl,7074317,,
bikutsi|Les Têtes Brulées,457023,,;K-Tino,4926438,,;Coco Argentée,9748664,,;Mani Bella,7441728,,;Majoie Ayi,5630892,,;Roger Bekono,197457387,,;Cysoul,51167232,,
gabon|Pierre Akendengue,114745,,1970.1980.1990.2000.2010.2020;Patience Dabany,241254,,1970.1980.1990.2000.2010.2020;Oliver N'goma,56386,,1970.1980.1990.2000.2010.2020
rumbacongo|Franco & le T.P OK Jazz,128295062,,;Tabu Ley Rochereau,103702,,;Papa Wemba,57404,,;Franco Luambo,987195,,;Zaïko Langa-Langa,1221234,,;Innoss'B,5013120,675919606,;Papa Noel,161259,,;Gaz Mawete,6066854,,;Charles Mombaya,1541641,,;Langa Langa Stars,4047705,,;Voldie Mapenzi,52366182,,;Orchestre Afrisa International,11499628,,
congotronics|Kasai Allstars,260435,,2000.2010.2020;Mbongwana Star,7632910,,2000.2010.2020
brazza|Les Bantous De La Capitale,84412,,;Extra Musica,1227052,,;Franklin Boukaka,372162,,;Cegra Karl,14040591,1339694331,;Orchestre Sinza Kotoko,139227092,,;L'Orchestre Tshi-Fumb',84392712,1496722455,
semba|Bonga,1426,,;Paulo Flores,282125,,;Yola Araujo,3130341,,;N'Gola Ritmos,92597,,;Yuri da Cunha,463754,265081961,;PUTO PORTUGUES,253646,,
kuduro|Buraka Som Sistema,114228,195511742,2000.2010.2020;Os Lambas,4679384,,1990.2000.2010.2020;PUTO PORTUGUES,253646,,2000.2010.2020
kwaito|Arthur Mafokate,4698733,,1990.2000.2010.2020;Mandoza,211180,,2010.2020;Lebo Mathosa,245066,,1990.2000.2010.2020;Big Nuz,319981,,2010.2020;TKZEE,309012,,1990.2000.2010.2020
amapiano|Kabza De Small,8671236,,2010.2020;DJ Maphorisa,8355648,,2010.2020;Focalistic,11871785,,2010.2020;Tyla,1220981,1552925732,2010.2020;Costa Titch,13323529,934023503,2010.2020;Zee Nxumalo,158207492,,2020;Babalwa M,102631682,,2020;TXC,268423,1626508795,2010.2020;Pritish S,94204372,1512613636,2020
gqom|DJ LAG,647437,,2010.2020;Distruction Boyz,9854432,,2010.2020;Babes Wodumo,10282494,1108018795,2010.2020
sajazz|Hugh Masekela,6796,,;Abdullah Ibrahim,73231,,
mbaqanga|Mahlathini and the Mahotella Queens,65853,,;Soul Brothers,12148,,;West Nkosi,12690,,;Mahotella Queens,12494,,;Mandisa Dlanga,6416390,,;The Boyoyo Boys,8135592,,
chimurenga|Thomas Mapfumo,12734,,1970.1980.1990.2000.2010.2020;Oliver Mtukudzi,357788,,1970.1980.1990.2000.2010.2020;Stella Chiweshe,170073,,1970.1980.1990.2000.2010.2020
zamrock|WITCH,203418087,,1970.1980;Amanaz,4048889,,1970.1980
marrabenta|Fany Mpfumo,4253687,,;Wazimbo,5946714,,;Ghorwane,67795,,;Eyuphuro,243655,,;Lizha James,5305076,,;Orchestra Marrabenta Star de Mocambique,1387017,,;Mr. Bow,10372754,,
salegy|Jaojoby,153657,,1970.1980.1990.2000.2010.2020;Rossy,810743,,1970.1980.1990.2000.2010.2020;Tarika,12482,,1970.1980.1990.2000.2010.2020;Tence Mena,6445022,,2000.2010.2020;WAWA,74010,,2000.2010.2020;Saramba,4023552,,2000.2010.2020
sega|David Ramen,4042392,,;Annega,74713452,,
benga|Them Mushrooms,299606,,;Sauti Sol,275975,,;George Ramogi,5066106,,;Daudi Kabaka,299604,,
taarab|Siti binti Saad,1236917,,;Bi Kidudé,57838,,;Culture Musical Club,1236200,,
bongoflava|Diamond Platnumz,5259968,,1990.2000.2010.2020;Alikiba,343152,,1990.2000.2010.2020;Lady Jaydee,805933,,2000.2010.2020;A.Y.,4194886,,1990.2000.2010.2020;RAY C,5325699,,2000.2010.2020;Harmonize,8380538,,2010.2020;Marioo,5390118,,2010.2020;Dizasta Vina,67967532,1572598960,2010.2020;DJ Davizo,63927492,,2000.2010.2020
kampala|Nihiloxica,53768842,,2010.2020;Otim Alpha,11846251,,2010.2020;Eddy Kenzo,5818703,,2010.2020
burundi|Khadja Nin,8210,,
somalia|Iftin Band,76018402,,1970.1980.1990.2000.2010.2020
sudan|Abdel Gadir Salim,1257557,,;Sharhabil Ahmed,11736921,,;Abdel Karim Alkabli,4705537,,
gnawa|Mahmoud Guinia,4243696,,;Hamid El Kasri,874905,,;Majid Bekkas,111696,,;Hassan Hakmoun,632910,,;Malika Zarra,430080,,;Imazzalen,133182692,,;Hassan Boussou,4817758,,;Mohamed Errebbaa,146688672,,
ghiwane|Nass el Ghiwane,172264,,1970.1980.1990.2000.2010.2020;Jil Jilala,1223125,,1970.1980.1990.2000.2010.2020;Lemchaheb,456879,,1970.1980.1990.2000.2010.2020
rai|Cheikha Rimitti,68157,,;Khaled,75354,323143474,;Cheb Hasni,101645,,;Rachid Taha,1012,132444,;Faudel,4989,13492433,;Cheikha Rimitti,68157,21498417,;Cheikha Rabia,69209,,;Cheb Bilal,92782,,;Rachid Baba Ahmed,136429392,,;Houari Manar,92751,,;Messaoud Bellemou,8026667,,;Maurice El Medioni,55330,,;Raïna Raï,12474,,;Bouteldja Belkacem,2564251,,;Houari Benchenet,362334,,;Kader Japonais,1229678,,;Cheb Anouar,1197191,,;Cheb Tarik,12685,,;Cheb Akil,92777,,;K-Mel,450933,,;Lotfi Attar,10828382,,;Cheb Redouane,1232065,,;Cheb Azzedine,1270276,,;Houari Dauphin,362332,,;Mohamed Belkhayati,1351369,,;Abderrahmane Djalti,182817407,,;Cheb Moumen,457470,433287059,;Chaba Zohra,1270049,190238990,;Cheb Bello,10391776,,;Cheb Aissa,166822,,
chaabi|El Hadj M'hamed El Anka,1270058,,;Dahmane El Harrachi,12556,,;Amar Ezzahi,1243209,,;Hadj El Anka,6221058,,;Kamel Messaoudi,1351245,,;Mustapha Skandrani,5833361,,;Abdelkader Chaou,456964,,;Abdelmadjid Meskoud,1198110,,;Kamel El Harrachi,279414,,;Abdelkader Bouhi,11666663,,;Aziouz Raïs,1270014,,;Naïma Dziria,1279109,176799541,;Djamel Allam,1351317,,;Mohamed El Badji,61787772,,;Sid Ali Lekkam,4399593,192219229,;Hadj Menouar,4648004,,;Mohamed Zerbout,1233809,,;Dahmane Ben Achour,1233586,,
kabyle|Idir,1427,,1970.1980.1990.2000.2010.2020;Lounès Matoub,70860,,1970.1980.1990.2000.2010.2020;Aït Menguellet,166134,,1970.1980.1990.2000.2010.2020;Hassiba Amrouche,1279145,,1970.1980.1990.2000.2010.2020;Chérif Kheddam,1493483,,1970.1980.1990.2000.2010.2020;Djamel Allam,1351317,,1970.1980.1990.2000.2010.2020;Atmani,5431894,572180804,1970.1980.1990.2000.2010.2020;Rabah Taleb,5382231,,1970.1980.1990.2000.2010.2020;Farid Ferragui,452601,,1970.1980.1990.2000.2010.2020;Rahim,114188,,1980.1990.2000.2010.2020
oudtn|Anouar Brahem,1401,,;Dhafer Youssef,353454,,;Lotfi Bouchnak,1312831,,;Belgaçem Bouguenna,10969346,1151188229,
libya|Ahmed Fakroun,668074,,1970.1980.1990.2000.2010.2020;Najib Alhoush,130712362,,1970.1980.1990.2000.2010.2020;Mohamed Hassan,2178401,,1970.1980.1990.2000.2010.2020
mauritania|Dimi Mint Abba,1294090,,;Noura Mint Seymali,5436826,,;Malouma,56693,,
morna|Cesária Evora,4086,27458425,;Bana,283624851,,;Mayra Andrade,15736,,;Nancy Vieira,358143,,;Fantcha,12566,,;Boy Gé Mendès,12555,,;Mirri Lobo,1269599,,;Luis Morais,312829,,
kora|Foday Musa Suso,127300,,;Sona Jobarteh,10274130,,
gumbe|Super Mama Djombo,1220976,,1970.1980.1990.2000.2010.2020;Nino Galissa,348469,,1970.1980.1990.2000.2010.2020;Manecas Costa,9640,132808745,1980.1990.2000.2010.2020
palmwine|Bai Kamara Jr.,125187,,;Sierra Leone's Refugee All Stars,198439,,
aboriginal|Yothu Yindi,1399266,,;Archie Roach,266817,,
outback|AC/DC,115,,1970.1980.1990.2000.2010.2020;The Birthday Party,9025,,1970.1980.1990.2000.2010.2020;Nick Cave & The Bad Seeds,1581,,1970.1980.1990.2000.2010.2020;Paul Kelly,110369,,1970.1980.1990.2000.2010.2020
ozpsych|Tame Impala,134790,290242959,2000.2010.2020;King Gizzard & The Lizard Wizard,3973121,440629621,2010.2020;Pond,66236,,2000.2010.2020;Courtney Barnett,1701387,479276137,2000.2010.2020;Tash Sultana,10218968,1105306265,2010.2020;Royel Otis,111498872,,2010.2020
dunedin|The Clean,280263,,1980.1990.2000.2010.2020;The Chills,150709,,1980.1990.2000.2010.2020;The Verlaines,265011,,1980.1990.2000.2010.2020
maori|Moana and The Moahunters,4732588,,1980.1990.2000.2010.2020;Stan Walker,331307,,1980.1990.2000.2010.2020
jpop|Hikaru Utada,211217,18756224,1990.2000.2010.2020;AKB48,4043546,292706922,2000.2010.2020;LiSA,11446160,573943518,2000.2010.2020;ARASHI,77565452,548185047,1990.2000.2010.2020;Perfume,515029,351343399,2000.2010.2020;Nana Mizuki,4897191,308629932,2000.2010.2020;Mariya Takeuchi,266352,41754449,1990.2000.2010.2020;IZ*ONE,53330262,1440449616,2010.2020;Yuki Kajiura,4663498,251013990,1990.2000.2010.2020;Miki Matsubara,10830710,259021134,1990.2000.2010.2020;YOASOBI,108153772,1490256993,2010.2020;Berryz Kobo,15082437,207350402,2000.2010.2020;Kalafina,1575953,,2000.2010.2020;Yukari Tamura,5424424,270043493,1990.2000.2010.2020;NiziU,98774292,1519410581,2020;AAA,14918,79789358,2000.2010.2020;Maki Goto,301436251,202113585,1990.2000.2010.2020;Kenshi Yonezu,5289039,530814268,2000.2010.2020;Sumire Uesaka,7242988,631094874,2000.2010.2020;Sora Amamiya,11073602,,2010.2020;Yui Horie,2930561,203031482,1990.2000.2010.2020;Tetsuya Komuro,1284090,256180517,1990.2000.2010.2020;Kikuko Inoue,1293354,,1990.2000.2010.2020;Hey! Say! JUMP,15119451,,2000.2010.2020;Yoko Hikasa,6882347,376826320,2000.2010.2020;Ado,121146382,1492604670,2010.2020;Rië Tanaka,7096891,120459904,1990.2000.2010.2020;Kanon Wakeshima,1447286,546269929,2000.2010.2020;AI,134039,74381958,1990.2000.2010.2020;Hello! Project,293607441,,1990.2000.2010.2020
jfusion|Casiopea,1380184,78904443,1970.1980.1990;Masayoshi Takanaka,1573284,74566445,1970.1980.1990;Ryo Kawasaki,816358,4616331,1970.1980.1990;Sadao Watanabe,317243,298235,1970.1980.1990;Yosuke Yamashita,158718,4214803,1970.1980.1990;Makoto Ozone,76033,75844,1970.1980.1990;Akira Jimbo,4918016,74996188,1970.1980.1990
jrockmain|Number Girl,13625917,,1980.1990.2000.2010.2020;ASIAN KUNG-FU GENERATION,831,,1980.1990.2000.2010.2020;GO!GO!7188,11082,,1990.2000.2010;Boom Boom Satellites,2895,105461375,1990.2000.2010.2020;Doll$Boxx,4400933,,2010.2020;Yurika,4026500,,2010.2020;COOL JOKE,877,,2000.2010.2020;The Boom,1503557,,1980.1990.2000.2010;YUKI,4066,,1990.2000.2010.2020;Novelbright,54689622,,2010.2020;RIDER CHIPS,237667101,,2000.2010.2020;Suchmos,7685208,977044086,2010.2020;Seth,56150,,1990.2000.2010.2020;LUNKHEAD,1178212,,1990.2000.2010.2020;Nav Katze,1349263,,1980.1990.2000.2010.2020;Ginji Ito,4876949,319650815,1980.1990.2000.2010.2020;Bed In,7311276,953899585,2010.2020;blistar,15202381,383870927,2000.2010.2020;Jun Suzuki,4537805,,1980.1990.2000.2010.2020;Tomoyuki Nagasawa,1383434,,2000.2010.2020;IRabBits,49196682,,2000.2010.2020;Jiaen,177283097,,1980.1990.2000.2010.2020;Melody,123505,,1990.2000.2010.2020;SOUTH BLOW,137811932,,2000.2010.2020;Ganbare! Victory,14312181,,2000.2010.2020;anderlust,96406562,1093390544,2010.2020;The 3 minutes,14092443,,2010.2020;Newspeak,526032,1292034933,2010.2020;Upiko,114329882,,2010.2020;DEXCORE,14475847,,2010.2020
visualkei|X JAPAN,969,,1980.1990.2000.2010.2020;LUNA SEA,5935,76035150,1980.1990.2000.2010.2020;Dir en grey,682,,1980.1990.2000.2010.2020;Vivid,118802022,,2000.2010.2020;klaha,401892371,,1990.2000.2010.2020;Janne Da Arc,16904,,1990.2000.2010.2020;MEGAMASSO,6884251,,2000.2010.2020;D'ERLANGER,13694871,,1980.1990.2000.2010.2020;Rentrer En Soi,75715,,2000.2010.2020;Diaura,1397418,,2010.2020;Psycho le Cému,923,,1990.2000.2010.2020;KIRYU,303121,,2000.2010.2020;SOPHIA,148144792,,1990.2000.2010.2020;Der Zibet,1708342,,1980.1990.2000.2010.2020;DANGER☆GANG,362807882,,2000.2010.2020;xaa-xaa,160097972,,2010.2020;Hitsugi,7407850,,2000.2010.2020;Mirage,57329,,1990.2000.2010.2020;FAIRY FORE,353532352,,1990.2000.2010.2020;Chrome Shelled,212011167,,2000.2010.2020;RUKI,5209122,,1990.2000.2010.2020;bis,9353,,2000.2010.2020;Bergerac,5592786,,2000.2010.2020;Jagged Little Pill,219024015,,1990.2000.2010.2020;Purple Stone,158039992,,2010.2020;KAZUAKI,48823881,,2000.2010.2020
anisong|YOKO KANNO,1315228,,1970.1980.1990.2000.2010.2020;LiSA,11446160,573943518,2000.2010.2020;Aimer,8623006,,1970.1980.1990.2000.2010.2020;Nana Mizuki,4897191,308629932,2000.2010.2020;Yukari Tamura,5424424,270043493,1990.2000.2010.2020;Hiroyuki Sawano,1315147,156620523,2000.2010.2020;Yui Horie,2930561,203031482,1990.2000.2010.2020;Sumire Uesaka,7242988,631094874,2000.2010.2020;Yoko Hikasa,6882347,376826320,2000.2010.2020;Nao Tōyama,166243397,689893082,2010.2020;Hironobu Kageyama,9780734,576139319,1970.1980.1990.2000.2010.2020;Shiro Sagisu,4663521,76121793,1970.1980.1990.2000.2010.2020;Yoko Takahashi,7951446,73407309,1990.2000.2010.2020;Eir Aoi,8002046,569938402,2010.2020;JAM Project,6372,266646521,2000.2010.2020;Miku Ito,115290642,1084662565,2010.2020;Kushida Akira,1359443,,1980.1990.2000.2010.2020;Shiina Natsukawa,66704762,1220306302,2010.2020;Masami Okui,4929099,263554940,1990.2000.2010.2020;Masaaki Endoh,49662332,259025989,1990.2000.2010.2020;Satoko Yamano,208717537,307859872,1980.1990.2000.2010.2020;GRANRODEO,14108227,,2000.2010.2020;aki misato,82802192,,2000.2010.2020;Moe Toyota,82262422,,2010.2020;Hideaki Takatori,4929087,76126798,1990.2000.2010.2020;Eizo Sakamoto,7816154,130643002,1980.1990.2000.2010.2020;Masato Shimon,13766321,290852747,1970.1980.1990.2000.2010.2020;Chumei Watanabe,4434187,304694437,1970.1980.1990.2000.2010.2020;Mina Kubota,4897174,276212591,2000.2010.2020;Zaq,3584751,94276579,2010.2020
vgmjp|Michiru Yamane,1966161,,1980.1990.2000.2010.2020;Masaharu Iwata,11189694,,1980.1990.2000.2010.2020;Kumi Tanioka,6348620,,1990.2000.2010.2020;Masafumi Takada,6846943,,1990.2000.2010.2020;Takenobu Mitsuyoshi,9361290,,1990.2000.2010.2020;Manami Matsumae,5352135,,1980.1990.2000.2010.2020;Hideki Sakamoto,8556644,,1990.2000.2010.2020;Mosaic.wav,1311879,,2000.2010.2020;Zuntata,6388604,,1980.1990.2000.2010.2020;Michiko Naruke,6086900,,1990.2000.2010.2020;Falcom Sound Team jdk,90212602,120174391,1980.1990.2000.2010.2020;Miyu Inoue,14448789,,2000.2010.2020;Yasunori Shiono,51057992,,1980.1990.2000.2010.2020;Kicco,82751972,,2000.2010.2020;N.A.N.A.,12649825,,2000.2010.2020;Koichi Namiki,12473636,,1980.1990.2000.2010.2020;Kimihiro Abe,94453312,,2000.2010.2020;Kazuki Yanagawa,14228365,,2000.2010.2020;Hayato Asano,53897652,,2000.2010.2020;Tatsuya Yano,15193593,,2000.2010.2020;Daisuke Achiwa,123592692,,1990.2000.2010.2020
tsugaru|Yoshida Brothers,8889,,;KUNI-KEN,14773571,,
jhiphop|Nujabes,1978,,1990.2000.2010.2020;Rhymester,7984080,,1990.2000.2010.2020;KING GIDDRA,62175572,,1990.2000.2010.2020;Daoko,5344401,547853144,2010.2020;Kohh,5863901,1727997785,2000.2010.2020;Ketsumeishi,4867042,419100566,1990.2000.2010.2020;Hannya,3696971,76126253,1990.2000.2010.2020;Schadaraparr,4892933,74588142,1990.2000.2010.2020;NORIKIYO,5210170,266303694,1990.2000.2010.2020;SALU,4904943,,2010.2020;AKLO,4871010,215974274,2000.2010.2020
khiphop|Epik High,4814124,,1990.2000.2010.2020;Dynamicduo,5585951,,1990.2000.2010.2020;Zico,369105,,1990.2000.2010.2020;iKON,16407,1044506362,2010.2020;JESSI,1165265,911707693,2000.2010.2020;1TYM,3830,,1990.2000.2010.2020;AlphaBAT,5391255,,2010.2020;C Jamm,7631168,722071359,2010.2020;Changmo,12786195,,2010.2020;Swings,4574510,,2000.2010.2020;lIlBOI,85954012,,2000.2010.2020;Okasian,5131823,,2010.2020;Paloalto,10634,718024407,2000.2010.2020;KittiB,5117480,695226130,2010.2020;JTL,4629700,,2000.2010.2020;MC Sniper,4024538,182593893,2000.2010.2020;Loptimist,345433,,2000.2010.2020;Kiggen,4567785,,2000.2010.2020;MFBTY,10812758,,2010.2020;sokodomo,14182599,,2010.2020
krnb|Dean,70036,,2010.2020;HEIZE,6777467,,2010.2020
pansori|LEENALCHI,81087052,,;Park Cho Wol,60892942,,
chineseclassic|Liu Fang,116937,,
hokkien|Jody Chiang,7874772,,;EggPlantEgg,74541982,,;黃妃,7206120,,;Fire Ex.,1290712,,;Michelle Pan,264662,152297993,;Chris Hung,51029732,,;Ruka Banana,192333067,,;Achi,4950853,,;Li Wu Brothers,196483227,,;Lilium,5416,,
vpop|My Tam,863447,,2000.2010.2020;Son Tung M-TP,5400939,,2000.2010.2020;Phuong Vy,1067382,,2000.2010.2020;Suboi,5160282,400263502,2000.2010.2020;Vu Cat Tuong,5975294,874806604,2010.2020;Trong Hieu,11545391,,2000.2010.2020;Uyen Linh,5311241,,2000.2010.2020;Ho Quang Hieu,5087925,,2010.2020;Nguyen Van Chung,5135776,,2000.2010.2020;Erik,159969,,2010.2020;Orange,64196,,2010.2020;Quang Hùng MasterD,76312232,1483574844,2010.2020;Rhyder,64984522,,2010.2020;Soobin,8621616,,2010.2020;Trang Phap,5087926,,2000.2010.2020;Đăng Khôi,9621360,,2000.2010.2020;Đinh Hương,13384341,,2010.2020;Mew Amazing,11300952,,2010.2020;Dtap,90436762,,2010.2020;Nguyen Hoang Duy,9031908,,2000.2010.2020;Pháp Kiều,207794077,,2010.2020;Hale,211189,,2000.2010.2020;Thang,5443881,,2010.2020;Lyhan,68547962,1571539277,2010.2020;Mat Ngoc,5319905,321717026,2000.2010.2020;Monstar,1208950,,2010.2020;Xuan Mai,4396711,,2000.2010.2020;UPRIZE,11882981,,2020;Gà Loading,279735071,1772815205,2020;TIEP.,394150841,6775256444,2010.2020
indopop|Koes Plus,1207813,,1970.1980.1990.2000.2010.2020;Dewa 19,12799,,1970.1980.1990.2000.2010.2020;JKT48,6894035,,2010.2020;StarBe,79624122,,2010.2020
jaipong|Detty Kurnia,9857182,,1970.1980.1990.2000.2010.2020
pinoyhiphop|Gloc-9,4193141,,1990.2000.2010.2020
indianindie|Peter Cat Recording Co.,2304731,,2010.2020;The Local Train,9597678,,2010.2020;Euphoria,3511,,2010.2020
punjabipop|Diljit Dosanjh,1199677,,2000.2010.2020;AP Dhillon,76708242,,2000.2010.2020
ghazal|Begum Akhtar,105901,,;Jagjit Singh,70330,,;Mehdi Hassan,93871,,;Pankaj Udhas,77491,19749462,;Chitra Singh,106336,19094432,;Hirabai Barodekar,121102,,;Richa Sharma,110142,,;Talat Aziz,101500,,;Asad Amanat Ali Khan,100893,,;Akbar Khan,4615984,,
kollywood|Ilaiyaraaja,101677,,1970.1980.1990.2000.2010.2020;A.R. Rahman,491,,1970.1980.1990.2000.2010.2020;Anirudh Ravichander,1516162,,1970.1980.1990.2000.2010.2020
rabindra|Hemanta Mukherjee,105707,,;Debabrata Biswas,102345,,;Kanika Banerjee,106009,,
shaabieg|Hakim,13841,,1970.1980.1990.2000.2010.2020;Shaaban Abdel Rahim,11210558,,1970.1980.1990.2000.2010.2020
egpop|Amr Diab,99345,,1980.1990.2000.2010.2020;Mohamed Mounir,15788,,1980.1990.2000.2010.2020;Ramy Gamal,478534,303769021,2000.2010.2020
lebindie|Mashrou' Leila,997154,,1990.2000.2010.2020;Yasmine Hamdan,1632428,,1990.2000.2010.2020
arabpop|Nancy Ajram,11088,,1990.2000.2010.2020;Elissa,722,,1990.2000.2010.2020;Haifa Wehbe,99302,,1990.2000.2010.2020;Darine Hadchiti,243197,55265487,2000.2010.2020
israrock|Arik Einstein,116623,,1970.1980.1990.2000.2010.2020;Kaveret,10985362,657229211,1970;Mashina,3979371,,1970.1980.1990.2000.2010.2020;Meir Ariel,360333,,1970.1980.1990;Monica Sex,5427254,,1990.2000.2010.2020;Eran Zur,4378417,169717217,1980.1990.2000.2010.2020
iranrap|Yas,75600,474048046,2000.2010.2020;Zedbazi,1622437,,2000.2010.2020;Salome MC,4592191,628588444,2000.2010.2020;amin kashef,181269417,1641677540,2000.2010.2020;Mohammad Azadfar,188476007,1656272593,2010.2020
kurdish|Sivan Perwer,96904,,;Ciwan Haco,112204,,;Aynur Dogan,163777,,
turkrap|Ceza,14546,,1990.2000.2010.2020;Sagopa Kajmer,12934,,1990.2000.2010.2020;Ezhel,8354140,,1990.2000.2010.2020;Norm Ender,11818971,,2000.2010.2020
turku|Aşık Veysel,343782,,;Neset Ertas,111965,,;Musa Eroglu,101625,,;Arif Sag,86338,,;Mustafa Yıldızdoğan,304696,,
varfr|Johnny Hallyday,1060,,;Michel Sardou,4509,,;Claude François,306,,
frpop|Phoenix,15,5500360,2000.2010.2020;Christine and the Queens,1520407,,2000.2010.2020;Clara Luciani,4889156,,2000.2010.2020;Carla Bruni,1038,15046518,2000.2010.2020;Pomme,5382747,498198638,2010.2020;Jena Lee,282194,,2000.2010.2020;Leslie,528,,2000.2010.2020;Clémentine,79979732,,2000.2010.2020;Imen Es,49569672,1420761903,2010.2020;Marine,171939867,1790549673,2010.2020;Lynda,13330,1458545085,2010.2020;Styleto,170886747,,2010.2020;Lyna Mahyem,7995536,,2010.2020;Julien Lieb,266834372,,2010.2020;Bleu Berline,100329052,1522683875,2020;Tessa B.,15306857,,2010.2020;Alexis Carlier,102066502,,2010.2020;James Baker,4482671,,2000.2010.2020;Whities,4930568,1462770486,2010.2020;AGAV,13352443,,2010.2020;Esmée,210306127,,2010.2020;Porte des Princes,301944741,,2020
jazzparis|Barney Wilen,69492,,;Martial Solal,74840,,
bretagne|Alan Stivell,5189,3167281,;Tri Yann,4203,13502081,;Denez Prigent,4750,,;Jacques Pellen,160691,,;Yann-Fañch Kemener,456714,,;Les Ramoneurs de menhirs,95676,284441363,;Gilles Servat,74717,15412070,;Les Soeurs Goadec,1482044,,;Gerard Jaffres,5493856,,;Pascal Lamour,5286855,,;Didier Squiban,85064,,;Startijenn,95675,,;Fleuves,11514337,1183924640,;Jacky Molard,56207,,;Soig Siberil,653,,;Bleizi Ruz,85069,,;Gwerz,311251,,;Pennoù Skoulm,246370,,;Marthe Vassallo,5176041,,;Alain Genty,1369585,,;André Le Meut,6578077,,;Fred Guichen,455303,,;Gilles Le Bigot,667773,,;Jean-Charles Guichen,452585,,;Jean-Luc Roudaut,109674,,;Jean-Michel Veillon,5770381,,;Nicolas Quemener,1482046,,;Patrick Molard,183319,,;Ronan Le Bars,183320,,;Titom,351281,,
corse|A Filetta,162183,,;I Muvrini,3659,,;Canta U Populu Corsu,85082,,
synthwavefr|Kavinsky,13358,,2000.2010.2020;Carpenter Brut,4346304,593656958,2010.2020;Perturbator,4740810,548930485,2010.2020;College,68581,,2000.2010.2020
belgianscene|Stromae,310260,,2010.2020;Angèle,1042268,,2010.2020;Damso,9197980,,2010.2020
ebm|Front 242,3788,,1980.1990.2000.2010.2020;Nitzer Ebb,210652,,1980.1990.2000.2010.2020;Absolute Body Control,818035,,1980.1990.2000.2010.2020;Vomito Negro,353457,,1980.1990.2000.2010.2020
nederpop|Golden Earring,6875,,1960.1970.1980.1990.2000.2010.2020;Shocking Blue,9055,,1960.1970.1980.1990.2000.2010.2020;Marco Borsato,13657,121287973,1990.2000.2010.2020;Roxy Dekker,126228992,1557844527,2020;Nielson,3897901,,2000.2010.2020;MEAU,100244112,1526602781,2020;Arno Krabman,4424490,,2000.2010.2020;Jet van der Steen,54865922,1588411473,2010.2020;Danique,1267650,,2010.2020;Roxy Rosa,68643042,,2010.2020;Vic Willems,7851884,,2010.2020;Laura Sjin,13318797,,2010.2020;Irene Hin,163641127,,2020;Lola Cedès,81861262,,2000.2010.2020;Faske,84463042,,2020;Ben Forte,12376052,,2010.2020;Nienke Leone,224403515,,2010.2020
merseybeat|The Beatles,1,136975,;Gerry & The Pacemakers,1886,14571352,;The Searchers,1894,,
madchester|The Stone Roses,2731,,1980.1990;Happy Mondays,1310,,1980.1990;Inspiral Carpets,210651,,1980.1990
loversrock|Janet Kay,183638,,1970.1980.1990.2000.2010.2020;Carroll Thompson,109785,73211838,1970.1980.1990.2000.2010.2020;Dennis Bovell,243311,,1970.1980.1990.2000.2010.2020
ukdrill|Headie One,12676237,1235623728,2010.2020;Loski,7682224,,2010.2020
ukjazz|Ezra Collective,13882529,,2010.2020;Sons Of Kemet,4964353,,2010.2020;Nubya Garcia,9872848,,2010.2020
ukambient|Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;The Orb,68163,77255,1980.1990.2000.2010.2020;The KLF,2846,,1970.1980.1990.2000.2010.2020
irishrock|U2,163,,1970.1980.1990.2000.2010.2020;Thin Lizzy,2139,,1970.1980.1990.2000.2010.2020;The Cranberries,196,,1970.1980.1990.2000.2010.2020
deutschrap|Kool Savas,72038,,1990.2000.2010.2020;Haftbefehl,807606,321946239,2010.2020;Fler,7881,56651502,1990.2000.2010.2020;Casper,396351,1391979812,2000.2010.2020;Saad,1395594,,2000.2010.2020;Dendemann,16616,104013120,1990.2000.2010.2020;Luciano,12632197,1168706047,2010.2020;badmómzjay,67823492,1467754372,2020;SXTN,9454970,1231662712,2010.2020;Silla,583155,,2000.2010.2020;Bausa,5210092,708229222,2010.2020;Pashanim,61343932,1455932742,2010.2020;Toni-L,4549099,,1990.2000.2010.2020;Taktloss,985381,,1990.2000.2010.2020;Samson jones,5497985,,1990.2000.2010.2020;Bero Bass,5210399,,2000.2010.2020;Harris,336093,,1990.2000.2010.2020;BattleBoi Basti,4801915,,2000.2010.2020;King Orgasmus One,583154,,1990.2000.2010.2020;grim104,5336293,,2010.2020;Miami Yacine,10877418,1144886059,1990.2000.2010.2020;Zugezogen Maskulin,6942611,803084645,2010.2020;Blokkmonsta,2577301,,2000.2010.2020;AchtVier,1390470,,2000.2010.2020;HEXER,395278,1438687317,2010.2020;Massive Töne,65048,,1990.2000.2010.2020;Spezializtz,80581,,1990.2000.2010.2020;Stieber Twins,454408,,1990.2000.2010.2020;D-Bo,427733,,1990.2000.2010.2020;Gauner,334778,213618488,1990.2000.2010.2020
hamburg|Tocotronic,3472,,1990.2000.2010.2020;Blumfeld,70594,,1990.2000.2010.2020;Die Sterne,145568,14953252,1990.2000.2010.2020;Die Braut haut ins Auge,7683256,,1990.2000.2010.2020
itpop|Eros Ramazzotti,938,,1980.1990.2000.2010.2020;Laura Pausini,1456,,1980.1990.2000.2010.2020;Zucchero,2851,,1980.1990.2000.2010.2020
itrap|Articolo 31,10855,,1990.2000.2010.2020;Fabri Fibra,7979,,1990.2000.2010.2020;Club Dogo,186233,,1990.2000.2010.2020;Geolier,48975581,1414503043,2010.2020;Shiva,2936,1477657249,2010.2020;Madame,57573792,1450567125,2010.2020;Rondodasosa,82531122,1493411752,2020;Baby Gang,6855525,,2010.2020;Tony Effe,12726119,1244906381,2000.2010.2020;Dj Gruff,76631,,1990.2000.2010.2020;Kid Yugi,139795852,1577365560,2010.2020;Dj Enzo,69772,,1990.2000.2010.2020;Dj Shocca,186234,,1990.2000.2010.2020;Niky Savage,152910402,,2010.2020;Vale pain,57841142,,2010.2020;Silent Bob,864178,569578315,2010.2020;Escomar,128072682,,2010.2020
italohouse|Datura,145955,,1980.1990;Alex Party,330333,267660843,1990;Double Dee,11878,,1990
spanpop|Mecano,357,,1980.1990.2000.2010.2020;Alejandro Sanz,4479,,1980.1990.2000.2010.2020;Amaral,2446,,1980.1990.2000.2010.2020
newflamenco|Ketama,75249,,1980.1990.2000.2010.2020;Pata Negra,75285,,1980.1990.2000.2010.2020;ROSALÍA,554792,313845115,2010.2020;C. Tangana,5620251,600574924,2000.2010.2020;Las Grecas,79344,,1980.1990.2000.2010.2020;Lole y Manuel,12497,,1980.1990.2000.2010.2020;Maita Vende Ca,74307,202638002,1980.1990.2000.2010.2020;Demarco Flamenco,9801076,,1990.2000.2010.2020;El Combo Linga,64817,118168934,1990.2000.2010.2020;Miguel Campello,1194541,,1990.2000.2010.2020
spindie|Los Planetas,4904,,1990.2000.2010.2020;Vetusta Morla,262717,,1990.2000.2010.2020;Triángulo de Amor Bizarro,470889,,1990.2000.2010.2020
intervencao|Jose Afonso,206467,,;José Mário Branco,1588697,,;Sérgio Godinho,240601,,;Luis Cilia,3064291,,;Francisco Fanhais,4883537,,
laiko|Stelios Kazantzidis,171012,,;Giorgos Dalaras,70113,,;Haris Alexiou,80597,39701368,;Marinella,70189,39700037,;Agathonas Iakovidis,101014,,;Antonis Remos,70138,,;Glykeria,12700,18795369,;Roza Eskenazy,435998,68839092,;Nikos Vertis,80956,60931226,;Giorgos Mazonakis,81110,56904265,;Sotiria Bellou,125038,,;Konstantinos Argiros,1569225,,;Eleftheria Arvanitaki,80609,,;Natasa Theodoridou,70229,26388376,;Notis Sfakianakis,79664,,;Vasilis Karras,215309,,;Pantelis Pantelidis,4448218,550603572,;Peggy Zina,211089,39700177,;Nikos Oikonomopoulos,49346372,1418549697,;Vassilis Tsitsanis,77706,,;Elli Kokkinou,69664,,;Dionysis Savvopoulos,80921,,;Dimitris Mitropanos,243362,,;Irini Merkouri,79989,,;Marika Ninou,80832,,;Eleni Vitali,69873,215074758,;Rita Sakellariou,81155,,;Grigoris Bithikotsis,145877,,;Phoebus,159905,,;Manolis Chiotis,740599,,
swejazz|Jan Johansson,1447655,,;Monica Zetterlund,75039,,;Lars Gullin,210061,,
swehouse|Swedish House Mafia,407188,375569761,2000.2010.2020;Avicii,293585,,2000.2010.2020;Pryda,167920,27065447,2000.2010.2020;AN21,471649,,2000.2010.2020;Dimitri Vangelis & Wyman,1622015,,2010.2020;Marcus Schossow,269719,262637657,2000.2010.2020;Kaaze,5488118,803119165,2000.2010.2020;Manse,4552872,202996280,2010.2020;anamē ,10095674,1615014643,2020
russpop|t.A.T.u.,37,,1990.2000.2010.2020;Елена Темникова,7100349,661638057,2000.2010.2020;Александр Шоуа,4657235,1097757555,1990.2000.2010.2020;CMH,13199391,1286472066,2010.2020
russrap|Kasta,2795521,,1990.2000.2010.2020;Noize MC,148130,,1990.2000.2010.2020;Oxxxymiron,291076,,1990.2000.2010.2020;Morgenshtern,14468689,1371400021,2010.2020;Miyagi & Andy Panda,57256202,1408882613,2010.2020;CMH,13199391,1286472066,2010.2020;Сява,5027579,,2000.2010.2020;163Onmyneck,62817482,,2020;3H Company,145876852,1584366504,2020
bards|Vladimir Vysotsky,1230245,,;Bulat Okudzhava,4466625,,
novival|IDOLI,1982661,,1970.1980.1990;Haustor,321649,,1970.1980.1990
rnbus|Mary J. Blige,152,,1990.2000.2010.2020;Aaliyah,206,,1990.2000.2010.2020;SZA,5531258,605800394,2010.2020;R. Kelly,185,140083,1990.2000.2010;Missy Elliott,91,162802,1990.2000.2010.2020;Khalid,362326,82842423,2010.2020;TLC,183,17360,1990.2000.2010.2020;Gnarls Barkley,3467,129039724,2000.2010;Kehlani,5603027,690126399,2000.2010.2020;Normani,12549876,1351375726,2010.2020;H.E.R.,8114447,123049323,2010.2020;Lauren Jauregui,10433448,935727844,2010.2020;Don Toliver,13631667,1237012992,2010.2020;James Ingram,15679,,1990.2000.2010;THE-DREAM,75530,,1990.2000.2010.2020;Jazmine Sullivan,134123,27880734,2000.2010.2020;Bryson Tiller,7004075,642591128,2010.2020;Dinah Jane,5114236,467700476,2010.2020;Gunna,4344192,1236267297,2010.2020;Mike Will Made-It,5147523,511333957,2010.2020;Victoria Monét,5000503,540070252,2010.2020;Ruben Studdard,256,1574875,2000.2010.2020;Summer Walker,14482665,990402287,2010.2020;Stacie Orrico,3934,,1990.2000.2010.2020;Neptunes,8085829,148040071,1990.2000.2010.2020;Sister Sledge,2397,721030,1990.2000.2010.2020;Jeremih,196045,303296550,2000.2010.2020;98°,1571829,257902,1990.2000.2010.2020;Anthony Hamilton,4654,2089624,1990.2000.2010.2020;Teddy Riley,186533,,1990.2000.2010.2020
uspop|Michael Jackson,259,,1980.1990.2000.2010.2020;Madonna,290,,1980.1990.2000.2010.2020;Taylor Swift,12246,,1980.1990.2000.2010.2020
indieus|Pavement,1676,,1980.1990.2000.2010.2020;Yo La Tengo,1587,2959228,1980.1990.2000.2010.2020;The Strokes,569,560289,1990.2000.2010.2020;Sonic Youth,1302,36034,1980.1990.2000.2010;Pixies,652,2730151,1980.1990.2000.2010.2020;Elliott Smith,1023,2893902,1990.2000;The Black Keys,2483,5893059,2000.2010.2020;Interpol,1652,2960765,1990.2000.2010.2020;Yeah Yeah Yeahs,964,1265171,2000.2010.2020;Phoebe Bridgers,1058631,697833299,2010.2020;LP,112259,516169807,2000.2010.2020;Lee Ranaldo,116580,,1980.1990.2000.2010.2020;Neutral Milk Hotel,2189,5611466,1980.1990;Julian Casablancas,295821,560395,1990.2000.2010.2020;Brandon Flowers,560341,23934543,2000.2010.2020;Death Cab for Cutie,383,5448636,1990.2000.2010.2020;HAIM,93674,164483115,2000.2010.2020;Josh Klinghoffer,4213811,,1990.2000.2010.2020;Modest Mouse,1237,467112,1990.2000.2010.2020;The National,1578,51075707,1990.2000.2010.2020;Daniel Johnston,8508,,1980.1990.2000.2010;Bright Eyes,947,6547614,1990.2000.2010.2020;!!!,2824,213181158,1990.2000.2010.2020;Portugal. The Man,181878,167649475,2000.2010.2020;Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Beach House,75055,,2000.2010.2020;d4vd,153913832,1599361691,2020;Liz Phair,2280,,1990.2000.2010.2020;Karen O,869752,199356498,2000.2010.2020;Frank Black,1631,,1980.1990.2000.2010.2020
emo|Rites of Spring,1021335,,1980.1990.2000.2010.2020;Sunny Day Real Estate,3547,3248555,1990.2000.2010.2020;American Football,988403,,1980.1990.2000.2010.2020;Death Cab for Cutie,383,5448636,1990.2000.2010.2020;At the Drive-In,1868,41990355,1990.2000.2010;Escape the Fate,12882,145719026,2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;Alkaline Trio,944,2901509,1990.2000.2010.2020;Embrace,1510,,1980;Conor Oberst,110791,,1990.2000.2010.2020;Anberlin,8633,16269045,2000.2010.2020;Secondhand Serenade,12247,,2000.2010.2020;The Gaslight Anthem,61463,206699235,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Dashboard Confessional,1349,1798548,2000.2010.2020;Sugarcult,840,5548611,1990.2000.2010.2020;Brand New,946,3630732,2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020;The Maine,66730,268579357,2000.2010.2020;I See Stars,210223,310523954,2000.2010.2020;The Academy Is...,2926,75024274,2000.2010;Jane Remover,170234767,1448393745,2010.2020;Icon For Hire,998248,443877750,2000.2010.2020;Something Corporate,337,67857,1990.2000.2010;Wipers,6909,,1980.1990;Scary Kids Scaring Kids,70050,,2000.2010.2020;Title Fight,389540,262589827,2000.2010.2020
thrash|Metallica,119,3996865,1980.1990.2000.2010.2020;Slayer,3048,414425,1980.1990.2000.2010;Megadeth,3487,488289,1980.1990.2000;Kirk Hammett,4422669,48917375,1980.1990.2000.2010.2020;Anthrax,3580,80417,1980.1990.2000.2010.2020;Kerry King,4420135,,1980.1990.2000.2010.2020;Testament,13193,157139,1980.1990.2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Soulfly,537,15772893,1990.2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Iced Earth,5797,18030030,1980.1990.2000.2010.2020;Exodus,16737,209763908,1980.1990.2000.2010.2020;Overkill,5584,,1980.1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;Nevermore,6580,18030088,1990.2000.2010.2020;Chris Broderick,4786418,,1980.1990.2000.2010.2020;Ministry,677,,1980.1990.2000.2010.2020;Nick Menza,4564892,,1980.1990.2000.2010.2020;Death Angel,7103,,1980.1990.2000.2010.2020;Metal Church,266681,612150,1980.1990.2000.2010.2020;Possessed,197313,213047691,1980.1990.2000.2010.2020;Gary Holt,4675150,,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Body Count,2987,645352,1990.2000.2010.2020;Chris Poland,1262066,,1980.1990.2000.2010.2020;Flotsam And Jetsam,122069,,1980.1990.2000.2010.2020;GWAR,13096,,1980.1990.2000.2010.2020;Municipal Waste,131940,81322810,2000.2010.2020;Shadows Fall,4504,18090585,1990.2000.2010.2020;Eric Peterson,1175451,,1980.1990.2000.2010.2020
neosoul|D'Angelo,5004,640286,1990.2000.2010.2020;Erykah Badu,2056,,1990.2000.2010.2020;Lauryn Hill,127408692,,1990.2000.2010.2020;SZA,5531258,605800394,2010.2020;Gnarls Barkley,3467,129039724,2000.2010;Kehlani,5603027,690126399,2000.2010.2020;Kelis,2514,772086,1990.2000.2010.2020;Anthony Hamilton,4654,2089624,1990.2000.2010.2020;Thundercat,546520,367322286,2000.2010.2020;Leela James,5841,3477512,2000.2010.2020;Ravyn Lenae,8973774,1044417443,2010.2020;Iyeoka,2250711,277193680,1990.2000.2010.2020;Naïka,5516666,552351691,2010.2020;UMI,372856,,2010.2020;Durand Bernarr,5374412,,2000.2010.2020;Elisabeth Withers,243551,,1990.2000.2010.2020;Liv.E,12948063,1492448432,2010.2020;JazzyFatNastees,1160,337574,1990.2000.2010.2020;The National Trust,14635033,,1990.2000.2010.2020;Dr. Dundiff,6943207,,2000.2010.2020
hyphy|E-40,5056,,2000.2010.2020;Mac Dre,464618,,2000.2010.2020;Sage The Gemini,4308309,,2000.2010.2020;Keak da Sneak,13534,7176431,2000.2010.2020;B Legit,392216,,2000.2010.2020;Traxamillion,467013,,2000.2010.2020;Andre Nickatina,15001,,2000.2010.2020;Turf Talk,15290,,2000.2010.2020;Reek Daddy,1232942,,2000.2010.2020;Sleep Dank,478726,,2000.2010.2020
exotica|Arthur Lyman,5676,,;Les Baxter,10318,,;Tak Shindo,1500625,,
minimalism|Steve Reich,15808,,;Philip Glass,4726,791154,;Terry Riley,54756,,;John Adams,64274,285089,;Harold Budd,7406,,;Nico Muhly,113084,41949561,;Michael Torke,1328605,4629207,;Julius Eastman,1340104,,;Charlemagne Palestine,88977,,;Kali Malone,12281358,998593039,;Stars of the Lid,60857,,;Yoshi Wada,6073776,1397894676,;Richard Maxfield,88975,,;Jason Falkner,4713,,;Rafael Anton Irisarri,411868,309466665,
montreal|Arcade Fire,1201,,2000.2010.2020
banda|Banda El Recodo,16319,,;Julion Alvarez.,244374802,,;La Arrolladora Banda El Limon,148586,272094455,;Remmy Valenzuela,4044277,,;Luis Angel "El Flaco",85216072,1497949275,;Gutty Quezada y Su 2zero6,12104284,1531754141,;Banda Carnaval,324415,310080082,;Charly Pérez,4596645,319761741,;Beto Peña,8411864,1016846417,;Toño Lizarraga,4482419,352482530,;Banda Tierra Mojada,7707978,,;Banda La Misma Tierra,6083242,1211809613,
tumbados|Natanael Cano,15304117,1406984792,2010.2020;Peso Pluma,80365122,1500139475,2020;Junior H,54047652,1442059565,2010.2020;Luis R Conriquez,14004075,1252271456,2010.2020;Chino Pacas,197607707,1666295765,2020;Victor Cibrian,55958512,,2020;Óscar Maydon,101282642,1524147696,2010.2020;Tito Double P,216346095,1690905306,2010.2020;Sofía Arlette,67049432,,2010.2020;Neton Vega,212949977,1686896695,2020;Kevin AMF,218766155,,2020
rockmx|Café Tacvba,74311,,1980.1990.2000.2010.2020;Maldita Vecindad,407496,,1980.1990.2000.2010.2020;Victimas Del Doctor Cerebro,215642,102247662,1990.2000.2010.2020
timba|Los Van Van,11173,,1990.2000.2010.2020;NG La Banda,12861,,1990.2000.2010.2020;Charanga Habanera,147842,,1990.2000.2010.2020;David Calzado Y Su Charanga Habanera,54819,,1990.2000.2010.2020;Maikel Blanco,1332576,,1990.2000.2010.2020;Tirso Duarte,349728,,1990.2000.2010.2020;Vernis Hernández,5875955,880521822,2000.2010.2020;Dantes Cardosa,9442502,1064995034,1990.2000.2010.2020;Bamboleo,101946,,1990.2000.2010.2020;Manolito Simonet,390875,,1990.2000.2010.2020;Fidel Morales,6137860,,1990.2000.2010.2020;Juan Carlos Formell,76983,,1990.2000.2010.2020;Alain Almeida,80123762,1490185907,1990.2000.2010.2020
trova|Silvio Rodríguez,4340,303508,1960.1970.1980.1990.2000.2010.2020;Pablo Milanés,75087,,1960.1970.1980.1990.2000.2010.2020;Carlos Varela,10733,,1980.1990.2000.2010.2020;Sara Gonzalez,83150,,1970.1980.1990.2000.2010;Los Compadres,92596,,1960.1970.1980.1990.2000.2010.2020;Grupo Manguaré,349666,,1970.1980.1990.2000.2010.2020;Moncada,353637,,1970.1980.1990.2000.2010.2020
plena|Manuel Jimenez,123808,,;Plena Libre,497652,,;Los Pleneros de la 21,301951,,
dembow|Chimbala,3674121,,2000.2010.2020;Yailin la Mas Viral,87253872,1501077681,2010.2020;Lapiz Conciente,343097,274133038,2000.2010.2020;Kiubbah Malon,8541788,,2000.2010.2020;La Insuperable,5248789,,2000.2010.2020;Rochy RD,14554749,,2010.2020;La Perversa,85418042,,2010.2020;Nino Freestyle,14534647,,2010.2020;Flow Celestial,1955831,475773677,2000.2010.2020
mento|The Jolly Boys,12560,,;Stanley Beckford,12389,,;LORD FLEA,541172,,
mpb|Chico Buarque,3543,,1960.1970.1980.1990.2000.2010.2020;Milton Nascimento,4720,10453,1960.1970.1980.1990.2000.2010.2020;Gal Costa,12038,,1960.1970.1980.1990.2000.2010.2020;Gilberto Gil,2077,,1960.1970.1980.1990.2000.2010.2020;Caetano Veloso,232,134260,1960.1970.1980.1990.2000.2010.2020;Elis Regina,15827,117940,1960.1970.1980;Claudia Leitte,144068,206193441,2000.2010.2020;Maria Bethânia,15588,82810,1960.1970.1980.1990.2000.2010.2020;Toquinho,80624,1105787,1960.1970.1980.1990.2000.2010.2020;Jorge Ben Jor,4917,274604393,1960.1970.1980.1990.2000.2010.2020;Marisa Monte,13523,,1980.1990.2000.2010.2020;Elza Soares,9727,,1960.1970.1980.1990.2000.2010.2020;Cazuza,14578,71466902,1980.1990;Os Mutantes,110459,,1960.1970.1980.1990.2000.2010.2020;Ana Carolina,7144,140705285,1990.2000.2010.2020;Cássia Eller,13576,406399,1990.2000;Maria Rita,4334,6748928,2000.2010.2020;Ivan Lins,9743,89016,1960.1970.1980.1990.2000.2010.2020;Adriana Calcanhotto,4333,1740456,1980.1990.2000.2010.2020;Clara Nunes,12524,3735743,1960.1970.1980;Tania Maria,74550,,1960.1970.1980.1990.2000.2010.2020;Vanessa da Mata,16993,6487754,2000.2010.2020;Tim Maia,13704,6931042,1960.1970.1980.1990.2000.2010.2020;Alcione,15846,1740403,1970.1980.1990.2000.2010.2020;Nelson Ned,102712,,1960.1970.1980.1990.2000.2010.2020;Djavan,14687,10416,1970.1980.1990.2000.2010.2020;Dona Ivone Lara,434727,,1970.1980.1990.2000.2010.2020;João Bosco,12727,,1970.1980.1990.2000.2010.2020;Lenine,12030,,1970.1980.1990.2000.2010.2020;Paulinho da Viola,12459,,1960.1970.1980.1990.2000.2010.2020
sertanejo|Chitãozinho & Xororó,15355,205145954,1980.1990.2000.2010.2020;Zezé Di Camargo & Luciano,269973,110027809,1990.2000.2010.2020;Marília Mendonça,7068771,723844870,2010.2020;Gusttavo Lima,1541592,444579807,1990.2000.2010.2020;Nelson Ned,102712,,1980.1990.2000.2010.2020;Amado Batista,15032,74880083,1980.1990.2000.2010.2020;Cristiano Araújo,1702206,470516194,1990.2000.2010;Roberta Miranda,65349,,1980.1990.2000.2010.2020;Alex Ferrari,2877311,382149247,2010.2020;Naiara Azevedo,4986093,,2010.2020;Zé Felipe,5576810,,2010.2020;Sula Miranda,4899735,559222627,1980.1990.2000.2010.2020;Maiara & Maraisa,6511779,,2000.2010.2020;Jorge & Mateus,3881631,503554352,2000.2010.2020;Leonardo,109903,,1980.1990.2000.2010.2020;Simone & Simaria,4542250,542315674,2000.2010.2020;Rick Sollo,6869333,464890781,1980.1990.2000.2010.2020;Israel & Rodolffo,5200697,,2000.2010.2020;Leo Rodriguez,1081962,,2000.2010.2020;Parrerito,4835213,,1980.1990.2000.2010.2020;Bruno & Marrone,15055,110028416,1980.1990.2000.2010.2020;Milionário & José Rico,1459493,,1980.1990.2000.2010.2020;Maria Cecília & Rodolfo,1264080,337210130,2000.2010.2020;Dave Maclean,1562051,,1980.1990.2000.2010.2020;Juliano Cezar,115954,,1980.1990.2000.2010.2020;Zezé Di Camargo,883367,,1980.1990.2000.2010.2020;Henrique & Juliano,4876653,589477027,2010.2020;Yasmin Santos,13515845,,2010.2020;Flay,4450323,,2010.2020;Fernando & Sorocaba,1264687,,2000.2010.2020
pagode|Zeca Pagodinho,188053,,1980.1990.2000.2010.2020;Exaltasamba,243657,,1980.1990.2000.2010.2020
brrock|Legião Urbana,15810,,1980.1990.2000.2010.2020;Titãs,17005,,1980.1990.2000.2010.2020;Os Paralamas do Sucesso,16230,,1980.1990.2000.2010.2020;Merlin,74918442,,1990.2000.2010.2020;Barão Vermelho,13946,208022832,1980.1990.2000.2010.2020;Milton Guedes,495843,,1980.1990.2000.2010.2020;Pouca Vogal,1264090,,2000.2010.2020;The Baggios,4684456,,2000.2010.2020;Maria Bacana,14221261,,1990.2000.2010.2020
clube|Milton Nascimento,4720,,1970.1980.1990.2000.2010.2020;Lô Borges,188390,,1970.1980.1990.2000.2010.2020;Beto Guedes,242661,,1970.1980.1990.2000.2010.2020
brjazz|Hermeto Pascoal,207224,,1970.1980.1990.2000.2010.2020;Egberto Gismonti,14649,,1970.1980.1990.2000.2010.2020
tecnobrega|Gang Do Eletro,1620513,,2000.2010.2020;Banda Uó,4087043,,2010.2020;Zaynara,123326172,1563707585,2010.2020
tango|Carlos Gardel,4077,,;Aníbal Troilo,15559,131977653,;Osvaldo Pugliese,100076,,;Astor Piazzolla,2899,222560,;Juan D'Arienzo,98088,,;Carlos Di Sarli,101529,,;Alfredo Le Pera,3801171,,;Enrique Cadicamo,1562206,,;Rodolfo Biagi,88327,,;Horacio Salgan,195699,1504105,;Edgardo Donato,196456,,;Agustín Magaldi,356282,,;Julio De Caro,196455,,;Gerardo Gandini,103359,,;Horacio Ferrer,3018131,,;Eladia Blazquez,243520,,;Eduardo Arolas,1289710,,;Roberto Firpo,88350,,;Leopoldo Federico,117114,,;Osvaldo Fresedo,104735,,;Homero Manzi,3437271,,;Miguel Calo,241732,,;Juan de Dios Filiberto,3003071,869655,;Juan Carlos Cobian,1617566,,;Rosita Quiroga,273194,,;Atilio Stampone,144271,,;Carlos Acuna,1024865,,;Vicente Greco,1289708,,;Lucio Demare,103720,,;Pedro Laurenz,88337,,
cumbiavillera|Damas Gratis,304435,,2000.2010.2020;Pibes Chorros,817739,,2000.2010.2020;Yerba Brava,379852,,1990.2000.2010.2020;Flor De Piedra,4318679,,1990.2000.2010.2020;Mala Fama,303047,213140636,1990.2000.2010.2020;Meta Guacha,821206,,1990.2000.2010.2020;Ilan Amores,12842953,1260974024,2010.2020
chamame|Transito Cocomarola,361663,,;Raul Barboza,101495,,;Chango Spasiuk,102721,25517520,;Alejandro Brittes,5207799,,;Cuarteto Santa Ana,458269,,;Rubén Miño,4197035,,;Blasito Martínez Riera,9555502,,;Blas Martínez Riera Grupo,5296076,,;Litoral mitá,89412772,,;Gregorio de la Vega,5531084,250022641,;Carlos Infante,102273,6141763,
argtrap|DUKI,4902904,408527217,2010.2020;Bizarrap,12487862,1239658213,2010.2020;Nicki Nicole,13299379,,2010.2020;KHEA,13028375,1271869902,2010.2020;Paulo Londra,12637039,1275513130,2010.2020;Maria Becerra,14343187,395643318,2010.2020;Tiago PZK,49364062,1418625625,2010.2020;CA7RIEL & Paco Amoroso,249999492,,2010.2020;YSY A,12991285,1270499144,2010.2020;C.R.O,13571283,1399146439,2010.2020;Big One,56903,184580107,2010.2020;Zaramay,12324494,,2010.2020;Midel,13024465,,2010.2020;Lil Troca,51470892,,2010.2020;Bhavi,13529333,,2010.2020
chilepop|Los Jaivas,245228,,1970.1980.1990.2000.2010.2020;Mon Laferte,5284515,,1970.1980.1990.2000.2010.2020
reggaetoncol|Legarda,10272878,,2010
salsave|Dimension Latina,96623,,1970.1980.1990.2000.2010.2020;Billo's Caracas Boys,98279,,1970.1980.1990.2000.2010.2020;Canelita Medina,1301687,,1970.1980.1990.2000.2010.2020;Dimension Latina,96623,,1970.1980.1990.2000.2010.2020;Servando & Florentino,1256498,,1990.2000.2010.2020;Trina Medina,4749664,,1990.2000.2010.2020;Oscarcito,463689,,1990.2000.2010.2020;Salserín,1256499,,1990.2000.2010.2020;José Alberto Mugrabi,9965740,,1970.1980.1990.2000.2010.2020
nghighlife|Rex Lawson,1267947,,;Oliver De Coque,1403651,,;Fela Kuti,9440,55088,;Victor Uwaifo,607345,,;Ayinde Bakare,575561,,;Sonny Okosun,128013,,;Dele Ojo,575581,,;Theresa Onuorah,7588686,,;Umu Obiligbo,14755151,,;Emma Ogosi,1213943,,;Chief Udoh Essiet,1430281,,
alte|Tems,13905711,,2010.2020;Ayra Starr,110616822,1536429348,2010.2020
afrohouse|Black Coffee,314870,,2000.2010.2020;Culoe De Song,320416,,2000.2010.2020;Da Capo,85267,,2000.2010.2020;Pritish S,94204372,1512613636,2020
gengetone|Ethic Entertainment,67241482,,2010.2020;Boondocks Gang,68770162,,2010.2020
singeli|Bamba Pana,50198092,,2010.2020
soukous|Kanda Bongo Man,84383,,1980.1990.2000.2010.2020;Pépé Kallé,10622,,1990.2000.2010.2020;Koffi Olomidé,84324,,1980.1990.2000.2010.2020;Abeti Masikini,457025,,1980.1990.2000.2010.2020;Sam Mangwana,9649,,1980.1990.2000.2010.2020;Tabu Ley Rochereau,103702,,1980.1990.2000.2010.2020;Ferre Gola,400124,,1990.2000.2010.2020;Madilu System,55416,,1980.1990.2000.2010.2020;Diblo Dibala,84391,,1980.1990.2000.2010.2020;Awilo Longomba,456282,,1980.1990.2000.2010.2020;Docteur Nico,84417,,1980.1990.2000.2010.2020;Wenge Musica,84330,,1980.1990.2000.2010.2020;Malage De Lugendo,84368,,1980.1990.2000.2010.2020;Lokassa Ya Mbongo,84381,,1980.1990.2000.2010.2020;Orchestre Afrisa International,11499628,,1980.1990.2000.2010.2020
ethpop|Aster Aweke,84315,,1990.2000.2010.2020;Teddy Afro,4400186,,1990.2000.2010.2020;Gigi,173711,,1990.2000.2010.2020;Tamrat Desta,5310163,,2000.2010.2020
senhiphop|Positive Black Soul,67520,,1980.1990.2000.2010.2020;Didier Awadi,83899,,1980.1990.2000.2010.2020
mandinggriot|Salif Keita,1399,,;Kandia Kouyaté,55413,,;Bassekou Kouyate,398173,,
reggaeci|Alpha Blondy,714,,1980.1990.2000.2010.2020;Tiken Jah Fakoly,430,,1980.1990.2000.2010.2020;Ismaël Isaac,55407,,1980.1990.2000.2010.2020
chaabima|Daoudia,1613725,,1970.1980.1990.2000.2010.2020;Mohamed Rouicha,2301581,,1970.1980.1990.2000.2010.2020;Fatna Bent L'Houcine,4571753,,1970.1980.1990.2000.2010.2020;Haja hamounia,183878557,,1970.1980.1990.2000.2010.2020;Noujoum Bourgogne,10211072,,1980.1990.2000.2010.2020
kizomba|Eduardo Paim,1654693,,1980.1990.2000.2010.2020;Anselmo Ralph,1271439,,1980.1990.2000.2010.2020;C4 Pedro,4243694,,1980.1990.2000.2010.2020;Celma Ribas,509079,377375845,2000.2010.2020;Yola Araujo,3130341,,1990.2000.2010.2020;PUTO PORTUGUES,253646,,2000.2010.2020;Chelsy Shantel,802676,268363143,2000.2010.2020
funana|Bulimundo,5185888,,1970.1980.1990.2000.2010.2020;Ferro Gaita,56251,,1990.2000.2010.2020;Finaçon,359402,,1970.1980.1990.2000.2010.2020
burgerhl|George Darko,4151014,,1980.1990.2000.2010.2020;Charles Amoah,10767682,,1980.1990.2000.2010.2020;Pat Thomas,300491,,1980.1990.2000.2010.2020
ozelectro|The Avalanches,2748,27524431,2000.2010.2020;Cut Copy,10848,,2000.2010.2020;Flume,1164295,,2000.2010.2020;Electric Fields,651389,385064587,2010.2020;Pnau,152789,5555346,2000.2010.2020
wellington|The Black Seeds,15962,,1990.2000.2010.2020;Mt Eden,4846010,,2000.2010.2020
albanianhiphop|The King,210963,,
zamba|Carlos Infante,102273,6141763,
cuarteto|La Mona Jimenez,65646,,;Kapanga,11074,,;Chebere,101550,,;Fabian Show,137617132,,;Banda XXI,347202,,;Los Reyes del Cuarteto,1200489,,
plunderphonics|Pogo,464185,215124992,;Carl Stone,1282630,,;4649nadeshiko,169441107,,;Dealers of God,119181162,,
australianhiphop|Hilltop Hoods,5462,83106206,1990.2000.2010.2020;Bliss N Eso,154568,,2000.2010.2020;Illy,272575,258581589,2000.2010.2020;Kerser,4434652,,2000.2010.2020;Drapht,154567,178155729,1990.2000.2010.2020;Chillinit,45419902,1379952484,2010.2020;Downsyde,323883,,1990.2000.2010.2020;Bias B,154581,,1990.2000.2010.2020;DJ Damage,13489,,1990.2000.2010.2020;Dazastah,4700990,,1990.2000.2010.2020;Optamus,5810999,,1990.2000.2010.2020;Vents,154577,,2000.2010.2020;Huskii,5352448,447159323,2010.2020;JK-47,4905781,,2010.2020;Def Wish Cast,1282469,,1980.1990.2000.2010.2020;The Herd,175291,,2000.2010.2020
deepfunk|Kylie Auldist,336487,,;Third Coast Kings,369238,,;The Transatlantics,553472,,
australianindieroc|Peach Fur,8909246,,
balkanfolkmusic|Haris Dzinovic,414575,262425543,;Zaim Imamović,4125324,,;Snezana Djurisic,1385813,,;Rizo Hamidovic,2524891,,;Ilija Ampevski,356868,,
frevo|Moraes Moreira,100769,,;EDDIE,16956,,;Alcymar Monteiro,281607,,;Capiba,3423171,,;Claudionor Germano,5521941,,
baiao|Luiz Gonzaga,54185,,;Dominguinhos,13682,,;Jackson do Pandeiro,92620,,;Joao do Vale,1365974,,;Joao Bà,4209341,,;Pinto do Acordeon,5309788,,
maracatu|Academia da Berlinda,6155102,,
brega|Nelson Ned,102712,,;Amado Batista,15032,74880083,;Reginaldo Rossi,240948,,;Priscila Senna,12759119,,;Manoel Gomes,5840132,,;Banda Calypso,16590,,;Rei da Cacimbinha,7541744,,;Altemar Dutra,121897,,;Paulo Sergio,241207,,;Gilliard,4254673,,;Roberto Muller,1562941,,;Abilio Farias,1504075,,;Adelino Nascimento,1402559,,;Barros De Alencar,1402557,,;Carlos Alexandre,3432561,,;Cesar Sampaio,4781228,,;Evaldo Braga,14302,,;Frankito Lopes,122986,,;Mauricio Reis,5623969,,;Orlando Dias,1480442,,;Silvinho,5841665,,;Tony Damito,1504070,,;Barto Galeno,242618,,;Raphaela Santos,13121157,,
carimbo|Dona Onete,4741065,,;Pinduca,1524060,151113831,;Academia da Berlinda,6155102,,
sambareggae|Banda Didá,4254657,472145139,1990.2000.2010.2020
sambarock|Jorge Ben Jor,4917,274604393,1960.1970.1980.1990.2000.2010.2020;Paula Lima,183770,,1990.2000.2010.2020;Trio Mocoto,192344,,1960.1970.1980.1990.2000.2010.2020;Os Originais Do Samba,369185,,1960.1970.1980.1990.2000.2010.2020;Bedeu,5414365,,1960.1970.1980.1990.2000.2010.2020;Bebeto,183771,,1960.1970.1980.1990.2000.2010.2020;Marco Mattoli,3642681,,1980.1990.2000.2010.2020;Hareton Salvanini,6697567,,1970.1980.1990.2000;Ultramen,16902,,1990.2000.2010.2020;Tony Hits,150462282,,1970.1980.1990.2000.2010.2020;Dhema,1528891,,1970.1980.1990.2000.2010.2020;Tonho Crocco,4272788,,1990.2000.2010.2020
funkmelody|Mc Koringa,1373374,,1990.2000.2010.2020;MC Leozinho,241813,,1990.2000.2010.2020
funkostentacao|Mc Lon,4811156,,2000.2010.2020;Mc Pikachu,7122755,,2010.2020;MC Primo,4116611,,2000.2010.2020;ZAAC,8403196,,2010.2020
braziliangauchomus|Renato Borghetti,115982,60832562,;Vitor Ramil,1383442,,;Telmo de Lima Freitas,3343501,,;Berenice Azambuja,4884259,,;Mano Lima,4538903,,;Baitaca,4516224,,;Chiquito & Bordoneio,1414559,,;César Oliveira & Rogério Melo,1430482,,;Eco do Minuano & Bonitinho,9179096,,;Garotos de Ouro,1261649,,;Os Fagundes,5431390,,;Os Mirins,5794371,,;Os Serranos,156375,,;Os Monarcas,1430481,,;César Passarinho,4397717,,;Edson Dutra,4901110,,;Ernesto Fagundes,4125916,,;Gildo De Freitas,1592531,,;Joca Martins,4735587,,;João de Almeida Neto,4538900,,;Leopoldo Rassier,5337641,,;Mario Barbara,3427141,,;Neto Fagundes,4125918,,;Pedro Ortaça,4735619,,;Rui Biriva,4125920,,;Valdomiro Maicá,5337646,,;Wilson Paim,4706566,,;Marco Aurelio Vasconcellos,4446593,,
sambajazz|Astrud Gilberto,1293,117128,;Manfredo Fest,198476,,;Rio 65 Trio,186417,,
arrocha|Gusttavo Lima,1541592,444579807,;Cristiano Araújo,1702206,470516194,;Priscila Senna,12759119,,;Flay,4450323,,;Pablo,5859499,,;Tayrone,8891108,,;Asas Livres,5042307,,
pagodebaiano|É O Tchan,167531,14779934,1990.2000.2010.2020;Terra Samba,134109,,1990.2000.2010.2020;Harmonia Do Samba,211084,151002990,1990.2000.2010.2020;Psirico,1116539,163342578,2000.2010.2020;Parangolé,101813,413559775,1990.2000.2010.2020
sambaenredo|Eliana de Lima,3566191,,;Mc Bola,4477462,,
sambaderoda|Dona Edith Do Prato,1295240,,
brazilianbass|Alok,1429841,324709167,2010.2020;Ezequiel Medeiros,217473055,1692030461,2010.2020;Athostvz,204553407,,2010.2020
bregafunk|Bonde das Maravilhas,4730344,643574454,2020;Anderson Neiff,95529622,1514803446,2020
brazilianhiphop|L7NNON,45663272,1383158892,
bregapop|Francis Dalva,4917977,663518804,1990.2000.2010.2020;Wanderley Andrade,100841,,1990.2000.2010.2020
jovemguarda|Deny E Dino,12272588,,;Os Iguais,9185884,,
sertanejouniversit|Michel Teló,379486,315793976,;Naiara Azevedo,4986093,,;João Bosco & Vinícius,464904,421403925,;Raffael Machado,5042282,,;Paula Mattos,4664074,,;Munhoz & Mariano,1384388,,;Bruninho & Davi,4596930,,;Henrique & Diego,3029951,450106564,;Leandro & Romário,14212439,,;Kadu Ferraz,4547278,,;Mário Júnior,4834996,,;Don & Juan,143020,,
forropedeserra|Circulado De Fulo,1504055,,;Trio Virgulino,156392,,
gauchorock|Nico Nicolaiewsky,1335061,,;Superguidis,5352058,,;Bandaliera,14478001,,;Video Hits,533412,,;Vera Loca,5429091,,
canadianhiphop|KILLY,85874,,;Smoke Dawg,1280493,,;Sweatshop Union,6080,,;Big lean,1393679,,;Jimmy Prime,9404568,,;Yung Tory,11718833,,;Get Loose Crew,252863402,,
chileancumbia|Leo Rey,1411587,,;Alexitico,259811211,,;Noche de Brujas,1267357,,
cpop|BOY STORY,13134201,1274786124,;Yanzi Sun,5463686,,;WayV,14106799,1449462311,;TEN,180402267,,;SNH48,11442584,1170352290,;F4,131257,137635396,;Fahrenheit,88596,,;Zhou Shen,81994172,1154054707,;Penny Tai,272721,,;Lollipop F,1447668,,;NINE PERCENT,54063402,,;TPE48,373851491,,;SHY48,13175295,,;Next,12053,,;Weather Girls,56129,,;INTO1,143406832,,;Sweety,1082459,,;Jefferson Qian,73297492,,;Frances & Aiko,357603182,,;Teens in Times,161528052,,;JPM,1420594,,;Grasshopper,134096,,;Tan Jing,170548,,;1931,55559472,,;Ji Minjia,338543261,,;Ring,276824,,;CIIU,320328951,,;Chinese American Bear,66300632,1465142103,;Panda Boys,1056356,,
porro|Pastor Lopez,16331,,;Pacho Galán,1438362,,
musicapopularcolom|Yeison Jimenez,8642854,957975178,;Darío Gómez,1220662,,
trova2|Compay Segundo,809,763444,;Maria Teresa Vera,250506,,;Ñico Saquito,115835,777652,;Enrique Gonzalez,1278047,,;Dúo Karma,348922,,
trance|Markus Schulz,6234,43419072,1990.2000.2010.2020;Groove Coverage,139,7669989,1990.2000.2010.2020;Sven Väth,6567,,1980.1990.2000.2010.2020;Cosmic Gate,3712,15029635,1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;E Nomine,5699,,1990.2000.2010.2020;Blank & Jones,3717,5353342,1990.2000.2010.2020;DJ Quicksilver,3067,,1990.2000.2010.2020;Tomcraft,8222,14390056,1990.2000.2010.2020;Jam & Spoon,137,13432262,1990.2000.2010.2020;X-Perience,3642,,1990.2000.2010.2020;Dance 2 Trance,174294,,1990.2000.2010.2020;Zhi-Vago,15935,,1990.2000.2010.2020;Alex M.O.R.P.H.,132583,145747170,1990.2000.2010.2020;Paffendorf,142,,1990.2000.2010.2020;Ronski Speed,13251,44162464,1990.2000.2010.2020;Cosmic Baby,16683,,1980.1990.2000.2010.2020;Matthias Menck,4457374,,1980.1990.2000.2010.2020;Torsten Stenzel,4485890,,1990.2000.2010.2020;Energy 52,3068,,1990.2000.2010.2020;Nalin & Kane,5617,,1990.2000.2010.2020;Mijk van Dijk,131011,,1990.2000.2010.2020;DJ Sakin,130669,,1990.2000.2010.2020;Nic Chagall,436098,,1990.2000.2010.2020;Kyau & Albert,6536,,1990.2000.2010.2020;DuMonde,7943,,1990.2000.2010.2020;Marc Et Claude,451071,,1990.2000.2010.2020;Commander Tom,165615,,1980.1990.2000.2010.2020;Mike Koglin,246116,,2010.2020;Siria,6651,,2000.2010.2020
folkmetal|Arkona,122901,,2000.2010.2020;Orphaned Land,3078,18243552,1990.2000.2010.2020;In Extremo,4201,13081290,1990.2000.2010.2020;Equilibrium,113493,,2000.2010.2020;Alestorm,125436,272280214,2000.2010.2020;Falkenbach,107118,,1990.2000.2010.2020;Suidakra,161189,,1990.2000.2010.2020;Midnattsol,98276,47458962,2000.2010.2020;Finsterforst,470575,,2000.2010.2020;Lyriel,369724,,2000.2010.2020;Black Messiah,556374,,1990.2000.2010.2020;Empyrium,10445,,1990.2000.2010.2020;Orden Ogan,179904,271815617,1990.2000.2010.2020;Feuerschwanz,327953,211261102,2000.2010.2020;Kauan,283715,,2000.2010.2020;Adorned Brood,132659,,1990.2000.2010.2020;ALKONOST,1147970,283744195,1990.2000.2010.2020;Khalas,309776,,1990.2000.2010.2020;Storm Seeker,10201188,,2010.2020;Fjoergyn,415063,,2000.2010.2020;Thanateros,332663,,1990.2000.2010.2020;Satarial,4487313,,1990.2000.2010.2020;Svartby,1653660,504566586,2000.2010.2020;NORTHERN OAK,1147974,,2000.2010.2020;Anabioz,6701227,,2000.2010.2020;Grai,4045336,569705781,2000.2010.2020;Pagan Reign,6515091,,1990.2000.2010.2020;Master of Persia,168102697,1621111949,2000.2010.2020;Bosparans Fall,172924887,,2020
neuedeutscheharte|Rammstein,464,408932,1990.2000.2010.2020;Christoph Schneider,5175696,,1990.2000.2010.2020;OOMPH!,7957,19608482,1990.2000.2010.2020;Eisbrecher,5579,120379659,2000.2010.2020;Lindemann,4770475,19561015,2010.2020;Unheilig,8055,,2000.2010.2020;Megaherz,7658,,1990.2000.2010.2020;Tanzwut,8171,14649909,1990.2000.2010.2020;ASP,9586050,,1990.2000.2010.2020;Knorkator,7097,84630084,1990.2000.2010.2020;Stahlmann,339660,334713823,2000.2010.2020;Hämatom,393876,154066010,2000.2010.2020;Ost+Front,3649311,,2000.2010.2020;Janus,10689,,1990.2000.2010.2020;Heldmaschine,4852590,,2010.2020;Maerzfeld,1666096,,2000.2010.2020;TREIBHAUS,112348,,2000.2010.2020;Böse Fuchs,175195257,1632652617,2010.2020;[DIE!],132576,,1990.2000.2010.2020;Schweisser,151583,,1990.2000.2010.2020
hardcore|Marc Acardipane,4457343,,1980.1990.2000.2010.2020;Cobra Killer,6857,,1990.2000.2010.2020;Patric Catani,63314,,1990.2000.2010.2020
minnesang|Ioculatores,2192341,,;Benno Bulitta,4526981,611190960,
breakcore|Christoph De Babalon,1184076,,1990.2000.2010.2020;Goreshit,50223522,1428680412,2000.2010.2020
minimaltechno|Jeff Mills,8290,,1990.2000.2010.2020;Boris Brejcha,133863,202970860,2000.2010.2020;Ricardo Villalobos,13763,,1990.2000.2010.2020;Jan Jelinek,178412,4210767,1990.2000.2010.2020;Stephan Bodzin,15417,110835036,1990.2000.2010.2020;Basic Channel,180051,,1990.2000.2010.2020;Thomas Brinkmann,63421,,1990.2000.2010.2020;Kollektiv Turmstrasse,179328,,1990.2000.2010.2020;Marek Hemmann,277650,,1990.2000.2010.2020;Steve Bug,250522,,2010.2020;Kate Simko,63772,,2000.2010.2020
hardtrance|Brooklyn Bounce,8373,,1990.2000.2010.2020;Hardfloor,10152,,1990.2000.2010.2020;Scot Project,189425,,1990.2000.2010.2020;Bassraiders,4065044,,2000.2010.2020
electroindustrial|Skinny Puppy,1996,,1980.1990.2000.2010.2020;Front Line Assembly,8085,6516319,1980.1990.2000.2010.2020;Funker Vogt,8044,,1990.2000.2010.2020;Diary of Dreams,4744,58239987,1980.1990.2000.2010.2020;:wumpscut:,871,,1990.2000.2010.2020;Suicide Commando,8067,21327758,1980.1990.2000.2010.2020;Project Pitchfork,5594,,1980.1990.2000.2010.2020;Tyske Ludder,398077,,1980.1990.2000.2010.2020;In Strict Confidence,8068,56091819,1980.1990.2000.2010.2020;Agonoize,13315,,2000.2010.2020;Abortive Gasp,287582741,,1980.1990.2000.2010.2020;Bruno Kramm,4620028,211825977,1980.1990.2000.2010.2020;Grausame Töchter,776925,,2000.2010.2020;Sara Noxx,176740,,1990.2000.2010.2020;KiEw,6132,,1990.2000.2010.2020;NUMB.,277868,,1980.1990.2000.2010.2020;Zombie Girl,1262159,138091791,2000.2010.2020;Unit:187,826052,,1990.2000.2010.2020;Virtual Embrace,1301873,,2000.2010.2020
digitalhardcore|Cobra Killer,6857,,1990.2000.2010.2020;Carl Crack,4338119,,1990.2000.2010.2020
aggrotech|Centhron,319836,168612083,2000.2010.2020;Erk Aicrag,4611176,,1990.2000.2010.2020;Nachtmahr,354627,,1990.2000.2010.2020
handsup|Jan Wayne,150,,2000.2010.2020;Rob Mayth,770,77881797,2000.2010.2020;Flashrider,134028,,2000.2010.2020;Bangbros,14251,,2000.2010.2020;Axel Konrad,4408495,,2000.2010.2020;Verano,559767,60232252,2000.2010.2020
berlinschoolofelec|Ramp,12355,,1990.2000.2010.2020
germanrock|Fehlfarben,67148,,1970.1980.1990.2000.2010.2020;Geier Sturzflug,16591,42273445,1970.1980.1990.2000.2010.2020;Trümmer,3536441,758293884,2010.2020;Goitzsche Front,9145008,1053407490,2000.2010.2020;Willkuer,120482742,,2000.2010.2020;ErnstFall,58853712,,2000.2010.2020;Die Crackers,1016142,,1970.1980.1990.2000.2010.2020;Fahrlässig,252522,,2000.2010.2020
medievalfolkrock|Schandmaul,8852,41617793,1990.2000.2010.2020;Cultus Ferox,4319461,,2000.2010.2020;Fuchsteufelswild,5930049,886987538,2010.2020;Draco Faucium,121454412,,2010.2020
neuedeutschetodesk|Sopor Aeternus & The Ensemble of Shadows,2976,,;Das Ich,4751,,;Goethes Erben,7083455,,;Endraum,205815,,;Relatives Menschsein,328964,,
germanpunk|Terrorgruppe,66157,,1990.2000.2010.2020;Dritte Wahl,8914,,1980.1990.2000.2010.2020;Feine Sahne Fischfilet,4033296,566587098,2000.2010.2020;Broilers,14771,,1990.2000.2010.2020;Drei Flaschen,3609741,,1990.2000.2010.2020;HASS,331719,,1970.1980.1990.2000.2010.2020;Toxoplasma,277050,,1980.1990.2000.2010.2020;Normahl,331963,,1970.1980.1990.2000.2010.2020;The Bottrops,275387,,2000.2010.2020;Muff Potter,80537,,1990.2000.2010.2020;OHL,97126,,1980.1990.2000.2010.2020;Popperklopper,332115,,1980.1990.2000.2010.2020;The Idiots,1180213,,1970.1980.1990.2000.2010.2020;Kotzreiz,471337,,2000.2010.2020;Milliarden,7634286,974759885,2010.2020;Eisenpimmel,286607,,1990.2000.2010.2020;Canalterror,332577,,1980.1990.2000.2010.2020;Der Fluch,1262409,,1980.1990.2000.2010.2020;Dödelhaie,274422,,1980.1990.2000.2010.2020;Freibeuter AG,252524,,2000.2010.2020;Tut Das Not,252506,,1990.2000.2010.2020;Knochenfabrik,277444,,1990.2000.2010.2020;Outsiders Joy,331972,,1990.2000.2010.2020;Schweisser,151583,,1980.1990.2000.2010.2020;Alarmsignal,252514,,2000.2010.2020;ABFUKK,1655952,,2000.2010.2020;Fucking Angry,153509102,1620400486,2010.2020;Pestpocken,334932,,1990.2000.2010.2020;Chefdenker,334881,,2000.2010.2020;Fahnenflucht,276899,,1990.2000.2010.2020
hardtechno|Nicolas Julian,62323732,,;Cannibal Cooking Club,180595,281084558,
volkstumlichemusik|Die Amigos,132603,1471307561,1970.1980.1990.2000.2010.2020;Henry Arland,110565,14452550,1970.1980.1990.2000.2010.2020;Edith Prock,146642,,1970.1980.1990.2000.2010.2020;De Randfichten,181477,,1990.2000.2010.2020;Astrid Harzbecker,110648,,1980.1990.2000.2010.2020;Sepp Viellechner,380275,,1970.1980.1990.2000.2010.2020;Die Bergkameraden,291973,,2000.2010.2020;Die Bayrische 7,272843,,1980.1990.2000.2010.2020
darkrock|Lord Of The Lost,309541,327165319,;Flowing Tears,13755,41977059,;Reflexion,178458,,;ShamRain,10432,,;Enemy Inside,3232291,,;Evereve,65426,,;Unzucht,471398,,;Darkhaus,5306068,,;Vlad in Tears,179597,,;erdLing,7173478,,;Schöngeist,1616074,,;My Favorite Scar,370980,,;GGGOLDDD,148672632,,;Secret Discovery,447764,,;Icon & The Black Roses,168754,,;The Eternal,112876,,;Fallen Angel's Symphony,206109547,,;Felsenreich,371537,,;Golden Apes,367355,,;Havayoth,68787932,,;Soon,146650,,;My Insanity,56167,,;Roterfeld,1674488,,;The Abbey,652260,938182846,;Satyrian,1096971,,;Anna Lux,14225699,,;Beyond the Void,11699545,,;Masters of Dark Fire,372056,,;Mainpoint,278720,,;Mystigma,100655,,
bubblegumdance|Cartoons,7106,74168662,1990.2000;Daze,64585952,1122227072,1990.2000.2010.2020;Hit'n'Hide,6935367,,1990.2000.2010.2020
algerianhiphop|Enima,10988666,1152705939,2010.2020
techhouse|Hex Hector,1265278,,1990.2000.2010.2020;Albert Neve,2669041,,2000.2010.2020;Dennis Cruz,4571706,165062758,2000.2010.2020;Marcelo Demarco,605633,,1990.2000.2010.2020;An Der Beat,114496,,1990.2000.2010.2020
sevillanas|Chiquetete,77420,28177750,;Cantores de Hispalis,149589,,;Los del Guadalquivir,153519,,
balearicbeat|César de Melero,3767371,,1980.1990.2000.2010.2020
copla|Martirio,250899,,;Clara Montes,78904,14626825,;Gracia De Triana,80813,,;Carmen Jara,1295994,,;Manuel Gordillo,5495897,,;Carmen Florido,348259,,;La Tania,269472502,,
makina|Pastis & Buenri,3753801,,1990.2000.2010.2020;Xavi Metralla,253820,,1990.2000.2010.2020;Newton,6438,,1990.2000.2010.2020;Gerard Requena,361388,,1990.2000.2010.2020;Ex-3,6192912,,1990.2000.2010.2020
novacanco|Joan Manuel Serrat,3289,6604936,;Maria Del Mar Bonet,77943,,;Raimon,116111,,;Jordi Sabatés,94771,,;Pere Figueres,1290112,,
catalanrock|Munlogs,100664,,
spanishhiphop|Kidd Keo,11237527,1167312936,;MVRK,7378270,,;995,4937748,,;JC Reyes,12488196,,;El Jincho,12800291,,;Skinny Flex,59356462,1451101059,;Ricky Hombre Libre,10216842,,
flamencorock|Smash,79351,,;El Barrio,4471,,;Goma,266479,,;Fernando Caro,812888,397713412,
spanishrock|Paco Seren,8560326,,
cancionmelodica|José Velez,101648,,;García Guirao,343061,,
basquerock|Ruper Ordorika,94757,,
humppa|Eläkeläiset,3544,47362187,;Antero Raimo & Ovet,4545633,,;Humppa-Veikot,4378113,,
rautalanka|Viikate,186150,134743740,;Agents,242219,63779226,;The Sounds,88591152,,;The Boys,183230,,;The Quiets,266070,,;The Esquires,172631,,;The Scaffolds,1492352,,;The Avengers,207179,,;The Mustangs,81314,,;The Youngers,1138035,,
blackgaze|Amesoeurs,209990,,2000.2010.2020;Gates Of Bethulia,371524611,1874890516,2020
frenchopera|Georges Bizet,8762,,
frenchcore|Radium,57582,,1990.2000.2010.2020
zeuhl|Magma,11111,,1970.1980.1990.2000.2010.2020;Christian Vander,56224,,1970.1980.1990.2000.2010.2020;Stella Vander,56071,158326893,1970.1980.1990.2000.2010.2020;Dun,355682,,1970.1980.1990.2000.2010.2020;Aluk Todolo,361544,,2000.2010.2020;Yochk'o Seffer,55193,,1970.1980.1990.2000.2010.2020;Bernard Paganotti,370313,,1970.1980.1990.2000.2010.2020
nouvellechanson|Zaho de Sagazan,112645512,1539232146,;Feu! Chatterton,5623138,876503395,;Tibz,5645111,975894127,;Vendeurs d'enclumes,202755,,;Batlik,17150,,
frenchrock|Téléphone,1029,,;Louise Attaque,633,6150975,;Saez,463,209884462,;Mademoiselle K,281500,,;Luke,842,53092268,;Dolly,1749,14763390,;Eric John Kaiser,256233,203059195,;Gill DOUGHERTY,391312251,,;Valentin Marceau,3217061,,;Kebous,270414,,;Claude Puterflam,1217606,,;Pascal Mono,88395,,
rockidentitairefra|In Memoriam,3057621,,;Brixia,78727092,,;Vae Victis,1389773,,
popurbaine|Aya Nakamura,8909272,1042004371,;Ninho,5542343,320366644,;Wejdene,80681022,1490478770,;Imen Es,49569672,1420761903,;Nej,9687690,678132142,;Lynda,13330,1458545085,;Naps,4842061,132720094,;Eva,53345732,754415310,;Lyna Mahyem,7995536,,;Oria,266429332,1743376526,
greekrock|Vasilis Papakonstadinou,215315,63690102,
greekhiphop|Bloody Hawk,12580230,1246126096,;Dani Gambino,56425182,,;Lektikos Epexergastis,88164112,,
neokyma|Kostas Chatzis,112264,270669503,1960.1970.1980.1990.2000.2010.2020;Rena Koumioti,583701,,1960.1970.1980.1990.2000;Linos Kokotos,4517134,,1960.1970.1980.1990.2000.2010.2020;Popi Asteriadi,584109,,1960.1970.1980.1990.2000.2010.2020
nisiotika|Giannis Parios,374993,,;Giorgos Konitopoulos,584897,,;Stella Konitopoulou,70117,,;Nikos Nomikos,241449,808240609,;Paris Diamantopoulos,199875097,1525596978,
puntarock|Banda Blanca,333698,,1970.1980.1990.2000.2010.2020
twoubadou|Manno Charlemagne,862957,,;Emeline Michel,12605,,;Ansy Derose,9731792,,
campursari|Didi Kempot,243341,,;Sundari Soekotjo,2407701,160200160,;Sindy Purbawati,49053761,,
popkreatif|Wijaya 80,277544701,,
koplo|Aftershine,5501950,,;Arlida Putri,13105751,,;Yeni Inka,86778432,1580343671,;Vita Alvia,9985584,1091307613,;Feel Koplo,106819072,,
celticmetal|Mael Mórdha,1240815,,1990.2000.2010.2020;Geasa,3793,,1990.2000.2010.2020
seannossinging|Joe Heaney,108476,78444582,;Caitlín Maude,357650,,;Séamus Begley,1851351,,;Iarla Ó Lionáird,211033,,;Sean Garvey,5040658,,;Treasa Ni Mhiollain,175999,1496574482,;Brian O'Rourke,1198728,,;Celia Ní Fhátharta,4450644,306727757,;Noeleen Ní Cholla,160317992,1609713344,;Maire Aine Ni Dhonnchadha,7060547,,;Síle Ní Fhlaithearta,5756714,,;Eilís Ní Shúilleabháin,159966812,,
countryandirish|Derek Ryan,1200846,,;Larry Cunningham,191308,,;Declan Nerney,4096410,,;Mike Denver,985513,,;John Hogan,1038777,,
psychedelictrance|The Infinity Project,463054,110909583,1990.2000.2010.2020;Vibe Tribe,177162,,2000.2010.2020
israelihiphop|וייב איש,86679682,1500177494,;Shekel,1243855,,;Produx,1527590,,;הלם תרבות,44001652,1454117035,
bhajan|Hemlata,368057,,;Hirabai Barodekar,121102,,;Akbar Khan,4615984,,;Amrik Singh Arora,1056141,,;Vishnu Mishra,5349302,,;My Geet AI Beats,285144281,1772169946,;Maaruti Mohataa,175215467,,
khyal|Hirabai Barodekar,121102,,;Kesarbai Kerkar,106373,,
christiancountrymu|Marty Raybon,249256,,;The Chuck Wagon Gang,551746,,;Norlins,4232139,,;Rody Za Lien Sing,14012383,,;Mary Vaiphei,113979632,,;Nengboi Mate,424127031,,;Esther Sitlhou,340943181,,;Pensy B Lalthangliani,139155952,,;Lhingneichong Haokip,255176352,,;Bethsy Lalrinsangi,136630082,,;T. Pumkhothang,102630052,1525859704,
desihiphop|Fateh,1605890,,2000.2010.2020;Krsna,5283224,,2000.2010.2020
indianrock|Euphoria,3511,,1980.1990.2000.2010.2020
iranianpop|Mehdi Yarrahi,5294619,728171308,;Sohrab Pakzad,5303930,730697470,;Reza Bahram,53548222,,
eurobeat|Dave Rodgers,8160,,1980.1990.2000.2010.2020;Ken Laszlo,82998,,1980.1990.2000.2010.2020;Radiorama,83036,,1980.1990.2000.2010.2020;Bratt Sinclaire,56308112,,1980.1990.2000.2010.2020;Elena Ferretti,15305591,,1980.1990.2000.2010.2020;King Kong & D'Jungle Girls,269537,,1980.1990.2000.2010.2020;Michaël Fortunati,260231,,1980.1990.2000.2010.2020;Roberto Tiranti,4241530,,1990.2000.2010.2020
dreamtrance|Nylon Moon,1484575,,1990.2000.2010.2020
rootsreggae|Burning Spear,2325,1587884,1960.1970.1980.1990.2000.2010.2020;Julian Marley,288296,,1980.1990.2000.2010.2020;Culture,7079,,1970.1980.1990.2000.2010.2020;The Congos,9126,,1970.1980.1990.2000.2010.2020;Super Cat,11677,485563,1980.1990.2000.2010.2020;Prince Alla,80685,,1960.1970.1980.1990.2000.2010.2020;Chezidek,85671,41618277,2000.2010.2020;Denroy Morgan,449400,,1960.1970.1980.1990.2000.2010.2020;Knowledge,206754787,,1970.1980.1990.2000.2010.2020;Junior Toots,1026720,,2000.2010.2020;Autarchii,5505282,808240986,2010.2020
reggaefusion|Damian Marley,254,26252771,1990.2000.2010.2020;Inner Circle,5344,,1980.1990.2000.2010.2020;Vybz Kartel,100675,79371544,2000.2010.2020;Serani,156221,,2000.2010.2020;Alkaline,1654286,,2000.2010.2020
earlyreggae|Symarip,8422,,1960.1970.1980.1990.2000.2010.2020
gospelreggae|Chevelle Franklyn,61335,,1990.2000.2010.2020
chiptune|Takayuki Nakamura,1707330,,1980.1990.2000.2010.2020;Motohiro Kawashima,4921595,,1990.2000.2010.2020;Plus-Tech Squeeze Box,4918402,,1990.2000.2010.2020
kawaiimetal|BABYMETAL,7805012,477101776,2010.2020;NECRONOMIDOL,5887709,,2010.2020
kayokyoku|Shinichi Mori,5845959,275368573,;Shinji Tanimura,1678755,74577463,;Pink Lady,4060288,207003566,;The Peanuts,990274,201532879,;Fuyumi Sakamoto,243812,335459363,;Ichimaru,1913671,,;Chiyako Sato,137481262,,;Junko Ohashi,12084606,76117684,;Hiroki Moriuchi,115879032,,;Junko Akimoto,208719907,,;Saori Minami,96445432,576301448,;Naomi Sagara,198319487,,;Teruko Akatsuki,4036503,,;Tatsuo Kamon,74743102,,;Daisuke Inoue,4779000,77834404,;Cindy,87312,996419112,;Katsuko Kanai,96447782,,;Reiko Kato,183346887,,;Yoshio Kimura,4897367,193510659,;Utako Matsushima,4944621,,;Shigeo Kusunoki,13647045,,;Hanko Kagurazaka,13647041,,;Nozomi Aoki,4897147,,;Koichi Miura,198317587,,;Mirei Kitahara,13793039,299854702,;Pumpkin,124837,,;Daisuke Kawakami,13691323,595193401,;Akari Machi,57084132,,;Rie Iwanami,289360981,,;Miki Hirayama,96453042,1213670710,
denpasong|Sumire Uesaka,7242988,631094874,2000.2010.2020;KOTOKO,3694,130784824,2000.2010.2020;Mosaic.wav,1311879,,2000.2010.2020;Dempagumi.Inc,8407242,475290252,2000.2010.2020
jcore|Redalice,1534226,,;DJ Shimamura,1343712,,;Laur,7306846,1476214461,
ryukoka|SHOW-WA,278917061,,;Matsuri,4685822,,
japanesemetal|KIRYU,303121,,
japanesehardcore|NUMB.,277868,,
japaneseska|Charan-Po-Rantan & Cancanbalkan,1312869,386755091,
koreanrock|DAY6 ,9069680,1037939997,;Xdinary Heroes,152856922,1594215221,
modernrock|All Time Low,13191,167375968,;Ana Johnsson,2278,15063236,;Monni,7360426,,;Forever Still,5826439,,;Every Single Day,121837,,;Tearliner,1521742,,;No Reply,78344,,;dear cloud,54471362,,;Julia Hart,98900,,;Misoni,293381611,,;Cranfield,14321343,,
ranchera|José Alfredo Jiménez,343074,332254,;Pepe Aguilar,8793,,;Majo Aguilar,10555623,,;Dora Maria,304345,,;La Arrolladora Banda El Limon,148586,272094455,;Calibre 50,1530946,,;El Coyote,114808,,;Las Jilguerillas,575534,,;El Fantasma,5230088,,;Grupo Arranke,11690581,1194855234,;Charly Pérez,4596645,319761741,;El Flaco Elizalde,1819261,220236718,;Toño Lizarraga,4482419,352482530,;Rigoberto Alfaro,4629453,,;Los Rancheritos Del Topo Chico,539405,568518,
corrido|Calibre 50,1530946,,;Victor Cibrian,55958512,,;El Fantasma,5230088,,;Grupo Arranke,11690581,1194855234,;Charly Pérez,4596645,319761741,;El Flaco Elizalde,1819261,220236718,;Toño Lizarraga,4482419,352482530,
grupera|Los Mismos,245223,,1990.2000.2010.2020
mexicanhiphop|Babo,275567,,
sierrena|Los Alegres De La Sierra,4992468,22626246,;Los Alameños De La Sierra,2462501,384236193,;Calle 24,120626712,,;Los 2 Plebes Y Su Tuba De Oro,51908942,1438694430,
technobanda|Banda Machos,185486,,;Banda Zeta,66640,,
nasheed|Hijjaz,3751731,,;Akhil Hayy,242234,177374997,;Suhaimi Saad,5071770,,;Munif Ahmad,4703589,,;Nazrey Johani,4814201,,;Shoutul Harokah,60558832,1357966660,;Fatih,1793571,,;Firdaus,3751611,,;Inteam,1447050,158168038,;Snada,4996606,,;Saujana,4044708,,;The Zikr,11325268,,;Wildan,4867720,,;Alif,1406126,,;Soutul Amal,7979476,998363539,
upliftingtrance|Richard Durand,295935,209775796,2000.2010.2020;Jorn Van Deynhoven,470519,,2000.2010.2020
levenslied|Sieneke,864354,,;André Hazes,16353,,;Vader Abraham,450084,,;Zangeres Zonder Naam,370886,34805777,;Koos Alberts,1486507,,;Marianne Weber,70321,,;Corry Konings,988947,151119833,;Paula Dennis,7842348,,;Arie Passchier,2622901,,;Wimmie Bouma,4123013,,;Wesley Ponsen,4114052,,;Gerson Main,4688482,,;Don Melody Club,126233922,,;Jan & Zwaan,2538761,,
dutchhiphop|Joost,5356581,552802540,;S10,12772367,1257709669,;Ronnie Flex,987373,316027033,;Brainpower,242767,2782314,;Jebroer,4854506,440767158,;Sevn Alias,8791702,,;Frenna,5912409,,;Donnie,7419,,;Dio,9354396,272979323,;Brunzyn,13831739,1329259987,;Big2,160853,,;Nnelg,14753995,,;Jordymone9,14405575,1322691302,;Eves Laurent,12073264,,;Yurmaine,105876722,,;Reanny,158059572,,;Machario,85512422,,;Vic Crezée,5919009,395745765,;Sluwe Ollie,13954371,1416869425,;Kaya Imani,188539157,,;Architrackz,9871134,,;Glades,8780586,,
blackmetal2|Mayhem,6696,48820563,1980.1990.2000.2010.2020;Burzum,1095,,1990.2000.2010;Bathory,11054,,1980.1990.2000;Darkthrone,7641,112417640,1980.1990.2000.2010.2020;Emperor,5175,78923932,1990.2000.2010.2020;Gorgoroth,11030,16339946,1990.2000.2010.2020;Marduk,7390,79550945,1990.2000.2010.2020;Satyricon,4805,6401430,1990.2000.2010.2020;Enslaved,3266,1448391023,1990.2000.2010.2020;Moonsorrow,7781,209255933,1990.2000.2010.2020;Quorthon,1795971,,1980.1990.2000;Abbath,7683228,,1980.1990.2000.2010.2020;Dark Funeral,7714,256917288,1990.2000.2010.2020;Carpathian Forest,4023,,1990.2000.2010.2020;Windir,16150,,1990.2000;Taake,323505,,1990.2000.2010.2020;Nocturno Culto,116566,,1980.1990.2000.2010.2020;1349,10673,,1990.2000.2010.2020;Arcturus,8337,78495012,1990.2000.2010.2020;Shining,6060,,1990.2000.2010.2020;The Kovenant,3186,6842529,1990.2000.2010.2020;Kvelertak,418420,374023191,2000.2010.2020;Samoth,6444798,,1990.2000.2010.2020;Månegarm,101440,,1990.2000.2010.2020;Ancient,122,,1990.2000.2010.2020;Keep of Kalessin,6896,,1990.2000.2010.2020;ICS Vortex,1401031,,1990.2000.2010.2020;Limbonic Art,62754,,1990.2000.2010.2020;Thorns,1021338,,1990.2000.2010.2020;Vintersorg,6476,,1990.2000.2010.2020
joik|Jon Henrik Fjällgren,5858261,877582144,;Jiella,1675846,272535014,;Inga Juuso,1675852,,;Adjagas,1351841,204708445,;Isak,452755,,;Gájanas,14011409,1538008734,;VILDA,63978912,1457392820,;Moenje,61466182,1456154172,;Barut,4902662,,;Ulla Pirttijärvi & Ulda,10904814,640451615,;Tundra Electro,81149162,1491686686,;Maret,6446516,910608028,
symphonicblackmeta|Dimmu Borgir,123,15621683,1990.2000.2010.2020;Ihsahn,414300,152674496,1990.2000.2010.2020;Troll,271390,,1990.2000.2010.2020;Dismal Euphony,3217,,1990.2000.2010.2020;Apostasy,1570274,,2000.2010.2020;Grief Of Emerald,57484,,1990.2000.2010.2020;PARACRONA,211964607,,2010.2020
nightcore|Nightcore,5054289,,2000.2010.2020
russmusic|Tix,4683639,958163457,;The Bausa,241615471,1695590836,;Roc Boyz,90787652,1483188355,;Golfklubb,187638637,1651204098,
huayno|Delfín Quishpe,1213510,,;Carmencita Lara,1337409,,;Muñequita Milly,13026131,1272318273,;Muñequita Sally,10539873,,;Diosdado Gaitán Castro,7390518,,;Haydee Raymundo,11378218,,;Mac Salvador,6730073,1533456757,;Cholo Berrocal,4355029,,;Marisol Cavero,14019207,1328589402,;Fresialinda,9391610,1063131163,;Doris Ferrer,5838647,1622471950,;Robert Pacheco,11549475,,;Raúl Arquínigo,12121690,1215276702,;Porfirio Ayvar,11631693,1191518699,;Sosimo Sacramento,13254005,1566729969,;milder ore,10936142,1456032678,;Susan del Perú,14749985,1545239266,;Los Campesinos!,13649,,;Esther Suarez,13416935,,;Tomás Pacheco Claros,84589922,1518893823,
marinera|Carmencita Lara,1337409,,
musicacriolla|Chabuca Granda,242914,,;Eva Ayllón,373234,,;Augusto Polo Campos,4186141,,;Alicia Maguiña,4689962,,;Los Troveros Criollos,1337400,,;Maritza Rodriguez,4377302,,;Los Embajadores Criollos,1531107,,;Peru Negro,896899,,;Los Kipus,1337408,,;Guajaja,8271238,,;Victoria Villalobos,5638993,,;Pepe Torres,152624,33992781,;Los Hijos del Sol,574163,258228402,;Carlos Hayre,4687494,,;Marco Romero,4186127,,;Armando Masse,8883948,,;Ramon Aviles,5536824,215837031,;Eduardo Montes,1211083,,
peruviancumbia|Tongo,1335090,,1980.1990.2000.2010.2020;Agua Bella,1337397,,1990.2000.2010.2020;Los Mirlos,83786,77792926,1970.1980.1990.2000.2010.2020;Grupo 5,1335085,,1970.1980.1990.2000.2010.2020;Los Destellos,815912,,1960.1970.1980.1990.2000.2010.2020;Dengue Dengue Dengue,4784352,,2010.2020;Agua Marina,1336047,,1970.1980.1990.2000.2010.2020;Grupo Néctar,4539166,,1990.2000.2010.2020;Ada Chura,59696922,1477742839,1990.2000.2010.2020;Tony Rosado,351860,444032987,1970.1980.1990.2000.2010.2020;Mauricio Mesones,13214773,1227534572,1990.2000.2010.2020;Pedro Loli,50514192,1433971148,2000.2010.2020;Diosdado Gaitán Castro,7390518,,1980.1990.2000.2010.2020;Tommy Portugal,458295,341275299,1990.2000.2010.2020;Marisol,77199,,1990.2000.2010.2020;Bryan Arambulo,123711972,,2010.2020;Pamela Franco,168017737,1621176322,2010.2020;John Kelvin,1366273,284744033,2000.2010.2020;Marco Antonio Guerrero,9004192,,2000.2010.2020;Leonard León,14127051,1605650059,2000.2010.2020;Karla Sofía,55550522,1445355511,2000.2010.2020;Luis Manuel,115715,,2000.2010.2020;Cuarteto Continental de Alberto Maraví,7232214,951761493,1980.1990.2000.2010.2020;Joven Sensación,7196706,,1990.2000.2010.2020;Los Chapillacs,1438371,,2000.2010.2020;La Única Tropical,8234242,1021905021,1990.2000.2010.2020;La bella luz,14107527,1515521377,1990.2000.2010.2020;Pascualillo Coronado,7016599,592539323,1970.1980.1990.2000.2010.2020;Chechito,96187032,1751030418,2010.2020;Carlos Miguel,1516034,,1990.2000.2010.2020
peruvianrock|Rio,50221912,1140103464,;La Sarita,8229846,,;Campo De Almas,4774795,,
manilasound|Rico J. Puno,1380809,,1970.1980.1990.2000.2010;APO Hiking Society,453534,,1970.1980.1990.2000.2010.2020;REY VALERA,1177340,,1970.1980.1990.2000.2010.2020;Cinderella,83965382,,1970.1980.1990.2000.2010.2020;VST & COMPANY,1190695,1458341206,1970.1980.1990.2000.2010.2020;Pat Castillo,4190146,,1970.1980.1990.2000.2010.2020
pinoyrock|Kamikazee,3591,,;Imago,10899,,
kundiman|Pilita Corrales,1177344,,;Ric Manrique Jr.,1417816,,;The New Minstrels,1111596,300308016,
pakistanirock|Nusrat Hussain,112887,,
seashanty|Santiano,1593024,253168896,;Banana Boat,1565585,,;The Longest Johns,5380710,651499845,;Dave Rowe,1172816,,;Jerzy Porębski,76986692,,;Cré Tonnerre,363725,,;EKT Gdynia,4467448,,;Cztery Refy,262300661,,;Orkiestra Dni Naszych,1605905,,;Prawdziwe Perły,11355784,,;Stare Dzwony,4095830,,;Zejman & Garkumpel,4095831,,;Salty Walt & The Rattlin' Ratlines,1502535,,;Drake,246791,,;Ryczące Dwudziestki,5592302,,;Shantymen,4095712,,;Spinakery,4095673,,;Sasiedzi,6607290,,;Trzy Majtki,4999630,,;Orkiestra Samanta,77478602,,;Poszedłem Na Dziób,6168690,,;Przejazdem,5531829,,;Roc'hann,6355718,,;Sean Dagher,3295211,207123934,;The Jovial Crew,132995852,,;The Rusty Tubs,295979891,1787804919,
sungpoetry|Marek Grechuta,4053344,55232341,;Agnieszka Osiecka,3020851,,;Jacek Kaczmarski,244409,,;Grzegorz Turnau,244005,,;Edyta Geppert,1064968,,;Włodzimierz Korcz,5293325,,;Paulina Bisztyga,5616193,,;Pod Budą,4328840,,;Tadeusz Wozniak,4466295,,;Marek Dyjak,904082,,;Wolna Grupa Bukowina,1008658,,;Anna Szałapak,5315569,,;Elzbieta Wojnowska,4466297,,;Robert Kasprzycki,240823,,;Bez Jacka,5845004,,;Czerwony Tulipan,4095249,571345508,;U Studni,5851296,,;Cztery Pory Miłowania,67060082,,;Łukasz Majewski,5281776,,;Dom O Zielonych Progach,111678592,,;Krzysztof Myszkowski,7835756,,;Anna Treter,4803568,,;Andrius Kulikauskas,14527857,,;Kazimieras Jakutis,10870510,,;Trzy Dni Później,4095628,,;Mikroklimat,9024890,,;Nasza Basia Kochana,4466354,,;Przejście,7122703,,;Liūdni Slibinai,5547083,,;Moora,4739992,1137129061,
polishhiphop|Jwp,4609467,,
cantealentejano|Buba Espinho,10190348,,;Janita Salomé,112510,,
hiphoptuga|Valete,97063,,1990.2000.2010.2020;Lon3r Johny,51085722,,2010.2020
paraguayanpolka|Mimados,112648302,1540345518,
manele|Adrian Minune,94937,,1990.2000.2010.2020;Florin Salam,95107,,1990.2000.2010.2020;Nicolae Guta,4101262,,1990.2000.2010.2020;Tzanca Uraganu,8951156,,2010.2020;Dani Mocanu,7694944,977768946,2010.2020;Nicu Paleru,4107630,,1990.2000.2010.2020;Adi De La Valcea,95102,,1990.2000.2010.2020;Vladuta Lupau,72541322,,1990.2000.2010.2020;Culita Sterp,49298562,,2010.2020;Liviu Guta,446441,,1990.2000.2010.2020
romanianfolkmusic|Gheorghe Zamfir,3672,344945,;Sandu Ciorba,354786,,;Benone Sinulescu,1001406,,;Măriuca Verdeș,286379261,1774491827,;Dragan Muntean,5533017,,;Gheorghe Rosoga,446431,,;Ionut Fulea,5533026,,;Maria Cârneci,12166110,,;Nineta Popa,9567958,,;Tita Barbulescu,8835000,,;Vladuta Lupau,72541322,,;Anton Achitei,1583167,,;Constantin Enceanu,4534325,,;CORNEL BORZA,71469022,,;Bogdan Toma,94944842,,;Viorica Macovei,5368394,,;Nina Predescu,49304082,,;Irina Somesan,5493125,,;Leontin Ciucur,9141556,,;Mariana Ionescu Capitanescu,4534326,,;Marcela Fota,7998916,,
popcornmusic|Alex Mica,1673960,,2010.2020
romanianhiphop|Tussin,72701552,,
balkanbrass|Fanfare Ciocarlia,169931,25511223,;Boban Markovic,182309,,;Fejat Sejdic,4308896,,
russianromance|Izabella Yurieva,2795981,,;Валерий Ободзинский,5410275,,
vikingmetal|Bathory,11054,,1980.1990.2000;Ensiferum,3435,71457774,1990.2000.2010.2020;Quorthon,1795971,,1980.1990.2000;Abbath,7683228,,1980.1990.2000.2010.2020;Turisas,15670,73654764,1990.2000.2010.2020;Månegarm,101440,,1990.2000.2010.2020;Einherjer,108220,54687228,1990.2000.2010.2020;Thyrfing,13192,,1990.2000.2010.2020;King of Asgard,647161,,2000.2010.2020;Sworn,97556,,2000.2010.2020;Arvinger,12454754,,2000.2010.2020
martialindustrial|Puissance,12166,,1990.2000.2010.2020;Karjalan Sissit,1245802,,2000.2010.2020;Dead Man's Hill,278064,,1990.2000.2010.2020
progg|Mikael Wiehe,280313,71553347,1960.1970.1980.1990.2000.2010.2020;Ulf Dageby,1048183,,1970.1980.1990.2000.2010.2020;Nationalteatern,554418,79435914,1960.1970.1980.1990.2000.2010.2020;Kebnekajse,252470,,1970.1980.1990.2000.2010.2020;Hoola Bandoola Band,491741,,1970.1980.1990.2000.2010.2020;Blå Tåget,577220,,1960.1970.1980.1990.2000.2010.2020;Euskefeurat,902909,,1970.1980.1990.2000.2010.2020;Fläsket brinner,145943,,1970.1980.1990.2000.2010.2020;Johan Zachrisson,1461423,,1970.1980.1990.2000.2010.2020;Jan Hammarlund,807908,,1970.1980.1990.2000.2010.2020;Norrbottens Järn,1420989,,1970.1980.1990.2000.2010.2020;Ragnar Borgedahl,767390,,1970.1980.1990.2000.2010.2020;Love Explosion,611264,,1960.1970.1980.1990.2000.2010.2020
swedishpunk|Björnarna,1522308,,
kaseko|Lieve Hugo,4856529,,;Aptijt,3636311,,;Naks Kaseko Loco,9795494,,;The Exmo Stars,5879003,,;Conjunto Latinos,5879013,,;Master Blaster,71896,,
baithakgana|Rampersad Ramkhelawan,65160782,,1960.1970.1980.1990.2000.2010.2020;Harry Sewbalak,294308471,,1960.1970.1980.1990.2000.2010.2020
thaipop|BNK48,12806207,,;MILLI,4875201,1527648726,;Palmy,252119,,;NEKO JUMP,3209981,,;K-otic,1126518,,;วงดิอิมพอสซิเบิ้ล,6943483,,;Girly Berry,3166391,,;Getsunova,4295772,,;Hijack,300318,,;XYZ,307095,,;C-Quint,4534387,,;XIS,3916351,,;3.2.1,3209351,,;Last Idol Thailand,153271302,,;The Glass Girls,79952882,,;RedSpin,163664447,,
ottomanclassicalmu|Muazzez Ersoy,101809,,;Nesrin Sipahi,1012044,209706498,;Muazzez Abacı,1692772,263632527,;Sadettin Kaynak,4107341,,;Gönül Yazar,115912,,;Deniz Kızı Eftalya,54321432,,;Hüner Coskuner,125754,,;Melihat Gülses,304690,,;Handan Kara,4132326,,;Incesaz,102698,,;Sabite Tur Gülerman,4139866,,;Mustafa Sağyaşar,326256,,;Dilek Türkan,1580288,,;Derya Türkan,4196499,,;Yasar Özel,96355,,;Yıldırım Gürses,4483531,,;Alaeddin Yavasca,69878,,;Pınar Dilşeker,304910,,;Necdet Varol,5400431,,;Eda Karaytuğ,359309,,;Münip Utandı,1392883,,;Esra İçöz,5370150,,;Selahattin Pınar,812808,,;Zekai Tunca,299732,,;Tuğçe Pala,5987450,,;Suat Sayın,323743,,;Murat Aydemir,1389584,,;Umut Akyürek,115718,,;Ahmet Üstün,6648470,1008364363,;Amir Ates,4338399,,
turkishhiphop|Norm Ender,11818971,,
ukrainianpop|KAZKA,6486539,1211269775,
popmusic|Carpenters,3102,,;Ringo Starr,77974,52017,;Coldplay,892,471744,;R. Kelly,185,140083,;The Beach Boys,2179,562555,;Marvin Gaye,1154,,;Spice Girls,785,646793,;ZAYN,9761322,973181994,;Rod Stewart,1440,57471,;Maroon 5,1188,1798556,;Backstreet Boys,330,217039,;Black Eyed Peas,1020109,360391,;Bonnie Tyler,220,549450,;Yusuf / Cat Stevens,282417,1481662786,;Annie Lennox,1148,14000,;Jonas Brothers,15888,114342891,;Liam Payne,4794268,366710817,;Jessie J,985109,405360400,;Sam Smith,1097709,156488786,;Tom Jones,903,85054,;Dido,143,20646,;The Pussycat Dolls,83,23331509,;Serj Tankian,16998,82647909,;Take That,9153,13653352,;Bebe Rexha,4492087,466059563,;Charlie Puth,1362735,336249253,;Louis Tomlinson,4794265,471260295,;Meghan Trainor,1181430,348580754,;will.i.am,10226,3495273,;Vanessa Mae,211335,,
progressiverock|Deep Purple,864,135532,1960.1970.1980.1990.2000.2010.2020;Dire Straits,176,648427,1970.1980.1990;Roger Waters,10597,542658,1960.1970.1980.1990.2000.2010.2020;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Genesis Band,82809422,95966,1960.1970.1980.1990.2000.2010.2020;Yes,2711,154011,1960.1970.1980.1990.2000.2010.2020;Uriah Heep,7709,139775,1960.1970.1980.1990.2000.2010.2020;Jon Lord,244678,29437055,1960.1970.1980.1990.2000.2010.2020;Matt Bellamy,5726418,,1990.2000.2010.2020;King Crimson,1994,627204,1960.1970.1980.1990.2000.2010.2020;The Moody Blues,4212,133520,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;Keith Emerson,11076,,1960.1970.1980.1990.2000.2010;Roger Glover,818,,1960.1970.1980.1990.2000.2010.2020;Supertramp,3128,43246,1960.1970.1980.1990.2000;Anathema,1433,428003344,1990.2000.2010.2020;Steven Wilson,254940,428011728,1980.1990.2000.2010.2020;Porcupine Tree,4069,155097,1980.1990.2000.2010.2020;Greg Lake,182961,,1960.1970.1980.1990.2000.2010;Ken Hensley,555034,,1960.1970.1980.1990.2000.2010.2020;The Alan Parsons Project,3702,13525,1970.1980.1990;Marillion,2893,3197100,1970.1980.1990.2000.2010.2020;Traffic,6126,,1960.1970;Don Airey,455075,,1960.1970.1980.1990.2000.2010.2020;Jon Anderson,16251,,1960.1970.1980.1990.2000.2010.2020;Steve Hackett,3406,14551412,1960.1970.1980.1990.2000.2010.2020;Camel,12826,2584590,1970.1980.1990.2000.2010.2020;Van der Graaf Generator,5154,13743816,1960.1970.1980.1990.2000.2010.2020;Gentle Giant,1679,84494,1970.1980;Steve Howe,15451,,1960.1970.1980.1990.2000.2010.2020
newwave|Rod Stewart,1440,57471,1970.1980.1990.2000.2010.2020;The Clash,2,522000,1970.1980;The Cure,381,566519,1970.1980.1990.2000.2010.2020;Annie Lennox,1148,14000,1970.1980.1990.2000.2010.2020;The Police,1981,93818,1970.1980.1990.2000;Blondie,425,1012882,1970.1980.1990.2000.2010.2020;The Smiths,1297,829538,1980;Imagine Dragons,416239,358714030,2000.2010.2020;Erasure,2456,153089,1980.1990.2000.2010.2020;Talking Heads,181,155546,1970.1980.1990;Elvis Costello,2733,497911,1970.1980.1990.2000.2010.2020;The Strokes,569,560289,1990.2000.2010.2020;Billy Idol,2111,550949,1970.1980.1990.2000.2010.2020;Robert Smith,358735,,1970.1980.1990.2000.2010.2020;Robin Gibb,14266,,1970.1980.1990.2000.2010;New Order,2016,176722,1980.1990.2000.2010.2020;Eurythmics,175,395777,1980.1990;Siouxsie and The Banshees,1719,92623,1970.1980.1990;Tears for Fears,1192,45218,1980.1990.2000.2010.2020;Belinda Carlisle,6328,98871,1970.1980.1990.2000.2010.2020;Wham!,216,548421,1980;Marina,14220789,306359292,2000.2010.2020;Dave Gahan,5164,1488484,1980.1990.2000.2010.2020;Bananarama,13658,720991,1980.1990.2000.2010.2020;Andrew Fletcher,5154934,,1970.1980.1990.2000.2010.2020;Katrina and the Waves,3256,15878468,1980.1990;Roxy Music,1157,650587,1970.1980.1990.2000.2010;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Spandau Ballet,3334,14456889,1970.1980.1990.2000.2010
bluesrock|The Doors,847,1248588,;Jimi Hendrix,849,62852,;Dire Straits,176,648427,;Roger Waters,10597,542658,;Ronnie James Dio,1381283,909368,;Robert Plant,7258,,;Slash,10336,115556,;Stevie Ray Vaughan,12297,484957,;Lynyrd Skynyrd,816,97262,;Jeff Beck,3084,476310,;David Coverdale,13663,13563857,;Bon Scott,417540,,;Whitesnake,9053,107115,;The Yardbirds,5494,,;Peter Green,101115,,;Joe Perry,70186,,;Christine McVie,158697,186919,;Jack Bruce,15293,,;John Mayall,10375,44649,;Duane Allman,133105,,;Cliff Williams,4643600,,;Beth Hart,16052,155294,;Johnny Winter,4191,474961,;Canned Heat,2105,492408,;Mick Taylor,78011,,;Ben Harper,249,644708,;Joe Bonamassa,4781,878402,;Freddie King,8569,,;Myles Kennedy,489858,471321,;Bad Company,3613,,
doommetal|Black Sabbath,647,165907,1980.1990.2000.2010.2020;My Dying Bride,2019,,1990.2000.2010.2020;Paradise Lost,3021,6967607,1980.1990.2000.2010.2020;Electric Wizard,7278,,1990.2000.2010.2020;Cathedral,7271,,1980.1990.2000.2010.2020;Witchfinder General,2644311,129201774,1980.1990.2000.2010.2020;Uncle Acid & The Deadbeats,4073029,,2000.2010.2020;Martin Powell,5275566,,1990.2000.2010.2020;Pagan Altar,470782,,1980.1990.2000.2010.2020;Pigs Pigs Pigs Pigs Pigs Pigs Pigs,8002788,,2010.2020;Dan Mullins,48128732,,1990.2000.2010.2020;Capricorns,1222330,,2000.2010.2020;Moss,11225,,2000.2010.2020;DRAGGED INTO SUNLIGHT,402773,,2000.2010.2020;Necromandus,5203880,,1980.1990.2000.2010.2020;Conan,807641,273980716,2000.2010.2020;With the Dead,8846454,,2010.2020;My Silent Wake,488702,,2000.2010.2020;Ramesses,814041,,2000.2010.2020;Snowblood,6700051,,2000.2010.2020
gothicmetal|Cradle of Filth,121,3738030,1990.2000.2010.2020;Anathema,1433,428003344,1990.2000.2010.2020;Paradise Lost,3021,6967607,1990.2000.2010.2020;Carl McCoy,5030824,,1990.2000.2010.2020;Devilment,6513775,913655238,2010.2020;Zetra,13410937,,2010.2020
ambientmusic|Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;Kitaro,10712,2382005,1970.1980.1990.2000.2010.2020;Strange Cargo,4900922,,1970.1980.1990.2000.2010.2020;Burial,6281,468355684,2000.2010.2020;Zero 7,608,2509752,1990.2000.2010.2020;Shpongle,3419,,1990.2000.2010.2020;Alison Goldfrapp,4420965,,1980.1990.2000.2010.2020;Elizabeth Fraser,309159,5543096,1970.1980.1990.2000.2010.2020;John Foxx,110731,,1970.1980.1990.2000.2010.2020;The Fireman,211013,14635424,1990.2000.2010.2020;Scorn,4268,,1990.2000.2010.2020;David Toop,83430,,1970.1980.1990.2000.2010.2020;Alex Lee,4642710,,1980.1990.2000.2010.2020;Junya Nakano,5700317,346151594,1990.2000.2010.2020;Susumu Yokota,4466,,1990.2000.2010.2020;Bass Communion,1338214,,1990.2000.2010.2020;Global Communication,11847,,1990.2000.2010.2020;Corrupted,5231871,,1990.2000.2010.2020;World's End Girlfriend,1300239,79538101,2000.2010.2020;Higher Intelligence Agency,995488,,1990.2000.2010.2020;Mark Pritchard,270772,367547,1990.2000.2010.2020;Keith Kenniff,1601569,,2000.2010.2020;Max Cooper,181041,77685145,2000.2010.2020;Rapoon,60613,,1990.2000.2010.2020;Hang Massive,4086197,,2010.2020;Message To Bears,291491,,2000.2010.2020;The Advisory Circle,1182887,,2000.2010.2020;Charles Uzzell Edwards,12995255,,1990.2000.2010.2020;The Hope Blister,75804,,1990.2000.2010.2020;Marconi Union,1242386,,2000.2010.2020
glamrock|Roxy Music,1157,650587,1970.1980.1990.2000.2010;The Darkness,6147,2417388,2000.2010.2020;Mott the Hoople,2699,496660,1960.1970.1980;Gary Glitter,3790,286747,1960.1970.1980.1990.2000;Roy Wood,156031,,1960.1970.1980.1990.2000.2010.2020;Paul Day,4510273,,1970.1980.1990.2000.2010.2020;Mud,93230,,1960.1970.1980.1990.2000.2010.2020;Andy Mackay,4424694,,1970.1980.1990.2000.2010.2020;Steve Harley,214802,14561756,1970.1980.1990.2000.2010.2020;Brian Connolly,666033,,1960.1970.1980.1990.2000.2010.2020;Jim Lea,4540800,,1960.1970.1980.1990.2000.2010.2020;Wizzard,7475,,1970.1980.1990.2000.2010.2020;The Struts,429683,419398308,2010.2020;Phil Lewis,187004,,1970.1980.1990.2000.2010.2020;Sohodolls,152044,159936174,2000.2010.2020;Luke Spiller,4858966,,2000.2010.2020;British Lions,307190,,1970.1980.1990.2000.2010.2020;Alan Silson,153120,,1970.1980.1990.2000.2010.2020;Jim McGinlay,10287610,,1960.1970.1980.1990.2000.2010.2020;Mickey Finn's T-Rex,123771,,1990.2000.2010.2020;Buzzard Buzzard Buzzard,52511682,,2010.2020
gothicrock|The Cure,381,566519,1970.1980.1990.2000.2010.2020;Ian Curtis,4424845,,1970.1980;Robert Smith,358735,,1970.1980.1990.2000.2010.2020;Siouxsie and The Banshees,1719,92623,1970.1980.1990;Bauhaus,3657,93888,1970.1980.1990.2000.2010.2020;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Cocteau Twins,1041,3029779,1970.1980.1990.2000.2010.2020;The Cult,2492,,1980.1990.2000.2010.2020;The Damned,6415,3184019,1970.1980.1990.2000.2010.2020;Killing Joke,3916,14548963,1970.1980.1990.2000.2010.2020;The Horrors,12924,,2000.2010.2020;Fields of the Nephilim,7121,3022271,1980.1990.2000.2010.2020;Rozz Williams,1306929,,1970.1980.1990.2000.2010.2020;Christian Death,15536,6550137,1970.1980.1990.2000.2010.2020;The Mission,6810,,1980.1990.2000.2010.2020;The Legendary Pink Dots,1827,6562709,1980.1990.2000.2010.2020;Alien Sex Fiend,14867,,1980.1990.2000.2010.2020;She Wants Revenge,708,73991301,2000.2010.2020;Inkubus Sukkubus,1964,,1980.1990.2000.2010.2020;The Glove,75097,,1980.1990.2000.2010.2020;Antimatter,8952,5282371,1990.2000.2010.2020;Cranes,2041,,1980.1990.2000.2010.2020;Pale Waves,11940941,1204484734,2010.2020;London After Midnight,8659,,1990.2000.2010.2020;The Crüxshadows,7168,,1990.2000.2010.2020;Faith and the Muse,8181,,1990.2000.2010.2020;Love and Rockets,9106,3023070,1980.1990.2000.2010.2020;Miranda Sex Garden,3391,,1990.2000.2010.2020;Rasputina,2163,506852,1990.2000.2010.2020;Angelfish,13200,,1990.2000.2010.2020
synthpop|Erasure,2456,153089,1980.1990.2000.2010.2020;New Order,2016,176722,1980.1990.2000.2010.2020;Marina,14220789,306359292,2000.2010.2020;Alphaville,2580,4157274,1980.1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Hurts,372635,364607851,2000.2010.2020;The Human League,172,14138758,1970.1980.1990.2000.2010.2020;Bastille,1352097,420203509,2010.2020;Ladytron,2786,,1990.2000.2010.2020;Ultravox,123684,,1970.1980.1990.2000.2010;Neil Tennant,4422668,,1970.1980.1990.2000.2010.2020;Perfume,515029,351343399,2000.2010.2020;Orchestral Manoeuvres in the Dark,966,74157865,1970.1980.1990.2000.2010.2020;Jimmy Somerville,3554,,1980.1990.2000.2010.2020;CHVRCHES,4052518,566867492,2010.2020;The Saturdays,110714,175565997,2000.2010;Hot Chip,4032,24375409,2000.2010.2020;Yazoo,2422,713818,1980;Bronski Beat,15772,15250294,1980.1990.2000.2010;La Roux,152788,292533375,2000.2010.2020;Marian Gold,328939,,1980.1990.2000.2010.2020;Little Boots,153739,291346210,2000.2010.2020;Blue System,13547,,1980.1990.2000.2010.2020;A Flock of Seagulls,2747,2323031,1980.1990.2000.2010.2020;VNV Nation,3821,49251259,1990.2000.2010.2020;Kajagoogoo,5821,18410708,1970.1980.1990.2000.2010;Foxes,411803,476901652,2010.2020;The Communards,10891,,1980.1990.2000.2010.2020;Shakespears Sister,64173,41262167,1980.1990.2000.2010.2020;Curt Smith,173652,,1970.1980.1990.2000.2010.2020
artrock|Roger Waters,10597,542658,1960.1970.1980.1990.2000.2010.2020;Genesis Band,82809422,95966,1960.1970.1980.1990.2000.2010.2020;Brian Eno,2042,38124,1970.1980.1990.2000.2010.2020;Yes,2711,154011,1960.1970.1980.1990.2000.2010.2020;Florence + The Machine,183716,281070699,2000.2010.2020;King Crimson,1994,627204,1960.1970.1980.1990.2000.2010.2020;The Moody Blues,4212,133520,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;Roxy Music,1157,650587,1970.1980.1990.2000.2010;John Entwistle,366698,,1960.1970.1980.1990.2000;Greg Lake,182961,,1960.1970.1980.1990.2000.2010;Talk Talk,8215,85321,1980.1990;Ed O'Brien,4621963,,1980.1990.2000.2010.2020;The Alan Parsons Project,3702,13525,1970.1980.1990;Marillion,2893,3197100,1970.1980.1990.2000.2010.2020;Crass,948,,1970.1980;10cc,6111,405340,1970.1980.1990.2000.2010.2020;alt-J,1606315,1063350762,2000.2010.2020;David Byron,1205989,,1960.1970.1980.1990.2000.2010.2020;Roy Wood,156031,,1960.1970.1980.1990.2000.2010.2020;Lee Kerslake,4432333,,1960.1970.1980.1990.2000.2010.2020;Eddie Jobson,4600965,,1970.1980.1990.2000.2010.2020;Blackfield,2886,45319653,2000.2010.2020;Andy Mackay,4424694,,1970.1980.1990.2000.2010.2020;Everything Everything,157701,298596950,2000.2010.2020;The Durutti Column,11109,6558311,1970.1980.1990.2000.2010.2020;Henry Cow,339348,,1960.1970.1980.1990.2000.2010.2020;Bark Psychosis,9599,,1980.1990.2000.2010.2020;China Crisis,1618,14139910,1970.1980.1990.2000.2010.2020;No-Man,101751,452143170,1980.1990.2000.2010.2020
grindcore|Napalm Death,5110,,1980.1990.2000.2010.2020;Carcass,4502,42159435,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Anal Cunt,14002,,1980.1990.2000.2010.2020;Brujería,14964,,1980.1990.2000.2010.2020;Extreme Noise Terror,156130,49569054,1980.1990.2000.2010.2020;Terrorizer,161232,45445107,1980.1990.2000.2010.2020;Brutal Truth,6457,,1990.2000.2010.2020;Cephalic Carnage,3395,,1990.2000.2010.2020;Macabre,65436,1489215972,1980.1990.2000.2010.2020;Lock Up,65433,,1990.2000.2010.2020;Agoraphobic Nosebleed,3421,,1990.2000.2010.2020;Nails,1336421,,2000.2010.2020;Pig Destroyer,14518,20384813,1990.2000.2010.2020;Soilent Green,62782,,1980.1990.2000.2010.2020;Assück,125497482,,1980.1990.2000.2010.2020;Discordance Axis,1422384,,1990.2000.2010.2020;Nicholas Bullen,1288144,,1980.1990.2000.2010.2020;Full Of Hell,1410927,461570858,2000.2010.2020;Benumb,197586,,1990.2000.2010.2020;Trap Them,469601,,2000.2010.2020;Impetigo,283320,280819760,1980.1990.2000.2010.2020;Magrudergrind,150890,,2000.2010.2020;Reversal Of Man,11851169,,1990.2000.2010.2020;Flattbush,1267369,,1990.2000.2010.2020;Gridlink,1408337,,2000.2010.2020;Some Girls,254257,,2000.2010.2020;Sockweb,14959739,,2010.2020;Murder Construct,544357,,2000.2010.2020;Party Cannon,6896519,,2010.2020
speedmetal|Motörhead,2996,539605,1970.1980.1990.2000.2010;Venom,15775,,1970.1980.1990.2000.2010.2020;DragonForce,4421,3261249,1990.2000.2010.2020;Jeffrey Dunn,4434864,,1970.1980.1990.2000.2010.2020;Raven,59914,3222135,1970.1980.1990.2000.2010.2020;Atomkraft,1595756,,1970.1980.1990.2000.2010.2020;Venom Inc.,12582714,,2010.2020
britishinvasion|The Spencer Davis Group,2920,,
industrialmusic|Throbbing Gristle,4278,15113311,1970.1980.1990.2000.2010.2020;VNV Nation,3821,49251259,1990.2000.2010.2020;Cosey Fanni Tutti,4614343,139193022,1970.1980.1990.2000.2010.2020;The Cassandra Complex,258301,,1980.1990.2000.2010.2020;Nicholas Bullen,1288144,,1980.1990.2000.2010.2020;Nocturnal Emissions,63523,,1980.1990.2000.2010.2020;Attrition,61292,,1980.1990.2000.2010.2020;Chris & Cosey,803791,,1980.1990.2000.2010.2020;Come,75771,,1970.1980.1990.2000.2010.2020;Thomas Leer,71179,,1970.1980.1990.2000.2010.2020;Robert Rental,1503780,,1970.1980.1990.2000.2010.2020;Chakk,9699448,,1980.1990.2000.2010.2020;History Of Guns,1152078,,1990.2000.2010.2020;Hoodlum Priest,540365,,1980.1990.2000.2010.2020;Sonic Violence,119296412,,1980.1990.2000.2010.2020
electronicrock|Placebo,8,649817,1990.2000.2010.2020;Gary Numan,2706,,1970.1980.1990.2000.2010.2020;Klaxons,5912,156248050,2000.2010.2020;Sohodolls,152044,159936174,2000.2010.2020;Alpinestars,15715,2824271,1990.2000.2010.2020;Host,187391497,1646601085,2020;Neon Plastix,1242224,,2000.2010.2020
oi|Cockney Rejects,8317,,1970.1980.1990.2000.2010.2020;Angelic Upstarts,4242,,1970.1980.1990.2000.2010.2020;Oi Polloi,5590,,1980.1990.2000.2010.2020;The Business,3928,,1970.1980.1990.2000.2010.2020;Blitz,84330232,,1980.1990.2000.2010.2020;Abrasive Wheels,405009,,1970.1980.1990.2000.2010.2020;Combat 84,8179,,1980.1990.2000.2010.2020;Grade 2,8287736,1434862753,2010.2020
electropop|Louis Tomlinson,4794265,471260295,2010.2020;Sugababes,544,5414192,1990.2000.2010;Girls Aloud,571,13131662,2000.2010.2020;Clean Bandit,1000956,463049461,2000.2010.2020;James Newman,1005111,1391930151,2010.2020;Little Boots,153739,291346210,2000.2010.2020;Gwenno,1183232,,2000.2010.2020;LSD,14720447,1377413450,2010.2020;Uffie,5317,203685305,2000.2010.2020;Neon Hitch,417064,418805335,2000.2010.2020;James Ellis Ford,5824077,497442901,2000.2010.2020;Kaleida,453060,,2010.2020;The Ready Set,372870,276040362,2000.2010.2020;Rachel Chinouriri,8763546,1033202344,2010.2020;piri & tommy,177343197,,2020;Richard X,1424674,,2000.2010.2020;Bright Light Bright Light,469483,,2010.2020;Fenech-soler,305584,335760378,2000.2010.2020;Chikinki,8012,,1990.2000.2010.2020;Billie Godfrey,1343706,,2000.2010.2020;Stealing Sheep,524789,352576484,2010.2020;Chinchilla,4815,1455266242,2010.2020
breakbeat|Funki Porcini,7395,,1980.1990.2000.2010.2020;Grooverider,2150,,1980.1990.2000.2010.2020;Freeland,428494,,1990.2000.2010.2020;Freestylers,3499,3295881,1990.2000.2010.2020;Hyper,118071,,1990.2000.2010.2020
newromantic|Roxy Music,1157,650587,1970.1980.1990.2000.2010;A Flock of Seagulls,2747,2323031,1980.1990.2000.2010.2020;RPM,61883,,1980.1990.2000.2010.2020
spacerock|The Verve,869,528110,1990.2000;Camel,12826,2584590,1970.1980.1990.2000.2010.2020;UFO,94332,,1960.1970.1980.1990.2000.2010.2020;Hawkwind,9920,,1960.1970.1980.1990.2000.2010.2020;Spiritualized,71879,459702,1990.2000.2010.2020;Babylon Zoo,3200,,1990.2000.2010.2020;Spacemen 3,9595,63093367,1980.1990.2000.2010.2020;Tom Meighan,4482231,,1990.2000.2010.2020;Dave Brock,509245,,1960.1970.1980.1990.2000.2010.2020;Nik Turner,603706,,1960.1970.1980.1990.2000.2010.2020;Alan Davey,509246,,1980.1990.2000.2010.2020;Hawklords,3807101,,1970.1980.1990.2000.2010.2020;The Darkside,56181,,1980.1990.2000.2010.2020;Inner City Unit,3935151,,1970.1980.1990.2000.2010.2020;Synaesthesia,99525,,2010.2020;The Future Kings of England,4372568,,2000.2010;Space Ritual,407668,,2000.2010.2020;Terminal Cheesecake,1158800,,1980.1990.2000.2010.2020;Water Knot,4614260,,2010.2020
anarchopunk|Crass,948,,1970.1980;Oi Polloi,5590,,1980.1990.2000.2010.2020;Subhumans,60572,,1980.1990.2000.2010.2020;Rudimentary Peni,12815869,,1980.1990.2000.2010.2020;Antisect,13176021,,1980.1990.2000.2010.2020;Eve Libertine,6221212,,1970.1980.1990.2000.2010.2020;Pat The Bunny,6668196,,2000.2010.2020;Poison Girls,1442306,,1970.1980.1990.2000.2010.2020;Anthrax,3580,,1980.1990.2000.2010.2020;Rubella Ballet,409081,,1970.1980.1990.2000.2010.2020;Zounds,413308,,1970.1980.1990.2000.2010.2020;Spitboy,4306504,,1990.2000.2010.2020;Omega Tribe,1107931,,1980.1990.2000.2010.2020;Phil Free,7257592,,1970.1980.1990.2000.2010.2020;Dunstan Bruce,6729699,,1980.1990.2000.2010.2020;The Proletariat,816910,,1980.1990.2000.2010.2020;The Menstrual Cramps,11917791,1251333796,2010.2020;Dirt,4206,,1980.1990.2000.2010.2020
djent|Meshuggah,2175,17304969,1990.2000.2010.2020;Loathe,10431724,377883434,2010.2020;Vildhjarta,471299,,2000.2010.2020;Daniel Tompkins,5048076,,2000.2010.2020
industrialrock|Killing Joke,3916,14548963,1970.1980.1990.2000.2010.2020;Pop Will Eat Itself,10988,1017574,1980.1990.2000.2010.2020;Nick Holywell-Walker,11091816,,1970.1980.1990.2000.2010.2020
jungle|A Guy Called Gerald,582263,3822509,1980.1990.2000.2010.2020;Shy FX,12186,104840452,1990.2000.2010.2020;M-Beat,3146,,1990.2000.2010.2020;Ragga Twins,262590,,1980.1990.2000.2010.2020;MC Conrad,407923,,1990.2000.2010.2020;Newham Generals,261104,277728732,2000.2010.2020;Kenny Ken,405332,,1980.1990.2000.2010.2020;Grafix,1401462,,2000.2010.2020
synthwave|Gunship,7856702,988231070,2010.2020;OLLIE WRIDE,471688,,2010.2020
deathdoom|Anathema,1433,428003344,1990.2000.2010.2020;My Dying Bride,2019,,1990.2000.2010.2020;Paradise Lost,3021,6967607,1990.2000.2010.2020;Duncan Patterson,6013976,,1990.2000.2010.2020;Serenity,92242,,1990.2000.2010.2020
canterburyscene|Soft Machine,11114,,1960.1970.1980;Henry Cow,339348,,1960.1970.1980.1990.2000.2010.2020;Gilli Smyth,4490512,,1960.1970.1980.1990.2000.2010.2020;The Wilde Flowers,347442,,1960.1970.1980.1990.2000.2010.2020;Brian Hopper,4050043,,1960.1970.1980.1990.2000.2010.2020
folkpunk|The King Blues,75107,,2000.2010.2020;Patrik Fitzgerald,1597152,,1980.1990.2000.2010.2020;The Men They Couldn't Hang,332538,,1980.1990.2000.2010.2020;Crowns,439336,,2010.2020;Ferocious Dog,5013737,,1980.1990.2000.2010.2020;The Bad Shepherds,390925,,2000.2010.2020;The Tansads,1743921,,1990.2000.2010.2020;Blyth Power,796138,,1980.1990.2000.2010.2020;Los Salvadores,172933577,,2000.2010.2020;Nyah Fearties,5973076,,1980.1990.2000.2010.2020
happyhardcore|Mark Breeze,4630172,,1990.2000.2010.2020
celticpunk|Neck,274445,,1990.2000.2010.2020;Ferocious Dog,5013737,,1980.1990.2000.2010.2020
hinrg|Jimmy Somerville,3554,,1980.1990.2000.2010.2020;Pete Burns,4643650,,1970.1980.1990.2000.2010.2020;Bronski Beat,15772,15250294,1980.1990.2000.2010;Sylvester,7179,266221530,1970.1980;Hazell Dean,123302,,1970.1980.1990.2000.2010.2020;The Flirts,147159,,1980.1990.2000.2010.2020;Angie Gold,123540,,1980.1990.2000.2010.2020;Shades of love,4139853,,1970.1980.1990.2000.2010.2020
progressivehouse|Gareth Emery,97123,78422058,2000.2010.2020;Timo Maas,2923,2148591,1990.2000.2010.2020;Grum,169423,305693322,2000.2010.2020;Nathan Fake,8197,136697307,2000.2010.2020;Christian Burns,1486750,251771868,2000.2010.2020;Fuck Buttons,397088,,2000.2010;Third Party,902665,,2010.2020;Danny Howells,10055,,1990.2000.2010.2020;Melih Kor,6006864,,2010.2020;Gat Decor,256424,,2010.2020;Tilt,15162,,1990.2000.2010.2020;D.O.D,162668,,2000.2010.2020;Paolo Mojo,149772,,2000.2010.2020;Lexicon Avenue,263815,,1990.2000.2010.2020;3x3cute,169352037,1623268389,2010.2020
pubrock|Dire Straits,176,648427,1970.1980.1990;Wilko Johnson,215487,15822290,1970.1980.1990.2000.2010.2020;Dr. Feelgood,10549,14580271,1970.1980.1990.2000.2010.2020;Graham Parker,16070,13487,1970.1980.1990.2000.2010.2020;The Motors,211438,,1970.1980.1990.2000.2010.2020;Geraint Watkins,1225814,,1970.1980.1990.2000.2010.2020;Chilli Willi and the Red Hot Peppers,11702015,,1970.1980.1990.2000.2010.2020;The Winkies,4704719,,1970.1980.1990.2000.2010.2020;The Movies,330025,,1970.1980.1990.2000.2010.2020;The Derelicts,14404281,,1970.1980.1990.2000.2010.2020;Burlesque,1154624,,1970.1980.1990.2000.2010.2020
bigbeat|Groove Armada,2048,1727137,1990.2000.2010.2020;Adam F,6647,,1990.2000.2010.2020;Propellerheads,845,,1990.2000.2010.2020;Dub Pistols,13418,,1990.2000.2010.2020;Mint Royale,3441,,1990.2000.2010.2020;Lunatic Calm,3644,,1990.2000;Jon Carter,11740,,1990.2000.2010.2020;Midfield General,13329,,1990.2000.2010.2020
folktronica|alt-J,1606315,1063350762,2000.2010.2020;Beth Orton,4102,187060,1990.2000.2010.2020;Momus,202401,6428135,1990.2000.2010.2020;Tunng,11705,,2000.2010.2020;Bibio,298968,41467056,2000.2010.2020;Adem Ilhan,4477988,,2000.2010.2020;Ben Christophers,472196,,1990.2000.2010.2020;Matt Harding,1184557,,2000.2010.2020;Minute Taker,5435905,,2000.2010.2020;Bongshang,5244833,,1990.2000.2010.2020;It's Jo And Danny,3906901,,1990.2000.2010.2020;LUMP,143860,,2010.2020
goregrind|Carcass,4502,42159435,1980.1990.2000.2010.2020;Gorerotted,248803,,1990.2000.2010.2020
alternativedance|New Order,2016,176722,1980.1990.2000.2010.2020;Johnny Marr,573304,,1980.1990.2000.2010.2020;Olly Alexander (Years & Years),4023815,910604189,2010.2020;Happy Mondays,1310,5523053,1980.1990.2000.2010.2020;EMF,8433,,1980.1990.2000.2010.2020;Electronic,2841,496921,1980.1990.2000.2010.2020;Black Grape,110524,61399,1990.2000.2010.2020;The Other Two,173565,,1990.2000.2010.2020;Two Lone Swordsmen,13406,,1990.2000.2010.2020
sophistipop|Level 42,2424,,1980.1990.2000.2010.2020;Swing Out Sister,7048,50675,1980.1990.2000.2010.2020;Deacon Blue,6170,14482673,1980.1990.2000.2010.2020;Danny Wilson,242113,5414625,1980.1990.2000.2010.2020
artpop|Brian Eno,2042,38124,;10cc,6111,405340,;The The,4131,,;Let's Eat Grandma,9816210,,;Pumarosa,8887596,,;LUMP,143860,,;Audiobooks,7760576,212911790,;Sapling,49730432,1422470299,
britishblues|John Mayall,10375,44649,;Killing Floor,319490,,;Brian Knight,3169621,3194501,
etherealwave|Cocteau Twins,1041,3029779,1980.1990.2000.2010.2020;Brendan Perry,6474,3031456,1980.1990.2000.2010.2020;Elizabeth Fraser,309159,5543096,1980.1990.2000.2010.2020;The Eden House,486816,312003297,2000.2010.2020;This Burning Effigy,1242021,,1990.2000.2010.2020
liquiddrumandbass|High Contrast,1562,15578286,2000.2010.2020
boogierock|Status Quo,694,92175,1960.1970.1980.1990.2000.2010.2020;Elf,77971,,1960.1970.1980.1990.2000.2010.2020;Raging Slab,269756,,1980.1990.2000.2010.2020;Spider,366098,,1970.1980.1990.2000.2010.2020
funkyhouse|Uniting Nations,2258,,2000.2010.2020;Madison Avenue,481,894093,1990.2000;Lil Silva,400902,320747756,2000.2010.2020
streetpunk|GBH,8252,,1980.1990.2000.2010.2020;Blitz,84330232,,1980.1990.2000.2010.2020;Grade 2,8287736,1434862753,2010.2020
hardhouse|Hannah Laing,6749981,,2010.2020
newrave|Klaxons,5912,156248050,2000.2010.2020;Shitdisco,16467,,2000.2010.2020
powerelectronics|Consumer Electronics,7211610,,1980.1990.2000.2010.2020
tweepop|Talulah Gosh,1202408,,1980.1990.2000.2010.2020;Heavenly,10864328,,1980.1990.2000.2010.2020
bassline|T2,78810,,2000.2010.2020;DJ Q,367754,,2000.2010.2020
modrevival|The Jam,3944,92673,1970.1980;Secret Affair,77888,,1970.1980.1990.2000.2010.2020;The Lambrettas,412713,,1970.1980.1990.2000.2010.2020
raggajungle|Congo Natty,395949,,1990.2000.2010.2020
alternativepop|Artemas,13425147,1300620186,2010.2020;Jazmin Bean,70710222,,2020;Girli,8404150,1017101818,2010.2020;December 10,369601992,1414032285,2020;Chinchilla,4815,1455266242,2010.2020;GRACEY,4114432,1454549634,2010.2020;Gia Ford,69979412,1473540167,2010.2020;The Howl & The Hum,12191856,,2010.2020;Sapling,49730432,1422470299,2010.2020
brokenbeat|4hero,81102,412275,1990.2000.2010.2020;Zed Bias,75995,7059061,1990.2000.2010.2020
freakbeat|The Herd,175291,,1960.1970.1980.1990.2000.2010.2020
nuskoolbreaks|Chase & Status,15617,121546679,2000.2010.2020
ukrap|Example,65761,203908522,2000.2010.2020;Skepta,432022,167376669,2000.2010.2020;Rizzle Kicks,1272468,,2000.2010.2020;slowthai,9905738,1086928748,2010.2020;Lady Leshurr,869538,455574969,2000.2010.2020;J Hus,8657430,967784356,2010.2020;Tion Wayne,8686994,,2010.2020;Aitch,507896,280038430,2010.2020;Russ Millions,87033922,1502089380,2010.2020;ArrDee,14342837,,2020;Kojey Radical,8433588,,2010.2020;Dutchavelli,11350632,1172552379,2010.2020;Giggs,166190,,2000.2010.2020;Scrufizzer,1845151,,2000.2010.2020;Yxng Bane,8550304,1017327173,2010.2020;Fredo,74545,,2010.2020;Blak Twang,80648,,1990.2000.2010.2020;Dot Rotten,94780,283903158,2000.2010.2020;K Koke,1405489,,2000.2010.2020;Potter Payper,7087293,,2010.2020;Jordan Adetunji,12632339,1182288916,2010.2020;Scorcher,378425,,2000.2010.2020;BLADE BROWN,795725,,2000.2010.2020;K-Trap,12269520,,2010.2020;Black Radical MK II,254901792,,1980.1990.2000.2010.2020;M24,6920465,,2010.2020;Meekz,5560648,,2010.2020;Virus Syndicate,80898,,2000.2010.2020;Sneakbo,1443516,,2010.2020;Franko Fraize,4888115,620068383,2000.2010.2020
futuregarage|Disclosure,409796,520848228,2010.2020;Burial,6281,468355684,2000.2010.2020;Clubroot,1264103,,2000.2010.2020;Bondax,1667395,442455944,2010.2020
ukfunky|Mz Bratt,272358,,2000.2010.2020;Donae'o,174344,,2000.2010.2020;Syron,2543831,,2010.2020;Tazer,5238939,,2010.2020
scottishfolkmusic|Anne Lorne GIllies,4668525,,;Adam Sutherland,7690906,,;Off The Boat,50046502,1573165049,;Rod Paterson,541497,,
britishsoul|Jay Sean,15507,23172423,
rockandroll|Chuck Berry,2833,343170,;Fats Domino,7204,,;John Fogerty,2140,147445,;Dick Dale,16895,,;Duane Allman,133105,,;Link Wray,10461,,;Elmore James,9522,,;Duane Eddy,9047,216289,;The Big Bopper,183022,,;Social Distortion,2129,543473,;The Crickets,152095,,;Albert Collins,5020,,;Ian McLagan,581871,,;Roy Bittan,7077865,,;The Champs,84879,,;Larry Williams,81027,,;Billy Boy Arnold,93541,,;The Trashmen,2641,,;Johnnie Johnson,265696,,;Palaye Royale,4029489,508487574,;Sha Na Na,7907,7063692,;Mitch Ryder,97876,,;Bobby Day,142938,,;Barry Goldberg,122180,,;Billy Lee Riley,90860,,;Buddy Knox,6074,,;Harvey Mandel,309944,,;Sandy Nelson,133780,27758400,;Peter Wolf,266397,183722,;Wicked Lester,195752,,
rhythmandblues|B.B. King,3614,75207,;Fats Domino,7204,,;John Lee Hooker,1159,97536,;Indila,4437965,365001429,;The Moody Blues,4212,133520,;The Yardbirds,5494,,;Burna Boy,4338602,591899010,;Tito Jackson,308709,,;Taj Mahal,4418,10735,;Johnny Winter,4191,474961,;Sister Rosetta Tharpe,57107,83567,;Arilena Ara,9381666,1062883501,;Small Faces,66991,,;Elmore James,9522,,;Koko Taylor,8992,34085,;Al Kooper,71842,477578,;Martha Reeves & The Vandellas,81078,13431501,;The Shirelles,90451,,;The Drifters & Friends,8011354,,;Memphis Slim,54983,118925,;Donald Fagen,3703,,;Johnny "Guitar" Watson,300,64362016,;James Cotton,60994,46445,;Graham Bonnet,183571,16323596,;Andrae Crouch,157589,160991,;Eddie Hazel,194675,,;Siedah Garrett,159208,,;Ian McLagan,581871,,;Ronnie Lane,110675,,;The Pretty Things,97317,,
hardrock|Motörhead,2996,539605,1970.1980.1990.2000.2010;Jimi Hendrix,849,62852,1960.1970;Guns N' Roses,663,106621,1980.1990.2000.2010.2020;Black Sabbath,647,165907,1960.1970.1980.1990.2000.2010.2020;Deep Purple,864,135532,1960.1970.1980.1990.2000.2010.2020;Bon Jovi,637,122782,1980.1990.2000.2010.2020;KISS,67,118108,1970.1980.1990.2000.2010.2020;System of a Down,458,462715,1990.2000.2010.2020;Pearl Jam,1319,467464,1990.2000.2010.2020;Robert Plant,7258,,1960.1970.1980.1990.2000.2010.2020;Ronnie James Dio,1381283,909368,1960.1970.1980.1990.2000.2010;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Foo Fighters,566,6906197,1990.2000.2010.2020;Slash,10336,115556,1980.1990.2000.2010.2020;Uriah Heep,7709,139775,1960.1970.1980.1990.2000.2010.2020;Lynyrd Skynyrd,816,97262,1960.1970.1980.1990.2000.2010.2020;Chris Cornell,8547,106336,1980.1990.2000.2010;Van Halen,1168,166529,1970.1980.1990.2000.2010.2020;Jon Lord,244678,29437055,1960.1970.1980.1990.2000.2010.2020;Def Leppard,2557,117554,1970.1980.1990.2000.2010.2020;Matt Bellamy,5726418,,1990.2000.2010.2020;Billy Idol,2111,550949,1970.1980.1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Mötley Crüe,531,284113,1980.1990.2000.2010;Steve Vai,1902,465118,1970.1980.1990.2000.2010.2020;Bon Scott,417540,,1960.1970.1980;Queens of the Stone Age,1177,857919,1990.2000.2010.2020;Whitesnake,9053,107115,1970.1980.1990.2000.2010.2020;Foreigner,2310,564219,1970.1980.1990.2000.2010.2020;Status Quo,694,92175,1960.1970.1980.1990.2000.2010.2020
alternativerock|Paramore,10977,75950796,2000.2010.2020;Nirvana,415,112018,1980.1990;Coldplay,892,471744,1990.2000.2010.2020;Thirty Seconds to Mars,390183,2307416,1990.2000.2010.2020;Green Day,52,954266,1980.1990.2000.2010.2020;The Cure,381,566519,1970.1980.1990.2000.2010.2020;blink-182,409,116851,1990.2000.2010.2020;R.E.M.,129,311145,1980.1990.2000.2010;The Killers,897,6483093,2000.2010.2020;Tori Amos,283722791,163916,1970.1980.1990.2000.2010.2020;Alice in Chains,691,462221,1980.1990.2000.2010.2020;Foo Fighters,566,6906197,1990.2000.2010.2020;Morrissey,1305,383968,1970.1980.1990.2000.2010.2020;The White Stripes,636,2456318,1990.2000.2010;Imagine Dragons,416239,358714030,2000.2010.2020;Anthony Kiedis,4419421,,1980.1990.2000.2010.2020;Chris Cornell,8547,106336,1980.1990.2000.2010;The Smashing Pumpkins,193331,1646302,1980.1990.2000;The Offspring,882,2820865,1980.1990.2000.2010.2020;Sonic Youth,1302,36034,1980.1990.2000.2010;Placebo,8,649817,1990.2000.2010.2020;Liam Gallagher,1127992,1391189,1990.2000.2010.2020;Eddie Vedder,17030,267320,1970.1980.1990.2000.2010.2020;Garbage,485,109997,1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Matt Bellamy,5726418,,1990.2000.2010.2020;John Frusciante,1200,,1980.1990.2000.2010.2020;Jeff Buckley,664,872190,1990;PJ Harvey,1544,252623,1990.2000.2010.2020;Alex Turner,1195633,,2000.2010.2020
numetal|System of a Down,458,462715,1990.2000.2010.2020;Slipknot,117,6907568,1990.2000.2010.2020;KoЯn,1327,466532,1990.2000.2010.2020;Limp Bizkit,93,105544,1990.2000;Deftones,535,1092903,1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Papa Roach,89,3445763,1990.2000.2010.2020;Joe Hahn,5863386,,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Tommy Lee,386,68696,1990.2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Drowning Pool,935,95701594,1990.2000.2010.2020;Hollywood Undead,17000,,2000.2010.2020;Sevendust,3118,13125174,1990.2000.2010.2020;Ill Niño,2183,,1990.2000.2010.2020;Damageplan,4808,,2000.2010.2020;Chevelle,1328,519486,1990.2000.2010.2020;Otep,118,,2000.2010.2020;DOPE,3087,465019,1990.2000.2010.2020;Coal Chamber,3025,16638767,1990.2000.2010.2020;Ross Robinson,826668,,1990.2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Snot,3041,116200,1990;Spineshank,3020,15772823,1990.2000.2010.2020;SOiL,3056,1116779,1990.2000.2010.2020;Dave Williams,4437940,,1990.2000.2010.2020;Sonny Sandoval,4833737,,1990.2000.2010.2020;Saliva,3117,391630,1990.2000.2010.2020
housemusic|Scatman John,446,41785189,1980.1990;Nadia Ali,382905,75660765,2000.2010.2020;Frankie Knuckles,531679,4325666,1980.1990.2000.2010.2020;Melanie Thornton,1457,18013747,1990.2000;Armand van Helden,1079,7431216,1990.2000.2010.2020;Krewella,1707587,492328395,2000.2010.2020;Diana Gordon,4190701,130318917,2000.2010.2020;Crystal Waters,3444,,1980.1990.2000.2010.2020;Duck Sauce,305579,335319790,2000.2010.2020;Jody Watley,11505,328371,1980.1990.2000.2010.2020;Deee-Lite,1014,158336,1980.1990.2000.2010.2020;Roger Sanchez,3852,295630,1990.2000.2010.2020;Erick Morillo,7190,4834979,1980.1990.2000.2010.2020;Martha Wash,449154,,1980.1990.2000.2010.2020;Chris Willis,243009,,1980.1990.2000.2010.2020;Kaskade,4576,2827464,1980.1990.2000.2010.2020;Ultra Naté,9099,3692442,1980.1990.2000.2010.2020;David Morales,11600,2860081,1980.1990.2000.2010.2020;La India,487555,248953,1980.1990.2000.2010.2020;Sofi Tukker,7988922,998656537,2010.2020;Robin S,9121,,1990.2000.2010.2020;Zhu,351586,261545033,2010.2020;iiO,149,,2000.2010.2020;Marshall Jefferson,411542,14132268,1980.1990.2000.2010.2020;Jocelyn Brown,13686,7117384,1980.1990.2000.2010.2020;Cazwell,380919,129511824,2000.2010.2020;Ian Carey,73867,48611785,1990.2000.2010.2020;Larry Levan,5201125,,1980.1990.2000.2010.2020;Evelyn Thomas,17057,86497253,1980.1990.2000.2010.2020;Green Velvet,9777,4638965,1990.2000.2010.2020
deathmetal|Cannibal Corpse,2999,28692971,1980.1990.2000.2010.2020;Death,6254,,1990.2000;Napalm Death,5110,,1980.1990.2000.2010.2020;Morbid Angel,5604,40582828,1980.1990.2000.2010.2020;Obituary,10679,16645051,1980.1990.2000.2010.2020;Deicide,6459,,1980.1990.2000.2010.2020;Fear Factory,2985,15773169,1980.1990.2000.2010.2020;Six Feet Under,2995,,1990.2000.2010.2020;Nile,6461,65885099,1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;Possessed,197313,213047691,1980.1990.2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Suffocation,65989,73638605,1980.1990.2000.2010.2020;Whitechapel,123972,,2000.2010.2020;Dying Fetus,5513,,1990.2000.2010.2020;Bolt Thrower,5601,,1980.1990.2000.2010.2020;Immolation,10677,64874488,1980.1990.2000.2010.2020;Autopsy,13978,427889075,1980.1990.2000.2010.2020;Derrick Green,4811073,,1980.1990.2000.2010.2020;Benediction,65424,,1980.1990.2000.2010.2020;Brujería,14964,,1980.1990.2000.2010.2020;Karl Sanders,1335965,,1980.1990.2000.2010.2020;Vital Remains,9268,28448368,1980.1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Malevolent Creation,64112,,1980.1990.2000.2010.2020;Hate Eternal,10678,,1990.2000.2010.2020;Necrophagia,14514,,1980.1990.2000.2010.2020;Terry Butler,445218,,1980.1990.2000.2010.2020;James Murphy,327876,,1980.1990.2000.2010.2020;Incantation,54866,,1980.1990.2000.2010.2020
hardcorepunk|Dead Kennedys,683,,1970.1980;The Misfits,67275,116250,1970.1980.1990.2000.2010.2020;Black Flag,6408,6451942,1970.1980.1990.2000.2010.2020;Frank Iero,4498851,335060934,1990.2000.2010.2020;Minor Threat,2950,,1980.1990.2000.2010.2020;Anti-Flag,3036,6927028,1980.1990.2000.2010.2020;Hüsker Dü,9526,,1970.1980.1990.2000.2010.2020;Hatebreed,6021,90291,1990.2000.2010.2020;Suicidal Tendencies,1776,484609,1980.1990.2000.2010.2020;George Fisher,1316535,,1980.1990.2000.2010.2020;GG Allin,15503,,1970.1980.1990.2000.2010.2020;Bad Brains,8302,6562656,1970.1980.1990.2000.2010.2020;A Day to Remember,17003,59925710,2000.2010.2020;Descendents,7384,,1970.1980.1990.2000.2010.2020;The Lemonheads,8016,312507,1980.1990.2000.2010.2020;Biohazard,7282,192082,1980.1990.2000.2010.2020;Lagwagon,1485,,1990.2000.2010.2020;The Distillers,1072,,1990.2000.2010.2020;Embrace,1510,,1980;Neurosis,2981,,1980.1990.2000.2010.2020;Rites of Spring,1021335,,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Snot,3041,116200,1990;Thursday,1204,,1990.2000.2010.2020;Scream,111330,,1980.1990.2000.2010.2020;Circle Jerks,8255,6549988,1970.1980.1990.2000.2010.2020;Earth Crisis,1322,,1980.1990.2000.2010.2020;Sick of It All,675,730832,1980.1990.2000.2010.2020;Mike D,389210251,1646443127,1970.1980.1990.2000.2010.2020;Cro-Mags,8917,4110585,1980.1990.2000.2010.2020
techno|Juan Atkins,210806,,1980.1990.2000.2010.2020;Jeff Mills,8290,,1980.1990.2000.2010.2020;Kevin Saunderson,15771,,1980.1990.2000.2010.2020;Derrick May,394099,,1980.1990.2000.2010.2020;Laurel Halo,890721,401222415,2000.2010.2020;Green Velvet,9777,4638965,1990.2000.2010.2020;Joey Beltram,165306,5429154,1990.2000.2010.2020;Inner City,11349,14570295,1980.1990.2000.2010.2020;Chris Korda,991240,,1980.1990.2000.2010.2020;Winx,64663,4938428,1990.2000.2010.2020;Moodymann,10234,,1990.2000.2010.2020;Robert Hood,182613,,1990.2000.2010.2020;Theo Parrish,5961,,1990.2000.2010.2020;Matthew Dear,13143,6947989,1990.2000.2010.2020;Blake Baxter,327765,,1980.1990.2000.2010.2020;DJ Rush,16427,,1990.2000.2010.2020;Drexciya,1321092,,1990.2000.2010.2020;Dubfire,162013,13678084,1990.2000.2010.2020;Kenny Larkin,797489,42004411,1990.2000.2010.2020;Chris Brann,1674255,,1990.2000.2010.2020;Daniel Bell,183476,,1990.2000.2010.2020;Eddie Fowlkes,4384212,,1980.1990.2000.2010.2020;Dopplereffekt,3540,,1990.2000.2010.2020;Jimmy Edgar,2724,64858222,1990.2000.2010.2020;ADULT.,7371,3432062,1990.2000.2010.2020;Proyecto Uno,194029,,1980.1990.2000.2010.2020;DJ Pierre,66208,,1980.1990.2000.2010.2020;Frankie Bones,189470,,1980.1990.2000.2010.2020;Steve Stoll,176172,,1980.1990.2000.2010.2020;Fred Giannelli,10177,,1980.1990.2000.2010.2020
poprock|Paramore,10977,75950796,2000.2010.2020;Ringo Starr,77974,52017,1960.1970.1980.1990.2000.2010.2020;Bon Jovi,637,122782,1980.1990.2000.2010.2020;Roger Taylor,9447,,1960.1970.1980.1990.2000.2010.2020;Imagine Dragons,416239,358714030,2000.2010.2020;Stevie Nicks,209,147875,1960.1970.1980.1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Linda McCartney,211407,,1970.1980.1990;Tenacious D,445,1166315,1990.2000.2010.2020;Lewis Capaldi,12088868,1213405916,2010.2020;Travis,1295,475835,1990.2000.2010.2020;Jack Johnson,896,909253,1990.2000.2010.2020;Christine McVie,158697,186919,1960.1970.1980.1990.2000.2010.2020;Katrina & The Waves,183587,15878468,1980.1990;Phoebe Bridgers,1058631,697833299,2010.2020;LP,112259,516169807,2000.2010.2020;Wings,2709,,1970.1980;OK Go,1279,564656,1990.2000.2010.2020;All Time Low,13191,167375968,2000.2010.2020;Survivor,39,3713599,1970.1980.1990.2000.2010.2020;HAIM,93674,164483115,2000.2010.2020;Kris Allen,247378,,2000.2010.2020;Lucinda Williams,6981,267658,1970.1980.1990.2000;Steve Lukather,13055,,1970.1980.1990.2000.2010.2020;Counting Crows,321,35719,1990.2000.2010.2020;Laura Marling,211392,267087057,2000.2010.2020;Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Steve Porcaro,1294597,,1970.1980.1990.2000.2010.2020;Liz Phair,2280,,1990.2000.2010.2020
ragtime|Scott Joplin,9140,178430,;Jelly Roll Morton,57544,,;Mississippi John Hurt,54188,,;James P. Johnson,82035,,;Scott Bradlee's Postmodern Jukebox,7799524,,;Zez Confrey,93058,,;Dorothy Donegan,73246,,;Felix Arndt,93060,,;Tom Brier,1075838,211056631,;Roy Bargy,302720,,;Abe Holzmann,1260527,,;Artie Matthews,1639035,,;Arthur Marshall,1356844,,;Max Morath,241832,,;Charles Thompson,1639106,,;Marvin Ash,2771361,,;Mike Bernard,1238615,,;Fred Van Eps,82372,,;Pete Hampton,5293483,,;Terry Waldo,3392771,,;Jay Roberts,3359891,,;Nat Johnson,1045329,,;Robert Hampton,88265,,;Harry Kelly,5808782,,
folkrock|Robert Plant,7258,,;R.E.M.,129,311145,;Simon & Garfunkel,2707,,;Jeff Buckley,664,872190,;PJ Harvey,1544,252623,;Crosby  Stills  Nash & Young,5367,,;Bonnie Raitt,199,22677,;Mumford & Sons,288092,307699986,;The Byrds,2939,462274,;Ani Difranco,291047,3627568,;T. Rex,1206,5132974,;The Traveling Wilburys,449941,,;Greg Lake,182961,,;Rodriguez,151551,410655634,;Melissa Etheridge,3142,117519,;Buffalo Springfield,905,612440,;Phil Ochs,65799,35636,;Ben Harper,249,644708,;Jim Croce,686,19523393,;Richie Havens,6193,345378,;Country Joe McDonald,10366,,;Bright Eyes,947,6547614,;Devendra Banhart,2689,,;Ann Wilson,12964,1153926,;Nancy Wilson,131048032,,;Warren Zevon,2560,,;Greta Van Fleet,5674606,646178956,;Ben Howard,401577,432957499,;Fleet Foxes,74444,275727569,;Fairport Convention,74254,,
progressivemetal|Dream Theater,828,730091,1980.1990.2000.2010.2020;Avenged Sevenfold,406,6766228,1990.2000.2010.2020;TOOL,689,140870416,1990.2000.2010.2020;John Petrucci,5580,6910560,1980.1990.2000.2010.2020;Mike Portnoy,1255743,,1980.1990.2000.2010.2020;Mastodon,9267,65922937,2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Symphony X,3797,181601973,1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Jordan Rudess,823745,,1980.1990.2000.2010.2020;Queensrÿche,6016,165176,1980.1990.2000.2010.2020;Nevermore,6580,18030088,1990.2000.2010.2020;Liquid Tension Experiment,2090,149011322,1990.2000.2010.2020;Savatage,3708,154040,1980.1990.2000.2010.2020;Russell Allen,619191,,1990.2000.2010.2020;Michael Romeo,5469385,,1990.2000.2010.2020;Fates Warning,13134,56820038,1980.1990.2000.2010.2020;Atheist,14474,,1980.1990.2000.2010.2020;Bumblefoot,1991,,1980.1990.2000.2010.2020;Animals as Leaders,419615,311508570,2000.2010.2020;Spock's Beard,1229,,1990.2000.2010.2020;Between the Buried and Me,9493,107404782,2000.2010.2020;Polyphia,6241820,,2010.2020;Charlie Dominici,4492705,,1980.1990.2000.2010.2020;Kip Winger,275667,,1980.1990.2000.2010.2020;Warrel Dane,161294,,1980.1990.2000.2010.2020;Cynic,148026,,1980.1990.2000.2010.2020;Baroness,390039,260990514,2000.2010.2020;Michael Pinnella,619189,,1990.2000.2010.2020;Jim Matheos,5171066,,1980.1990.2000.2010.2020
alternativemetal|System of a Down,458,462715,1990.2000.2010.2020;Slipknot,117,6907568,1990.2000.2010.2020;KoЯn,1327,466532,1990.2000.2010.2020;Rage Against the Machine,113,899409,1990.2000;Alice in Chains,691,462221,1980.1990.2000.2010.2020;Deftones,535,1092903,1980.1990.2000.2010.2020;TOOL,689,140870416,1990.2000.2010.2020;Disturbed,2127,156807,1990.2000.2010.2020;Anthrax,3580,80417,1980.1990.2000.2010.2020;Taylor Hawkins,389982,211475537,1990.2000.2010.2020;John Dolmayan,4501946,1491251578,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Black Veil Brides,443035,276789923,2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Alter Bridge,2092,73789273,2000.2010.2020;Five Finger Death Punch,158710,258875116,2000.2010.2020;Billy Corgan,1600,,1980.1990.2000.2010.2020;Mudvayne,1205,468521,1990.2000.2010;Stone Sour,3701,16643509,1990.2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Jerry Cantrell,3122,462225,1980.1990.2000.2010.2020;Daron Malakian and Scars On Broadway,14449347,,2000.2010.2020;Flyleaf,5304,27653104,2000.2010.2020;Myles Kennedy,489858,471321,1980.1990.2000.2010.2020;Sevendust,3118,13125174,1990.2000.2010.2020;Shinedown,6691,1883858,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Halestorm,108493,3969358,1990.2000.2010.2020;Alien Ant Farm,420,3446405,1990.2000.2010.2020
industrialmetal|Rammstein,464,408932,1990.2000.2010.2020;Marilyn Manson,482,,1980.1990.2000.2010.2020;Christoph Schneider,5175696,,1990.2000.2010.2020;OOMPH!,7957,19608482,1980.1990.2000.2010.2020;Fear Factory,2985,15773169,1980.1990.2000.2010.2020;Killing Joke,3916,14548963,1980.1990.2000.2010.2020;Ministry,677,,1980.1990.2000.2010.2020;In This Moment,13623,204641943,2000.2010.2020;In Extremo,4201,13081290,1990.2000.2010.2020;Emigrate,15964,261362717,2000.2010.2020;DOPE,3087,465019,1990.2000.2010.2020;White Zombie,3006,115954,1980.1990;Eisbrecher,5579,120379659,2000.2010.2020;Godflesh,16614,,1980.1990.2000.2010.2020;Lindemann,4770475,19561015,2010.2020;Prong,12970,484949,1980.1990.2000.2010.2020;Nailbomb,16484,,1990.2000.2010.2020;Spineshank,3020,15772823,1990.2000.2010.2020;Mushroomhead,3178,89455,1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Megaherz,7658,,1990.2000.2010.2020;Powerman 5000,3825,1093515,1990.2000.2010.2020;Pitchshifter,8028,,1980.1990.2000.2010.2020;American Head Charge,3044,414890,1990.2000.2010.2020;Hanzel und Gretyl,3116,,1990.2000.2010.2020;Pigface,13082,44134173,1990.2000.2010.2020;Device,145298,,2010.2020;Genitorturers,5213,,1990.2000.2010.2020;Terminal Choice,15786,,1990.2000.2010.2020;Lucia Cifarelli,146186,,1980.1990.2000.2010.2020
swing|Duke Ellington,57504,39525,;Glenn Miller,1831,75190508,;Dexter Gordon,133534,,;Benny Carter,15286,,;Roy Eldridge,57547,,;The Andrews Sisters,10625,25745,;Gene Krupa,57503,,;Clark Terry,56926,,;Stan Kenton,55673,,;Jamie Cullum,1654,6934831,;Roland Kirk,56924,723069,;Zoot Sims,5354,,;Cedar Walton,13028,,;Bucky Pizzarelli,442195,,;Louie Bellson,74580,,;Billy Higgins,344261,,;Bobby Hutcherson,11940,58090,;Charlie Barnet,57518,,;Scott Bradlee's Postmodern Jukebox,7799524,,;Frank Foster,56925,,;Les Brown,77544,,;Jimmy Scott,64739,,;Helen Forrest,86373,25702,;Mundell Lowe,303398,,;John Surman,80908,,;Don Byas,57559,,;Illinois Jacquet,58321,,;Pete Rugolo,1231612,,;Jaroslav Ježek,123127,,;Norman Brown,13030,152203,
metalcore|Avenged Sevenfold,406,6766228,1990.2000.2010.2020;Lamb of God,2216,18758452,1990.2000.2010.2020;Alissa White-Gluz,4601876,,2000.2010.2020;As I Lay Dying,3823,54266496,2000.2010.2020;Hatebreed,6021,90291,1990.2000.2010.2020;Escape the Fate,12882,145719026,2000.2010.2020;Converge,2986,15405383,1990.2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Blessthefall,13114,202971163,2000.2010.2020;In This Moment,13623,204641943,2000.2010.2020;Underoath,4338,1750355,1990.2000.2010.2020;The Agonist,168263,259346705,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;Motionless In White,131886,266666216,2000.2010.2020;The Devil Wears Prada,68213,189224243,2000.2010.2020;August Burns Red,14046,47796394,2000.2010.2020;Shadows Fall,4504,18090585,1990.2000.2010.2020;We Came As Romans,356815,314821088,2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Darkest Hour,8254,15366902,1990.2000.2010.2020;36 Crazyfists,3054,6338556,1990.2000.2010.2020;Between the Buried and Me,9493,107404782,2000.2010.2020;D.R.I.,94969,15151171,1980.1990.2000.2010.2020;Earth Crisis,1322,,1980.1990.2000.2010.2020;Born Of Osiris,67792,,2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Norma Jean,2174,1154303017,1990.2000.2010.2020;Bad Omens,9700940,467610583,2010.2020;Demon Hunter,3692,,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020
glammetal|Bon Jovi,637,122782,1980.1990.2000.2010.2020;Slash,10336,115556,1980.1990.2000.2010.2020;David Coverdale,13663,13563857,1970.1980.1990.2000.2010.2020;Mötley Crüe,531,284113,1980.1990.2000.2010;Black Veil Brides,443035,276789923,2000.2010.2020;Tommy Lee,386,68696,1980.1990.2000.2010.2020;Twisted Sister,3004,149786,1970.1980.1990.2000.2010;Skid Row,3019,,1980.1990.2000.2010.2020;W.A.S.P.,3016,3202725,1980.1990.2000.2010.2020;Poison,5733,490189,1980.1990.2000.2010.2020;Vince Neil,15924,25328202,1980.1990.2000.2010.2020;Cinderella,8397,32317,1980.1990.2000.2010.2020;Rick Allen,4658437,,1970.1980.1990.2000.2010.2020;Extreme,527,106804,1980.1990.2000.2010.2020;Bruce Kulick,246430,5297280,1970.1980.1990.2000.2010.2020;Dokken,5294,578830,1970.1980.1990.2000.2010.2020;Quiet Riot,5732,548598,1970.1980.1990.2000.2010.2020;L.A. Guns,94963,,1980.1990.2000.2010.2020;Ratt,7738,562965,1970.1980.1990.2000.2010.2020;Phil Collen,250824,,1970.1980.1990.2000.2010.2020;Gorky Park,145996,14447889,1980.1990.2000;Winger,3427,555800,1980.1990.2000.2010.2020;White Lion,5290,555580,1980.1990.2000.2010.2020;Butch Walker,8232,,1980.1990.2000.2010.2020;Tesla,7117,113592,1980.1990.2000.2010.2020;Warrant,8202,1263236412,1980.1990.2000.2010.2020;Steel Panther,288251,302709189,2000.2010.2020;Reb Beach,246429,,1980.1990.2000.2010.2020;Murderdolls,3219,,2000.2010.2020;Faster Pussycat,64513,,1980.1990.2000.2010.2020
garagerock|The White Stripes,636,2456318,;The Strokes,569,560289,;The Black Keys,2483,5893059,;Yeah Yeah Yeahs,964,1265171,;Julian Casablancas,295821,560395,;Eagles of Death Metal,5508,55046883,;The Kills,1068,5543013,;Dan Auerbach,167562,187520244,;Albert Hammond Jr.,9293,3128863,;Alison Mosshart,1202417,128766788,;The Shaggs,2347,240233,;Crazy Horse,64747,108324,;Kim Fowley,55177,,;The Sonics,2956,,;The Modern Lovers,7527,,;Jerry Harrison,64517,,;Arthur Lee,83735,,;The Kingsmen,2201,,;Palaye Royale,4029489,508487574,;Jack Lawrence,555081,,;Count Five,293438,,;? and the Mysterians,5400,,;Dengue Fever,6572,2952250,;The Standells,4243,,;The Music Machine,4258,,;Death,57032252,,;Jay Reatard,94386,195342334,;The Greenhornes,2018,,;The Detroit Cobras,4428,13830404,;The Flock,71546,,
newagemusic|Jack DeJohnette,78606,125516,;Bradley Joseph,96416,,;George Winston,5693,12814,;Gary Wright,16592,168133,;Paul Horn,98767,,;David Darling,14658,,;Michael Hedges,1546,368947,;Jim Brickman,13525,11955,;Kevin Kern,6030,,;John Tesh,376472,,;Will Ackerman,76205,11825,;David Arkenstone,7481,12906,;Jon Schmidt,985372,,;Omar Akram,1270185,55330606,;Tina Guo,486549,307712210,;Ray Lynch,448822,,;Armik,6570,,;Mike Marshall,343924,,;Darol Anger,76106,2548124,;Sharon Gannon,1277467,,;Scott D. Davis,1095165,,;Constance Demby,1301845,,;David Lanz,7305,,;Diane Arkenstone,17332,,;Bob Alcivar,129002,,;Liz Story,69968,,;2002,60601,,;Eric Tingstad,243602,,;Hans Christian,655185,,;Paul Adams,344585,,
groovemetal|Slipknot,117,6907568,1990.2000.2010.2020;Pantera,2969,1503192830,1990.2000;Anthrax,3580,80417,1990.2000.2010.2020;Lamb of God,2216,18758452,1990.2000.2010.2020;Machine Head,536,16638695,1990.2000.2010.2020;Soulfly,537,15772893,1990.2000.2010.2020;Five Finger Death Punch,158710,258875116,2000.2010.2020;Fear Factory,2985,15773169,1990.2000.2010.2020;Six Feet Under,2995,,1990.2000.2010.2020;Black Label Society,822,2778807,1990.2000.2010.2020;DevilDriver,2997,17407176,2000.2010.2020;Damageplan,4808,,2000.2010.2020;Cavalera Conspiracy,68247,273152410,2000.2010.2020;Rex Brown,5105294,30468285,1990.2000.2010.2020;White Zombie,3006,115954,1990;Biohazard,7282,192082,1990.2000.2010.2020;Chimaira,2998,,1990.2000.2010.2020;Prong,12970,484949,1990.2000.2010.2020;Derrick Green,4811073,,1990.2000.2010.2020;Brujería,14964,,1990.2000.2010.2020;Hellyeah,11991,215827435,2000.2010.2020;Fight,65923,504021,1990.2000.2010.2020;Demon Hunter,3692,,2000.2010.2020;Mark Morton,1117874,,1990.2000.2010.2020;Grip Inc.,2970,,1990.2000.2010.2020;Exhorder,16377,,1990.2000.2010.2020;Divine Heresy,16997,,2000.2010.2020;Bad Wolves,8156852,1005229146,2010.2020;D.D. Verni,4596025,,1990.2000.2010.2020;Vision of Disorder,6996,,1990.2000.2010.2020
poppunk|Green Day,52,954266,1980.1990.2000.2010.2020;Ramones,1725,60715,1970.1980.1990.2000.2010.2020;blink-182,409,116851,1990.2000.2010.2020;Sum 41,459,249591,1990.2000.2010.2020;The Offspring,882,2820865,1980.1990.2000.2010.2020;Fall Out Boy,404,28673423,2000;Gerard Way,4408508,312362350,2000.2010.2020;Good Charlotte,703,468788,1990.2000.2010.2020;Lostprophets,704,473514,1990.2000.2010;+44,9141,,2000;All Time Low,13191,167375968,2000.2010.2020;Anti-Flag,3036,6927028,1980.1990.2000.2010.2020;Jimmy Eat World,346,,1990.2000.2010.2020;Yellowcard,1184,2307230,1990.2000.2010.2020;New Found Glory,5700,65551,1990.2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;The Presidents of the United States of America,2096,,1990.2000.2010.2020;Cobra Starship,12108,174835391,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;We The Kings,215430,264468838,2000.2010.2020;Mayday Parade,13170,192466619,2000.2010.2020;Alkaline Trio,944,2901509,1990.2000.2010.2020;Skye Sweetnam,3136,,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Anberlin,8633,16269045,2000.2010.2020;Pete Shelley,74681,40704860,1970.1980.1990.2000.2010;Hey Monday,390115,,2000.2010.2020;Spencer Smith,4596427,,2000.2010.2020;Goldfinger,2128,2089079,1990.2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020
countryrock|The Traveling Wilburys,449941,,1980.1990;Rascal Flatts,315,,1990.2000.2010.2020;Clarence White,15640,,1960.1970.1980.1990.2000.2010.2020;Jerry Jeff Walker,64401,,1960.1970.1980.1990.2000.2010;Nitty Gritty Dirt Band,131702,166718,1960.1970.1980.1990.2000.2010.2020;Billy Swan,1933,,1960.1970.1980.1990.2000.2010.2020;Cody Johnson,883421,,2000.2010.2020;John Dawson,3494711,,1960.1970.1980.1990.2000.2010.2020;Pure Prairie League,76264,,1970.1980.1990.2000.2010.2020;Dave Cobb,4596440,,2000.2010.2020;Chris Ethridge,4429149,,1960.1970.1980.1990.2000.2010.2020;Brantley Gilbert,392220,307320442,2000.2010.2020;Paul Cotton,812913,,1960.1970.1980.1990.2000.2010.2020;Michael Bacon,402035,,1960.1970.1980.1990.2000.2010.2020;Rusty Young,1541722,,1960.1970.1980.1990.2000.2010.2020;Lone Justice,110627,,1980.1990.2000.2010.2020;Dillard & Clark,152102,13497811,1960.1970.1980.1990.2000.2010.2020;Jason Ringenberg,424070,,1980.1990.2000.2010.2020;Jason Meadows,393385,,2000.2010.2020;Stephen Wilson Jr.,61868102,,1990.2000.2010.2020;Rachele Lynae,2045961,,2010.2020;Treaty Oak Revival,82716032,,2010.2020;The Rowans,64731,,1970.1980.1990.2000.2010.2020;The Defibulators,100121,,2000.2010.2020;Area Code 615,1413224,,1960.1970.1980.1990.2000.2010.2020;Illinois Speed Press,127719172,,1960.1970.1980.1990.2000.2010.2020;LOCASH,7641820,,2000.2010.2020;Christian Parker,4569158,306161735,1980.1990.2000.2010.2020;Athens Creek,13702225,,2010.2020;Florry,4522234,1437190377,2010.2020
spirituals|Mahalia Jackson,71446,26168,;Marion Williams,103537,,;Zeal & Ardor,11337058,1130919616,;Calvin Earl,4968611,,
trapmusic|BLACKPINK,10803980,1141774019,2010.2020;Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;21 Savage,6853403,894820464,2010.2020;Future,165930,128050210,2000.2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Central Cee,12096038,1085149646,2010.2020;Yeat,13639985,1318094493,2010.2020;Tommy Cash,178856,1032114578,2010.2020;Lil Baby,398521,1276656483,2010.2020;Takeoff,1622596,398509267,2000.2010.2020;Don Toliver,13631667,1237012992,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Bhad Bhabie,13063447,1273328403,2010.2020;Metro Boomin,4968870,670534462,2000.2010.2020;Booba,390,26485617,1990.2000.2010.2020;Desiigner,9551192,,2010.2020;Offset,68334,3973268,2000.2010.2020;Bryson Tiller,7004075,642591128,2010.2020;Fetty Wap,7200950,872900424,2010.2020;Gunna,4344192,1236267297,2010.2020;Paulo Londra,12637039,1275513130,2010.2020;Swae Lee,7627172,922547500,2010.2020;Rae Sremmurd,5575762,829356035,2010.2020;Mike Will Made-It,5147523,511333957,2010.2020;Ski Mask the Slump God,11347866,1174308445,2010.2020;Latto,9551216,419799506,2010.2020;Lil Tecca,14492701,1366503504,2010.2020;Ken Carson,2568121,1434801023,2010.2020
dancepop|Backstreet Boys,330,217039,1990.2000.2010.2020;Ava Max,12948083,1265164818,2010.2020;The Pussycat Dolls,83,23331509,2000.2010.2020;Gloria Gaynor,303,136869,1980.1990.2000.2010.2020;Meghan Trainor,1181430,348580754,2000.2010.2020;*NSYNC,520,,1990.2000.2010.2020;Austin Mahone,3899911,426978015,2010.2020;Little Eva,6179,,1980.1990.2000;Danity Kane,4603,178426569,2000.2010.2020;Uffie,5317,203685305,2000.2010.2020;Olivia O'Brien,8589578,1023538468,2010.2020;salem ilese,96613542,1516431117,2010.2020;Sub Urban,7815200,429426385,2010.2020;Was (Not Was),81241,,1980.1990.2000.2010.2020;6arelyhuman,104184072,1527936639,2010.2020;David Cole,193857,,1980.1990.2000.2010.2020;Debbie Deb,366556,,1980.1990.2000.2010.2020;Dino,71922,,1980.1990.2000.2010.2020;Maria Vidal,1121730,,1980.1990.2000.2010.2020;Company B,253416,,1980.1990.2000.2010.2020;Gioia Bruno,1160563,,1980.1990.2000.2010.2020
deathcore|Suicide Silence,170672,181915332,2000.2010.2020;Whitechapel,123972,,2000.2010.2020;Despised Icon,161182,64636070,2000.2010.2020;All Shall Perish,3271,64942610,2000.2010.2020;Born Of Osiris,67792,,2000.2010.2020;Slaughter to Prevail,8011234,,2010.2020;Lorna Shore,482260,385220213,2010.2020;Chelsea Grin,389545,,2000.2010.2020;Carnifex,73453,,2000.2010.2020;The Acacia Strain,398498,253042890,2000.2010.2020;Veil Of Maya,68900,189950439,2000.2010.2020;As Blood Runs Black,9392,,2000.2010.2020;Impending Doom,389544,,2000.2010.2020;Rings Of Saturn,587155,,2000.2010.2020;Oceans Ate Alaska,402540,,2010.2020;The Red Chord,128050,,1990.2000.2010.2020;Upon A Burning Body,392408,,2000.2010.2020;Infant Annihilator,4935542,,2010.2020;Animosity,81580,,2000.2010.2020;The Browning,1041170,400730252,2000.2010.2020;Arsonists Get All The Girls,161330,,2000.2010.2020;I Declare War,396686,,2000.2010.2020;Dance Club Massacre,4991914,,2000.2010.2020;Within The Ruins,167725,,2000.2010.2020;Shadow of Intent,9521234,,2010.2020;Blind Witness,163247,,2000.2010.2020;The Crimson Armada,392749,,2000.2010.2020;Killwhitneydead,81490,,2000.2010.2020;Glass Casket,2987021,,2000.2010.2020;Salt the Wound,864991,,2000.2010.2020
noiserock|Sonic Youth,1302,36034,1980.1990.2000.2010;Steve Albini,1085969,,1980.1990.2000.2010.2020;Therapy?,3586,13128523,1980.1990.2000.2010.2020;White Zombie,3006,115954,1980.1990;Helmet,2872,105500,1980.1990.2000.2010.2020;Boris,11507431,,1990.2000.2010.2020;Butthole Surfers,858,396656,1980.1990.2000.2010.2020;Nothing But Thieves,2210161,524830875,2010.2020;Big Black,10754,,1980.1990.2000.2010.2020;Health,116123,317478211,2000.2010.2020;Lightning Bolt,1715,,1990.2000.2010.2020;The Pains Of Being Pure At Heart,173600,,2000.2010.2020;A Place to Bury Strangers,17275,,2000.2010.2020;Acid Mothers Temple,301690,,1990.2000.2010.2020;Zach Hill,94496,,1990.2000.2010.2020;Future Of The Left,75836,,2000.2010.2020;Les Rallizes Denudes,6973369,,1970.1980.1990;Osees,80652472,,1990.2000.2010.2020;TODAY IS THE DAY,106043,,1990.2000.2010.2020;Unwound,2863,,1990.2000.2010.2020;Hella,10380,,2000.2010.2020;Unsane,9421,,1980.1990.2000.2010.2020;Zeni Geva,367350,,1980.1990.2000.2010.2020;Pissed Jeans,66261,157792759,2000.2010.2020;Killdozer,1134602,,1980.1990.2000.2010.2020;Fudge Tunnel,2913501,,1980.1990.2000.2010.2020;Bitch Magnet,4234165,,1980.1990.2000.2010.2020;Ground Zero,88988,,1990.2000.2010.2020;Made Out of Babies,1713,,2000.2010.2020;Oxbow,15950,,1980.1990.2000.2010.2020
posthardcore|Gerard Way,4408508,312362350,2000.2010.2020;Black Flag,6408,6451942,1980.1990.2000.2010.2020;Frank Iero,4498851,335060934,1990.2000.2010.2020;Hüsker Dü,9526,,1980.1990.2000.2010.2020;Steve Albini,1085969,,1980.1990.2000.2010.2020;At the Drive-In,1868,41990355,1990.2000.2010;Ronnie Radke,4647378,,1990.2000.2010.2020;All That Remains,12054,57844144,1990.2000.2010.2020;Escape the Fate,12882,145719026,2000.2010.2020;Falling In Reverse,1346116,439592053,2000.2010.2020;Blessthefall,13114,202971163,2000.2010.2020;Underoath,4338,1750355,1990.2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;The Red Jumpsuit Apparatus,8621,130037074,2000.2010.2020;Helmet,2872,105500,1980.1990.2000.2010.2020;Embrace,1510,,1980;Rites of Spring,1021335,,1980.1990.2000.2010.2020;We Came As Romans,356815,314821088,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Big Black,10754,,1980.1990.2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Dashboard Confessional,1349,1798548,2000.2010.2020;Bob Mould,75834,524371,1980.1990.2000.2010.2020;Brand New,946,3630732,2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Sunny Day Real Estate,3547,3248555,1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;From First to Last,5793,28673455,2010.2020;I See Stars,210223,310523954,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020
raprock|Beastie Boys,194746,1971863,1980.1990.2000.2010;Run-DMC,79236,15973,1980.1990.2000;Travie McCoy,390479,357963571,1990.2000.2010.2020;Insane Clown Posse,3804,266434,1980.1990.2000.2010.2020;Angel Haze,4026002,538165031,2010.2020;Prophets Of Rage,10726405,1137215876,2010.2020;Mike D,389210251,1646443127,1980.1990.2000.2010.2020;Flipsyde,3840,,2000.2010.2020;Cage,11587,,1990.2000.2010.2020;Lil Gnar,14274653,548373501,2010.2020;One Day As A Lion,76543,,2000.2010.2020;Shop Boyz,13281,,2000.2010.2020;Upchurch,4537842,,2010.2020;Chronic Future,7750,13331857,1990.2000.2010.2020;Kenny Mason,3774781,,2010.2020;Shootyz Groove,367725,,1990.2000.2010.2020;Trik Turner,76277,,1990.2000.2010.2020;Crucial Conflict,1266764,,1990.2000.2010.2020;Plush Sanches,14997901,1396564096,2010.2020
softrock|Simon & Garfunkel,2707,,;Stevie Nicks,209,147875,;Karen Carpenter,146035,,;Crosby  Stills  Nash & Young,5367,,;Jack Johnson,896,909253,;HAIM,93674,164483115,;Jim Croce,686,19523393,;The Doobie Brothers,1144,117992093,;Jefferson Starship,13871,200247,;Donald Fagen,3703,,;Jimmy Messina,298897,,;Casting Crowns,4000,3501817,;Jay Ferguson,66078,,;Rebekah Del Rio,8345,131427440,;Hamilton  Joe Frank & Reynolds,123450,,;Classics IV,16645,529355,;Airplay,163443,,;Lenny LeBlanc,153345,,;The Pleasure Fair,12636865,,;Droxity,10699163,1109969876,
experimentalrock|Sonic Youth,1302,36034,1980.1990.2000.2010;Dave Lombardo,997705,,1970.1980.1990.2000.2010.2020;Atoms For Peace,3629661,547192558,2000.2010.2020;Battles,1198,33568718,2000.2010.2020;Tuxedomoon,15673,,1970.1980.1990.2000.2010.2020;Liars,3174,,2000.2010.2020;Rhys Chatham,64718,,1970.1980.1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Puscifer,8030,48261730,1990.2000.2010.2020;Tomahawk,5181,,1990.2000.2010.2020;Michael Gira,8146,,1970.1980.1990.2000.2010.2020;The United States Of America,1399755,,1960;VersaEmerge,166665,,2000.2010.2020;The Voidz,4947254,,2010.2020;Avey Tare,661593,120580084,1990.2000.2010.2020;No Age,17338,252470919,2000.2010.2020;Zoot Horn Rollo,2965881,,1960.1970.1980.1990.2000.2010.2020;Man Man,69755,1320165235,2000.2010.2020;Cloud Cult,1346,4681383,1990.2000.2010.2020;Chrome,12841,,1970.1980.1990.2000.2010.2020;Yawning Man,417746,,1980.1990.2000.2010.2020;Jarboe,1580,,1980.1990.2000.2010.2020;Anton Fier,794416,,1970.1980.1990.2000.2010.2020;Comets on Fire,8930,,1990.2000.2010.2020;Dustin Kensrue,270361,,1990.2000.2010.2020;Carla Bozulich,389809,,1980.1990.2000.2010.2020;Praxis,105687,,1990.2000.2010.2020;Marnie Stern,468793,,2000.2010.2020;Dave Riley,1250221,,1970.1980.1990.2000.2010.2020;Ted Parsons,4431030,,1980.1990.2000.2010.2020
funkmetal|Rage Against the Machine,113,899409,1990.2000;Extreme,527,106804,1980.1990.2000.2010.2020;Chuck Mosley,4448056,,1980.1990.2000.2010;24-7 Spyz,159518,,1980.1990.2000.2010.2020;mordred,260801,,1980.1990.2000.2010.2020
postgrunge|Foo Fighters,566,6906197,1990.2000.2010.2020;Taylor Hawkins,389982,211475537,1990.2000.2010.2020;Creed,1783,2861519,1990.2000.2010;3 Doors Down,340,101604,1990.2000.2010.2020;Godsmack,534,250737,1990.2000.2010.2020;Breaking Benjamin,5286,3299379,1990.2000.2010.2020;Alter Bridge,2092,73789273,2000.2010.2020;Staind,373,613161,1990.2000.2010.2020;Stone Sour,3701,16643509,1990.2000.2010.2020;Flyleaf,5304,27653104,2000.2010.2020;Dead By Sunrise,282962,,2000.2010.2020;Counting Crows,321,35719,1990.2000.2010.2020;Myles Kennedy,489858,471321,1990.2000.2010.2020;Shinedown,6691,1883858,1990.2000.2010.2020;Bush,1551,154751,1990.2000.2010.2020;Daughtry,6120,748174,2000.2010.2020;Eels,668,279049,1990.2000.2010.2020;Chevelle,1328,519486,1990.2000.2010.2020;Puddle of Mudd,1070,109754,1990.2000.2010.2020;Hinder,5762,73969905,2000.2010.2020;Live,168,61027,1990.2000.2010.2020;Lacey Sturm,4486855,404046591,2000.2010.2020;Kutless,3997,,1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Candlebox,1985,1093119,1990.2000.2010.2020;The Subways,709,39949399,2000.2010.2020;Brian Marshall,4443032,,1990.2000.2010.2020;Crossfade,3645,5365062,1990.2000.2010.2020;TRUSTcompany,353,,1990.2000.2010.2020;Cold,318,435825401,1990.2000.2010.2020
stonerrock|Queens of the Stone Age,1177,857919,1990.2000.2010.2020;Kyuss,2982,,1980.1990;Clutch,5505,154628,1990.2000.2010.2020;Monster Magnet,3095,,1980.1990.2000.2010.2020;Red Fang,393428,263132120,2000.2010.2020;Fu Manchu,2874,3295575,1980.1990.2000.2010.2020;CKY,1824,91599,1990.2000.2010.2020;Nebula,58409,,1990.2000.2010.2020;Alabama Thunderpussy,5506,,1990.2000.2010.2020;Slo Burn,300091,,1990.2000.2010.2020;Acid King,478207,,1990.2000.2010.2020;Karma to Burn,10379,,1990.2000.2010.2020;Yawning Man,417746,,1980.1990.2000.2010.2020;Alfredo Hernandez,4629353,,1980.1990.2000.2010.2020;The Atomic Bitchwax,276464,,1990.2000.2010.2020;Masters of Reality,98908,,1980.1990.2000.2010.2020;Torche,60086,,2000.2010.2020;Vista Chino,4973097,,2010.2020;Mind Funk,257781,,1980.1990.2000.2010.2020;Al Cisneros,4420166,,1980.1990.2000.2010.2020;Dead Meadow,1685,,1990.2000.2010.2020;Spirit Caravan,275725,,1990.2000.2010.2020;Agents Of Oblivion,1576139,,1990.2000.2010.2020;Thin White Rope,81461,,1980.1990.2000.2010.2020;Earthlings?,328005,,1990.2000.2010.2020;ASG,3082,,2000.2010.2020;The Atlas Moth,415399,,2000.2010.2020;Crobot,5422995,,2010.2020;Bloodhorse,1263815,,2000.2010.2020;Orquesta Del Desierto,208484,,2000.2010.2020
vaporwave|Vektroid,12071490,,2000.2010.2020;Skylar Spence,7501124,,2010.2020
boogiewoogie|Fats Domino,7204,,;Albert Ammons,82030,,;Meade Lux Lewis,82847,,;Pete Johnson,82846,,;Jay McShann,66079,,;Dorothy Donegan,73246,,;Ivory Joe Hunter,57541,,;Hadda Brooks,82857,,;Cow Cow Davenport,126981,,;Hardrock Gunter,104327,,;Mitch Woods,125852,,;Jo Ann Castle,1198048,,;Bob Seeley,1305027,,;Deacon Jones,1280337,,;Mose Vinson,1037270,,;Carl Sonny Leyland,1187332,,
christianmetal|Underoath,4338,1750355,1990.2000.2010.2020;Demon Hunter,3692,,2000.2010.2020;Pillar,5724,,1990.2000.2010.2020;King's X,15704,157250,1980.1990.2000.2010.2020;Theocracy,807594,,2000.2010.2020;Narnia,97898,,1990.2000.2010.2020;Fit For A King,522946,279581764,2000.2010.2020;Haste the Day,8336,45865761,2010.2020;Disciple,70384,,1990.2000.2010.2020;Robert Sweet,4526153,,1980.1990.2000.2010.2020;Living Sacrifice,210647,,1980.1990.2000.2010.2020;Whitecross,215453,,1980.1990.2000.2010.2020;Saviour Machine,15007,,1980.1990.2000.2010.2020;Love And Death,4072448,517704185,2010.2020;Eric Clayton,5733583,,1980.1990.2000.2010.2020;Silent Civilian,391633,,2000.2010.2020;Deliverance,303157,,1980.1990.2000.2010.2020;Guardian,64362,,1980.1990.2000.2010.2020;Project 86,1258,154950,1990.2000.2010.2020;Wolves At The Gate,1456218,,2000.2010.2020;Bloodgood,614499,,1980.1990.2000.2010.2020;Christian Liljegren,8063639,,1980.1990.2000.2010.2020;Admonish,4838239,,1990.2000.2010.2020;Soul Embraced,240347,,1990.2000.2010.2020;The Showdown,242100,,1990.2000.2010.2020;Mattie Montgomery,4782294,,2000.2010.2020;Death Therapy,11645407,1188450221,2010.2020;Sacred Warrior,483279,,1980.1990.2000.2010.2020;Since October,240528,,2000.2010.2020;The Ascendicate,233442,,1990.2000.2010.2020
riotgrrrl|Bikini Kill,2013,2893586,1990.2000.2010.2020;Jack Off Jill,9266,,1990.2000.2010.2020;Team Dresch,1227215,2818938,1990.2000.2010.2020;Skating Polly,4506777,433876026,2000.2010.2020;War on Women,1702990,,2010.2020;Erin Smith,1089340,,1990.2000.2010.2020;The Shondes,380400,274853861,2000.2010.2020;Elizabeth Davis,1194115,,1990.2000.2010.2020;Partyline,63457,,2000.2010.2020;The Lippies,9652372,,2010;Agatha,111913,,2000.2010.2020
christianrock|Neal Morse,16730,80743841,1980.1990.2000.2010.2020;Lacey Sturm,4486855,404046591,2000.2010.2020;Third Day,4001,3847140,1990.2000.2010.2020;Kutless,3997,,1990.2000.2010.2020;Chris Tomlin,5520,569510,1990.2000.2010.2020;Casting Crowns,4000,3501817,1990.2000.2010.2020;Pillar,5724,,1990.2000.2010.2020;King's X,15704,157250,1970.1980.1990.2000.2010.2020;Mutemath,66022,310532354,2000.2010.2020;Fireflight,291118,49618793,1990.2000.2010.2020;Colton Dixon,4023125,508624868,2010.2020;Kevin Max,113244,635469,1980.1990.2000.2010.2020;BarlowGirl,3995,,2000.2010.2020;NEEDTOBREATHE,64337,113247214,2000.2010.2020;The Letter Black,291839,,2000.2010.2020;Jars of Clay,3096,1500683,1990.2000.2010.2020;Decyfer Down,151221,,1990.2000.2010.2020;The Almost,14286,171357442,2000.2010.2020;The Afters,5303,41625193,1990.2000.2010.2020;As Cities Burn,211371,66329417,2000.2010.2020;Tauren Wells,4832422,433402803,2000.2010.2020;Audio Adrenaline,4005,633328,1980.1990.2000.2010.2020;Bride,242765,,1980.1990.2000.2010.2020;Guardian,64362,,1980.1990.2000.2010.2020;Resurrection Band,1297030,,1970.1980.1990.2000.2010.2020;Project 86,1258,154950,1990.2000.2010.2020;Brandon Lake,10143716,1050382282,2010.2020;Geoff Moore,265355,,1980.1990.2000.2010.2020;Margaret Becker,241969,824727,1980.1990.2000.2010.2020;Noah Henson,4501929,,1990.2000.2010.2020
cooljazz|Thelonious Monk,5136,45058,;Dave Brubeck,4080,545242,;Bill Evans,2060,117975,;Sarah Vaughan,2393,79995,;Joe Zawinul,64415,,;Gerry Mulligan,57557,117287,;Jim Hall,15520,,;Steve Gadd,151046,4054304,;Modern Jazz Quartet,57597,489297,;Bob James,4757,,;Dorothy Ashby,7966,2778672,;Bud Shank,88397,,;Mundell Lowe,303398,,;Bob Cooper,187318,,;Larry Bunker,4268105,,;Chuck Loeb,7565,875074,;Steve Grossman,54895,,;Hal McKusick,156302,,;Pete Jolly,173799,,;Bill Perkins,86782,,;Monty Budwig,4018894,,
easylistening|Carpenters,3102,,;Burt Bacharach,7175,39042,;Kenny G,523,17026,;Johnny Mathis,6299,462599,;Chris Botti,6321,38341,;Percy Faith,14232,910010,;Billy Vaughn,95390,,;Captain & Tennille,5735,1346028,;Patrick Williams,14079,,;The Sandpipers,145982,,;George Greeley,1233658,,;Billy Childs,127514,,;Charles Magnante,303826,,;Catherine Porter,1297869,,;David Carroll,150020,,;Nick Palance,5537829,,;David Young,1119990,,;Carmen Harra,5107936,,;Droxity,10699163,1109969876,;Karen Wyman,143061182,,
gangstarap|The Notorious B.I.G.,2519,5499810,1990;N.W.A,1004,569363,1980.1990.2000;Wu-Tang Clan,273,200986,1990.2000.2010.2020;D12,417645,,1990.2000.2010;G-Unit,2544,,1990.2000.2010.2020;Mobb Deep,2513,30828476,1990.2000.2010;Lloyd Banks,737,5499815,1990.2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Fabolous,74,204891,1990.2000.2010.2020;Schoolboy Q,1057597,333097675,2000.2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Twista,298,745519,1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Outlawz,11767,,1990.2000.2010.2020;Prodigy,12000,,1990.2000.2010;Westside Connection,9139,,1990.2000;Daz Dillinger,11708,,1990.2000.2010.2020;Clipse,6840,627567,1990.2000.2010;213,783,,1990.2000.2010;Ill Bill,6490,,1980.1990.2000.2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Trick Trick,379,,1990.2000.2010.2020
experimentalmusic|Young Thug,1590752,81886939,;Morton Feldman,1330459,,;Scott Walker,7526,13432236,;Crystal Castles,9222,,;Diamanda Galás,1833,,;Mr. Bungle,2193,161620,;Butthole Surfers,858,396656,;Panda Bear,13456,24281998,;Marc Ribot,10431,,;Jim O'Rourke,5548,,;E.S. Posthumus,2427,,;Coil,8356,,;Deerhoof,6051,,;Christian Wolff,880037,,;Yeasayer,17135,,;Ikue Mori,877434,,;David Tudor,264706,5558308,;Son Lux,1256645,272690127,;Napoleon Murphy Brock,893696,,;Earle Brown,1084743,,;Dirty Projectors,16935,42056970,;Earth,64705,3251807,;Boyd Rice,60612,,;100 gecs,57379042,1449519176,;Bill Nelson,80941,,;Arthur Russell,4725,,;Danielle Dax,6877,,;Richard H. Kirk,998547,,;Nurse With Wound,72213,,;Buck 65,1223,,
sludgemetal|Mastodon,9267,65922937,2000.2010.2020;DOWN,7274,,1990.2000.2010.2020;Dale Crover,5239950,,1990.2000.2010.2020;Corrosion of Conformity,2484,485858,1990.2000.2010.2020;Neurosis,2981,,1990.2000.2010.2020;Acid Bath,7279,,1990;EyeHateGod,3046,21479131,1990.2000.2010.2020;Crowbar,7261,,1990.2000.2010.2020;High On Fire,60087,,1990.2000.2010.2020;Baroness,390039,260990514,2000.2010.2020;Superjoint,10950984,,1990.2000.2010.2020;Code Orange,10094266,,2000.2010.2020;Kylesa,418421,,2000.2010.2020;Kirk Windstein,984753,,1990.2000.2010.2020;Soilent Green,62782,,1990.2000.2010.2020;Scott Kelly,666762,,1990.2000.2010.2020;Burning Witch,1604650,,1990.2000.2010.2020;Torche,60086,,2000.2010.2020;Will Haven,6922,,1990.2000.2010.2020;Made Out of Babies,1713,,2000.2010.2020;Black Cobra,390188,,2000.2010.2020;Weedeater,127766,,1990.2000.2010.2020;16,403075,,1990.2000.2010.2020;Kingdom of Sorrow,422154,,2000.2010.2020;Black Tusk,393267,,2000.2010.2020;Battle Of Mice,1258518,,2000.2010.2020;Mouth of the Architect,390446,,2000.2010.2020;Primitive Man,5010448,,2010.2020;Thou,262934,,2000.2010.2020;Big Business,60083,,2000.2010.2020
crustpunk|Amebix,421698,,1980.1990.2000.2010.2020;Tragedy,118113,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020;His Hero Is Gone,534289,,1990;Dropdead,390777,,1990.2000.2010.2020;Antisect,13176021,,1980.1990.2000.2010.2020;Fall Of Efrafa,9265402,,2000.2010.2020;Black Breath,391404,,2000.2010.2020;Behind Enemy Lines,67248062,,2000.2010.2020;Young And In The Way,1589235,,2000.2010.2020;Scissorfight,1300971,,1990.2000.2010.2020;Early Graves,434029,,2000.2010.2020;Moral Pollution,193395797,1659682424,2020;Trappist,4268588,585398335,2010.2020
neoclassicalmetal|Symphony X,3797,181601973,1990.2000.2010.2020;Jason Becker,1901,,1980.1990.2000.2010.2020;Michael Angelo Batio,12102,,1980.1990.2000.2010.2020;Tony MacAlpine,647862,,1980.1990.2000.2010.2020;The Great Kat,6800607,,1980.1990.2000.2010.2020;Angel Vivaldi,469119,276223670,2000.2010.2020;Ring of Fire,394527,,2000.2010.2020
postmetal|deafheaven,522414,,2010.2020;Neurosis,2981,,1990.2000.2010.2020;Scott Kelly,666762,,1990.2000.2010.2020;Red Sparowes,2869,,2000.2010.2020;If These Trees Could Talk,466684,,2000.2010.2020;Julie Christmas,8540376,,2000.2010.2020;Svalbard,4174400,,2010.2020;Made Out of Babies,1713,,2000.2010.2020;A Storm of Light,424515,,2000.2010.2020;Fall Of Efrafa,9265402,,2000.2010.2020;Panopticon,565916,,2000.2010.2020;Primitive Man,5010448,,2010.2020;Infant Island,48981551,,2010.2020;Bossk,1332991,,2000.2010.2020;Giant Squid,416091,,2000.2010.2020;JUNIUS,178545,,2000.2010.2020;King Woman,5054626,,2000.2010.2020;Underdark,5025725,,2010.2020;Rinoa,392134,,2000.2010.2020;Dvne,8289498,,2010.2020;Baron Grod,310732511,,2000.2010.2020;Gigantic Brain,5571708,,2000.2010.2020;Zozobra,1422381,,2000.2010.2020;Eight Bells,5203541,,2010.2020;Spotlights,4174661,,2010.2020;Spylacopa,7537386,,2000.2010.2020;Corridoré,70987352,1475116328,2010.2020;Shockpowder,12734703,1254349731,2010.2020
powerpop|Paramore,10977,75950796,;Blondie,425,1012882,;The Bangles,994,3932789,;Kaiser Chiefs,285,39362944,;Eric Carmen,3166,20534,;John Entwistle,366698,,;OK Go,1279,564656,;The 1975,3583591,542640016,;Jimmy Eat World,346,,;Rivers Cuomo,75215,24938402,;Badfinger,8257,20404639,;The Go-Go's,5255,43033,;R5,1103947,360515060,;Big Star,2411,2351764,;The Rembrandts,1338,158524,;The Lemonheads,8016,312507,;The Osmonds,72430,250075,;Cassadee Pope,2471031,292026236,;The Knack,4660,6545169,;Adam Schlesinger,561849,,;XTC,2158,,;Pete Shelley,74681,40704860,;Hey Monday,390115,,;The Click Five,3835,,;Andrew W.K.,3688,2400799,;Bob Mould,75834,524371,;Sugarcult,840,5548611,;hellogoodbye,950,,;Cute Is What We Aim For,14464,159378970,;Tom Evans,1046154,,
bubblegummusic|The Osmonds,72430,250075,;The Archies,5378,,;The Cowsills,134466,409774,;1910 Fruitgum Company,76301,,;Ohio Express,94621,,;Sir Babygirl,48454472,1408789408,;Box Elders,398899,,
nowave|Sonic Youth,1302,36034,1980.1990.2000.2010;Arto Lindsay,4954,,1970.1980.1990.2000.2010.2020;James Chance,390833,,1970.1980.1990.2000.2010;Cristina,160865432,,1970.1980.1990.2000.2010.2020;Material,17245,,1970.1980.1990.2000.2010.2020;Robin Crutchfield,1101499,,1970.1980.1990.2000.2010.2020;Konk,1132785,,1980.1990.2000.2010.2020;Stick Men,398097,,1980.1990.2000.2010.2020;The Scissor Girls,96850,,1990.2000.2010.2020;Jeff and Jane Hudson,4424785,,1980.1990.2000.2010.2020
rapmetal|Insane Clown Posse,3804,266434,1980.1990.2000.2010.2020;Sonny Sandoval,4833737,,1990.2000.2010.2020;3rd Strike,453550,,1990.2000.2010.2020;Shuvel,395432,,1990.2000.2010.2020;Sutter Kain,1501204,,1990.2000.2010.2020
baroquepop|Tori Amos,283722791,163916,1970.1980.1990.2000.2010.2020;Nick Drake,2062,,1960.1970.1980.1990.2000.2010.2020;Barry Gibb,15500,81312551,1960.1970.1980.1990.2000.2010.2020;Procol Harum,2053,389213,1960.1970.1980.1990.2000.2010.2020;fun.,380832,138226712,2000.2010.2020;St. Vincent,14630,198271209,2000.2010.2020;Phil Ochs,65799,35636,1960.1970.1980.1990.2000.2010.2020;Gary Brooker,171036,,1960.1970.1980.1990.2000.2010.2020;Arthur Lee,83735,,1960.1970.1980.1990.2000;The Divine Comedy,1298,4421309,1980.1990.2000.2010.2020;Colin Blunstone,9860,,1960.1970.1980.1990.2000.2010.2020;The Left Banke,352365,19806816,1960.1970.1980.1990.2000.2010.2020;Margo Guryan,430871,,1960.1970.1980.1990.2000.2010.2020;Cloud Cult,1346,4681383,1990.2000.2010.2020;Evelyn Evelyn,344510,,2010.2020;Loch Lomond,275862,,2000.2010.2020;Michael,113700,,2010.2020;Kaitlyn Ni Donovan,2336271,,1990.2000.2010.2020;POLINA,70095,1467813261,2000.2010.2020;Jesse Jo Stark,11818859,,2000.2010.2020;Parenthetical Girls,16561,,2000.2010.2020;The Cake,453076,,1960.1970.1980.1990.2000.2010.2020;Some By Sea,1303363,,2000.2010.2020
dreampop|Mazzy Star,1306,532997,1980.1990.2000.2010.2020;Beach House,75055,,2000.2010.2020;Belly,14889,,1990.2000.2010.2020;LANY,5406755,867853783,2010.2020;Au Revoir Simone,4518,,2000.2010.2020;PHANTOGRAM,390000,313208491,2000.2010.2020;Wild Nothing,420514,344834600,2000.2010.2020;Vivian Girls,148442,,2000.2010.2020;Alexandra Savior,8671110,1005913385,2010.2020;Wisp,60989,1681331842,2020;Armor for Sleep,945,29404808,2000.2010.2020;Azure Ray,6364,,2000.2010.2020;Tennis,127257,,2010.2020;The Depreciation Guild,365789,,2000.2010.2020;Devics,4408,,1990.2000.2010.2020;Widowspeak,1034951,,2010.2020;Love Spirals Downwards,3735,,1990.2000.2010.2020;The Ocean Blue,264223,,1980.1990.2000.2010.2020;The Honey Trees,1043511,,2010.2020;Tamaryn,316026,,2000.2010.2020;Kraus,4610048,,2010.2020;Forget Cassettes,4062013,,2000.2010.2020;Bipolar Explorer,5431875,,2000.2010.2020;Pretty Bitter,143059242,1582259570,2020;Kim Boekbinder,582396,349414666,2000.2010.2020;BOBBY,78701,,2010.2020;Magic Wands,1707747,,2000.2010.2020;Orcas,1662573,,2010.2020;The Ropes,410835,,2000.2010.2020;Wonderful,712735,,1990.2000.2010.2020
skapunk|Fat Mike,5860602,,1980.1990.2000.2010.2020;El Bananero,71135632,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020;The Dead 60s,2000,,2000.2010.2020;Kaleo Wassman,4725023,,1990.2000.2010.2020;Ryland Steen,9976932,,1990.2000.2010.2020;Suburban Legends,484366,,1990.2000.2010.2020;Have Nots,405965,,2000.2010.2020;Bret Bollinger,4776332,,1990.2000.2010.2020;Mealticket,1293831,,1990.2000.2010.2020;My Superhero,428557,,1990.2000.2010.2020;Rude Squad,5340675,,1990.2000.2010.2020;Tip the Van,393383,,2000.2010.2020
screamo|Escape the Fate,12882,145719026,2000.2010.2020;Alesana,12809,120993966,2000.2010.2020;Hawthorne Heights,949,92149634,2000.2010.2020;Saosin,12025,28673579,2000.2010.2020;Eyes Set To Kill,383459,271973862,2000.2010.2020;Scary Kids Scaring Kids,70050,,2000.2010.2020;A Static Lullaby,8841,,2000.2010.2020;Finch,701,1107341125,1990.2000.2010.2020;Saetia,13616,,1990.2000.2010.2020;A Skylit Drive,65581,,2000.2010.2020;Circle Takes the Square,9162,,2000.2010.2020;I Set My Friends On Fire,135241,,2000.2010.2020;City of Caterpillar,7434568,,2000.2010.2020;The Color Morale,282935,,2000.2010.2020;Pianos Become The Teeth,470306,,2000.2010.2020;The Icarus Line,99196,,1990.2000.2010.2020;Too Close To Touch,6714959,919356674,2010.2020;Dead Poetic,3058,,1990.2000.2010.2020;Reversal Of Man,11851169,,1990.2000.2010.2020;KINGDOM OF GIANTS,808338,416846306,2010.2020;On The Last Day,67908,,2000.2010.2020;Loma Prieta,816672,,2000.2010.2020;Infant Island,48981551,,2010.2020;Majority Rule,1355107,,1990.2000.2010.2020;A Thorn for Every Heart,8816,,2000.2010.2020;Swing Kids,777796,,1990.2000.2010.2020;Usurp Synapse,209161,,1990.2000.2010.2020;Hidden in Plain View,8600,,2000.2010.2020;Four Letter Lie,67259,,2000.2010.2020;The Color Of Violence,316002,,2000.2010.2020
acidrock|Jimi Hendrix,849,62852,1960.1970;Paul Kantner,79395,254315,1960.1970.1980.1990.2000.2010;13th Floor Elevators,100555,,1960;After All,146842,,1960
funkrock|Anthony Kiedis,4419421,,1980.1990.2000.2010.2020;Phish,2549,153159,1980.1990.2000;Fishbone,250,334337,1970.1980.1990.2000.2010.2020;311,2481,1504658,1980.1990.2000.2010.2020;D.H. Peligro,304380,,1980.1990.2000.2010.2020;Rare Earth,10377,103986,1970.1980.1990.2000.2010.2020;Wild Cherry,2729,617806,1970;Hot Action Cop,14459,,2000.2010.2020;Street Sweeper Social Club,415642,,2000.2010.2020;Ian Svenonius,4478031,,1980.1990.2000.2010.2020;100 Monkeys,429615,306744517,2000.2010;Dan Reed Network,198515,13120709,1980.1990.2000.2010.2020;Bang Tango,111999,111587347,1980.1990.2000.2010.2020;Cherry Poppin' Daddies,15140,,1980.1990.2000.2010.2020;Dan Reed,405696,,1980.1990.2000.2010.2020;Black Merda,301745,,1970.1980.1990.2000.2010.2020;St. Paul Peterson,745670,,1980.1990.2000.2010.2020;Mazarati,8066315,,1980.1990.2000.2010.2020;Mathien,411236,,2000.2010.2020;Sausage,11969,,1990.2000.2010.2020;8th Day,1016430,,2000.2010.2020;Lucy Brown,14969295,,1980.1990.2000.2010.2020;World Entertainment War,274728281,,1980.1990.2000.2010.2020;Electric Love Hogs,4344262,,1990.2000.2010.2020
mathrock|Steve Albini,1085969,,1980.1990.2000.2010.2020;Slint,4760,18280238,1980.1990;Polyphia,6241820,,2010.2020;American Football,988403,27560658,1990.2000.2010.2020;toe,96838,120959326,2000.2010.2020;Drive Like Jehu,1250287,,1990.2000.2010.2020;Minus the Bear,7154,,2000.2010.2020;Tricot,1693096,335136542,2010.2020;Hail The Sun,1045278,,2000.2010.2020;Chon,5523798,6967071,2000.2010.2020;JYOCHO,13157201,,2010.2020;Gay For Johnny Depp,310747,,2000.2010.2020;Autoclave,1021343,,1990.2000.2010.2020;We Versus The Shark,1284168,,2000.2010.2020;Frodus,152466,,1990.2000.2010.2020;Ghosts and Vodka,63781,,1990.2000.2010.2020;Oxes,55837,,1990.2000.2010.2020;Pool Kids,15332511,,2010.2020;Ahleuchatistas,582985,,2000.2010.2020;Ativin,65108,,1990.2000.2010.2020;The Cancer Conspiracy,160223,5612076,1990.2000.2010.2020;The Player Piano,1176184,,2000.2010.2020;Roadside Monument,240832,,1990.2000.2010.2020;Dads,1591977,,2010.2020;The Mantra Discord,130072792,,2020;Uchu Conbini,244715682,,2010.2020;Eternity Forever,11860329,,2010.2020
southernrock|Lynyrd Skynyrd,816,97262,1960.1970.1980.1990.2000.2010.2020;The Allman Brothers Band,6471,127835,1960.1970.1980.1990.2000.2010;Duane Allman,133105,,1960.1970;Zakk Wylde,246423,476269,1980.1990.2000.2010.2020;Tom Petty and the Heartbreakers,2110,,1970.1980.1990.2000.2010;Dickey Betts,77520,469818,1960.1970.1980.1990.2000.2010.2020;Johnny Van Zandt,266578,,1970.1980.1990.2000.2010.2020;Little Feat,65998,166601,1960.1970.1980.1990.2000.2010.2020;Artimus Pyle,417012,,1970.1980.1990.2000.2010.2020;Molly Hatchet,73502,544350,1970.1980.1990.2000.2010.2020;Gov't Mule,9319,,1990.2000.2010.2020;Nashville Pussy,5868,385962,1990.2000.2010.2020;Warren Haynes,59915,,1980.1990.2000.2010.2020;38 Special,110724,94156,1970.1980.1990.2000.2010.2020;Blackfoot,14314,776563,1960.1970.1980.1990.2000.2010.2020;The Marshall Tucker Band,7235,,1970.1980.1990.2000.2010.2020;Maylene and the Sons of Disaster,9399,,2000.2010.2020;Black Oak Arkansas,10305,,1960.1970.1980.1990.2000.2010.2020;Alabama Thunderpussy,5506,,1990.2000.2010.2020;Larkin Poe,389902,360929055,2010.2020;Damon Johnson,390466,,1980.1990.2000.2010.2020;Pride & Glory,13897,,1990.2000.2010.2020;Widespread Panic,76221,2226112,1980.1990.2000.2010.2020;North Mississippi Allstars,399156,5116593,1990.2000.2010.2020;Mudcrutch,69758,,1970.1980.1990.2000.2010.2020;Ozark Mountain Daredevils,111686,108366,1970.1980.1990.2000.2010.2020;Jackyl,14641,,1990.2000.2010.2020;Wet Willie,317244,130844,1970.1980.1990.2000.2010.2020;Classics IV,16645,529355,1960.1970.1980.1990.2000.2010.2020;Oteil Burbridge,5313722,,1980.1990.2000.2010.2020
acidhouse|Romanthony,135217,7007178,1990.2000.2010;Phuture,15115,,1980.1990.2000.2010.2020;DJ Pierre,66208,,1980.1990.2000.2010.2020;Bad Boy Bill,7611,,1980.1990.2000.2010.2020
alternativehiphop|Beastie Boys,194746,1971863,1980.1990.2000.2010;Macklemore,152291,283347662,2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Flavor Flav,188258,,1980.1990.2000.2010.2020;Lupe Fiasco,5047,2851441,2000.2010.2020;A Tribe Called Quest,1862,1587965,1980.1990.2000.2010;Fort Minor,72,,2000;Talib Kweli,5090,69378,1990.2000.2010.2020;Pusha T,1371731,682277,1990.2000.2010.2020;cupcakKe,9056910,1048655899,2010.2020;De La Soul,1312,3496517,1980.1990.2000.2010.2020;Travie McCoy,390479,357963571,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;J Dilla,4064,1453916030,1990.2000;Odd Future,984385,468152555,2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Digital Underground,10139,,1980.1990.2000;Angel Haze,4026002,538165031,2010.2020;Jurassic 5,2952,107156,1990.2000.2010.2020;Mike D,389210251,1646443127,1980.1990.2000.2010.2020;Jungle Brothers,10184,199887,1980.1990.2000.2010.2020;Brother Ali,11716,21890079,1990.2000.2010.2020;Madvillain,3228,,2000.2010.2020;Del the Funky Homosapien,100039,,1980.1990.2000.2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Aminé,10792606,1097595072,2010.2020;Sage Francis,1995,5520187,1990.2000.2010.2020;Atmosphere,4655,,1980.1990.2000.2010.2020;GoldLink,6043158,894731178,2010.2020
contemporaryfolkmu|2nd South Carolina String Band,4691605,,;Daniel Tashian,1956501,,;Gentle Soul,50262712,,
hardbop|Thelonious Monk,5136,45058,;Dexter Gordon,133534,,;Cannonball Adderley,5622,120183,;Wes Montgomery,75104,,;Ray Brown,75656,121207,;Horace Silver,3963,27820,;Benny Golson,16831,58317,;Eric Dolphy,10603,,;Clark Terry,56926,,;J.J. Johnson,73517,,;John Lewis,64422,,;Roy Haynes,79367,,;Milt Jackson,57555,50103,;Wynton Kelly,76022,,;Roland Kirk,56924,723069,;Hank Mobley,5129,,;Percy Heath,435315,,;Oliver Nelson,5117,,;Nat Adderley,66051,,;Kenny Drew,75571,,;Connie Kay,4249642,,;Sonny Clark,215708,,;Kenny Barron,74096,51443,;Andrew Hill,5137,,;Billy Hart,893567,,;Dorothy Ashby,7966,2778672,;Jaki Byard,70906,,;Ted Curson,74658,,;Duke Pearson,66073,,;Buster Williams,378062,,
horrorpunk|The Misfits,67275,116250,1970.1980.1990.2000.2010.2020;Murderdolls,3219,,2000.2010.2020;Wednesday 13,12832,56158737,1990.2000.2010.2020;T.S.O.L.,113499,7233514,1970.1980.1990.2000.2010.2020;Jerry Only,4552914,,1970.1980.1990.2000.2010.2020;Schoolyard Heroes,72256,,1990.2000.2010.2020;Doyle,58639,,2010.2020;Suicide City,1084152,,2000.2010.2020;The Independents,210125,,1990.2000.2010.2020;Nightmare Sonata,6217296,,2000.2010.2020
teenpop|Backstreet Boys,330,217039,;*NSYNC,520,,;78violet,1477099,33989931,;Stacie Orrico,3934,,;MKTO,4214491,582221677,;Eden'S Crush,6628654,,;Jump5,214793,656537,;B3,71189,,;DEVO 2.0,4402394,,;2gether,16813,,;ZOEgirl,15524,,;JJ DOOM,1649464,,;Slumber Party Girls,347672,,;Daphne & Celeste,7186,,;The Rubyz,72426,,
technicaldeathmeta|Nile,6461,65885099,1990.2000.2010.2020;Cryptopsy,10290,41977108,1990.2000.2010.2020;Atheist,14474,,1980.1990.2000.2010.2020;The Faceless,67788,218291847,2000.2010.2020;Gorguts,64114,109309091,1980.1990.2000.2010.2020;Sean Reinert,5427590,,1980.1990.2000.2010.2020;Archspire,416348,,2000.2010.2020;Divine Heresy,16997,,2000.2010.2020;Rings Of Saturn,587155,,2000.2010.2020;Brain Drill,131902,,2000.2010;Fallujah,398334,,2000.2010.2020;Rivers Of Nihil,806174,,2000.2010.2020;Capharnaum,4245398,,1990.2000.2010.2020;Abiotic,559224,,2010.2020;Oppressor,127760,,1990.2000.2010.2020;Pyrrhon,1247588,290348186,2000.2010.2020;Tim Roth,4451442,,1990.2000.2010.2020;Nader Sadek,1347348,,2010.2020;Conquering Dystopia,6398530,,2010.2020;Foreign Objects,15358,,1990.2000.2010.2020;With Passion,2987411,,2000.2010.2020;Fleshwrought,647313,,2000.2010.2020;Crown Magnetar,13855831,,2010.2020;Those Who Lie Beneath,297113,,2000.2010
deltablues|Robert Johnson,3120,1222685588,;Son House,9524,,;Charley Patton,9287,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Bukka White,57520,,;Fred McDowell,93203,2245844,;Big Joe Williams,5429,,;Willie Brown,88540,,;Lucille Bogan,57095,,;Robert Belfour,194292,,;Willie Love,4235998,,;Dege Legg,5000367,,;Cedell Davis,207318,,;Henry Sims,1593227,,;Erin Harpe & The Delta Swingers,7034329,,;Robert Lowery,108011,,
dronemetal|Boris,11507431,,1990.2000.2010.2020;Earth,64705,3251807,1990.2000.2010.2020;Dylan Carlson,10965560,,1990.2000.2010.2020;Khanate,8419,110735563,2000.2010.2020;Khlyst,1418006,,2000.2010.2020;Monarch!,412325,,2000.2010.2020;Locrian,485957,,2000.2010.2020;James Plotkin,817556,,1990.2000.2010.2020;House of Low Culture,208115,,2000.2010.2020
indiefolk|Eddie Vedder,17030,267320,1990.2000.2010.2020;Birdy,107666,416879038,2000.2010.2020;Elliott Smith,1023,2893902,1990.2000;Phoebe Bridgers,1058631,697833299,2010.2020;Neutral Milk Hotel,2189,5611466,1990;Bon Iver,78668,273428126,2000.2010.2020;Passenger,16398,396255033,2000.2010.2020;Bright Eyes,947,6547614,1990.2000.2010.2020;Laura Marling,211392,267087057,2000.2010.2020;Julien Baker,8741264,1033453223,2010.2020;Maggie Rogers,5617341,536790978,2010.2020;Lucy Dacus,9325272,1060812309,2010.2020;Conor Oberst,110791,,1990.2000.2010.2020;Calexico,1596,14351970,1990.2000.2010.2020;Marcus Mumford,4407918,,2000.2010.2020;Lord Huron,887565,393068687,2010.2020;Gnash,8589576,299209053,2010.2020;Dead Man's Bones,437882,330020197,2000.2010.2020;M. Ward,214765,1209107,1990.2000.2010.2020;Anais Mitchell,384146,,2000.2010.2020;The Mountain Goats,6116,4978336,1990.2000.2010.2020;The Pierces,67689,878496,2000.2010.2020;Jade Bird,11244366,1167712148,2010.2020;Lizzy McAlpine,14157839,1350245112,2010.2020;Fink,8094,,1990.2000.2010.2020;Lucy Rose,412099,451448445,2000.2010.2020;Mount Eerie,61583,14836623,1990.2000.2010.2020;Frightened Rabbit,261058,262745862,2000.2010.2020;Gigi Perez,95858302,1553802745,2010.2020;Alexi Murdoch,6467,6337831,2000.2010.2020
surfmusic|The Beach Boys,2179,562555,;Dick Dale,16895,,;Duane Eddy,9047,216289,;The Ventures,14156,,;David Lee Marks,10036610,,;The Surfaris,11039,,;The Chantays,272409,,;Swmrs,8788522,1034506545,;The Tornadoes,6986,,;The Lively Ones,1428,,;Ronny & The Daytonas,1400495,,;The Challengers,66274,,;The Belairs,1297398,,;Vundabar,5682721,,;The Sentinals,266870,,;Merrell Fankhauser,310100,,;The Original Surfaris,4345319,,;The Ziggens,97693,,;Novacaine,5521518,,;Surf Punks,77976,,;The Blue Hawaiians,248130,,;The Reigning Monarchs,5123883,,;The Sandals,202268,,;Satan's Pilgrims,109000,,;L.A. Exes,117688832,,
darkambient|Matthew Schultz,5839391,,1980.1990.2000.2010.2020;Faith Coloccia,14877675,,2000.2010.2020;Schloss Tegal,178437,,1980.1990.2000.2010.2020;Life Toward Twilight,5222614,,1990.2000.2010.2020;Apocryphos,7330026,955548080,2010.2020
protopunk|Patti Smith,3307,13762,1970.1980.1990.2000.2010.2020;Iggy And The Stooges,244311,3855407,1960.1970.1980.1990.2000.2010.2020;Roxy Music,1157,650587,1970.1980.1990.2000.2010;Television,8213,14596532,1970.1980.1990.2000.2010.2020;Tom Verlaine,66392,,1960.1970.1980.1990.2000.2010.2020;Jonathan Richman,11026,161374,1970.1980.1990.2000.2010.2020;The Shaggs,2347,240233,1960.1970;The Modern Lovers,7527,,1970.1980.1990.2000.2010.2020;Arthur Lee,83735,,1960.1970.1980.1990.2000;Jerry Harrison,64517,,1970.1980.1990.2000.2010.2020;James Williamson,894000,,1960.1970.1980.1990.2000.2010.2020;Death,57032252,,1970.1980.1990.2000.2010.2020;Willie Alexander,83711,,1960.1970.1980.1990.2000.2010.2020;Gary Burger,1269407,,1960.1970.1980.1990.2000.2010.2020;The New Order,171567,,1970;Crushed Butler,1220232,,1960.1970.1980.1990.2000.2010.2020;Figures of Light,251679,,1970.1980.1990.2000.2010.2020;The Gizmos,1333177,,1970.1980.1990.2000.2010.2020;The Nervebreakers,159053102,,1970.1980.1990.2000.2010.2020
crunk|Jeffree Star,156042,217512513,2000.2010.2020;GloRilla,59691632,1441017729,2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Hurricane Chris,15047,,2000.2010.2020;YoungBloodZ,7970,291418,1990.2000.2010.2020;Gangsta Blac,1332019,,1990.2000.2010.2020;Lord T & Eloise,1280283,,2000.2010.2020;K Carbon,68788002,,2010.2020
eastcoasthiphop|The Notorious B.I.G.,2519,5499810,1990;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Wu-Tang Clan,273,200986,1990.2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Ice Spice,102426952,1552372505,2020;Run-DMC,79236,15973,1980.1990.2000;G-Unit,2544,,1990.2000.2010.2020;A Tribe Called Quest,1862,1587965,1980.1990.2000.2010;Mobb Deep,2513,30828476,1990.2000.2010;Ol' Dirty Bastard,2512,365877,1990.2000.2010.2020;Lloyd Banks,737,5499815,1990.2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;Gang Starr,3807,112111,1980.1990.2000;Talib Kweli,5090,69378,1990.2000.2010.2020;Fabolous,74,204891,1990.2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;Desiigner,9551192,,2010.2020;De La Soul,1312,3496517,1980.1990.2000.2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Mase,5814,1413499,1990.2000.2010.2020;Dj Premier,290503,1209631,1980.1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;Remy Ma,155312,74925230,2000.2010.2020;Prodigy,12000,,1990.2000.2010;Clipse,6840,627567,1990.2000.2010
mashup|3LAU,4886703,519374658,2010.2020;Steve Porter,271403,,1990.2000.2010.2020
chicagoblues|Freddie King,8569,,;Koko Taylor,8992,34085,;Hubert Sumlin,74189,,;Lurrie Bell,107650,,;Sam Lay,1268284,,;Eddie C. Campbell,667684,,;A.C. Reed,1177720,,;Jazz Gillum,5427,,;Mighty Joe Young,74178,,;Luther Tucker,86786,,;Linsey Alexander,396513,,;Nick Moss,390775,,;Ronnie Baker Brooks,398064,,;Nora Jean Bruso,4480861,,;Little Mack Simmons,74197,,;Otis 'Big Smokey' Smothers,307538201,,;Buster Benton,74176,,;Detroit Junior,1177723,,;Aron Burton,127421,,;Bonnie Lee,1276684,,;Chico Banks,134313772,,;Hip Linkchain,1279152,,;Mike Ledbetter,12093986,406318561,;Barrelhouse Chuck,4801352,,;Chicago Bob Nelson,1332785,,;Freddie Roulette,161471,,;Gerry Hundt,1161166,,;Little Arthur Duncan,1268286,,;Little Smokey Smothers,853242,,;Marty Sammon,795228,,
crossoverthrash|Suicidal Tendencies,1776,484609,1980.1990.2000.2010.2020;Agnostic Front,3272,,1980.1990.2000.2010.2020;GWAR,13096,,1980.1990.2000.2010.2020;Municipal Waste,131940,81322810,2000.2010.2020;D.R.I.,94969,15151171,1980.1990.2000.2010.2020;Cro-Mags,8917,4110585,1980.1990.2000.2010.2020;Austrian Death Machine,428462,,2000.2010.2020;Power Trip,805252,58120250,2000.2010.2020;Gang Green,65999,,1980.1990.2000.2010.2020;Harley Flanagan,2369151,,1980.1990.2000.2010.2020;Iron Reagan,4524600,615483523,2010.2020;The Accüsed,65417,,1980.1990.2000.2010.2020;Dead Cross,12323258,,2010.2020;Leeway,248588,,1980.1990.2000.2010.2020;Sheer Terror,131859,,1980.1990.2000.2010.2020;Angkor Wat,1443780,,1980.1990.2000.2010.2020;Shaun Ross,8489140,,1980.1990.2000.2010.2020;Spike Cassidy,4981985,,1980.1990.2000.2010.2020;Ludichrist,5902309,,1980.1990.2000.2010.2020;Zombie Apocalypse,1340640,,1990.2000.2010.2020;Kurt Brecht,4677804,,1980.1990.2000.2010.2020;The Crucified,215717,,1980.1990.2000.2010.2020;The Icemen,4469538,,1980.1990.2000.2010.2020;Death Ray Vision,4573684,,2010.2020;Spazztic Blurr,2962821,45123003,1980.1990.2000.2010.2020;Genetic Error,5800822,428651921,1980.1990.2000.2010.2020;Forced Order,5888098,882976544,2010;The Mongoloids,390722,74379028,2000.2010;Combust,14140965,,2010.2020;SECTION H8,59698962,1569347762,2010.2020
gfunk|The Notorious B.I.G.,2519,5499810,1990;Outlawz,11767,,1990.2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Westside Connection,9139,,1990.2000;213,783,,1990.2000.2010;Daz Dillinger,11708,,1990.2000.2010.2020;Tha Dogg Pound,13385,3451086,1990.2000.2010.2020;Thug Life,10138,,1990;DJ Quik,6658,184839847,1980.1990.2000.2010.2020;Compton's Most Wanted,11517,277622845,1980.1990.2000.2010.2020;Soopafly,13041,,1990.2000.2010.2020;Keak da Sneak,13534,7176431,1990.2000.2010.2020;South Central Cartel,15557,,1990.2000.2010.2020;C-Murder,243067,,1980.1990.2000.2010.2020;Spice 1,13685,1619591,1980.1990.2000.2010.2020;MC Breed,94763,,1980.1990.2000.2010.2020;Ant Banks,342916,,1980.1990.2000.2010.2020;Celly Cel,461576,,2010.2020;Kam,147032,,1980.1990.2000.2010.2020;Ganksta Nip,4042620,,1980.1990.2000.2010.2020;Butch Cassidy,272259,,1990.2000.2010.2020;X-Raided,376461,,1990.2000.2010.2020;3X Krazy,1226524,,1990.2000.2010.2020;Bone Brothers,4585788,,2000.2010.2020;Sicx,1330434,,1980.1990.2000.2010.2020
countryblues|Robert Johnson,3120,1222685588,;Charley Patton,9287,,;Mississippi John Hurt,54188,,;Skip James,8424,,;Lightnin' Hopkins,9521,179321,;Blind Boy Fuller,81789,,;Bukka White,57520,,;Willie Brown,88540,,;Rory Block,326394,2475208,;Bo Carter,81793,,;Billy Lee Riley,90860,,;Robert Wilkins,88357,,;Hammie Nixon,168622,,;Howard Armstrong,1256241,,;Jaybird Coleman,352774,,;Little Buddy Doyle,83645,,;Son Bonds,1319677,,;Alec Seward,154314,,;Sidney Maiden,74645,,;Backwards Sam Firk,12456746,,
hardcorehiphop|The Notorious B.I.G.,2519,5499810,1990;N.W.A,1004,569363,1980.1990.2000;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Wu-Tang Clan,273,200986,1990.2000.2010.2020;D12,417645,,1990.2000.2010;Run-DMC,79236,15973,1980.1990.2000;Mobb Deep,2513,30828476,1990.2000.2010;Ol' Dirty Bastard,2512,365877,1990.2000.2010.2020;Lloyd Banks,737,5499815,1990.2000.2010.2020;French Montana,367387,475816358,2000.2010.2020;Big L,8839,855039,1990;Ghostface Killah,2528,462455,1990.2000.2010.2020;Schoolboy Q,1057597,333097675,2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;Desiigner,9551192,,2010.2020;Tony Yayo,2533,,1990.2000.2010.2020;Masta Killa,15340,877178,1990.2000.2010.2020;Royce da 5'9",3802,77878647,1990.2000.2010.2020;House of Pain,2542,5166342,1990.2000.2010.2020;Onyx,4157,,1980.1990.2000.2010.2020;Dj Premier,290503,1209631,1980.1990.2000.2010.2020;Twista,298,745519,1990.2000.2010.2020;Jadakiss,4512,109572,1990.2000.2010.2020;U-God,13057,31967835,1990.2000.2010.2020;Outlawz,11767,,1990.2000.2010.2020;Jelly Roll,613934,,2000.2010.2020;The D.O.C.,9782,,1980.1990.2000.2010.2020;Westside Connection,9139,,1990.2000;Prodigy,12000,,1990.2000.2010;Clipse,6840,627567,1990.2000.2010
janglepop|R.E.M.,129,311145,1980.1990.2000.2010;Morrissey,1305,383968,1970.1980.1990.2000.2010.2020;The Smiths,1297,829538,1980;Johnny Marr,573304,,1970.1980.1990.2000.2010.2020;The Rembrandts,1338,158524,1980.1990.2000.2010.2020;Belly,14889,,1990.2000.2010.2020;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;Girls,280302,,2000.2010.2020;Camper Van Beethoven,242846,4213621,1980.1990.2000.2010.2020;Vundabar,5682721,,2010.2020;The Tubs,2201511,,2010.2020;Chris Stamey,1279457,4034250,1970.1980.1990.2000.2010.2020;Hurrah!,874371,,1990.2000.2010.2020;Salem 66,104151102,,1980
jazzrap|Plush Sanches,14997901,1396564096,2010.2020
mathcore|The Dillinger Escape Plan,1784,2987400,1990.2000.2010.2020;Iwrestledabearonce,285870,,2000.2010.2020;Oceans Ate Alaska,402540,,2010.2020;Botch,9419,,1990.2000.2010.2020;Blood Has Been Shed,8256,,1990.2000.2010.2020;Greg Puciato,4708167,,2000.2010.2020;The Number Twelve Looks Like You,64807,,2000.2010.2020;Car Bomb,1255817,,2000.2010.2020;Deadguy,12994,,1990.2000.2010.2020;The Tony Danza Tapdance Extravaganza,493282,,2000.2010.2020;Heavy Heavy Low Low,16790,,2000.2010.2020;Brian Cook,1584962,,1990.2000.2010.2020;Swing Kids,777796,,1990.2000.2010.2020;Drowningman,16288,,1990.2000.2010.2020;Into the Moat,16167,,2000.2010.2020;Lye By Mistake,131904,,2000.2010.2020;Narrows,389779,,2000.2010.2020;Wrench In The Works,454652,284001059,1990.2000.2010.2020;Matthew Putman,4642245,,1990.2000.2010.2020;Eso Charis,243618,,1990.2000.2010.2020;Exotic Animal Petting Zoo,561980,,2000.2010.2020;Keelhaul,3681,,1990.2000.2010.2020;The Crinn,160303,,2000.2010.2020;The Handshake Murders,1269327,,2000.2010.2020;Thoughts Of Ionesco,1078091,,1990.2000.2010.2020
smoothjazz|Kenny G,523,17026,1980.1990.2000.2010.2020;Marcus Miller,3705,23450,1980.1990.2000.2010.2020;Chuck Mangione,110730,,1980.1990.2000.2010.2020;Harvey Mason,71167,,1980.1990.2000.2010.2020;Spyro Gyra,14567,75445,1980.1990.2000.2010.2020;Chuck Loeb,7565,875074,2010.2020;Jay Beckenstein,1399459,,1980.1990.2000.2010.2020;Euge Groove,7562,152289,2000.2010.2020;Boney James,14744,148602,1980.1990.2000.2010.2020;Gregg Karukas,143176,,1980.1990.2000.2010.2020;Ray Brown Jr.,1102296,,1980.1990.2000.2010.2020;Ken Navarro,7556,,1980.1990.2000.2010.2020;Sheldon Reynolds,4344911,,1980.1990.2000.2010.2020;Hiroshima,7558,,1980.1990.2000.2010.2020;Cindy Bradley,295312,,2000.2010.2020;Vincent Ingala,5188834,,2010.2020;Brian Simpson,394684,,1990.2000.2010.2020;Blake Aaron,4016340,,1980.1990.2000.2010.2020;Joyce Cooling,152167,409594,1980.1990.2000.2010.2020;Pamela Williams,100421,,1990.2000.2010.2020;Gregory Holland,5709240,1476862456,1980.1990.2000.2010.2020;Tim Bowman,194135,,1990.2000.2010.2020
turntablism|DJ QBert,1989,,1990.2000.2010.2020;Mike Relm,563017,,1990.2000.2010.2020
avantgardejazz|Chick Corea,8568,117338,;John Zorn,2338,995599,;Charlie Haden,15424,,;Eric Dolphy,10603,,;Gary Peacock,14709,,;Andrew Hill,5137,,;Ted Curson,74658,,;Andrew Cyrille,441801,,;Leroy Jenkins,109217,,;Burton Greene,109142,,;Ethan Iverson,555017,,;Arthur Doyle,1165088,,;Jayne Cortez,152082,,;Jim Black,402322,,;Joe Maneri,79715,,;Tom Rainey,4433861,,;The Jazz Composer's Orchestra,81130,,;Tim Dahl,3404351,,;Abbey Rader,5362808,,;Michael Janisch,5106544,,;Dennis González,991353,,;Dary John Mizelle,3402841,,;Liberation Music Orchestra,11188176,,;Lance Carter,5153722,,;Myles Boisen,1140485,,;Jim French,86105832,,
dancepunk|Yeah Yeah Yeahs,964,1265171,2000.2010.2020;!!!,2824,213181158,1990.2000.2010.2020;Liars,3174,,2000.2010.2020;James Murphy,327876,,1980.1990.2000.2010.2020;James Chance,390833,,1970.1980.1990.2000.2010;Radio 4,1304,5641617,1990.2000.2010.2020;The Summer Obsession,13870,,2000.2010.2020;Crush Fund,190052797,,2020
countrypop|Maren Morris,393541,262260873,2000.2010.2020;Martina McBride,3242,215278,1980.1990.2000.2010.2020;Morgan Wallen,7188840,829142092,2010.2020;Kelsea Ballerini,6004814,382270241,2010.2020;Rascal Flatts,315,,1990.2000.2010.2020;Vince Gill,12904,27175,1970.1980.1990.2000.2010.2020;Cassadee Pope,2471031,292026236,2000.2010.2020;Ella Langley,14867123,,2010.2020;Hunter Hayes,802470,,1990.2000.2010.2020;Hillary Scott,460998,,2000.2010.2020;Gabby Barrett,4554677,623856508,2010.2020;Dasha,427388,1462663731,2010.2020;Linda Davis,186491,,1980.1990.2000.2010.2020;Jordan Davis,1140313,1240921740,2010.2020;Janie Fricke,70977,,1970.1980.1990.2000.2010.2020;Maddie & Tae,6047468,895526551,2010.2020;Billy Dean,8957,,1980.1990.2000.2010.2020;Old Dominion,2018491,495761008,2000.2010.2020;Aaron Kelly,1673122,,2000.2010.2020;Ashley Cooke,5575534,,2020;Aubrie Sellers,8980008,,2010.2020;Stephanie Quayle,4315430,,1990.2000.2010.2020;RMR,11189750,,2010.2020;LOCASH,7641820,,2000.2010.2020;Renee Blair,15222945,,2000.2010.2020;Grace Tyler,8984230,1045093225,2010.2020
drill|Lil Loaded,11163952,1475172586,2010.2020;Spotemgottem,58922902,1450569463,2010.2020;Young Chop,1378319,,2010.2020;CJ,113625,1040760101,2010.2020;Big Scarr,85031292,1497604506,2010.2020;Sasha Go Hard,5248979,652364454,2010.2020;22Gz,12539116,1242916000,2010.2020;Katie Got Bandz,3931171,,2010.2020;Sheff G,12778971,1256680782,2010.2020;Yungeen Ace,14132953,,2010.2020;Casanova,70013572,,2010.2020;Ron SUNO,69205932,,2010.2020;Bandmanrill,85955692,,2020;Sha Ek,97547272,,2010.2020;ScarLip,75358842,,2010.2020;B-Lovee,91819492,,2010.2020;SleazyWorld Go,88987002,,2010.2020;Rah Swish,15243739,,2010.2020;YOVNGCHIMI,126465352,1558257759,2020;Yeruza,89290502,,2010.2020;Young Pappy,1255675,,2010.2020;Cdot Honcho,9394418,,2010.2020;Hades66,111372302,1537462379,2020;Slim Jesus,8890118,1039723513,2010.2020;PGF Nuk,86339612,,2010.2020;BBG Steppaa,121057112,,2020;tata,562503,,2020;Jay Hound,72848662,,2020;Dudeylo,177207467,,2020;Lil Speedy,61341832,,2020
deathrock|Rozz Williams,1306929,,1970.1980.1990.2000.2010.2020;Christian Death,15536,6550137,1970.1980.1990.2000.2010.2020;Cinema Strange,4209469,,1990.2000.2010.2020;Eva O,254547,,1980.1990.2000.2010.2020;Rikk Agnew,131917,,1970.1980.1990.2000.2010.2020;SHADOW PROJECT,328962,,1980.1990.2000.2010.2020;Tragic Black,150560,,2000.2010.2020;Burning Image,1255590,,1980.1990.2000.2010.2020;Kommunity FK,194691,,1970.1980.1990.2000.2010.2020;Super Heroines,98498,,1980.1990.2000.2010.2020
horrorcore|D12,417645,,1990.2000.2010;Big L,8839,855039,1990;Insane Clown Posse,3804,266434,1990.2000.2010.2020;Odd Future,984385,468152555,2000.2010.2020;Vinnie Paz,380285,,1990.2000.2010.2020;Army of the Pharaohs,5093,,1990.2000.2010.2020;Cage,11587,,1990.2000.2010.2020;Esham,469065,,1990.2000.2010.2020;Gravediggaz,3843,,1990.2000.2010.2020;R.A. The Rugged Man,233,,1990.2000.2010.2020;Soulja Slim,12299,,1990.2000.2010.2020;Anybody Killa,1575820,,1990.2000.2010.2020;Spice 1,13685,1619591,1990.2000.2010.2020;Kuniva,541193,,1990.2000.2010.2020;Dizzy Wright,1687726,,2000.2010.2020;Blaze Ya Dead Homie,377355,,1990.2000.2010.2020;Big Lurch,1267477,,1990.2000.2010.2020;Ganksta Nip,4042620,,1990.2000.2010.2020;Jarren Benton,519941,414412140,2000.2010.2020;Flatlinerz,4854977,,1990.2000.2010.2020;Stitches,1155157,74582349,2010.2020;X-Raided,376461,,1990.2000.2010.2020;SwizZz,2454081,,2000.2010.2020;Insane Poetry,655237,,1990.2000.2010.2020;2 Sins,1153326,,1990.2000.2010.2020;Evil Pimp,1167818,,1990.2000.2010.2020;The Dayton Family,667634,,1990.2000.2010.2020;Myzery,384639,,1990.2000.2010.2020;Sutter Kain,1501204,,1990.2000.2010.2020;Sicx,1330434,,1990.2000.2010.2020
psychobilly|The Reverend Horton Heat,1376747,,1980.1990.2000.2010.2020;Demented Are Go,161621,161939202,1980.1990.2000.2010.2020;Ghoultown,469394,,1990.2000.2010.2020;7 Shot Screamers,1277726,,1990.2000.2010.2020;The Phenomenauts,8598,,2000.2010.2020;Nick Falcon,174834197,,2000.2010.2020;The Sharks,259184,,1980.1990.2000.2010.2020;Serpenteens,1074522,,1990.2000.2010.2020;The Limit Club,400565,,2000.2010.2020;Viva Hate,816528,,2000.2010.2020
skatepunk|Sum 41,459,249591,1990.2000.2010.2020;The Offspring,882,2820865,1980.1990.2000.2010.2020;Pennywise,2238,,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Strung Out,3567,,1990.2000.2010.2020;Rikk Agnew,131917,,1980.1990.2000.2010.2020;Autopilot Off,9446,,2010.2020;The Bombpops,1150916,,2000.2010.2020;Such Gold,399417,,2000.2010.2020;No Pressure,4746319,284483071,2020;The Faction,1271125,,1980.1990.2000.2010.2020;Stalag 13,81539,,1980.1990.2000.2010.2020;Stoke Signals,277072771,,2020
heartlandrock|The Traveling Wilburys,449941,,1980.1990;Tom Petty and the Heartbreakers,2110,,1970.1980.1990.2000.2010;The Gaslight Anthem,61463,206699235,2000.2010.2020;Michael Stanley,415977,,1970.1980.1990.2000.2010.2020;Iron City Houserockers,4553692,,1970.1980.1990.2000.2010.2020;Rip Gerber,292383831,1782802251,1980.1990.2000.2010.2020
instrumentalrock|Dick Dale,16895,,;Eric Johnson,12995,,;Duane Eddy,9047,216289,;The Ventures,14156,,;Mahavishnu,5899305,462020,;Khruangbin,5328540,478520598,;Reb Beach,246429,,;Andy Timmons,13551,,;Polyphia,6241820,,;Jennifer Batten,526095,1190679,;Shawn Lane,1093249,,;Greg Howe,8570,,;Neil Zaza,524945,,;Yawning Man,417746,,;Caspian,277616,,;Tim Reynolds,16842,,;Johnny A.,386719,,;Bryan Beller,99435,,;Earthless,96530,,;Los Straitjackets,420591,,;Angel Vivaldi,469119,276223670,;The Belairs,1297398,,;Grails,6504,,;Sleeping People,98193,,;Thanatopsis,5303349,,;Mike Campese,1145475,,;Sylvia Juncosa,864226,,;Bobby Keyes,4418872,,;Lateduster,6391172,,;OHMphrey,1261957,,
melodichardcore|The Offspring,882,2820865,1980.1990.2000.2010.2020;Bad Religion,936,150160,1980.1990.2000.2010.2020;Rise Against,3566,16252655,1990.2000.2010.2020;Pennywise,2238,,1980.1990.2000.2010.2020;Greg Graffin,254258,27971875,1980.1990.2000.2010.2020;Fat Mike,5860602,,1980.1990.2000.2010.2020;Thrice,316,1663706,1990.2000.2010.2020;Brian Baker,4572235,,1980.1990.2000.2010.2020;Ignite,10919,19303538,1990.2000.2010.2020;Title Fight,389540,262589827,2000.2010.2020;Dag Nasty,64202,,1980.1990.2000.2010.2020;Shelter,81341,,1990.2000.2010.2020;Strung Out,3567,,1990.2000.2010.2020;Strike Anywhere,8603,,1990.2000.2010.2020;Lifetime,7335,,1990.2000.2010.2020;Modern Life Is War,1332535,,2010.2020;Bane,8931,,2010.2020;Autopilot Off,9446,,2010.2020;Avail,14271,,1980.1990.2000.2010.2020;Flatfoot 56,7322,160992594,2000.2010.2020;The Swellers,81476,,2000.2010.2020;The Movielife,9188,,1990.2000.2010.2020;As Friends Rust,131882,15366862,1990.2000.2010.2020;Crime in Stereo,81454,,2000.2010.2020;BBS Paranoicos,348552,195608975,1990.2000.2010.2020;Chris Wollard,471592,,1990.2000.2010.2020;The Killing Tree,64790,,1990.2000.2010.2020;Close to Home,408104,,2000.2010.2020;Such Gold,399417,,2000.2010.2020;Crown of Thornz,1578043,,1990.2000.2010.2020
oldschoolhiphop|N.W.A,1004,569363,1980.1990.2000;The Sugarhill Gang,299,,1970.1980.1990.2000.2010.2020;Boogie Down Productions,8618,2088978,1980.1990;Whodini,71935,2626930,1980.1990.2000.2010.2020;T La Rock,167508,,1980.1990.2000.2010.2020;The Cold Crush Brothers,94730,,1970.1980.1990.2000.2010.2020;The Sequence,261795,,1970.1980.1990.2000.2010.2020;Trouble Funk,261802,,1970.1980.1990.2000.2010.2020;West Street Mob,261801,24178752,1980.1990.2000.2010.2020;Divine Sounds,205320,,1980.1990.2000.2010.2020
nintendocore|HORSE the band,5515,,2000.2010.2020;The Advantage,644883,,2000.2010.2020
chillwave|Neon Indian,305453,334782437,2000.2010.2020;ooooo,1005407,,2000.2010.2020;Mr Twin Sister,5895053,813866439,2000.2010.2020;Memory Tapes,308870,,2000.2010.2020;NoMBe,5549496,,2010.2020;Ark Patrol,5638804,,2010.2020
emorap|Lil Skies,12835615,,2010.2020;$uicideboy$,10159994,1493364599,2010.2020;Pouya,106096,,2010.2020;Arizona Zervas,8650540,1026196272,2010.2020;Xavier Wulf,10957770,,2010.2020;Dave Blunts,66781362,1466209822,2010.2020;midwxst,70047472,1473678677,2020;Wifisfuneral,10427460,,2010.2020;ssgkobe,56438362,1447818783,2010.2020;OmenXiii,11420466,,2010.2020
electricblues|Jimi Hendrix,849,62852,;John Mayall,10375,44649,;Lightnin' Hopkins,9521,179321,;Hubert Sumlin,74189,,;Shemekia Copeland,402705,,;Carol Fran,123252,,;Melvin Taylor,1001378,,;Katie Webster,205773,,;Kid Ramos,469697,,;Little Freddie King,155929,,;Michael Burks,398114,,;Willie Johnson,266488,,;John Nemeth,390809,,;Cedric Burnside,394661,,;Trudy Lynn,193670,,;Little Charlie & the Nightcats,1177714,,;Sugar Ray Norcia,1407134,,;Rusty Zinn,123251,,;Fabio Treves,6389156,,;Carl Weathersby,319691,,;Chris Beard,107580,,;Jimmy D. Lane,360212,,;Johnny Dyer,1228920,,;Johnny Heartsman,1177737,,;Lovie Lee,126788,,;Ron Thompson,124325,,;Sugaray Rayford,5193283,,;SISTA MONICA PARKER,403424,,;Albert Castiglia,395034,152157966,;Johnny Sansone,1097549,,
glitch|The Glitch Mob,390001,314913876,2000.2010.2020;Machinedrum,284217,168328220,2000.2010.2020;Samiyam,485461,,2000.2010.2020;Mono/Poly,252964,,2000.2010.2020;Levit∆te,10374282,,2010.2020
poprap|Missy Elliott,91,162802,1980.1990.2000.2010.2020;Macklemore,152291,283347662,2000.2010.2020;MAC MILLER,632926,419944559,2000.2010;Ice Spice,102426952,1552372505,2020;DaBaby,11363014,1175595427,2010.2020;Logic,72660,30865945,2000.2010.2020;Travie McCoy,390479,357963571,1990.2000.2010.2020;Fetty Wap,7200950,872900424,2010.2020;Rae Sremmurd,5575762,829356035,2010.2020;Latto,9551216,419799506,2010.2020;Lil Mosey,13719947,1367299533,2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Kid Ink,1154611,432461273,2000.2010.2020;Lil Skies,12835615,,2000.2010.2020;Lil Dicky,4907422,667590649,2010.2020;PnB Rock,8274374,943088005,2010.2020;BIA,67613892,1112309486,2010.2020;MattyB,2829611,418957214,2010.2020;Sky Blu,550347,,2000.2010.2020;Marky Mark And The Funky Bunch,1685662,,1990.2000.2010.2020;Mann,392436,198101,2000.2010.2020;Arizona Zervas,8650540,1026196272,2010.2020;Jidenna,7488552,963872688,2010.2020;Lil Gnar,14274653,548373501,2010.2020;Ron Browz,167261,,1990.2000.2010.2020;Queen Pen,450477,,1990.2000.2010.2020;Armani White,11669089,,2010.2020;Babyxsosa,79864142,,2010.2020;Molly Santana,49095831,1589625158,2020;Tay Money,1571521,1442617156,2010.2020
jazzfunk|Jaco Pastorius,10702,205965,1970.1980;Weather Report,2569,499809,1970.1980;Victor Wooten,10516,,1980.1990.2000.2010.2020;Randy Jackson,78470,,1980.1990.2000.2010.2020;Chuck Mangione,110730,,1970.1980.1990.2000.2010.2020;Roy Hargrove,5890,124148,1980.1990.2000.2010.2020;Roy Ayers,4933,1373769335,1970.1980.1990.2000.2010.2020;Ramsey Lewis,13032,541011,1970.1980.1990.2000.2010.2020;Marilyn Mazur,75503,,1970.1980.1990.2000.2010.2020;Fred Wesley,93393,,1970.1980.1990.2000.2010.2020;Willie Bobo,75663,,1970.1980.1990.2000.2010.2020;David Benoit,7563,,1970.1980.1990.2000.2010.2020;Bobby Byrd,8588,,1970.1980.1990.2000.2010.2020;Ray Anderson,492815,,1970.1980.1990.2000.2010.2020;Paul Jackson  Jr.,156000,1097998,1970.1980.1990.2000.2010.2020;Wilton Felder,93401,503718,1970.1980.1990.2000.2010.2020;Charlie Hunter,116864,,1990.2000.2010.2020;Eldar Djangirov,70085,,1990.2000.2010.2020;Robert Irving III,556043,,1970.1980.1990.2000.2010.2020;Larry Willis,1034557,,1970.1980.1990.2000.2010.2020;Cory Henry,2795241,,2000.2010.2020;Alvin Batiste,80846,,1970.1980.1990.2000.2010.2020;Mike Clark,811339,,1970.1980.1990.2000.2010.2020;Rick Margitza,63636,,1970.1980.1990.2000.2010.2020;Matthew Garrison,648900,,1990.2000.2010.2020;George Howard,7560,29398,1990.2000.2010.2020;Peter Madsen,1175537,,1970.1980.1990.2000.2010.2020;Barry Finnerty,666862,,1970.1980.1990.2000.2010.2020;Mark Helias,1046936,,1970.1980.1990.2000.2010.2020;Steve Tavaglione,2093381,,1970.1980.1990.2000.2010.2020
latinrock|Santana,553,,;Malo,66098,,;Diestra,2531271,,
postdisco|B. B. & Q. Band,7214390,,1970.1980.1990.2000.2010.2020;Unlimited Touch,451316,,1980.1990.2000.2010.2020;Unique,13675,,1980.1990.2000.2010.2020;Dayton,366704,,1980.1990.2000.2010.2020;Komiko,1343633,,1980.1990.2000.2010.2020
westernswing|Slim Richey,8894188,,;Bob Dunn,893996,,;Merl Lindsay,1386783,,;Jim Owen,365413,,;Arkie Shibley,1037430,,;Billy Hughes,323040,,;Jimmie Dolan,2123861,,;Red Murrell,1379286,,;Wade Ray,1039721,,
alternativecountry|Zach Bryan,71855892,1436413980,2010.2020;Shaboozey,6853437,914125510,2010.2020;The Handsome Family,13098,4671022,1990.2000.2010.2020;16 Horsepower,1414,,1990.2000.2010.2020;Old Crow Medicine Show,6000,5253595,1990.2000.2010.2020;Rick Roberts,1290370,,1980.1990.2000.2010.2020;Mike Mogis,5628897,,1990.2000.2010.2020;Malcolm Holcombe,625457,,1980.1990.2000.2010.2020;The Mavericks,81232,71033,1980.1990.2000.2010.2020;Willy Vlautin,1064431,,1980.1990.2000.2010.2020;The Little Willies,7588,,2000.2010.2020;Kelly Hogan,1001184,3647419,1990.2000.2010.2020;Brennan Gilmore,5841630,,1990.2000.2010.2020;Cross Canadian Ragweed,8509,,1990.2000.2010.2020;Reckless Kelly,240938,,1990.2000.2010.2020;William Elliott Whitmore,441726,103176388,1990.2000.2010.2020;Emily Grove,6462993,,1990.2000.2010.2020;The Bottle Rockets,8102,,1990.2000.2010.2020;Weinland,432944,,2000.2010.2020;The Wood Brothers,143000,,2000.2010.2020;Johnny Dowd,397626,,1980.1990.2000.2010.2020;ben chasny,409590,,1990.2000.2010.2020;Jim Campilongo,411898,,1980.1990.2000.2010.2020;Aubrie Sellers,8980008,,2010.2020;Richmond Fontaine,432161,,1990.2000.2010.2020;Freakwater,309243,,1980.1990.2000.2010.2020;The Knitters,66939,,1980.1990.2000.2010.2020;Robbie Fulks,202357,,1980.1990.2000.2010.2020;Sarah Borges,392964,,2000.2010.2020;Shelly Colvin,516524,,1990.2000.2010.2020
psychedelicfolk|Simon & Garfunkel,2707,,1960.1970.1980.1990.2000.2010;Neutral Milk Hotel,2189,5611466,1980.1990;Rodriguez,151551,410655634,1960.1970.1980.1990.2000.2010.2020;CocoRosie,1096,14945387,2000.2010.2020;Weyes Blood,1354368,434780384,2010.2020;Linda Perhacs,561296,,1960.1970.1980.1990.2000.2010.2020;The Holy Modal Rounders,66938,,1960.1970.1980.1990.2000.2010.2020;Julian Koster,1658612,,1980.1990.2000.2010.2020;Espers,1832,,2000.2010.2020;Jessica Pratt,497139,362166083,2000.2010.2020;Faun Fables,401537,,1990.2000.2010.2020;Castanets,1588,,2000.2010.2020;Merrell Fankhauser,310100,,1960.1970.1980.1990.2000.2010.2020;Arborea,350766,,2000.2010.2020;Big Blood,1261199,320450672,2000.2010.2020;Bobb Trimble,67343,,1980.1990.2000.2010.2020;Backworld,4995214,,1990.2000.2010.2020;The Valerie Project,14460491,,2000.2010.2020
jumpblues|Roy Brown,57521,252073,
melodicmetalcore|Black Veil Brides,443035,276789923,2000.2010.2020;Trivium,1245,47123955,2000.2010.2020;Killswitch Engage,2124,14268438,1990.2000.2010.2020;All That Remains,12054,57844144,1990.2000.2010.2020;Miss May I,261989,253411523,2000.2010.2020;Unearth,1244,,1990.2000.2010.2020;The Raven Age,5987728,,2000.2010.2020;Wovenwar,5840360,,2010.2020;Destroy The Runner,211119,,2000.2010.2020;Until I Wake,82632802,,2010.2020;Balmora,50655742,1684659661,2020
neopsychedelia|MGMT,69627,251553551,2000.2010.2020;Echo and the Bunnymen,166763,829532,1970.1980.1990.2000.2010.2020;Scott Weiland,13446,469946,1980.1990.2000.2010;Beach House,75055,,2000.2010.2020;Super Furry Animals,5921,,1990.2000.2010.2020;Screaming Trees,16535,484823,2000;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;The Green Pajamas,1158081,,1980.1990.2000.2010.2020;Zabrinski,1331220,,2000.2010.2020;Red Vox,10067532,1095443062,2010.2020;M Ross Perkins,10807692,,2000.2010.2020;Brutal Juice,406967,,1990.2000.2010.2020;De Novo Dahl,73440,,2000.2010.2020;Pete International Airport,466411,,1990.2000.2010.2020;The Black Hollies,98290,,2000.2010.2020;Innaway,499196,,2000.2010.2020
noisepop|Bob Mould,75834,524371,1980.1990.2000.2010.2020;Kero Kero Bonito,4673985,631279261,2010.2020;Vivian Girls,148442,,2000.2010.2020;Mary Timony,75967,,1990.2000.2010.2020;Colleen Green,903333,,2010.2020;Joanna Gruesome,2818861,,2010.2020;Speedy Ortiz,4742521,,2010.2020;Nerdkween,4888827,,2000.2010.2020;Crystal Stilts,173592,,2000.2010.2020;henry's dress,409745372,,1990.2000.2010.2020;Kraus,4610048,,2010.2020;Bats & Mice,13837575,,2000.2010.2020;Depth & Current,4588775,,2000.2010.2020;Gauntlet Hair,812505,,2000.2010.2020;Lenola,1246925,,1990.2000.2010.2020;Thee Heavenly Music Association,5032228,,2000.2010.2020;Morella's Forest,241624,,1990.2000.2010.2020;MUNNYCAT,12337746,,2010.2020;Black Ends,93472382,,2010.2020
stridepiano|Thelonious Monk,5136,45058,;Art Tatum,57510,127987,;James P. Johnson,82035,,;Una Mae Carlisle,157734,,;Louis Mazetier,1341699,,
artpunk|Yeah Yeah Yeahs,964,1265171,2000.2010.2020;Wire,8461,3184306,1970.1980.1990.2000.2010.2020;Tom Verlaine,66392,,1970.1980.1990.2000.2010.2020;Butthole Surfers,858,396656,1980.1990.2000.2010.2020;Richard Hell & The Voidoids,195033,,1970.1980.1990.2000.2010.2020;The Garden,278021,,2010.2020;Rock Kills Kid,8467,,2000.2010.2020;Upper Wilds,14635043,,2010.2020;Chinas Comidas,5516105,,1970.1980.1990.2000.2010.2020;The Beakers,60787,,1980.1990.2000.2010.2020;Erasers,339413,,1970.1980.1990.2000.2010.2020;Drakulas,8443832,,2010.2020;Echocast,1171687,,1990.2000.2010.2020
contemporarychrist|John Michael Talbot,211114,,1960.1970.1980.1990.2000.2010.2020;Amy Grant,616,,1970.1980.1990.2000.2010.2020;Jeremy Camp,4003,574264,2000.2010.2020;Lauren Daigle,5265504,722177758,2010.2020;Edwin Hawkins,16717,,1960.1970.1980.1990;Keith Green,211349,,1960.1970.1980.1990.2000.2010.2020;Natalie Grant,16652,6596710,1990.2000.2010.2020;Casting Crowns,4000,3501817,1990.2000.2010.2020;Rich Mullins,14553,1504452,1980.1990.2000.2010.2020;MercyMe,4004,5360449,1990.2000.2010.2020;Israel Houghton,134128,15204357,1990.2000.2010.2020;Phil Keaggy,64357,,1960.1970.1980.1990.2000.2010.2020;Matthew West,3998,3847175,1990.2000.2010.2020;Danny Gokey,329730,,2000.2010.2020;Carman,65984,,1980.1990.2000.2010.2020;John Elefante,66143,,1980.1990.2000.2010.2020;Joy Williams,5239,1504248,2000.2010.2020;Bob Carlisle,16224,,1980.1990.2000.2010.2020;Marcos Witt,390251,6557918,1980.1990.2000.2010.2020;Sandi Patty,64367,3944981,1970.1980.1990.2000.2010.2020;Kari Jobe,166854,136770805,2000.2010.2020;Don Moen,70735,1854118,1980.1990.2000.2010.2020;Jenn Bostic,776726,,2000.2010.2020;Michael Tait,241767,,1980.1990.2000.2010.2020;Jump5,214793,656537,1990.2000.2010.2020;Susan Ashton,237582,,1990.2000.2010.2020;Sara Groves,15631,,1990.2000.2010.2020;Dustin Kensrue,270361,,1990.2000.2010.2020;Bob Hartman,1285903,,1970.1980.1990.2000.2010.2020;Ron Kenoly,245943,,1960.1970.1980.1990.2000.2010.2020
dancerock|Roger Taylor,9447,,1980.1990.2000.2010.2020;Blondie,425,1012882,1980.1990.2000.2010.2020;Billy Idol,2111,550949,1980.1990.2000.2010.2020;Walk The Moon,525307,451783136,2000.2010.2020;Dan Bull,1527875,152711613,2000.2010.2020;Ima Robot,210832,,2000.2010.2020;Times Two,482217,,1980.1990.2000.2010.2020;mouse fire,403919,,2000.2010.2020
dronemusic|Brian Eno,2042,38124,;Spacemen 3,9595,63093367,;Bass Communion,1338214,,;Kali Malone,12281358,998593039,;Stars of the Lid,60857,,;Jon Gibson,129733,,;Labradford,60848,,;Yoshi Wada,6073776,1397894676,;Mark McGuire,1210702,5556332,;Faith Coloccia,14877675,,;Wreck and Reference,2255801,,;Bull of Heaven,78040612,1483982173,;Cousin Silas,1269783,,;Andrew Weathers,402961,,;If Thousands,1245627,,;Pelt,1330972,,;Warning Light,4888810,,;Heavy Winged,1264100,,;Lotus Eaters,67567,,;Mountains,432711,,;Belong,67348,,;Darren Tate,9286,,;Midwife,48474432,,;Sister Grotto,11148038,,;Still North,333956631,,
hiphouse|Far East Movement,152218,159256095,2000.2010.2020;The Outhere Brothers,3190,13315395,1980.1990.2000.2010.2020
glampunk|The Heart Attacks,152520,,2000.2010.2020;We Are The Fury,16498,,1990.2000.2010.2020;All the Pretty Horses,5849710,,1990.2000.2010.2020
garagepunk|The Donnas,928,154906,1990.2000.2010.2020;The Cramps,3918,,1970.1980.1990.2000.2010.2020;Viagra Boys,9652812,,2010.2020;Billy Childish,403117,,1970.1980.1990.2000.2010.2020;Cloud Nothings,415809,,2000.2010.2020;New Bomb Turks,4235,,1990.2000.2010.2020;The Fuzztones,14875,,1980;Coachwhips,5215852,,2000.2010;Nick Rock'n'Roll,5571085,,1970.1980.1990.2000.2010.2020;The Mummies,498519,,1980.1990.2000.2010.2020;The Orwells,4042928,530305900,2000.2010;Destroy Boys,14494131,,2010.2020;Mick Collins,197378,,1980.1990.2000.2010.2020;The Turbo A.C.'s,155466,,1990.2000.2010.2020;Scared Of Chaka,79520,,1990.2000.2010.2020;The Devil Dogs,157599,,1980.1990.2000.2010.2020;PWR BTTM,8433362,,2010.2020;Terbutalina,9336158,,2010.2020;Bad Nerves,12119174,,2010.2020;Demons,1005851,,1990.2000.2010.2020;The Defectors,131617,,1990.2000.2010.2020;Private Function,12057294,,2010.2020;Tyvek,470744,,2000.2010.2020;King Louie Bankston,223716665,,1980.1990.2000.2010.2020;Reigning Sound,108343,5638062,2000.2010.2020;The Flaming Stars,816504,,1990.2000.2010.2020;The Hentchmen,11015,,1990.2000.2010.2020;The People's Temple,1252513,,2000.2010.2020;The Rats,374121,,1980.1990.2000.2010.2020;The Scarred,418017,,2000.2010.2020
moombahton|Danny Ocean,11443084,1248515752,2010.2020
texasblues|Lightnin' Hopkins,9521,179321,;Black Ace,88539,,;Denny Freeman,441957,,;Ramblin' Thomas,376639,,;Guy Forsyth,383288,,;Diunna Greenleaf,395759,,;Andrew "Jr Boy" Jones,1166825,,;Pete Mayes,2659621,,;Robert Ealey,81985,,;Bob Kirkpatrick,129082,,
gypsypunk|Gogol Bordello,5361,,1990.2000.2010.2020;Motherhead Bug,1304048,,1990.2000.2010.2020;Boiled In Lead,376715,,1990.2000.2010.2020;Juana Ghani,5390161,,2000.2010.2020
psychedelicpop|MGMT,69627,251553551,2000.2010.2020;The Damned,6415,3184019,1970.1980.1990.2000.2010.2020;The Turtles,4194,41690586,1960.1970;Ian McLagan,581871,,1960.1970.1980.1990.2000.2010.2020;LSD,14720447,1377413450,2010.2020;Bonzo Dog Doo Dah Band,1233089,,1960.1970.1980.1990.2000.2010.2020;The Polyphonic Spree,1520,3647816,2000.2010.2020;Episode Six,1384202,,1960.1970.1980.1990.2000.2010.2020;Let's Eat Grandma,9816210,,2010.2020;Cardiacs,15297685,,1970.1980.1990.2000;The Apples in Stereo,5281,2729853,1990.2000.2010.2020;The Lemon Pipers,78221,,1960.1970.1980.1990.2000.2010.2020;Beachwood Sparks,617450,,1990.2000.2010.2020;Mild High Club,7319006,,2010.2020;The Dukes Of Stratosphear,211348,,1980.1990.2000.2010.2020;Chris Cohen,4424783,,1990.2000.2010.2020;Midnight Movies,67932,,2000.2010.2020;Bobby Bones,9594802,,1980.1990.2000.2010.2020;Sons of Raphael,13239623,,2010.2020;Fixers,820126,,2000.2010.2020;Orange Hat,1107527,,1980.1990.2000.2010.2020;Sore Eros,401587,,2000.2010.2020;The Cherry People,4612316,,1960.1970.1980.1990.2000.2010.2020;The Mirage,3934891,,1960;The Nova Local,146705792,,1960.1970.1980.1990.2000.2010.2020;The Pillbugs,2337161,,1990.2000.2010.2020;The Story,264744,,2000.2010.2020;The Tuneful Trolley,215027,,1960.1970.1980.1990.2000.2010.2020
queercore|Pansy Division,5883,,1990.2000.2010.2020;Lesbians on Ecstasy,1733,,2000.2010.2020;Team Dresch,1227215,2818938,1990.2000.2010.2020;Limp Wrist,9845878,,1990.2000.2010.2020;God Is My Co-Pilot,111617,,1990.2000.2010.2020;Excuse 17,2343381,,1990.2000.2010.2020;Tribe 8,1073597,,1990.2000.2010.2020;GO!,327481,,1980.1990.2000.2010;Larva,278811,,1990.2000.2010.2020;PWR BTTM,8433362,,2010.2020;THUS LOVE,159638122,,2010.2020;The Hirs Collective,12597231,,2010.2020;Sister George,174531577,,1990.2000.2010.2020;The Dead Betties,6604344,,2000.2010.2020;The Need,420160,,1990.2000.2010.2020;The Third Sex,4148261,,1990.2000.2010.2020;Fagatron,6387520,,1990.2000.2010.2020;Proper.,12507832,,2010.2020;FaulenzA,10880768,1038925703,2000.2010.2020;Aye Nako,1443092,,2010.2020;Sarah and the Safe Word,9124022,,2010.2020;Yu,214011017,1554841797,2020;Your Heart Breaks,427134,,1990.2000.2010.2020;ASSACRE,5301670,,2000.2010.2020;GRLwood,12833659,,2010.2020;Mint Green,11477244,,2010.2020;Cutting Room Floor,1179012,,2010.2020;L.A. Exes,117688832,,2020;The Oozes,98698242,,2010.2020;Agatha,111913,,2000.2010.2020
rootsrock|The Traveling Wilburys,449941,,1980.1990;Calexico,1596,14351970,1990.2000.2010.2020;The Wallflowers,3459,107946,1980.1990.2000.2010.2020;The Marshall Tucker Band,7235,,1970.1980.1990.2000.2010.2020;Grace Potter And The Nocturnals,358737,,2000.2010.2020;The Brandos,378323,,1980.1990.2000.2010.2020;Bronze Radio Return,465865,,2000.2010.2020;The Paladins,391726,,2010.2020;The Blue Velvets,1702236,,1960.1970.1980.1990.2000.2010.2020;Hugh Pool,4980395,,1980.1990.2000.2010.2020;Freddy Jones Band,1575668,282852369,1990.2000.2010.2020;Sweet Japonic,513134,,2000.2010.2020;Swinging Steaks,364681,,1980.1990.2000.2010.2020;Truth & Salvage Co.,389659,,2000.2010.2020;Scruffy the Cat,1033073,,1980.1990.2000.2010.2020;Kate and Corey,5662510,,2010.2020;Whiskey N' Rye,6399404,,2010.2020;Bob Walkenhorst,810692,,1970.1980.1990.2000.2010.2020;Fivewise,1165114,,2000.2010.2020
antifolk|Regina Spektor,1568,20006408,2000.2010.2020;The Moldy Peaches,2034,,1990.2000.2010.2020;Jeffrey Lewis,5408,,1990.2000.2010.2020;AJJ,9869368,,2000.2010.2020;Diane Cluck,309185,,2000.2010.2020;Mirah,6974,,1990.2000.2010.2020;Jenn Lindsay,1144009,,1990.2000.2010.2020;Kirk Kelly,4199167,,1980.1990.2000.2010.2020;Dufus,125336,,1990.2000.2010.2020;Ching Chong Song,469443,,2000.2010.2020;Elastic No-No Band,1171358,,2000.2010.2020;The Debutante Hour,430092,,2000.2010.2020;The Uncluded,4394017,,2000.2010.2020;Kettle Rebellion,5642388,849437481,2010.2020
boombap|Dj Premier,290503,1209631,1980.1990.2000.2010.2020
deathgrind|Cattle Decapitation,14471,,1990.2000.2010.2020;Shane Embury,4601860,,1980.1990.2000.2010.2020;Terrorizer,161232,45445107,1980.1990.2000.2010.2020;Cephalic Carnage,3395,,1990.2000.2010.2020;Mortician,14704,,1980.1990.2000.2010.2020;Misery Index,65396,,2000.2010.2020;Exhumed,57487,74420429,1990.2000.2010.2020;Animosity,81580,,2000.2010.2020;Circle of Dead Children,190207,,1990.2000.2010.2020;Defecation,66732,,1980.1990.2000.2010.2020;Travis Ryan,1074896,,1990.2000.2010.2020
outlawcountry|The Highwaymen,112328,1490284,;Colter Wall,7652482,975397569,;Terry Allen,414907,1326893,;Whitey Morgan and the 78's,1025828,285344167,;Sherry Winger,348180981,,;Creed Fisher,10244050,955266272,;Dallas Moore,397290,5954158,
piedmontblues|Reverend Gary Davis,114225,,;Irene Scruggs,279157,,;The suitcase Brothers,112508,1707397523,
southernhiphop|Lil Pump,10668131,1129587661,2010.2020;Young Thug,1590752,81886939,2010.2020;Future,165930,128050210,2000.2010.2020;Migos,4962010,569925101,2000.2010.2020;DaBaby,11363014,1175595427,2010.2020;Lil Baby,398521,1276656483,2010.2020;YoungBoy Never Broke Again,11279454,1168822104,2010.2020;Offset,68334,3973268,2000.2010.2020;Gunna,4344192,1236267297,2010.2020;Ace Hood,154055,278942211,2000.2010.2020;Ken Carson,2568121,1434801023,2010.2020;BROCKHAMPTON,7406332,960102996,2010.2020;Jelly Roll,613934,,2000.2010.2020;Slim Thug,11133,927827,1990.2000.2010.2020;Rich The Kid,4989034,561444659,2010.2020;GloRilla,59691632,1441017729,2010.2020;Z-Ro,5481,42030420,1990.2000.2010.2020;Lil' Flip,4985,1903801,1990.2000.2010.2020;Big K.R.I.T.,493082,159204910,2000.2010.2020;Jazze Pha,1411914,,1980.1990.2000.2010.2020;Curren$y,402158,,2000.2010.2020;Rasheeda,7183,100714,1990.2000.2010.2020;Rich Homie Quan,4312845,572481429,2010.2020;Isaiah Rashad,5515551,605391263,2000.2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Hurricane Chris,15047,,2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020;Pouya,106096,,2010.2020;Spotemgottem,58922902,1450569463,2010.2020
comedyrock|Tenacious D,445,1166315,;Bloodhound Gang,421,861350,;John Konesky,8104929,,;Beatallica,1780,,;Spinal Tap,78374,328242,;El Bananero,71135632,,;Dread Zeppelin,6491,,;Green Jellÿ,3110,396623,;The Dan Band,403617,,;The Jimi Homeless Experience,1142824,,;Fragile Rock,7202412,,;Raymond and Scum,982150,,;Mike Bray,4761054,,
undergroundhiphop|Big L,8839,855039,1990;Immortal Technique,3525,,2000.2010.2020;Lord Finesse,290505,,1980.1990.2000.2010.2020;Army of the Pharaohs,5093,,1990.2000.2010.2020;Esham,469065,,1980.1990.2000.2010.2020;R.A. The Rugged Man,233,,1990.2000.2010.2020;Joell Ortiz,384995,,1990.2000.2010.2020;Westside Gunn,8323782,,2010.2020;O.C.,436035,,1990.2000.2010.2020;Crooked I,365201,,1990.2000.2010.2020;Buckshot,60450,,1990.2000.2010.2020;Styles of Beyond,1394,,1990.2000.2010.2020;Anybody Killa,1575820,,1990.2000.2010.2020;MC Breed,94763,,1980.1990.2000.2010.2020;Rapsody,186408,6283845,2000.2010.2020;Kam,147032,,1980.1990.2000.2010.2020;Domo Genesis,4808909,433387781,2000.2010.2020;Tha Alkaholiks,4071,200367,1990.2000.2010.2020;Boot Camp Clik,9614,,1990.2000.2010.2020;Greydon Square,4049368,,2000.2010.2020;Blaze Ya Dead Homie,377355,,1990.2000.2010.2020;Big Pooh,1107255,,1990.2000.2010.2020;Open Mike Eagle,390193,368967416,2000.2010.2020;Cannibal Ox,5578,,1990.2000.2010.2020;Ka,125491162,,1990.2000.2010.2020;OuterSpace,12790,,1990.2000.2010.2020;The Foreign Exchange,2775,,2000.2010.2020;Ali Vegas,92169,,1990.2000.2010.2020;Abstract Rude,258866,,1990.2000.2010.2020;Reef the Lost Cauze,373956,,1990.2000.2010.2020
comedyhiphop|Macklemore,152291,283347662,2000.2010.2020;D12,417645,,1990.2000.2010;Ski Mask the Slump God,11347866,1174308445,2010.2020;Lil Dicky,4907422,667590649,2010.2020;Three Loco,4121796,,2010.2020
cowpunk|Beat Farmers,5589116,,1980.1990.2000.2010.2020;Mary Prankster,1115598,,1990.2000.2010.2020;Skid Roper,1090280,,1980.1990.2000.2010.2020;500 Miles to Memphis,394115,,2000.2010.2020;Goober & The Peas,4309104,,1990.2000.2010.2020;Guns Of Nevada,401234,,2000.2010.2020;Green Corn Revival,804053,,2000.2010.2020
politicalhiphop|N.W.A,1004,569363,1980.1990.2000;Public Enemy,3233,36954,1980.1990.2000.2010.2020;Immortal Technique,3525,,2000.2010.2020;dead prez,5593,,1990.2000.2010.2020;Non Phixion,6489,,1990.2000.2010.2020;7L & Esoteric,14597,,1990.2000.2010.2020;NYOIL,117467,,1990.2000.2010.2020
powerviolence|Nails,1336421,,2000.2010.2020;Man Is The Bastard,159189,,1990.2000.2010.2020;Dropdead,390777,,1990.2000.2010.2020;Infest,404310,,1980.1990.2000.2010.2020;Full Of Hell,1410927,461570858,2000.2010.2020;Charles Bronson,4207,,1990;Reversal Of Man,11851169,,1990.2000.2010.2020;Bastard Noise,409111,,1990.2000.2010.2020;Neon Christ,201813,,1980.1990.2000.2010.2020;Black Army Jacket,385511,,1990.2000.2010.2020;Suffering Luna,1689254,,1990.2000.2010.2020;Swallowing Shit,1330593,,1990.2000.2010.2020;Regional Justice Center,13142017,1274690273,2010.2020;Ingrown,4406687,599992857,2010.2020;World of Pleasure,107629732,1532502479,2020
psychedelicsoul|Rare Earth,10377,103986,1960.1970.1980.1990.2000.2010.2020;Rotary Connection,110555,1967771,1960.1970.1980.1990.2000.2010.2020;Black Merda,301745,,1960.1970.1980.1990.2000.2010.2020;The Stepkids,542093,,2000.2010.2020
souljazz|Pat Martino,66102,,;Lou Donaldson,14902,394680,;Nat Adderley,66051,,;Albert Heath,4462339,,;Les Mccann,66011,56601,;Gene Harris,2450,,;Lonnie Smith,215691,1372184937,;Jimmy McGriff,11304,,;Johnny "Hammond" Smith,205413,,;Gene Ludwig,1328434,,;Calvin Keys,4337583,,;Delvon Lamarr Organ Trio,13616405,,
boogaloo|Pete Rodriguez,112170,,
christianpunk|The Wedding,65936,,2000.2010.2020;Hangnail,104013,,1990.2000.2010.2020;One Bad Pig,66127,,1980.1990.2000.2010.2020;Pocket Change,415555,,1990.2000.2010.2020;No Lost Cause,5074040,,2010.2020;Lust Control,1123778,,1980.1990.2000.2010.2020;The Lonely Revolts,4065717,,2010.2020
countryrap|Morgan Wallen,7188840,829142092,2010.2020;Blanco Brown,64568682,,2010.2020;Cowboy Troy,14999,,1990.2000.2010.2020;Big Smo,2691491,,1990.2000.2010.2020;RMR,11189750,,2010.2020
freestylemusic|La India,487555,248953,1980.1990.2000.2010.2020;Information Society,66096,166459,1980.1990.2000.2010.2020;Lisa Lisa & Cult Jam,133527,1389386,1980.1990;Lil Suzy,1221007,2902100,1980.1990.2000.2010.2020;Tony Moran,416705,440523272,1980.1990.2000.2010.2020;Sa-Fire,1303753,4312224,1980.1990.2000.2010.2020;Exposé,5640,132600463,1980.1990.2000.2010.2020;George LaMond,508571,,1980.1990.2000.2010.2020;Lisette Melendez,565719,7197434,1980.1990.2000.2010.2020;Angelina,58160,,1990.2000.2010.2020;Rockers Revenge,1487198,,1980.1990.2000.2010.2020;Corina,76242662,,1980.1990.2000.2010.2020;TKA,265511,,1980.1990.2000.2010.2020;The Cover Girls,508384,13305914,1980.1990.2000.2010.2020;Tussle,61398,,2000.2010.2020;Pajama Party,79755,,1990.2000.2010.2020;Sandee,269906,,1980.1990.2000.2010.2020;Sequal,2573041,,1980.1990.2000.2010.2020;Tiger Moon,7326900,,1980.1990.2000.2010.2020;LIL' JOHANNA,1577885,276606873,2000.2010.2020
miamibass|Quad City DJ's,9120,,1980.1990.2000.2010.2020;Kilo Ali,317365,,1990.2000.2010.2020;DJ Magic Mike,209429,,1980.1990.2000.2010.2020
oldtimemusic|Ralph Stanley,7177,,;Rhiannon Giddens,4625888,271874135,;Abigail Washburn,524283,23597657,;Mike Seeger,274575,2753037,;Old Crow Medicine Show,6000,5253595,;Carolina Chocolate Drops,394655,159978044,;Gid Tanner,3069071,,;Fiddlin' John Carson,376699,,;Clayton McMichen,375935,,;Riley Puckett,135342,,;Henry Whitter,376185,,;Dock Boggs,251962,,;Roy Harvey,278734,,;New Lost City Ramblers,1441778,,;Asa Martin,376067,,;Charlie Monroe,61745,,;Allen Brothers,375933,,;Kristin Andreassen,469589,,;Riley Baugus,5161602,,;Tommy Jarrell,3893191,,;Uncle Earl,288081,,;Cousin Emmy,304486,,;Dillard Chandler,302144,,;Ketch Secor,1108919,,;Stripling Brothers,107253,,;Clark Kessinger,302134,,;James Leva,1128381,,;Dykes Magic City Trio,191249,,;Mississippi Possum Hunters,4459382,,;The Carolina Tar Heels,376508,,
operaticpop|Alan Menken,2912,393023,;Micheal Castaldo,1129444,,;Romina Arena,1926151,,
urbancontemporary|Iyaz,324002,326644025,2000.2010.2020;Danity Kane,4603,178426569,2000.2010.2020;Wisin,15898,49252346,1990.2000.2010.2020;Residente,1539580,,2000.2010.2020;Black Sheep,7543,,1980.1990.2000.2010.2020;Adassa,75484,,2000.2010.2020;Sergio George,4066641,,1970.1980.1990.2000.2010.2020;Yarbrough & Peoples,143027,,1980.1990.2000.2010.2020;Guelo Star,361257,,1990.2000.2010.2020;Bone Brothers,4585788,,2000.2010.2020;Frankie Cutlass,448768,,1980.1990.2000.2010.2020;Red-I,10119234,,2010.2020;Nikki & Rich,296990,,2000.2010.2020;Serabee,317376,,2000.2010.2020;EGB,1291772,,2010.2020;C.Nichole,6808383,,2010.2020;Lito Kirino,9412092,,2000.2010.2020
bitpop|Anamanaguchi,427466,265024913,2000.2010.2020;Trash80,8022,,1990.2000.2010.2020
classicfemaleblues|Lucille Bogan,57095,,;Lucille Hegamin,110096,,;Lena Wilson,125799,,
christianhiphop|Mase,5814,1413499,1990.2000.2010.2020;tobyMac,2447,635550,1980.1990.2000.2010.2020;dc Talk,15543,633206,1980.1990.2000.2010.2020;Funky,102865,80960663,1990.2000.2010.2020;Tedashii,483706,162790874,2000.2010.2020;KB,322144,,2000.2010.2020;Trip Lee,393328,130043076,2000.2010.2020;Sevin,520568,,1990.2000.2010.2020;Da' T.R.U.T.H.,419914,,2000.2010.2020;Alex Zurdo,391993,154146719,2000.2010.2020;Sho Baraka,466130,260213661,2000.2010.2020;Propaganda,7141043,,1990.2000.2010.2020;Canon,152521,,2000.2010.2020;Eshon Burgundy,4048653,252223643,2000.2010.2020;Almighty,123685,,2010.2020;DJ Maj,2337981,,1990.2000.2010.2020;The Ambassador,317531,,1990.2000.2010.2020;Swoope,1675290,448774415,2010.2020;K-Drama,244832,,2000.2010.2020;Stephen the Levite,441052,,2000.2010.2020;JAI,1025262,,2000.2010.2020;George Moss,463448,,2000.2010.2020;Je'kob,4084283,,2010.2020;Joey The Jerk,6189086,,1990.2000.2010.2020;Datin,4727597,,2000.2010.2020;Freddie Bruno,243794,,1990.2000.2010.2020;Soup The Chemist,7739860,,1980.1990.2000.2010.2020;Sintax the Terrific,122246,,1990.2000.2010.2020;Japhia Life,1673454,,2000.2010.2020;Bizzle,1915011,333702793,2000.2010.2020
slowcore|Duster,77142812,,1990.2000.2010.2020;Midwife,48474432,,2010.2020
sunshinepop|The Mamas & The Papas,539,62313,1960.1970;The Turtles,4194,41690586,1960.1970;The 5th Dimension,1139,,1960.1970.1980.1990.2000.2010.2020;The Buckinghams,78015,827926,1960.1970.1980.1990.2000.2010.2020;Harpers Bizarre,9876,192904,1960.1970.1980.1990.2000.2010.2020;The Free Design,332001,,1960.1970.1980.1990.2000.2010.2020;The Friends Of Distinction,137257,,1960.1970;The Yellow Balloon,297215,,1960.1970.1980.1990.2000.2010.2020;Magic Kids,356533,,2000.2010.2020
tribalhouse|Chris Cox,103364,,1980.1990.2000.2010.2020
swamprock|John Fogerty,2140,147445,1960.1970.1980.1990.2000.2010.2020;Tommy McLain,1343496,,1960.1970.1980.1990.2000.2010.2020;The Radiators,78175,,1970.1980.1990.2000.2010.2020
wizardrock|Harry and the Potters,16363,,2000.2010.2020;Draco and the Malfoys,874901,,2000.2010.2020;The Parselmouths,415951,,2000.2010.2020
geekrock|OK Go,1279,564656,1990.2000.2010.2020;Nerf Herder,72880,,1990.2000.2010.2020;Time Crash,6830395,,2010.2020
louisianablues|Tuts Washington,371141,,;Smoky Babe,1256112,,
jerseyclub|Ice Spice,102426952,1552372505,2020;Bandmanrill,85955692,,2020
memphisrap|GloRilla,59691632,1441017729,2010.2020;Moneybagg Yo,7889792,991187319,2010.2020;Key Glock,11816945,,2010.2020;Big Scarr,85031292,1497604506,2010.2020;Gloss Up,14472763,,2010.2020;Gangsta Blac,1332019,,1980.1990.2000.2010.2020;Finesse2Tymes,15200001,,2010.2020;K Carbon,68788002,,2010.2020
pianorock|The Fray,4527,31239777,;The Dresden Dolls,965,5964840,;Augustana,326,62450480,;Quiet Company,121508,,
swampblues|Lazy Lester,210077,,
soulblues|Koko Taylor,8992,34085,1960.1970.1980.1990.2000.2010.2020;Carol Fran,123252,,2020;Barbara Carr,195335,,1960.1970.1980.1990.2000.2010.2020;Ted Hawkins,365251,,1960.1970.1980.1990.2000.2010.2020;Trudy Lynn,193670,,1960.1970.1980.1990.2000.2010.2020;Joey Gilmore,1062322,,1960.1970.1980.1990.2000.2010.2020;David Brinston,383637,,1970.1980.1990.2000.2010.2020
chicanorap|Akwid,13966,34829565,1990.2000.2010.2020;Mr. Capone-E,478241,157217832,2000.2010.2020;A.L.T.,890478,,1990.2000.2010.2020;that mexican ot,140293892,,2020;SERIO,390989,,2000.2010.2020
choppedandscrewed|DJ Screw,97514,,;OG Ron C,99523,154213322,;C.Nichole,6808383,,
midwestemo|American Football,988403,27560658,;Title Fight,389540,262589827,;Say Anything,12177,19547707,;Minus the Bear,7154,,;Texas Is The Reason,1319654,,;The Swellers,81476,,;The Honorary Title,10392,,;The Front Bottoms,2349961,322458359,;Hot Mulligan,7087965,,;The Appleseed Cast,15931,,;Nightmare of You,3738,,;Steel Train,427638,,;Danger Radio,74884,,;Punchline,8130,,;The Hotelier,5534960,,;Mom Jeans.,13336375,,;The Myriad,4585563,,;Kind of Like Spitting,107802,,;Say No More,263255,,;Head Of Femur,2347771,,;P.S. Eliot,443085,,;Macseal,10877408,,;saturdays at your place,145906502,,;hoodkeem,284745411,,;Too Snoozed,298984481,1545313652,;Oakwood,199669477,1492393705,
paisleyunderground|The Bangles,994,3932789,1980.1990.2000.2010.2020;The Dream Syndicate,64171,44940400,1980.1990.2000.2010.2020;The Three O'Clock,131918,,1980.1990.2000.2010.2020
nerdcore|Porta,13561,,2000.2010.2020;MC Frontalot,15763,,1990.2000.2010.2020;Mega Ran,4665964,,2000.2010.2020;Optimus Rhyme,1107476,,2000.2010.2020;Starbomb,5427107,,2010.2020;Sammus,3506431,553358747,2010.2020;Adam WarRock,5289688,382586569,2010.2020;Dual Core,475527,258166756,2000.2010.2020;Beefy,4760993,,2000.2010.2020;ytcracker,16400,,1990.2000.2010.2020;Richie Branson,1213203,,2010.2020;Schaffer the Darklord,818487,,1990.2000.2010.2020
southernsoul|St. Paul & The Broken Bones,5462432,795004362,;Vick Allen,1068187,,
swingrevival|Big Bad Voodoo Daddy,3495,106219,1990.2000.2010.2020;Hipster Daddy-O And The Handgrenades,6216366,,1990.2000.2010.2020
christianhardcore|No Innocent Victim,67215,,1990.2000.2010.2020;A Bullet for Pretty Boy,394800,,2010.2020;The Great Commission,405744,,2000.2010.2020;Debtor,1360809,,2000.2010.2020;XDisciplex A.D.,1292659,,1990.2000.2010.2020;A COMMON GOAL,415445,,2000.2010.2020;Jump Ship Quick,5405495,,2000.2010.2020;Few Left Standing,243736,,1990.2000.2010.2020;See the Rise,4602519,,2010.2020
conscioushiphop|Big K.R.I.T.,493082,159204910,;Army of the Pharaohs,5093,,;Lakim Shabazz,94784,,;Ramaj Eroc,4808803,441178274,;Damián Martinez,7527284,1669624999,;Uncommon Nasa,5015991,676865624,
latinhouse|Erick Morillo,7190,4834979,1980.1990.2000.2010.2020
reggaerock|Pepper,151,,;Passafire,394928,,;The Expendables,390234,,;Raggadeath,10441,,;The Movement,175345,,;Too Rude,982933,,;Common Kings,3789311,,
footwork|Dj Rashad,338432,,1990.2000.2010.2020;JLin,1142342,,2000.2010.2020
melodicblackmetal|Uada,10166380,,2010.2020;The Funeral Pyre,434030,,2000.2010.2020
palmdesertscene|Desert Sessions,144451,17060423,;Scott Reeder,174110,,;Alexandra Savior,8671110,1005913385,;Molly McGuire,5411165,,
pluggmusic|Rich The Kid,4989034,561444659,2010.2020;Rich Amiri,79197392,1488752057,2010.2020;LAZER DIM 700,159929712,,2010.2020;Autumn!,58709932,,2010.2020;Bktherula,77246362,,2010.2020
bouncemusic|Magnolia Shorty,1094179,,1990.2000.2010.2020;Sissy Nobby,1094184,,2000.2010.2020
christianalternati|Sixpence None the Richer,3240,22683,1990.2000.2010.2020;Aryn Michelle,1421853,,2000.2010.2020
glitchhop|Dheusta,14729395,1380020343,2010.2020
emopop|Fall Out Boy,404,28673423,2000;Jimmy Eat World,346,,1990.2000.2010.2020;Hey Monday,390115,,2000.2010.2020;The Ataris,4224,1046357,1990.2000.2010.2020;The Maine,66730,268579357,2000.2010.2020;Cute Is What We Aim For,14464,159378970,2000.2010.2020;Quietdrive,6007,,2000.2010.2020;We Are the In Crowd,415841,336842464,2000.2010.2020;Amber Pacific,3013,,2000.2010.2020;Citizen,313452,,2000.2010.2020;State Champs,668226,388451690,2010.2020;The Juliana Theory,2769,521457,1990.2000.2010.2020;Real Friends,4710496,431965176,2010.2020;Autopilot Off,9446,,2010.2020;The Matches,7777,,1990.2000.2010.2020;The Movielife,9188,,1990.2000.2010.2020;Ari Abdul,158510042,1606828852,2020;House of Heroes,209689,,1990.2000.2010.2020;Sing It Loud,71039,,2000.2010.2020;Knuckle Puck,5550977,577133451,2010.2020;Halifax,5720,,2000.2010.2020;The Downtown Fiction,403254,,2000.2010.2020;Runner Runner,402454,,2000.2010.2020;A Loss for Words,396309,,1990.2000.2010.2020;Go Radio,371319,292176044,2000.2010.2020;Fight Fair,394922,,2000.2010.2020;Daphne Loves Derby,1359,,2000.2010.2020;Pollen,144260822,,1990.2000.2010.2020;City Lights,394563,,2000.2010.2020;Classic Case,66726,,2000.2010.2020
industrialhiphop|Strange Parcels,1448929,,1990.2000.2010.2020
honkytonk|Hank Williams,8493,,;Loretta Lynn,5098,59398,;Johnny Bush,140898,,;Whitey Morgan and the 78's,1025828,285344167,;Leaf Rapids,7576492,1454075440,;Bobby Dove,11228980,1166744916,
slackerrock|Sebadoh,4302,,1980.1990.2000.2010.2020;Asian Glow,120684652,,2010.2020;Jawny,81089512,,2010.2020
newyorkhardcore|Agnostic Front,3272,,1980.1990.2000.2010.2020;Biohazard,7282,192082,1980.1990.2000.2010.2020;Sick of It All,675,730832,1980.1990.2000.2010.2020;Madball,7748,7255611,1980.1990.2000.2010.2020;Gorilla Biscuits,1319656,,1980.1990.2000.2010.2020;25 Ta Life,167201,33584875,1990.2000.2010.2020;Cause For Alarm,65554,,1980.1990.2000.2010.2020;No Redeeming Social Value,9187,,1980.1990.2000.2010.2020;Pain of Truth,8401726,1016853381,2020;Yuppicide,486491,,1980.1990.2000.2010.2020;Sons Of Abraham,507587,,1990.2000.2010.2020;Combust,14140965,,2010.2020;Crush Your Soul,251826222,1727418179,2020
sleazerock|Mötley Crüe,531,284113,;L.A. Guns,94963,,;Faster Pussycat,64513,,;Circus Of Power,2390161,,;The scream,13671315,,;Alleycat Scratch,1252342,,;The Throbs,1078377,,;Shok L' Amour,418169732,6812942640,
baltimoreclub|K-Swift,12185536,,1990.2000.2010.2020;DJ Class,185869,,1990.2000.2010.2020
chicagosoul|The Five Stairsteps,93381,2322190,
jazzpop|Spyro Gyra,14567,75445,1970.1980.1990.2000.2010.2020;Gretchen Parlato,425196,,2000.2010.2020;Hiroshima,7558,,1970.1980.1990.2000.2010.2020
minneapolissound|The Time,3389,,1980.1990.2000.2010.2020
postblackmetal|Castevet,296759,,2000.2010;Ashdautas,407535,,2000.2010.2020;Isenordal,73204552,,2010.2020
trapmetal|Ghostemane,7150049,,2010.2020;Lil Gnar,14274653,548373501,2010.2020;Craig Xen,10305638,,2010.2020;OmenXiii,11420466,,2010.2020
reddirt|Lata Gouveia,2338531,,;Jake Flint,10528977,,;Mike McClure Band,399132,,
southerngospel|Jake Hess,244443,,;Kenny Bishop,1091781,,;Triumphant Quartet,1046683,,
experimentalhiphop|Yeat,13639985,1318094493,;Tierra Whack,12041350,1209032442,;clipping.,5542775,,;Cannibal Ox,5578,,;cLOUDDEAD,1709,,;Antwon,4911748,,;Vritra,10447264,,;Oldirtyspryte,252105482,1727475220,;Uncommon Nasa,5015991,676865624,;Alpha the Wolf,137362932,1752610402,;Pop Hitchcock,390563071,1896599358,
easycore|New Found Glory,5700,65551,2000.2010.2020;The Wonder Years,358940,,2000.2010.2020;A Loss for Words,396309,,2000.2010.2020;Fight Fair,394922,,2000.2010.2020;City Lights,394563,,2000.2010.2020;Why Everyone Left,7681092,,2010.2020;Halfway Down,14119271,,2020
latinhiphop|Kinto Sol,403956,,1990.2000.2010.2020;Wisin,15898,49252346,1990.2000.2010.2020;Delinquent Habits,2537,,1990.2000.2010.2020;Cosculluela,746471,76538401,2000.2010.2020;Villano Antillano,53825042,1441570441,2010.2020;Mellow Man Ace,93994,,1990.2000.2010.2020;Funky,102865,80960663,1990.2000.2010.2020;Ñengo Flow,326042,416121212,2000.2010.2020;A.L.T.,890478,,1990.2000.2010.2020;Benny Benni,6549099,,2010.2020;Anubiis,108956472,,2010.2020
riddim|Excision,398333,287726822,2010.2020;Svdden Death,12428974,1236984166,2010.2020;Wooli,11488498,,2010.2020;Ace Aura,11811065,1155127277,2010.2020
bedroompop|Gracie Abrams,64874492,1450554836,;sombr,145468192,1589842503,;girl in red,14226477,1349818950,;Rex Orange County,11361878,1171059232,;chloe moriondo,49351172,1418610698,;Underscores,11926479,1204838812,;Bella Kay,338703121,1706434165,;Tiffany Day,14582191,1125468067,;wave to earth,72302562,,;Mia Wray,6004138,,;Claud,94919,1379788306,;Dora Jar,107434742,,;Jimena Amarillo,73108432,,;Adult Mom,5963978,,;Davaidasha,125739242,1556818514,;Sarah Kinsley,51586882,1436737349,;The Scary Jokes,14793359,,;Jaune Emma,91854242,1643962384,;Urika's Bedroom,209219627,,;Ayleen Valentine,56680852,1448180706,;The Curfew,1271611,,;Cyberbully Mom Club,7019341,,;X-Cetra,189263467,,;feelings club,49403832,,;Chris Laurent,4681340,,;Julie Ragbeer,200667817,,;Patrick Moon Bird,51841492,1437455469,;Raccoon Lagoon,14597921,1373213144,;Coolhandtrew,14899879,,;Lizzy Price,280944051,,
digicore|Jane Remover,170234767,1448393745,2010.2020;glaive,7411938,1465672438,2020;SLAYR,121652122,,2020;Lucy Bedroque,257057412,1734729660,2020
nativeamericanhiph|Anybody Killa,1575820,,2000.2010.2020
vocaljazz|Helen Merrill,71266,1451079536,;Diane Schuur,8445,75211,;Cecile McLorin Salvant,4537778,618794432,;Cheryl Bentyne,423366,1222837,;Lorez Alexandria,133116,,;Buddy Stewart,316534,,;Janis Siegel,2595,18066614,;Jackie Allen,244430,,;Rebecca Kilgore,486761,,;Sachal Vasandani,459709,,;Mary Stallings,185950,,;Amy London,1263518,,;Lisa Sokolov,425149,,
atlantahiphop|YoungBloodZ,7970,291418,1990.2000.2010.2020;Shawty Lo,1210408,,2000.2010.2020;Drumma Boy,2068151,,2000.2010.2020;Rich Amiri,79197392,1488752057,2010.2020;Young Scooter,4076730,418519650,2000.2010.2020;Big Gipp,283582,,1990.2000.2010.2020;I-20,16196,,1990.2000.2010.2020;Shop Boyz,13281,,2000.2010.2020;Kilo Ali,317365,,1990.2000.2010.2020;Anycia,183174697,,2010.2020;KarrahBooo,221649105,,2010.2020;Hunxho,12955815,,2010.2020;Belly Gang Kushington,196349247,,2000.2010.2020;21 Lil Harold,49208912,,2010.2020
brooklyndrill|Lola Brooke,13090889,,;22Gz,12539116,1242916000,;Sheff G,12778971,1256680782,;Casanova,70013572,,;J.I the Prince of N.Y,12366010,1230121001,;Rah Swish,15243739,,;Bizzy Banks,74393902,1480643933,;Eli Fross,59640152,,
chicanopunk|Cruzados,456842,,
chicagohiphop|Young Chop,1378319,,;Lil Speedy,61341832,,
dmvhiphop|Logic,72660,30865945,;Wale,281561,129335935,;Brent Faiyaz,7397124,,;Shy Glizzy,4312707,284167607,;Fat Trel,1040448,,
livetronica|Zilla,90271,,2000.2010.2020
newmexicomusic|Al Hurricane,407569,,;Freddie Brown,126599,,
pluggnb|Summrs,13807305,,2010.2020;Tana,1445910,1477540355,2010.2020
sass|The Color Of Violence,316002,,2000.2010.2020;The Stiletto Formal,15930,,2000.2010.2020;Hetta,12943811,,2010.2020
chicagodrill|Young Chop,1378319,,2010.2020
collegiateacappell|Northwestern Undertones,1109601,,;The Hangovers,13991,,
crackrocksteady|Leftöver Crack,6956,,1990.2000.2010.2020;Choking Victim,3679,,1990.2000.2010.2020
christianrb|Erica Campbell,4471646,,;Tina Campbell,4703187,,;21:03,129615,,
nerdfolk|The Doubleclicks,1707006,459749363,2010.2020
neonpoppunk|Forever The Sickest Kids,74379,,2000.2010.2020;Runner Runner,402454,,2000.2010.2020
scamrap|BabyTron,68856692,1473692829,;Punchmade Dev,137535552,1574140592,;Teejayx6,13820889,,
gaitazuliana|Betulio Medina,1277639,,;Maracaibo 15,1268644,,;Ricardo Cepeda,1277638,,;Nelson Romero,7404550,,;Barrio Obrero de Cabimas,4100886,,;Santo Ruidos,393112741,6822546044,
maskandi|Okmalumkoolkat,5009299,398365698,;Imithente,65849,212904927,
zimbabweanhiphop|Tryt,173978887,1630648656,`.split(`
`).filter(Boolean).map(e=>{let[t,n]=e.split(`|`);return[t,n.split(`;`).map(e=>{let[t,n,r,i]=e.split(`,`);return{n:t,dz:+n,am:r?+r:null,dec:i?i.split(`.`).map(Number):[]}})]})),ku={sax:`photo-1415201364774-f6f0bb35f28f`,sax2:`photo-1503853585905-d53f628e46ac`,saxmx:`photo-1499314722718-0827eb4deb71`,trumpet:`photo-1511192336575-5a79af67a629`,brass:`photo-1773872884430-780cc22ff8a3`,jazzroom:`photo-1514320291840-2e0a9bf2a9ae`,disco:`photo-1531971772042-d189c2021395`,band:`photo-1541804627596-3b5b9ef58c93`,violin:`photo-1465847899084-d164df4dedc6`,orchestra:`photo-1719753458800-c09cfb167ac5`,acoustic:`photo-1593697972672-b1c1902219e4`,guitarman:`photo-1595971294624-80bcf0d7eb24`,eguitar:`photo-1512248607101-e26c16d28749`,amp:`photo-1550985616-10810253b84d`,psych:`photo-1776998498869-c47517a0492e`,bluesbokeh:`photo-1489602765044-5d661da88b24`,harmonica:`photo-1649663000989-7e147d6246c9`,drums:`photo-1588032786045-59cefda005c0`,drums2:`photo-1524230659092-07f99a75c013`,cymbal:`photo-1786729950772-b1b16803793e`,framedrum:`photo-1787505809072-1165c710f40e`,dj:`photo-1530014671970-707f86eb10f5`,djbw:`photo-1530352865347-3c2e277abefe`,mixer:`photo-1594623930572-300a3011d9ae`,synth:`photo-1525362081669-2b476bb628c3`,midi:`photo-1477233534935-f5e6fe7c1159`,crowd:`photo-1506157786151-b8491531f063`,stage:`photo-1470229722913-7c0e2dbbafd3`,bluestage:`photo-1596131397999-bb01560efcae`,concert:`photo-1459749411175-04bf5292ceea`,confetti:`photo-1603910234616-3b5f4a6be2b4`,silhouette:`photo-1579125305607-15279d30d370`,hifi:`photo-1776083760846-e7faea00a6e2`,stereo:`photo-1784126689440-fd3fa2ac3745`,palm:`photo-1670960589837-39053e45f781`,vinyl:`photo-1567093614516-849c1923e122`,crates:`photo-1503683759663-762ec9716627`,turntable:`photo-1496293455970-f8581aae0e3b`,tokyo:`photo-1542051841857-5f90071e7989`,tokyo2:`photo-1503899036084-c55cdd92da26`,alley:`photo-1493515322954-4fa727e97985`,lantern:`photo-1534214526114-0ea4d47b04f2`,tower:`photo-1513407030348-c983a97b98d8`,pub:`photo-1771153224823-13aa8651355f`,cowboy:`photo-1779943741631-76be4946001d`,elder:`photo-1764112780513-144cba517ec7`,smoky:`photo-1767863835983-396aa77b84f8`,hands:`photo-1762609072825-dc96e35a7568`},Au=(e,t=900)=>e&&ku[e]?`https://images.unsplash.com/${ku[e]}?auto=format&fit=crop&w=${t}&q=62`:null,ju=`
tallava|Tallava|AL|Albanie|20.05,41.13|roots|—||||
albanianhiphop|Hip-hop albanais|AL|Albanie|20.54,41.42|hiphop|—||||
zamba|Zamba|AR|Argentine|-60.95,-34.58|roots|—||||
cuarteto|Cuarteto|AR|Córdoba|-64,-32|pop|1940–||||
argentineheavymeta|Heavy metal argentin|AR|Argentine|-58.92,-35|rock|—||||
argentinepunk|Punk argentin|AR|Argentine|-64.35,-33.12|rock|—||||
austrianhiphop|Hip-hop autrichien|AT|Autriche|14.11,47.59|hiphop|—||||
unblackmetal|Unblack metal|AU|Australie|144.24,-37.6|rock|1992–||||
plunderphonics|Plunderphonics|AU|Australie|151.22,-33.4|pop|—||||
australianhiphop|Rap australien|AU|Australie|150.42,-34.36|hiphop|1982–||||
melbournebounce|Melbourne bounce|AU|Melbourne|145.01,-37.35|hiphop|2011–||||
deepfunk|Deep funk|AU|Australie|116.26,-32.27|soul|—||||
australianjazz|Australian jazz|AU|Australie|145.43,-37.03|jazz|—||||
australianhardcore|Australian hardcore|AU|Australie|153.36,-29.44|rock|—||||
australianindieroc|Australian indie rock|AU|Australie|138.6,-34.93|rock|—||||
australianska|Australian ska|AU|Australie|150.72,-33.64|roots|—||||
australianthrashme|Australian thrash metal|AU|Australie|150.19,-33.53|rock|—||||
balkanfolkmusic|Musique traditionnelle des Balkans|BA|Bosnie-Herzégovine|17.77,43.83|roots|—||||
bosnianrootmusic|Bosnian root music|BA|Bosnie-Herzégovine|17.85,44.31|roots|—||||
bangladeshihiphop|Hip-hop au Bangladesh|BD|Bangladesh|90.23,23.89|hiphop|—||||
belgianjazz|Jazz belge|BE|Belgique|5.31,50.49|jazz|—||||
belgianrock|Rock belge|BE|Belgique|5.31,50.02|rock|—||||
acidcore|Acidcore|BE|Belgique|5.29,51.09|electro|1991–||||
belgianhardcoretec|Techno hardcore belge|BE|Belgique|5.97,50.31|electro|1990–||||
bulgarianhiphop|Hip-hop bulgare|BG|Bulgarie|25.21,42.77|hiphop|—||||
frevo|Frevo|BR|Brésil|-56,-28.66|pop|—||||
baiao|Baion|BR|Brésil|-46.1,-22.83|pop|—||||
maracatu|Maracatu|BR|Brésil|-35.24,-7.75|roots|—||||
brega|Brega|BR|Brésil|-60.02,-3.12|pop|—||||
carimbo|Carimbo|BR|Brésil|-47.4,-22.87|pop|—||||
sambareggae|Samba-reggae|BR|Bahia|-41.69,-12.52|latin|1987–||||
sambarock|Samba rock|BR|São Paulo|-46.9,-23.16|rock|1967–||||
sambass|Sambass|BR|Brésil|-55.96,-28.2|latin|2001–||||
funkmelody|Funk melody|BR|Rio de Janeiro|-43.34,-22.42|soul|1991–||||
funkostentacao|Funk ostentação|BR|São Paulo|-47.16,-23.6|soul|2008–||||
braziliangauchomus|Gaúcho (musique)|BR|Brésil|-51.23,-30.03|pop|—||||
sambajazz|Samba jazz|BR|Brésil|-42.94,-21.12|jazz|—||||
arrocha|Arrocha|BR|Brésil|-52.34,-31.77|pop|—||||
brazilianpunkrock|Punk brésilien|BR|Brésil|-59.9,-3.57|rock|—||||
pagodebaiano|Pagode baiano|BR|Salvador|-38.99,-13.05|latin|1995–||||
sambaenredo|Samba do enredo|BR|Brésil|-44,-22.44|latin|—||||
sambaderoda|Samba de roda|BR|Brésil|-35.33,-8.2|latin|—||||
arrochadeira|Arrochadeira|BR|Brésil|-52.82,-31.54|pop|2010–||||
brazilianbass|Brazilian bass|BR|Brésil|-43.26,-20.76|electro|2012–||||
bregafunk|Brega funk|BR|Brésil|-51.01,-29.61|soul|2011–||||
brazilianhiphop|Hip-hop au Brésil|BR|Brésil|-35.64,-7.43|hiphop|—||||
brazilianthrashmet|Brazilian thrash metal|BR|Brésil|-49.74,-16.61|rock|—||||
bregapop|Brega pop|BR|Belém|-48.76,-1.84|pop|1990–||||
coco|Coco|BR|Brésil|-52.04,-31.38|pop|—||||
jovemguarda|Jovem Guarda|BR|Brésil|-59.51,-3.35|rock|—||||
rodadesamba|Roda de samba|BR|Brésil|-43.06,-21.91|latin|—||||
sertanejouniversit|Sertanejo universitário|BR|Brésil|-43.74,-21.06|latin|—||||
forropedeserra|Forró pé de serra|BR|Brésil|-52.31,-30.98|latin|—||||
brazilianrapgeek|Brazilian rap geek|BR|Brésil|-49.47,-16.24|hiphop|—||||
gauchorock|Rock gaúcho|BR|Brésil|-50.2,-16.73|rock|—||||
canadianhiphop|Hip-hop canadien|CA|Toronto|-79.95,43.89|hiphop|—||||
canadianrock|Rock canadien|CA|Canada|-123.11,49.26|rock|—||||
canadianblues|Canadian blues|CA|Canada|-79.33,44.41|roots|—||||
swisshiphop|Hip-hop suisse|CH|Suisse|8.21,46.8|hiphop|—||||
himenetarava|Himene tarava|CK|Îles Cook|-159.79,-21.22|roots|—||||
cumbiaboliviana|Cumbia bolivienne|CL|Chili|-70.82,-33.88|latin|—||||
chileancumbia|Cumbia chilienne|CL|Chili|-71.55,-33.02|latin|—||||
chineseopera|Opéra chinois|CN|Chine|104.06,30.66|art|—||||
cpop|C-pop|CN|Chine|115.97,40.26|pop|—||||
chinesehiphop|Hip-hop chinois|CN|Chine|103.54,30.76|hiphop|1995–||||
jazzinchina|Jazz in China|CN|Chine|120.93,31.17|jazz|—||||
porro|Porro (musique)|CO|Colombie|-73.08,3.9|pop|1950–||||
colombianrock|Rock colombien|CO|Colombie|-72.85,4.3|rock|—||||
musicapopularcolom|Musique populaire colombienne|CO|Colombie|-72.47,3.87|pop|—||||
colombianhiphop|Colombian hip-hop|CO|Colombie|-72.59,3.34|hiphop|—||||
trova2|Trova|CU|Cuba|-75.73,20.48|pop|1900–||||
czechhiphop|Czech hip hop|CZ|Tchéquie|15.32,49.74|hiphop|—||||
czechrock|Rock tchèque|CZ|Tchéquie|16.02,49.86|rock|—||||
trance|Trance|DE|Allemagne|11.57,48.14|electro|1988–||||
folkmetal|Folk metal|DE|Allemagne|12.36,51.82|rock|1991–||||
neuedeutscheharte|Neue Deutsche Härte|DE|Allemagne|11.08,49.45|rock|1990–||||
hardcore|Hardcore techno|DE|Francfort-sur-le-Main|8.39,50.54|electro|1989–||||
minnesang|Minnesang|DE|Allemagne|13.51,52.04|art|—||||
breakcore|Breakcore|DE|Allemagne|10.39,49.58|electro|1994–||||
minimaltechno|Techno minimale|DE|Allemagne|14.03,51.51|electro|1991–||||
hardtrance|Hard trance|DE|Allemagne|7.64,51.12|electro|1992–||||
electroindustrial|Électro-indus|DE|Allemagne|11,49.92|electro|1985–||||
pornogrind|Pornogrind|DE|Allemagne|9.43,53.23|rock|1988–||||
digitalhardcore|Digital hardcore|DE|Allemagne|10.11,52.98|rock|1992–||||
aggrotech|Aggrotech|DE|Allemagne|7.43,52.16|electro|1993–||||
handsup|Handsup|DE|Allemagne|8.44,49.48|electro|2001–||||
berlinschoolofelec|Berlin School|DE|Berlin|12.7,52.66|electro|1974–||||
germanopera|Opéra allemand|DE|Allemagne|11.81,48.58|art|—||||
germanrock|Rock allemand|DE|Allemagne|10.09,50.04|rock|1970–||||
dubtechno|Dub techno|DE|Berlin|12.76,52.21|electro|1993–||||
teutonicthrashmeta|Thrash metal allemand|DE|Allemagne|10.85,53.12|rock|—||||
medievalfolkrock|Medieval rock|DE|Allemagne|11.08,50.63|rock|1972–||||
powernoise|Power noise|DE|Allemagne|9.13,49.58|rock|1981–||||
guggenmusik|Guggenmusik|DE|Allemagne|10.92,48.29|pop|—||||
neuedeutschetodesk|Neue Deutsche Todeskunst|DE|Allemagne|7.66,50.64|rock|—||||
germanjazz|Jazz en Allemagne|DE|Allemagne|8.28,51.32|jazz|—||||
germanpunk|Punk allemand|DE|Allemagne|9.53,49.19|rock|1975–||||
hardtechno|Hardtechno|DE|Francfort-sur-le-Main|9.4,50.16|electro|—||||
volkstumlichemusik|Volkstümliche Musik|DE|Allemagne|11.52,49|pop|1975–||||
darkrock|Dark rock|DE|Allemagne|11.64,50.1|rock|—||||
bubblegumdance|Bubblegum dance|DK|Danemark|9.35,56.23|pop|1995–||||
danishrock|Rock danois|DK|Danemark|10,56.52|rock|—||||
bouyon|Bouyon|DM|Roseau|-61.38,15.3|pop|1988–||||
dominicanrock|Rock dominicain|DO|République dominicaine|-70.51,18.9|rock|—||||
algerianhiphop|Hip-hop algérien|DZ|Algérie|8.12,35.4|hiphop|1988–||||
estonianrock|Rock estonien|EE|Estonie|25.84,58.68|rock|—||||
egyptianhiphop|Egyptian hip-hop|EG|Égypte|29.88,26.46|hiphop|—||||
techhouse|Tech house|ES|Ibiza|1.43,38.98|electro|1993–||||
sevillanas|Sevillanas|ES|Espagne|1.7,41.71|roots|—||||
balearicbeat|Balearic beat|ES|Ibiza|0.92,39.22|electro|1987–||||
copla|Copla|ES|Espagne|1.84,41|roots|—||||
makina|Makina|ES|Valence|-0.38,39.47|electro|1995–||||
novacanco|Nova Cançó|ES|Espagne|1.27,41.32|pop|—||||
catalanrock|Catalan rock|ES|Espagne|-0.48,38.35|rock|—||||
spanishhiphop|Hip-hop espagnol|ES|Espagne|0.77,41.59|hiphop|—||||
flamencorock|Rock andalou|ES|Andalousie|-6.25,37.79|rock|—||||
spanishjazz|Jazz espagnol|ES|Espagne|2.65,39.57|jazz|—||||
spanishrock|Rock espagnol|ES|Espagne|2.54,40.02|rock|—||||
cancionmelodica|Chanson mélodique|ES|Espagne|1.91,40.55|pop|1930–||||
basquerock|Rock basque|ES|Espagne|2.05,39.49|rock|—||||
spanishprogressive|Rock progressif en Espagne|ES|Espagne|1.19,40.87|rock|—||||
humppa|Humppa|FI|Finlande|25.17,60.62|pop|—||||
rautalanka|Rautalanka|FI|Finlande|24.15,60.42|rock|—||||
finnishhiphop|Hip-hop finlandais|FI|Finlande|26.09,60.7|hiphop|—||||
finnishjazz|Finnish jazz|FI|Finlande|26.69,60.35|jazz|—||||
blackgaze|Blackgaze|FR|France|1.82,48.49|rock|2003–||||
frenchopera|Opéra français|FR|France|1.58,48.06|art|—||||
frenchcore|Frenchcore|FR|France|0.98,48.36|electro|1997–||||
zeuhl|Zeuhl|FR|France|-0.58,44.84|pop|1970–||||
nouvellechanson|Nouvelle scène française|FR|France|-0.68,45.3|latin|—||||
frenchrock|Rock français|FR|France|4.83,45.77|rock|1955–||||
frenchjazz|Jazz français|FR|France|3.1,47.78|jazz|—||||
rockidentitairefra|Rock identitaire français|FR|France|3.41,48.31|rock|—||||
popurbaine|Pop urbaine|FR|France|3.84,47.85|pop|—||||
frenchpunk|Punk français|FR|France|1.44,43.6|rock|—||||
kaneka|Kaneka|FR|France|2.04,47.3|pop|1984–||||
azonto|Azonto|GH|Ghana|-1.22,7.95|pop|2000–||||
greekrock|Rock grec|GR|Grèce|21.41,38.63|rock|—||||
greekhiphop|Hip-hop grec|GR|Grèce|23.16,38.27|hiphop|—||||
neokyma|Neo kyma|GR|Grèce|23.18,38.72|pop|1965–||||
greekpunk|Greek punk|GR|Grèce|24.08,38.53|rock|—||||
nisiotika|Nisiotika|GR|Grèce|23.47,39.11|roots|—||||
guatemalanrock|Rock guatémaltèque|GT|Guatemala|-90.37,15.69|rock|—||||
hongkonghiphop|Hip-hop de Hong-Kong|HK|R.A.S. chinoise de Hong Kong|114.67,22.3|hiphop|1990–||||
puntarock|Punta rock|HN|Honduras|-88.03,15.51|rock|1978–||||
croatianrock|Rock croate|HR|Croatie|16.42,45.16|rock|—||||
croatianhiphop|Croatian hip hop|HR|Croatie|16.98,44.92|hiphop|—||||
twoubadou|Twoubadou|HT|Haïti|-72.69,19.45|pop|—||||
haitianhiphop|Hip-hop haïtien|HT|Haïti|-72.45,19|hiphop|—||||
haitiangospel|Haitian Gospel|HT|Haïti|-73.37,18.47|soul|—||||
budapestindiemusic|Budapest indie music scene|HU|Hongrie|20.01,47.07|rock|—||||
hungarianhiphop|Hungarian hip hop|HU|Hongrie|19.88,47.67|hiphop|—||||
hungarianmetal|Hungarian metal|HU|Hongrie|20.39,46.64|rock|—||||
hungarianpop|Hungarian pop|HU|Hongrie|20.56,47.5|pop|—||||
campursari|Campursari|ID|Indonésie|106.74,-5.72|pop|—||||
funkot|Funkot|ID|Indonésie|106.24,-6.33|soul|1999–||||
popkreatif|Pop kreatif|ID|Indonésie|106.03,-5.83|pop|—||||
koplo|Koplo|ID|Java oriental|112.5,-7.7|pop|—||||
indonesianrock|Indonesian rock|ID|Indonésie|106.87,-5.2|rock|—||||
indonesianhiphop|Hip-hop indonésien|ID|Indonésie|110.43,-7.3|hiphop|—||||
celticmetal|Metal celtique|IE|Irlande|-8.24,55.05|rock|1994–||||
seannossinging|Chant sean-nós|IE|Irlande|-10.22,51.95|roots|—||||
irishrebelsong|Musique rebelle irlandaise|IE|Irlande|-7.67,54.72|roots|—||||
countryandirish|Country and Irish|IE|Irlande|-8.84,53.73|roots|1964–||||
irishfiddle|Irish fiddle|IE|Irlande|-8.22,53.09|pop|—||||
irishhiphop|Irish hip hop|IE|Irlande|-8.79,52.73|hiphop|—||||
psychedelictrance|Trance psychédélique|IL|Israël|34.57,31.61|electro|1992–||||
nitzhonot|Nitzhonot|IL|Israël|35.17,31.1|electro|1998–||||
israelihiphop|Israeli hip hop|IL|Israël|35.28,30.64|hiphop|—||||
bhajan|Bhajan|IN|Inde|73.2,22.3|pop|—||||
khyal|Khyal|IN|Inde|81.85,25.45|art|—||||
christiancountrymu|Musique country chrétienne|IN|Inde|88.04,22.22|soul|—||||
desihiphop|Desi hip hop|IN|Sous-continent indien|76.97,22.21|hiphop|2002–||||
indianrock|Indian rock|IN|Inde|78.47,17.36|rock|1965–||||
iraqihiphop|Hip-hop irakien|IQ|Irak|43.77,33.01|hiphop|—||||
iranianpop|Iranian pop|IR|Iran|51.9,35.48|pop|—||||
iranianrock|Iranian rock|IR|Iran|48.68,31.32|rock|—||||
icelandicrockmusic|Rock islandais|IS|Islande|-18.58,65|rock|—||||
icelandichiphop|Hip-hop islandais|IS|Islande|-17.48,64.96|hiphop|—||||
oratorio|Oratorio|IT|Italie|9.43,45.03|art|1700–||||
eurobeat|Eurobeat|IT|Italie|11.25,43.77|electro|1988–||||
dreamtrance|Dream house|IT|Italie|9.86,44.61|electro|1994–||||
italianopera|Opéra italien|IT|Italie|8.9,43.8|art|—||||
italianjazz|Jazz italien|IT|Italie|11.66,44.14|jazz|—||||
trallalero|Trallalero|IT|Italie|10.48,45.09|roots|—||||
italianhardcorepun|Punk hardcore italien|IT|Italie|10.8,45.74|rock|—||||
italianoccultpsych|Italian occult psychedelia|IT|Italie|11.09,45.24|rock|—||||
rootsreggae|Roots reggae|JM|Jamaïque|-77.15,18.35|roots|1968–||||
reggaefusion|Reggae fusion|JM|Jamaïque|-77.25,17.81|roots|1985–||||
dubpoetry|Poésie dub|JM|Jamaïque|-77.59,18.16|roots|1975–||||
earlyreggae|Early reggae|JM|Jamaïque|-78.07,18.15|roots|1965–||||
gospelreggae|Reggae gospel|JM|Jamaïque|-77.54,18.63|soul|1968–||||
chiptune|Chiptune|JP|Japon|139.25,35.3|electro|1978–||||
kawaiimetal|Kawaii metal|JP|Japon|141.35,43.06|rock|2010–||||
kayokyoku|Kayōkyoku|JP|Japon|139.67,36.33|pop|1950–||||
denpasong|Denpa|JP|Tokyo|139.26,36.02|pop|1992–||||
jcore|J-core|JP|Japon|135.21,35.25|electro|—||||
osharekei|Oshare kei|JP|Japon|137.38,34.83|rock|2001–||||
ryukoka|Ryūkōka|JP|Japon|138.77,36.31|pop|—||||
japanesereggae|Japanese reggae|JP|Japon|136.91,35.18|roots|—||||
japanesemetal|Japanese metal|JP|Japon|138.57,35.66|rock|—||||
japanesehardcore|Punk hardcore japonais|JP|Japon|137.97,36.24|rock|—||||
japaneseska|Japanese ska|JP|Japon|139.47,36.95|roots|—||||
japanesepunkrock|J-punk|JP|Japon|138.02,35.53|rock|—||||
kenyanhiphop|Hip-hop kényan|KE|Nairobi|36.57,-0.89|hiphop|1990–||||
cambodianrock|Cambodian rock|KH|Phnom Penh|104.9,12.01|rock|—||||
koreanrock|Korean rock|KR|Corée du Sud|126.6,37.16|rock|—||||
modernrock|Modern rock|KR|Corée du Sud|127.57,37.52|rock|—||||
laopop|L-pop|LA|Laos|103.78,18.49|pop|—||||
slaphouse|Slap House|LT|Lituanie|23.9,55.32|electro|2017–||||
lithuanianrock|Rock lituanien|LT|Lituanie|24.72,55.3|rock|—||||
latvianrock|Latvian rock|LV|Lettonie|24.92,56.86|rock|—||||
macedonianhiphop|Macedonian hip hop|MK|Macédoine du Nord|22.04,41.95|hiphop|—||||
burmesehiphop|Burmese hip hop|MM|Myanmar (Birmanie)|96.49,21.15|hiphop|—||||
mongolianhiphop|Rap mongol|MN|Mongolie|103.12,46.96|hiphop|—||||
ranchera|Ranchera|MX|Mexique|-105.22,20.64|latin|1930–||||
corrido|Corrido|MX|Mexique|-116.03,32.69|roots|—||||
huapango|Huapango|MX|Mexique|-109,25.79|pop|—||||
grupera|Grupera|MX|Mexique|-100.93,21.16|pop|1970–||||
duranguense|Pasito duranguense|MX|Durango|-104.91,24.93|pop|—||||
quebradita|Quebradita|MX|Mexique|-104.76,20.48|latin|—||||
nortenosax|Norteño-sax|MX|Mexique|-101.43,21.12|latin|—||||
mexicanhiphop|Hip-hop mexicain|MX|Mexique|-116.81,31.78|hiphop|—||||
mexicanpop|Mexican pop|MX|Mexique|-101.25,21.68|pop|—||||
sierrena|Musique sierreña mexicaine|MX|Mexique|-108.62,26.42|latin|—||||
technobanda|Technobanda|MX|Mexique|-108.22,26.71|electro|—||||
tamborazo|Músique de tambora|MX|Mexique|-100.73,21.73|roots|—||||
nasheed|Nachîd|MY|Malaisie|102.16,2.76|pop|—||||
rockkapak|Rock kapak|MY|Malaisie|102.59,3.38|rock|1987–||||
malaysianhiphop|Malaysian hip hop|MY|Kuala Lumpur|102.15,3.26|hiphop|—||||
upliftingtrance|Uplifting trance|NL|Pays-Bas|5.63,52.28|electro|1996–||||
dutchjazz|Jazz néerlandais|NL|Pays-Bas|6.2,51.97|jazz|—||||
levenslied|Levenslied|NL|Pays-Bas|6.49,52.58|electro|1908–||||
dutchhiphop|Hip hop néerlandais|NL|Pays-Bas|6.41,53.06|hiphop|—||||
dutchrock|Rock néerlandais|NL|Pays-Bas|6.2,51.51|rock|—||||
dutchpunk|Punk néerlandais|NL|Pays-Bas|7.24,52.61|rock|—||||
blackmetal2|Black metal|NO|Norvège|11.18,60.34|rock|1985–||||
joik|Joik|NO|Norvège|12.01,60.54|pop|—||||
symphonicblackmeta|Black metal symphonique|NO|Norvège|10.52,60.66|rock|1990–||||
nightcore|Nightcore|NO|Norvège|5.2,60.85|electro|2002–||||
cybermetal|Cyber Metal|NO|Norvège|10.4,63.44|rock|1995–||||
norwegianrock|Rock norvégien|NO|Norvège|11.44,63.48|rock|—||||
russmusic|Russemusikk|NO|Norvège méridionale|9,61|electro|—||||
tromstechnoscene|Tromsø techno scene|NO|Norvège|6.55,60.38|electro|—||||
dohori|Dohori|NP|Népal|83.95,28.26|roots|—||||
kapahaka|Kapa haka|NZ|Nouvelle-Zélande|170.61,-43.95|pop|—||||
newzealandrockmusi|Rock néo-zélandais|NZ|Nouvelle-Zélande|171.1,-44.25|rock|—||||
huayno|Huayno|PE|Pérou|-77.1,-11.6|roots|—||||
marinera|Marinera|PE|Pérou|-76.97,-6.03|pop|—||||
musicacriolla|Música criolla|PE|Pérou|-76.61,-11.86|pop|—||||
peruviancumbia|Cumbia péruvienne|PE|Pérou|-77.87,-6.23|latin|1968–||||
peruvianrock|Rock péruvien|PE|Pérou|-79.87,-6.88|rock|—||||
manilasound|Manila sound|PH|Manille|120.82,15.04|rock|1975–||||
pinoyrock|Pinoy rock|PH|Grand Manille|121.47,14.66|rock|—||||
kundiman|Kundiman|PH|Philippines|121,13.83|roots|—||||
bangladeshirock|Bangladeshi rock|PK|Pakistan|69.17,29.88|rock|—||||
pakistanirock|Pakistani rock|PK|Pakistan|69.53,29.53|rock|—||||
pakistanihiphop|Pakistani hip hop|PK|Pakistan|69.74,30.44|hiphop|—||||
seashanty|Chant de marins|PL|Pologne|17.02,52.09|pop|—||||
sungpoetry|Poésie chantée|PL|Pologne|16.01,53.53|pop|—||||
polishhiphop|Hip-hop polonais|PL|Pologne|22.7,51.23|hiphop|—||||
polishrockmusic|Polish rock music|PL|Pologne|19.47,51.75|rock|—||||
polishreggae|Polish reggae|PL|Pologne|22.42,51.67|roots|—||||
cantealentejano|Cante alentejano|PT|Portugal|-9.43,39.27|roots|—||||
portugueserock|Rock portugais|PT|Portugal|-8.23,39.01|rock|—||||
hiphoptuga|Hip hop Tuga|PT|Almada|-8.57,38.63|hiphop|1992–||||
coimbrafado|Fado de Coimbra|PT|Portugal|-9.11,39.89|roots|1925–||||
paraguayanpolka|Polka paraguayenne|PY|Paraguay|-58.44,-23.21|roots|—||||
manele|Manele|RO|Roumanie|26.02,44.94|roots|1995–||||
romanianfolkmusic|Romanian folk music|RO|Transylvanie|23.58,46.77|roots|—||||
popcornmusic|Popcorn music|RO|Roumanie|23.33,45.38|electro|2007–||||
romanianhiphop|Rap et hip-hop roumain|RO|Roumanie|25.38,44.85|hiphop|—||||
romanianrock|Muzică rock românească|RO|Roumanie|25.57,45.31|rock|—||||
balkanbrass|Balkan brass|RS|Serbie|21.73,43.01|roots|—||||
hardbass|Hardbass|RU|Saint-Pétersbourg|30.57,60.4|electro|2001–||||
russianromance|Russian romance|RU|Russie|39.71,47.22|pop|1900–||||
russianjazz|Russian jazz|RU|Russie|39.63,47.69|jazz|—||||
vikingmetal|Viking metal|SE|Suède|18.82,59.63|rock|1980–||||
martialindustrial|Martial industrial|SE|Suède|11.93,58.17|electro|1980–||||
swedishdeathmetal|Swedish death metal|SE|Suède|17.31,60.14|rock|—||||
skweee|Skweee|SE|Suède|13.21,56.01|electro|2005–||||
progg|Progg|SE|Suède|17.5,59.69|rock|1968–||||
epadunk|Epadunk|SE|Suède|18.05,60.4|electro|—||||
swedishhiphop|Hip-hop suédois|SE|Suède|16.38,60.1|hiphop|—||||
swedishpunk|Punk suédois|SE|Suède|13.26,57.99|rock|—||||
slovenianhiphop|Hip-hop slovène|SI|Slovénie|14.99,45.7|hiphop|—||||
slovakhiphop|Slovak hip hop|SK|Slovaquie|19.47,48.71|hiphop|—||||
kaseko|Kaseko|SR|Paramaribo|-55.17,5.87|pop|—||||
baithakgana|Baithak gana|SR|Suriname|-55.44,5.49|pop|1965–||||
cumbiasalvadorena|Cumbia salvadorienne|SV|Salvador|-88.87,13.74|latin|—||||
thaipop|Musique string|TH|Thaïlande|100.52,13.75|pop|1960–||||
thairock|Rock thaïlandais|TH|Thaïlande|100.41,14.2|rock|—||||
thaihiphop|Thai hip hop|TH|Thaïlande|101.08,14.02|hiphop|—||||
ottomanclassicalmu|Ottoman classical music|TR|Turquie|29.17,40.57|art|—||||
turkishhiphop|Hip-hop turc|TR|Turquie|35.33,36.99|hiphop|—||||
bozlak|Bozlak|TR|Turquie|32.84,39.94|pop|—||||
taiwaneserock|Taiwanese rock|TW|Taïwan|120.96,23.75|rock|—||||
tanzanianhiphop|Tanzanian hip hop|TZ|Tanzanie|34.79,-6.27|hiphop|—||||
ukrainianrock|Rock ukrainien|UA|Ukraine|31.32,49.2|rock|—||||
ukrainianhiphop|Ukrainian hip hop|UA|Ukraine|31.83,49.52|hiphop|—||||
ukrainianpop|Ukrainian pop|UA|Ukraine|31.61,48.77|pop|—||||
ukrainianmetal|Heavy metal ukrainien|UA|Ukraine|32.31,48.62|rock|—||||
popmusic|Pop|UK|Royaume-Uni|-4.39,55.4|pop|1950–||||
progressiverock|Rock progressif|UK|Royaume-Uni|-2.37,54.05|rock|1967–||||
newwave|New wave|UK|Royaume-Uni|-3.2,50.99|rock|1976–||||
bluesrock|Blues rock|UK|Royaume-Uni|-0.21,53.13|rock|1960–||||
doommetal|Doom metal|UK|Royaume-Uni|-2.22,54.51|rock|1980–||||
gothicmetal|Metal gothique|UK|Royaume-Uni|-3.63,53.65|rock|1990–||||
ambientmusic|Ambient|UK|Royaume-Uni|-3.59,54.1|electro|1967–||||
glamrock|Glam rock|UK|Royaume-Uni|-2.71,52.39|rock|1969–||||
gothicrock|Rock gothique|UK|Royaume-Uni|-0.86,54.4|rock|1979–||||
synthpop|Synth-pop|UK|Royaume-Uni|-0.7,52.43|electro|1972–||||
artrock|Art rock|UK|Royaume-Uni|-2.99,54.59|rock|1968–||||
grindcore|Grindcore|UK|Royaume-Uni|-3.22,52.81|rock|1985–||||
speedmetal|Speed metal|UK|Royaume-Uni|-1.61,54.98|rock|1978–||||
britishinvasion|British Invasion|UK|Royaume-Uni|-3.77,54.88|pop|—||||
industrialmusic|Musique industrielle|UK|Royaume-Uni|-4.7,54.88|electro|1975–||||
electronicrock|Rock électronique|UK|Royaume-Uni|-3.82,51.24|electro|1965–||||
oi|Oi!|UK|East London|-0.59,51.98|pop|1977–||||
electropop|Electropop|UK|Royaume-Uni|0.98,52.34|electro|1978–||||
breakbeat|Breakbeat|UK|Royaume-Uni|-4.18,53.29|electro|1987–||||
newromantic|Nouveaux Romantiques|UK|Royaume-Uni|-0.65,53.58|art|1979–||||
spacerock|Space rock|UK|Royaume-Uni|-2.77,55.05|rock|1968–||||
anarchopunk|Anarcho-punk|UK|Royaume-Uni|1.57,52.66|rock|1976–||||
djent|Djent|UK|Royaume-Uni|-2.26,55.4|rock|1995–||||
industrialrock|Rock industriel|UK|Royaume-Uni|-4.02,52.8|electro|1976–||||
jungle|Jungle|UK|Royaume-Uni|-4.82,53.01|electro|1987–||||
synthwave|Synthwave|UK|Royaume-Uni|-4.41,53.92|electro|2005–||||
deathdoom|Death-doom|UK|Royaume-Uni|-3.57,55.43|rock|1992–||||
canterburyscene|École de Canterbury|UK|Canterbury|1.08,51.28|rock|1968–||||
folkpunk|Punk folk|UK|Royaume-Uni|-2.89,51.95|rock|1985–||||
happyhardcore|Happy hardcore|UK|Royaume-Uni|-1.94,51.95|rock|1992–||||
celticpunk|Punk celtique|UK|Londres|0.16,51.98|rock|1984–||||
hinrg|Hi-NRG|UK|Royaume-Uni|0.13,53.82|soul|1978–||||
musichall|Music-hall|UK|Royaume-Uni|-3.8,51.72|pop|—||||
progressivehouse|House progressive|UK|Royaume-Uni|0.43,53.4|electro|1990–||||
pubrock|Pub rock|UK|Londres|-1.81,51.46|rock|1972–||||
bigbeat|Big beat|UK|Londres|-0.06,52.69|electro|1992–||||
folktronica|Folktronica|UK|Royaume-Uni|1.2,53.45|roots|1993–||||
goregrind|Goregrind|UK|Royaume-Uni|-5.05,53.65|rock|1988–||||
alternativedance|Indie dance|UK|Royaume-Uni|-5.56,51.6|rock|1985–||||
dbeat|D-beat|UK|Royaume-Uni|-0.11,54.29|rock|1980–||||
loungemusic|Lounge|UK|Royaume-Uni|-1.14,55.39|pop|1950–||||
electronicore|Electronicore|UK|Royaume-Uni|-5.59,53.04|electro|2000–||||
ragarock|Raga rock|UK|Royaume-Uni|-4.44,54.43|rock|1965–||||
sophistipop|Sophisti-pop|UK|Royaume-Uni|-5.2,55.42|pop|1985–||||
artpop|Art pop|UK|Royaume-Uni|-2.45,52.81|pop|1955–||||
britishblues|British blues boom|UK|Royaume-Uni|-5.73,54.06|roots|1958–||||
etherealwave|Heavenly voices|UK|Royaume-Uni|-5.32,54.52|rock|1982–||||
liquiddrumandbass|Drum and bass liquide|UK|Royaume-Uni|-2.89,55.71|soul|1998–||||
ambienthouse|Ambient house|UK|Royaume-Uni|1.72,53.12|electro|1988–||||
boogierock|Boogie rock|UK|Royaume-Uni|-1.79,55.93|rock|1968–||||
funkyhouse|Funky house|UK|Royaume-Uni|-5.93,52.62|soul|1993–||||
streetpunk|Street punk|UK|Royaume-Uni|-0.34,54.76|rock|1982–||||
futurehouse|Future house|UK|Royaume-Uni|1.22,54.55|electro|2013–||||
hardhouse|Hard house|UK|Royaume-Uni|-4.81,52.51|electro|1992–||||
newrave|New rave|UK|Royaume-Uni|-5.1,52.01|rock|2003–||||
powerelectronics|Power electronics|UK|Royaume-Uni|-5.89,52.17|electro|1980–||||
tweepop|Twee pop|UK|Royaume-Uni|-5.49,54.98|pop|1985–||||
darkstep|Darkstep|UK|Royaume-Uni|-0.29,55.25|electro|1997–||||
bassline|Bassline|UK|Birmingham|-1.34,52.85|electro|1999–||||
speedgarage|Speed garage|UK|Royaume-Uni|1.66,53.93|electro|1994–||||
modrevival|Mod revival|UK|Royaume-Uni|-6.57,52.86|rock|1977–||||
raggajungle|Ragga Jungle|UK|Royaume-Uni|1.98,54.39|electro|1989–||||
alternativepop|Pop alternative|UK|Royaume-Uni|-6.47,54.25|pop|1985–||||
brokenbeat|Broken beat|UK|Londres|0.94,52.9|electro|1993–||||
freakbeat|Freakbeat|UK|Royaume-Uni|-6.27,54.9|electro|1965–||||
nuskoolbreaks|Nu skool breaks|UK|Royaume-Uni|0.5,55.1|electro|1995–||||
ukrap|Hip hop britannique|UK|Royaume-Uni|-5.01,51.17|hiphop|1985–||||
freeformhardcore|Freeform hardcore|UK|Royaume-Uni|0.64,54.18|rock|1995–||||
futuregarage|Future garage|UK|Royaume-Uni|2.03,52.3|electro|2005–||||
industrialtechno|Techno industrielle|UK|Royaume-Uni|-7.27,52.63|electro|1990–||||
jazzstep|Jazzstep|UK|Royaume-Uni|2.3,53.62|jazz|1994–||||
ukfunky|UK funky|UK|Royaume-Uni|-7.21,53.24|soul|2006–||||
britishjazz|Jazz britannique|UK|Royaume-Uni|-4.32,56.38|jazz|—||||
ukbass|Musique BASS|UK|Royaume-Uni|-0.83,56.22|electro|2006–||||
puirtabeul|Puirt à beul|UK|Royaume-Uni|-1.26,51.75|pop|—||||
bleeptechno|Bleep techno|UK|Yorkshire|-1.08,53.96|electro|1988–||||
britishdanceband|British dance band|UK|Royaume-Uni|1.28,55.46|jazz|1921–||||
bothyballad|Bothy ballad|UK|Royaume-Uni|1.36,55.01|pop|—||||
punknroll|Punk 'n' roll|UK|Royaume-Uni|2.71,54.03|rock|1987–||||
scottishhiphop|Scottish hip-hop|UK|Royaume-Uni|1.09,51.84|hiphop|—||||
scottishfolkmusic|Scottish folk music|UK|Royaume-Uni|-1.61,54.98|roots|—||||
welshhiphop|Welsh hip hop|UK|Pays de Galles|-3.63,52.35|hiphop|—||||
britishsoul|British soul|UK|Royaume-Uni|-1.61,54.98|soul|—||||
rockandroll|Rock 'n' roll|US|États-Unis|-121.74,47.37|rock|1949–||||
rhythmandblues|Rhythm and blues|US|États-Unis|-75.45,42.76|soul|1938–||||
hardrock|Hard rock|US|États-Unis|-121.71,47.82|rock|1967–||||
alternativerock|Rock alternatif|US|États-Unis|-77.87,38.25|rock|1978–||||
numetal|Nu metal|US|États-Unis|-89.68,31.21|rock|1995–||||
housemusic|House|US|Chicago|-87.9,41.44|electro|1982–||||
deathmetal|Death metal|US|Floride|-81.63,28.13|rock|1985–||||
hardcorepunk|Punk hardcore|US|Knoxville|-83.92,35.96|rock|1978–||||
techno|Techno|US|Détroit|-83.39,41.94|electro|1984–||||
poprock|Pop rock|US|États-Unis|-71.68,42.32|rock|1965–||||
ragtime|Ragtime|US|Midwest|-90,41|jazz|1890–||||
folkrock|Folk rock|US|États-Unis|-87.76,40.17|rock|1964–||||
progressivemetal|Metal progressif|US|États-Unis|-74.86,42.58|rock|1984–||||
alternativemetal|Metal alternatif|US|États-Unis|-84.44,42.78|rock|1985–||||
industrialmetal|Metal industriel|US|États-Unis|-78.29,38.81|electro|1988–||||
swing|Swing|US|États-Unis|-77.54,37.87|jazz|1930–||||
metalcore|Metalcore|US|États-Unis|-91.5,29.63|rock|1988–||||
glammetal|Glam metal|US|New York|-74.62,40.75|rock|1979–||||
garagerock|Garage rock|US|États-Unis|-71.33,41.79|electro|1960–||||
newagemusic|New age|US|États-Unis|-121.23,47.08|pop|1960–||||
groovemetal|Groove metal|US|La Nouvelle-Orléans|-90.26,30.39|rock|1990–||||
poppunk|Pop-punk|US|États-Unis|-85.53,33.52|rock|1977–||||
countryrock|Country rock|US|Sud des États-Unis|-89.5,33.9|rock|1965–||||
spirituals|Negro spiritual|US|États-Unis|-78.54,39.23|afro|1790–||||
trapmusic|Trap|US|Atlanta|-84.95,33.73|hiphop|1990–||||
dancepop|Dance-pop|US|États-Unis|-121.07,47.97|pop|1980–||||
deathcore|Deathcore|US|États-Unis|-89.54,42.2|rock|1986–||||
noiserock|Noise rock|US|New York|-74.3,41.19|rock|1977–||||
posthardcore|Post-hardcore|US|États-Unis|-84.77,43.17|rock|1980–||||
raprock|Rap rock|US|États-Unis|-121.03,46.64|hiphop|1982–||||
softrock|Soft rock|US|Californie du Sud|-117,34|rock|1960–||||
experimentalrock|Rock expérimental|US|États-Unis|-88.95,41.27|rock|1966–||||
funkmetal|Funk metal|US|Californie|-120,37|soul|1985–||||
postgrunge|Post-grunge|US|États-Unis|-76.17,39.66|rock|1994–||||
stonerrock|Stoner rock|US|États-Unis|-83.9,41.36|rock|1988–||||
vaporwave|Vaporwave|US|États-Unis|-122.19,47.04|electro|2009–||||
boogiewoogie|Boogie-woogie|US|Piney Woods|-94,32|roots|1900–||||
christianmetal|Metal chrétien|US|États-Unis|-91.48,30.08|rock|1985–||||
riotgrrrl|Riot grrrl|US|Olympia|-122.89,47.04|pop|1990–||||
christianrock|Rock chrétien|US|États-Unis|-71.91,41.65|rock|1968–||||
cooljazz|Cool jazz|US|États-Unis|-83.28,41.16|jazz|1948–||||
easylistening|Easy listening|US|États-Unis|-76.68,41.32|pop|1948–||||
gangstarap|Gangsta rap|US|Oakland|-121.69,37.76|hiphop|1985–||||
experimentalmusic|Musique expérimentale|US|États-Unis|-91.16,35.03|pop|1960–||||
sludgemetal|Sludge metal|US|Californie|-119.54,37.29|rock|1992–||||
crustpunk|Crust punk|US|États-Unis|-85.17,34.14|rock|1986–||||
neoclassicalmetal|Metal néo-classique|US|États-Unis|-77.31,40.96|rock|1978–||||
postmetal|Post-metal|US|États-Unis|-77.94,39.44|rock|1996–||||
powerpop|Power pop|US|États-Unis|-88.89,40.79|pop|1960–||||
bubblegummusic|Bubblegum pop|US|États-Unis|-116.54,32.18|pop|1960–||||
nowave|No wave|US|New York|-74.5,41.62|rock|1977–||||
rapmetal|Rap metal|US|États-Unis|-78.35,39.77|hiphop|1985–||||
baroquepop|Pop baroque|US|États-Unis|-84.82,41.93|art|1965–||||
dreampop|Dream pop|US|États-Unis|-83.87,43.43|pop|1982–||||
skapunk|Ska punk|US|États-Unis|-120.65,48.66|rock|1977–||||
screamo|Screamo|US|San Diego|-117.16,32.72|rock|1995–||||
acidrock|Acid rock|US|États-Unis|-90.43,31.23|rock|1965–||||
funkrock|Funk rock|US|États-Unis|-84.19,42.35|soul|1970–||||
mathrock|Math rock|US|États-Unis|-89.27,30.9|rock|1986–||||
skiffle|Skiffle|US|Sud des États-Unis|-89.95,34.18|roots|1920–||||
southernrock|Rock sudiste|US|Sud des États-Unis|-89.61,34.56|rock|1968–||||
acidhouse|Acid house|US|Chicago|-88.27,41.97|electro|1987–||||
alternativehiphop|Hip-hop alternatif|US|États-Unis|-122.16,46.43|hiphop|1988–||||
contemporaryfolkmu|Musique folk|US|États-Unis|-119.96,48.37|roots|1920–||||
hardbop|Hard bop|US|New York|-74.5,40.07|jazz|1955–||||
horrorpunk|Horror punk|US|New Jersey|-75.47,39.55|rock|1978–||||
teenpop|Teen pop|US|États-Unis|-91.26,30.88|pop|—||||
technicaldeathmeta|Death metal technique|US|États-Unis|-85.31,42.22|rock|1988–||||
deltablues|Delta blues|US|Mississippi|-90,33|roots|1928–||||
dronemetal|Drone doom|US|Washington|-120.5,47.5|rock|1992–||||
indiefolk|Indie folk|US|États-Unis|-84.21,43.99|rock|1990–||||
surfmusic|Surf music|US|États-Unis|-122.03,38.22|rock|1957–||||
darkambient|Dark ambient|US|États-Unis|-117.24,33.22|electro|1988–||||
protopunk|Proto-punk|US|États-Unis|-76.58,40.42|rock|1965–||||
crunk|Crunk|US|Memphis|-90.6,35.01|hiphop|1997–||||
eastcoasthiphop|Rap East Coast|US|Bronx|-75.41,41.11|hiphop|1978–||||
mashup|Mashup|US|États-Unis|-76.41,38.87|pop|1988–||||
chicagoblues|Chicago blues|US|Chicago|-88.88,42.02|roots|1920–||||
crossoverthrash|Crossover thrash|US|New York|-75.52,41.75|rock|1985–||||
gfunk|Gangsta funk|US|Grand Los Angeles|-117.76,34.39|soul|1989–||||
tinpanalley|Tin Pan Alley|US|États-Unis|-71.81,42.86|roots|1885–||||
countryblues|Blues traditionnel|US|Sud des États-Unis|-90.22,33.79|roots|1927–||||
hardcorehiphop|Rap hardcore|US|New York|-75.4,40.62|hiphop|1988–||||
janglepop|Jangle pop|US|États-Unis|-77.77,37.45|pop|1978–||||
jazzrap|Jazz rap|US|Grand New York|-75.95,41.4|hiphop|1985–||||
mathcore|Mathcore|US|États-Unis|-72.37,42.48|rock|1988–||||
smoothjazz|Smooth jazz|US|États-Unis|-120.34,47.95|jazz|1983–||||
turntablism|Turntablism|US|États-Unis|-78.82,38.04|hiphop|1990–||||
avantgardejazz|Avant-garde jazz|US|États-Unis|-89.83,35.87|jazz|1957–||||
battlerap|Battle|US|États-Unis|-116.74,33.4|hiphop|1980–||||
dancepunk|Dance-punk|US|New York|-74.98,39.29|rock|1975–||||
countrypop|Country pop|US|Nashville|-87.34,36.24|roots|1975–||||
drill|Drill|US|Chicago|-88.11,42.43|hiphop|2010–||||
deathrock|Death rock|US|États-Unis|-85.26,33.1|rock|1978–||||
horrorcore|Horrorcore|US|États-Unis|-120.57,46.97|hiphop|1990–||||
psychobilly|Psychobilly|US|États-Unis|-76.11,42.47|rock|1978–||||
skatepunk|Skate punk|US|États-Unis|-72.53,41.64|rock|1985–||||
heartlandrock|Heartland rock|US|Midwest|-90.61,41.08|rock|1975–||||
instrumentalrock|Rock instrumental|US|États-Unis|-75.36,38.48|rock|1960–||||
melodichardcore|Hardcore mélodique|US|Washington|-77.25,39.33|rock|1981–||||
oldschoolhiphop|Hip hop old school|US|Bronx|-74.26,39.59|hiphop|1978–||||
nintendocore|Nintendocore|US|États-Unis|-120.95,37.58|rock|2001–||||
chillwave|Chillwave|US|États-Unis|-122.09,37.36|electro|2008–||||
emorap|Rap emo|US|États-Unis|-116.25,33.58|hiphop|2013–||||
electricblues|Blues électrique|US|États-Unis|-90.54,31.72|roots|1945–||||
glitch|Glitch|US|États-Unis|-76.63,42.06|electro|1990–||||
poprap|Pop rap|US|États-Unis|-120.91,38.04|hiphop|1980–||||
jazzfunk|Jazz-funk|US|États-Unis|-116.01,31.89|jazz|1972–||||
latinrock|Rock latino|US|Californie du Sud|-116.44,34.06|rock|1957–||||
postdisco|Post-disco|US|États-Unis|-76.03,42|soul|1978–||||
westernswing|Western Swing|US|Sud-Ouest des États-Unis|-111.2,37|jazz|1928–||||
alternativecountry|Country alternative|US|États-Unis|-84.72,43.67|roots|1984–||||
psychedelicfolk|Folk psychédélique|US|États-Unis|-120.97,46.18|rock|1965–||||
jumpblues|Jump blues|US|États-Unis|-71.4,41.21|roots|1938–||||
melodicmetalcore|Metalcore mélodique|US|États-Unis|-74.75,38.3|rock|1996–||||
neopsychedelia|Neo-psychedelia|US|États-Unis|-89.52,42.72|rock|1978–||||
noisepop|Noise pop|US|États-Unis|-78.16,40.27|rock|1985–||||
stridepiano|Piano stride|US|États-Unis|-88.91,31.36|jazz|1920–||||
artpunk|Art punk|US|États-Unis|-90.95,34.6|rock|1979–||||
contemporarychrist|Musique chrétienne contemporaine|US|États-Unis|-84.26,34.7|pop|1968–||||
dancerock|Dance-rock|US|États-Unis|-79.1,39|rock|1983–||||
dronemusic|Drone|US|États-Unis|-104.98,39.74|pop|1958–||||
hiphouse|Hip house|US|Chicago|-87.81,40.81|electro|1988–||||
glampunk|Glam punk|US|États-Unis|-85.73,34.15|rock|1975–||||
garagepunk|Garage punk|US|États-Unis|-77.17,41.58|electro|1977–||||
moombahton|Moombahton|US|Washington|-77.5,38.6|electro|2010–||||
texasblues|Texas blues|US|Texas|-100,31|roots|1915–||||
gypsypunk|Gypsy punk|US|États-Unis|-92.33,29.84|rock|1992–||||
psychedelicpop|Pop psychédélique|US|États-Unis|-117.65,35.01|rock|1965–||||
queercore|Queercore|US|Portland|-122.68,45.52|pop|1985–||||
rootsrock|Roots rock|US|États-Unis|-84.38,35.15|rock|1966–||||
antifolk|Anti-folk|US|États-Unis|-74.75,38.85|roots|1985–||||
boombap|Boom bap|US|États-Unis|-76.71,42.56|hiphop|1987–||||
deathgrind|Deathgrind|US|États-Unis|-78.96,38.49|rock|1988–||||
outlawcountry|Outlaw Country|US|Bakersfield|-119.02,35.37|roots|—||||
piedmontblues|Piedmont blues|US|Côte Est des États-Unis|-77.37,37.02|electro|—||||
southernhiphop|Southern hip-hop|US|Sud des États-Unis|-90.87,33.58|hiphop|1980–||||
comedyrock|Comedy rock|US|États-Unis|-117.35,35.4|rock|—||||
undergroundhiphop|Hip-hop underground|US|États-Unis|-77.28,40.21|hiphop|1988–||||
comedyhiphop|Comedy hip hop|US|États-Unis|-75.91,38.62|hiphop|1988–||||
cowpunk|Cowpunk|US|États-Unis|-75.44,43.3|rock|1982–||||
politicalhiphop|Rap politique|US|États-Unis|-76.41,37.84|hiphop|1970–||||
powerviolence|Powerviolence|US|États-Unis|-77.47,39.77|rock|1987–||||
psychedelicsoul|Soul psychédélique|US|États-Unis|-85.66,32.79|soul|1967–||||
punkblues|Punk blues|US|États-Unis|-85.41,34.55|rock|1987–||||
souljazz|Soul jazz|US|États-Unis|-89.66,31.89|jazz|1950–||||
boogaloo|Boogaloo|US|États-Unis|-121.41,36.9|soul|1963–||||
christianpunk|Punk chrétien|US|États-Unis|-90.11,36.27|rock|1985–||||
countryrap|Country rap|US|Sud des États-Unis|-90.37,34.48|hiphop|1990–||||
freestylemusic|Freestyle|US|Miami|-80.19,25.77|pop|1982–||||
miamibass|Miami bass|US|Miami|-80.28,26.23|hiphop|1985–||||
oldtimemusic|Old-time music|US|États-Unis|-91.09,35.83|roots|—||||
operaticpop|Pop opératique|US|États-Unis|-84.83,41.37|art|1910–||||
urbancontemporary|Urban|US|États-Unis|-86.23,33|pop|1975–||||
bitpop|Bitpop|US|États-Unis|-76.51,43.28|pop|1990–||||
classicfemaleblues|Blues féminin|US|Sud des États-Unis|-90.76,34.16|roots|1914–||||
christianhiphop|Hip-hop chrétien|US|États-Unis|-90.16,32.05|hiphop|1985–||||
ghettotech|Ghettotech|US|Détroit|-83.61,42.55|electro|1994–||||
slowcore|Slowcore|US|États-Unis|-89.1,31.8|rock|1993–||||
sunshinepop|Sunshine pop|US|Californie|-119.72,37.72|pop|1965–||||
tribalhouse|Tribal house|US|États-Unis|-72.79,42.84|electro|1988–||||
swamprock|Swamp rock|US|Louisiane|-92,31|rock|1965–||||
wizardrock|Wizard rock|US|États-Unis|-78.15,40.86|rock|2002–||||
geekrock|Geek rock|US|États-Unis|-75.42,43.92|rock|1995–||||
illbient|Illbient|US|New York|-76.04,40.73|electro|1994–||||
louisianablues|Louisiana blues|US|La Nouvelle-Orléans|-89.81,30.64|roots|1955–||||
jerseyclub|Jersey club|US|Newark|-75.84,39.2|electro|2002–||||
memphisblues|Memphis blues|US|Memphis|-90.61,35.55|roots|—||||
memphisrap|Rap de Memphis|US|Memphis|-90.59,36.02|hiphop|1980–||||
pianorock|Piano rock|US|États-Unis|-72.22,41.25|rock|1955–||||
quietstorm|Quiet storm|US|États-Unis|-91.71,35.32|pop|1976–||||
swampblues|Swamp blues|US|Louisiane|-92.53,30.92|roots|1957–||||
soulblues|Soul blues|US|États-Unis|-89.8,36.68|soul|1968–||||
chicanorap|Chicano rap|US|États-Unis|-115.91,33.15|hiphop|1990–||||
choppedandscrewed|Chopped and screwed|US|Houston|-95.38,29.76|hiphop|—||||
midwestemo|Midwest emo|US|Midwest|-90.4,40.32|rock|—||||
lowercase|Lowercase|US|Los Angeles|-118.31,34.83|pop|1997–||||
paisleyunderground|Paisley Underground|US|Sacramento|-121.49,38.58|rock|1982–||||
nerdcore|Nerdcore|US|États-Unis|-115.29,32.31|hiphop|1995–||||
southernsoul|Southern soul|US|Sud des États-Unis|-89.17,34.83|soul|1957–||||
swingrevival|Neo-swing|US|États-Unis|-78.63,40.57|jazz|1994–||||
bakersfieldsound|Bakersfield sound|US|Bakersfield|-118.34,35.63|roots|1957–||||
christianhardcore|Christcore|US|États-Unis|-83.99,40.77|rock|1992–||||
conscioushiphop|Conscious hip-hop|US|États-Unis|-77.37,42.01|hiphop|1960–||||
latinhouse|House latine|US|New York|-74.96,41.96|electro|1987–||||
neworleansblues|New Orleans blues|US|La Nouvelle-Orléans|-90.95,30.4|roots|—||||
reggaerock|Reggae rock|US|États-Unis|-72.53,43.25|rock|—||||
divahouse|Diva house|US|États-Unis|-122.21,38.74|electro|1988–||||
footwork|Footwork|US|Chicago|-88.34,40.6|electro|1997–||||
melodicblackmetal|Melodic black metal|US|États-Unis|-91.04,31.9|rock|1992–||||
palmdesertscene|Palm Desert Scene|US|Palm Desert|-115.74,34.03|rock|—||||
pluggmusic|Plugg music|US|États-Unis|-90.64,32.3|hiphop|2013–||||
sacredharp|Sacred harp|US|États-Unis|-84.79,34.8|art|1800–||||
brostep|Brostep|US|États-Unis|-121.94,39.18|electro|2007–||||
bouncemusic|Bounce music|US|La Nouvelle-Orléans|-90.76,29.85|hiphop|1990–||||
christianalternati|Rock alternatif chrétien|US|États-Unis|-89.02,43|rock|1982–||||
glitchhop|Glitch-hop|US|États-Unis|-90.38,36.67|electro|1998–||||
pianoblues|Piano blues|US|États-Unis|-121.35,39.06|roots|1948–||||
emopop|Emo pop|US|États-Unis|-88.74,32.13|rock|1995–||||
industrialhiphop|Industrial hip-hop|US|États-Unis|-78.2,36.84|hiphop|1985–||||
honkytonk|Honky tonk|US|États-Unis|-119.63,47.95|roots|—||||
slackerrock|Slacker rock|US|États-Unis|-91.52,34.49|rock|1985–||||
newyorkhardcore|New York hardcore|US|York|-76.73,39.96|rock|1982–||||
sleazerock|Sleaze rock|US|États-Unis|-117.46,33.77|rock|—||||
baltimoreclub|Baltimore club|US|Baltimore|-76.61,39.29|electro|1988–||||
chicagosoul|Chicago soul|US|Chicago|-88.32,41.12|soul|1962–||||
jazzpop|Pop-jazz|US|États-Unis|-90.04,31.56|jazz|1975–||||
minneapolissound|Minneapolis Sound|US|Minneapolis|-93.27,44.98|soul|1978–||||
postblackmetal|Post-black metal|US|États-Unis|-85.28,42.78|rock|1998–||||
protometal|Proto-metal|US|États-Unis|-119.26,48.34|rock|1966–||||
trapmetal|Trap metal|US|États-Unis|-86.07,33.61|hiphop|2015–||||
reddirt|Red Dirt|US|Oklahoma|-98,35.5|rock|—||||
southerngospel|Southern gospel|US|Sud-Est des États-Unis|-85.3,35|soul|1890–||||
experimentalhiphop|Hip-hop expérimental|US|États-Unis|-75.09,37.91|hiphop|—||||
gospelblues|Gospel blues|US|États-Unis|-122.75,46.04|soul|1890–||||
outsiderhouse|Outsider house|US|États-Unis|-115.36,33.64|electro|2010–||||
progressivepsytran|Progressive psytrance|US|États-Unis|-121.68,46.74|electro|1998–||||
detroitrock|Scène rock de Détroit|US|Détroit|-83.8,42.98|rock|—||||
easycore|Easycore|US|États-Unis|-86.11,34.69|rock|2004–||||
floridadeathmetal|Florida death metal|US|États-Unis|-120.9,38.65|rock|1984–||||
latinhiphop|Hip-hop latino|US|Bronx|-75.36,42.31|hiphop|1990–||||
riddim|Riddim|US|États-Unis|-121.23,45.72|electro|2010–||||
smoothsoul|Smooth soul|US|États-Unis|-76.66,38.4|soul|1975–||||
bedroompop|Bedroom pop|US|États-Unis|-85.42,43.34|pop|—||||
bostonhardcore|Boston hardcore|US|Boston|-71.06,42.36|rock|—||||
chicagohardcore|Scène hardcore de Chicago|US|Chicago|-88.98,42.5|rock|1981–||||
digicore|Digicore|US|États-Unis|-84.59,40.78|electro|2018–||||
houstonhiphop|Scène hip-hop de Houston|US|Houston|-95,30.09|hiphop|—||||
nativeamericanhiph|Native American hip hop|US|États-Unis|-86.28,34.1|hiphop|2000–||||
traditionalbluegra|Bluegrass traditionnel|US|États-Unis|-72.21,42.04|roots|1948–||||
vocaljazz|Jazz vocal|US|États-Unis|-119.79,46.53|jazz|1930–||||
atlantahiphop|Scène hip-hop d'Atlanta|US|Atlanta|-84.62,34.33|hiphop|1980–||||
brooklyndrill|Brooklyn drill|US|New York|-75.81,40.03|hiphop|—||||
chicanopunk|Chicano punk|US|États-Unis|-86.04,43.38|rock|—||||
chicagohiphop|Chicago hip-hop|US|Chicago|-88.43,42.83|hiphop|—||||
dmvhiphop|DMV|US|Région métropolitaine de Washington|-77.75,39.01|hiphop|—||||
livetronica|Livetronica|US|États-Unis|-120.85,36.78|electro|1997–||||
newmexicomusic|Musique du Nouveau-Mexique|US|Santa Fe de Nuevo México|-105.97,35.67|latin|1300–||||
pluggnb|Pluggnb|US|États-Unis|-88.82,40.34|hiphop|2017–||||
sass|Sass|US|San Diego|-116.64,32.86|rock|1990–||||
beachmusic|Beach music|US|Les Carolines|-79.68,34.8|soul|1948–||||
chicagodrill|Chicago drill|US|Chicago|-89.46,41.74|hiphop|2010–||||
collegiateacappell|Collegiate a cappella|US|Nord-Est des États-Unis|-73,42|pop|—||||
crackrocksteady|Crack rock steady|US|États-Unis|-89.54,43.26|rock|1993–||||
christianrb|Christian R&B|US|États-Unis|-83.23,40.47|soul|—||||
nerdfolk|Nerd-folk|US|États-Unis|-86.3,35.13|roots|2005–||||
neonpoppunk|Neon pop-punk|US|États-Unis|-86.34,32.45|rock|2005–||||
oldtimefiddle|Old time fiddle|US|États-Unis|-86.74,32.8|roots|—||||
neworleanssoul|New Orleans soul|US|La Nouvelle-Orléans|-90.54,30.78|soul|1963–||||
scamrap|Scam rap|US|Détroit|-84.19,41.84|hiphop|—||||
uruguayanrock|Rock uruguayen|UY|Uruguay|-56.03,-32.79|rock|—||||
gaitazuliana|Gaita zuliana|VE|Venezuela|-71.63,10.63|roots|—||||
venezuelanrock|Venezuelan rock|VE|Venezuela|-71.17,10.75|rock|—||||
vinahouse|Vinahouse|VN|Viêt Nam|106.35,16.55|electro|1990–||||
vietnameserock|Rock vietnamien|VN|Viêt Nam|106.8,16.72|rock|—||||
vietnamesehiphop|Hip-hop vietnamien|VN|Viêt Nam|106.58,17.13|hiphop|—||||
maskandi|Maskandi|ZA|KwaZulu-Natal|31,-29|roots|—||||
zimdancehall|Zimdancehall|ZW|Zimbabwe|31.67,-21.08|hiphop|1988–||||
zimbabweanhiphop|Zimbabwean hip hop|ZW|Zimbabwe|31.55,-20.63|hiphop|—||||
`,Mu=[[`jazz`,j(`Jazz & improvisation`),`#E5A93C`],[`soul`,j(`Soul, funk & disco`),`#E07B39`],[`hiphop`,j(`Hip-hop & basses`),`#D9D2BF`],[`rock`,j(`Rock & guitares`),`#D2493B`],[`electro`,j(`Électronique`),`#4FC3E8`],[`pop`,j(`Pop & chanson`),`#E88FB4`],[`latin`,j(`Latine & Caraïbes`),`#E9C64A`],[`afro`,j(`Afrique & diaspora`),`#72C17A`],[`roots`,j(`Folk & traditions`),`#B98A5E`],[`art`,j(`Musiques savantes & sacrées`),`#A99BE0`]],Nu={jazz:[`sax`,`trumpet`,`jazzroom`,`sax2`,`cymbal`],soul:[`disco`,`band`,`stage`,`stereo`,`hifi`],hiphop:[`djbw`,`mixer`,`crowd`,`hands`,`turntable`],rock:[`eguitar`,`amp`,`concert`,`smoky`,`psych`],electro:[`dj`,`synth`,`bluestage`,`mixer`,`midi`],pop:[`confetti`,`stage`,`concert`,`crowd`,`hifi`],latin:[`brass`,`palm`,`drums2`,`saxmx`,`band`],afro:[`framedrum`,`drums`,`brass`,`silhouette`,`band`],roots:[`acoustic`,`violin`,`guitarman`,`elder`,`cowboy`],art:[`violin`,`orchestra`,`framedrum`,`lantern`,`elder`]},Pu=`
jjazz|Jazz japonais|JP|Tokyo|139.78,35.72|jazz|1960–1980|Hard bop · modal · cafés jazz kissa|Ryo Fukui;Terumasa Hino;Masabumi Kikuchi|Le jazz des kissa, écouté religieusement sur de grandes enceintes.|jazzroom
enka|Enka|JP|Tokyo|139.75,35.69|pop|1950–|Vibrato kobushi · cordes · mélancolie|Misora Hibari;Hiroshi Itsuki;Sayuri Ishikawa|La ballade sentimentale du Japon d'après-guerre.|alley
ymo|Techno-pop japonaise|JP|Tokyo|139.69,35.67|electro|1978–1990|Séquenceurs · synthés · humour|Yellow Magic Orchestra;Ryuichi Sakamoto;Haruomi Hosono|Trois musiciens de studio inventent la pop électronique japonaise.|synth
kankyo|Ambient japonais (kankyō ongaku)|JP|Tokyo|139.72,35.65|electro|1980–1990|Nappes · minimalisme · espaces|Hiroshi Yoshimura;Midori Takada;Satoshi Ashikawa|La musique d'environnement, écrite pour des lieux.|tower
jrock|Rock psyché japonais|JP|Kyoto|135.77,35.01|rock|1969–|Fuzz · folk · expérimentation|Happy End;Flower Travellin' Band;Les Rallizes Dénudés|Du folk-rock chanté en japonais aux larsens infinis.|psych
noisejp|Noise japonais|JP|Osaka|135.5,34.69|rock|1980–|Larsen · saturation · performance|Merzbow;Boredoms;Keiji Haino|Le bruit comme matière, d'Osaka à Tokyo.|amp
okinawa|Min'yō d'Okinawa|JP|Naha|127.68,26.21|roots|—|Sanshin · gamme ryūkyū · chœurs|Shoukichi Kina;Nenes;Rinken Band|Les chants de l'archipel Ryūkyū, au sanshin.|acoustic
kpop|K-Pop & K-Indie|KR|Séoul|126.98,37.57|pop|1992–|Chorégraphies · production hybride · refrains|Seo Taiji and Boys;BTS;Hyukoh|De Seo Taiji à la vague mondiale.|confetti
trot|Trot|KR|Séoul|126.99,37.55|pop|1930–|Rythme 2/4 · vibrato · nostalgie|Lee Mi-ja;Na Hoon-a;Jang Yoon-jeong|Le plus vieux genre pop coréen.|stage
kpsych|Rock psyché coréen|KR|Séoul|126.96,37.53|rock|1964–1975|Fuzz · orgue · ballades|Shin Joong-hyun;Kim Jung Mi;Sanullim|Le parrain Shin Joong-hyun et la scène des bases américaines.|psych
cantopop|Cantopop|HK|Hong Kong|114.17,22.3|pop|1974–|Ballades · cantonais · cinéma|Leslie Cheung;Anita Mui;Faye Wong|La pop cantonaise, star des films de Hong Kong.|lantern
shidaiqu|Shidaiqu|CN|Shanghai|121.47,31.23|jazz|1927–1949|Big band · cordes · voix aiguës|Zhou Xuan;Bai Guang;Li Xianglan|Le jazz chanté des cabarets de Shanghai.|lantern
chinarock|Rock chinois|CN|Pékin|116.4,39.9|rock|1986–|Guitares · voix rauque · protest|Cui Jian;Tang Dynasty;Dou Wei|Né en 1986 avec un concert de Cui Jian.|eguitar
mandopop|Mandopop|TW|Taipei|121.56,25.03|pop|1970–|Ballades · production soignée|Teresa Teng;Jay Chou;A-mei|La pop mandarine, de Teresa Teng à Jay Chou.|lantern
khoomei|Khöömei|MN|Oulan-Bator|106.92,47.92|roots|—|Chant diphonique · morin khuur|The Hu;Altan Urag;Batzorig Vaanchig|Le chant de gorge des steppes, jusqu'au folk-metal.|framedrum
nhacvang|Nhạc vàng|VN|Saïgon|106.7,10.78|pop|1955–1975|Boléro · cordes · ballades|Khánh Ly;Thanh Thúy;Trịnh Công Sơn|La « musique jaune » du Sud-Vietnam.|lantern
lukthung|Luk thung|TH|Khon Kaen|102.83,16.43|roots|1960–|Khaen · cuivres · vibrato|Pumpuang Duangjan;Suraphol Sombatcharoen;Sayan Sanya|La country thaïe des campagnes de l'Isan.|acoustic
molam|Mor lam|TH|Ubon Ratchathani|104.85,15.24|roots|—|Khaen · phin · transe|Angkanang Kunchai;Chaweewan Dumnern;Rasmee|Chants improvisés de l'Isan, devenus funk psyché.|band
khmerrock|Rock khmer|KH|Phnom Penh|104.92,11.56|rock|1960–1975|Surf · orgue · voix aiguës|Sinn Sisamouth;Ros Serey Sothea;Pan Ron|L'âge d'or de Phnom Penh, effacé en 1975.|psych
dangdut|Dangdut|ID|Jakarta|106.85,-6.21|pop|1970–|Tabla · flûte suling · guitare|Rhoma Irama;Elvy Sukaesih;Inul Daratista|Pop indonésienne aux racines malaises et indiennes.|stage
gamelan|Gamelan balinais|ID|Ubud|115.26,-8.51|art|—|Métallophones · gongs · cycles|Gamelan Gong Kebyar;I Wayan Lotring;Gamelan Semar Pegulingan|Orchestres de percussions métalliques, de cour et de temple.|lantern
kroncong|Kroncong|ID|Surakarta|110.82,-7.57|roots|1900–|Ukulélé · violon · flûte|Gesang;Waldjinah;Hetty Koes Endang|Héritage portugais, devenu ballade javanaise.|violin
opm|OPM|PH|Manille|120.98,14.6|pop|1970–|Ballades · folk · rock|Freddie Aguilar;APO Hiking Society;Eraserheads|L'Original Pilipino Music, contre la radio américaine.|concert
malaypop|Pop malaise|MY|Kuala Lumpur|101.69,3.14|pop|1950–|Orchestre · voix · cinéma|P. Ramlee;Siti Nurhaliza;Sudirman|Du cinéma de P. Ramlee aux grandes voix.|stage
bollywood|Inde : films & ragas|IN|Mumbai|72.88,19.08|pop|1950–|Cordes · tabla · voix playback|R.D. Burman;Lata Mangeshkar;Asha Bhosle|Les bandes originales du cinéma hindi.|crowd
hindustani|Musique hindoustanie|IN|Varanasi|83.0,25.32|art|—|Sitar · tabla · raga · tanpura|Ravi Shankar;Ali Akbar Khan;Zakir Hussain|La tradition savante du nord de l'Inde.|framedrum
carnatic|Musique carnatique|IN|Chennai|80.27,13.08|art|—|Veena · mridangam · violon|M.S. Subbulakshmi;L. Subramaniam;U. Srinivas|La tradition savante du sud de l'Inde.|violin
bhangra|Bhangra|IN|Amritsar|74.87,31.63|pop|1950–|Dhol · tumbi · danse|Gurdas Maan;Daler Mehndi;Malkit Singh|Danse des moissons du Pendjab, devenue tube mondial.|drums
goatrance|Goa trance|IN|Goa|73.83,15.5|electro|1990–|Arpèges · 145 BPM · psychédélisme|Hallucinogen;Astral Projection;Infected Mushroom|Les fêtes sur les plages de Goa.|palm
qawwali|Qawwali|PK|Lahore|74.34,31.55|art|—|Harmonium · tabla · claps · extase|Nusrat Fateh Ali Khan;Sabri Brothers;Abida Parveen|Le chant soufi qui mène à l'extase.|crowd
pakpop|Pop pakistanaise|PK|Karachi|67.0,24.86|pop|1980–|Disco · rock · soufi|Nazia Hassan;Junoon;Ali Zafar|De la disco de Nazia Hassan au rock soufi.|stage
baul|Baul|BD|Kushtia|89.12,23.9|roots|—|Ektara · dotara · chant mystique|Purna Das Baul;Shah Abdul Karim;Momtaz Begum|Bardes mystiques errants du Bengale.|elder
baila|Baila|LK|Colombo|79.86,6.93|pop|1960–|Guitares · 6/8 · fête|Wally Bastiansz;M.S. Fernando;Desmond de Silva|Rythme luso-africain devenu fête cinghalaise.|palm
nepali|Chanson népalaise|NP|Katmandou|85.32,27.72|roots|1960–|Madal · sarangi · voix|Narayan Gopal;Aruna Lama;Nabin K. Bhattarai|Les grandes voix de Katmandou.|elder
afghan|Musique afghane|AF|Kaboul|69.17,34.53|roots|—|Rubab · tabla · harmonium|Ahmad Zahir;Ustad Mohammad Omar;Homayoun Sakhi|Le rubab, cœur de la musique afghane.|framedrum
shashmaqam|Shashmaqam|UZ|Boukhara|64.42,39.77|art|—|Tanbur · doira · voix|Munojot Yo'lchiyeva;Sevara Nazarkhan;Turgun Alimatov|Les six maqams d'Asie centrale.|framedrum
dombra|Dombra kazakhe|KZ|Almaty|76.95,43.24|roots|—|Dombra · kuy · épopée|Ulytau;Dimash Kudaibergen;Roza Rymbaeva|Le luth à deux cordes des steppes.|acoustic
tuva|Chant de gorge touvain|RU|Kyzyl|94.45,51.72|roots|—|Khöömei · igil · doshpuluur|Huun-Huur-Tu;Yat-Kha;Sainkho Namtchylak|Chant diphonique de la République de Touva.|framedrum
russianrock|Rock russe|RU|Saint-Pétersbourg|30.32,59.94|rock|1981–|Guitares · poésie · underground|Kino;Aquarium;DDT|Le Leningrad Rock Club, sous l'URSS.|eguitar
estrada|Estrada soviétique|RU|Moscou|37.62,55.75|pop|1960–1990|Orchestre · variété · télévision|Alla Pugacheva;Muslim Magomayev;Valery Leontiev|La variété officielle de l'URSS.|stage
arabesk|Arabesk|TR|Istanbul|29.02,41.04|pop|1970–|Cordes · bağlama · mélancolie|Orhan Gencebay;Müslüm Gürses;Ferdi Tayfur|La complainte des migrants vers Istanbul.|violin
turkpop|Pop turque|TR|Istanbul|28.95,41.0|pop|1980–|Percussions · refrains|Sezen Aksu;Tarkan;Ajda Pekkan|Sezen Aksu, reine de la pop turque.|confetti
tarab|Tarab égyptien|EG|Le Caire|31.24,30.04|art|1930–1975|Takht · oud · grand orchestre|Oum Kalthoum;Mohammed Abdel Wahab;Abdel Halim Hafez|L'âge d'or : l'extase du chant arabe.|orchestra
mahraganat|Mahraganat|EG|Le Caire|31.26,30.06|hiphop|2008–|Électro chaabi · autotune · claviers|Islam Chipsy;Oka Wi Ortega;Hamo Bika|La fête électronique des quartiers populaires du Caire.|mixer
fairuz|Chanson libanaise|LB|Beyrouth|35.5,33.89|pop|1950–|Orchestre · voix · frères Rahbani|Fairuz;Ziad Rahbani;Wadih El Safi|La voix de Fairuz et l'écriture des Rahbani.|orchestra
dabke|Dabké|SY|Alep|37.16,36.2|roots|—|Mijwiz · darbouka · danse en ligne|Omar Souleyman;Sabah Fakhri;Wadih Al Safi|Des mariages syriens aux festivals électro.|framedrum
iraqmaqam|Maqam irakien|IQ|Bagdad|44.37,33.31|art|—|Santour · joza · maqam|Munir Bashir;Nazem al-Ghazali;Ilham al-Madfai|La tradition savante de Bagdad.|framedrum
persian|Musique savante persane|IR|Téhéran|51.39,35.69|art|—|Tar · setar · kamanche · radif|Mohammad-Reza Shajarian;Hossein Alizadeh;Kayhan Kalhor|Le radif, répertoire des maîtres persans.|violin
iranpop|Pop persane d'avant 1979|IR|Téhéran|51.42,35.72|pop|1960–1979|Orchestre · funk · voix|Googoosh;Dariush;Ebi|La pop de Téhéran, exilée à Los Angeles.|stereo
mizrahi|Musique mizrahi|IL|Tel Aviv|34.78,32.08|pop|1970–|Méditerranée · gammes orientales|Zohar Argov;Ofra Haza;Sarit Hadad|La pop des Juifs d'Orient.|stage
palestine|Scène palestinienne|PS|Ramallah|35.2,31.9|hiphop|1999–|Oud · rap · voix|DAM;Shadia Mansour;Le Trio Joubran|Du rap de DAM aux ouds du Trio Joubran.|framedrum
amman|Indie arabe d'Amman|JO|Amman|35.93,31.95|rock|2007–|Guitares · électro · arabe|Autostrad;El Morabba3;JadaL|La scène alternative jordanienne.|smoky
saudi|Chanson saoudienne|SA|Djeddah|39.17,21.54|pop|1960–|Oud · percussions · voix|Mohammed Abdu;Talal Maddah;Abadi Al Johar|Les grandes voix du Hedjaz.|framedrum
khaleeji|Khaleeji|KW|Koweït|47.98,29.37|pop|1960–|Claps · oud · percussions|Abdallah Al Rowaished;Nawal El Kuwaitia;Nabeel Shuail|La pop du Golfe, rythmée par les claps.|hands
yemen|Chant yéménite|YE|Sanaa|44.21,15.35|roots|—|Oud · mirwas · poésie|Abu Bakr Salem;Ayoub Tarish;A-WA|Mélodies yéménites, de Sanaa à Tel Aviv.|framedrum
georgia|Polyphonie géorgienne|GE|Tbilissi|44.79,41.72|roots|—|Trois voix · dissonances · bourdon|Rustavi Ensemble;Hamlet Gonashvili;Trio Mandili|Une des plus anciennes polyphonies au monde.|elder
duduk|Duduk arménien|AM|Erevan|44.51,40.18|roots|—|Duduk · bourdon · mélancolie|Djivan Gasparyan;Arto Tunçboyacıyan;Tigran Hamasyan|Le hautbois d'abricotier.|elder
mugham|Mugham|AZ|Bakou|49.87,40.41|art|—|Tar · kamancha · improvisation|Alim Qasimov;Vagif Mustafazadeh;Aziza Mustafa Zadeh|Le maqam d'Azerbaïdjan, jusqu'au jazz.|violin
chanson|Chanson française|FR|Paris|2.35,48.85|pop|1950–1990|Texte · accordéon · orchestre|Serge Gainsbourg;Barbara;Jacques Brel|La poésie mise en musique, de la rive gauche à la télé.|vinyl
yeye|Yé-yé|FR|Paris|2.33,48.87|pop|1960–1968|Twist · orchestre · voix juvéniles|France Gall;Françoise Hardy;Sylvie Vartan|La pop adolescente de Salut les copains.|stereo
rapfr|Rap français|FR|Marseille|5.37,43.3|hiphop|1990–|Samples soul · boom bap · texte|IAM;Suprême NTM;MC Solaar|De Marseille au 93, le deuxième marché rap du monde.|djbw
manouche|Jazz manouche|FR|Samois-sur-Seine|2.75,48.45|jazz|1934–|Guitare à pompe · violon · contrebasse|Django Reinhardt;Stéphane Grappelli;Biréli Lagrène|Le swing tsigane du Quintette du Hot Club de France.|acoustic
musette|Bal musette|FR|Paris|2.38,48.85|roots|1900–1960|Accordéon · valse · java|Gus Viseur;Tony Murena;Jo Privat|L'accordéon des guinguettes.|elder
coldwave|Cold wave|FR|Paris|2.36,48.84|rock|1979–1986|Boîte à rythmes · basse froide · synthé|Marquis de Sade;Asylum Party;Trisomie 21|La new wave française, sombre et minimaliste.|amp
zouk|Zouk|FR|Pointe-à-Pitre|-61.53,16.24|latin|1980–|Gwoka · synthés · tempo chaloupé|Kassav';Jocelyne Béroard;Zouk Machine|Né aux Antilles avec Kassav'.|palm
maloya|Maloya|FR|Saint-Denis (La Réunion)|55.45,-20.88|roots|—|Roulèr · kayamb · chant|Danyèl Waro;Firmin Viry;Christine Salem|Le blues des esclaves de La Réunion.|framedrum
ukrock|Rock britannique|UK|Londres|-0.12,51.5|rock|1963–2005|Guitares · invasion britannique|The Kinks;The Rolling Stones;David Bowie|De la British Invasion à la glam.|eguitar
ukelectro|Rave & électro|UK|Manchester|-2.24,53.48|electro|1988–2010|Acid house · 303 · rave|808 State;The Chemical Brothers;Orbital|Le Second Summer of Love et l'Haçienda.|bluestage
ukgarage|UK Garage & grime|UK|Londres sud|-0.1,51.45|hiphop|1996–2020|2-step · basses · MC|Artful Dodger;MJ Cole;Craig David|Le garage décalé du sud de Londres.|mixer
britpop|Britpop|UK|Londres|-0.14,51.52|rock|1993–1998|Guitares jangle · refrains · héritage Beatles|Blur;Oasis;Pulp|La réponse britannique au grunge.|concert
punkuk|Punk britannique|UK|Londres|-0.16,51.51|rock|1976–1980|Trois accords · urgence · DIY|The Clash;Sex Pistols;Buzzcocks|1976 : trois accords et une révolte.|amp
postpunk|Post-punk mancunien|UK|Manchester|-2.25,53.47|rock|1978–1985|Basse en avant · froideur · réverb|Joy Division;The Fall;Magazine|Factory Records et la ville grise.|smoky
grime|Grime|UK|Londres Est|-0.03,51.53|hiphop|2002–|140 BPM · basses carrées · flow rapide|Dizzee Rascal;Wiley;Skepta|Né sur les radios pirates de l'East London.|crowd
dnb|Drum'n'bass|UK|Bristol|-2.59,51.45|electro|1993–|Breakbeats 170 BPM · sub-basse|Roni Size;Goldie;LTJ Bukem|Le jungle devenu art, à Bristol et Londres.|dj
triphop|Trip-hop|UK|Bristol|-2.6,51.46|electro|1991–|Breaks lents · samples · voix soul|Massive Attack;Portishead;Tricky|Le son ralenti et brumeux de Bristol.|smoky
dubstep|Dubstep|UK|Croydon|-0.1,51.37|electro|2002–|Demi-tempo · sub-basse · 140 BPM|Skream;Burial;Benga|Né autour d'un disquaire de Croydon.|bluestage
idm|IDM|UK|Sheffield|-1.47,53.38|electro|1992–|Rythmes complexes · mélodies · Warp|Aphex Twin;Autechre;Boards of Canada|L'électronique d'écoute du label Warp.|synth
northernsoul|Northern soul|UK|Wigan|-2.63,53.55|soul|1968–1981|45 tours soul rares · danse athlétique|Dobie Gray;Frank Wilson;Gloria Jones|Les all-nighters de Wigan sur de la soul américaine oubliée.|vinyl
twotone|2 Tone ska|UK|Coventry|-1.51,52.41|roots|1979–1984|Skank · cuivres · énergie punk|The Specials;The Selecter;Madness|Ska jamaïcain et punk, dans les Midlands.|brass
nwobhm|Heavy metal britannique|UK|Birmingham|-1.9,52.48|rock|1970–|Riffs lourds · guitares jumelles|Black Sabbath;Judas Priest;Iron Maiden|Le métal est né dans les usines de Birmingham.|amp
shoegaze|Shoegaze|UK|Oxford|-1.26,51.75|rock|1988–1995|Murs de guitares · voix noyées|My Bloody Valentine;Slowdive;Ride|Les yeux rivés sur les pédales d'effets.|psych
britfolk|Folk britannique|UK|Londres|-0.18,51.49|roots|1965–|Guitare picking · ballades anciennes|Nick Drake;Fairport Convention;Pentangle|Le revival folk de Londres.|acoustic
asianunder|Asian underground|UK|Londres|-0.05,51.52|electro|1995–|Tabla · drum'n'bass · dub|Talvin Singh;Nitin Sawhney;Asian Dub Foundation|La diaspora sud-asiatique sur les platines londoniennes.|midi
welsh|Rock gallois|UK|Cardiff|-3.18,51.48|rock|1990–|Guitares · psyché · gallois|Super Furry Animals;Manic Street Preachers;Gorky's Zygotic Mynci|Le Cool Cymru des années 90.|concert
glasgow|Indie de Glasgow|UK|Glasgow|-4.25,55.86|rock|1980–|Guitares claires · mélancolie|Orange Juice;Belle and Sebastian;Teenage Fanclub|Pop à guitares écossaise.|pub
irishtrad|Musique traditionnelle irlandaise|IE|Doolin|-9.38,53.02|roots|—|Fiddle · uilleann pipes · bodhrán|The Chieftains;The Dubliners;Planxty|Les sessions de pub, du reel au jig.|pub
technode|Techno de Berlin|DE|Berlin|13.43,52.5|electro|1989–|Kick 4/4 · minimalisme · hangar|Basic Channel;Ellen Allien;Paul Kalkbrenner|La techno de l'après-Mur, de Tresor au Berghain.|bluestage
ndw|Neue Deutsche Welle|DE|Düsseldorf|6.78,51.23|rock|1979–1985|Synthés · post-punk · allemand|Nena;DAF;Ideal|La new wave chantée en allemand.|synth
schlager|Schlager|DE|Cologne|6.96,50.94|pop|1950–|Refrains · orchestre · fête|Udo Jürgens;Roland Kaiser;Helene Fischer|La variété allemande des fêtes populaires.|confetti
eurodance|Eurodance|DE|Francfort|8.68,50.11|electro|1990–1998|Kick · rap · refrain chanté|Snap!;Culture Beat;La Bouche|Le hit-parade européen des années 90.|crowd
gabber|Gabber|NL|Rotterdam|4.48,51.92|electro|1992–|Kick distordu · 180 BPM|Neophyte;Rotterdam Terror Corps;Paul Elstak|Le hardcore techno de Rotterdam.|crowd
trancenl|Trance néerlandaise|NL|Amsterdam|4.9,52.37|electro|1995–|Arpèges · montées · 138 BPM|Tiësto;Armin van Buuren;Ferry Corsten|Les stades remplis de trance.|confetti
newbeat|New beat|BE|Anvers|4.4,51.22|electro|1987–1990|EBM ralenti · samples|Lords of Acid;Confetti's;A Split Second|Un 45 tours joué trop lentement lance un genre.|bluestage
swisselectro|Électro suisse|CH|Zurich|8.54,47.37|electro|1979–|Synthés · humour · industriel|Yello;Grauzone;The Young Gods|De Yello aux Young Gods.|synth
austropop|Austropop|AT|Vienne|16.37,48.21|pop|1970–|Pop en dialecte viennois|Falco;Wolfgang Ambros;Rainhard Fendrich|La pop chantée en viennois.|stage
viennadub|Downtempo viennois|AT|Vienne|16.36,48.2|electro|1993–|Dub · breaks lents · jazz|Kruder & Dorfmeister;Parov Stelar;Waldeck|Le son feutré de Vienne.|hifi
italia|Italie : cinéma & cantautori|IT|Rome|12.5,41.9|pop|1960–1985|Orchestre · basse groove · chœurs|Ennio Morricone;Piero Umiliani;Mina|Les studios de Cinecittà et les grandes voix.|orchestra
canzone|Canzone d'autore|IT|Gênes|8.93,44.41|pop|1960–|Guitare · texte · orchestre|Fabrizio De André;Lucio Battisti;Paolo Conte|Les cantautori de l'école génoise.|acoustic
progit|Rock progressif italien|IT|Milan|9.19,45.46|rock|1970–1978|Mellotron · claviers · suites|PFM;Banco del Mutuo Soccorso;Goblin|L'Italie, deuxième patrie du prog.|synth
italodisco|Italo disco|IT|Milan|9.2,45.47|electro|1978–1988|Vocoder · arpèges · anglais approximatif|Giorgio Moroder;Gazebo;Righeira|La disco synthétique italienne.|disco
napoli|Chanson napolitaine|IT|Naples|14.25,40.85|roots|1850–|Mandoline · voix lyrique|Roberto Murolo;Renato Carosone;Pino Daniele|De O sole mio au blues napolitain.|elder
tarantella|Tarantelle|IT|Lecce|18.17,40.35|roots|—|Tambourin · 6/8 · transe|Canzoniere Grecanico Salentino;Officina Zoè;Antonio Infantino|La danse-transe des Pouilles.|framedrum
flamenco|Flamenco & pop espagnole|ES|Séville|-5.98,37.39|roots|1973–|Guitare · palmas · cante jondo|Paco de Lucía;Camarón de la Isla;Lole y Manuel|Le flamenco moderne, de Séville au monde.|acoustic
rumbacat|Rumba catalane|ES|Barcelone|2.17,41.39|latin|1960–|Ventilador · palmas · guitare|Peret;El Pescaílla;Los Manolos|La rumba gitane de Barcelone.|acoustic
movida|La Movida|ES|Madrid|-3.7,40.42|rock|1978–1988|New wave · pop · provocation|Alaska y Dinarama;Radio Futura;Nacha Pop|Madrid après Franco.|confetti
galicia|Musique galicienne|ES|Saint-Jacques-de-Compostelle|-8.54,42.88|roots|—|Gaita · pandeireta · voix|Carlos Núñez;Milladoiro;Mercedes Peón|La cornemuse de Galice.|elder
fado|Fado|PT|Lisbonne|-9.14,38.72|roots|1820–|Guitarra portuguesa · saudade|Amália Rodrigues;Carlos do Carmo;Mariza|Le chant de la saudade, d'Alfama au monde.|guitarman
rebetiko|Rebetiko|GR|Le Pirée|23.65,37.94|roots|1920–1955|Bouzouki · baglamas · zeibekiko|Markos Vamvakaris;Rosa Eskenazi;Vassilis Tsitsanis|Le blues des réfugiés du Pirée.|acoustic
entechno|Éntechno|GR|Athènes|23.73,37.98|pop|1960–|Bouzouki · orchestre · poésie|Mikis Theodorakis;Manos Hadjidakis;Maria Farantouri|La chanson grecque savante.|orchestra
nordic|Pop suédoise|SE|Stockholm|18.07,59.33|pop|1974–|Mélodies · production nette|ABBA;Roxette;Robyn|La fabrique à tubes de Stockholm.|confetti
melodeath|Death mélodique|SE|Göteborg|11.97,57.71|rock|1993–|Guitares harmonisées · growl|At the Gates;In Flames;Dark Tranquillity|Le son de Göteborg.|amp
blackmetal|Black metal norvégien|NO|Oslo|10.75,59.91|rock|1991–|Trémolo · blast beat · lo-fi|Darkthrone;Mayhem;Emperor|La deuxième vague, en Norvège.|smoky
ecmjazz|Jazz nordique|NO|Oslo|10.72,59.92|jazz|1970–|Espace · réverbération · sax lyrique|Jan Garbarek;Terje Rypdal;Nils Petter Molvær|Le son ECM, froid et lumineux.|sax2
spacedisco|Space disco|NO|Oslo|10.76,59.93|electro|2003–|Arpèges · basse disco · cosmique|Lindstrøm;Todd Terje;Prins Thomas|La disco cosmique norvégienne.|disco
bergen|Bergen Wave|NO|Bergen|5.32,60.39|electro|1999–|Downtempo · folk doux|Röyksopp;Kings of Convenience;Annie|La scène de Bergen.|hifi
danishindie|Indie danois|DK|Copenhague|12.57,55.68|rock|1995–|Guitares · ambiance · voix aériennes|Mew;Efterklang;Kashmir|La pop atmosphérique danoise.|concert
suomirock|Rock finlandais|FI|Helsinki|24.94,60.17|rock|1980–|Guitares · mélancolie|Hanoi Rocks;HIM;Eppu Normaali|Le rock du pays aux mille lacs.|eguitar
fintango|Tango finlandais|FI|Seinäjoki|22.84,62.79|roots|1940–|Accordéon · mode mineur|Olavi Virta;Reijo Taipale;Eino Grön|Le tango en mineur des pistes de danse finlandaises.|elder
iceland|Islande : post-rock & brume|IS|Reykjavik|-21.9,64.14|electro|1987–|Cordes · réverb · voix falsetto|Björk;Sigur Rós;Múm|L'île de Björk et Sigur Rós.|synth
estonia|Minimalisme sacré|EE|Tallinn|24.75,59.44|art|1976–|Tintinnabuli · chœur · silence|Arvo Pärt;Veljo Tormis;Erkki-Sven Tüür|Le style tintinnabuli d'Arvo Pärt.|orchestra
latvia|Pop lettone|LV|Riga|24.1,56.95|pop|1970–|Ballades · rock|Raimonds Pauls;Prāta Vētra;Laima Vaikule|De Raimonds Pauls à Brainstorm.|stage
vilnius|Free jazz de Vilnius|LT|Vilnius|25.28,54.69|jazz|1971–|Free · humour · polyinstrumentisme|Ganelin Trio;Vladimir Tarasov;Petras Vyšniauskas|Le free jazz soviétique le plus audacieux.|cymbal
polishjazz|Jazz polonais|PL|Varsovie|21.01,52.23|jazz|1956–|Lyrisme slave · trompette|Krzysztof Komeda;Tomasz Stańko;Zbigniew Namysłowski|De Komeda à Stańko.|trumpet
discopolo|Disco polo|PL|Białystok|23.16,53.13|pop|1990–|Synthés · refrains festifs|Akcent;Boys;Weekend|La disco des mariages polonais.|confetti
prague|Underground de Prague|CZ|Prague|14.42,50.08|rock|1968–1989|Rock psyché · dissidence|The Plastic People of the Universe;DG 307;Jazz Q|La musique interdite sous la normalisation.|psych
czpop|Pop tchécoslovaque|CZ|Prague|14.44,50.07|pop|1960–|Orchestre · beat|Karel Gott;Helena Vondráčková;Olympic|Karel Gott, la voix d'or de Prague.|stage
slovpop|Pop slovaque|SK|Bratislava|17.11,48.15|pop|1970–|Rock · ballades|Elán;Marika Gombitová;Miroslav Žbirka|Les tubes de Bratislava.|concert
tanchaz|Táncház hongrois|HU|Budapest|19.04,47.5|roots|1972–|Violon · cymbalum · danse|Muzsikás;Márta Sebestyén;Kálmán Balogh|Le renouveau folk des maisons de la danse.|violin
hubeat|Beat hongrois|HU|Budapest|19.06,47.49|rock|1962–|Orgue · guitares · prog|Omega;Locomotiv GT;Illés|Le rock de l'Est le plus célèbre.|psych
lautari|Lăutari roumains|RO|Clejani|25.7,44.32|roots|—|Violon · cymbalum · tempo fou|Taraf de Haïdouks;Fanfare Ciocărlia;Mahala Rai Banda|Les musiciens tsiganes de Valachie.|brass
rominimal|Minimal roumaine|RO|Bucarest|26.1,44.43|electro|2005–|Micro-house · grooves longs|Rhadoo;Petre Inspirescu;Raresh|La house minimale de Bucarest.|dj
bgvoices|Polyphonies bulgares|BG|Sofia|23.32,42.7|roots|—|Voix diaphoniques · rythmes asymétriques|Le Mystère des Voix Bulgares;Ivo Papasov;Valya Balkanska|Les voix des montagnes bulgares.|elder
chalga|Chalga|BG|Plovdiv|24.75,42.15|pop|1990–|Pop-folk · synthés orientaux|Azis;Gloria;Preslava|La pop-folk balkanique bulgare.|confetti
turbofolk|Turbo-folk|RS|Belgrade|20.46,44.82|pop|1990–|Folk balkanique · dance|Ceca;Lepa Brena;Dragana Mirković|Folk et dance, dans la Yougoslavie qui éclate.|crowd
guca|Fanfares serbes|RS|Guča|20.23,43.78|roots|1961–|Trompettes · tuba · kolo|Boban Marković;Goran Bregović;Fejat Sejdić|Le festival de trompettes de Guča.|brass
klapa|Klapa|HR|Split|16.44,43.51|roots|—|Chœur a cappella · Dalmatie|Klapa Cambi;Klapa Intrade;Oliver Dragojević|Le chant des ports dalmates.|elder
laibach|Industriel slovène|SI|Trbovlje|15.05,46.15|rock|1980–|Martial · industriel · ironie|Laibach;Borghesia;Pankrti|L'avant-garde de Laibach.|amp
sevdah|Sevdalinka|BA|Sarajevo|18.41,43.86|roots|—|Saz · accordéon · mélancolie|Safet Isović;Himzo Polovina;Damir Imamović|Le blues de Bosnie.|acoustic
skopje|Musique rom de Skopje|MK|Skopje|21.43,42.0|roots|—|Clarinette · darbouka · voix|Esma Redžepova;Ferus Mustafov;Toše Proeski|Esma, reine de la musique rom.|brass
isopoly|Iso-polyphonie|AL|Gjirokastër|20.14,40.08|roots|—|Bourdon · voix polyphoniques|Ensemble Shqiponjat;Saz'iso;Eli Fara|Le chant polyphonique du sud de l'Albanie.|elder
kyiv|Scène de Kyiv|UA|Kyiv|30.52,50.45|rock|1994–|Folk · rock · ethno-chaos|Okean Elzy;DakhaBrakha;Go_A|De Okean Elzy à DakhaBrakha.|concert
minsk|Post-punk de Minsk|BY|Minsk|27.56,53.9|rock|2008–|Boîte à rythmes · basse froide|Molchat Doma;Super Besse;Lyapis Trubetskoy|La cold wave d'Europe de l'Est.|smoky
moldova|Pop moldave|MD|Chișinău|28.86,47.01|pop|2000–|Eurodance · fanfare|O-Zone;Zdob și Zdub;SunStroke Project|Dragostea din tei et la fanfare rock.|confetti
hiphop|Hip-Hop|US|Bronx|-73.88,40.85|hiphop|1986–2000|Breakbeats · samples · MC|Public Enemy;A Tribe Called Quest;Nas|L'âge d'or du rap new-yorkais.|turntable
soul|Soul & R&B|US|Detroit|-83.05,42.33|soul|1962–1980|Basse Motown · cordes · chœurs|Marvin Gaye;Stevie Wonder;Aretha Franklin|Motown, la fabrique à tubes de Detroit.|stereo
blues|Blues|US|Chicago|-87.63,41.88|roots|1940–1970|Guitare électrique · harmonica · 12 mesures|Muddy Waters;Howlin' Wolf;B.B. King|Le blues du Delta branché à Chicago.|bluesbokeh
funk|Funk|US|Dayton|-84.19,39.76|soul|1967–1982|Basse slap · cuivres · le « one »|James Brown;Parliament;Ohio Players|Tout sur le premier temps.|band
usrock|Rock américain|US|Los Angeles|-118.25,34.05|rock|1966–2000|Guitares · Laurel Canyon · stades|The Doors;Fleetwood Mac;Eagles|Du Sunset Strip aux stades.|eguitar
bebop|Bebop|US|New York (52e rue)|-73.98,40.76|jazz|1944–1955|Tempos rapides · harmonies denses|Charlie Parker;Dizzy Gillespie;Thelonious Monk|Le jazz devient musique d'art.|trumpet
nola|Jazz de La Nouvelle-Orléans|US|La Nouvelle-Orléans|-90.07,29.95|jazz|1910–|Polyphonie · brass band · second line|Louis Armstrong;Jelly Roll Morton;Sidney Bechet|Le berceau du jazz.|brass
freejazz|Free jazz|US|New York|-73.99,40.73|jazz|1959–|Improvisation libre · cri|Ornette Coleman;Albert Ayler;Cecil Taylor|Le jazz sans grille.|sax2
spiritual|Spiritual jazz|US|Los Angeles|-118.3,34.02|jazz|1965–|Modal · harpe · transe|Pharoah Sanders;Alice Coltrane;Sun Ra|Le jazz comme quête spirituelle.|jazzroom
memphis|Soul de Memphis|US|Memphis|-90.05,35.15|soul|1961–1975|Cuivres Stax · orgue Hammond|Otis Redding;Al Green;Booker T. & the M.G.'s|Stax et Hi Records, la soul du Sud.|stereo
phillysoul|Philly soul|US|Philadelphie|-75.16,39.95|soul|1968–1980|Cordes · hi-hat · arrangements|The O'Jays;Harold Melvin & the Blue Notes;MFSB|Le son soyeux de Philadelphie.|hifi
disco|Disco|US|New York|-73.99,40.75|soul|1974–1981|Four-on-the-floor · cordes · basse octave|Chic;Donna Summer;Sylvester|Des clubs gays et noirs au Studio 54.|disco
gospel|Gospel|US|Chicago|-87.65,41.85|soul|1930–|Chœurs · orgue · question-réponse|Mahalia Jackson;The Staple Singers;Sister Rosetta Tharpe|La musique d'église qui a engendré la soul.|crowd
gogo|Go-go|US|Washington|-77.04,38.9|soul|1975–|Percussions · conga · appel-réponse|Chuck Brown;Trouble Funk;Rare Essence|Le funk sans fin de Washington.|band
doowop|Doo-wop|US|New York|-73.94,40.81|soul|1950–1963|Harmonies vocales · onomatopées|The Platters;The Drifters;Frankie Lymon & the Teenagers|Les harmonies des coins de rue.|stereo
detroittechno|Techno de Detroit|US|Detroit|-83.04,42.35|electro|1985–|TR-909 · nappes · futurisme|Juan Atkins;Derrick May;Jeff Mills|La techno est née à Detroit.|synth
chicagohouse|House de Chicago|US|Chicago|-87.62,41.89|electro|1984–|Kick 4/4 · piano · TR-808|Frankie Knuckles;Larry Heard;Marshall Jefferson|Née au Warehouse de Chicago.|dj
westcoast|Rap West Coast|US|Los Angeles|-118.24,34.0|hiphop|1986–|G-funk · synthés · basse|Dr. Dre;Snoop Dogg;Kendrick Lamar|Le G-funk et Compton.|palm
southrap|Rap du Sud|US|Atlanta|-84.39,33.75|hiphop|1992–|808 · trap · hi-hats|OutKast;T.I.;Future|Atlanta, capitale du rap moderne.|hands
newjack|New jack swing|US|New York|-73.95,40.78|soul|1987–1995|Swing beat · voix R&B|Guy;Bobby Brown;TLC|Le R&B rencontre le hip-hop.|disco
grunge|Grunge|US|Seattle|-122.33,47.61|rock|1988–1996|Fuzz · calme/fort|Nirvana;Soundgarden;Pearl Jam|Le son Sub Pop de Seattle.|amp
nypunk|Punk new-yorkais|US|New York (CBGB)|-73.99,40.72|rock|1974–1980|Énergie brute · art|Ramones;Television;Talking Heads|La scène du CBGB.|smoky
dchc|Hardcore de Washington|US|Washington|-77.02,38.91|rock|1980–|Vitesse · éthique DIY|Minor Threat;Bad Brains;Fugazi|Dischord Records et le straight edge.|concert
sfpsych|Psychédélisme de San Francisco|US|San Francisco|-122.42,37.77|rock|1965–1970|Jams · fuzz · light shows|Grateful Dead;Jefferson Airplane;Santana|Le Summer of Love.|psych
surf|Surf rock|US|Huntington Beach|-118.0,33.66|rock|1961–1966|Réverb à ressort · trémolo|Dick Dale;The Ventures;The Beach Boys|La vague californienne.|palm
yacht|Yacht rock|US|Los Angeles|-118.4,34.0|pop|1976–1984|Fender Rhodes · harmonies · studio|Steely Dan;Michael McDonald;Toto|Le soft rock léché de Los Angeles.|hifi
rockabilly|Rockabilly|US|Memphis|-90.03,35.14|rock|1954–1960|Contrebasse slap · guitare twang|Elvis Presley;Carl Perkins;Jerry Lee Lewis|Le rock'n'roll des studios Sun.|guitarman
country|Country|US|Nashville|-86.78,36.16|roots|1920–|Pedal steel · fiddle · récit|Johnny Cash;Dolly Parton;Hank Williams|Les histoires du Sud, depuis Nashville.|cowboy
bluegrass|Bluegrass|US|Kentucky|-84.5,38.0|roots|1945–|Banjo · mandoline · harmonies|Bill Monroe;Flatt & Scruggs;Alison Krauss|Le folk virtuose des Appalaches.|acoustic
cajun|Cajun & zydeco|US|Lafayette|-92.02,30.22|roots|—|Accordéon · fiddle · frottoir|Clifton Chenier;Boozoo Chavis;BeauSoleil|Le français de Louisiane en musique.|elder
tejano|Tejano|US|San Antonio|-98.49,29.42|latin|1950–|Accordéon · bajo sexto · cumbia|Selena;Flaco Jiménez;Little Joe|La musique des Texans d'origine mexicaine.|saxmx
salsa|Salsa|US|New York (Fania)|-73.94,40.79|latin|1967–|Clave · cuivres · piano montuno|Héctor Lavoe;Willie Colón;Celia Cruz|Fania Records et le Spanish Harlem.|brass
slackkey|Slack-key hawaïen|US|Honolulu|-157.86,21.31|roots|—|Guitare open tuning · ukulélé|Gabby Pahinui;Israel Kamakawiwoʻole;Keola Beamer|Les guitares accordées d'Hawaï.|palm
canfolk|Folk canadien|CA|Toronto|-79.38,43.65|roots|1960–|Guitare acoustique · songwriting|Joni Mitchell;Neil Young;Gordon Lightfoot|Les auteurs-compositeurs canadiens.|acoustic
quebec|Chanson québécoise|CA|Montréal|-73.57,45.5|pop|1960–|Chansonniers · folk · rock|Félix Leclerc;Robert Charlebois;Harmonium|La chanson francophone d'Amérique.|guitarman
toronto|Son de Toronto|CA|Toronto|-79.4,43.66|hiphop|2010–|R&B sombre · basses|The Weeknd;Drake;PartyNextDoor|Le R&B nocturne de Toronto.|bluestage
inuit|Chant de gorge inuit|CA|Iqaluit|-68.52,63.75|roots|—|Katajjaq · souffle · duo|Tanya Tagaq;Elisapie;The Jerry Cans|Le katajjaq, jeu vocal inuit.|framedrum
mariachi|Mariachi|MX|Guadalajara|-103.35,20.67|latin|1900–|Trompettes · vihuela · violons|Vicente Fernández;Mariachi Vargas de Tecalitlán;Lola Beltrán|L'emblème musical du Jalisco.|brass
norteno|Norteño|MX|Monterrey|-100.31,25.67|latin|1920–|Accordéon · bajo sexto · polka|Los Tigres del Norte;Ramón Ayala;Los Alegres de Terán|L'accordéon du nord du Mexique.|saxmx
bolero|Boléro mexicain|MX|Mexico|-99.13,19.43|latin|1940–|Trio de guitares · requinto|Trío Los Panchos;Agustín Lara;Javier Solís|La ballade romantique des trios.|guitarman
jarocho|Son jarocho|MX|Veracruz|-96.13,19.17|roots|—|Jarana · harpe · zapateado|Son de Madera;Los Cojolites;Graciana Silva|La musique des fandangos de Veracruz.|acoustic
punta|Punta garifuna|BZ|Dangriga|-88.22,16.97|latin|1980–|Tambours garifuna · voix|Andy Palacio;Pen Cayetano;Aurelio Martínez|La culture garifuna de la côte caraïbe.|drums
nicaragua|Chanson nicaraguayenne|NI|Managua|-86.25,12.13|roots|1970–|Guitare · marimba · engagement|Carlos Mejía Godoy;Luis Enrique Mejía Godoy;Katia Cardenal|Les chansons de la révolution sandiniste.|acoustic
panama|Reggae en español|PA|Panama|-79.52,8.98|latin|1985–|Dancehall · espagnol|El General;Nando Boom;Renato|L'ancêtre panaméen du reggaeton.|crowd
son|Son cubain|CU|Santiago de Cuba|-75.82,20.02|latin|1900–|Tres · clave · bongo|Trío Matamoros;Compay Segundo;Arsenio Rodríguez|La racine de la salsa.|guitarman
mambo|Mambo & cha-cha-cha|CU|La Havane|-82.37,23.13|latin|1940–|Grand orchestre · cuivres · piano montuno|Pérez Prado;Benny Moré;Orquesta Aragón|Les orchestres de La Havane.|brass
afrocuban|Jazz afro-cubain|CU|La Havane|-82.36,23.12|jazz|1947–|Clave · congas · harmonies bop|Irakere;Chucho Valdés;Machito|Le jazz rencontre les tambours cubains.|drums2
rumbacuba|Rumba cubaine|CU|Matanzas|-81.58,23.04|afro|—|Tambours · claves · chant|Los Muñequitos de Matanzas;Los Papines;Yoruba Andabo|Rumba de rue, guaguancó et columbia.|drums
ska|Ska|JM|Kingston|-76.8,18.01|roots|1959–1966|Contretemps · cuivres · shuffle|The Skatalites;Prince Buster;Desmond Dekker|La Jamaïque de l'indépendance.|brass
rocksteady|Rocksteady|JM|Kingston|-76.78,18.0|soul|1966–1968|Tempo ralenti · harmonies vocales|Alton Ellis;The Paragons;Ken Boothe|La pause soul entre ska et reggae.|stereo
dancehall|Dancehall|JM|Kingston|-76.77,18.02|hiphop|1980–|Riddims numériques · toasting|Yellowman;Shabba Ranks;Vybz Kartel|Le sound system devient numérique.|crowd
kompa|Kompa|HT|Port-au-Prince|-72.34,18.54|latin|1955–|Guitare · cuivres · tambour|Tabou Combo;Nemours Jean-Baptiste;T-Vice|La danse nationale d'Haïti.|brass
rasin|Mizik rasin|HT|Port-au-Prince|-72.32,18.53|roots|1987–|Tambours vodou · rock|Boukman Eksperyans;Boukan Ginen;RAM|Le vodou électrifié.|drums
merengue|Merengue|DO|Saint-Domingue|-69.93,18.48|latin|1930–|Tambora · güira · accordéon|Johnny Ventura;Wilfrido Vargas;Juan Luis Guerra|Le rythme national dominicain.|brass
bachata|Bachata|DO|Santiago de los Caballeros|-70.7,19.45|latin|1960–|Guitare requinto · romance|Aventura;Romeo Santos;Antony Santos|La guitare des quartiers populaires.|guitarman
reggaeton|Reggaeton|PR|San Juan|-66.1,18.47|latin|1995–|Dembow · 808 · flow|Daddy Yankee;Tego Calderón;Bad Bunny|Le perreo de San Juan.|hands
calypso|Calypso|TT|Port of Spain|-61.51,10.66|latin|1900–|Steelpan · commentaire social|Mighty Sparrow;Lord Kitchener;Calypso Rose|Le carnaval de Trinidad.|palm
soca|Soca|TT|Port of Spain|-61.5,10.65|latin|1975–|Calypso accéléré · synthés|Lord Shorty;Machel Montano;Destra Garcia|L'âme du calypso, en plus vite.|confetti
cumbia|Cumbia & Caraïbes|CO|Barranquilla|-74.8,10.96|roots|1960–|Accordéon · gaita · guacharaca|Lucho Bermúdez;Andrés Landero;Totó la Momposina|La côte caraïbe colombienne.|drums2
champeta|Champeta|CO|Carthagène|-75.51,10.39|afro|1980–|Guitares soukous · sound system picó|Charles King;Mr. Black;Viviano Torres|L'Afrique dans les picós de Carthagène.|crowd
vallenato|Vallenato|CO|Valledupar|-73.25,10.46|latin|1940–|Accordéon · caja · guacharaca|Alejo Durán;Diomedes Díaz;Carlos Vives|Les chroniques chantées de la Guajira.|saxmx
salsacali|Salsa colombienne|CO|Cali|-76.53,3.45|latin|1970–|Salsa rapide · cuivres|Grupo Niche;Joe Arroyo;Fruko y sus Tesos|Cali, capitale mondiale de la salsa.|brass
joropo|Joropo|VE|San Fernando de Apure|-67.47,7.89|roots|—|Harpe llanera · cuatro · maracas|Simón Díaz;Reynaldo Armas;Cecilia Todd|La musique des plaines du Venezuela.|acoustic
pasillo|Pasillo|EC|Quito|-78.47,-0.18|roots|—|Guitare · requinto · valse lente|Julio Jaramillo;Carlota Jaramillo;Hermanos Miño Naranjo|La valse mélancolique des Andes.|guitarman
chicha|Chicha|PE|Lima|-77.04,-12.05|latin|1965–|Guitares psychés · cumbia andine|Los Destellos;Los Mirlos;Juaneco y su Combo|La cumbia psychédélique péruvienne.|psych
afroperu|Musique afro-péruvienne|PE|Chincha|-76.13,-13.42|afro|1950–|Cajón · guitare · festejo|Susana Baca;Chabuca Granda;Perú Negro|Le cajón et les rythmes de la côte.|drums
andean|Musique andine|BO|La Paz|-68.15,-16.5|roots|—|Charango · quena · zampoña|Los Kjarkas;Savia Andina;Ernesto Cavour|Les flûtes et charangos de l'Altiplano.|elder
nuevacancion|Nueva canción|CL|Santiago|-70.65,-33.45|roots|1965–1973|Guitare · quena · engagement|Víctor Jara;Violeta Parra;Inti-Illimani|La chanson engagée avant 1973.|acoustic
argentina|Tango & rock argentin|AR|Buenos Aires|-58.38,-34.6|rock|1960–2000|Bandonéon · guitares · poésie|Astor Piazzolla;Charly García;Luis Alberto Spinetta|Du nuevo tango au rock nacional.|elder
folkarg|Folklore argentin|AR|Tucumán|-65.2,-26.82|roots|1940–|Bombo legüero · guitare · zamba|Mercedes Sosa;Atahualpa Yupanqui;Los Chalchaleros|Les zambas et chacareras du nord.|acoustic
rockarg|Rock nacional|AR|Buenos Aires|-58.42,-34.61|rock|1967–|Guitares · poésie · stades|Soda Stereo;Sui Generis;Los Redondos|Le rock chanté en espagnol.|concert
candombe|Candombe|UY|Montevideo|-56.16,-34.9|afro|—|Tambores chico, repique, piano|Rubén Rada;Jaime Roos;Eduardo Mateo|Les tambours afro-uruguayens.|drums
guarania|Guarania|PY|Asunción|-57.58,-25.28|roots|1925–|Harpe paraguayenne · tempo lent|Luis Alberto del Paraná;Los Paraguayos;Berta Rojas|La mélancolie de la harpe paraguayenne.|acoustic
tropicalia|Tropicália & samba-funk|BR|Salvador|-38.5,-12.97|soul|1967–1978|Psychédélisme · samba · fuzz|Caetano Veloso;Gilberto Gil;Os Mutantes|La révolution tropicaliste.|psych
samba|Samba|BR|Rio de Janeiro|-43.18,-22.91|latin|1917–|Surdo · cavaquinho · pandeiro|Cartola;Clara Nunes;Martinho da Vila|Le cœur du carnaval de Rio.|drums2
choro|Choro|BR|Rio de Janeiro|-43.19,-22.92|jazz|1870–|Flûte · cavaquinho · bandolim|Pixinguinha;Jacob do Bandolim;Waldir Azevedo|Le premier genre urbain du Brésil.|acoustic
forro|Forró|BR|Caruaru|-35.98,-8.28|roots|1940–|Accordéon · zabumba · triangle|Luiz Gonzaga;Jackson do Pandeiro;Dominguinhos|La fête du Nordeste.|elder
funkcarioca|Funk carioca|BR|Rio de Janeiro (favelas)|-43.25,-22.95|hiphop|1989–|Tamborzão · Volt Mix · MC|DJ Marlboro;MC Marcinho;Anitta|Les bailes des favelas.|hands
axe|Axé|BR|Salvador|-38.51,-12.98|latin|1985–|Samba-reggae · trio elétrico|Olodum;Daniela Mercury;Ivete Sangalo|Le carnaval de Bahia.|drums
mangue|Manguebeat|BR|Recife|-34.88,-8.05|rock|1991–|Maracatu · hip-hop · guitares|Chico Science & Nação Zumbi;Mundo Livre S/A;Mestre Ambrósio|Recife plante une antenne dans la mangrove.|drums2
sambasoul|Samba-soul|BR|Rio de Janeiro|-43.21,-22.96|soul|1969–1980|Funk · samba · cuivres|Jorge Ben;Tim Maia;Cassiano|La soul brésilienne.|band
afrobeats|Afrobeats|NG|Lagos|3.4,6.45|pop|2008–|Dancehall · highlife · 808|Burna Boy;Wizkid;Davido|La pop africaine qui remplit les stades.|confetti
juju|Jùjú|NG|Lagos|3.36,6.46|afro|1950–|Talking drum · guitares hawaïennes|King Sunny Adé;Ebenezer Obey;I.K. Dairo|La musique de fête yoruba.|drums
fuji|Fuji|NG|Ibadan|3.9,7.38|afro|1965–|Percussions · chant islamique yoruba|Sikiru Ayinde Barrister;Ayinla Kollington;K1 De Ultimate|Né des chants du ramadan.|framedrum
highlife|Highlife|GH|Accra|-0.19,5.6|afro|1920–|Guitares · cuivres · syncopes|E.T. Mensah;Ebo Taylor;Pat Thomas|La musique des bals d'Accra.|brass
hiplife|Hiplife|GH|Accra|-0.2,5.62|hiphop|1994–|Rap en twi · highlife|Reggie Rockstone;Sarkodie;Obrafour|Le highlife rencontre le rap.|crowd
mbalax|Mbalax|SN|Dakar|-17.45,14.69|afro|1970–|Sabar · tama · guitares|Youssou N'Dour;Omar Pene;Thione Seck|Les tambours sabar de Dakar.|drums
baobab|Rumba afro-cubaine de Dakar|SN|Dakar|-17.44,14.7|latin|1970–|Guitares · cuivres · son cubain|Orchestra Baobab;Star Band de Dakar;Xalam|Le son cubain revenu en Afrique.|brass
mali|Mali : blues du désert|ML|Bamako|-8,12.64|roots|1960–|Kora · ngoni · guitare touarègue|Ali Farka Touré;Toumani Diabaté;Tinariwen|Des griots mandingues au blues du Sahara.|silhouette
wassoulou|Wassoulou|ML|Bougouni|-7.48,11.42|afro|1980–|Kamalengoni · voix féminines|Oumou Sangaré;Nahawa Doumbia;Coumba Sidibé|Les chanteuses du sud du Mali.|framedrum
guinea|Orchestres guinéens|GN|Conakry|-13.68,9.64|afro|1960–|Guitares · cuivres · balafon|Bembeya Jazz National;Mory Kanté;Sona Diabaté|Les orchestres nationaux de Sékou Touré.|band
coupedecale|Coupé-décalé & zouglou|CI|Abidjan|-4.03,5.36|afro|1990–|Percussions électro · animation|DJ Arafat;Magic System;Douk Saga|La fête permanente d'Abidjan.|crowd
burkina|Orchestres voltaïques|BF|Ouagadougou|-1.53,12.37|afro|1960–|Guitares · cuivres|Volta Jazz;Amadou Balaké;Victor Démé|L'âge d'or de Ouagadougou.|band
tuareg|Guitare touarègue|NE|Agadez|7.99,16.97|afro|2000–|Guitare électrique · assouf|Bombino;Mdou Moctar;Group Inerane|Le blues des nomades d'Agadez.|silhouette
benin|Vodun funk|BJ|Cotonou|2.42,6.37|afro|1965–|Rythmes vodun · cuivres · funk|Orchestre Poly-Rythmo de Cotonou;Angélique Kidjo;Gnonnas Pedro|Le funk béninois.|brass
togo|Pop togolaise|TG|Lomé|1.23,6.13|afro|1970–|Guitares · voix|Bella Bellow;King Mensah;Jimi Hope|Bella Bellow, voix du Togo.|stage
makossa|Makossa|CM|Douala|9.7,4.05|afro|1960–|Basse chantante · guitares|Manu Dibango;Moni Bilé;Petit-Pays|Le groove de Douala.|sax2
bikutsi|Bikutsi|CM|Yaoundé|11.52,3.87|afro|1950–|Balafon · guitare · 6/8|Les Têtes Brûlées;Anne-Marie Nzié;K-Tino|La transe des Beti.|framedrum
gabon|Musique gabonaise|GA|Libreville|9.45,0.39|afro|1970–|Guitares · harpe ngombi|Pierre Akendengué;Patience Dabany;Oliver N'Goma|De la harpe ngombi à la rumba.|acoustic
rumbacongo|Rumba congolaise|CD|Kinshasa|15.31,-4.32|afro|1950–|Guitares sebene · voix|Franco & le TPOK Jazz;Tabu Ley Rochereau;Papa Wemba|La rumba de Kinshasa, patrimoine de l'Unesco.|band
congotronics|Congotronics|CD|Kinshasa|15.33,-4.33|afro|2004–|Likembé saturé · percussions|Konono Nº1;Kasai Allstars;Mbongwana Star|Les sanzas électrifiées de Kinshasa.|drums
brazza|Rumba de Brazzaville|CG|Brazzaville|15.28,-4.27|afro|1959–|Guitares · cuivres|Les Bantous de la Capitale;Extra Musica;Franklin Boukaka|L'autre rive du fleuve.|band
semba|Semba|AO|Luanda|13.23,-8.84|afro|1950–|Guitares · percussions|Bonga;Paulo Flores;Elias Dya Kimuezo|L'ancêtre de la samba et de la kizomba.|guitarman
kuduro|Kuduro|AO|Luanda|13.25,-8.83|electro|1996–|Beats rapides · danse acrobatique|Buraka Som Sistema;Os Lambas;Sebem|La rave de Luanda.|crowd
kwaito|Kwaito|ZA|Soweto|27.86,-26.27|electro|1993–|House ralentie · voix scandées|Arthur Mafokate;Mandoza;Bongo Maffin|La bande-son de la fin de l'apartheid.|mixer
amapiano|Amapiano|ZA|Pretoria|28.19,-25.75|electro|2015–|Log drum · piano · 112 BPM|Kabza De Small;DJ Maphorisa;Focalistic|La house des townships de Gauteng.|dj
gqom|Gqom|ZA|Durban|31.03,-29.86|electro|2012–|Kicks bruts · basses · sans mélodie|DJ Lag;Distruction Boyz;Babes Wodumo|L'électro brute de Durban.|bluestage
sajazz|Jazz sud-africain|ZA|Johannesburg|28.05,-26.2|jazz|1950–|Marabi · cuivres · mbaqanga|Hugh Masekela;Abdullah Ibrahim;Miriam Makeba|Le jazz contre l'apartheid.|trumpet
mbaqanga|Mbaqanga|ZA|Johannesburg|28.03,-26.21|afro|1960–|Basse bondissante · voix graves|Mahlathini and the Mahotella Queens;Soul Brothers;West Nkosi|Le jive des townships.|band
chimurenga|Chimurenga|ZW|Harare|31.05,-17.83|afro|1970–|Mbira · guitares|Thomas Mapfumo;Oliver Mtukudzi;Stella Chiweshe|La mbira électrifiée de la libération.|acoustic
zamrock|Zamrock|ZM|Lusaka|28.28,-15.42|rock|1972–1980|Fuzz · psyché|WITCH;Amanaz;Paul Ngozi|Le rock psyché zambien.|psych
marrabenta|Marrabenta|MZ|Maputo|32.58,-25.97|afro|1950–|Guitares · danse|Fany Mpfumo;Orchestra Marrabenta Star;Wazimbo|La danse de Maputo.|guitarman
salegy|Salegy|MG|Mahajanga|46.32,-15.72|afro|1970–|Accordéon · guitares · 6/8|Jaojoby;Rossy;Tarika|Le rythme effréné de Madagascar.|acoustic
sega|Séga|MU|Port-Louis|57.5,-20.16|roots|—|Ravanne · triangle · maravanne|Ti Frère;Kaya;Serge Lebrasse|La danse des esclaves de l'océan Indien.|palm
benga|Benga & pop kényane|KE|Nairobi|36.82,-1.29|afro|1960–|Guitares rapides · basse|D.O. Misiani;Them Mushrooms;Sauti Sol|Les guitares luo de Nairobi.|guitarman
taarab|Taarab|TZ|Zanzibar|39.2,-6.16|art|1900–|Qanun · oud · orchestre|Siti binti Saad;Bi Kidude;Culture Musical Club|L'orchestre swahili de Zanzibar.|orchestra
bongoflava|Bongo Flava|TZ|Dar es Salaam|39.28,-6.79|pop|1995–|R&B · hip-hop · swahili|Diamond Platnumz;Ali Kiba;Lady Jaydee|La pop swahilie.|confetti
kampala|Scène de Kampala|UG|Kampala|32.58,0.35|electro|2015–|Percussions acholi · électro|Nihiloxica;Otim Alpha;Eddy Kenzo|Le label Nyege Nyege et l'électro est-africaine.|bluestage
burundi|Tambours du Burundi|BI|Gitega|29.92,-3.43|afro|—|Grands tambours · chorégraphie|The Royal Drummers of Burundi;Khadja Nin;Kidum|Les tambours sacrés du royaume.|drums
somalia|Pop somalienne|SO|Mogadiscio|45.34,2.04|pop|1970–|Funk · oud · claviers|Iftin Band;Dur-Dur Band;Maryam Mursal|Le funk de Mogadiscio.|stereo
sudan|Pop soudanaise|SD|Khartoum|32.53,15.59|afro|1940–|Oud · pentatonique · cuivres|Mohammed Wardi;Abdel Gadir Salim;Sharhabil Ahmed|Le groove pentatonique de Khartoum.|framedrum
gnawa|Gnawa|MA|Essaouira|-9.77,31.51|art|—|Guembri · qraqeb · transe|Mahmoud Guinia;Hamid El Kasri;Majid Bekkas|La transe des confréries.|framedrum
ghiwane|Folk marocain engagé|MA|Casablanca|-7.59,33.57|roots|1970–|Banjo · bendir · voix|Nass El Ghiwane;Jil Jilala;Lemchaheb|Les Rolling Stones de l'Afrique.|framedrum
rai|Raï|DZ|Oran|-0.63,35.7|pop|1930–|Derbouka · synthé · voix|Cheikha Rimitti;Khaled;Cheb Hasni|Le blues d'Oran.|stage
chaabi|Chaâbi algérois|DZ|Alger|3.06,36.75|roots|1920–|Mandole · banjo · derbouka|El Hadj M'Hamed El Anka;Dahmane El Harrachi;Amar Ezzahi|La chanson populaire de la Casbah.|elder
kabyle|Chanson kabyle|DZ|Tizi Ouzou|4.05,36.71|roots|1970–|Guitare · mandole · poésie|Idir;Lounès Matoub;Aït Menguellet|La poésie berbère chantée.|acoustic
oudtn|Oud tunisien|TN|Tunis|10.18,36.81|art|—|Oud · nay · malouf|Anouar Brahem;Dhafer Youssef;Lotfi Bouchnak|Du malouf au jazz modal.|framedrum
libya|Pop libyenne|LY|Tripoli|13.19,32.89|pop|1970–|Synthés · percussions|Ahmed Fakroun;Najib Alhoush;Mohamed Hassan|La pop libyenne des années 80.|synth
mauritania|Griots maures|MR|Nouakchott|-15.98,18.08|roots|—|Ardine · tidinit · voix|Dimi Mint Abba;Noura Mint Seymali;Malouma|Les griots du désert mauritanien.|silhouette
morna|Morna|CV|Mindelo|-24.99,16.89|roots|1900–|Cavaquinho · saudade|Cesária Évora;Bana;Mayra Andrade|Le blues créole du Cap-Vert.|guitarman
kora|Kora de Gambie|GM|Banjul|-16.58,13.45|roots|—|Kora · voix de griot|Foday Musa Suso;Jaliba Kuyateh;Sona Jobarteh|La harpe-luth mandingue.|acoustic
gumbe|Gumbé|GW|Bissau|-15.6,11.86|afro|1970–|Percussions · guitares|Super Mama Djombo;Nino Galissa;Manecas Costa|Le son de la Guinée-Bissau.|drums
palmwine|Palm-wine|SL|Freetown|-13.23,8.48|afro|1920–|Guitare · douceur|S.E. Rogie;Bai Kamara Jr.;Sierra Leone's Refugee All Stars|La guitare des bars de Freetown.|guitarman
aboriginal|Polyphonies aborigènes|AU|Yirrkala|136.89,-12.2|roots|—|Didgeridoo · bilma · chant|Yothu Yindi;Geoffrey Gurrumul Yunupingu;Archie Roach|Les chants de la Terre d'Arnhem.|silhouette
outback|Rock australien|AU|Melbourne|144.96,-37.81|rock|1974–|Guitares · pub rock|AC/DC;The Birthday Party;Nick Cave & the Bad Seeds|Du pub rock à la scène de Melbourne.|pub
ozpsych|Psyché australien|AU|Perth|115.86,-31.95|rock|2008–|Synthés · fuzz · phasing|Tame Impala;King Gizzard & the Lizard Wizard;Pond|La nouvelle vague psyché.|psych
dunedin|Dunedin sound|NZ|Dunedin|170.5,-45.87|rock|1981–|Guitares jangle · lo-fi|The Clean;The Chills;The Verlaines|Flying Nun Records.|concert
maori|Pop māori|NZ|Auckland|174.76,-36.85|pop|1980–|Haka · reggae · pop|Moana and the Moahunters;Upper Hutt Posse;Stan Walker|La culture māori sur les ondes.|palm
jpop|J-Pop|JP|Tokyo|139.71,35.66|pop|1990–|Refrains · production brillante · télé|Hikaru Utada;Mr.Children;Namie Amuro|La pop japonaise des classements Oricon.|tokyo2
jfusion|J-Fusion|JP|Tokyo|139.74,35.7|jazz|1975–1990|Synthés · basse slap · virtuosité|Casiopea;T-Square;Masayoshi Takanaka|Le jazz-fusion japonais, lumineux et virtuose.|synth
jrockmain|J-Rock|JP|Tokyo|139.65,35.7|rock|1985–|Guitares · hymnes · énergie|Number Girl;Asian Kung-Fu Generation;The Blue Hearts|Le rock japonais des salles live de Shimokitazawa.|amp
visualkei|Visual kei|JP|Tokyo|139.68,35.69|rock|1988–|Maquillage · métal · théâtre|X Japan;Luna Sea;Dir En Grey|Un rock glam, théâtral et sombre.|smoky
anisong|Anisong|JP|Tokyo|139.77,35.69|pop|1970–|Génériques · orchestre · voix héroïques|Yoko Kanno;LiSA;Aimer|Les génériques d'anime devenus un genre.|confetti
vgmjp|Musique de jeu vidéo japonaise|JP|Kyoto|135.76,35.0|electro|1985–|Puces sonores · thèmes · orchestre|Koji Kondo;Nobuo Uematsu;Yuzo Koshiro|Des puces 8 bits aux grands orchestres.|midi
tsugaru|Tsugaru-jamisen|JP|Aomori|140.74,40.82|roots|—|Shamisen percussif · improvisation|Takahashi Chikuzan;Yoshida Brothers;Agatsuma|Le shamisen virtuose du nord du Japon.|acoustic
jhiphop|Hip-hop japonais|JP|Tokyo|139.7,35.64|hiphop|1990–|Samples jazz · flow nippon|Nujabes;Rhymester;King Giddra|De King Giddra au hip-hop jazzy de Nujabes.|turntable
khiphop|Hip-hop coréen|KR|Séoul|126.92,37.55|hiphop|1997–|Trap · boom bap · coréen|Epik High;Dynamic Duo;Zico|Le rap de Hongdae.|djbw
krnb|K-R&B|KR|Séoul|126.93,37.56|soul|2010–|Voix feutrées · production minimaliste|Dean;Crush;Heize|Le R&B nocturne de Séoul.|hifi
pansori|Pansori|KR|Jeonju|127.15,35.82|roots|—|Voix narrative · tambour buk|Ahn Sook-sun;Leenalchi;Park Dong-jin|Opéra chanté par une seule voix.|framedrum
cantorock|Rock cantonais|HK|Hong Kong|114.18,22.32|rock|1983–|Guitares · ballades rock|Beyond;Tat Ming Pair;Tai Chi|Beyond, l'hymne d'une génération.|eguitar
chineseclassic|Musique chinoise traditionnelle|CN|Pékin|116.38,39.92|art|—|Pipa · erhu · guzheng|Wu Man;Abing;Liu Fang|Les grands solistes des instruments chinois.|lantern
hokkien|Pop taïwanaise en hokkien|TW|Tainan|120.21,22.99|pop|1960–|Ballades · enka · rock|Jody Chiang;Wu Bai;Chen Ming-chang|La pop chantée en taïwanais.|alley
vpop|V-Pop|VN|Hanoï|105.85,21.03|pop|2000–|Pop · R&B · rap|Mỹ Tâm;Sơn Tùng M-TP;Đen Vâu|La pop vietnamienne actuelle.|confetti
indopop|Pop indonésienne|ID|Jakarta|106.83,-6.18|pop|1970–|Ballades · rock · orchestre|Koes Plus;Chrisye;Dewa 19|Des Beatles indonésiens à Dewa 19.|stage
jaipong|Jaipongan|ID|Bandung|107.61,-6.91|roots|1970–|Kendang · rebab · gamelan sundanais|Gugum Gumbira;Jugala Orchestra;Detty Kurnia|La danse sundanaise de Bandung.|framedrum
pinoyhiphop|Hip-hop philippin|PH|Manille|121.0,14.58|hiphop|1990–|Rap en tagalog · boom bap|Francis M;Gloc-9;Andrew E.|Le rap en tagalog.|djbw
indianindie|Indie indien|IN|Bangalore|77.59,12.97|rock|2010–|Guitares · folk · anglais/hindi|Prateek Kuhad;Peter Cat Recording Co.;The Local Train|La scène indépendante des grandes villes indiennes.|acoustic
punjabipop|Pop pendjabie|IN|Chandigarh|76.78,30.73|pop|2000–|Dhol · trap · voix|Diljit Dosanjh;Sidhu Moose Wala;AP Dhillon|Le bhangra devenu pop mondiale.|hands
ghazal|Ghazal|IN|Lucknow|80.95,26.85|art|—|Harmonium · tabla · poésie ourdoue|Begum Akhtar;Jagjit Singh;Mehdi Hassan|La poésie amoureuse chantée.|elder
kollywood|Kollywood|IN|Chennai|80.25,13.05|pop|1970–|Orchestre · percussions · synthés|Ilaiyaraaja;A.R. Rahman;Anirudh Ravichander|Les bandes originales du cinéma tamoul.|crowd
rabindra|Rabindra Sangeet|IN|Calcutta|88.36,22.57|art|1900–|Harmonium · poésie de Tagore|Hemanta Mukherjee;Debabrata Biswas;Kanika Banerjee|Les chansons de Rabindranath Tagore.|violin
shaabieg|Chaabi égyptien|EG|Le Caire|31.23,30.05|pop|1970–|Accordéon · darbouka · humour|Ahmed Adaweyah;Hakim;Shaaban Abdel Rahim|La musique populaire des ruelles du Caire.|stage
egpop|Pop égyptienne|EG|Alexandrie|29.92,31.2|pop|1985–|Guitares · percussions · refrains|Amr Diab;Mohamed Mounir;Hamaki|La pop arabe la plus écoutée.|confetti
lebindie|Indie libanais|LB|Beyrouth|35.51,33.9|rock|1998–|Électro · rock · arabe|Mashrou' Leila;Soapkills;Yasmine Hamdan|La scène alternative de Beyrouth.|smoky
arabpop|Pop arabe libanaise|LB|Beyrouth|35.48,33.88|pop|1995–|Orchestre · dabké · clips|Nancy Ajram;Elissa;Haifa Wehbe|Les stars de la pop arabe.|confetti
israrock|Rock israélien|IL|Tel Aviv|34.79,32.07|rock|1970–|Guitares · hébreu|Arik Einstein;Kaveret;Mashina|Les pionniers du rock en hébreu.|eguitar
iranrap|Rap persan|IR|Téhéran|51.4,35.7|hiphop|2000–|Rap persan · underground|Hichkas;Yas;Zedbazi|Le rap clandestin de Téhéran.|djbw
kurdish|Musique kurde|IQ|Erbil|44.01,36.19|roots|—|Tembûr · daf · voix|Şivan Perwer;Ciwan Haco;Aynur Doğan|Les chants du Kurdistan.|framedrum
turkrap|Rap turc|TR|Istanbul|29.0,41.06|hiphop|1995–|Trap · samples anatoliens|Ceza;Sagopa Kajmer;Ezhel|Le rap d'Istanbul.|djbw
turku|Türkü|TR|Kırşehir|34.16,39.15|roots|—|Bağlama · voix · poésie aşık|Aşık Veysel;Neşet Ertaş;Musa Eroğlu|Les chants populaires d'Anatolie.|acoustic
varfr|Variété française|FR|Paris|2.34,48.87|pop|1960–|Orchestre · refrains · télé|Johnny Hallyday;Michel Sardou;Claude François|Les idoles des samedis soir télé.|stage
frpop|Pop française|FR|Paris|2.31,48.86|pop|2000–|Synthés · chanson · élégance|Phoenix;Christine and the Queens;Clara Luciani|La pop française qui s'exporte.|confetti
jazzparis|Jazz parisien|FR|Paris|2.34,48.85|jazz|1950–|Caves · bop · cinéma|Barney Wilen;Martial Solal;Michel Legrand|Saint-Germain-des-Prés et ses caves.|jazzroom
bretagne|Musique bretonne|FR|Lorient|-3.37,47.75|roots|—|Bombarde · biniou · fest-noz|Alan Stivell;Tri Yann;Denez Prigent|Le renouveau celtique breton.|elder
corse|Polyphonie corse|FR|Bastia|9.45,42.7|roots|—|Paghjella · voix d'hommes|A Filetta;I Muvrini;Canta u Populu Corsu|Le chant polyphonique corse.|elder
synthwavefr|Synthwave française|FR|Paris|2.38,48.83|electro|2005–|Synthés 80s · basse pulsée · néon|Kavinsky;Carpenter Brut;Perturbator|La nostalgie des années 80, vue de Paris.|synth
belgianscene|Scène belge|BE|Bruxelles|4.35,50.85|pop|2010–|Rap · pop · électro|Stromae;Angèle;Damso|Bruxelles, nouveau centre de la pop francophone.|confetti
ebm|EBM|BE|Bruxelles|4.37,50.84|electro|1981–|Séquences · voix martiales|Front 242;Nitzer Ebb;DAF|L'Electronic Body Music.|bluestage
nederpop|Nederpop|NL|La Haye|4.3,52.08|rock|1965–|Beat · rock · néerlandais|Golden Earring;Shocking Blue;Doe Maar|Le beat néerlandais.|concert
merseybeat|Merseybeat|UK|Liverpool|-2.98,53.41|rock|1960–1966|Harmonies · guitares · Cavern Club|The Beatles;Gerry and the Pacemakers;The Searchers|Le beat de Liverpool.|stereo
acidjazz|Acid jazz|UK|Londres|-0.13,51.53|jazz|1987–|Groove · Hammond · funk|Jamiroquai;The Brand New Heavies;Incognito|Le jazz-funk des clubs londoniens.|sax2
madchester|Madchester|UK|Manchester|-2.23,53.48|rock|1988–1992|Baggy · grooves · psyché|The Stone Roses;Happy Mondays;Inspiral Carpets|Le rock dansant de l'Haçienda.|crowd
loversrock|Lovers rock|UK|Londres|-0.1,51.46|soul|1975–|Reggae doux · voix soul|Janet Kay;Carroll Thompson;Dennis Bovell|Le reggae romantique du sud de Londres.|stereo
ukdrill|Drill britannique|UK|Londres|-0.11,51.47|hiphop|2014–|808 glissés · hi-hats · ombre|Headie One;Digga D;Loski|La drill transformée à Brixton.|hands
ukjazz|Nouveau jazz londonien|UK|Londres|-0.07,51.54|jazz|2015–|Afro · grime · cuivres|Ezra Collective;Sons of Kemet;Nubya Garcia|La génération jazz de Londres.|trumpet
ukambient|Ambient britannique|UK|Londres|-0.15,51.53|electro|1978–|Nappes · boucles · chill-out|Brian Eno;The Orb;The KLF|De Music for Airports aux chill-out rooms.|hifi
irishrock|Rock irlandais|IE|Dublin|-6.26,53.35|rock|1970–|Guitares · hymnes|U2;Thin Lizzy;The Cranberries|Le rock de Dublin.|concert
deutschrap|Rap allemand|DE|Francfort|8.66,50.12|hiphop|1991–|Boom bap · trap · allemand|Die Fantastischen Vier;Kool Savas;Haftbefehl|Le rap en allemand.|djbw
hamburg|Hamburger Schule|DE|Hambourg|9.99,53.55|rock|1990–|Guitares · textes intellos|Tocotronic;Blumfeld;Die Sterne|L'indie rock de Hambourg.|smoky
itpop|Pop italienne|IT|Rome|12.48,41.89|pop|1980–|Ballades · Sanremo|Eros Ramazzotti;Laura Pausini;Zucchero|Les tubes du festival de Sanremo.|stage
itrap|Rap italien|IT|Milan|9.18,45.47|hiphop|1990–|Boom bap · trap · italien|Articolo 31;Fabri Fibra;Club Dogo|Le rap de Milan.|djbw
italohouse|Italo house|IT|Brescia|10.21,45.54|electro|1988–1994|Piano house · voix samplées|Black Box;Gigi D'Agostino;Datura|La house aux pianos euphoriques.|dj
spanpop|Pop espagnole|ES|Madrid|-3.69,40.43|pop|1980–|Synthés · ballades|Mecano;Alejandro Sanz;Amaral|La pop madrilène.|confetti
newflamenco|Nuevo flamenco|ES|Barcelone|2.16,41.4|pop|1980–|Palmas · R&B · électro|Ketama;Pata Negra;Rosalía|Le flamenco qui croise pop et électro.|crowd
spindie|Indie espagnol|ES|Grenade|-3.6,37.18|rock|1995–|Guitares · mélancolie|Los Planetas;Vetusta Morla;Triángulo de Amor Bizarro|L'indie rock espagnol.|concert
intervencao|Chanson d'intervention|PT|Lisbonne|-9.15,38.71|roots|1964–1980|Guitare · voix · engagement|Zeca Afonso;José Mário Branco;Sérgio Godinho|Les chansons de la révolution des Œillets.|acoustic
laiko|Laïkó|GR|Thessalonique|22.94,40.64|pop|1950–|Bouzouki · voix · tavernes|Stelios Kazantzidis;Giorgos Dalaras;Haris Alexiou|La chanson populaire grecque.|elder
swejazz|Jazz suédois|SE|Stockholm|18.06,59.32|jazz|1955–|Folk suédois · piano · sax baryton|Jan Johansson;Monica Zetterlund;Lars Gullin|Le jazz qui reprend le folklore suédois.|jazzroom
swehouse|House suédoise|SE|Stockholm|18.09,59.34|electro|2005–|Progressive house · stades|Swedish House Mafia;Avicii;Eric Prydz|La house des festivals mondiaux.|confetti
russpop|Pop russe|RU|Moscou|37.6,55.76|pop|1995–|Synthés · rock · voix|t.A.T.u.;Zemfira;Monetochka|La pop russe post-soviétique.|stage
russrap|Rap russe|RU|Moscou|37.64,55.74|hiphop|1995–|Boom bap · trap · russe|Kasta;Noize MC;Oxxxymiron|Le rap russe.|djbw
bards|Chanson d'auteur russe|RU|Moscou|37.58,55.77|roots|1955–1990|Guitare sept cordes · poésie|Vladimir Vysotsky;Bulat Okudzhava;Alexander Galich|Les bardes de l'URSS.|guitarman
novival|Novi val yougoslave|RS|Belgrade|20.47,44.81|rock|1979–1990|New wave · post-punk|Idoli;Ekatarina Velika;Haustor|La new wave yougoslave.|smoky
rnbus|R&B contemporain|US|New York|-73.92,40.68|soul|1990–|Beats · voix · ballades|Mary J. Blige;Aaliyah;SZA|Le R&B de l'ère hip-hop.|disco
uspop|Pop américaine|US|Los Angeles|-118.33,34.1|pop|1980–|Refrains · production · clips|Michael Jackson;Madonna;Taylor Swift|La pop des hit-parades mondiaux.|confetti
indieus|Indie rock américain|US|New York|-73.97,40.71|rock|1985–|Guitares · lo-fi · labels indés|Pavement;Yo La Tengo;The Strokes|Le rock des labels indépendants.|concert
emo|Emo|US|Chicago|-87.66,41.92|rock|1985–|Guitares arpégées · cris · émotions|Rites of Spring;Sunny Day Real Estate;American Football|Du hardcore émotif de Washington au Midwest.|smoky
thrash|Thrash metal|US|San Francisco|-122.27,37.8|rock|1983–|Riffs rapides · double pédale|Metallica;Slayer;Megadeth|Le métal de la Bay Area.|amp
neosoul|Néo-soul|US|Philadelphie|-75.15,39.97|soul|1995–|Rhodes · groove · voix|D'Angelo;Erykah Badu;Lauryn Hill|La soul renouvelée.|hifi
hyphy|Hyphy|US|Oakland|-122.27,37.8|hiphop|2000–|Basses · tempo · fête|E-40;Mac Dre;Too $hort|Le rap fou de la Bay Area.|hands
exotica|Exotica|US|Honolulu|-157.83,21.28|jazz|1955–1965|Vibraphone · chants d'oiseaux · lounge|Martin Denny;Arthur Lyman;Les Baxter|Les îles rêvées des années 50.|palm
minimalism|Minimalisme américain|US|New York|-74.0,40.72|art|1964–|Répétition · phases · pulsation|Steve Reich;Philip Glass;Terry Riley|La musique répétitive.|orchestra
montreal|Indie de Montréal|CA|Montréal|-73.58,45.52|rock|2000–|Cordes · crescendo · collectifs|Arcade Fire;Godspeed You! Black Emperor;Grimes|Les collectifs du Mile End.|concert
banda|Banda sinaloense|MX|Mazatlán|-106.42,23.25|latin|1940–|Cuivres · tuba · tambora|Banda El Recodo;Banda MS;Julión Álvarez|L'orchestre à vent du Sinaloa.|brass
tumbados|Corridos tumbados|MX|Guadalajara|-103.39,20.66|latin|2019–|Requinto · tuba · trap|Natanael Cano;Peso Pluma;Junior H|Le corrido croisé au trap.|guitarman
rockmx|Rock mexicain|MX|Mexico|-99.16,19.42|rock|1985–|Guitares · fusion · espagnol|Café Tacvba;Caifanes;Maldita Vecindad|Le rock en tu idioma.|concert
timba|Timba|CU|La Havane|-82.38,23.14|latin|1990–|Salsa · funk · cuivres|Los Van Van;NG La Banda;Charanga Habanera|La salsa cubaine des années 90.|brass
trova|Nueva trova|CU|La Havane|-82.39,23.12|roots|1967–|Guitare · poésie|Silvio Rodríguez;Pablo Milanés;Carlos Varela|La chanson d'auteur cubaine.|acoustic
plena|Plena|PR|Ponce|-66.61,18.01|afro|1900–|Panderos · chronique chantée|Manuel Jiménez;Plena Libre;Los Pleneros de la 21|Le journal chanté de Porto Rico.|drums
dembow|Dembow|DO|Saint-Domingue|-69.9,18.47|hiphop|2005–|Rythme dembow · rap · rue|El Alfa;Chimbala;Shelow Shaq|Le dembow dominicain.|hands
mento|Mento|JM|Kingston|-76.82,18.0|roots|1940–|Banjo · rumba box · humour|The Jolly Boys;Stanley Beckford;Count Lasher|L'ancêtre rural du ska.|guitarman
mpb|MPB|BR|São Paulo|-46.63,-23.55|pop|1965–|Guitare · arrangements · poésie|Chico Buarque;Milton Nascimento;Gal Costa|La musique populaire brésilienne d'auteur.|acoustic
sertanejo|Sertanejo|BR|Goiânia|-49.25,-16.68|pop|1980–|Viola caipira · duos · ballades|Chitãozinho & Xororó;Zezé Di Camargo & Luciano;Marília Mendonça|La country brésilienne, genre le plus écouté du pays.|cowboy
pagode|Pagode|BR|Rio de Janeiro|-43.29,-22.88|latin|1980–|Banjo · tantan · repique de mão|Fundo de Quintal;Zeca Pagodinho;Exaltasamba|La samba des arrière-cours.|drums2
brrock|Rock brésilien|BR|Brasília|-47.88,-15.79|rock|1982–|Post-punk · guitares · portugais|Legião Urbana;Titãs;Os Paralamas do Sucesso|Le rock des années 80 au Brésil.|concert
clube|Clube da Esquina|BR|Belo Horizonte|-43.94,-19.92|pop|1970–|Harmonies · folk · jazz|Milton Nascimento;Lô Borges;Beto Guedes|Le collectif du Minas Gerais.|acoustic
brjazz|Jazz brésilien|BR|São Paulo|-46.65,-23.56|jazz|1970–|Fusion · percussions · claviers|Hermeto Pascoal;Egberto Gismonti;Azymuth|Le jazz brésilien instrumental.|synth
tecnobrega|Tecnobrega|BR|Belém|-48.5,-1.46|electro|2000–|Synthés · brega · sound systems|Gaby Amarantos;Banda Calypso;Gang do Eletro|La fête électronique d'Amazonie.|crowd
tango|Tango classique|AR|Buenos Aires|-58.37,-34.62|roots|1910–1960|Bandonéon · violon · orquesta típica|Carlos Gardel;Aníbal Troilo;Osvaldo Pugliese|L'âge d'or du tango.|elder
cumbiavillera|Cumbia villera|AR|Buenos Aires|-58.5,-34.65|latin|1999–|Cumbia · synthés · banlieue|Damas Gratis;Pibes Chorros;Yerba Brava|La cumbia des villas miseria.|crowd
chamame|Chamamé|AR|Corrientes|-58.83,-27.47|roots|—|Accordéon · guitare · 6/8|Tránsito Cocomarola;Raúl Barboza;Chango Spasiuk|La musique du Litoral.|elder
argtrap|Trap argentin|AR|Buenos Aires|-58.44,-34.58|hiphop|2016–|Trap · freestyle|Duki;Bizarrap;Nicki Nicole|Des battles de rue aux stades.|hands
chilepop|Rock & pop chilien|CL|Santiago|-70.66,-33.44|rock|1970–|Guitares · folk-rock|Los Jaivas;Los Prisioneros;Mon Laferte|De Los Jaivas à Mon Laferte.|concert
reggaetoncol|Reggaeton de Medellín|CO|Medellín|-75.56,6.24|latin|2010–|Dembow · mélodies · pop|J Balvin;Maluma;Karol G|Medellín, deuxième capitale du reggaeton.|confetti
salsave|Salsa vénézuélienne|VE|Caracas|-66.9,10.5|latin|1970–|Salsa · cuivres|Oscar D'León;Dimensión Latina;Billo's Caracas Boys|La salsa de Caracas.|brass
nghighlife|Highlife nigérian|NG|Port Harcourt|7.0,4.82|afro|1950–|Guitares · cuivres · igbo|Victor Olaiya;Rex Lawson;Oliver De Coque|Le highlife de l'est du Nigéria.|brass
alte|Alté|NG|Lagos|3.42,6.43|soul|2015–|R&B · alternatif · afro|Odunsi (The Engine);Santi;Tems|L'alternative de Lagos.|hifi
afrohouse|Afro house|ZA|Johannesburg|28.06,-26.19|electro|2005–|House · percussions · chants|Black Coffee;Culoe De Song;Da Capo|La house sud-africaine qui fait le tour du monde.|dj
gengetone|Gengetone|KE|Nairobi|36.84,-1.28|hiphop|2018–|Rap sheng · dancehall|Ethic Entertainment;Sailors Gang;Boondocks Gang|Le rap en sheng de Nairobi.|crowd
singeli|Singeli|TZ|Dar es Salaam|39.26,-6.8|electro|2010–|200 BPM · MC · taarab accéléré|Jay Mitta;Sisso;Bamba Pana|La transe ultra-rapide de Dar es Salaam.|bluestage
soukous|Soukous|CD|Kinshasa|15.29,-4.31|afro|1980–|Guitares rapides · sebene|Kanda Bongo Man;Pépé Kallé;Koffi Olomidé|La rumba accélérée pour les pistes.|band
ethpop|Pop éthiopienne|ET|Addis-Abeba|38.76,9.01|pop|1990–|Krar · synthés · voix|Aster Aweke;Teddy Afro;Gigi|La pop amharique.|stage
senhiphop|Rap sénégalais|SN|Dakar|-17.46,14.71|hiphop|1989–|Rap wolof · sabar|Positive Black Soul;Daara J;Didier Awadi|Le rap de Dakar.|djbw
mandinggriot|Griots mandingues|ML|Bamako|-7.99,12.65|art|—|Kora · balafon · voix|Salif Keita;Kandia Kouyaté;Bassekou Kouyaté|La mémoire chantée de l'empire du Mali.|silhouette
reggaeci|Reggae ivoirien|CI|Abidjan|-4.02,5.34|roots|1982–|Reggae · engagement|Alpha Blondy;Tiken Jah Fakoly;Ismaël Isaac|Le reggae d'Afrique de l'Ouest.|turntable
chaabima|Chaâbi marocain|MA|Casablanca|-7.6,33.59|pop|1970–|Violon · percussions · fête|Najat Aatabou;Abdelaziz Stati;Daoudia|La musique des fêtes marocaines.|violin
kizomba|Kizomba|AO|Luanda|13.24,-8.82|latin|1985–|Zouk lent · basse · danse à deux|Eduardo Paim;Anselmo Ralph;C4 Pedro|La danse angolaise.|palm
funana|Funaná|CV|Praia|-23.51,14.93|afro|1970–|Gaita (accordéon) · ferrinho|Bulimundo;Ferro Gaita;Finaçon|La danse rapide de Santiago.|elder
burgerhl|Burger highlife|GH|Kumasi|-1.62,6.69|afro|1980–|Synthés · highlife · disco|George Darko;Charles Amoah;Pat Thomas|Le highlife des Ghanéens d'Allemagne.|disco
ozelectro|Électro australienne|AU|Sydney|151.21,-33.87|electro|2000–|Samples · synthés|The Avalanches;Cut Copy;Flume|De Since I Left You à Flume.|synth
wellington|Dub de Wellington|NZ|Wellington|174.78,-41.29|roots|1999–|Dub · soul · cuivres|Fat Freddy's Drop;The Black Seeds;Trinity Roots|Le dub-soul néo-zélandais.|turntable
`,Fu=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},Iu=Object.fromEntries(Mu.map(e=>[e[0],e[2]])),Lu=(Pu.trim()+`
`+ju.trim()).trim().split(`
`).filter(e=>e.split(`|`)[2]).map(e=>{let[t,n,r,i,a,o,s,c,l,u,d]=e.split(`|`),f=d||(Nu[o]||Nu.pop)[Fu(t)%(Nu[o]||Nu.pop).length],p=/(\d{4})/.exec(s),m={id:t,pays:r,ll:a.split(`,`).map(Number),fam:o,annees:s,debut:p?+p[1]:null,fondateurs:l?l.split(`;`).map(e=>e.trim()).filter(Boolean):[],photo:f,acc:Iu[o]||`#C98A5B`};return Object.defineProperties(m,{nom:{get:()=>oe(`g:${t}:n`,n),enumerable:!0},ville:{get:()=>oe(`g:${t}:v`,i),enumerable:!0},adn:{get:()=>oe(`g:${t}:a`,c).split(` · `).filter(Boolean),enumerable:!0},origine:{get:()=>oe(`g:${t}:o`,u),enumerable:!0}}),m}),Ru=new Map(Lu.map(e=>[e.id,e])),zu=e=>{let t=Mu.find(t=>t[0]===e);return t?[t[0],k(t[1]),t[2]]:null},Bu=(e,t=900)=>Au(e.photo,t),Vu=(e,t)=>!t||e.debut==null||e.debut<=t+9;La.filter(e=>e.catalogue).map(e=>({id:e.id,name:e.catalogue.nom,sub:e.catalogue.sous,hue:e.catalogue.teinte}));var Hu={5:1950,6:1960,7:1970,8:1980,9:1990,0:2e3},Uu=[];for(let e of La){let t=e.id;e.artistes.trim().split(`
`).filter(Boolean).forEach(e=>{let[n,r,i,a,o,s]=e.split(`|`);Uu.push({n,ja:s||null,g:t,dec:[...r].map(e=>Hu[e]),c:i,tier:+a,m:[...o||``]})})}var Wu=Ba,Gu=Va,Ku=Ga,qu=Wa,Ju=Uu,Yu=gi,Xu=qr,Zu=ii,Qu=e=>{let t=e.slice();for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t},$u=/best of|greatest|collection|essential|anthology|hits|ultimate|platinum|gold|karaoke|tribute|remix(es)?\b|the great |grandes [eé]xitos|[eé]xitos|lo mejor|sus mejores|o melhor|grandes sucessos|meilleur|succ[eè]s|int[eé]gral|antolog|colecci[oó]n|cole[cç][aã]o|i grandi successi|il meglio|a[nñ]os sin/i,ed=e=>e*Math.PI/180,td=(e,t)=>{let[n,r]=e.map(ed),[i,a]=t.map(ed);return Math.acos(Math.min(1,Math.sin(r)*Math.sin(a)+Math.cos(r)*Math.cos(a)*Math.cos(n-i)))},nd=(e,t)=>Ku(e,t).filter(e=>!je(e)).length;function rd(e){if(e.arts)return e.arts.map(e=>({...e,dec:[...e.dec]}));let t=new Map;return e.items.forEach(n=>{let r=u(n.a),i=qu(n.y),a=t.get(r);a?i&&!a.dec.includes(i)&&a.dec.push(i):t.set(r,{n:n.a,ja:n.ja,c:e.pays,dec:i?[i]:[],tier:3,m:[],sel:!0})}),Ju.filter(t=>t.g===e.id).forEach(e=>{let n=t.get(u(e.n));n?(e.dec.forEach(e=>{n.dec.includes(e)||n.dec.push(e)}),!n.ja&&e.ja&&(n.ja=e.ja),n.sel=!1):t.set(u(e.n),{...e,dec:[...e.dec]})}),[...t.values()]}var id=null;function ad(e){if(!id){id=new Map;for(let e of Wu)for(let t of rd(e))for(let e of[t.n,t.ja]){let n=u(e);n&&!id.has(n)&&id.set(n,t)}}return id.get(u(e))}var od=(e,t)=>{if(t.anyEra)return!0;let n=Number(e.year);return!n||!t.dec.length?!1:t.dec.includes(Math.floor(n/10)*10)},sd=new Map;function cd(e){let t=sd.get(e);if(t)return t;let n=Ru.get(e),r=Ou.get(e);if(!n||!r||!r.length)return null;let i={id:e,nom:n.nom,lieu:n.ville+` · `+n.pays,pays:n.pays,ll:n.ll,annees:n.annees,acc:n.acc,photo:n.photo,histoire:[n.origine],items:[],decs:[],world:!0,arts:r.map(e=>({n:e.n,ja:null,c:n.pays,dec:e.dec,tier:2,m:[],dz:e.dz,am:e.am,anyEra:!e.dec.length}))};return Object.defineProperties(i,{nom:{get:()=>n.nom,enumerable:!0},lieu:{get:()=>n.ville+` · `+n.pays,enumerable:!0},histoire:{get:()=>[n.origine],enumerable:!0}}),sd.set(e,i),i}var ld=e=>e?Gu.get(e)||cd(e):null,ud=(e,t,n)=>({...e,src:e.src||ai(e),sc:e.sc||t.id,cc2:e.cc2||t.pays,why:n}),dd=.35;function fd(e){let t=ld(e.sc),n=e.dec||null,r=new Set(e.exclude||[]),i=!!e.strict,a={sc:t,dec:n,adv:e.adv==null?dd:e.adv,seenOk:!!e.seenOk,done:!1},o=e=>!!e&&!!e.t&&!r.has(P(e))&&(a.seenOk||!je(e))&&!$u.test(e.t),s=e=>!n||!e.year||qu(e.year)===n||!!e.y0&&qu(e.y0)===n,c=Ku(t,n),l=Qu(c.filter(e=>hi(e))).concat(Qu(c.filter(e=>!hi(e)))),d=0,f={name:`cur`,dead:!1,async pull(){for(;d<l.length;){let e=l[d++];if(!a.seenOk&&je(e))continue;let n=await Yu(e,-8);if(n&&o(n))return ud({...n,y0:e.y,year:e.y},t,k(`Sélection {0}`,{0:t.nom}))}return this.dead=!0,null}},p=Qu(rd(t)),m=0,h=[],g=p.map(e=>({a:e,list:null,i:0})),_=0,v=async()=>{for(let e=0;e<40&&g.length;e++){let e=_%g.length,n=g[e];if(!n.list){let e=[];try{e=await Xu(n.a,-2)}catch{e=[]}n.list=Qu(e).filter(e=>od(e,n.a))}for(;n.i<n.list.length&&!o(n.list[n.i]);)n.i++;if(n.i<n.list.length)return _=e+1,ud(n.list[n.i++],t,t.nom+` · `+n.a.n);g.splice(e,1)}return null},y={name:`art`,dead:!1,async pull(){if(t.world){let e=await v();return!e&&!g.length&&(this.dead=!0),e}for(let e=0;e<6;e++){if(h.length)return h.shift();if(m>=p.length)return this.dead=!0,null;let e=p[m++],n=[];if(!(i&&e.sel)){try{n=await Xu(e,-2)}catch{n=[]}Qu(n).filter(t=>o(t)&&(a.adv>.55||s(t))&&(!i||od(t,e))).slice(0,i?99:2).forEach(n=>h.push(ud(n,t,k(`Même scène · {0}`,{0:e.n}))))}}return null}},b=Qu(p).slice(0,10),x=new Set(p.map(e=>u(e.n))),S=[],C=0,w={name:`rel`,dead:!1,async pull(){for(let e=0;e<8;e++){if(!S.length){if(C>=b.length)return this.dead=!0,null;let e=b[C++],t=[];try{t=await Zu(e.n)}catch{t=[]}Qu(t).forEach(t=>{x.has(u(t))||(x.add(u(t)),S.push({n:t,from:e.n}))});continue}let e=S.shift(),n=[];try{n=await Xu({n:e.n,ja:null,dec:[],c:``,tier:2,m:[]},-2)}catch{n=[]}let r=Qu(n).find(e=>o(e)&&(a.adv>.7||s(e)));if(r)return ud(r,t,k(`Voisin de {0}`,{0:e.from}))}return null}},T=[f,y,w,{name:`far`,dead:!1,async pull(){let e=md(t.id,[]);if(!e)return this.dead=!0,null;let n=Qu(Ku(e.sc,e.dec)).filter(e=>a.seenOk||!je(e));for(let t of n.slice(0,4)){let n=await Yu(t,-7);if(n&&o(n))return ud({...n,y0:t.y,year:t.y},e.sc,k(`Ailleurs · {0} {1}`,{0:e.sc.lieu,1:t.y}))}return null}}],E=e=>{let t=a.adv;return e.dead?0:e===f?1.2-.7*t:e===y?t<.25?.08:.35+.2*t:i?0:e===w?t<.55?0:.3+(t-.55)/.45:t<.8?0:.6+2*(t-.8)};return a.next=async(e=6)=>{let t=[];for(let n=0;t.length<e&&n<e*4;n++){let e=T.filter(e=>E(e)>0);if(!e.length){a.done=!0;break}let n=e.reduce((e,t)=>e+E(t),0),i=Math.random()*n,s=e[0];for(let t of e)if(i-=E(t),i<=0){s=t;break}let c=null;try{c=await s.pull()}catch{c=null}if(o(c)&&(r.add(P(c)),t.push(c)),!c&&T.every(e=>e.dead||E(e)===0)){a.done=!0;break}}return t},a.give=e=>{r.add(P(e))},a}function pd(e){let t=Qu(Wu.filter(t=>!e.dec||Ku(t,e.dec).length)),n=t.map(t=>fd({...e,sc:t.id,strict:!0})),r=0,i={sc:t[0]||Wu[0],dec:e.dec||null,adv:e.adv==null?dd:e.adv,seenOk:!!e.seenOk,done:!1};return i.next=async(e=6)=>{let t=[];for(let a=0;t.length<e&&a<e*6;a++){let e=n.filter(e=>!e.done);if(!e.length){i.done=!0;break}(await e[r++%e.length].next(1)).forEach(e=>{n.forEach(t=>t.give(e)),t.push(e)})}return n.every(e=>e.done)&&!t.length&&(i.done=!0),t},i.give=e=>n.forEach(t=>t.give(e)),i}function md(e,t=[]){let n=e?Gu.get(e):void 0,r=Wu.filter(n=>n.id!==e&&!t.includes(n.id)).map(e=>{let t=e.decs.filter(t=>nd(e,t)>0);return{s:e,d:n?td(n.ll,e.ll):Math.random()*3,left:t.length?t:e.decs,unseen:nd(e,null)}}).filter(e=>e.unseen>0||F.showSeen);if(!r.length)return null;r.sort((e,t)=>t.d-e.d);let i=r.slice(0,Math.min(4,r.length)),a=i[Math.floor(Math.random()*i.length)];return{sc:a.s,dec:a.left[Math.floor(Math.random()*a.left.length)]}}async function hd(e){let t=[],n=new Set,r=e||null;for(let e=0;e<3;e++){let i=null;for(let a=0;a<4&&!i;a++){let o=md(r,t.map(e=>e.sc.id));if(!o)break;let s=o.sc.decs.filter(e=>!n.has(e)&&nd(o.sc,e)>0),c=s.length?s[Math.floor(Math.random()*s.length)]:o.dec;for(let t of Qu(Ku(o.sc,c)).filter(e=>!je(e)).sort((e,t)=>+hi(t)-hi(e)).slice(0,3)){let n=await Yu(t,-7);if(n){i={sc:o.sc,dec:c,y:t.y,al:ud({...n,y0:t.y,year:t.y},o.sc,k(`Vol · escale {0}`,{0:e+1}))};break}}if(!i&&Vr()&&a>1)break}if(!i)break;t.push(i),n.add(i.dec),r=i.sc.id}return t}var gd=e=>e.map(e=>e.sc.lieu.split(` · `)[0]+` `+e.y).join(` → `);function _d(e=new Date){let t=e.getFullYear()+`-`+(e.getMonth()+1)+`-`+e.getDate(),n=0x811c9dc5;for(let e of t)n^=e.charCodeAt(0),n=Math.imul(n,16777619);n>>>=0;let r=Wu[n%Wu.length];return{sc:r,it:r.items[(n>>>8)%r.items.length],key:t}}var vd=new Map(`jjazz|Q16821210|Jazz japonais|Japanese jazz|e
enka|Q873478|Enka|Enka|e
ymo|Q11319210||Techno-pop|e
jrock|Q1055871|Rock japonais|Japanese rock|p
noisejp|Q2456019|Japanoise|Japanoise|e
okinawa|Q869750|Musique d'Okinawa|Okinawan music|e
kpop|Q213665|K-pop|K-pop|e
trot|Q485915|Trot (genre musical)|Trot (music)|e
kpsych|Q206159|Rock psychédélique|Psychedelic rock|p
cantopop|Q853873|Cantopop|Cantopop|e
shidaiqu|Q7496127|Shidaiqu|Shidaiqu|e
chinarock|Q1064810|Rock chinois|Chinese rock|e
mandopop|Q973150|Mandopop|Mandopop|e
nhacvang|Q1499262||Yellow music|e
lukthung|Q665286|Luk thung|Luk thung|e
molam|Q1753803|Mor lam|Mor lam|e
khmerrock|Q60745864||Cambodian rock (1960s–1970s)|e
dangdut|Q1159539|Dangdut|Dangdut|e
gamelan|Q1493069||Gamelan gong kebyar|e
kroncong|Q1930107|Keroncong|Kroncong|e
opm|Q107565104||Original Pilipino music|e
malaypop|Q6742070||Malaysian popular music|p
bollywood|Q6942022|Musique de Bollywood|Hindi film music|e
hindustani|Q1770695|Musique hindoustanie|Hindustani classical music|e
carnatic|Q956883|Musique carnatique|Carnatic music|e
bhangra|Q854844|Bhangra|Bhangra (music)|e
goatrance|Q835131|Trance Goa|Goa trance|e
qawwali|Q512410|Qawwalî|Qawwali|e
pakpop|Q7125908||Pakistani popular music|p
baul|Q13058900||Baul music|p
baila|Q2879826|Baila|Baila music|e
nepali|Q55642856||Adhunik Geet|p
afghan|Q383103|Musique afghane|Music of Afghanistan|e
shashmaqam|Q3091180|Shashmaqam|Shashmaqam|e
dombra|Q4251198|Dombra kuï|Kui (music)|p
tuva|Q108757333|Khöömii|Tuvan throat singing|e
russianrock|Q2624785|Rock russe|Rock music in Russia|e
estrada|Q130572||Music of the Soviet Union|p
arabesk|Q623824||Arabesque (Turkish music)|e
turkpop|Q7855391||Turkish pop music|e
tarab|Q91841612||Tarab|e
mahraganat|Q25230739|Mahraganat|Mahraganat|e
fairuz|Q3328710|Musique libanaise|Music of Lebanon|p
dabke|Q1156570|Dabkeh|Dabke|e
iraqmaqam|Q12193614||Iraqi maqam|p
persian|Q11223087||Persian traditional music|e
iranpop|Q7170257||Iranian pop music|e
mizrahi|Q2738544|Musique mizrahi|Mizrahi music|e
palestine|Q7127417||Palestinian hip-hop|p
amman|Q3328697|Musique jordanienne|Music of Jordan|p
saudi|Q585588||Khaliji (music)|p
khaleeji|Q585588||Khaliji (music)|e
yemen|Q2681826|Sana'a (chant)||p
georgia|Q107814971|Musique traditionnelle géorgienne||p
duduk|Q4069711||Armenian folk music|p
mugham|Q1474372|Mugham|Mugham|e
chanson|Q1062400|Chanson française|Chanson|e
yeye|Q1636684|Yéyé|Yé-yé|e
rapfr|Q138020|Rap français|French hip-hop|e
manouche|Q844245|Jazz manouche|Gypsy jazz|e
musette|Q7770873|Bal musette|Bal-musette|e
coldwave|Q2343562|Cold wave|Cold wave (music)|e
zouk|Q227045|Zouk|Zouk|e
maloya|Q496929|Maloya|Maloya|e
ukrock|Q2566660|Rock britannique|British rock music|e
ukelectro|Q898709|Rave (musique)|Rave music|e
ukgarage|Q1166726|Grime|Grime music|e
britpop|Q189045|Britpop|Britpop|e
postpunk|Q598929|Post-punk|Post-punk|p
grime|Q1166726|Grime|Grime music|e
dnb|Q188994|Drum and bass|Drum and bass|e
triphop|Q205560|Trip hop|Trip hop|e
dubstep|Q20474|Dubstep|Dubstep|e
idm|Q660984|Intelligent dance music|Intelligent dance music|e
northernsoul|Q1928583|Northern soul|Northern soul|e
twotone|Q209498|2 tone (musique)|Two-tone (music genre)|e
nwobhm|Q370515|New wave of British heavy metal|New wave of British heavy metal|p
shoegaze|Q272167|Shoegaze (genre musical)|Shoegaze|e
britfolk|Q2614533||British folk rock|p
asianunder|Q1976128|Asian underground|Asian Underground|e
welsh|Q31358818||Cool Cymru|e
glasgow|Q842324|Indie pop|Indie pop|p
irishtrad|Q7482056|Musique traditionnelle irlandaise|Irish traditional music|e
technode|Q170611|Techno|Techno|p
ndw|Q646679|Neue Deutsche Welle|Neue Deutsche Welle|e
schlager|Q959583|Schlager|Schlager music|e
eurodance|Q216961|Eurodance|Eurodance|e
gabber|Q820049|Gabber (musique)|Gabber|e
trancenl|Q1136765|Uplifting trance|Uplifting trance|p
newbeat|Q1890098|New beat|New beat|e
austropop|Q700423|Austropop|Austropop|e
viennadub|Q251192|Downtempo|Downtempo|p
progit|Q725888|Rock progressif italien|Italian progressive rock|e
italodisco|Q744417|Italo disco|Italo disco|e
napoli|Q1195630|Chanson napolitaine|Canzone napoletana|e
tarantella|Q324617|Tarentelle|Tarantella|e
flamenco|Q9764|Flamenco|Flamenco|e
rumbacat|Q2707994|Rumba catalane|Catalan rumba|e
galicia|Q10334896|Musique galicienne||e
fado|Q185676|Fado|Fado|e
rebetiko|Q220528|Rébétiko|Rebetiko|e
entechno|Q53806314||Éntekhno|e
melodeath|Q253918|Death metal mélodique|Melodic death metal|e
blackmetal|Q2296521|Black metal norvégien|Early Norwegian black metal scene|e
ecmjazz|Q136537836||Nordic jazz|p
spacedisco|Q2608506|Space disco|Space disco|e
suomirock|Q2988851|Rock finlandais|Rock music in Finland|e
fintango|Q1762761|Tango finlandais|Finnish tango|e
iceland|Q209137|Post-rock|Post-rock|p
estonia|Q2164565||Holy minimalism|p
vilnius|Q211781|Free jazz|Free jazz|p
polishjazz|Q7210038|Jazz polonais|Polish jazz|e
discopolo|Q1185390|Disco polo|Disco polo|e
prague|Q11379448||Prague underground (culture)|p
hubeat|Q3437846|Rock hongrois|Rock music in Hungary|p
lautari|Q98528195||Lăutărească music|p
rominimal|Q1430587|Techno minimale|Minimal techno|p
chalga|Q870340|Tchalga|Chalga|e
turbofolk|Q786815|Turbo folk|Turbo-folk|e
guca|Q805044||Balkan brass|e
klapa|Q1428470|Klapa|Klapa|e
laibach|Q487965|Musique industrielle|Industrial music|p
sevdah|Q674684|Sevdalinka|Sevdalinka|e
skopje|Q1268283|Musique tzigane|Romani music|p
isopoly|Q47112|Iso-polyphonie albanaise|Albanian iso-polyphony|p
minsk|Q598929|Post-punk|Post-punk|p
moldova|Q2000397|Musique moldave|Music of Moldova|p
hiphop|Q11401|Hip-hop|Hip-hop|e
blues|Q9759|Blues|Blues|e
funk|Q164444|Funk|Funk|e
usrock|Q3437802|Rock américain|American rock|e
bebop|Q105513|Bebop|Bebop|e
nola|Q1982426|Jazz Nouvelle-Orléans|New Orleans jazz|p
freejazz|Q211781|Free jazz|Free jazz|e
spiritual|Q98528204||Spiritual jazz|e
memphis|Q3510161|Memphis soul|Memphis soul|p
phillysoul|Q1546028|Philadelphia soul|Philadelphia soul|e
disco|Q58339|Disco|Disco|e
gospel|Q180268|Gospel|Gospel music|e
gogo|Q2697917|Go-go|Go-go|e
doowop|Q546359|Doo-wop|Doo-wop|e
detroittechno|Q526463|Techno de Détroit|Detroit techno|e
westcoast|Q429264|Rap West Coast|West Coast hip-hop|e
southrap|Q1253172||Southern hip-hop|e
newjack|Q840065|New jack swing|New jack swing|e
grunge|Q11365|Grunge|Grunge|e
dchc|Q824948|Washington, D.C. hardcore|Washington, D.C., hardcore|p
sfpsych|Q1778129|San Francisco Sound|San Francisco sound|p
surf|Q106581470||Surf-rock|e
yacht|Q28401124|Yacht rock|Yacht rock|e
rockabilly|Q203720|Rockabilly|Rockabilly|e
country|Q83440|Musique country|Country music|e
bluegrass|Q213714|Bluegrass|Bluegrass music|e
cajun|Q245296|Zarico|Zydeco|e
tejano|Q431415||Tejano music|e
salsa|Q208239|Salsa|Salsa music|e
canfolk|Q17513988||Canadian folk music|p
quebec|Q2956164|Chanson québécoise||e
toronto|Q129312602||Toronto sound (hip-hop)|e
inuit|Q2956224|Chant de gorge inuit|Inuit throat singing|e
mariachi|Q464129|Mariachi|Mariachi|e
norteno|Q1780056|Musique norteña|Norteño (music)|e
bolero|Q15830404|Boléro cubain|Bolero|p
jarocho|Q1797650|Son jarocho|Son jarocho|e
punta|Q283405|Punta (musique)|Punta|p
nicaragua|Q6942217||Music of Nicaragua|p
panama|Q500879|Reggae en español|Reggae en Español|e
son|Q4428744|Son cubain|Son cubano|e
mambo|Q16986699|Cha-cha-cha (musique)|Cha-cha-chá (music)|e
afrocuban|Q3163340|Jazz afro-cubain|Afro-Cuban jazz|e
rumbacuba|Q388475|Rumba|Cuban rumba|p
ska|Q54365|Ska|Ska|e
rocksteady|Q573484|Rocksteady|Rocksteady|e
dancehall|Q474027|Dancehall|Dancehall|e
kompa|Q2726026|Compas (genre musical)|Compas|e
rasin|Q7295057|Musique racine|Rasin|e
merengue|Q282131|Merengue|Merengue music|e
bachata|Q40461|Bachata|Bachata (music)|e
reggaeton|Q202930|Reggaeton|Reggaeton|e
calypso|Q752785|Calypso (musique)|Calypso music|e
soca|Q1051735|Soca|Soca music|e
cumbia|Q723418|Cumbia|Cumbia (Colombia)|e
champeta|Q1061165|Champeta|Champeta|e
vallenato|Q1574985|Vallenato|Vallenato|e
joropo|Q1202208|Joropo|Joropo|e
pasillo|Q7142141|Pasillo|Pasillo|e
chicha|Q1143741|Chicha (musique)||e
afroperu|Q16993565||Afro-Peruvian music|p
andean|Q492096|Musique andine|Andean music|e
nuevacancion|Q1151259|Nueva canción|Nueva canción|e
argentina|Q646026|Rock argentin|Argentine rock|p
rockarg|Q646026|Rock argentin|Argentine rock|e
candombe|Q1033073|Candombe|Candombe|e
guarania|Q3278092|Guarania|Guarania (music)|e
tropicalia|Q1413061|Tropicalisme|Tropicália|e
samba|Q11403|Samba (musique)|Samba|e
choro|Q1076539|Choro|Choro|e
forro|Q586110|Forró|Forró|e
funkcarioca|Q1931130|Funk carioca|Funk carioca|e
axe|Q1435485|Axé|Axé|e
mangue|Q1759189|Mangue beat|Mangue bit|e
sambasoul|Q108556056|Samba soul||e
afrobeats|Q25099840|Afrobeats|Afrobeats|e
juju|Q1715700|Juju (musique)|Jùjú music|e
fuji|Q3509353|Fuji (musique)|Fuji music|e
highlife|Q963061|Highlife (musique)|Highlife|e
hiplife|Q1619932|Hiplife|Hiplife|e
mbalax|Q556959|Mbalax|Mbalax|e
baobab|Q20715191||Music of African heritage in Cuba|p
mali|Q7800608|Tichoumaren|Desert blues|p
wassoulou|Q7972788||Wassoulou music|e
guinea|Q17004507|Musique guinéenne|Music of Guinea|p
coupedecale|Q227036|Zouglou|Zouglou|e
burkina|Q6942028|Musique au Burkina Faso|Music of Burkina Faso|p
tuareg|Q7800608|Tichoumaren|Desert blues|e
benin|Q10334885|Musique béninoise|Music of Benin|p
togo|Q17069284|Musique du Togo|Music of Togo|p
makossa|Q1815364|Makossa|Makossa|e
bikutsi|Q860196|Bikutsi|Bikutsi|e
gabon|Q3328684|Musique gabonaise|Music of Gabon|e
rumbacongo|Q3453150|Rumba congolaise|Congolese rumba|e
brazza|Q3453150|Rumba congolaise|Congolese rumba|p
semba|Q1470503|Semba (musique)|Semba|e
kuduro|Q1191544|Kuduro|Kuduro|e
kwaito|Q956717|Kwaito|Kwaito|e
amapiano|Q85741139|Amapiano|Amapiano|e
gqom|Q29973057|Gqom|Gqom|e
sajazz|Q7565881||South African jazz|p
mbaqanga|Q1914924|Mbaqanga|Mbaqanga|e
chimurenga|Q5099460|Chimurenga|Chimurenga music|e
zamrock|Q145980|Rock zambien|Zamrock|e
marrabenta|Q1786724|Marrabenta|Marrabenta|e
salegy|Q3032090|Salegy|Salegy|e
sega|Q1781796|Séga|Sega (genre)|e
benga|Q6301761|Benga (musique)|Benga music|e
taarab|Q1564596|Twarab|Taarab|e
bongoflava|Q630689|Bongo Flava|Bongo Flava|e
somalia|Q6942277||Music of Somalia|p
sudan|Q4117103||Music of Sudan|p
gnawa|Q2000173|Musique gnaoua|Gnawa music|e
rai|Q839029|Raï|Raï|e
chaabi|Q2961766|Chaâbi (Algérie)|Chaabi (Algeria)|p
kabyle|Q3328694|Musique kabyle||p
oudtn|Q936552|Musique tunisienne|Music of Tunisia|p
libya|Q6942151|Musique libyenne|Music of Libya|p
mauritania|Q4119678|Musique mauritanienne|Music of Mauritania|p
morna|Q502535|Morna|Morna (music)|e
kora|Q3328711|Musique mandingue||p
gumbe|Q5618068|Gumbe|Gumbe|e
palmwine|Q5480212|Palm-wine music|Palm-wine music|e
aboriginal|Q2340395|Musique aborigène|Indigenous music of Australia|p
outback|Q3437817|Rock australien|Rock music in Australia|e
ozpsych|Q206159|Rock psychédélique|Psychedelic rock|p
dunedin|Q267287|Dunedin sound|Dunedin sound|e
maori|Q1892019|Musique maorie|Māori music|p
jpop|Q131578|J-pop|J-pop|e
jfusion|Q105527|Jazz fusion|Jazz fusion|p
jrockmain|Q1055871|Rock japonais|Japanese rock|e
visualkei|Q131425|Visual kei|Visual kei|e
anisong|Q608862|Anison|Anime song|e
vgmjp|Q1062702|Musique de jeu vidéo|Video game music|p
tsugaru|Q3541635|Tsugaru shamisen|Tsugaru-jamisen|e
jhiphop|Q1683348|J-rap|Japanese hip-hop|e
khiphop|Q6431989|Hip-hop sud-coréen|Korean hip-hop|p
pansori|Q482981|Pansori|Pansori|e
chineseclassic|Q51446080||Chinese traditional music|p
hokkien|Q278409|T-pop|Hokkien pop|p
vpop|Q5398894|V-pop|V-pop|e
indopop|Q1884689||Indo pop|e
jaipong|Q3160589|Jaipongan|Jaipongan|e
pinoyhiphop|Q7196456|Hip-hop pinoy|Pinoy hip-hop|p
indianindie|Q16056349||Indian rock|p
punjabipop|Q6942249||Music of Punjab|p
ghazal|Q281111|Ghazal|Ghazal|e
rabindra|Q3345491||Rabindra Sangeet|e
egpop|Q624081|Pop arabe|Arabic pop|p
arabpop|Q624081|Pop arabe|Arabic pop|p
israrock|Q2917227|Rock israélien|Israeli rock|e
iranrap|Q840748|Hip-hop iranien|Iranian hip-hop|p
kurdish|Q1793004|Musique kurde|Kurdish music|e
turkrap|Q2464833|Hip-hop turc|Turkish hip-hop|e
turku|Q1939197|Türkü|Türkü|e
varfr|Q7915876|Variété (musique)|Variety (radio)|p
frpop|Q1162954|Pop française|French pop music|e
jazzparis|Q5502277|Jazz français|French jazz|p
bretagne|Q910606|Musique bretonne|Music of Brittany|e
corse|Q359607|Paghjella||e
synthwavefr|Q19938910|Synthwave|Synthwave|p
belgianscene|Q815536|Rap belge|Belgian hip-hop|p
ebm|Q372103|Electronic body music|Electronic body music|e
nederpop|Q1936659|Nederpop|Nederpop|e
merseybeat|Q546264|Beat (musique)|Beat music|e
acidjazz|Q221772|Acid jazz|Acid jazz|e
madchester|Q4841596|Baggy (musique)|Baggy|e
loversrock|Q1872505|Lovers rock|Lovers rock|e
ukdrill|Q65943851|UK drill|UK drill|e
ukjazz|Q4971384|Jazz britannique|British jazz|p
ukambient|Q193207|Ambient|Ambient music|p
irishrock|Q3437850|Rock irlandais|Rock music in Ireland|e
deutschrap|Q454071|Hip-hop allemand|German hip-hop|p
hamburg|Q896513|Hamburger Schule|Hamburger Schule|e
itrap|Q470611|Hip-hop italien|Italian hip-hop|e
italohouse|Q2702280|Italo house|Italo house|e
newflamenco|Q3053954|Nouveau flamenco|New flamenco|e
intervencao|Q829147|Chant de révolte|Protest song|p
laiko|Q2087267|Laïkó|Laïko|e
swejazz|Q7655004|Jazz suédois|Swedish jazz|e
swehouse|Q915152|House progressive|Progressive house|p
russpop|Q378495|Pop russe|Russian pop|e
russrap|Q3785732|Hip-hop russe|Russian hip-hop|p
novival|Q646528|Nouvelle vague musicale yougoslave|Yugoslav new wave|p
rnbus|Q850412|RnB contemporain|Contemporary R&B|e
uspop|Q4745516||American pop|p
indieus|Q183504|Rock indépendant|Indie rock|p
emo|Q10926|Emo|Emo|e
thrash|Q483352|Thrash metal|Thrash metal|e
neosoul|Q268253|Neo soul|Neo soul|e
hyphy|Q2043175|Hyphy|Hyphy|e
exotica|Q916387|Exotica (genre musical)|Exotica|e
minimalism|Q572901|Musique minimaliste|Minimal music|p
banda|Q2812726|Banda de Sinaloa|Banda music|e
tumbados|Q108665706|Corridos tumbados|Corridos tumbados|e
rockmx|Q3437861|Rock mexicain|Rock music in Mexico|e
timba|Q371745|Timba|Timba|e
trova|Q497957|Nueva trova|Nueva trova|e
plena|Q2715398|Plena|Plena|e
dembow|Q16491869|Dembow dominicain|Dominican dembow|e
mento|Q1262697|Mento|Mento|e
mpb|Q1046768|Música popular brasileira|Música popular brasileira|e
sertanejo|Q1958273|Sertanejo|Sertanejo music|e
brrock|Q2631396|Rock brésilien|Brazilian rock|e
brjazz|Q106508649||Brazilian jazz|e
tecnobrega|Q1634085|Tecno-brega|Tecno brega|e
tango|Q14390274|Tango (musique)|Tango music|e
cumbiavillera|Q1143752|Cumbia villera|Cumbia villera|e
chamame|Q1060475|Chamamé|Chamamé|e
argtrap|Q54329757|Trap latino|Latin trap|p
reggaetoncol|Q202930|Reggaeton|Reggaeton|p
salsave|Q208239|Salsa|Salsa music|p
nghighlife|Q963061|Highlife (musique)|Highlife|p
alte|Q110592306||Alté|e
afrohouse|Q388100||Afro house|e
gengetone|Q5533135|Genge|Genge|p
singeli|Q65330805|Singeli|Singeli|e
soukous|Q1752683|Soukous|Soukous|e
ethpop|Q2917508|Musique éthiopienne|Music of Ethiopia|p
senhiphop|Q7450478|Hip-hop sénégalais|Senegalese hip-hop|p
mandinggriot|Q3328711|Musique mandingue||p
reggaeci|Q4690039||African reggae|p
chaabima|Q2961759|Chaâbi marocain|Chaabi (Morocco)|e
kizomba|Q1597549|Kizomba|Kizomba|e
funana|Q3090876|Funaná|Funaná|e
burgerhl|Q1014887||Burger-highlife|e
ozelectro|Q9778|Musique électronique|Electronic music|p
wellington|Q212688|Dub|Dub music|p
tallava|Q17153632|Tallava|Tallava|e
albanianhiphop|Q16357920|Hip-hop albanais|Albanian hip-hop|e
zamba|Q3106448|Zamba|Zamba (artform)|e
cuarteto|Q155119|Cuarteto|Cuarteto|e
argentineheavymeta|Q5893243|Heavy metal argentin|Argentine heavy metal|e
argentinepunk|Q21713208|Punk argentin||e
austrianhiphop|Q122772|Hip-hop autrichien|Austrian hip-hop|e
unblackmetal|Q970409|Unblack metal|Unblack metal|e
plunderphonics|Q7205507|Plunderphonics|Plunderphonics|e
australianhiphop|Q783243|Hip-hop australien|Australian hip-hop|e
melbournebounce|Q20047305|Melbourne bounce|Melbourne bounce|e
deepfunk|Q1182371|Deep funk|Deep funk|e
australianjazz|Q4825034||Australian jazz|e
australianhardcore|Q4825017||Australian hardcore|e
australianindieroc|Q4825029||Australian indie rock|e
australianska|Q4825221||Australian ska|e
australianthrashme|Q4825229||Australian thrash metal|e
balkanfolkmusic|Q6966089||Balkan folk music|e
bosnianrootmusic|Q4947422||Bosnian root music|e
bangladeshihiphop|Q4855476|Hip-hop au Bangladesh|Bangladeshi hip-hop|e
belgianjazz|Q2473848|Jazz belge|Belgian jazz|e
belgianrock|Q3437819|Rock belge|Rock music in Belgium|e
acidcore|Q341396|Acidcore||e
belgianhardcoretec|Q112663444|Techno hardcore belge|Belgian hardcore techno|e
bulgarianhiphop|Q4996252|Hip-hop bulgare|Bulgarian hip-hop|e
frevo|Q1455932|Frevo|Frevo|e
baiao|Q2879962|Baion|Baião (music)|e
maracatu|Q1753071|Maracatu|Maracatu|e
brega|Q2464314|Brega (musique)|Brega (music)|e
carimbo|Q1036183|Carimbo|Carimbó|e
sambareggae|Q455686|Samba-reggae|Samba reggae|e
sambarock|Q834959|Samba rock|Samba rock|e
sambass|Q3179786|Sambass|Sambass|e
funkmelody|Q10286515|Funk melody|Funk melody|e
funkostentacao|Q15893013|Funk ostentação|Funk ostentação|e
braziliangauchomus|Q1958247|Gaúcho (musique)|Brazilian gaucho music|e
sambajazz|Q13634037|Samba jazz|Samba-jazz|e
arrocha|Q2863648|Arrocha|Arrocha|e
brazilianpunkrock|Q7260407|Punk brésilien|Punk in Brazil|e
pagodebaiano|Q25448883|Pagode baiano|Pagode baiano|e
sambaenredo|Q3470692|Samba-enredo|Samba-enredo|e
sambaderoda|Q9300201|Samba de roda||e
arrochadeira|Q100139647|Arrochadeira||e
brazilianbass|Q85748774||Brazilian bass|e
bregafunk|Q97278139|Brega funk||e
brazilianhiphop|Q3135796|Hip-hop brésilien|Brazilian hip-hop|e
brazilianthrashmet|Q4958927||Brazilian thrash metal|e
bregapop|Q8251828||Brega pop|e
coco|Q502448||Coco (music)|e
jovemguarda|Q6296743|Jovem Guarda|Jovem Guarda|e
rodadesamba|Q10363654|Roda de samba||e
sertanejouniversit|Q10370558|Sertanejo universitário|Sertanejo universitário|e
forropedeserra|Q10283583|Forró pé de serra||e
brazilianrapgeek|Q106547427||Brazilian rap geek|e
gauchorock|Q25419286|Rock gaúcho||e
canadianhiphop|Q469630|Hip-hop canadien|Canadian hip-hop|e
canadianrock|Q3437821|Rock canadien|Rock music of Canada|e
canadianblues|Q5030714||Canadian blues|e
swisshiphop|Q1337973|Hip-hop suisse|Swiss hip-hop|e
himenetarava|Q5765288||Himene tarava|e
cumbiaboliviana|Q5794674|Cumbia bolivienne||e
chileancumbia|Q5794676|Cumbia chilienne||e
chineseopera|Q737994|Opéra chinois|Chinese opera|e
cpop|Q1192110|C-pop|C-pop|e
chinesehiphop|Q5100799|Hip-hop chinois|Chinese hip-hop|e
jazzinchina|Q131561911||Jazz in China|e
porro|Q3069904|Porro (musique)|Porro|e
colombianrock|Q5147976|Rock colombien|Colombian rock|e
musicapopularcolom|Q6036466||Música popular (Colombia)|e
colombianhiphop|Q131535007||Colombian hip hop|e
trova2|Q2420447|Trova|Trova|e
czechhiphop|Q3506890||Czech hip-hop|e
czechrock|Q3437882|Rock tchèque||e
trance|Q170435|Trance|Trance music|e
folkmetal|Q484179|Folk metal|Folk metal|e
neuedeutscheharte|Q213572|Neue Deutsche Härte|Neue Deutsche Härte|e
hardcore|Q388906|Techno hardcore|Hardcore (electronic dance music genre)|e
minnesang|Q830634|Minnesang|Minnesang|e
breakcore|Q903735|Breakcore|Breakcore|e
minimaltechno|Q1430587|Techno minimale|Minimal techno|e
hardtrance|Q832665|Hard trance|Hard trance|e
electroindustrial|Q1403744|Électro-industriel|Electro-industrial|e
pornogrind|Q584752|Pornogrind|Pornogrind|e
digitalhardcore|Q56580|Digital hardcore|Digital hardcore|e
aggrotech|Q1091450|Aggrotech|Aggrotech|e
handsup|Q733804|Hands up|Hands up (music genre)|e
berlinschoolofelec|Q530750|École de Berlin (musique électronique)|Berlin School of electronic music|e
germanopera|Q470610|Opéra allemand|Opera in German|e
germanrock|Q24383|Rock allemand|Rock music in Germany|e
dubtechno|Q1262781|Dub techno|Dub techno|e
teutonicthrashmeta|Q2902385|Thrash metal allemand|Teutonic thrash metal|e
medievalfolkrock|Q641318|Medieval rock|Medieval folk rock|e
powernoise|Q1913888|Power noise|Power noise|e
guggenmusik|Q1399566|Guggenmusik|Guggenmusik|e
neuedeutschetodesk|Q1362878|Neue Deutsche Todeskunst|Neue Deutsche Todeskunst|e
germanjazz|Q280955|Jazz allemand|German jazz|e
germanpunk|Q2118402|Punk allemand|German punk|e
hardtechno|Q3084222|Hardtechno|Hard techno|e
volkstumlichemusik|Q2532274|Volkstümliche Musik|Volkstümliche Musik|e
darkrock|Q1166218|Dark rock||e
bubblegumdance|Q2076779|Bubblegum dance|Bubblegum dance|e
danishrock|Q3437827|Rock danois|Rock music in Denmark|e
bouyon|Q4950496|Bouyon (musique)|Bouyon music|e
dominicanrock|Q5290881|Rock dominicain|Dominican rock|e
algerianhiphop|Q3135790|Hip-hop algérien|Algerian hip-hop|e
estonianrock|Q3437834|Rock estonien|Rock music in Estonia|e
egyptianhiphop|Q5348475||Egyptian hip-hop|e
techhouse|Q598593|Tech house|Tech house|e
sevillanas|Q976634|Sevillana|Sevillanas|e
balearicbeat|Q2866725|Balearic beat|Balearic beat|e
copla|Q15042720|Copla andalouse|Copla (music)|e
makina|Q3048168|Makina|Mákina|e
novacanco|Q254890|Nova Cançó|Nova Cançó|e
catalanrock|Q3813661||Rock català|e
spanishhiphop|Q2258450|Hip-hop espagnol|Spanish hip hop|e
flamencorock|Q6110311|Rock andalou|Flamenco rock|e
spanishjazz|Q7573410|Jazz espagnol|Spanish jazz|e
spanishrock|Q3437832|Rock espagnol|Rock music in Spain|e
cancionmelodica|Q5747258||Canción melódica|e
basquerock|Q3437814|Rock basque||e
spanishprogressive|Q2385634|Rock progressif espagnol||e
humppa|Q1051575|Humppa|Humppa|e
rautalanka|Q4390945||Rautalanka|e
finnishhiphop|Q3785730|Hip-hop finlandais|Finnish hip-hop|e
finnishjazz|Q107365602||Finnish jazz|e
blackgaze|Q16855754|Blackgaze|Blackgaze|e
frenchopera|Q662073|Opéra français|French opera|e
frenchcore|Q1455487|Frenchcore|Frenchcore|e
zeuhl|Q196999|Zeuhl|Zeuhl|e
nouvellechanson|Q2002705|Nouvelle scène française|Nouvelle Chanson|e
frenchrock|Q3437841|Rock français|Rock music in France|e
frenchjazz|Q5502277|Jazz français|French jazz|e
rockidentitairefra|Q1547998|Rock identitaire français|Rock identitaire français|e
popurbaine|Q123707590|Pop urbaine||e
frenchpunk|Q3410854|Punk français|French punk|e
kaneka|Q3192617|Kaneka||e
azonto|Q4832826|Azonto|Azonto|e
greekrock|Q3437842|Rock grec|Rock music in Greece|e
greekhiphop|Q12876996|Hip-hop grec|Greek hip-hop|e
neokyma|Q3559240||Neo kyma|e
greekpunk|Q5602044||Greek punk|e
nisiotika|Q12881722||Nisiotika|e
guatemalanrock|Q5614327|Rock guatémaltèque|Guatemalan rock|e
hongkonghiphop|Q5895294||Hong Kong hip hop|e
puntarock|Q3410876|Punta rock|Punta rock|e
croatianrock|Q3437826|Rock croate||e
croatianhiphop|Q25110284||Croatian hip-hop|e
twoubadou|Q2406900|Twoubadou|Twoubadou|e
haitianhiphop|Q5639747|Hip-hop haïtien|Haitian hip-hop|e
haitiangospel|Q17004101||Haitian gospel|e
budapestindiemusic|Q17098600||Budapest indie music scene|e
hungarianhiphop|Q3492946||Hungarian hip-hop|e
hungarianmetal|Q16253331||Hungarian metal|e
hungarianpop|Q17098563||Hungarian pop|e
campursari|Q3274667||Campursari|e
funkot|Q11332204|Funkot|Funkot|e
popkreatif|Q118640019||Pop kreatif|e
koplo|Q31174954||Koplo|e
indonesianrock|Q4200851||Indonesian rock|e
indonesianhiphop|Q6026226|Hip-hop indonésien|Indonesian hip-hop|e
celticmetal|Q2525544|Metal celtique|Celtic metal|e
seannossinging|Q771291|Chant sean-nós|Sean-nós singing|e
irishrebelsong|Q1672918|Musique rebelle irlandaise|Irish rebel song|e
countryandirish|Q5177472||Country and Irish|e
irishfiddle|Q6070734||Irish fiddle|e
irishhiphop|Q48767281||Irish hip-hop|e
psychedelictrance|Q622871|Trance psychédélique|Psychedelic trance|e
nitzhonot|Q4706203||Nitzhonot|e
israelihiphop|Q12411192||Israeli hip-hop|e
bhajan|Q854775|Bhajan|Bhajan|e
khyal|Q62128|Khyal|Khyal|e
christiancountrymu|Q5110317|Musique country chrétienne|Christian country music|e
desihiphop|Q5264196|Desi hip hop|Desi hip-hop|e
indianrock|Q16056349||Indian rock|e
iraqihiphop|Q111209369|Hip-hop irakien||e
iranianpop|Q7170257||Iranian pop music|e
iranianrock|Q4396829||Iranian rock|e
icelandicrockmusic|Q3437852|Rock islandais|Rock music in Iceland|e
icelandichiphop|Q5985805|Hip-hop islandais|Icelandic hip-hop|e
oratorio|Q85477|Oratorio|Oratorio|e
eurobeat|Q848852|Eurobeat|Eurobeat|e
dreamtrance|Q1339027|Dream trance|Dream trance|e
italianopera|Q785522|Opéra italien|Italian opera|e
italianjazz|Q6093324|Jazz italien|Italian jazz|e
trallalero|Q1432540||Trallalero|e
italianhardcorepun|Q3951797|Punk hardcore italien|Italian hardcore|e
italianoccultpsych|Q16254929||Italian occult psychedelia|e
rootsreggae|Q1299260|Roots reggae|Roots reggae|e
reggaefusion|Q1606591|Reggae fusion|Reggae fusion|e
dubpoetry|Q1113204|Dub poetry|Dub poetry|e
earlyreggae|Q1277532|Early reggae||e
gospelreggae|Q3931695|Reggae gospel|Gospel reggae|e
chiptune|Q135637|Chiptune|Chiptune|e
kawaiimetal|Q16096634|Kawaii metal|Kawaii metal|e
kayokyoku|Q1418683|Kayōkyoku|Kayōkyoku|e
denpasong|Q11660484|Denpa (musique)|Denpa (music)|e
jcore|Q3098078|J-core|J-core|e
osharekei|Q278357|Oshare kei||e
ryukoka|Q7385628|Ryūkōka|Ryūkōka|e
japanesereggae|Q6158987||Japanese reggae|e
japanesemetal|Q10312897||Japanese metal|e
japanesehardcore|Q19815286|Punk hardcore japonais|Japanese hardcore|e
japaneseska|Q1386554||Japanese ska|e
japanesepunkrock|Q11505686|J-punk||e
kenyanhiphop|Q6392890|Hip-hop kényan|Kenyan hip-hop|e
cambodianrock|Q60745864||Cambodian rock (1960s–1970s)|e
koreanrock|Q6432024||Korean rock|e
modernrock|Q1037693||Modern rock|e
laopop|Q6456152|L-pop|Lao pop|e
slaphouse|Q106493832||Slap house|e
lithuanianrock|Q3437856|Rock lituanien|Rock music in Lithuania|e
latvianrock|Q6497489||Rock music in Latvia|e
macedonianhiphop|Q6723162||Macedonian hip-hop|e
burmesehiphop|Q4999448||Burmese hip-hop|e
mongolianhiphop|Q107033631|Rap mongol|Mongolian hip-hop|e
ranchera|Q727634|Ranchera|Ranchera|e
corrido|Q869210|Corrido|Corrido|e
huapango|Q3089524|Huapango|Huapango|e
grupera|Q5612172|Grupera|Grupera|e
duranguense|Q907799|Pasito duranguense|Duranguense|e
quebradita|Q3413969|Quebradita|Quebradita|e
nortenosax|Q122818238|Norteño-sax|Norteño-sax|e
mexicanhiphop|Q85785117||Mexican hip-hop|e
mexicanpop|Q6826078||Mexican pop music|e
sierrena|Q101440473|Musique sierreña mexicaine|Sierreño|e
technobanda|Q10932272|Technobanda||e
tamborazo|Q6138490|Tamborazo||e
nasheed|Q783874|Nachid|Nasheed|e
rockkapak|Q12702016||Rock kapak|e
malaysianhiphop|Q6742056||Malaysian hip-hop|e
upliftingtrance|Q1136765|Uplifting trance|Uplifting trance|e
dutchjazz|Q2558340|Jazz néerlandais|Dutch jazz|e
levenslied|Q2138639|Levenslied|Levenslied|e
dutchhiphop|Q1973965|Nederhop|Dutch hip-hop|e
dutchrock|Q3437864|Rock néerlandais|Rock music in the Netherlands|e
dutchpunk|Q2101808|Punk néerlandais|Dutch Punk|e
blackmetal2|Q132438|Black metal|Black metal|e
joik|Q744327|Joik|Joik|e
symphonicblackmeta|Q1621467|Black metal symphonique|Symphonic black metal|e
nightcore|Q3876770|Nightcore|Nightcore|e
cybermetal|Q3008122|Cyber metal|Cyber metal|e
norwegianrock|Q3437862|Rock norvégien|Rock music in Norway|e
russmusic|Q55641646|Russemusikk|Russ music|e
tromstechnoscene|Q7845403||Tromsø techno scene|e
dohori|Q25620807||Dohori|e
kapahaka|Q3192842|Kapa haka|Kapa haka|e
newzealandrockmusi|Q3437867|Rock néo-zélandais|Rock music in New Zealand|e
huayno|Q2307786|Huayno|Huayno|e
marinera|Q222445|Marinera|Marinera|e
musicacriolla|Q6950428|Música criolla|Música criolla|e
peruviancumbia|Q7171184|Cumbia péruvienne|Peruvian cumbia|e
peruvianrock|Q3437873|Rock péruvien|Peruvian rock|e
manilasound|Q6749708||Manila sound|e
pinoyrock|Q3388814|Pinoy rock|Pinoy rock|e
kundiman|Q6444335||Kundiman|e
bangladeshirock|Q4855483||Bangladeshi rock|e
pakistanirock|Q7125918||Pakistani rock|e
pakistanihiphop|Q7125896||Pakistani hip-hop|e
seashanty|Q1195253|Chant de marins|Sea shanty|e
sungpoetry|Q1519864|Poésie chantée|Sung poetry|e
polishhiphop|Q2102553|Hip-hop polonais|Polish hip-hop|e
polishrockmusic|Q7210075||Rock music in Poland|e
polishreggae|Q7210069||Polish reggae|e
cantealentejano|Q19754215|Cante alentejano|Cante Alentejano|e
portugueserock|Q3092733|Rock portugais|Rock music in Portugal|e
hiphoptuga|Q3135807|Hip-hop tuga|Hip-hop tuga|e
coimbrafado|Q5141514|Fado de Coimbra|Coimbra fado|e
paraguayanpolka|Q7134728|Polka paraguayenne|Paraguayan polka|e
manele|Q642983|Manele|Manele|e
romanianfolkmusic|Q12736123||Romanian traditional music|e
popcornmusic|Q109378734||Popcorn (Romanian music style)|e
romanianhiphop|Q3419345|Hip-hop roumain|Romanian hip-hop|e
romanianrock|Q7362666||Rock music in Romania|e
balkanbrass|Q805044||Balkan brass|e
hardbass|Q28458027|Hardbass|Hardbass|e
russianromance|Q4400837||Russian romance|e
russianjazz|Q132200384||Russian jazz|e
vikingmetal|Q213149|Viking metal|Viking metal|e
martialindustrial|Q1078010|Martial industrial|Martial industrial|e
swedishdeathmetal|Q2682013||Swedish death metal|e
skweee|Q888137|Skweee|Skweee|e
progg|Q1775316|Progg|Progg|e
epadunk|Q115890848||Epadunk|e
swedishhiphop|Q204067|Hip-hop suédois|Swedish hip-hop|e
swedishpunk|Q7260406|Punk suédois|Punk in Sweden|e
slovenianhiphop|Q7541854|Hip-hop slovène|Slovenian hip-hop|e
slovakhiphop|Q3785733||Slovak hip-hop|e
kaseko|Q610022|Kaseko|Kaseko|e
baithakgana|Q4848738||Baithak Gana|e
cumbiasalvadorena|Q5794686|Cumbia salvadorienne||e
thaipop|Q3328764|Musique string|Thai pop music|e
thairock|Q3304143|Rock thaïlandais|Thai rock|e
thaihiphop|Q6654795||Thai hip-hop|e
ottomanclassicalmu|Q1518063||Ottoman music|e
turkishhiphop|Q2464833|Hip-hop turc|Turkish hip-hop|e
bozlak|Q2537800||Bozlak|e
taiwaneserock|Q7676623||Taiwanese rock|e
tanzanianhiphop|Q7684171||Tanzanian hip-hop|e
ukrainianrock|Q2370159|Rock ukrainien|Rock music in Ukraine|e
ukrainianhiphop|Q7878542||Ukrainian hip-hop|e
ukrainianpop|Q16152327||Pop music in Ukraine|e
ukrainianmetal|Q19901725|Heavy metal ukrainien|Ukrainian metal|e
popmusic|Q37073|Pop (musique)|Pop music|e
progressiverock|Q49451|Rock progressif|Progressive rock|e
newwave|Q187760|New wave|New wave music|e
bluesrock|Q193355|Blues rock|Blues rock|e
doommetal|Q186170|Doom metal|Doom metal|e
gothicmetal|Q178145|Metal gothique|Gothic metal|e
ambientmusic|Q193207|Ambient|Ambient music|e
glamrock|Q76092|Glam rock|Glam rock|e
gothicrock|Q485395|Rock gothique|Gothic rock|e
synthpop|Q1298934|Synthpop|Synth-pop|e
artrock|Q217467|Art rock|Art rock|e
grindcore|Q188534|Grindcore|Grindcore|e
speedmetal|Q211723|Speed metal|Speed metal|e
britishinvasion|Q211418|British Invasion|British Invasion|e
industrialmusic|Q487965|Musique industrielle|Industrial music|e
electronicrock|Q325504|Rock électronique|Electronic rock|e
oi|Q274401|Oi!|Oi!|e
electropop|Q188450|Electropop|Electropop|e
breakbeat|Q663519|Breakbeat|Breakbeat|e
newromantic|Q597240|Nouveaux Romantiques|New Romantic|e
spacerock|Q236913|Space rock|Space rock|e
anarchopunk|Q486365|Anarcho-punk|Anarcho-punk|e
djent|Q2532560|Djent|Djent|e
industrialrock|Q968730|Rock industriel|Industrial rock|e
jungle|Q1102161|Jungle (musique)|Jungle music|e
synthwave|Q19938910|Synthwave|Synthwave|e
deathdoom|Q2089511|Death-doom|Death-doom|e
canterburyscene|Q727803|École de Canterbury|Canterbury scene|e
folkpunk|Q1425661|Punk folk|Folk punk|e
happyhardcore|Q339906|Happy hardcore|Happy hardcore|e
celticpunk|Q1990122|Punk celtique|Celtic punk|e
hinrg|Q606393|Hi-NRG|Hi-NRG|e
musichall|Q940462|Music-hall|Music hall|e
progressivehouse|Q915152|House progressive|Progressive house|e
pubrock|Q1431327|Pub rock|Pub rock (United Kingdom)|e
bigbeat|Q858579|Big beat|Big beat|e
folktronica|Q1435509|Folktronica|Folktronica|e
goregrind|Q1147692|Goregrind|Goregrind|e
alternativedance|Q2187392|Indie dance|Alternative dance|e
dbeat|Q1151260|D-beat|D-beat|e
loungemusic|Q1141081|Lounge (musique)|Lounge music|e
electronicore|Q2084353|Electronicore|Electronicore|e
ragarock|Q1702909|Raga rock|Raga rock|e
sophistipop|Q264289|Sophisti-pop|Sophisti-pop|e
artpop|Q25094849|Art pop|Art pop|e
britishblues|Q918542|British blues boom|British blues|e
etherealwave|Q284543|Heavenly voices|Ethereal wave|e
liquiddrumandbass|Q2082572|Liquid funk|Liquid drum and bass|e
ambienthouse|Q2465085|Ambient house|Ambient house|e
boogierock|Q2266376|Boogie rock|Boogie rock|e
funkyhouse|Q949369|Funky house|Funky house|e
streetpunk|Q383615|Street punk|Street punk|e
futurehouse|Q20021059|Future house|Future house|e
hardhouse|Q1585015|Hard house|UK hard house|e
newrave|Q1995980|New rave|New rave|e
powerelectronics|Q2687544|Power electronics|Power electronics (music genre)|e
tweepop|Q370778|Twee pop|Twee pop|e
darkstep|Q1166321|Darkstep|Darkstep|e
bassline|Q4846346|Bassline|Bassline (music genre)|e
speedgarage|Q780517|Speed garage|Speed garage|e
modrevival|Q2280273|Mod revival|Mod revival|e
raggajungle|Q2710523|Ragga jungle|Ragga jungle|e
alternativepop|Q95469495|Pop alternative|Alternative pop|e
brokenbeat|Q2406633|Broken beat|Broken beat|e
freakbeat|Q2607836|Freakbeat|Freakbeat|e
nuskoolbreaks|Q1756101|Nu skool breaks|Nu skool breaks|e
ukrap|Q469343|Hip-hop britannique|UK rap|e
freeformhardcore|Q2181965|Freeform hardcore||e
futuregarage|Q5510816|Future garage|Future garage|e
industrialtechno|Q29480448|Techno industrielle|Industrial techno|e
jazzstep|Q9011351|Jazzstep|Jazzstep|e
ukfunky|Q9364028|UK funky|UK funky|e
britishjazz|Q4971384|Jazz britannique|British jazz|e
ukbass|Q2346991|UK bass|UK bass|e
puirtabeul|Q1540495||Puirt à beul|e
bleeptechno|Q106522080|Bleep techno|Bleep techno|e
britishdanceband|Q4971320||British dance band|e
bothyballad|Q4948714||Bothy ballad|e
punknroll|Q1307555|Punk 'n' roll||e
scottishhiphop|Q7438078||Scottish hip-hop|e
scottishfolkmusic|Q17018487||Scottish folk music|e
welshhiphop|Q112958001||Welsh hip-hop|e
britishsoul|Q4971454||British soul|e
rockandroll|Q7749|Rock 'n' roll|Rock and roll|e
rhythmandblues|Q45981|Rhythm and blues|Rhythm and blues|e
hardrock|Q83270|Hard rock|Hard rock|e
alternativerock|Q11366|Rock alternatif|Alternative rock|e
numetal|Q263734|Nu metal|Nu metal|e
housemusic|Q20502|House music|House music|e
deathmetal|Q483251|Death metal|Death metal|e
hardcorepunk|Q10922|Punk hardcore|Hardcore punk|e
techno|Q170611|Techno|Techno|e
poprock|Q484641|Pop rock|Pop rock|e
ragtime|Q185652|Ragtime|Ragtime|e
folkrock|Q186472|Folk rock|Folk rock|e
progressivemetal|Q484344|Metal progressif|Progressive metal|e
alternativemetal|Q20378|Metal alternatif|Alternative metal|e
industrialmetal|Q208494|Metal industriel|Industrial metal|e
swing|Q203775|Swing (musique)|Swing music|e
metalcore|Q183862|Metalcore|Metalcore|e
glammetal|Q188539|Glam metal|Glam metal|e
garagerock|Q211573|Garage rock|Garage rock|e
newagemusic|Q213121|New age (musique)|New-age music|e
groovemetal|Q241662|Groove metal|Groove metal|e
poppunk|Q487914|Pop punk|Pop-punk|e
countryrock|Q613408|Country rock|Country rock|e
spirituals|Q212024|Negro spiritual|Spirituals|e
trapmusic|Q2913982|Trap (musique)|Trap music|e
dancepop|Q211756|Dance-pop|Dance-pop|e
deathcore|Q475221|Deathcore|Deathcore|e
noiserock|Q181861|Noise rock|Noise rock|e
posthardcore|Q377910|Post-hardcore|Post-hardcore|e
raprock|Q877693|Rap rock|Rap rock|e
softrock|Q217191|Soft rock|Soft rock|e
experimentalrock|Q1641839|Rock expérimental|Experimental rock|e
funkmetal|Q667659|Funk metal|Funk metal|e
postgrunge|Q379671|Post-grunge|Post-grunge|e
stonerrock|Q617240|Stoner rock|Stoner rock|e
vaporwave|Q15733887|Vaporwave|Vaporwave|e
boogiewoogie|Q212952|Boogie-woogie (musique)|Boogie-woogie|e
christianmetal|Q822914|Metal chrétien|Christian metal|e
riotgrrrl|Q677542|Riot grrrl|Riot grrrl|e
christianrock|Q753520|Rock chrétien|Christian rock|e
cooljazz|Q327547|Cool jazz|Cool jazz|e
easylistening|Q848399|Easy listening|Easy listening|e
gangstarap|Q753679|Gangsta rap|Gangsta rap|e
experimentalmusic|Q1640319|Musique expérimentale|Experimental music|e
sludgemetal|Q720959|Sludge metal|Sludge metal|e
crustpunk|Q825769|Crust punk|Crust punk|e
neoclassicalmetal|Q725011|Metal néo-classique|Neoclassical metal|e
postmetal|Q41343|Post-metal|Post-metal|e
powerpop|Q837837|Power pop|Power pop|e
bubblegummusic|Q997481|Bubblegum pop|Bubblegum music|e
nowave|Q823080|No wave|No wave|e
rapmetal|Q856872|Rap metal|Rap metal|e
baroquepop|Q46046|Pop baroque|Baroque pop|e
dreampop|Q592330|Dream pop|Dream pop|e
skapunk|Q460674|Ska punk|Ska punk|e
screamo|Q11363|Screamo|Screamo|e
acidrock|Q236932|Acid rock|Acid rock|e
funkrock|Q835891|Funk rock|Funk rock|e
mathrock|Q1132152|Math rock|Math rock|e
skiffle|Q606089|Skiffle|Skiffle|e
southernrock|Q852767|Rock sudiste|Southern rock|e
acidhouse|Q341364|Acid house|Acid house|e
alternativehiphop|Q438503|Hip-hop alternatif|Alternative hip-hop|e
contemporaryfolkmu|Q106298881|Folk contemporain|Contemporary folk music|e
hardbop|Q181010|Hard bop|Hard bop|e
horrorpunk|Q830325|Horror punk|Horror punk|e
teenpop|Q739138|Teen pop|Teen pop|e
technicaldeathmeta|Q1076092|Death metal technique|Technical death metal|e
deltablues|Q1127539|Delta blues|Delta blues|e
dronemetal|Q1433387|Drone doom|Drone metal|e
indiefolk|Q1317816|Indie folk|Indie folk|e
surfmusic|Q220830|Surf music|Surf music|e
darkambient|Q756956|Dark ambient|Dark ambient|e
protopunk|Q27190|Protopunk|Proto-punk|e
crunk|Q936573|Crunk|Crunk|e
eastcoasthiphop|Q876171|Rap East Coast|East Coast hip-hop|e
mashup|Q48445|Mashup (musique)|Mashup (music)|e
chicagoblues|Q1071873|Chicago blues|Chicago blues|e
crossoverthrash|Q932977|Crossover thrash|Crossover thrash|e
gfunk|Q1045541|G-funk|G-funk|e
tinpanalley|Q1121111|Tin Pan Alley|Tin Pan Alley|e
countryblues|Q649823|Blues traditionnel|Country blues|e
hardcorehiphop|Q966564|Rap hardcore|Hardcore hip-hop|e
janglepop|Q1190565|Jangle pop|Jangle pop|e
jazzrap|Q255406|Hip-hop jazz|Jazz rap|e
mathcore|Q616679|Mathcore|Mathcore|e
smoothjazz|Q831354|Smooth jazz|Smooth jazz|e
turntablism|Q1046801|Turntablism|Turntablism|e
avantgardejazz|Q790188|Avant-garde jazz|Avant-garde jazz|e
battlerap|Q12302979|Battle (confrontation artistique)|Battle rap|e
dancepunk|Q1643549|Dance-punk|Dance-punk|e
countrypop|Q2280497|Country pop|Country pop|e
drill|Q15697534|Drill (musique)|Drill music|e
deathrock|Q1164252|Death rock|Deathrock|e
horrorcore|Q1139136|Horrorcore|Horrorcore|e
psychobilly|Q13627677|Psychobilly|Psychobilly|e
skatepunk|Q828305|Skate punk|Skate punk|e
heartlandrock|Q747717|Heartland rock|Heartland rock|e
instrumentalrock|Q1650296|Rock instrumental|Instrumental rock|e
melodichardcore|Q542703|Hardcore mélodique|Melodic hardcore|e
oldschoolhiphop|Q868855|Hip-hop old-school|Old-school hip-hop|e
nintendocore|Q2035976|Nintendocore|Nintendocore|e
chillwave|Q2626684|Chillwave|Chillwave|e
emorap|Q12362064|Rap emo|Emo rap|e
electricblues|Q640097|Blues électrique|Electric blues|e
glitch|Q1100989|Glitch (musique)|Glitch (music)|e
poprap|Q2572585|Pop-rap|Pop rap|e
jazzfunk|Q38656|Jazz-funk|Jazz-funk|e
latinrock|Q185162|Rock latino|Latin rock|e
postdisco|Q1190485|Post-disco|Post-disco|e
westernswing|Q1730388|Western swing|Western swing|e
alternativecountry|Q438476|Country alternative|Alternative country|e
psychedelicfolk|Q1500364|Folk psychédélique|Psychedelic folk|e
jumpblues|Q1515757|Jump blues|Jump blues|e
melodicmetalcore|Q4490718|Metalcore mélodique|Melodic metalcore|e
neopsychedelia|Q703778||Neo-psychedelia|e
noisepop|Q2545135|Noise pop|Noise pop|e
stridepiano|Q181897|Piano stride|Stride (music)|e
artpunk|Q659599|Art punk|Art punk|e
contemporarychrist|Q1379958|Musique chrétienne contemporaine|Contemporary Christian music|e
dancerock|Q2281409|Dance-rock|Dance-rock|e
dronemusic|Q650316|Drone (musique)|Drone music|e
hiphouse|Q601235|Hip-house|Hip house|e
glampunk|Q1123745|Glam punk|Glam punk|e
garagepunk|Q2296495|Garage punk|Garage punk (fusion genre)|e
moombahton|Q21092|Moombahton|Moombahton|e
texasblues|Q1271752|Texas blues|Texas blues|e
gypsypunk|Q2715283|Gypsy punk|Gypsy punk|e
psychedelicpop|Q383982|Pop psychédélique|Psychedelic pop|e
queercore|Q930995|Queercore|Queercore|e
rootsrock|Q1929352|Roots rock|Roots rock|e
antifolk|Q574651|Anti-folk|Anti-folk|e
boombap|Q529742|Boom bap|Boom bap|e
deathgrind|Q888612|Deathgrind|Deathgrind|e
outlawcountry|Q964658|Outlaw country|Outlaw country|e
piedmontblues|Q1109497|Piedmont blues|Piedmont blues|e
southernhiphop|Q1253172||Southern hip-hop|e
comedyrock|Q1391336|Comedy rock|Comedy rock|e
undergroundhiphop|Q965635|Hip-hop underground|Underground hip-hop|e
comedyhiphop|Q602646|Comedy hip hop|Comedy hip-hop|e
cowpunk|Q2268922|Cowpunk|Cowpunk|e
politicalhiphop|Q969663|Rap politique|Political hip-hop|e
powerviolence|Q1784106|Powerviolence|Powerviolence|e
psychedelicsoul|Q2743435|Soul psychédélique|Psychedelic soul|e
punkblues|Q2551540|Punk blues|Punk blues|e
souljazz|Q1615483|Soul jazz|Soul jazz|e
boogaloo|Q892958|Boogaloo|Boogaloo|e
christianpunk|Q63885|Punk chrétien|Christian punk|e
countryrap|Q2706919|Country rap|Country rap|e
freestylemusic|Q655514|Freestyle (genre musical)|Freestyle music|e
miamibass|Q546206|Miami bass|Miami bass|e
oldtimemusic|Q972424|Old-time music|Old-time music|e
operaticpop|Q2336819||Operatic pop|e
urbancontemporary|Q2529400|Urban|Urban contemporary music|e
bitpop|Q773880|Bitpop|Bitpop|e
classicfemaleblues|Q1309336|Blues féminin|Classic female blues|e
christianhiphop|Q2238236|Hip-hop chrétien|Christian hip-hop|e
ghettotech|Q1521688|Ghettotech|Ghettotech|e
slowcore|Q1490170|Slowcore|Slowcore|e
sunshinepop|Q2461933|Sunshine pop|Sunshine pop|e
tribalhouse|Q202925|Tribal house|Tribal house|e
swamprock|Q675553||Swamp rock|e
wizardrock|Q3296134|Wizard rock|Wizard rock|e
geekrock|Q2324411|Geek rock|Geek rock|e
illbient|Q1658757|Illbient|Illbient|e
louisianablues|Q515074|Louisiana blues|Louisiana blues|e
jerseyclub|Q4965901|Jersey club|Jersey club|e
memphisblues|Q509901|Memphis blues|Memphis blues|e
memphisrap|Q6010117|Scène hip-hop de Memphis|Memphis rap|e
pianorock|Q2090023|Piano rock||e
quietstorm|Q2746831|Quiet storm|Quiet storm|e
swampblues|Q534606|Swamp blues|Swamp blues|e
soulblues|Q2521569|Soul blues|Soul blues|e
chicanorap|Q1399695|Chicano rap|Chicano rap|e
choppedandscrewed|Q2261628|Chopped and screwed|Chopped and screwed|e
midwestemo|Q39052425||Midwest emo|e
lowercase|Q310871|Lowercase|Lowercase (music)|e
paisleyunderground|Q1432934|Paisley Underground|Paisley Underground|e
nerdcore|Q1754592|Nerdcore|Nerdcore|e
southernsoul|Q1567032|Southern soul|Southern soul|e
swingrevival|Q447962|Neo-swing|Swing revival|e
bakersfieldsound|Q804401|Bakersfield sound|Bakersfield sound|e
christianhardcore|Q2225757|Hardcore chrétien|Christian hardcore|e
conscioushiphop|Q141459||Conscious hip hop|e
latinhouse|Q3056538|Latin house|Latin house|e
neworleansblues|Q516568||New Orleans blues|e
reggaerock|Q7308175|Reggae rock|Reggae rock|e
divahouse|Q3032212|Diva house|Diva house|e
footwork|Q5466607|Footwork (musique)|Footwork (genre)|e
melodicblackmetal|Q2997058||Melodic black metal|e
palmdesertscene|Q3322869||Palm Desert Scene|e
pluggmusic|Q109382160|Plugg music|Plugg|e
sacredharp|Q7397088|Sacred Harp|Sacred Harp|e
brostep|Q20903||Brostep|e
bouncemusic|Q4949812|Bounce music|Bounce music|e
christianalternati|Q5110298|Rock alternatif chrétien|Christian alternative rock|e
glitchhop|Q3108920|Glitch-hop|Glitch hop|e
pianoblues|Q2603965|Piano blues|Piano blues|e
emopop|Q3724735|Emo pop|Emo pop|e
industrialhiphop|Q2004156|Hip-hop industriel|Industrial hip-hop|e
honkytonk|Q3140141|Honky tonk (musique)|Honky tonk music|e
slackerrock|Q108123046|Slacker rock|Slacker rock|e
newyorkhardcore|Q1983116|Scène hardcore de New York|New York hardcore|e
sleazerock|Q1785028|Sleaze rock||e
baltimoreclub|Q4852979|Baltimore club|Baltimore club|e
chicagosoul|Q1269729|Chicago soul|Chicago soul|e
jazzpop|Q2104067||Jazz pop|e
minneapolissound|Q6868046|Minneapolis sound|Minneapolis sound|e
postblackmetal|Q1878514||Post-black metal|e
protometal|Q15141477|Proto-metal||e
trapmetal|Q55644985|Trap metal|Trap metal|e
reddirt|Q3422697|Red dirt (musique)|Red dirt music|e
southerngospel|Q2022163|Southern gospel|Southern gospel|e
experimentalhiphop|Q5421158|Hip-hop expérimental||e
gospelblues|Q3111428|Gospel blues|Gospel blues|e
outsiderhouse|Q18358879|Outsider house|Outsider house|e
progressivepsytran|Q2385862|Progressive psytrance|Progressive psytrance|e
detroitrock|Q904500|Scène rock de Détroit|Detroit rock|e
easycore|Q3046632|Easycore||e
floridadeathmetal|Q1430045||Florida death metal|e
latinhiphop|Q3827483|Hip-hop latino|Latin hip-hop|e
riddim|Q65065491|Riddim (musique)|Riddim (genre)|e
smoothsoul|Q3963051||Smooth soul|e
bedroompop|Q28746819||Bedroom pop|e
bostonhardcore|Q3643031||Boston hardcore|e
chicagohardcore|Q3476584|Scène hardcore de Chicago|Chicago hardcore|e
digicore|Q107515261|Digicore|Digicore|e
houstonhiphop|Q1849006|Scène hip-hop de Houston|Houston hip-hop|e
nativeamericanhiph|Q6979961||Native American hip-hop|e
traditionalbluegra|Q7832321||Traditional bluegrass|e
vocaljazz|Q1530455|Jazz vocal||e
atlantahiphop|Q4816198|Scène hip-hop d'Atlanta|Atlanta hip-hop|e
brooklyndrill|Q104847359||Brooklyn drill|e
chicanopunk|Q17176205|Chicano punk||e
chicagohiphop|Q2963337|Scène hip-hop de Chicago|Chicago hip-hop|e
dmvhiphop|Q7293809|DMV (musique)|DMV hip-hop|e
livetronica|Q6658771|Livetronica|Livetronica|e
newmexicomusic|Q18217098|Musique du Nouveau-Mexique|New Mexico music|e
pluggnb|Q111133885||Pluggnb|e
sass|Q106594784||Sass (music)|e
beachmusic|Q4875789||Beach music|e
chicagodrill|Q115691081||Chicago drill|e
collegiateacappell|Q5146983||Collegiate a cappella|e
crackrocksteady|Q116148184||Crack rock steady|e
christianrb|Q18391540||Christian R&B|e
nerdfolk|Q19672555||Nerd-folk|e
neonpoppunk|Q25099691||Neon pop-punk|e
oldtimefiddle|Q7085499||Old time fiddle|e
neworleanssoul|Q16873176||New Orleans soul|e
scamrap|Q122143484||Scam rap|e
uruguayanrock|Q7901509|Rock uruguayen|Uruguayan rock|e
gaitazuliana|Q535328|Gaita zuliana|Gaita zuliana|e
venezuelanrock|Q7919872||Venezuelan rock|e
vinahouse|Q109538574||Vinahouse|e
vietnameserock|Q3437891|Rock vietnamien||e
vietnamesehiphop|Q111209370|Hip-hop vietnamien||e
maskandi|Q6783396||Maskandi|e
zimdancehall|Q17108017||Zimdancehall|e
zimbabweanhiphop|Q8072085||Zimbabwean hip-hop|e`.split(`
`).filter(Boolean).map(e=>{let[t,n,r,i,a]=e.split(`|`);return[t,{qid:n,fr:r||null,en:i||null,exact:a===`e`}]})),yd=e=>new Promise(t=>setTimeout(t,e)),bd=(e,t)=>{try{let n=JSON.parse(localStorage.getItem(e)||`null`);if(n&&Date.now()-n.at<t*864e5)return n}catch{}return null},xd=(e,t)=>{try{localStorage.setItem(e,JSON.stringify({at:Date.now(),v:t}))}catch{}},Sd=e=>u(String(e||``).replace(/\s*[([].*?[)\]]/g,``)),Cd=typeof location<`u`&&new URLSearchParams(location.search).has(`mock`),wd=1150,Td=0,Ed=Promise.resolve();function Dd(e){let t=async()=>{for(let t=0;t<2;t++){let n=Math.max(0,Td+wd-Date.now());n&&await yd(n),Td=Date.now();let r=new AbortController,i=setTimeout(()=>r.abort(),9e3);try{let n=await fetch(`https://musicbrainz.org/ws/2/`+e+(e.includes(`?`)?`&`:`?`)+`fmt=json`,{signal:r.signal});if(clearTimeout(i),n.status===503&&t===0){await yd(2500);continue}if(!n.ok)throw Error(`musicbrainz `+n.status);return await n.json()}catch(e){if(clearTimeout(i),t===1)throw e;await yd(1500)}}},n=Ed.then(t,t);return Ed=n.catch(()=>{}),n}var Od=e=>String(e).replace(/["\\]/g,` `),kd=new Map;function Ad(e){let t=`ph17mb:`+P(e);if(kd.has(t))return kd.get(t);let n=bd(t,30);if(n){let e=Promise.resolve(n.v);return kd.set(t,e),e}let r=(async()=>{if(Cd)return null;let t=await Dd(`release-group/?query=${encodeURIComponent(`releasegroup:"${Od(e.t)}" AND artist:"${Od(e.a)}"`)}&limit=6`),n=t&&t[`release-groups`]||[],r=Sd(e.t),i=t=>(t[`artist-credit`]||[]).some(t=>{let n=u(t.name||t.artist&&t.artist.name||``),r=u(e.a);return n&&r&&(r.includes(n)||n.includes(r)||String(e.a).split(/\s+/).map(u).some(e=>e.length>3&&n.includes(e)))}),a=n.find(e=>e.score>=70&&Sd(e.title)===r&&i(e))||n.find(e=>e.score>=85&&(Sd(e.title).includes(r)||r.includes(Sd(e.title)))&&i(e));if(!a)return null;let o=await Dd(`release-group/${a.id}?inc=url-rels+releases`),s=o&&o.relations||[],c=e=>{let t=s.find(t=>t.type===e&&t.url&&t.url.resource);return t?t.url.resource:null},l=c(`discogs`),d=c(`wikidata`),f=(o&&o.releases||[]).filter(e=>e.status!==`Bootleg`).sort((e,t)=>String(e.date||`9999`).localeCompare(String(t.date||`9999`))),p=e=>{let t=l?e.exec(l):null;return t?+t[1]:null};return{rg:a.id,title:a.title,date:a[`first-release-date`]||null,type:a[`primary-type`]||null,discogsMaster:p(/\/master\/(\d+)/),discogsRelease:p(/\/release\/(\d+)/),wikidata:d&&(/(Q\d+)/.exec(d)||[])[1]||null,release:f.length?f[0].id:null}})();return kd.set(t,r),r.then(e=>xd(t,e),()=>kd.delete(t)),r}var jd={producer:j(`Production`),engineer:j(`Ingénierie du son`),audio:j(`Ingénierie du son`),mix:j(`Mixage`),recording:j(`Enregistrement`),mastering:j(`Mastering`),arranger:j(`Arrangements`),orchestrator:j(`Orchestration`),conductor:j(`Direction`),"design/illustration":j(`Pochette`),design:j(`Pochette`),illustration:j(`Illustration`),photography:j(`Photographie`),"art direction":j(`Direction artistique`),"liner notes":j(`Texte de pochette`),composer:j(`Composition`),lyricist:j(`Paroles`),writer:j(`Écriture`),vocal:j(`Chant`),programming:j(`Programmation`),remixer:j(`Remix`),performer:j(`Interprétation`),"chorus master":j(`Chœurs`)},Md={piano:j(`Piano`),guitar:j(`Guitare`),"electric guitar":j(`Guitare électrique`),"acoustic guitar":j(`Guitare acoustique`),"bass guitar":j(`Basse`),"electric bass guitar":j(`Basse`),bass:j(`Basse`),"double bass":j(`Contrebasse`),drums:j(`Batterie`),"drum set":j(`Batterie`),percussion:j(`Percussions`),saxophone:j(`Saxophone`),"tenor saxophone":j(`Saxophone ténor`),"alto saxophone":j(`Saxophone alto`),"baritone saxophone":j(`Saxophone baryton`),trumpet:j(`Trompette`),trombone:j(`Trombone`),flute:j(`Flûte`),keyboard:j(`Claviers`),synthesizer:j(`Synthétiseur`),organ:j(`Orgue`),"hammond organ":j(`Orgue Hammond`),"electric piano":j(`Piano électrique`),"rhodes piano":j(`Fender Rhodes`),violin:j(`Violon`),cello:j(`Violoncelle`),strings:j(`Cordes`),vibraphone:j(`Vibraphone`),clarinet:j(`Clarinette`),"bass clarinet":j(`Clarinette basse`),horn:j(`Cor`),harp:j(`Harpe`),congas:j(`Congas`),"lead vocals":j(`Chant`),"background vocals":j(`Chœurs`),vocals:j(`Chant`)},Nd=e=>{let t=(e.attributes||[]).map(e=>String(e).toLowerCase());if(e.type===`instrument`)return t.length?t.map(e=>Md[e]||e.charAt(0).toUpperCase()+e.slice(1)).join(`, `):j(`Instruments`);if(e.type===`vocal`){let e=t.find(e=>Md[e]);return e?Md[e]:j(`Chant`)}return jd[e.type||``]||null},Pd=new Map;function Fd(e){let t=`ph17cr:`+P(e);if(Pd.has(t))return Pd.get(t);let n=bd(t,30);if(n){let e=Promise.resolve(n.v);return Pd.set(t,e),e}let r=(async()=>{let t=await Ad(e);if(!t||!t.release)return t?{mb:t}:null;let n=await Dd(`release/${t.release}?inc=labels+artist-rels+recordings+recording-level-rels+artist-credits`),r=new Map,i=(e,t)=>{e&&t&&(r.has(e)||r.set(e,new Set),r.get(e).add(t))};(n.relations||[]).forEach(e=>e.artist&&i(Nd(e),e.artist.name)),(n.media||[]).forEach(e=>(e.tracks||[]).forEach(e=>(e.recording&&e.recording.relations||[]).forEach(e=>e.artist&&i(Nd(e),e.artist.name))));let a=(n[`label-info`]||[])[0]||{},o=[`Production`,`Arrangements`,`Enregistrement`,`Ingénierie du son`,`Mixage`,`Mastering`],s=[...r.entries()].map(([e,t])=>({role:e,names:[...t].slice(0,8)})).sort((e,t)=>(o.indexOf(e.role)+1||50)-(o.indexOf(t.role)+1||50)||t.names.length-e.names.length).slice(0,18),c=[...new Set((n.media||[]).map(e=>e.format).filter(Boolean))].join(` + `);return{mb:t,label:a.label?a.label.name:null,catno:a[`catalog-number`]||null,country:n.country||null,date:n.date||t.date||null,format:c||null,credits:s,url:`https://musicbrainz.org/release/`+t.release}})();return Pd.set(t,r),r.then(e=>xd(t,e),()=>Pd.delete(t)),r}var Id=(e=ne())=>[...new Set([e,`en`,`fr`])],Ld=e=>ne()===`fr`?e:e+`:`+ne();async function Rd(e,t){let n=await(await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${e}&props=sitelinks&sitefilter=${t.map(e=>e+`wiki`).join(`|`)}&format=json&origin=*`)).json(),r=n&&n.entities&&n.entities[e]&&n.entities[e].sitelinks||{},i={};for(let e of t)r[e+`wiki`]&&(i[e]=r[e+`wiki`].title);return i}function zd(e,t){let n=String(e||``).replace(/\s+/g,` `).match(/[^.!?。！？]+(?:[.!?]+(?=\s|$)|[。！？]+|$)/g)||[],r=``;for(let e of n){let n=e.trim();if(n){if(r&&r.length+n.length>t)break;r+=(r&&!/[。！？]$/.test(r)?` `:``)+n}}return r.length>t+60?r.slice(0,t).replace(/\s+\S*$/,``)+`…`:r}async function Bd(e,t){let n=await fetch(`https://${e}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g,`_`))}`);if(!n.ok)return null;let r=await n.json();return!r||r.type===`disambiguation`||!r.extract?null:{text:r.extract,url:r.content_urls&&r.content_urls.desktop&&r.content_urls.desktop.page||`https://${e}.wikipedia.org/wiki/${encodeURIComponent(t)}`,lang:e,title:r.title}}function Vd(e,t,n,r=null){let i=Ld(`ph17wg:`+e);if(Hd.has(i))return Hd.get(i);let a=bd(i,30);if(a&&(a.v||Date.now()-a.at<2592e5)){let e=Promise.resolve(a.v);return Hd.set(i,e),e}let o=(async()=>{if(Cd)return null;let e={fr:t,en:n},i=Id();if(r&&!(i[0]in e))try{Object.assign(e,await Rd(r,[i[0]]))}catch{}for(let t of i){let n=e[t];if(n)try{let e=await Bd(t,n);if(e&&e.text.length>80)return e}catch{}}return null})();return Hd.set(i,o),o.then(e=>xd(i,e),()=>Hd.delete(i)),o}var Hd=new Map;function Ud(e){let t=Ld(`ph17wk:`+P(e));if(Hd.has(t))return Hd.get(t);let n=bd(t,30);if(n&&(n.v||Date.now()-n.at<2592e5)){let e=Promise.resolve(n.v);return Hd.set(t,e),e}let r=(async()=>{if(Cd)return null;try{let t=await Promise.race([Ad(e),yd(7e3).then(()=>null)]);if(t&&t.wikidata){let e=Id(),n=await Rd(t.wikidata,e);for(let t of e)if(n[t]){let e=await Bd(t,n[t]);if(e)return e}}}catch{}let t=Sd(e.t),n=String(e.a).split(/\s+/).map(u).filter(e=>e.length>1);for(let r of Id())try{let i=await(await fetch(`https://${r}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(e.t+` `+e.a+` album`)}&srlimit=5&format=json&origin=*`)).json();for(let e of i.query&&i.query.search||[]){if(!Sd(e.title).includes(t))continue;let i=await Bd(r,e.title);if(!i)continue;let a=u(i.text);if(n.some(e=>a.includes(e)))return i}}catch{}return null})();return Hd.set(t,r),r.then(e=>{e||navigator.onLine?xd(t,e):Hd.delete(t)},()=>Hd.delete(t)),r}async function Wd(e,t=420){let n=await Ud(e);return n?{...n,text:zd(n.text,t)}:null}var Gd={Fnac:``,Cultura:``,"E.Leclerc":``},Kd=/^https:\/\/(music|itunes)\.apple\.com\//,qd=/^[A-Za-z0-9_-]{1,40}$/,Jd=(e=``)=>qd.test(e),Yd=(e=``)=>/^https:\/\/[^\s"<>]+$/.test(e)?e:null;function Xd(e,t=``){if(!Jd(t)||!Kd.test(e))return e;try{let n=new URL(e);return n.searchParams.set(`at`,t),n.searchParams.set(`ct`,`tuneaway`),n.toString()}catch{return e}}var Zd=/^\d{1,12}$/,Qd=/^[A-Za-z0-9-]{3,40}-2\d$/,$d=/^https:\/\//,ef={affid:``,merchants:Gd,amazon:``},tf=(e=ef)=>Qd.test(e.amazon)?e.amazon:null,nf=(e,t)=>`https://www.amazon.fr/s?k=`+encodeURIComponent(e+` vinyle`)+`&tag=`+encodeURIComponent(t),rf=(e=ef)=>Jd()||!!tf(e)||Zd.test(e.affid)&&Object.values(e.merchants).some(e=>Zd.test(e));function af(e,t,n=ef){let r=n.merchants[e];return r&&Zd.test(r)&&Zd.test(n.affid)&&$d.test(t)?`https://www.awin1.com/cread.php?awinmid=`+r+`&awinaffid=`+n.affid+`&ued=`+encodeURIComponent(t):t}var of=`2026-12-06`,sf=`tuneaway.app@gmail.com`,cf=[[`mentions`,j(`Mentions légales`)],[`privacy`,j(`Confidentialité`)],[`terms`,j(`Conditions`)]],lf={mentions:[[j(`Éditeur`),j(`Tuneaway est un projet personnel et gratuit, édité par un particulier, à titre non professionnel. Comme la loi le permet (LCEN, article 6), l'éditeur garde l'anonymat : ses coordonnées ont été communiquées à l'hébergeur.`)],[j(`Hébergement du site`),j(`GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.`)],[j(`Comptes et Communauté`),j(`Les comptes, les copies de données et la Communauté sont gérés avec Supabase, Inc. Les données sont stockées dans l'Union européenne.`)],[j(`Musique, pochettes et marques`),j(`Les extraits, pochettes, noms d'artistes et marques appartiennent à leurs titulaires. Les extraits de 30 s sont fournis par Apple Music et Deezer. Les sources de chaque information sont détaillées dans Réglages › Sources & mentions.`)]],privacy:[[j(`En bref`),j(`Pas de publicité, pas de pistage, pas de revente de données. Sans compte, tes données ne quittent pas ton téléphone.`)],[j(`Sans compte`),j(`Ta collection, tes bacs, tes coups de cœur, ton passeport et tes réglages restent dans la mémoire de ton téléphone. Tuneaway n'en reçoit aucune copie.`)],[j(`Avec un compte`),j(`On garde ton e-mail, ton mot de passe (chiffré, jamais lisible) et une copie de tes données pour les retrouver sur tous tes appareils. C'est nécessaire au service que tu demandes en créant un compte.`)],[j(`Communauté`),j(`Ton pseudo, ta photo et les avis que tu publies sont visibles par tout le monde. Un signalement est anonyme pour la personne signalée ; la modération le voit.`)],[j(`Discogs`),j(`Si tu lies ton compte Discogs, un accès est gardé pour importer ta collection et ta wantlist. Tu peux délier à tout moment : l'accès est oublié.`)],[j(`Services utilisés depuis ton téléphone`),j(`Pour les extraits, les pochettes, les histoires et les prix, ton téléphone contacte Apple, Deezer, MusicBrainz, Wikipédia, Wikidata et Discogs. Comme pour tout site, ils voient ton adresse IP. GitHub, qui sert les pages du site, aussi.`)],[j(`Vérification anti-robot`),j(`Quand tu crées un compte ou que tu te connectes, un test de Cloudflare (Turnstile) vérifie que tu n'es pas un programme. Il voit ton adresse IP et des informations techniques sur ton navigateur, seulement à ce moment-là, sans cookie publicitaire.`)],[j(`Cookies et stockage`),j(`Aucun cookie, ni publicitaire ni de mesure d'audience. Seul le stockage nécessaire au fonctionnement est utilisé (tes données, ta langue, ta connexion) : c'est pourquoi il n'y a pas de bandeau à accepter.`)],[j(`Compter les visites`),j(`Pour savoir combien de personnes utilisent Tuneaway, ton téléphone envoie une fois par jour un simple « +1 visite aujourd'hui » à Supabase. Rien d'autre : ni identifiant, ni cookie, ni ce que tu fais dans l'appli. Seul le total de chaque jour est gardé.`)],[j(`Durée`),j(`Tes données en ligne sont gardées tant que ton compte existe. Supprimer ton compte (Réglages › Compte) les efface.`)],[j(`Tes droits`),j(`Tu peux accéder à tes données, les corriger, les effacer, les récupérer (Réglages › Exporter mes données) ou t'opposer à leur utilisation. Tu peux aussi saisir la CNIL (cnil.fr).`)],[j(`Âge minimum`),j(`Il faut avoir 15 ans ou plus pour créer un compte.`)]],terms:[[j(`Le service`),j(`Tuneaway est gratuit : un atlas pour découvrir la musique du monde, avec des extraits de 30 s, une collection et une Communauté. Il peut évoluer, être interrompu ou s'arrêter.`)],[j(`Ton compte`),j(`Il faut avoir 15 ans ou plus. Un compte par personne ; tu es responsable de ton mot de passe.`)],[j(`Ce que tu publies`),j(`Tu restes l'auteur de tes avis et de ta photo. En les publiant, tu autorises Tuneaway à les afficher dans l'app tant qu'ils sont en ligne. Tu peux les supprimer quand tu veux.`)],[j(`Interdit`),j(`Les contenus illégaux, haineux ou violents, le harcèlement, les informations personnelles sur d'autres personnes, la publicité, le spam et les contenus dont tu n'as pas les droits.`)],[j(`Modération`),j(`Chacun peut signaler un avis, une photo ou un profil. Après 3 signalements de personnes différentes, le contenu est masqué en attendant une vérification. Son auteur le voit encore, avec la mention « Masqué ». En cas de manquements graves ou répétés, un compte peut être suspendu.`)],[j(`Contester une décision`),j(`Si ton contenu a été masqué ou ton compte suspendu, tu peux contester en écrivant au contact ci-dessous. La décision est revue et sa raison t'est expliquée.`)],[j(`Prix et liens`),j(`Les prix viennent de Discogs, en direct, à titre indicatif : ils ne sont jamais garantis. Tuneaway ne vend rien ; l'achat se fait chez le vendeur, à ses conditions.`)],[j(`Responsabilité`),j(`Tuneaway est fourni tel quel, sans garantie de disponibilité. Les informations viennent de sources publiques et peuvent contenir des erreurs.`)],[j(`Droit applicable`),j(`Ces conditions sont soumises au droit français.`)]]};function uf(e=`mentions`){let t=I(`div`,`sh-pad legal`);t.append(I(`div`,`kick`,k(`Légal`)),I(`h2`,`sh-h`,`Tuneaway`));let n=I(`div`,`seg legal-seg`);n.setAttribute(`role`,`tablist`),n.setAttribute(`aria-label`,k(`Légal`));let r=I(`div`,`legal-body`),i=e,a=()=>{n.querySelectorAll(`button`).forEach(e=>{let t=e.dataset.p===i;e.classList.toggle(`on`,t),e.setAttribute(`aria-selected`,String(t))}),r.textContent=``;let e=(e,t)=>{let n=I(`section`,`legal-sec`);n.append(I(`h3`,``,e),I(`p`,``,t)),r.appendChild(n)};lf[i].forEach(([t,n])=>e(k(t),A(k(n)))),i===`terms`&&rf()&&e(k(`Liens affiliés`),A(k(`Certains liens (Apple Music, enseignes de disques) sont des liens affiliés : si tu achètes ou t'abonnes après les avoir touchés, Tuneaway peut recevoir une petite commission, sans aucun surcoût pour toi.`))),i===`terms`&&Yd()&&e(k(`Dons`),A(k(`Les dons sont libres et ne débloquent aucune fonction. Ils passent par un service externe, qui applique ses propres conditions.`))),e(k(`Contact`),sf),r.appendChild(I(`p`,`legal-date`,k(`Mise à jour : {0}`,{0:`06/12/2026`})))};cf.forEach(([e,t])=>{let o=L(null,k(t),()=>{i=e,a(),r.scrollIntoView({block:`nearest`})});o.dataset.p=e,o.setAttribute(`role`,`tab`),n.appendChild(o)}),t.append(n,r),a(),H(t,{tall:!0,closeButton:!0})}function df(){return L(`acc-read legal-appeal`,k(`Contester`),e=>{e.stopPropagation(),uf(`terms`)})}function ff(e){e(k(`Mentions légales`),k(`Qui édite Tuneaway, où il est hébergé.`),L(`pill ghost`,k(`Lire`),()=>uf(`mentions`))),e(k(`Confidentialité`),k(`Ce qui est gardé, où, et tes droits.`),L(`pill ghost`,k(`Lire`),()=>uf(`privacy`))),e(k(`Conditions d'utilisation`),k(`Les règles du compte et de la Communauté.`),L(`pill ghost`,k(`Lire`),()=>uf(`terms`)))}var pf=[[j(`Débutant`),0],[j(`Curieux`),100],[j(`Auditeur`),250],[j(`Amateur`),450],[j(`Habitué`),700],[j(`Passionné`),1e3],[j(`Explorateur`),1400],[j(`Connaisseur`),1900],[j(`Chineur`),2500],[j(`Mélomane`),3200],[j(`Collectionneur`),4e3],[j(`Spécialiste`),5e3],[j(`Grand collectionneur`),6200],[j(`Expert`),7600],[j(`Grand expert`),9200],[j(`Virtuose`),11e3],[j(`Maître`),13e3],[j(`Grand maître`),15500],[j(`Champion`),18500],[j(`Disque d'argent`),22e3],[j(`Disque d'or`),26e3],[j(`Disque de platine`),30500],[j(`Disque de diamant`),35500],[j(`Star`),41e3],[j(`Superstar`),47500],[j(`Icône`),55e3],[j(`Idole`),63500],[j(`Légende`),74e3],[j(`Légende vivante`),86e3],[j(`Immortel`),1e5]],mf=e=>Math.min(6,Math.floor(e*7/pf.length)),hf=[[`albums`,10,j(`disque écouté`)],[`countries`,25,j(`nouveau pays`)],[`decades`,15,j(`nouvelle décennie`)],[`genres`,20,j(`nouveau genre`)],[`vinyls`,15,j(`vinyle « Je l'ai »`)],[`flights`,20,j(`vol en Avion`)],[`crates`,10,j(`playlist créée`)],[`reviews`,25,j(`avis écrit`)],[`quiz`,15,j(`défi du jour terminé`)],[`kept`,3,j(`disque mis de côté`)],[`hearts`,3,j(`coup de cœur`)]],gf=e=>{let t=Ou.get(e);return!!t&&t.length<=3};function _f(e){let t=new Set,n=new Set,r=new Set,i=new Set,a=new Set,o=new Set,s=new Set;e.log.forEach(e=>{t.add(e.k),e.c&&n.add(e.c),e.y&&r.add(Math.floor(e.y/10)*10);let c=e.sc||e.g;if(c){i.add(c),o.add(c),gf(c)&&s.add(c);let e=Ru.get(c);e&&a.add(e.fam)}});let c=0;if(e.past){let l=new Set([...t].map(Gt));c=e.past.a.filter(e=>!l.has(e)).length,e.past.c.forEach(e=>n.add(e)),e.past.d.forEach(e=>r.add(e)),e.past.g.forEach(e=>{i.add(e),o.add(e),gf(e)&&s.add(e);let t=Ru.get(e);t&&a.add(t.fam)})}return Object.keys(e.explore.c).forEach(e=>n.add(e)),Object.keys(e.explore.sc).forEach(e=>i.add(e)),Object.keys(e.explore.g).forEach(e=>{i.add(e);let t=Ru.get(e);t&&a.add(t.fam)}),{albums:t.size+c,countries:n.size,decades:r.size,genres:i.size,families:a.size,vinyls:e.vinyls,flights:e.explore.fl,crates:e.crates,reviews:e.reviews,kept:e.kept,hearts:e.hearts,quiz:e.quiz||0,rareHeard:s.size,signedHeard:Ra.filter(e=>o.has(e)).length}}var vf=e=>hf.reduce((t,[n,r])=>t+e[n]*r,0);function yf(e){let t=0;pf.forEach((n,r)=>{e>=n[1]&&(t=r)});let n=pf[t+1];return{i:t,tier:mf(t),name:pf[t][0],next:n?n[0]:null,need:n?n[1]-e:0,pct:n?(e-pf[t][1])/(n[1]-pf[t][1]):1}}function bf(e){let t=(e,t)=>Math.min(e,t)/t;return Math.round(100*(t(e.countries,30)*.35+t(e.decades,8)*.2+t(e.genres,40)*.3+t(e.families,10)*.15))}function xf(e){return[[`first`,j(`Premier sillon`),j(`Écouter un premier disque sur la platine`),e.albums>=1],[`pilot`,j(`Pilote`),j(`Faire un premier vol en mode Avion`),e.flights>=1],[`longhaul`,j(`Long-courrier`),j(`Faire 10 vols en mode Avion`),e.flights>=10],[`globe`,j(`Globe-trotter`),j(`Visiter 10 pays dans l'Atlas`),e.countries>=10],[`world`,j(`Tour du monde`),j(`Visiter 30 pays`),e.countries>=30],[`decades`,j(`Machine à remonter le temps`),j(`Écouter des disques de 5 décennies`),e.decades>=5],[`families`,j(`Six familles`),j(`Explorer des genres de 6 familles différentes`),e.families>=6],[`rare`,j(`Oreille rare`),j(`Écouter un micro-genre rare (3 artistes vérifiés ou moins)`),e.rareHeard>=1],[`collector`,j(`Collectionneur`),j(`Avoir 10 vinyles « Je l'ai »`),e.vinyls>=10],[`curator`,j(`Curateur`),j(`Créer 3 playlists`),e.crates>=3],[`critic`,j(`Plume`),j(`Écrire 5 avis`),e.reviews>=5],[`signed`,j(`Les dix scènes`),j(`Écouter un disque de chacune des 10 scènes signées`),e.signedHeard>=Ra.length]].map(([e,t,n,r])=>({id:e,name:t,how:n,got:r}))}function Sf(){let e=_f({log:Jt(),past:Wt(),explore:en(),vinyls:Tt().length,crates:ft().length,reviews:rn(),kept:Be().length,hearts:Ke().length,quiz:Object.keys(Se(`quiz`,{}).days||{}).length}),t=vf(e);return{a:e,xp:t,grade:yf(t),variety:bf(e),stamps:xf(e)}}var Cf=`https://aodmbhveepqoltepigtr.supabase.co`,wf=`sb_publishable_v-DLG3DJ7rvTA1aixEmJNg_JUEOqMju`,Tf=[{spot:`top-right`,label:`⋮`},{spot:`menu-top`,label:j(`Ajouter à l'écran d'accueil`)},{spot:`dialog`,label:j(`Installer`)}];function Ef(e){return e===`apple`?[{spot:`bottom-left`},{spot:`sheet`,label:j(`Partager`)},{spot:`sheet`,label:j(`Sur l'écran d'accueil`)},{spot:`top-right`,label:j(`Ajouter`)}]:e===`samsung`?[{spot:`bottom-right`,label:`☰`},{spot:`sheet`,label:j(`Ajouter la page à`)},{spot:`dialog`,label:j(`Ajouter`)}]:e===`edge`?[{spot:`bar`,label:j(`Application disponible`)},{spot:`menu-top`,label:j(`Installer`)},{spot:`done`}]:e===`chrome`?[{spot:`bar`},{spot:`menu-top`,label:j(`Installer`)},{spot:`done`}]:e===`safari`?[{spot:`top-left`,label:j(`Fichier`)},{spot:`menu-top`,label:j(`Ajouter au Dock`)},{spot:`dialog`,label:j(`Ajouter`)}]:e===`pcother`?null:Tf}var Df={bottom:`down`,"bottom-left":`down`,"bottom-right":`down`,"top-right":`up`,"top-left":`up`,bar:`up`},Of=null;function kf(e,t={}){let n=Ef(e);if(!n)return;let r=Jf(e),i=Math.min(r.length,n.length),a=document.activeElement;Of&&Of.remove();let o=I(`div`,`guide`);o.setAttribute(`role`,`dialog`),o.setAttribute(`aria-modal`,`true`);let s=[...Kf,...Hf].find(t=>t.id===e).name,c=0,l=()=>{document.removeEventListener(`keydown`,u,!0),o.remove(),Of===o&&(Of=null),a?.focus?.(),t.onClose&&t.onClose()},u=e=>{e.key===`Escape`?(e.preventDefault(),l()):e.key===`ArrowRight`?(e.preventDefault(),d(1)):e.key===`ArrowLeft`&&(e.preventDefault(),d(-1))},d=e=>{let t=c+e;t>=i?l():t<0||(c=t,f())};function f(){o.textContent=``;let e=r[c],t=n[c],a=Df[t.spot];o.dataset.spot=t.spot;let u=I(`div`,`gd-spot gd-`+t.spot);u.setAttribute(`aria-hidden`,`true`);let f=I(`div`,`gd-frame`),p=I(`span`,`gd-ic`);if(p.innerHTML=Vf[e.icon],f.appendChild(p),t.label&&f.appendChild(I(`b`,``,k(t.label))),t.spot===`sheet`||t.spot===`menu-top`||t.spot===`dialog`){let e=I(`div`,`gd-mock`);e.append(I(`i`),f,I(`i`)),u.appendChild(e)}else u.appendChild(f);if(a){let e=I(`span`,`gd-arrow `+a);e.innerHTML=`<svg viewBox="0 0 24 24"><path d="M12 4v15M6 13l6 6 6-6"/></svg>`,u.appendChild(e)}let m=I(`div`,`gd-card`),h=I(`div`,`gd-top`);h.append(I(`span`,`kick`,k(`Étape {0} / {1}`,{0:c+1,1:i})+` · `+k(s)),L(`gd-x`,k(`Quitter`),l));let g=I(`p`,`gd-txt`,A(k(e.text)));g.id=`gd-txt`,o.setAttribute(`aria-labelledby`,`gd-txt`);let _=I(`div`,`gd-dots`);for(let e=0;e<i;e++)_.appendChild(I(`i`,e===c?`on`:e<c?`done`:``));let v=I(`div`,`gd-nav`),y=L(`big ghost gd-prev`,k(`Précédent`),()=>d(-1));y.disabled=c===0;let b=L(`big cop gd-next`,c===i-1?k(`Terminer`):k(`Suivant`),()=>d(1));v.append(y,b),m.append(h,g,_,v),o.append(u,m),requestAnimationFrame(()=>b.focus())}f(),document.addEventListener(`keydown`,u,!0),document.body.appendChild(o),Of=o}function Af(e,t=0){return/iPhone|iPad|iPod/i.test(e)||/Macintosh/i.test(e)&&t>1?`ios`:/Android/i.test(e)?`android`:`other`}var jf=()=>typeof navigator>`u`?`other`:Af(navigator.userAgent||``,navigator.maxTouchPoints||0);function Mf(){try{if(typeof matchMedia==`function`&&matchMedia(`(display-mode: standalone)`).matches)return!0}catch{}return typeof navigator<`u`&&navigator.standalone===!0}var Nf=()=>!Mf(),Pf=()=>jf()===`other`,Ff=null,If=!1;function Lf(){If||typeof window>`u`||(If=!0,window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),Ff=e}),window.addEventListener(`appinstalled`,()=>{Ff=null}))}var Rf=()=>!!Ff;async function zf(){let e=Ff;if(!e)return!1;Ff=null;try{return await e.prompt(),(await e.userChoice).outcome===`accepted`}catch{return!1}}var Bf={share:z.share,add:`<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/><path d="M12 8v8M8 12h8"/></svg>`,dots:`<svg viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="18.5" r="1.3" fill="currentColor"/></svg>`,menu:`<svg viewBox="0 0 24 24"><path d="M5 7h14M5 12h14M5 17h14"/></svg>`,install:`<svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>`,bar:`<svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M15.5 10v4M13.5 12.2l2 2 2-2"/></svg>`,dots3:`<svg viewBox="0 0 24 24"><circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/></svg>`,dock:`<svg viewBox="0 0 24 24"><path d="M3 18.5h18"/><rect x="5" y="12" width="4" height="4" rx="1"/><rect x="10" y="12" width="4" height="4" rx="1"/><rect x="15" y="12" width="4" height="4" rx="1"/><path d="M12 4v5M10 7l2 2 2-2"/></svg>`,web:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/></svg>`,check:z.check},Vf=Bf,Hf=[{id:`edge`,name:`Microsoft Edge`,sub:j(`Déjà installé sur Windows`)},{id:`chrome`,name:`Google Chrome`,sub:`Windows · Mac · Linux`},{id:`safari`,name:`Safari`,sub:`Mac`},{id:`pcother`,name:j(`Firefox ou autre`),sub:`Opera, Brave…`}];function Uf(e){return/Edg\//.test(e)?`edge`:/Firefox\/|OPR\/|Opera/.test(e)?`pcother`:/Chrome\/|Chromium\//.test(e)?`chrome`:/Safari\//.test(e)&&/Macintosh/.test(e)?`safari`:`pcother`}var Wf=e=>Hf.some(t=>t.id===e),Gf={icon:`check`,text:j(`Tuneaway s'ouvre dans sa propre fenêtre, comme un logiciel. Pour la garder sous la main : clic droit sur son icône › « Épingler à la barre des tâches ».`)},Kf=[{id:`apple`,name:`iPhone`},{id:`samsung`,name:`Samsung`,sub:`Galaxy`},{id:`xiaomi`,name:`Xiaomi`,sub:`Redmi · POCO`},{id:`oppo`,name:`OPPO`,sub:`OnePlus · realme`},{id:`vivo`,name:`vivo`,sub:`iQOO`},{id:`other`,name:j(`Autre Android`),sub:j(`Google Pixel, Motorola, Honor, Huawei…`)}],qf=[{icon:`dots`,text:j(`Dans Chrome, ouvre le menu ⋮ : en haut à droite, ou en bas à droite si ta barre d'adresse est en bas.`)},{icon:`install`,text:j(`Touche « Ajouter à l'écran d'accueil ». Selon la version : « Installer l'application » ou « Installer et créer un raccourci ».`)},{icon:`check`,text:j(`Choisis « Installer » (pas « Créer un raccourci ») : Tuneaway arrive sur ton écran d'accueil et s'ouvre en plein écran.`)}];function Jf(e){let t=e===`ios`?`apple`:e===`android`?`other`:e;return t===`apple`?[{icon:`menu`,text:j(`Dans Safari, touche les 3 petits traits (≡) en bas à gauche, à côté de l'adresse. Ancien iPhone, sans ≡ ? Touche directement Partager (le carré avec une flèche), puis passe à l'étape 3.`)},{icon:`share`,text:j(`Dans le menu, touche « Partager ».`)},{icon:`add`,text:j(`Fais défiler et touche « Sur l'écran d'accueil ».`)},{icon:`check`,text:j(`Touche « Ajouter » : Tuneaway s'ouvre ensuite en plein écran, comme une app.`)}]:t===`edge`?[{icon:`bar`,text:j(`Dans la barre d'adresse, à droite (à côté de l'étoile), clique sur « Application disponible ». Pas visible ? Menu ⋯ › « Applications » (parfois dans « Plus d'outils ») › « Installer ce site en tant qu'application ».`)},{icon:`install`,text:j(`Clique sur « Installer ».`)},Gf]:t===`chrome`?[{icon:`bar`,text:j(`Dans la barre d'adresse, à droite, clique sur l'icône d'installation (un écran avec une flèche). Pas visible ? Menu ⋮ › « Caster, enregistrer et partager » › « Installer la page en tant qu'application ».`)},{icon:`install`,text:j(`Clique sur « Installer ».`)},Gf]:t===`safari`?[{icon:`share`,text:j(`Dans Safari, ouvre le menu « Fichier » en haut de l'écran (ou clique sur Partager).`)},{icon:`dock`,text:j(`Choisis « Ajouter au Dock ».`)},{icon:`check`,text:j(`Clique sur « Ajouter » : Tuneaway arrive dans ton Dock et s'ouvre dans sa propre fenêtre.`)}]:t===`pcother`?[{icon:`web`,text:j(`Firefox et la plupart des autres navigateurs ne savent pas installer d'application web.`)},{icon:`bar`,text:j(`Ouvre tuneaway.github.io dans Microsoft Edge (déjà installé sur Windows) ou Google Chrome.`)},{icon:`install`,text:j(`Puis suis les étapes « Microsoft Edge » ou « Google Chrome » : bouton « Changer » ci-dessus.`)}]:t===`samsung`?[{icon:`menu`,text:j(`Dans Samsung Internet (appelé aussi « Samsung Browser », le navigateur déjà installé), touche le menu ☰ en bas à droite.`)},{icon:`add`,text:j(`Touche « Ajouter la page à » (ou « Ajouter à »), puis « Écran d'accueil ».`)},{icon:`check`,text:j(`Touche « Ajouter » : Tuneaway arrive sur ton écran d'accueil.`)}]:qf}function Yf(e){return e===`samsung`?j(`Tu as ouvert Tuneaway dans Chrome ? Choisis plutôt « Autre Android » : les étapes sont celles de Chrome.`):e===`xiaomi`||e===`oppo`||e===`vivo`?j(`L'icône n'apparaît pas ? Autorise Chrome à créer des raccourcis : Paramètres › Applications › Chrome › Autorisations (le nom exact change selon le téléphone).`):e===`other`?j(`Autre navigateur (Huawei, Firefox…) : cherche « Installer » ou « Ajouter à l'écran d'accueil » dans son menu.`):e===`safari`?j(`Il faut macOS Sonoma (14) ou plus récent. Sinon, ouvre Tuneaway dans Chrome ou Edge.`):e===`edge`||e===`chrome`?j(`Ton compte Tuneaway te suit : connecte-toi dans l'application pour retrouver tes disques et tes avis.`):null}function Xf(e={}){let t=I(`div`,`inst`);if(Mf()&&!e.again)return t.appendChild(I(`p`,`inst-ok`,Pf()?k(`C'est fait : tu utilises Tuneaway installée sur ton ordinateur.`):k(`C'est fait : tu utilises Tuneaway installée sur ton écran d'accueil.`))),t;let n=null,r=Pf(),i=r&&typeof navigator<`u`?Uf(navigator.userAgent||``):null,a=()=>{if(t.textContent=``,!n){t.appendChild(I(`p`,`inst-ask`,k(r?`Quel navigateur utilises-tu ?`:`Quel téléphone as-tu ?`)));let e=I(`div`,`inst-brands`);e.setAttribute(`role`,`list`),(r?Hf:Kf).forEach(t=>{let r=L(`inst-brand`+(t.id===i?` here`:``),``,()=>{n=t.id,a()});r.setAttribute(`role`,`listitem`),r.dataset.b=t.id;let o=t.id===i?k(`C'est ton navigateur`):t.sub?k(t.sub):``;r.append(I(`b`,``,k(t.name)),...o?[I(`small`,``,o)]:[]),e.appendChild(r)}),t.append(e,L(`inst-change inst-switch`,k(r?`Tu es sur téléphone ?`:`Tu es sur ordinateur ?`),()=>{r=!r,a()}));return}let o=[...Kf,...Hf].find(e=>e.id===n),s=I(`div`,`inst-top`);s.append(I(`b`,`inst-cur`,k(o.name)),L(`inst-change`,Wf(n)?k(`Changer`):k(`Changer de téléphone`),()=>{n=null,a()}));let c=I(`ol`,`inst-steps`),l=I(`div`,`inst-more`);Jf(n).forEach((e,t)=>{let n=I(`li`),r=I(`span`,`inst-ic`);r.innerHTML=Bf[e.icon],n.append(I(`i`,``,String(t+1).padStart(2,`0`)),r,I(`p`,``,A(k(e.text)))),c.appendChild(n)});let u=Yf(n);u&&l.appendChild(I(`p`,`inst-tip`,A(k(u)))),n!==`apple`&&n!==`safari`&&n!==`pcother`&&Rf()&&l.appendChild(L(`big cop`,k(`Installer maintenant`),async()=>{await zf()&&(B(Wf(n)?k(`Tuneaway est installée sur ton ordinateur.`):k(`Tuneaway est sur ton écran d'accueil.`)),e.onDone&&e.onDone())})),n===`apple`&&un()&&l.appendChild(Wn(k(`Sur iPhone, l'app installée a sa propre mémoire.`),A(k(`Tes disques, playlists et coups de cœur de Safari n'y passent pas tout seuls. Pour les retrouver : Collection › Réglages › Exporter mes données ici, puis Importer une sauvegarde dans l'app installée.`))));let d=Ef(n)?L((Rf()&&n!==`apple`&&n!==`safari`?`big ghost`:`big cop`)+` inst-guide`,k(`Lancer le tuto`),()=>kf(n)):null;t.append(s,...d?[d]:[],c,l)};return a(),t}function Zf(e={}){let t=I(`div`,`sh-pad`),n=Pf();t.append(I(`div`,`kick`,k(n?`Ordinateur`:`Écran d'accueil`)),I(`h2`,`sh-h`,k(`Installer Tuneaway`)),I(`p`,`inst-lead`,k(n?`Tuneaway dans sa propre fenêtre, avec son icône dans le menu Démarrer ou le Dock, comme un vrai logiciel. Gratuit.`:`Une icône sur ton écran d'accueil, et Tuneaway s'ouvre en plein écran, comme une vraie application. Gratuit, sans App Store.`))),e.again&&Mf()&&t.appendChild(I(`p`,`inst-tip`,k(`Tuneaway est déjà installée ici : voici le tuto pour le revoir ou aider quelqu'un.`))),t.appendChild(Xf({onDone:()=>U(),again:e.again})),H(t,{closeButton:!0})}var Qf=be,$f=`ph17auth:session`,ep=`ph17auth:email`,tp=()=>{try{return localStorage.getItem(ep)||``}catch{return``}},np=e=>{try{localStorage.setItem(ep,e.trim())}catch{}},rp=`ph17auth:sync`,ip=`ph17auth:restored`,ap=new Set([`lang`,`vinyl-style`,`onboarding`,`resume`]),op=new Set([`seen`]),sp=15e3,cp=12e4,lp=6e5,up=()=>!1,dp=()=>{try{return!!localStorage.getItem($f)}catch{return!1}},fp=null;function pp(){if(!fp){let e=y(()=>import(`./dist-DDBUtAr3.js`).then(e=>e.createClient(Cf,wf,{auth:{storageKey:$f,persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!1}})),[],import.meta.url);e.catch(()=>{fp===e&&(fp=null)}),fp=e}return fp}var mp=null,Z=null,hp=`idle`,gp=null,_p=null,vp=!1,yp=!1,bp=!1,xp=!1,Sp=!1,Cp=!1,wp=0,Tp=null,Ep=!1,Dp=null,Op=0,kp=new Set,Ap=e=>(kp.add(e),()=>{kp.delete(e)}),jp=()=>kp.forEach(e=>{try{e()}catch{}}),Mp=e=>{hp!==e&&(hp=e,jp())},Np=()=>mp;async function Pp(){if(!mp||!up())return null;try{let{data:e}=await(await pp()).auth.getSession();return e.session?e.session.access_token:null}catch{return null}}var Fp=()=>({status:hp,at:Z?Z.at:0}),Ip=e=>{_p=e},Lp=()=>{location.reload()},Rp=()=>{try{let e=JSON.parse(localStorage.getItem(rp)||`null`);return e&&typeof e.uid==`string`?e:null}catch{return null}},zp=e=>{try{e?localStorage.setItem(rp,JSON.stringify(e)):localStorage.removeItem(rp)}catch{}},Bp=e=>{let t=String(e&&e.message||``).toLowerCase();return!e||e.name===`AuthRetryableFetchError`||e.name===`TypeError`||!!e.status&&e.status>=500||/fetch|network|load failed|timeout|offline/.test(t)};function Vp(e){let t=String(e&&e.code||``),n=e&&e.status||0,r=String(e&&e.message||``).toLowerCase();return t===`invalid_credentials`||/invalid login/.test(r)?k(`E-mail ou mot de passe incorrect.`):t===`user_already_exists`||t===`email_exists`||/already registered/.test(r)?k(`Un compte existe déjà avec cet e-mail : connecte-toi.`):t===`weak_password`||/password should/.test(r)?k(`Mot de passe trop faible : au moins 8 caractères.`):t===`email_address_invalid`||/email.*invalid|invalid.*email/.test(r)?k(`Cet e-mail ne semble pas valide.`):t===`email_not_confirmed`?k(`Confirme ton compte avec l'e-mail reçu, puis connecte-toi.`):t===`signup_disabled`||t===`email_provider_disabled`?k(`Les inscriptions sont fermées pour l'instant.`):t===`captcha_failed`||/captcha/.test(r)?k(`La vérification anti-robot n'a pas abouti. Réessaie.`):/rate_limit/.test(t)||n===429?k(`Trop d'essais : réessaie dans quelques minutes.`):Bp(e)?k(`Le compte ne répond pas pour l'instant. Tes données restent sur ce téléphone.`):k(`Ça n'a pas marché. Réessaie.`)}function Hp(){let e=fn().data,t={};return Object.keys(e).forEach(n=>{ap.has(n.slice(Qf.length))||(t[n]=e[n])}),t}var Up=e=>Array.isArray(e)?e.length:e&&typeof e==`object`?Object.keys(e).length:0,Wp=e=>({hearts:Up(e[Qf+`heart`]),crates:Up(e[Qf+`crates`]),plays:Up(e[Qf+`log`])}),Gp=()=>(jf()===`ios`?`ios`:jf()===`android`?`android`:`desktop`)+(Mf()?`-app`:`-web`),Kp=e=>{let t=``;for(let n=0;n<e.length;n+=32768)t+=String.fromCharCode(...e.subarray(n,n+32768));return btoa(t)},qp=e=>{let t=atob(e),n=new Uint8Array(new ArrayBuffer(t.length));for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n};async function Jp(e){try{if(typeof CompressionStream==`function`){let t=await new Response(new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`))).arrayBuffer();return{format:`gzip`,data:Kp(new Uint8Array(t))}}}catch{}return{format:`json`,data:e}}async function Yp(e,t){return e===`gzip`?new Response(new Blob([qp(t)]).stream().pipeThrough(new DecompressionStream(`gzip`))).text():t}var Xp=()=>cn.tour!=null,Zp=()=>({lang:ne(),vinyl_style:kn(),tutorial_seen:Xp(),is_first_login:!Xp()}),Qp=(e,t)=>e.finish===t.finish&&e.primaryColor===t.primaryColor&&e.secondaryColor===t.secondaryColor&&e.opacity===t.opacity;async function $p(e){if(!mp||!Z)return!1;try{let{error:t}=await(await pp()).from(`profiles`).upsert({id:mp.id,...e,updated_at:new Date().toISOString()});if(t)throw t;return e.tutorial_seen&&(bp=!0),Z&&Z.prof&&(Z.prof=!1,zp(Z)),!0}catch{return Z&&(Z.prof=!0,zp(Z)),!1}}async function em(){let{data:e,error:t}=await(await pp()).from(`profiles`).select(`lang,vinyl_style,tutorial_seen`).eq(`id`,mp.id).maybeSingle();if(t)throw t;if(!e)return await $p(Zp()),Xp();let n=e,r={};vp=!0;try{if(ee(n.lang)?await ve(n.lang,n.lang===ne()?{quiet:!0}:{}):r.lang=ne(),n.vinyl_style&&typeof n.vinyl_style==`object`){let e=En(n.vinyl_style);Qp(e,kn())||(An(e),Bn(e))}else r.vinyl_style=kn();n.tutorial_seen?(bp=!0,Xp()||ln({tour:`done`})):Xp()&&(r.tutorial_seen=!0,r.is_first_login=!1)}finally{vp=!1}return Object.keys(r).length&&await $p(r),Xp()}async function tm(){let{data:e,error:t}=await(await pp()).from(`backups`).select(`rev,saved_at,device`).eq(`id`,mp.id).maybeSingle();if(t)throw t;return e||null}async function nm(){let e=await tm(),t=Z;return e?t.rev===e.rev?t.dirty?{kind:`push`}:{kind:`none`}:t.rev!=null&&!t.dirty||!un()?{kind:`restore`,meta:e}:{kind:`ask`,meta:e}:Object.keys(Hp()).length?{kind:`push`}:{kind:`none`}}async function rm(){let{data:e,error:t}=await(await pp()).from(`backups`).select(`rev,saved_at,device,format,data`).eq(`id`,mp.id).maybeSingle();if(t)throw t;if(!e)return null;let n=e,r=JSON.parse(await Yp(n.format,n.data));if(!r||typeof r!=`object`||Array.isArray(r))throw Error(`copie illisible`);return{data:r,meta:{rev:n.rev,saved_at:n.saved_at,device:n.device}}}function im(e,t){let n=e=>e.startsWith(Qf)&&!ap.has(e.slice(Qf.length)),r=[];for(let e=0;e<localStorage.length;e++){let t=localStorage.key(e);t&&n(t)&&r.push([t,localStorage.getItem(t)||``])}try{r.forEach(([t])=>{t in e||localStorage.removeItem(t)}),Object.keys(e).forEach(t=>{n(t)&&localStorage.setItem(t,JSON.stringify(e[t]))})}catch(t){throw Object.keys(e).forEach(e=>{n(e)&&localStorage.removeItem(e)}),r.forEach(([e,t])=>{try{localStorage.setItem(e,t)}catch{}}),t}Z={...Z,rev:t.rev,dirty:!1,at:Date.now()},zp(Z);try{sessionStorage.setItem(ip,`1`)}catch{}Lp()}async function am(){Mp(`conflict`);let e=await rm();if(!e)return Z.rev=null,zp(Z),await om(),`done`;let t=_p?await _p.conflict({remote:{...e.meta,sum:Wp(e.data)},local:Wp(Hp())}):null;return t===`remote`?(im(e.data,e.meta),`reload`):(t===`local`&&(Mp(`sync`),await om(e.meta.rev)),`done`)}async function om(e,t=!1){return Tp?(Ep=!0,Tp):(Tp=(async()=>{if(!mp||!Z)return;let n=Hp();if(!Object.keys(n).length)Z.dirty=!1,zp(Z),Mp(`ok`);else{Mp(`sync`);try{let r=await pp(),i=await Jp(JSON.stringify(n)),a=e??Z.rev,o={saved_at:new Date().toISOString(),device:Gp(),...i},{data:s,error:c}=a==null?await r.from(`backups`).insert({id:mp.id,rev:1,...o}).select(`rev`).maybeSingle():await r.from(`backups`).update({rev:a+1,...o}).eq(`id`,mp.id).eq(`rev`,a).select(`rev`).maybeSingle();if(c&&c.code!==`23505`)throw c;if(!s){if(t){Mp(`wait`);return}if(await tm()){Tp=null,await am();return}Z.rev=null,zp(Z),Ep=!0;return}Z.rev=s.rev,Z.dirty=!1,Z.at=Date.now(),zp(Z),Mp(`ok`),jp()}catch(e){Mp(Bp(e)?`offline`:`error`)}}})().finally(()=>{Tp=null,Ep&&(Ep=!1,Z&&Z.dirty&&sm())}),Tp)}function sm(){let e=Date.now();Op||(Op=e),Dp&&clearTimeout(Dp),Dp=setTimeout(cm,Math.max(0,Math.min(sp,Op+cp-e)))}function cm(){Dp&&(clearTimeout(Dp),Dp=null),Op=0,mp&&Z&&Z.dirty&&hp!==`conflict`&&om()}function lm(e){if(vp)return;let t=!ap.has(e)&&!op.has(e);if(!mp||!Z){if(t&&!Cp&&up()){Cp=!0;let e=Rp();e&&!e.dirty&&(e.dirty=!0,zp(e))}}else e===`vinyl-style`?$p({vinyl_style:kn()}):e===`onboarding`?Xp()&&!bp&&$p({tutorial_seen:!0,is_first_login:!1}):t&&(Z.dirty||(Z.dirty=!0,zp(Z)),(hp===`ok`||hp===`idle`)&&Mp(`wait`),sm())}function um(){Sp||(Sp=!0,we(lm),me(e=>{mp&&Z&&!vp&&$p({lang:e})}),typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?(wp=Date.now(),cm()):mp&&wp&&Date.now()-wp>lp&&(wp=0,hm(`ask`))}),typeof window<`u`&&window.addEventListener(`online`,()=>{mp&&hp!==`offline`?hm(`ask`):dp()&&gm()}))}async function dm(e,t){mp={id:e.id,email:e.email||``};let n=Rp();Z=n&&n.uid===e.id?n:{uid:e.id,rev:null,dirty:!1,at:0,prof:!1},zp(Z),Cp=!0,bp=!1,gp=null,Mp(`sync`),jp();let r=Xp();try{t||Z.prof?await $p(Zp()):r=await em(),gp=await nm()}catch(e){Mp(Bp(e)?`offline`:`error`)}return r}async function fm(e,t,n,r){try{um();let{data:i,error:a}=await(await pp()).auth.signUp({email:e.trim(),password:t,options:{...n?{data:n}:{},...r?{captchaToken:r}:{}}});return a?{ok:!1,why:Vp(a)}:!i.session||!i.user?{ok:!1,why:k(`Confirme ton compte avec l'e-mail reçu, puis connecte-toi.`)}:(np(e),{ok:!0,fresh:!0,tutorialSeen:await dm(i.user,!0)})}catch(e){return{ok:!1,why:Vp(e)}}}async function pm(e,t,n){try{um();let{data:r,error:i}=await(await pp()).auth.signInWithPassword({email:e.trim(),password:t,...n?{options:{captchaToken:n}}:{}});return i?{ok:!1,why:Vp(i)}:!r.session||!r.user?{ok:!1,why:Vp(null)}:(np(e),{ok:!0,fresh:!1,tutorialSeen:await dm(r.user,!1)})}catch(e){return{ok:!1,why:Vp(e)}}}async function mm(e=`auto`){let t=gp;if(gp=null,!t||!mp||!Z)return`done`;try{if(t.kind===`push`)return await om(),`done`;if(t.kind===`none`)return Z.at=Date.now(),zp(Z),Mp(`ok`),jp(),`done`;if(t.kind===`restore`){if(e===`quiet`||e===`ask`&&!(_p&&await _p.update(t.meta)))return Mp(`behind`),`done`;let n=await rm();return n?(im(n.data,n.meta),`reload`):(await om(),`done`)}return e===`quiet`?(Mp(`conflict`),`done`):await am()}catch(e){return Mp(Bp(e)?`offline`:`error`),`done`}}async function hm(e=`ask`){if(mp&&Z&&!yp){yp=!0;try{Z.prof?await $p(Zp()):await em(),gp=await nm(),await mm(e)}catch(e){Mp(Bp(e)?`offline`:`error`)}finally{yp=!1}}}async function gm(e={}){if(up()){um();try{sessionStorage.getItem(ip)&&(sessionStorage.removeItem(ip),setTimeout(()=>B(k(`Collection mise à jour depuis ton compte`)),900))}catch{}if(!(!dp()||mp&&hp!==`offline`)){xp||addEventListener(`pointerdown`,()=>{xp=!0},{once:!0,capture:!0});try{let t=await pp(),{data:n,error:r}=await t.auth.getSession();if(r||!n.session){r&&Bp(r)&&(_m(),Mp(`offline`));return}t.auth.onAuthStateChange(e=>{e===`SIGNED_OUT`&&mp&&vm(!1)}),await dm(n.session.user,!1),await mm(e.quiet?`quiet`:xp?`ask`:`auto`)}catch{_m(),Mp(`offline`)}}}}function _m(){if(!mp)try{let e=JSON.parse(localStorage.getItem(`ph17auth:session`)||`null`),t=e&&e.user;if(t&&typeof t.id==`string`){mp={id:t.id,email:t.email||``};let e=Rp();Z=e&&e.uid===t.id?e:{uid:t.id,rev:null,dirty:!1,at:0,prof:!1},jp()}}catch{}}function vm(e){Dp&&(clearTimeout(Dp),Dp=null),mp=null,Z=null,gp=null,Op=0,Cp=!1,bp=!1,hp=`idle`,e&&zp(null),jp()}async function ym(){if(Z&&Z.dirty&&hp!==`conflict`)try{await om(void 0,!0)}catch{}try{await(await pp()).auth.signOut({scope:`local`})}catch{}try{localStorage.removeItem($f)}catch{}vm(!1)}async function bm(){try{let e=await pp();if(mp)try{await e.storage.from(`avatars`).remove([mp.id+`.jpg`])}catch{}let{error:t}=await e.rpc(`delete_my_account`);if(t)return{ok:!1,why:Vp(t)};try{await e.auth.signOut({scope:`local`})}catch{}try{localStorage.removeItem($f),localStorage.removeItem(ep)}catch{}return vm(!0),{ok:!0}}catch(e){return{ok:!1,why:Vp(e)}}}function xm(e){"@babel/helpers - typeof";return xm=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},xm(e)}function Sm(e,t){if(xm(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(xm(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function Cm(e){var t=Sm(e,`string`);return xm(t)==`symbol`?t:t+``}function wm(e,t,n){return(t=Cm(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var Tm=`id,pseudo,photo_v,photo_hidden,grade,grade_i,variety`,Em=`id,user_id,item_key,artist,title,track,year,cover,note,body,hidden,created_at,author:pub_profiles(`+Tm+`)`,Dm=class extends Error{constructor(e,t=``,n=0){super(e),wm(this,`code`,void 0),wm(this,`status`,void 0),this.code=t,this.status=n}},Om=()=>up()||!0,km=()=>{let e=Np();return e?e.id:null};function Am(e,t,n){let r=n.toLowerCase();return t===0?k(`La Communauté ne répond pas pour l'instant. Vérifie ta connexion.`):e===`23505`&&/pseudo/.test(r)?k(`Ce pseudo est déjà pris.`):e===`23505`?k(`C'est déjà fait.`):e===`P0001`&&/20 avis/.test(r)?k(`Limite atteinte : 20 avis publiés par jour.`):e===`P0001`&&/signalement/.test(r)?k(`Limite atteinte : trop de signalements aujourd'hui.`):e===`23514`||e===`22001`?k(`Ce texte n'est pas accepté (longueur ou caractères).`):t===401||e===`PGRST301`||/jwt/.test(r)?k(`Ta session a expiré : reconnecte-toi.`):k(e===`42501`||t===403?`Action non autorisée.`:t>=500?`La Communauté ne répond pas pour l'instant. Vérifie ta connexion.`:`Ça n'a pas marché. Réessaie.`)}async function jm(e,t={}){if(!Om())throw new Dm(k(`Action non autorisée.`),`off`,403);let n={apikey:wf,...t.headers||{}},r=km()?await Pp():null;if(t.auth&&!r)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);r&&(n.Authorization=`Bearer `+r),t.body!==void 0&&(n[`Content-Type`]=`application/json`),t.prefer&&(n.Prefer=t.prefer);let i;try{i=await fetch(Cf+e,{method:t.method||`GET`,headers:n,body:t.raw===void 0?t.body===void 0?void 0:JSON.stringify(t.body):t.raw})}catch{throw new Dm(Am(``,0,``),`net`,0)}let a=await i.text(),o=null;try{o=a?JSON.parse(a):null}catch{o=null}if(!i.ok){let e=o||{},t=String(e.code||e.error||e.statusCode||``),n=String(e.message||e.error||``);throw new Dm(Am(t,i.status,n),t,i.status)}return o}var Mm=e=>encodeURIComponent(e);function Nm(e){return!e||!e.photo_v||e.photo_hidden||!/^[0-9a-f-]{36}$/i.test(e.id)?null:Cf+`/storage/v1/object/public/avatars/`+e.id+`.jpg?v=`+e.photo_v}var Pm=e=>Ze(e).slice(0,320),Fm=e=>typeof e==`string`&&e.length<=400&&/^https:\/\/([a-z0-9-]+\.)*(mzstatic\.com|dzcdn\.net)\/[^\s"'<>\\]+$/.test(e)?e:null,Im=(e,t)=>String(e??``).trim().slice(0,t);function Lm(e){let t=Number(e.y);return{artist:Im(e.a,80)||`?`,title:Im(e.t,120)||`?`,track:e.tr&&Im(e.tr,120)||null,year:t>=1900&&t<=2100?Math.round(t):null,cover:Fm(e.cover||e.al&&e.al.cover),note:Qe(e.note),body:Im(e.text,600)}}function Rm(e){let t=e.author;return{id:`p`+e.id,a:e.artist,t:e.title,tr:e.track,y:e.year,cover:e.cover,al:null,note:Number(e.note),text:e.body,at:Date.parse(e.created_at)||Date.now(),by:{name:t?t.pseudo:k(`Anonyme`),grade:t&&t.grade||`Débutant`,gi:t?t.grade_i:0,v:t?t.variety:0}}}function zm(e){let t=km(),n=`/rest/v1/pub_reviews?select=`+Em+`&order=created_at.desc&limit=20`;return n+=t?`&or=`+Mm(`(hidden.eq.false,user_id.eq.`+t+`)`):`&hidden=eq.false`,e&&(n+=`&created_at=lt.`+Mm(e)),jm(n)}async function Bm(e){let t=await jm(`/rest/v1/pub_profiles?select=`+Tm+`&id=eq.`+Mm(e)+`&limit=1`);return t&&t[0]||null}function Vm(e){let t=e===km();return jm(`/rest/v1/pub_reviews?select=`+Em+`&user_id=eq.`+Mm(e)+(t?``:`&hidden=eq.false`)+`&order=created_at.desc&limit=60`)}var Hm=null;async function Um(e=!1){let t=km();if(!t)return null;if(!e&&Hm&&Hm.uid===t)return Hm.p;let n=await Bm(t);return Hm={uid:t,p:n},n}var Wm=()=>{let e=km();return Hm&&Hm.uid===e?Hm.p:null};function Gm(e){let t=e.trim();return t.length<3||t.length>24?k(`Ton pseudo : de {0} à {1} caractères.`,{0:3,1:24}):/[\u0000-\u001f\u007f<>"\\]/.test(t)?k(`Ton pseudo contient un caractère interdit.`):``}async function Km(e){let t=km();if(!t)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);let n={};e.pseudo!==void 0&&(n.pseudo=e.pseudo.trim()),e.grade!==void 0&&(n.grade=Im(e.grade,30)),e.grade_i!==void 0&&(n.grade_i=Math.max(0,Math.min(6,Math.round(e.grade_i)))),e.variety!==void 0&&(n.variety=Math.max(0,Math.min(100,Math.round(e.variety)))),e.photo_v!==void 0&&(n.photo_v=e.photo_v);let r=await Um()?await jm(`/rest/v1/pub_profiles?id=eq.`+Mm(t)+`&select=id,pseudo,photo_v,photo_hidden,grade,grade_i,variety`,{method:`PATCH`,body:n,auth:!0,prefer:`return=representation`}):await jm(`/rest/v1/pub_profiles?select=`+Tm,{method:`POST`,body:{id:t,...n},auth:!0,prefer:`return=representation`}),i=r&&r[0];if(!i)throw new Dm(Am(``,500,``),``,500);return Hm={uid:t,p:i},i}var qm=e=>{let t=/^data:([^;]+);base64,(.*)$/.exec(e);if(!t)throw new Dm(k(`Cette image n'a pas pu être lue`),`img`);let n=atob(t[2]),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return new Blob([r],{type:t[1]})};async function Jm(e){let t=km();if(!t)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);let n=`/storage/v1/object/avatars/`+t+`.jpg`;if(e){let t=qm(e);if(t.size>307200)throw new Dm(k(`Photo trop lourde (300 Ko au plus).`),`big`);return await jm(n,{method:`POST`,auth:!0,raw:t,headers:{"Content-Type":`image/jpeg`,"x-upsert":`true`,"cache-control":`3600`}}),Km({photo_v:((Wm()||{photo_v:0}).photo_v||0)+1})}try{await jm(n,{method:`DELETE`,auth:!0})}catch{}return Km({photo_v:null})}async function Ym(e,t){let n=km();if(!n)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);if(t)try{await Km({grade:t.grade,grade_i:t.gi,variety:t.v})}catch{}let r=Pm(e),i=Lm(e),a=await jm(`/rest/v1/pub_reviews?select=id&user_id=eq.`+Mm(n)+`&item_key=eq.`+Mm(r)+`&limit=1`,{auth:!0}),o=a&&a[0]?await jm(`/rest/v1/pub_reviews?id=eq.`+Mm(a[0].id)+`&select=id,user_id,item_key,artist,title,track,year,cover,note,body,hidden,created_at,author:pub_profiles(id,pseudo,photo_v,photo_hidden,grade,grade_i,variety)`,{method:`PATCH`,body:i,auth:!0,prefer:`return=representation`}):await jm(`/rest/v1/pub_reviews?select=`+Em,{method:`POST`,body:{...i,user_id:n,item_key:r},auth:!0,prefer:`return=representation`}),s=o&&o[0];if(!s)throw new Dm(Am(``,500,``),``,500);return s}async function Xm(e){let t=km();if(!t)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);await jm(`/rest/v1/pub_reviews?user_id=eq.`+Mm(t)+`&item_key=eq.`+Mm(Pm(e)),{method:`DELETE`,auth:!0})}async function Zm(e){let t=km();if(!t)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);await jm(`/rest/v1/pub_reviews?user_id=eq.`+Mm(t)+`&id=eq.`+Mm(e),{method:`DELETE`,auth:!0})}async function Qm(e,t){let n=e.review?{review_id:e.review,reason:t}:{profile_id:e.profile,reason:t};try{await jm(`/rest/v1/pub_reports`,{method:`POST`,body:n,auth:!0,prefer:`return=minimal`})}catch(e){if(e.code!==`23505`)throw e}}async function $m(e){try{await jm(`/rest/v1/pub_blocks`,{method:`POST`,body:{blocked:e},auth:!0,prefer:`return=minimal`})}catch(e){if(e.code!==`23505`)throw e}}var eh=e=>jm(`/rest/v1/pub_blocks?blocked=eq.`+Mm(e),{method:`DELETE`,auth:!0});async function th(){return(await jm(`/rest/v1/pub_blocks?select=blocked,p:pub_profiles(`+Tm+`)&order=created_at.desc`,{auth:!0})||[]).map(e=>e.p||{id:e.blocked,pseudo:`?`,photo_v:null,photo_hidden:!1,grade:null,grade_i:0,variety:0})}var nh=new Map,rh=null,ih=!1,ah=()=>{nh.clear(),ih=!1};function oh(e){let t=nh.get(e);if(t)return Promise.resolve(t);if(ih||!/^[0-9a-f-]{36}$/i.test(e))return Promise.resolve(null);if(!rh){let e={ids:[],done:Promise.resolve()};e.done=Promise.resolve().then(()=>sh(e)),rh=e}let n=rh;return n.ids.includes(e)||n.ids.push(e),n.done.then(()=>nh.get(e)||null)}async function sh(e){rh===e&&(rh=null);try{let t=await jm(`/rest/v1/pub_likes?select=review_id,user_id&review_id=in.(`+e.ids.join(`,`)+`)`),n=km();e.ids.forEach(e=>nh.set(e,{n:0,mine:!1})),(t||[]).forEach(e=>{let t=nh.get(e.review_id);t&&(t.n++,n&&e.user_id===n&&(t.mine=!0))})}catch(e){e instanceof Dm&&e.status!==0&&(ih=!0)}}async function ch(e,t){let n=km();if(!n)throw new Dm(k(`Connecte-toi pour continuer.`),`auth`,401);let r=nh.get(e)||{n:0,mine:!1};t&&!r.mine&&await jm(`/rest/v1/pub_likes`,{method:`POST`,auth:!0,body:{review_id:e,user_id:n},prefer:`return=minimal`}),!t&&r.mine&&await jm(`/rest/v1/pub_likes?review_id=eq.`+Mm(e)+`&user_id=eq.`+Mm(n),{method:`DELETE`,auth:!0});let i={n:Math.max(0,r.n+(t===r.mine?0:t?1:-1)),mine:t};return nh.set(e,i),i}var lh=e=>y(()=>Promise.resolve().then(()=>N6).then(t=>t.squarePhoto(e)),void 0,import.meta.url),uh=e=>e instanceof Error&&e.message?e.message:k(`Ça n'a pas marché. Réessaie.`);function dh(e,t=`avatar sm`){let n=I(`div`,t),r=()=>{n.textContent=(e&&e.pseudo||`?`).slice(0,1).toUpperCase()},i=Nm(e);if(i){let e=new Image;e.alt=``,e.decoding=`async`,e.onerror=()=>{e.remove(),r()},e.src=i,n.appendChild(e)}else r();return n}function fh(e){let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,`Tuneaway 2`),I(`h2`,`sh-h`,k(`Pas de compte dans cette version`)),I(`p`,`sh-sub`,k(`C'est une version d'essai : elle lit la Communauté mais n'y publie rien, pour ne pas toucher à la vraie. Tes avis restent sur ce téléphone.`)),L(`big cop`,`OK`,()=>U())),H(t,{closeButton:!0})}var ph=()=>k(`Lire la Communauté est ouvert à tous. Pour publier, signaler ou bloquer, il faut un compte (gratuit).`),mh=null,hh=()=>{mh=null},gh=()=>{};function _h(e,t){gh=t;let n=km();(!mh||mh.uid!==n||!mh.busy&&Date.now()-mh.at>12e4)&&(ah(),mh={items:[],more:!1,at:Date.now(),uid:n,err:null,busy:!0},vh(mh,!1));let r=mh;if(r.busy&&!r.items.length){e.appendChild(I(`p`,`cm-wait`,k(`Chargement du fil…`)));return}if(r.err&&!r.items.length){e.appendChild(Gn({cls:`cm-empty`,icon:z.globe,title:k(`Le fil ne répond pas`),text:r.err,action:L(`pill`,k(`Réessayer`),()=>{mh=null,gh()})}));return}if(!r.items.length){e.appendChild(Gn({cls:`cm-empty`,icon:z.globe,title:k(`Personne n'a encore publié`),text:k(`Écris le premier avis : il apparaîtra ici pour tout le monde.`)}));return}let i=I(`div`,`cm-feed`);r.items.forEach(e=>i.appendChild(yh(e))),e.appendChild(i),r.more?e.appendChild(L(`pill cm-more`,r.busy?k(`Chargement…`):k(`Voir plus`),()=>{r.busy||(r.busy=!0,gh(),vh(r,!0))})):r.err&&e.appendChild(I(`p`,`cm-wait`,r.err))}async function vh(e,t){try{let n=await zm(t&&e.items.length?e.items[e.items.length-1].created_at:void 0),r=new Set(e.items.map(e=>e.id));e.items=e.items.concat(n.filter(e=>!r.has(e.id))),e.more=n.length>=20,e.err=null}catch(t){e.err=uh(t)}e.busy=!1,mh===e&&gh()}function yh(e,t={}){return Vh(Rm(e),{...t,pub:e})}function bh(e){let t=e.author?e.author.pseudo:k(`Anonyme`),n=I(`div`,`sh-pad cm-menu`);n.append(I(`div`,`kick`,k(`Avis de {0}`,{0:t})),I(`h2`,`sh-h`,e.track||e.title)),n.append(L(`cm-mrow`,k(`Voir le profil`),()=>Th(e.user_id)),L(`cm-mrow`,k(`Signaler l'avis`),()=>Sh({review:e.id},t)),L(`cm-mrow`,k(`Signaler le profil`),()=>Sh({profile:e.user_id},t)),L(`cm-mrow warn`,k(`Bloquer {0}`,{0:t}),()=>Ch(e.user_id,t))),H(n,{closeButton:!0})}var xh=[[`spam`,j(`Spam ou pub`)],[`offensive`,j(`Insultes ou harcèlement`)],[`hate`,j(`Propos haineux`)],[`sexual`,j(`Contenu sexuel`)],[`other`,j(`Autre chose`)]];function Sh(e,t){if(!Np()){fh(ph());return}let n=I(`div`,`sh-pad cm-menu`);n.append(I(`div`,`kick`,e.review?k(`Signaler l'avis`):k(`Signaler le profil`)),I(`h2`,`sh-h`,k(`Qu'est-ce qui ne va pas ?`)),I(`p`,`sh-sub`,k(`Ton signalement est anonyme pour {0}. Au bout de 3 signalements de personnes différentes, c'est masqué en attendant la modération.`,{0:t}))),xh.forEach(([t,r])=>n.appendChild(L(`cm-mrow`,k(r),async()=>{try{await Qm(e,t),U(),B(k(`Merci, c'est signalé.`))}catch(e){B(uh(e))}}))),H(n,{closeButton:!0})}async function Ch(e,t){if(!Np())fh(ph());else if(confirm(k(`Bloquer {0} ? Ses avis disparaîtront de ton fil. Tu pourras annuler depuis ton profil public.`,{0:t})))try{await $m(e),U(),hh(),gh(),B(k(`Bloqué : {0}`,{0:t}))}catch(e){B(uh(e))}}function wh(){let e=I(`div`,`sh-pad cm-menu`);e.append(I(`div`,`kick`,k(`Mon profil public`)),I(`h2`,`sh-h`,k(`Personnes bloquées`)));let t=I(`div`);t.appendChild(I(`p`,`cm-wait`,k(`Chargement…`))),e.appendChild(t),H(e,{closeButton:!0}),th().then(e=>{t.textContent=``,e.length?e.forEach(e=>{let n=I(`div`,`cm-brow`);n.append(dh(e),I(`b`,``,e.pseudo)),n.appendChild(L(`pill`,k(`Débloquer`),async()=>{try{await eh(e.id),n.remove(),hh(),gh(),B(k(`Débloqué : {0}`,{0:e.pseudo}))}catch(e){B(uh(e))}})),t.appendChild(n)}):t.appendChild(I(`p`,`muted`,k(`Tu n'as bloqué personne.`)))}).catch(e=>{t.textContent=``,t.appendChild(I(`p`,`muted`,uh(e)))})}function Th(e){let t=I(`div`,`sh-pad cm-prof`);t.appendChild(I(`p`,`cm-wait`,k(`Chargement…`))),H(t,{tall:!0,closeButton:!0}),Promise.all([Bm(e),Vm(e)]).then(([n,r])=>{if(t.textContent=``,!n){t.appendChild(Gn({icon:z.globe,title:k(`Profil introuvable`),text:k(`Ce profil n'existe plus.`)}));return}let i=e===km(),a=I(`div`,`cm-ptop`);a.appendChild(dh(n,`avatar big`));let o=I(`div`,`cm-pid`);o.append(I(`h2`,`sh-h`,n.pseudo+(i?k(` (toi)`):``)));let s=I(`div`,`cm-line`);if(s.append(I(`span`,`gbadge g`+n.grade_i,k(n.grade||`Débutant`)),I(`span`,`cm-var`,k(`variété {0}/100`,{0:n.variety}))),o.append(s,I(`p`,`cm-fine`,ie(r.length,`{n} avis publié`,`{n} avis publiés`))),a.appendChild(o),t.appendChild(a),n.photo_hidden&&i){let e=I(`p`,`cm-hidden`,k(`Ta photo a été masquée après des signalements, en attendant la modération.`)+` `);e.appendChild(df()),t.appendChild(e)}let c=I(`div`,`togs`);if(i?c.append(L(`pill`,k(`Modifier mon profil public`),()=>Eh(()=>Th(e))),L(`pill ghost`,k(`Personnes bloquées`),()=>wh())):c.append(L(`pill ghost`,k(`Signaler le profil`),()=>Sh({profile:e},n.pseudo)),L(`pill ghost`,k(`Bloquer {0}`,{0:n.pseudo}),()=>Ch(e,n.pseudo))),t.appendChild(c),!r.length){t.appendChild(I(`p`,`muted cm-pempty`,k(`Pas encore d'avis publié.`)));return}let l=I(`div`,`cm-feed`);r.forEach(e=>l.appendChild(yh(e))),t.appendChild(l)}).catch(e=>{t.textContent=``,t.appendChild(Gn({icon:z.globe,title:k(`Le fil ne répond pas`),text:uh(e)}))})}function Eh(e){if(!Np()){fh(ph());return}let t=Wm(),n=I(`div`,`sh-pad pedit cm-setup`);n.append(I(`div`,`kick`,k(`Communauté`)),I(`h2`,`sh-h`,k(t?`Mon profil public`:`Ton profil public`)),I(`p`,`sh-sub`,k(`Visible par tous : ton pseudo, ta photo, ton grade et tes avis publiés. Ton e-mail reste privé.`)));let r=on().photo,i=t?Nm(t):r,a=t?void 0:r||void 0,o=I(`div`,`pphoto`),s=I(`div`),c=e=>{s.textContent=``;let t=I(`div`,`avatar big`);if(e){let n=new Image;n.alt=``,n.src=e,t.appendChild(n)}else t.textContent=(f.value||F.name||`?`).trim().slice(0,1).toUpperCase()||`?`;s.appendChild(t)},l=I(`input`);l.type=`file`,l.accept=`image/*`,l.hidden=!0,l.addEventListener(`change`,async()=>{let e=l.files&&l.files[0];if(e)try{a=await lh(e),c(a)}catch{B(k(`Cette image n'a pas pu être lue`))}});let u=I(`div`,`togs`);u.append(L(`pill`,k(`Choisir une photo`),()=>l.click()),L(`pill ghost`,k(`Retirer`),()=>{a=null,c(null)})),o.append(s,u,l),n.appendChild(o);let d=I(`label`,`pfield`),f=I(`input`);f.maxLength=24,f.value=t?t.pseudo:(F.name||``).slice(0,24),f.setAttribute(`autocomplete`,`nickname`),f.spellcheck=!1,f.setAttribute(`autocorrect`,`off`),f.enterKeyHint=`done`,d.append(I(`span`,``,k(`Pseudo public`)),f),n.appendChild(d),c(i||null);let p=I(`p`,`cm-err`);n.appendChild(p);let m=I(`div`,`cm-rules`);m.appendChild(I(`b`,``,k(`Règles de la Communauté`)));let h=I(`ul`);[k(`Parle de musique : pas de pub ni de spam.`),k(`Pas d'insultes, de harcèlement ni de propos haineux.`),k(`Pas de contenu sexuel ni de photo choquante.`),k(`Un avis ou une photo signalés par 3 personnes sont masqués, puis vérifiés.`),k(`Tu peux bloquer quelqu'un : ses avis disparaissent de ton fil.`)].forEach(e=>h.appendChild(I(`li`,``,e))),m.appendChild(h),n.appendChild(m);let g=!1,_=L(`big cop`,k(t?`Enregistrer`:`Accepter les règles et continuer`),async()=>{if(g)return;let n=Gm(f.value);if(n)p.textContent=n;else{g=!0,_.classList.add(`busy`),p.textContent=``;try{let n=Fh(),r=await Km({pseudo:f.value,grade:n.grade,grade_i:n.gi,variety:n.v});if(a!==void 0)try{r=await Jm(a)}catch(e){B(uh(e))}hh(),U(),B(k(t?`Profil public enregistré`:`Profil public créé`)),e?setTimeout(()=>e(r),320):gh()}catch(e){p.textContent=uh(e)}g=!1,_.classList.remove(`busy`)}});n.appendChild(_),H(n,{tall:!0,closeButton:!0})}async function Dh(e){if(!Np())return fh(k(`Ton avis est gardé sur ton téléphone. Connecte-toi pour le publier pour tout le monde.`)),!1;let t;try{t=await Um()}catch(e){return B(uh(e)),!1}if(!t)return Eh(()=>{Dh(e)}),!1;try{let t=Fh();return await Ym(e,{grade:t.grade,gi:t.gi,v:t.v}),it(e.id,!0),hh(),B(k(`Publié dans la Communauté`)),!0}catch(e){return B(uh(e)),!1}}async function Oh(e){try{return await Xm(e),it(e.id,!1),hh(),B(k(`Retiré de la Communauté`)),!0}catch(e){return B(uh(e)),!1}}var kh=e=>$e().find(t=>Pm(t)===e.item_key)||null;function Ah(){return I(`div`,`cm-me`)}Object.fromEntries(xh);var jh=gi,Mh=wi,Nh=e=>M(e),Ph=e=>{let t=Math.round((Date.now()-e)/864e5);return t<1?k(`aujourd'hui`):t===1?k(`hier`):t<31?k(`il y a {0} j`,{0:t}):new Date(e).toLocaleDateString(re(),{day:`numeric`,month:`short`,year:`numeric`})};function Fh(){let e=Sf();return{name:F.name||k(`Anonyme`),grade:e.grade.name,gi:e.grade.tier,v:e.variety}}var Ih=null,Lh=null;function Rh(e){Ih=e,Ie(e=>{e===`review`&&W.view()===`comm`&&zh()})}function zh(){if(!Ih)return;let e=Ih;e.textContent=``;let t=$e(),n=et(),r=I(`header`,`vhead`),i=I(`div`);i.append(I(`div`,`kick`,k(`Avis notés sur 10`)),I(`h1`,``,k(`Communauté`))),r.appendChild(i),e.appendChild(r);let a=Om();(!Lh||Lh===`pub`&&!a||Lh===`all`&&a)&&(Lh=a?`pub`:`all`),e.appendChild(a?Wn(k(`Tout le monde peut lire les avis publiés.`),k(`Avec un compte, tu publies tes avis dans « Tout le monde » : chacun peut les lire, même sans compte. Sinon, ils restent sur ton téléphone et voyagent par lien. Un avis signalé par 3 personnes est masqué.`)):Wn(k(`Sans compte : tes avis restent ici et voyagent par lien.`),k(`Pas de serveur ni de compte : tes avis restent sur ton téléphone et voyagent par lien. Ceux que tes proches t'envoient s'ajoutent ici, avec leur grade.`)));let o=L(`big cop write`,null,()=>Kh());o.innerHTML=z.plus+`<span>`+k(`Écrire un avis`)+`</span>`,e.appendChild(o),a&&e.appendChild(Ah());let s=I(`div`,`sc-decs cm-chips`);if((a?[[`pub`,j(`Tout le monde`),0],[`mine`,j(`Mes avis`),t.length],[`in`,j(`Reçus`),n.length]]:[[`all`,j(`Tout`),t.length+n.length],[`mine`,j(`Mes avis`),t.length],[`in`,j(`Reçus`),n.length]]).forEach(([e,t,n])=>s.appendChild(L(`dchip`+(Lh===e?` on`:``),k(t)+(n?` · `+n:``),()=>{Lh=e,zh()}))),e.appendChild(s),Lh===`pub`){let t=I(`div`);e.appendChild(t),_h(t,()=>{Ih===e&&W.view()===`comm`&&Lh===`pub`&&zh()});return}let c=(Lh===`mine`?t:Lh===`in`?n:t.concat(n)).slice().sort((e,t)=>t.at-e.at);if(!c.length){e.appendChild(Gn({cls:`cm-empty`,icon:z.star,title:k(Lh===`in`?`Aucun avis reçu pour l'instant`:`Ton premier avis t'attend`),text:k(Lh===`in`?`Quand un proche te partage un avis Tuneaway, ouvre son lien : tu pourras l'ajouter ici.`:`Note un disque ou un morceau sur 10, écris quelques lignes, puis partage le lien à tes proches.`)}));return}let l=I(`div`,`cm-feed`);c.forEach(e=>l.appendChild(Vh(e))),e.appendChild(l)}function Bh(e,t){if(t)return dh(t.author);let n=I(`div`,`avatar sm`),r=on();if(!e.by&&r.photo){let e=new Image;e.alt=``,e.src=r.photo,n.appendChild(e)}else n.textContent=((e.by?e.by.name:F.name)||`?`).slice(0,1).toUpperCase();return n}function Vh(e,t={}){let n=t.pub||null,r=n?n.user_id===km():!e.by,i=e.by||Fh(),a=I(`article`,`cm-card`+(r?` mine`:``)+(t.compact?` compact`:``)),o=I(`div`,`cm-head`),s=I(`div`,`cm-who`),c=n?L(`cm-name`,i.name+(r?k(` (toi)`):``),()=>Th(n.user_id)):I(`b`,``,i.name+(e.by?``:k(` (toi)`)));s.append(c,(()=>{let t=I(`div`,`cm-line`);return t.append(I(`span`,`gbadge g`+i.gi,k(i.grade)),I(`span`,`cm-var`,k(`variété {0}/100`,{0:i.v})),I(`span`,`cm-when`,Ph(e.at))),!n&&!e.by&&e.pub&&Om()&&t.appendChild(I(`span`,`cm-pub`,k(`Public`))),t})());let l=I(`div`,`cm-note`);if(l.append(I(`b`,``,Nh(e.note)),I(`span`,``,`/10`)),t.compact)o.append(Bh(e,n||void 0),s,l),a.appendChild(o),e.tr&&a.appendChild(I(`p`,`cm-tr`,k(`Morceau : {0}`,{0:e.tr}))),e.text&&a.appendChild(I(`p`,`cm-text`,e.text));else{let t=I(`div`,`cm-top`),r=L(`cm-disc`,null,()=>{Gh(e,r)}),i=V({cover:e.cover,a:e.a,t:e.t});r.setAttribute(`aria-label`,k(`Écouter {0} sur la platine`,{0:e.tr||e.t}));let c=I(`i`,`cm-tri`);c.innerHTML=z.play,i.appendChild(c),r.appendChild(i);let u=I(`div`);u.append(I(`b`,``,e.tr||e.t),I(`span`,``,(e.tr?e.t+` · `:``)+e.a+(e.y?` · `+e.y:``))),r.appendChild(u),t.append(r,l),a.appendChild(t),e.text&&a.appendChild(I(`p`,`cm-text`,e.text)),o.append(Bh(e,n||void 0),s),a.appendChild(o)}if(n&&n.hidden){let e=I(`p`,`cm-hidden`,k(`Masqué après des signalements : visible seulement par toi, en attendant la modération.`)+` `);e.appendChild(df()),a.appendChild(e)}e.by&&!n&&a.appendChild(I(`p`,`cm-fine`,k(`Grade et variété calculés sur le téléphone de {0}.`,{0:i.name})));let u=I(`div`,`cm-acts`),d=()=>e.al||{t:e.t,a:e.a,year:e.y,cover:e.cover};u.appendChild(R(`hb play`,z.play,k(`Écouter sur la platine`),()=>{Gh(e)}));let f=qe(d(),null),p=R(`hb fav`+(f?` on`:``),f?z.addcOn:z.addc,k(f?`Retirer de mes coups de cœur`:`Ajouter à mes coups de cœur`),()=>{let e=Je(d(),null);p.classList.toggle(`on`,e),p.innerHTML=e?z.addcOn:z.addc,p.setAttribute(`aria-label`,k(e?`Retirer de mes coups de cœur`:`Ajouter à mes coups de cœur`)),B(k(e?`Ajouté à tes coups de cœur`:`Retiré de tes coups de cœur`))});if(u.appendChild(p),n&&!n.hidden&&u.appendChild(Hh(n,r)),u.append(R(`hb`,z.bag,k(`Fiche vinyle (Shop)`),()=>{U(),W.shop(d())})),n)r?u.append(R(`hb`,z.notes,k(`Modifier mon avis`),()=>{let t=kh(n);qh(t&&t.al?t.al:d(),e.tr)}),R(`hb`,z.x,k(`Retirer de la Communauté`),async()=>{if(confirm(k(`Retirer ton avis sur « {0} » de la Communauté ? Il reste sur ton téléphone.`,{0:e.tr||e.t})))try{await Zm(n.id);let e=kh(n);e&&it(e.id,!1),hh(),B(k(`Retiré de la Communauté`)),zh()}catch(e){B(e.message)}})):u.appendChild(R(`hb`,z.more,k(`Plus d'options`),()=>bh(n)));else if(e.by)u.appendChild(R(`hb`,z.x,k(`Retirer de mon fil`),()=>{st(e.id),B(k(`Avis retiré de ton fil`))}));else{if(u.append(R(`hb`,z.share,k(`Partager mon avis`),()=>Yh(e)),R(`hb`,z.notes,k(`Modifier mon avis`),()=>qh(d(),e.tr))),Om()){let t=R(`hb globe`+(e.pub?` on`:``),z.globe,e.pub?k(`Retirer de la Communauté`):k(`Publier dans la Communauté`),()=>{e.pub?Oh(e):Dh(e)});u.appendChild(t)}u.appendChild(R(`hb`,z.x,k(`Supprimer mon avis`),()=>Uh(e)))}return a.appendChild(u),a}function Hh(e,t){let n=L(`hb like`+(t?` own`:``),null),r=I(`span`,`cm-likes`);n.innerHTML=z.heart,n.appendChild(r),n.hidden=!0;let i={n:0,mine:!1},a=!1,o=()=>{n.classList.toggle(`on`,i.mine),r.textContent=i.n?M(i.n):``,n.setAttribute(`aria-label`,t?k(`Cœurs reçus : {0}`,{0:i.n}):i.mine?k(`Retirer mon cœur ({0})`,{0:i.n}):k(`J'aime cet avis ({0})`,{0:i.n})),n.setAttribute(`aria-pressed`,String(i.mine))};return n.addEventListener(`click`,async()=>{if(t){B(i.n?k(`Ton avis a reçu {0} cœur(s).`,{0:i.n}):k(`Les cœurs que les autres donnent à ton avis s'affichent ici.`));return}if(!Np()){fh(k(`Connecte-toi pour donner un cœur à cet avis.`));return}if(a)return;a=!0;let n=i;i={n:Math.max(0,i.n+(i.mine?-1:1)),mine:!i.mine},o();try{i=await ch(e.id,i.mine)}catch(e){i=n,B(e.message)}a=!1,o()}),oh(e.id).then(e=>{e&&(i=e,n.hidden=!1,o())}),n}async function Uh(e){if(e.pub&&Om()){if(!confirm(k(`Supprimer ton avis sur « {0} » ? Il sera aussi retiré de la Communauté.`,{0:e.tr||e.t})))return;if(!Np()){fh(k(`Connecte-toi pour retirer cet avis de la Communauté.`));return}if(!await Oh(e))return}else if(!confirm(k(`Supprimer ton avis sur « {0} » ?`,{0:e.tr||e.t})))return;at(e.id),B(k(`Avis supprimé`))}var Wh=!1;async function Gh(e,t){if(!Wh){Wh=!0,t?.classList.add(`wait`);try{let t=e.al&&e.al.id?e.al:null;if(t||(B(k(`Je cherche le disque…`)),t=await jh({a:e.a,t:e.t,y:e.y},-6).catch(()=>null)),!t){B(k(`Pas trouvé en écoute pour l'instant`));return}let n=-1;if(e.tr){let r=u(e.tr);n=(await yi(t).catch(()=>[])).findIndex(e=>!!e.src&&u(e.t)===r)}U(),W.play(t,{ctx:{kind:`review`,...ae(j(`Avis · {0}`),{0:e.by?e.by.name:k(`toi`)})},autoplay:!0,...n>=0?{at:{i:n}}:{}})}finally{Wh=!1,t?.classList.remove(`wait`)}}}function Kh(){let e=I(`div`,`sh-pad`);e.append(I(`div`,`kick`,k(`Écrire un avis`)),I(`h2`,`sh-h`,k(`Quel disque ?`)));let t=(e,t,n,r)=>{let i=L(`lrow`,null,r),a=I(`div`);return a.append(I(`b`,``,t),I(`span`,``,n)),i.append(V(e),a),i};if(G.al){let n=G.al,r=Ri();e.appendChild(I(`p`,`cm-sec`,k(`Sur la platine`))),e.appendChild(t(n,n.t,n.a+` · `+k(`l'album`),()=>qh(n,null))),r&&e.appendChild(t(n,r.t,k(`Morceau de {0}`,{0:n.t}),()=>qh(n,r.t)))}let n=Ke().slice(0,8);n.length&&(e.appendChild(I(`p`,`cm-sec`,k(`Coups de cœur`))),n.forEach(n=>{let r=n;e.appendChild(t(r,n.tr?n.tr.t:n.t,(n.tr?n.t+` · `:``)+n.a,()=>qh(r,n.tr?n.tr.t:null)))}));let r=Be().slice(0,6);r.length&&(e.appendChild(I(`p`,`cm-sec`,k(`Mis de côté`))),r.forEach(n=>{let r=n;e.appendChild(t(r,r.t,r.a,()=>qh(r,null)))})),e.appendChild(I(`p`,`cm-sec`,k(`Chercher un disque`)));let i=I(`label`,`search`);i.innerHTML=z.search;let a=I(`input`);a.type=`search`,a.placeholder=k(`Artiste ou album…`),a.enterKeyHint=`search`,a.setAttribute(`aria-label`,k(`Chercher un disque à noter`)),i.appendChild(a),e.appendChild(i);let o=I(`div`);e.appendChild(o);let s,c=0;a.addEventListener(`input`,()=>{clearTimeout(s),s=setTimeout(async()=>{let e=a.value.trim(),n=++c;if(o.textContent=``,e.length<2)return;let r=[];try{r=await Mh(e)}catch{r=[]}n===c&&(r.length?r.slice(0,8).forEach(e=>o.appendChild(t(e,e.t,e.a+(e.year?` · `+e.year:``),()=>qh(e,null)))):o.appendChild(I(`p`,`muted`,k(`Rien trouvé.`))))},380)}),H(e,{tall:!0,closeButton:!0})}function qh(e,t){let n=tt(e,t),r=I(`div`,`sh-pad cm-edit`);r.append(I(`div`,`kick`,k(n?`Modifier mon avis`:`Mon avis`)));let i=I(`div`,`cm-disc`);i.appendChild(V(e));let a=I(`div`);a.append(I(`b`,``,t||e.t),I(`span`,``,(t?e.t+` · `:``)+e.a)),i.appendChild(a),r.appendChild(i);let o=I(`div`,`cm-big`),s=I(`b`,``,`7`);o.append(s,I(`span`,``,`/10`)),r.appendChild(o);let c=I(`input`,`cm-range`);c.type=`range`,c.min=`0`,c.max=`10`,c.step=`0.5`,c.value=String(n?n.note:7),c.setAttribute(`aria-label`,k(`Note sur 10`));let l=()=>{s.textContent=Nh(+c.value),c.style.setProperty(`--v`,c.value*10+`%`)};c.addEventListener(`input`,l),l(),r.appendChild(c);let u=I(`textarea`,`cm-ta`);u.rows=5,u.maxLength=600,u.placeholder=k(`Ta chronique en quelques lignes : ce qui t'a marqué, le moment où l'écouter…`),u.value=n?n.text:``,u.setAttribute(`aria-label`,k(`Ta chronique`));let d=I(`p`,`cm-count`),f=()=>{d.textContent=u.value.length+` / 600`};u.addEventListener(`input`,f),f(),r.append(u,d);let p=!1,m=I(`p`,`fine`),h=()=>{m.textContent=k(p?`Visible par tous dans la Communauté, avec ton pseudo public et ton grade.`:`Ton avis reste sur ton téléphone. Il ne part que si tu partages son lien.`)};if(Om()){p=n?!!n.pub:!!Np();let e=I(`div`,`cm-pubrow`),t=I(`div`);t.append(I(`b`,``,k(`Publier dans la Communauté`)),I(`span`,``,Np()?k(`Tout le monde pourra le lire.`):k(`Avec un compte Tuneaway (gratuit).`)));let i=L(`sw`+(p?` on`:``),null,()=>{p=!p,i.classList.toggle(`on`,p),i.setAttribute(`aria-pressed`,String(p)),h()});i.setAttribute(`aria-pressed`,String(p)),i.setAttribute(`aria-label`,k(`Publier dans la Communauté`)),i.appendChild(I(`i`)),e.append(t,i),r.appendChild(e)}r.appendChild(L(`big cop`,k(n?`Mettre à jour`:`Publier (+25 XP)`),async()=>{let r=!!(n&&n.pub),i=rt(e,t,+c.value,u.value);if(U(),B(k(n?`Avis mis à jour`:`Avis publié · +25 XP`)),p){if(!await Dh(i))return}else r&&Np()&&await Oh(i);setTimeout(()=>Jh(i),300)})),h(),r.appendChild(m),H(r,{tall:!0,closeButton:!0})}function Jh(e){let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,k(`Avis publié`)),I(`h2`,`sh-h`,k(`Le partager ?`)),I(`p`,`sh-sub`,k(`Tes proches reçoivent un lien : ils voient ta note, ta chronique, ton pseudo et ton grade, et peuvent l'ajouter à leur fil.`))),t.appendChild(Vh(e,{compact:!0})),t.append(L(`big cop`,k(`Partager le lien`),()=>{U(),Yh(e)}),L(`big ghost`,k(`Plus tard`),()=>U())),H(t,{closeButton:!0})}async function Yh(e){let t=ct(e,Fh()),n=k(`Mon avis Tuneaway sur « {0} » : {1}/10`,{0:e.tr||e.t,1:Nh(e.note)});try{if(navigator.share){await navigator.share({title:n,text:n,url:t});return}}catch(e){if(e?.name===`AbortError`)return}try{await navigator.clipboard.writeText(t),B(k(`Lien copié`))}catch{prompt(k(`Copie ce lien :`),t)}}function Xh(e){let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,k(`Avis partagé par {0}`,{0:e.by?e.by.name:k(`un proche`)})),I(`h2`,`sh-h`,e.tr||e.t)),t.appendChild(Vh(e));let n=et().some(t=>t.id===e.id)||$e().some(t=>t.id===e.id);t.appendChild(L(`big cop`,k(n?`Déjà dans ton fil`:`Ajouter à mon fil`),()=>{ot(e)&&B(k(`Avis ajouté à ton fil Communauté`)),U(),W.go(`comm`)})),H(t,{tall:!0,closeButton:!0})}function Zh(e){let t=I(`div`,`as-reviews`),n=nt(e),r=tt(e,null),i=I(`div`,`kick`);return i.textContent=n.length?k(`Avis · {0}`,{0:n.length}):k(`Avis`),t.appendChild(i),n.slice(0,3).forEach(e=>t.appendChild(Vh(e,{compact:!0}))),t.appendChild(L(`pill`,k(r?`Modifier mon avis`:`Donner mon avis`),()=>qh(e,null))),t}var Qh=Va,$h=new Set;Ie(e=>{e===`side`&&$h.forEach(e=>e())});function eg(e,t=`ib`){let n=R(t+` keep`,z.keep,k(`Mettre de côté`)),r=()=>{if(!n.isConnected&&n.__seen){$h.delete(r);return}n.isConnected&&(n.__seen=!0);let t=e();n.classList.toggle(`on`,!!t&&Ve(t))};return $h.add(r),r(),n.addEventListener(`click`,t=>{t.stopPropagation();let r=e();if(!r)return;let i=He(r);n.classList.remove(`pop`),n.offsetWidth,i&&n.classList.add(`pop`);try{i&&navigator.vibrate&&navigator.vibrate(10)}catch{}B(k(i?`Mis de côté · consultable hors ligne`:`Retiré de ta sélection`))}),n}function tg(e){let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,k(`Ajouter à une playlist`)),I(`h2`,`sh-h`,e.t),I(`p`,`sh-sub`,e.a));let n=I(`div`,`crlist`);t.appendChild(n);let r=()=>{n.textContent=``,ft().forEach(t=>{let i=t.items.some(t=>P(t)===P(e)),a=L(`crrow`+(i?` in`:``),null,()=>{ht(t,e),r()});a.append(I(`b`,``,t.name),I(`span`,``,ie(t.items.length,`{n} disque`,`{n} disques`)),I(`i`,``,i?`✓`:`+`)),n.appendChild(a)}),ft().length||n.appendChild(I(`p`,`empty sm`,k(`Aucune playlist pour l'instant.`)))};r();let i=I(`form`,`inrow`),a=I(`input`);a.placeholder=k(`Nouvelle playlist (ex. Dimanche matin)`),a.maxLength=40,a.enterKeyHint=`done`;let o=L(`pill cop`,k(`Créer`));o.type=`submit`,i.append(a,o),i.addEventListener(`submit`,t=>{t.preventDefault();let n=a.value.trim();n&&(mt(n,[e]),a.value=``,r(),B(k(`Playlist « {0} » créée`,{0:n})))}),t.appendChild(i),H(t,{closeButton:!0})}function ng(e,t){let n=I(`div`,`cov typo`);return n.style.setProperty(`--a`,t&&t.acc||`var(--cop)`),n.append(I(`i`,``,String(e.y||``)),I(`b`,``,e.t),I(`span`,``,e.a)),n}function rg(e,t){let n=I(`div`,`albsheet`),r=I(`div`,`as-top`);r.appendChild(V(e,!0,`as-cov`));let i=I(`div`,`as-meta`),a=e.sc?Qh.get(e.sc):void 0;i.append(I(`div`,`kick`,[a?a.nom:null,e.y0||e.year].filter(Boolean).join(` · `)),I(`h2`,``,e.t),I(`p`,``,e.a)),e.why&&i.appendChild(I(`p`,`why`,k(`Pourquoi ce disque : {0}`,{0:e.why}))),r.appendChild(i),n.appendChild(r);let o=I(`div`,`as-acts`),s=L(`big cop`,null,()=>{U(),W.play(e,t||{})});s.innerHTML=z.vinyl+`<span>`+k(`Sortir le disque`)+`</span>`,o.append(s,eg(()=>e,`rb`),R(`rb`,z.plus,k(`Ajouter à une playlist`),()=>tg(e)),R(`rb`,z.crate,k(`Vinyle : éditions et prix`),()=>{U(),W.shop(e)})),n.appendChild(o);let c=I(`div`,`as-notes`);c.appendChild(I(`div`,`kick`,k(`Histoire`)));let l=I(`p`,``,k(`Recherche dans Wikipédia…`));c.appendChild(l),n.appendChild(c),Wd(e,300).then(e=>{l.isConnected&&(e?(l.textContent=e.text,c.appendChild(Un(`src`,k(`Wikipédia`)+de(e.lang)+` · CC BY-SA ↗`,e.url))):l.textContent=a?a.histoire[0]:k(`Pas d'article trouvé pour ce disque.`))}).catch(()=>{l.textContent=``}),n.appendChild(Zh(e)),e.url&&n.appendChild(Un(`srcbtn`,(Fa(e)===`Deezer`?k(`Ouvrir dans Deezer`):k(`Écouter en entier sur Apple Music`))+` ↗`,e.url)),H(n,{closeButton:!0})}var ig=new Map(Yl.map(e=>[e.n,e])),ag=`http://www.w3.org/2000/svg`,og=1e3,sg=9,cg=(e,t)=>{let n=document.createElementNS(ag,e);for(let e in t)n.setAttribute(e,t[e]);return n},lg=null,ug=()=>lg=lg||fetch(`geo/countries-110m.json`).then(e=>e.json()).then(e=>Hl(e,e.objects.countries).features).catch(e=>{throw lg=null,e}),dg=Pl().scale(og/(2*Math.PI)).translate([og/2,0]).rotate([-11,0]).precision(.3),fg=dg([11,80])[1],pg=dg([11,-57])[1],mg=(e,t)=>Math.min(e/og,t/(pg-fg));function hg(e,t,n){let r=Math.max(1,Math.min(sg,e.z)),i=r*mg(t,n),a=t/i/2,o=n/i/2,s=a*2>=og?og/2:Math.max(a,Math.min(og-a,e.x)),c=(fg+pg)/2;return{z:r,x:s,y:o*2>=pg-fg?c:Math.max(fg+o,Math.min(pg-o,e.y)),s:i}}function gg(e,t){let n=document.createElement(`div`);n.className=`qz-map`;let r=cg(`svg`,{"aria-hidden":`true`}),i=cg(`g`,{class:`qz-g`}),a=cg(`g`,{class:`qz-land`}),o=cg(`g`,{}),s=cg(`path`,{class:`qz-grid`}),c=``;for(let e=-150;e<=180;e+=30){let t=dg([e,0])[0];c+=`M${t} -900V900`}for(let e of[-60,-30,0,30,60])c+=`M0 ${dg([0,e])[1]}H${og}`;s.setAttribute(`d`,c),i.append(s,a,o),r.appendChild(i);let l=document.createElement(`div`);l.className=`qz-ctl`;let u=(e,t,n)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.setAttribute(`aria-label`,t),r.addEventListener(`click`,()=>{b(!0),x({z:f.z*n})}),l.appendChild(r),r};u(`+`,e.plus,1.8);let d=u(`−`,e.minus,1/1.8);n.append(r,l);let f={z:1,x:og/2,y:(fg+pg)/2,s:1},p=[],m=null,h=!1,g=null,_=new Map,v=ul(dg),y=()=>({w:n.clientWidth||360,h:n.clientHeight||260});ug().then(e=>{p=e.filter(e=>Number(e.id)!==10),p.forEach(e=>{let t=ig.get(Number(e.id)),n=cg(`path`,{d:v(e)||``});a.appendChild(n),t&&_.set(t.c,n)})},()=>{});let b=e=>i.classList.toggle(`glide`,e),x=(e={})=>{let{w:t,h:r}=y();Object.assign(f,hg({...f,...e},t,r)),i.style.transform=`translate(${t/2-f.x*f.s}px,${r/2-f.y*f.s}px) scale(${f.s})`,n.style.setProperty(`--z`,String(1/f.s)),d.disabled=f.z<=1},S=(e,t)=>{let{w:n,h:r}=y();return[f.x+(e-n/2)/f.s,f.y+(t-r/2)/f.s]},C=(e,t)=>{let[n,r]=dg(e),i=cg(`g`,{class:`qz-pin `+t,transform:`translate(${n} ${r})`}),a=cg(`g`,{class:`qz-i`});a.append(cg(`circle`,{r:`16`,class:`h`}),cg(`circle`,{r:`7`,class:`d`})),i.appendChild(a),o.appendChild(i)},w=(e,n)=>{let r=S(e,n);if(r[0]<0||r[0]>og)return;let i=dg.invert(r);if(!i||!isFinite(i[0])||!isFinite(i[1]))return;let a=p.find(e=>ic(e,i)),s=a?ig.get(Number(a.id)):void 0;g?.classList.remove(`on`),g=s&&_.get(s.c)||null,g?.classList.add(`on`),o.textContent=``,C(i,`me`);let c=!m;m={ll:i,c:s?s.c:null},c&&f.z<2&&y().w<700&&(b(!0),x({z:3,x:r[0],y:r[1]})),t({ll:i,c:m.c,name:s?fe(s.c,s.name):``})},T=new Map,E=!1,D={x:0,y:0},ee=0,O=e=>{let t=n.getBoundingClientRect(),r=t.width?n.clientWidth/t.width:1;return{x:(e.clientX-t.left)*r,y:(e.clientY-t.top)*r}},te=(e,t)=>{let n=S(t.x,t.y),{w:r,h:i}=y(),a=hg({...f,z:e},r,i);x({z:e,x:n[0]-(t.x-r/2)/a.s,y:n[1]-(t.y-i/2)/a.s})},ne=()=>{let[e,t]=[...T.values()];return{d:Math.hypot(e.x-t.x,e.y-t.y)||1,x:(e.x+t.x)/2,y:(e.y+t.y)/2}};r.addEventListener(`pointerdown`,e=>{if(T.size>1)return;let t=O(e);T.set(e.pointerId,t);try{r.setPointerCapture(e.pointerId)}catch{}b(!1),T.size===1?(E=!1,D=t):(E=!0,ee=ne().d)}),r.addEventListener(`pointermove`,e=>{let t=T.get(e.pointerId);if(!t)return;let n=O(e),r=T.size===2?ne():null;if(T.set(e.pointerId,n),r){let e=ne();x({x:f.x-(e.x-r.x)/f.s,y:f.y-(e.y-r.y)/f.s}),te(f.z*e.d/ee,e),ee=e.d}else!E&&Math.hypot(n.x-D.x,n.y-D.y)<8||(E||(E=!0),x({x:f.x-(n.x-t.x)/f.s,y:f.y-(n.y-t.y)/f.s}))});let re=e=>{if(T.delete(e.pointerId)&&!E&&!h&&e.type===`pointerup`){let t=O(e);w(t.x,t.y)}};r.addEventListener(`pointerup`,re),r.addEventListener(`pointercancel`,re),r.addEventListener(`wheel`,e=>{e.preventDefault(),b(!1),te(f.z*Math.exp(-e.deltaY*.0022),O(e))},{passive:!1});let k=typeof ResizeObserver==`function`?new ResizeObserver(()=>{b(!1),h?j(!1):x()}):null;k?.observe(n),x();let A=null,j=e=>{if(!A)return;let t=[dg(A),...m?[dg(m.ll),...Array.from({length:19},(e,t)=>dg(ac(m.ll,A)((t+1)/20)))]:[]],n=t.map(e=>e[0]),r=t.map(e=>e[1]),{w:i,h:a}=y(),o=Math.max(...n)-Math.min(...n),s=Math.max(...r)-Math.min(...r),c=Math.min((i-90)/Math.max(o,1),(a-90)/Math.max(s,1))/mg(i,a);b(e),x({z:Math.min(5,c),x:(Math.max(...n)+Math.min(...n))/2,y:(Math.max(...r)+Math.min(...r))/2})};return{el:n,point:()=>m,reveal(e,t){if(h=!0,A=e,_.get(t)?.classList.add(`ok`),o.textContent=``,m){let t=ac(m.ll,e),n=``,r=NaN;for(let e=0;e<=60;e++){let i=dg(t(e/60));n+=(e&&Math.abs(i[0]-r)<og/2?`L`:`M`)+i[0]+` `+i[1],r=i[0]}o.appendChild(cg(`path`,{d:n,class:`qz-line`})),C(m.ll,`me`)}C(e,`ok`),j(!0)},destroy:()=>{k?.disconnect(),n.remove()}}}var _g=new Map(`jjazz|32|8|7049|wd
enka|54|30|2441|wd
ymo|25|4|18713|wd
kankyo|19||6201|d
jrock|17||4878|d
noisejp|34|8|10164|wd
okinawa|14|4|402|wd
kpop|98|93|7919803|wd
trot|54|23|11705|wd
kpsych|9||1179|d
cantopop|63|26|40378|wd
shidaiqu|27|9|135|wd
chinarock|35|13|549|wd
mandopop|64|24|80823|wd
khoomei|49||85630|d
nhacvang|26|7|2854|wd
lukthung|39|17|133|wd
molam|44|20|559|wd
khmerrock|7|2||w
dangdut|57|25|14208|wd
gamelan|40|8||w
kroncong|54|17|39211|wd
opm|23|1|118178|wd
malaypop|2||56|d
bollywood|38|8|29161|wd
hindustani|70|29|108621|wd
carnatic|65|32|29528|wd
bhangra|64|28|43411|wd
goatrance|70|22|269398|wd
qawwali|75|43|90501|wd
pakpop|54||109095|d
baul|14||3550|d
baila|8|3|0|wd
nepali|14||3809|d
afghan|48|17|9649|wd
shashmaqam|54|26|6256|wd
dombra|13||3286|d
tuva|57|26|12126|wd
russianrock|62|15|282189|wd
estrada|22||8449|d
arabesk|69|16|1020030|wd
turkpop|48|5|1057524|wd
tarab|38|4|257973|wd
mahraganat|45|7|151498|wd
fairuz|74||571511|d
dabke|61|30|16185|wd
iraqmaqam|10||1778|d
persian|42|12|13846|wd
iranpop|46|10|61337|wd
mizrahi|63|17|200994|wd
palestine|0|||-
amman|47||73126|d
saudi|4||150|d
khaleeji|41|7|82954|wd
yemen|33||23361|d
georgia|20||6737|d
duduk|39||38097|d
mugham|61|33|9221|wd
chanson|92|48|2861416|wd
yeye|70|20|397577|wd
rapfr|68|10|21471084|wd
manouche|76|30|278048|wd
musette|29|7|6362|wd
coldwave|45|14|14335|wd
zouk|76|23|1154903|wd
maloya|69|20|317234|wd
ukrock|70|12|10315133|wd
ukelectro|60|9|1520256|wd
ukgarage|84|32||w
britpop|94|47|6399788|wd
punkuk|86||1746110|d
postpunk|78||836795|d
grime|82|32|819593|wd
dnb|73|48|49593|wd
triphop|89|46|1344497|wd
dubstep|79|49|137823|wd
idm|81|30|904305|wd
northernsoul|59|15||w
twotone|69|20||w
nwobhm|96||8109898|d
shoegaze|81|48|208380|wd
britfolk|56||125456|d
asianunder|37|6|58436|wd
welsh|27|2|129799|wd
glasgow|59||152438|d
irishtrad|58|18|76356|wd
technode|81||1162747|d
ndw|67|23|149277|wd
schlager|89|41|1521108|wd
eurodance|81|45|230497|wd
gabber|69|25|145869|wd
trancenl|96||6186739|d
newbeat|42|16|2801|wd
swisselectro|46||64453|d
austropop|51|10|143238|wd
viennadub|72||489068|d
italia|78||807062|d
canzone|70||390962|d
progit|31|6||w
italodisco|69|32|64595|wd
napoli|66|24|104288|wd
tarantella|63|43|6143|wd
flamenco|88|105|426799|wd
rumbacat|48|13|34891|wd
movida|43||50411|d
galicia|21|3|17497|wd
fado|89|53|882223|wd
rebetiko|61|39|5167|wd
entechno|28|4|38409|wd
nordic|94||4582908|d
melodeath|89|53|1058086|wd
blackmetal|62|17|164135|wd
ecmjazz|40||39148|d
spacedisco|49|11||w
bergen|69||369689|d
danishindie|44||53262|d
suomirock|53|10|233916|wd
fintango|33|10|3171|wd
iceland|82||1237386|d
estonia|43||51362|d
latvia|32||19459|d
vilnius|3||96|d
polishjazz|36|11|4712|wd
discopolo|59|20|55549|wd
prague|0|||-
czpop|38||32513|d
slovpop|30||17533|d
tanchaz|19||5775|d
hubeat|0|||-
lautari|42||49172|d
rominimal|28||13538|d
bgvoices|18||5574|d
chalga|69|22|251134|wd
turbofolk|81|33|536973|wd
guca|44|8|92144|wd
klapa|72|29|160087|wd
laibach|35||26629|d
sevdah|56|26|9418|wd
skopje|55||122250|d
isopoly|10||1654|d
kyiv|61||187679|d
minsk|19||5856|d
moldova|39||37367|d
hiphop|97|123|4614563|wd
soul|96||6311054|d
blues|97|126|4550922|wd
funk|97|73|4687734|wd
usrock|54|5|5522226|wd
bebop|89|53|986970|wd
nola|87||2174883|d
freejazz|77|41|120967|wd
spiritual|33|5|49952|wd
memphis|85||1491945|d
phillysoul|62|18|149937|wd
disco|93|72|1402498|wd
gospel|86|58|399356|wd
gogo|58|10|614562|wd
doowop|79|38|206662|wd
detroittechno|64|21|107604|wd
chicagohouse|34||23821|d
westcoast|88|29|18731838|wd
southrap|77|17|9576171|wd
newjack|53|26|4814|wd
grunge|99|72|15022381|wd
nypunk|84||1417150|d
dchc|61||179953|d
sfpsych|83||1337619|d
surf|40|9|25762|wd
yacht|56|13|165864|wd
rockabilly|92|45|3483548|wd
country|96|88|3181061|wd
bluegrass|85|41|613771|wd
cajun|42|17|2220|wd
tejano|69|15|1512174|wd
salsa|89|40|1761629|wd
slackkey|19||6298|d
canfolk|79||984776|d
quebec|20|2|38168|wd
toronto|41|1|39910222|wd
inuit|37|10|8902|wd
mariachi|91|41|3521323|wd
norteno|63|9|4201383|wd
bolero|64||243101|d
jarocho|33|8|8849|wd
punta|7||873|d
nicaragua|23||8765|d
panama|25|5|7967|wd
son|78|25|980063|wd
mambo|37|8|21828|wd
afrocuban|41|10|21515|wd
rumbacuba|12||2602|d
ska|94|66|2654476|wd
rocksteady|83|32|1206182|wd
dancehall|89|40|1854604|wd
kompa|57|15|105863|wd
rasin|24|6|3646|wd
merengue|86|36|1344615|wd
bachata|92|38|7220457|wd
reggaeton|87|54|565745|wd
calypso|73|38|72135|wd
soca|65|23|103889|wd
cumbia|83|34|898755|wd
champeta|48|7|272747|wd
vallenato|87|29|5446916|wd
salsacali|82||1255361|d
joropo|54|16|57909|wd
pasillo|60|14|234739|wd
chicha|21|3|18492|wd
afroperu|27||12130|d
andean|53|14|70144|wd
nuevacancion|65|20|144359|wd
argentina|69||334878|d
folkarg|60||174455|d
rockarg|67|13|2006891|wd
candombe|57|24|18740|wd
guarania|47|13|30503|wd
tropicalia|71|21||w
samba|97|92|4570167|wd
choro|47|19|4479|wd
forro|78|21|2746516|wd
funkcarioca|77|17|10367934|wd
axe|75|18|2684621|wd
mangue|56|11|281024|wd
sambasoul|2|1||w
afrobeats|78|20|3001623|wd
juju|48|15|20150|wd
fuji|31|7|10430|wd
highlife|64|24|84427|wd
hiplife|48|7|270374|wd
mbalax|70|21|326061|wd
baobab|36||27440|d
mali|18||5727|d
wassoulou|43|9||w
guinea|28||13687|d
coupedecale|51|6|1068995|wd
burkina|34||23547|d
tuareg|33|6|27582|wd
benin|52||98488|d
togo|12||2423|d
makossa|53|13|90116|wd
bikutsi|43|12|18403|wd
gabon|30|5|28013|wd
rumbacongo|57|13|197439|wd
congotronics|13||3506|d
brazza|32||20065|d
semba|50|11|92775|wd
kuduro|59|18|81244|wd
kwaito|61|20|78111|wd
amapiano|69|18|655684|wd
gqom|40|8|43433|wd
sajazz|50||91103|d
mbaqanga|48|16|13323|wd
chimurenga|32|8|6943|wd
zamrock|34|11|2681|wd
marrabenta|38|10|11406|wd
salegy|35|9|8646|wd
sega|44|18|2708|wd
benga|40|6|104570|wd
taarab|39|16|552|wd
bongoflava|57|12|263562|wd
kampala|38||34716|d
burundi|16||4637|d
somalia|1||19|d
sudan|7||944|d
gnawa|49|17|12678|wd
ghiwane|39||36906|d
rai|87|38|1348028|wd
chaabi|47||74164|d
kabyle|64||242095|d
oudtn|47||73389|d
libya|14||3737|d
mauritania|16||4334|d
morna|77|28|485775|wd
kora|29||15329|d
gumbe|24|6|3349|wd
palmwine|35|9|7760|wd
aboriginal|14||3772|d
outback|51|4|10350637|wd
ozpsych|84||1392680|d
dunedin|28|7|5527|wd
maori|31||19228|d
jpop|88|69|547424|wd
jfusion|43||50528|d
jrockmain|71|22|402950|wd
visualkei|74|40|78730|wd
anisong|63|16|261613|wd
vgmjp|27||12283|d
tsugaru|30|7|7222|wd
jhiphop|52|11|124588|wd
khiphop|76||711979|d
krnb|54||117660|d
pansori|52|27|2077|wd
cantorock|0|||-
chineseclassic|10||1902|d
hokkien|11||2303|d
vpop|42|8|57286|wd
indopop|37|6|59727|wd
jaipong|32|12|22|wd
pinoyhiphop|38||31808|d
indianindie|26||11675|d
punjabipop|48||76039|d
ghazal|76|75|47768|wd
kollywood|69||352314|d
rabindra|34|12|823|wd
shaabieg|50||86127|d
egpop|89||2917249|d
lebindie|49||81532|d
arabpop|89||2655193|d
israrock|33|6|24280|wd
iranrap|36||28265|d
kurdish|50|11|94001|wd
turkrap|51|5|2513814|wd
turku|59|11|503921|wd
varfr|89||2674325|d
frpop|62|9|2698737|wd
jazzparis|14||3688|d
bretagne|45|7|176801|wd
corse|40|7|68393|wd
synthwavefr|75||647005|d
belgianscene|98||10466591|d
ebm|69|33|54292|wd
nederpop|45|7|167511|wd
merseybeat|91|35|8204926|wd
acidjazz|90|38||w
madchester|46|6|336161|wd
loversrock|35|11|3169|wd
ukdrill|39|5|155478|wd
ukjazz|41||46349|d
ukambient|54||118879|d
irishrock|51|4|9509760|wd
deutschrap|83||1344891|d
hamburg|31|5|30558|wd
itpop|87||2193001|d
itrap|56|9|630276|wd
italohouse|38|12|5633|wd
spanpop|86||1727318|d
newflamenco|64|12|1287972|wd
spindie|54||109158|d
intervencao|28||14021|d
laiko|59|19|76802|wd
swejazz|19|4|4847|wd
swehouse|98||10635214|d
russpop|57|11|343971|wd
russrap|77||714441|d
bards|44||55585|d
novival|42||47229|d
rnbus|94|48|4783039|wd
uspop|100||31084632|d
indieus|92||3977943|d
emo|91|59|1118966|wd
thrash|98|70|10943363|wd
neosoul|83|28|2505269|wd
hyphy|46|6|325605|wd
exotica|38|12|4791|wd
minimalism|67||281946|d
montreal|77||724761|d
banda|59|9|1150726|wd
tumbados|44|3|2439586|wd
rockmx|44|4|1051505|wd
timba|44|9|59966|wd
trova|58|12|285582|wd
plena|33|11|983|wd
dembow|38|5|123001|wd
mento|52|19|14595|wd
mpb|83|24|5907529|wd
sertanejo|78|17|37165329|wd
pagode|89||2755886|d
brrock|62|8|5817734|wd
clube|77||747308|d
brjazz|29|4|47203|wd
tecnobrega|47|10|70250|wd
tango|63|21|102471|wd
cumbiavillera|48|8|188194|wd
chamame|54|21|15921|wd
argtrap|92||3810073|d
chilepop|78||784414|d
reggaetoncol|29||15733|d
salsave|42||48808|d
nghighlife|62||209465|d
alte|34|2|516016|wd
afrohouse|48|7|308440|wd
gengetone|24||9457|d
singeli|13|4|91|wd
soukous|70|21|371624|wd
ethpop|40||38802|d
senhiphop|22||8218|d
mandinggriot|55||122714|d
reggaeci|82||1287710|d
chaabima|32|6|19743|wd
kizomba|73|29|206161|wd
funana|29|8|2695|wd
burgerhl|20|5|2371|wd
ozelectro|79||897432|d
wellington|37||29648|d
tallava|43|9||w
albanianhiphop|15|3|4189|wd
zamba|34|13|92|wd
cuarteto|46|7|180028|wd
argentineheavymeta|14|3||w
argentinepunk|7|2||w
austrianhiphop|14|3||w
unblackmetal|76|25||w
plunderphonics|38|10|12082|wd
australianhiphop|39|6|90066|wd
melbournebounce|31|6||w
deepfunk|26|5|9943|wd
australianjazz|14|3||w
australianhardcore|2|1||w
australianindieroc|3|1|289|wd
australianska|2|1||w
australianthrashme|2|1||w
balkanfolkmusic|20|3|16960|wd
bosnianrootmusic|2|1||w
bangladeshihiphop|7|2||w
belgianjazz|31|6||w
belgianrock|26|5||w
acidcore|14|3||w
belgianhardcoretec|14|3||w
bulgarianhiphop|14|3||w
frevo|62|23|63564|wd
baiao|61|12|660757|wd
maracatu|43|10|28376|wd
brega|60|9|1414098|wd
carimbo|43|9|49665|wd
sambareggae|26|8|639|wd
sambarock|53|8|571508|wd
sambass|40|8||w
funkmelody|39|6|85704|wd
funkostentacao|48|6|590744|wd
braziliangauchomus|42|6|159091|wd
sambajazz|42|6|148614|wd
arrocha|55|5|11913404|wd
brazilianpunkrock|26|5||w
pagodebaiano|48|5|1056918|wd
sambaenredo|37|5|106075|wd
sambaderoda|18|5|358|wd
arrochadeira|21|4||w
brazilianbass|50|4|4544288|wd
bregafunk|34|4|122873|wd
brazilianhiphop|45|4|1291451|wd
brazilianthrashmet|21|4||w
bregapop|25|4|19673|wd
coco|21|4||w
jovemguarda|16|4|1356|wd
rodadesamba|7|2||w
sertanejouniversit|46|3|5364064|wd
forropedeserra|21|2|45660|wd
brazilianrapgeek|7|2||w
gauchorock|15|2|11688|wd
canadianhiphop|26|5|10503|wd
canadianrock|21|4||w
canadianblues|7|2||w
swisshiphop|21|4||w
himenetarava|7|2||w
cumbiaboliviana|7|2||w
chileancumbia|20|2|33609|wd
chineseopera|86|34||w
cpop|71|23|333571|wd
chinesehiphop|35|7||w
jazzinchina|14|3||w
porro|36|5|97972|wd
colombianrock|21|4||w
musicapopularcolom|34|2|628123|wd
colombianhiphop|2|1||w
trova2|46|7|225930|wd
czechhiphop|21|4||w
czechrock|2|1||w
trance|87|58|481896|wd
folkmetal|84|51|291480|wd
neuedeutscheharte|90|38|3264400|wd
hardcore|58|35|3691|wd
minnesang|53|35|41|wd
breakcore|55|25|9312|wd
minimaltechno|69|19|434492|wd
hardtrance|52|19|16442|wd
electroindustrial|58|18|66309|wd
pornogrind|63|17||w
digitalhardcore|40|16|1375|wd
aggrotech|47|14|22349|wd
handsup|42|13|9447|wd
berlinschoolofelec|35|12|1382|wd
germanopera|47|10||w
germanrock|39|9|22748|wd
dubtechno|43|9||w
teutonicthrashmeta|43|9||w
medievalfolkrock|44|9|62350|wd
powernoise|43|9||w
guggenmusik|35|7||w
neuedeutschetodesk|38|8|27799|wd
germanjazz|35|7||w
germanpunk|45|7|158759|wd
hardtechno|31|7|9241|wd
volkstumlichemusik|33|6|26231|wd
darkrock|33|5|47031|wd
bubblegumdance|32|8|6504|wd
danishrock|21|4||w
bouyon|7|2||w
dominicanrock|21|4||w
algerianhiphop|29|5|19721|wd
estonianrock|26|5||w
egyptianhiphop|7|2||w
techhouse|51|17|20872|wd
sevillanas|44|16|5396|wd
balearicbeat|36|15|64|wd
copla|41|14|5338|wd
makina|35|11|3934|wd
novacanco|52|11|137303|wd
catalanrock|24|8|7|wd
spanishhiphop|52|8|382323|wd
flamencorock|43|7|108464|wd
spanishjazz|26|5||w
spanishrock|12|4|0|wd
cancionmelodica|15|3|4887|wd
basquerock|8|2|1169|wd
spanishprogressive|7|2||w
humppa|43|17|2382|wd
rautalanka|30|6|13117|wd
finnishhiphop|21|4||w
finnishjazz|14|3||w
blackgaze|51|21|6431|wd
frenchopera|47|15|15498|wd
frenchcore|50|14|39387|wd
zeuhl|49|14|31635|wd
nouvellechanson|49|6|642972|wd
frenchrock|51|5|2331346|wd
frenchjazz|26|5||w
rockidentitairefra|21|5|3664|wd
popurbaine|52|4|14749138|wd
frenchpunk|7|2||w
kaneka|2|1||w
azonto|40|8||w
greekrock|20|5|1903|wd
greekhiphop|14|3|3587|wd
neokyma|11|3|554|wd
greekpunk|7|2||w
nisiotika|13|2|7340|wd
guatemalanrock|14|3||w
hongkonghiphop|7|2||w
puntarock|26|5|11353|wd
croatianrock|2|1||w
croatianhiphop|2|1||w
twoubadou|21|4|7443|wd
haitianhiphop|7|2||w
haitiangospel|2|1||w
budapestindiemusic|14|3||w
hungarianhiphop|7|2||w
hungarianmetal|7|2||w
hungarianpop|7|2||w
campursari|32|8|7805|wd
funkot|21|4||w
popkreatif|13|4|85|wd
koplo|14|3|2944|wd
indonesianrock|14|3||w
indonesianhiphop|14|3||w
celticmetal|37|14|755|wd
seannossinging|34|12|813|wd
irishrebelsong|49|11||w
countryandirish|14|2|8755|wd
irishfiddle|2|1||w
irishhiphop|2|1||w
psychedelictrance|66|34|27326|wd
nitzhonot|21|4||w
israelihiphop|8|2|1355|wd
bhajan|54|35|105|wd
khyal|39|17|37|wd
christiancountrymu|18|5|299|wd
desihiphop|15|4|962|wd
indianrock|14|3|4035|wd
iraqihiphop|2|1||w
iranianpop|36|10|6716|wd
iranianrock|35|7||w
icelandicrockmusic|14|3||w
icelandichiphop|7|2||w
oratorio|98|64||w
eurobeat|61|27|23375|wd
dreamtrance|37|16|52|wd
italianopera|59|15||w
italianjazz|21|4||w
trallalero|21|4||w
italianhardcorepun|14|3||w
italianoccultpsych|14|3||w
rootsreggae|69|17|722303|wd
reggaefusion|69|13|3809160|wd
dubpoetry|43|9||w
earlyreggae|29|7|6301|wd
gospelreggae|13|3|2231|wd
chiptune|51|29|479|wd
kawaiimetal|66|20|185484|wd
kayokyoku|42|12|11764|wd
denpasong|37|11|6395|wd
jcore|34|10|4045|wd
osharekei|47|10||w
ryukoka|20|6|105|wd
japanesereggae|14|3||w
japanesemetal|12|3|1078|wd
japanesehardcore|12|3|1058|wd
japaneseska|5|2|86|wd
japanesepunkrock|7|2||w
kenyanhiphop|7|2||w
cambodianrock|7|2||w
koreanrock|51|8|286464|wd
modernrock|49|7|399155|wd
laopop|21|4||w
slaphouse|21|4||w
lithuanianrock|21|4||w
latvianrock|14|3||w
macedonianhiphop|2|1||w
burmesehiphop|7|2||w
mongolianhiphop|14|3||w
ranchera|77|19|3518718|wd
corrido|70|14|2943824|wd
huapango|40|8||w
grupera|23|6|2353|wd
duranguense|26|5||w
quebradita|21|4||w
nortenosax|14|3||w
mexicanhiphop|14|2|9706|wd
mexicanpop|7|2||w
sierrena|25|2|96197|wd
technobanda|29|2|195508|wd
tamborazo|7|2||w
nasheed|62|31|15364|wd
rockkapak|14|3||w
malaysianhiphop|2|1||w
upliftingtrance|50|14|39766|wd
dutchjazz|26|5||w
levenslied|41|6|131446|wd
dutchhiphop|41|4|457589|wd
dutchrock|21|4||w
dutchpunk|14|3||w
blackmetal2|86|70|292820|wd
joik|55|29|5091|wd
symphonicblackmeta|73|28|216730|wd
nightcore|67|23|133729|wd
cybermetal|26|5||w
norwegianrock|26|5||w
russmusic|22|4|9456|wd
tromstechnoscene|2|1||w
dohori|26|5||w
kapahaka|35|7||w
newzealandrockmusi|7|2||w
huayno|48|14|27387|wd
marinera|37|13|2635|wd
musicacriolla|31|6|16380|wd
peruviancumbia|38|5|123767|wd
peruvianrock|23|4|12956|wd
manilasound|26|5|11822|wd
pinoyrock|31|4|73254|wd
kundiman|14|4|279|wd
bangladeshirock|7|2||w
pakistanirock|5|2|33|wd
pakistanihiphop|2|1||w
seashanty|87|27|24316404|wd
sungpoetry|43|9|44580|wd
polishhiphop|19|4|4213|wd
polishrockmusic|14|3||w
polishreggae|2|1||w
cantealentejano|38|14|1645|wd
portugueserock|26|5||w
hiphoptuga|27|4|28202|wd
coimbrafado|14|3||w
paraguayanpolka|16|5|0|wd
manele|63|20|113664|wd
romanianfolkmusic|25|4|20001|wd
popcornmusic|22|3|24090|wd
romanianhiphop|10|3|198|wd
romanianrock|14|3||w
balkanbrass|36|8|18228|wd
hardbass|75|24||w
russianromance|27|8|1050|wd
russianjazz|7|2||w
vikingmetal|81|43|246161|wd
martialindustrial|41|17|1129|wd
swedishdeathmetal|54|13||w
skweee|47|10||w
progg|30|8|3891|wd
epadunk|26|5||w
swedishhiphop|26|5||w
swedishpunk|17|5|78|wd
slovenianhiphop|26|5||w
slovakhiphop|14|3||w
kaseko|35|9|8084|wd
baithakgana|16|5|1|wd
cumbiasalvadorena|7|2||w
thaipop|45|7|159379|wd
thairock|21|4||w
thaihiphop|7|2||w
ottomanclassicalmu|52|15|43297|wd
turkishhiphop|44|5|445361|wd
bozlak|14|3||w
taiwaneserock|14|3||w
tanzanianhiphop|21|4||w
ukrainianrock|43|9||w
ukrainianhiphop|14|3||w
ukrainianpop|24|3|37864|wd
ukrainianmetal|14|3||w
popmusic|100|124|36086972|wd
progressiverock|97|64|5659007|wd
newwave|97|55|15493258|wd
bluesrock|97|55|10421385|wd
doommetal|94|54|3189834|wd
gothicmetal|86|55|455806|wd
ambientmusic|87|53|610688|wd
glamrock|83|52|251698|wd
gothicrock|93|53|3006014|wd
synthpop|94|53|3819884|wd
artrock|92|50|2821421|wd
grindcore|84|49|294796|wd
speedmetal|90|47|1551747|wd
britishinvasion|68|42|21236|wd
industrialmusic|73|41|59997|wd
electronicrock|87|37|1434445|wd
oi|67|37|27398|wd
electropop|91|36|5281359|wd
breakbeat|68|33|43315|wd
newromantic|81|32|676235|wd
spacerock|85|32|1844224|wd
anarchopunk|79|30|531870|wd
djent|74|31|162510|wd
industrialrock|67|30|53657|wd
jungle|66|30|49190|wd
synthwave|66|31|38139|wd
deathdoom|73|28|214656|wd
canterburyscene|61|27|25327|wd
folkpunk|57|26|11188|wd
happyhardcore|52|26|2668|wd
celticpunk|52|25|3972|wd
hinrg|73|25|297330|wd
musichall|76|25||w
progressivehouse|71|25|204040|wd
pubrock|81|25|2338502|wd
bigbeat|69|23|214234|wd
folktronica|74|23|684863|wd
goregrind|65|23|99053|wd
alternativedance|76|20|1968059|wd
dbeat|69|20||w
loungemusic|69|20||w
electronicore|67|19||w
ragarock|67|19||w
sophistipop|63|19|145563|wd
artpop|61|17|150529|wd
britishblues|56|17|63498|wd
etherealwave|61|17|150423|wd
liquiddrumandbass|55|17|50203|wd
ambienthouse|61|16||w
boogierock|61|16|167171|wd
funkyhouse|45|16|6520|wd
streetpunk|48|16|14992|wd
futurehouse|59|15||w
hardhouse|44|15|7205|wd
newrave|56|15|104794|wd
powerelectronics|37|15|235|wd
tweepop|40|15|2237|wd
darkstep|57|14||w
bassline|37|11|5320|wd
speedgarage|49|11||w
modrevival|54|10|243526|wd
raggajungle|33|9|5251|wd
alternativepop|44|8|98981|wd
brokenbeat|32|8|7442|wd
freakbeat|28|8|1678|wd
nuskoolbreaks|51|8|304216|wd
ukrap|57|8|1270216|wd
freeformhardcore|35|7||w
futuregarage|54|7|1111152|wd
industrialtechno|35|7||w
jazzstep|35|7||w
ukfunky|30|7|8123|wd
britishjazz|26|5||w
ukbass|21|4||w
puirtabeul|21|4||w
bleeptechno|14|3||w
britishdanceband|14|3||w
bothyballad|7|2||w
punknroll|7|2||w
scottishhiphop|7|2||w
scottishfolkmusic|6|2|146|wd
welshhiphop|7|2||w
britishsoul|30|1|504391|wd
rockandroll|91|94|955204|wd
rhythmandblues|97|84|4678523|wd
hardrock|99|76|19791667|wd
alternativerock|99|71|38202763|wd
numetal|98|67|12635369|wd
housemusic|92|66|1267179|wd
deathmetal|89|64|672435|wd
hardcorepunk|90|62|842417|wd
techno|83|62|187474|wd
poprock|98|62|18051521|wd
ragtime|80|58|126807|wd
folkrock|96|56|4922061|wd
progressivemetal|94|55|3082867|wd
alternativemetal|97|54|12635369|wd
industrialmetal|95|54|4674737|wd
swing|87|48|730733|wd
metalcore|93|49|2973307|wd
glammetal|95|49|7411557|wd
garagerock|93|46|4190537|wd
newagemusic|75|47|75262|wd
groovemetal|94|46|6921263|wd
poppunk|94|45|10236502|wd
countryrock|84|43|503134|wd
spirituals|71|44|36251|wd
trapmusic|95|42|13251347|wd
dancepop|92|41|4112810|wd
deathcore|83|38|518007|wd
noiserock|85|39|728865|wd
posthardcore|87|39|1094181|wd
raprock|86|38|1130277|wd
softrock|90|39|2651236|wd
experimentalrock|82|38|472484|wd
funkmetal|89|38|2093406|wd
postgrunge|92|38|7428218|wd
stonerrock|88|38|1506260|wd
vaporwave|61|38|4945|wd
boogiewoogie|74|36|105393|wd
christianmetal|78|37|201044|wd
riotgrrrl|70|37|47021|wd
christianrock|84|36|740753|wd
cooljazz|84|35|899757|wd
easylistening|83|36|703295|wd
gangstarap|89|35|4427814|wd
experimentalmusic|87|34|2066078|wd
sludgemetal|80|36|321120|wd
crustpunk|64|35|13982|wd
neoclassicalmetal|75|35|135168|wd
postmetal|72|35|78478|wd
powerpop|90|35|4609845|wd
bubblegummusic|64|34|16705|wd
nowave|79|34|350025|wd
rapmetal|71|33|85980|wd
baroquepop|84|33|1126815|wd
dreampop|80|33|516007|wd
skapunk|61|33|10655|wd
screamo|81|32|640231|wd
acidrock|88|32|4285013|wd
funkrock|73|32|137446|wd
mathrock|72|32|115787|wd
skiffle|84|32||w
southernrock|84|32|1432981|wd
acidhouse|59|30|11234|wd
alternativehiphop|85|30|2986095|wd
contemporaryfolkmu|50|27|909|wd
hardbop|79|31|504501|wd
horrorpunk|69|31|76181|wd
teenpop|84|31|1743851|wd
technicaldeathmeta|71|30|122732|wd
deltablues|78|30|445995|wd
dronemetal|61|30|16681|wd
indiefolk|86|30|3297771|wd
surfmusic|80|30|762927|wd
darkambient|52|28|1302|wd
protopunk|77|29|443762|wd
crunk|74|28|245224|wd
eastcoasthiphop|85|27|4533370|wd
mashup|71|28|140832|wd
chicagoblues|72|27|172319|wd
crossoverthrash|73|27|232937|wd
gfunk|82|27|2231378|wd
tinpanalley|78|26||w
countryblues|76|25|625466|wd
hardcorehiphop|83|25|4427814|wd
janglepop|84|26|4466912|wd
jazzrap|47|26|5|wd
mathcore|66|25|97848|wd
smoothjazz|76|26|604244|wd
turntablism|54|25|7145|wd
avantgardejazz|73|24|454503|wd
battlerap|73|23||w
dancepunk|74|25|391226|wd
countrypop|76|25|654423|wd
drill|67|24|130696|wd
deathrock|60|25|24525|wd
horrorcore|75|24|660180|wd
psychobilly|58|25|17893|wd
skatepunk|81|24|3572188|wd
heartlandrock|72|24|319438|wd
instrumentalrock|71|24|249835|wd
melodichardcore|81|24|3316455|wd
oldschoolhiphop|75|23|757031|wd
nintendocore|52|23|6362|wd
chillwave|61|22|52018|wd
emorap|76|22|1180931|wd
electricblues|81|22|4581273|wd
glitch|64|21|115199|wd
poprap|80|22|4405771|wd
jazzfunk|68|21|242337|wd
latinrock|76|21|1339753|wd
postdisco|52|21|8539|wd
westernswing|43|20|91|wd
alternativecountry|67|20|230628|wd
psychedelicfolk|75|20|1406799|wd
jumpblues|46|20|2267|wd
melodicmetalcore|73|19|1221829|wd
neopsychedelia|76|20|1720574|wd
noisepop|56|19|34622|wd
stridepiano|68|20|278703|wd
artpunk|68|19|394703|wd
contemporarychrist|74|19|1350889|wd
dancerock|75|19|1765458|wd
dronemusic|61|19|96692|wd
hiphouse|67|19|281081|wd
glampunk|42|19|236|wd
garagepunk|62|19|123265|wd
moombahton|71|19|814763|wd
texasblues|66|19|242046|wd
gypsypunk|60|18|103241|wd
psychedelicpop|73|18|1489751|wd
queercore|54|18|29481|wd
rootsrock|62|18|142195|wd
antifolk|63|17|232797|wd
boombap|58|17|96203|wd
deathgrind|56|17|63061|wd
outlawcountry|58|17|91803|wd
piedmontblues|42|17|2291|wd
southernhiphop|77|17|8497870|wd
comedyrock|66|16|568367|wd
undergroundhiphop|62|16|245489|wd
comedyhiphop|70|15|1801458|wd
cowpunk|38|15|455|wd
politicalhiphop|67|15|1054033|wd
powerviolence|48|15|19924|wd
psychedelicsoul|46|15|12202|wd
punkblues|59|15||w
souljazz|52|15|40563|wd
boogaloo|41|14|5569|wd
christianpunk|37|14|1111|wd
countryrap|61|14|326638|wd
freestylemusic|58|14|158209|wd
miamibass|40|14|4069|wd
oldtimemusic|49|14|35407|wd
operaticpop|52|14|61623|wd
urbancontemporary|69|14|2648013|wd
bitpop|46|13|24640|wd
classicfemaleblues|37|13|1837|wd
christianhiphop|64|13|908690|wd
ghettotech|54|13||w
slowcore|48|13|30879|wd
sunshinepop|60|13|301448|wd
tribalhouse|36|13|997|wd
swamprock|50|13|53305|wd
wizardrock|39|13|4171|wd
geekrock|51|12|88614|wd
illbient|52|12||w
louisianablues|32|12|57|wd
jerseyclub|56|12|230274|wd
memphisblues|52|12||w
memphisrap|60|12|542311|wd
pianorock|62|12|693928|wd
quietstorm|52|12||w
swampblues|35|12|2140|wd
soulblues|49|12|60036|wd
chicanorap|54|11|197175|wd
choppedandscrewed|44|11|29378|wd
midwestemo|47|10|80942|wd
lowercase|49|11||w
paisleyunderground|51|11|121636|wd
nerdcore|61|10|1181775|wd
southernsoul|43|11|21663|wd
swingrevival|39|10|12889|wd
bakersfieldsound|43|9||w
christianhardcore|36|10|6310|wd
conscioushiphop|47|10|71255|wd
latinhouse|45|10|51192|wd
neworleansblues|47|10||w
reggaerock|44|10|42481|wd
divahouse|43|9||w
footwork|33|9|5700|wd
melodicblackmetal|35|9|8354|wd
palmdesertscene|40|9|23938|wd
pluggmusic|54|9|425815|wd
sacredharp|43|9||w
brostep|40|8||w
bouncemusic|26|8|718|wd
christianalternati|45|8|108288|wd
glitchhop|33|7|14916|wd
pianoblues|40|8||w
emopop|60|8|2919202|wd
industrialhiphop|22|7|18|wd
honkytonk|40|6|103039|wd
slackerrock|36|7|27553|wd
newyorkhardcore|45|7|169687|wd
sleazerock|53|7|872137|wd
baltimoreclub|21|6|411|wd
chicagosoul|25|6|4261|wd
jazzpop|34|6|35981|wd
minneapolissound|28|6|9099|wd
postblackmetal|21|6|664|wd
protometal|31|6||w
trapmetal|47|6|459670|wd
reddirt|21|6|285|wd
southerngospel|22|6|1124|wd
experimentalhiphop|42|5|264602|wd
gospelblues|26|5||w
outsiderhouse|26|5||w
progressivepsytran|26|5||w
detroitrock|21|4||w
easycore|35|4|131638|wd
floridadeathmetal|14|3||w
latinhiphop|50|4|4543497|wd
riddim|37|4|200427|wd
smoothsoul|21|4||w
bedroompop|42|3|1510956|wd
bostonhardcore|14|3||w
chicagohardcore|14|3||w
digicore|21|3|20505|wd
houstonhiphop|14|3||w
nativeamericanhiph|11|3|762|wd
traditionalbluegra|14|3||w
vocaljazz|26|3|54051|wd
atlantahiphop|25|2|92831|wd
brooklyndrill|24|2|79393|wd
chicanopunk|3|1|440|wd
chicagohiphop|14|2|8659|wd
dmvhiphop|38|2|1445905|wd
livetronica|6|2|173|wd
newmexicomusic|6|2|124|wd
pluggnb|16|2|14428|wd
sass|6|2|316|wd
beachmusic|2|1||w
chicagodrill|10|1|7375|wd
collegiateacappell|5|1|1416|wd
crackrocksteady|12|1|12741|wd
christianrb|16|1|27691|wd
nerdfolk|3|1|324|wd
neonpoppunk|16|1|32860|wd
oldtimefiddle|2|1||w
neworleanssoul|2|1||w
scamrap|13|1|18132|wd
uruguayanrock|31|6||w
gaitazuliana|29|7|5765|wd
venezuelanrock|14|3||w
vinahouse|14|3||w
vietnameserock|7|2||w
vietnamesehiphop|2|1||w
maskandi|32|6|23960|wd
zimdancehall|21|4||w
zimbabweanhiphop|1|1|1|wd`.split(`
`).filter(Boolean).map(e=>{let[t,n,r,i,a]=e.split(`|`);return[t,{pop:+n,langs:r?+r:null,fans:i?+i:null,src:a}]})),vg=e=>_g.get(e)?.pop??0,yg=Ba,bg=e=>e.pays+`|`+Math.round(e.ll[0])+`|`+Math.round(e.ll[1]),xg=(e,t)=>{let n=e.slice();for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n},Sg=(e=new Date)=>e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`);function Cg(e){let t=d(e),n=new Set,r=[];for(let e of xg(yg,t)){if(r.length===5)break;n.has(bg(e))||(n.add(bg(e)),r.push({place:{id:e.id,ll:e.ll,pays:e.pays,world:!1},items:xg(e.items,t).slice(0,5),pick:Math.floor(t()*1e3)}))}return r}var wg=(e=Sg())=>Cg(f(`defi:`+e));function Tg(e){let t=d(e),n=new Set,r=[],i=Lu.filter(e=>vg(e.id)>=25&&(Ou.get(e.id)||[]).length>=2);for(let e of xg(i,t)){if(r.length===10)break;n.has(e.pays)||(n.add(e.pays),r.push({place:{id:e.id,ll:e.ll,pays:e.pays,world:!0},pick:Math.floor(t()*1e3)}))}return r}var Eg=(e,t)=>Math.round(td(e,t)*6371);function Dg(e,t,n){return n||t<=300?e:Math.round(e*.9*Math.exp(-(t-300)/2600))}function Og(e,t){if(!e||t==null)return 0;let n=Math.abs(Math.floor(e/10)*10-t)/10;return n===0?50:n===1?20:0}var kg=e=>e===`world`?200:150,Ag=1e3,jg=Object.assign({days:{},best:{sel:0,world:0},n:0},Se(`quiz`,{})),Mg=()=>jg;function Ng(e,t,n=Sg()){let r=t.reduce((e,t)=>e+t,0),i=!1;return jg.n++,e===`day`?jg.days[n]||(jg.days[n]={s:r,r:t}):r>jg.best[e]&&(i=jg.best[e]>0,jg.best[e]=r),N(`quiz`,jg),Xt(),{score:r,record:i}}function Pg(e=new Date,t=jg.days){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate(),12),r=0;for(t[Sg(n)]||n.setDate(n.getDate()-1);t[Sg(n)];)r++,n.setDate(n.getDate()-1);return r}var Fg=e=>e.map(e=>e>=180?`🟧`:e>=100?`🟨`:e>0?`⬜`:`⬛`).join(``),Ig=e=>(e.world?Ru.get(e.id)?.nom:yg.find(t=>t.id===e.id)?.nom)||``,Lg=e=>(e.world?Ru.get(e.id)?.ville:yg.find(t=>t.id===e.id)?.lieu.split(` · `)[0])||``,Rg=gi,zg=yi,Bg=qr,Vg=Si,Hg=new Map(Yl.map(e=>[e.c,e.name])),Ug=e=>fe(e,Hg.get(e)||e),Wg=/best of|greatest|collection|essential|anthology|hits|karaoke|tribute|live/i,Gg=[1950,1960,1970,1980,1990,2e3,2010,2020],Kg=e=>(e>=2e3?String(e):String(e).slice(2))+`s`,qg={day:j(`Défi du jour`),sel:j(`Partie libre`),world:j(`Monde entier`)},Jg=`data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=`,Yg=null,Xg=()=>(Yg||(Yg=new Audio,Yg.preload=`auto`,Yg.setAttribute(`playsinline`,``)),Yg);async function Zg(e,t){if(!e)return null;try{let n=(await zg(e)).filter(e=>e.src&&(!e.ms||e.ms>6e4)).slice(0,6);return n.length?n[t%n.length]:null}catch{return null}}async function Qg(e){for(let t of e.items){let n=await Rg(t,-9).catch(()=>null),r=await Zg(n,e.pick);if(n&&r)return{place:e.place,al:{...n,y0:t.y,year:t.y,sc:t.sc,cc2:e.place.pays},tr:r,y:t.y}}return null}async function $g(e){let t=cd(e.place.id)?.arts||[],n=d(e.pick);for(let r of t.slice(0,8).sort(()=>n()-.5).slice(0,3)){let t=(await Bg(r,-9).catch(()=>[])).filter(e=>od(e,r)&&!Wg.test(e.t)),n=t[e.pick%Math.max(1,t.length)],i=await Zg(n,e.pick);if(n&&i)return{place:e.place,al:{...n,sc:e.place.id,cc2:e.place.pays},tr:i,y:null}}return null}var e_=e=>{let t=I(`div`,`qz-sq`);return t.setAttribute(`aria-hidden`,`true`),e.forEach(e=>{let n=I(`i`);n.style.setProperty(`--f`,Math.round(Math.min(1,e/200)*100)+`%`),t.appendChild(n)}),t};function t_(){let e=Mg(),t=e.days[Sg()],n=Pg(),r=I(`div`,`sh-pad qz-menu`);r.append(I(`div`,`kick`,k(`Défi`)),I(`h2`,`sh-h`,k(`Reconnais-tu d'où ça vient ?`)),I(`p`,`qz-how`,A(k(`Écoute 30 secondes sans rien voir. Pose l'épingle là où cette musique est née, puis devine l'époque. {0} disques, {1} points.`,{0:5,1:M(Ag)}))));let i=L(`qz-day`+(t?` done`:``),null,()=>{t?a_(`day`,t.r,t.s):(U(),r_(`day`))}),a=I(`div`);a.append(I(`span`,`kick`,ce(new Date,{weekday:`long`,day:`numeric`,month:`long`})),I(`b`,``,k(`Défi du jour`)),I(`span`,`qz-sub`,t?k(`Fait : {0} points. Reviens demain.`,{0:M(t.s)}):k(`Les mêmes 5 disques pour tout le monde`))),i.append(a,t?e_(t.r):I(`i`,``,`→`)),r.appendChild(i),n&&r.appendChild(I(`p`,`qz-streak`,ie(n,`{n} jour de suite`,`{n} jours de suite`)));let o=(t,n)=>{let r=L(`scbtn wide`,null,()=>{U(),r_(t)});return r.append(I(`b`,``,k(t===`sel`?`Les 10 scènes`:`Monde entier`)),I(`span`,``,e.best[t]?k(`Record : {0}`,{0:M(e.best[t])}):n)),r};r.append(I(`div`,`kick qz-lab`,k(`Parties libres`)),o(`sel`,k(`Lieu et époque`)),o(`world`,k(`Difficile · le lieu seulement`))),H(r,{closeButton:!0})}var n_=null;function r_(e){if(n_)return;(G.state===`playing`||G.state===`starting`)&&ua();let t=Xg();t.src=Jg,t.play().catch(()=>{});let n=I(`section`,`quiz`);n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-label`,k(qg[e])),(document.getElementById(`app`)||document.body).appendChild(n),n_=n,document.body.classList.add(`quizzing`);let r=[`views`,`mini`,`tabs`].map(e=>document.getElementById(e)).filter(e=>!!e);r.forEach(e=>{e.inert=!0});let i=Sg(),a=Date.now()%0x7fffffff,o=e===`world`?Tg(a).map(e=>()=>$g(e)):(e===`day`?wg(i):Cg(a)).map(e=>()=>Qg(e)),s=new Map,c=e=>(!s.has(e)&&o[e]&&s.set(e,o[e]()),s.get(e)||Promise.resolve(null)),l=[],u=0,d=null,f=null,p=0,m=!1,h=I(`header`,`qz-top`),g=I(`div`,`qz-bar`),_=I(`b`,`qz-pts`,`0`),v=()=>{if(l.length&&l.length<5&&!n.classList.contains(`end`)){let t=I(`div`,`sh-pad`);t.append(I(`h2`,`sh-h`,k(`Quitter la partie ?`)),I(`p`,`qz-how`,k(e===`day`?`Le défi du jour restera à faire : tu pourras le recommencer aujourd'hui.`:`Les points de cette partie seront perdus.`)),L(`big cop`,k(`Continuer la partie`),()=>U()),L(`big ghost`,k(`Quitter`),()=>{U(),C()})),H(t,{closeButton:!0})}else C()};h.append(R(`ib qz-x`,z.x,k(`Fermer le défi`),v));let y=I(`div`);y.append(I(`span`,`kick`,k(qg[e])),g),h.append(y,_);for(let e=0;e<5;e++)g.appendChild(I(`i`));let b=I(`div`,`qz-body`);n.append(h,b);let x=()=>{[...g.children].forEach((e,t)=>{e.className=t<l.length?`ok`:t===l.length?`on`:``}),_.textContent=M(l.reduce((e,t)=>e+t.pts,0))},S=e=>{e.key===`Escape`&&!nr()&&(e.preventDefault(),v())};document.addEventListener(`keydown`,S);let C=()=>{p++,t.pause(),t.onerror=t.ontimeupdate=t.onplay=t.onpause=t.onended=null,f?.destroy(),n.remove(),n_=null,document.body.classList.remove(`quizzing`),r.forEach(e=>{e.inert=!1}),document.removeEventListener(`keydown`,S)},w=L(`qz-disc`,null,()=>{d&&(t.paused?O():t.pause())}),T=I(`i`,`qz-vinyl`),E=I(`span`,`qz-ic`);w.append(T,E);let D=I(`div`,`qz-time`);D.appendChild(I(`i`));let ee=()=>{let e=!t.paused;w.classList.toggle(`on`,e),E.innerHTML=e?z.pause:z.play,w.setAttribute(`aria-label`,k(e?`Mettre en pause`:`Écouter l'extrait`))},O=()=>{t.ended&&(t.currentTime=0),t.play().catch(()=>ee())},te=e=>{m=!1,t.src=e.src,t.onplay=t.onpause=ee,t.onended=ee,t.ontimeupdate=()=>{D.firstChild.style.transform=`scaleX(${t.duration?Math.min(1,t.currentTime/t.duration):0})`},t.onerror=async()=>{if(m||!d)return;m=!0;let n=await Vg(e).catch(()=>null);n&&d?.tr===e?(e.src=n,t.src=n,O()):B(k(`Extrait indisponible : passe au suivant.`))},O(),ee()},ne=async()=>{let n=++p;d=null,t.pause(),t.ontimeupdate=null,x(),b.textContent=``,b.className=`qz-body`,D.firstChild.style.transform=`scaleX(0)`,ee();let r=k(`Disque {0} sur {1}`,{0:l.length+1,1:5}),i=I(`span`,`kick`,r),a=I(`div`,`qz-ask`),s=I(`div`,`qz-q`);s.append(i,I(`b`,``,k(`Où est née cette musique ?`)),D),a.append(w,s);let m=I(`p`,`qz-where`,k(`Touche la carte pour poser l'épingle`)),h=I(`div`,`qz-low`),g=null,_=L(`big cop qz-ok`,k(`Valider`),()=>re(g));_.disabled=!0;let v=()=>{_.disabled=!d||!f.point()||e!==`world`&&g==null};if(f?.destroy(),f=gg({plus:k(`Zoomer`),minus:k(`Dézoomer`)},e=>{m.textContent=e.name||k(`En pleine mer`),m.classList.add(`on`),v()}),h.appendChild(m),e!==`world`){let e=I(`div`,`qz-decs`);e.setAttribute(`role`,`radiogroup`),e.setAttribute(`aria-label`,k(`Quelle époque ?`)),Gg.forEach(t=>{let n=L(`qz-dec`,Kg(t),()=>{g=t,[...e.children].forEach(e=>{let t=e===n;e.classList.toggle(`on`,t),e.setAttribute(`aria-checked`,String(t))}),v()});n.setAttribute(`role`,`radio`),n.setAttribute(`aria-checked`,`false`),e.appendChild(n)}),h.append(I(`span`,`kick`,k(`Quelle époque ?`)),e)}h.appendChild(_),b.append(a,f.el,h);let y=setTimeout(()=>{n===p&&(i.textContent=k(`Je pose le disque…`))},1e3),S=null;for(;!S&&u<o.length;)if(S=await c(u++),n!==p){clearTimeout(y);return}clearTimeout(y),i.textContent=r,S?(d=S,c(u),v(),te(S.tr)):(f?.destroy(),f=null,b.className=`qz-body wait`,b.textContent=``,b.append(I(`p`,`qz-wait`,k(`Pas assez d'extraits pour l'instant (réseau ?). Réessaie dans un moment.`)),L(`big cop`,k(`Fermer`),C)))},re=n=>{let r=d,i=f.point(),a=Eg(i.ll,r.place.ll),o=i.c===r.place.pays,s=kg(e),c=Dg(s,a,o),u=e===`world`?0:Og(r.y,n);l.push({...r,pts:c+u,place_:c,year_:u,km:a}),f.reveal(r.place.ll,r.place.pays),x();try{navigator.vibrate&&navigator.vibrate(c===s?[12,40,12]:10)}catch{}let p=b.querySelector(`.qz-ask`),m=b.querySelector(`.qz-low`);b.classList.add(`told`),p.querySelector(`.qz-q`).replaceChildren(I(`span`,`kick`,Ig(r.place)),I(`b`,``,[Lg(r.place),Ug(r.place.pays)].filter((e,t,n)=>e&&n.indexOf(e)===t).join(`, `)),D);let h=I(`div`,`qz-card`),g=I(`div`,`qz-meta`);g.append(I(`b`,``,r.tr.t),I(`span`,``,r.al.a),I(`span`,``,r.al.t+(r.y?` · `+r.y:``))),h.append(V(r.al),g,eg(()=>r.al,`rb`));let _=(e,t,n)=>{let r=I(`div`,`qz-line2`+(t===n?` full`:``));return r.append(I(`span`,``,e),I(`b`,``,`+`+t)),r},v=I(`div`,`qz-res`);v.appendChild(_(o||a<=300?k(`Bon endroit !`):k(`À {0} km`,{0:M(a)}),c,s)),e!==`world`&&v.appendChild(_(u===50?k(`Bonne époque !`):k(`Sorti en {0}`,{0:r.y||`?`}),u,50)),m.replaceChildren(h,v,L(`big cop`,l.length<5?k(`Disque suivant`):k(`Voir mon score`),()=>{l.length<5?(t.play().catch(()=>{}),ne()):A()}))},A=()=>{p++,t.pause(),d=null,n.classList.add(`end`),f?.destroy(),f=null;let r=l.map(e=>e.pts),a=e===`day`&&!Mg().days[i],o=Ng(e,r,i),s=Pg();b.textContent=``,b.className=`qz-body fin`,x();let c=o.score>=900?k(`Oreille absolue`):o.score>=700?k(`Grand voyageur`):o.score>=450?k(`Bonne oreille`):k(`Premier tour du monde`),u=I(`div`,`qz-end`);u.append(I(`span`,`kick`,o.record?k(`Nouveau record`):c),I(`b`,``,M(o.score)),I(`span`,`kick`,k(`sur {0}`,{0:M(Ag)})),e_(r)),e===`day`&&u.appendChild(I(`p`,`qz-sub`,(s>1?ie(s,`{n} jour de suite`,`{n} jours de suite`)+` · `:``)+k(a?`+15 XP dans ton passeport`:`Déjà joué aujourd'hui`))),b.append(u,L(`big cop`,k(`Partager mon score`),()=>void i_(e,r,o.score))),e!==`day`&&b.appendChild(L(`big ghost`,k(`Rejouer`),()=>{C(),r_(e)})),b.appendChild(I(`div`,`kick qz-lab`,k(`Les disques de la partie`))),l.forEach(e=>{let t=I(`div`,`qz-row`),n=L(`qz-rowb`,null,()=>{C(),W.play(e.al,{autoplay:!0,at:{i:e.tr.i},ctx:{kind:`quiz`,...ae(j(`Défi`))}})});n.setAttribute(`aria-label`,k(`Écouter {0} sur la platine`,{0:e.al.t}));let r=I(`div`);r.append(I(`b`,``,e.al.t),I(`span`,``,e.al.a+` · `+Ig(e.place))),n.append(V(e.al),r,I(`i`,``,`+`+e.pts)),t.append(n,eg(()=>e.al)),b.appendChild(t)}),b.appendChild(L(`big ghost`,k(`Fermer`),C)),b.scrollTop=0};c(0),ne()}async function i_(e,t,n){let r=location.origin+location.pathname.replace(/[^/]*$/,``),i=`Tuneaway · `+(k(qg[e])+(e===`day`?` · `+ce(new Date,{day:`numeric`,month:`short`}):``))+`
`+Fg(t)+`  `+M(n)+` / `+M(Ag)+(F.name?`
`+F.name:``);try{if(navigator.share){await navigator.share({text:i+`
`+r});return}await navigator.clipboard.writeText(i+`
`+r),B(k(`Score copié : colle-le où tu veux`))}catch(e){e?.name!==`AbortError`&&B(k(`Partage impossible ici`))}}function a_(e,t,n){let r=I(`div`,`sh-pad`),i=I(`div`,`qz-end`);i.append(I(`span`,`kick`,k(`Défi du jour`)),I(`b`,``,M(n)),I(`span`,`kick`,k(`sur {0}`,{0:M(Ag)})),e_(t)),r.append(i,L(`big cop`,k(`Partager mon score`),()=>void i_(e,t,n)),L(`big ghost`,k(`Retour`),()=>t_())),H(r,{closeButton:!0})}var o_=4,s_=null,c_=``,l_=!1,u_=0,d_=e=>u(ad(e.a)?.n||e.a),f_=new Set,p_=e=>e.sc+`|`+(e.dec||``),m_=()=>Ki()&&G.ctx.st||null,h_=e=>e&&e.sc&&ld(e.sc)?{sc:e.sc,dec:null}:null;function g_(e,t=!1){let n={dec:e.dec,seenOk:t,exclude:G.al?[P(G.al)]:[]};return s_=e.sc===`*`?pd(n):ld(e.sc)?fd({...n,sc:e.sc,strict:!0}):null,c_=p_(e),s_}async function __(e,t){s_&&c_===p_(e)||g_(e);let n=s_;if(!n)return[];let r=[],i=[];G.al&&f_.add(d_(G.al));for(let e=0;e<6&&r.length<t;e++){let e=await n.next(t).catch(()=>[]);if(!e.length)break;for(let t of e){let e=d_(t);f_.has(e)?i.push(t):(f_.add(e),r.push(t))}}return!r.length&&i.length&&(f_.clear(),r=i.slice(0,t),r.forEach(e=>f_.add(d_(e)))),!r.length&&n.done&&s_===n&&!n.seenOk&&(r=await(g_(e,!0)?.next(t).catch(()=>[])||[])),r}async function v_(){let e=m_();if(e&&G.queue[0]&&yi(G.queue[0]).catch(()=>{}),!e||l_||G.queue.length>=o_)return;l_=!0;let t=p_(e),n=!0;try{for(;G.queue.length<o_;){let r=await Cr(()=>__(e,G.queue.length?2:1)),i=m_();if(!i||p_(i)!==t)break;if(!r.length){n=!1;break}qi(r),G.queue[0]&&yi(G.queue[0]).catch(()=>{}),G.state===`end`&&_a()}}finally{l_=!1}u_=n?0:u_+1,!n&&u_<4&&setTimeout(()=>void v_(),6e3*u_)}async function y_(e,t){Hi(),g_(e),u_=0,f_.clear();let n=e.sc===`*`?null:ld(e.sc)?.nom||``,r={kind:`radio`,st:e,...n===null?ae(j(`Découverte · Monde entier`)):ae(j(`Découverte · {0}`),{0:n})};if(t&&G.al===t){G.ctx=r,qi([],!0),B(k(`Un nouvel artiste arrive après ce morceau`)),v_();return}B(k(`Je cherche un premier artiste…`));let i=(await Cr(()=>__(e,1)))[0];i?(W.play(i,{autoplay:!0,queue:[],ctx:r}),v_()):B(k(`Rien à passer pour l'instant (réseau ?). Réessaie dans un moment.`))}function b_(){Ki()&&(G.ctx=null,qi([],!0),B(k(`Découverte arrêtée : le disque continue normalement`)))}function x_(){if(!Ki())return;G.ctx=null,qi([],!0);let e=G.tracks.findIndex(e=>!!e.src);e>=0&&da(e)}function S_(){Mi(`load`,()=>void v_()),Mi(`state`,e=>{e===`end`&&v_()}),Mi(`track`,()=>void v_())}var C_=()=>Xi()?Math.max(1,Math.ceil((Xi()-Date.now())/6e4)):0;function w_(e){let t=I(`div`,`sh-pad`),n=C_();t.append(I(`div`,`kick`,k(`Minuteur`)),I(`h2`,`sh-h`,n?ie(n,`Encore {n} minute`,`Encore {n} minutes`):k(`S'endormir en musique`)),I(`p`,`muted`,k(`La musique s'arrête à la fin du morceau en cours.`)));let r=I(`div`,`scgrid`),i=t=>{Zi(t?Date.now()+t*6e4:0),U(),B(t?k(`La musique s'arrêtera dans {0} min`,{0:t}):k(`Minuteur coupé`)),e()};[10,20,30,45,60,90].forEach(e=>{let t=L(`scbtn`,null,()=>i(e));t.append(I(`b`,``,e+` min`)),r.appendChild(t)}),t.appendChild(r),n&&t.appendChild(L(`big ghost`,k(`Couper le minuteur`),()=>i(0))),H(t,{closeButton:!0})}var T_=Ba,E_=Va,D_=Ha,O_=Ga,k_=Ua,A_=gi,j_=yi,M_=qr,N_=Object.fromEntries(Yl.map(e=>[e.c,e.name])),P_=e=>fe(e,N_[e]||e);function F_(e,t=null,n=1/0){let r=u(e),i=[],a=(e,t)=>{let n=u(e);return r?n.startsWith(r)?3:n.includes(r)?2:+!!t.some(e=>u(e).includes(r)):1};if(!t)for(let e of T_){let t=a(e.nom,[e.lieu,N_[e.pays]||``,P_(e.pays)]);t&&i.push({kind:`scene`,id:e.id,nom:e.nom,sub:k(`Scène signée · {0} · {1}`,{0:e.lieu.split(` · `)[0],1:e.annees.replace(/\s/g,``)}),acc:e.acc,fam:null,score:t+1})}for(let e of Lu){if(t&&e.fam!==t)continue;let n=a(e.nom,[e.ville,N_[e.pays]||``,P_(e.pays),...e.adn,...e.fondateurs]);n&&i.push({kind:`world`,id:e.id,nom:e.nom,sub:v1(e)+` · `+e.annees,acc:e.acc,fam:e.fam,score:n})}return i.sort((e,t)=>t.score-e.score||e.nom.localeCompare(t.nom,`fr`)).slice(0,n).map(({score:e,...t})=>t)}var I_=null;function L_(){if(I_)return I_;let e=new Map,t=(t,n,r)=>{let i=u(t);if(!i)return;let a=e.get(i);a||(a={n:t,k:i,at:[],...r?{dz:r}:{}},e.set(i,a)),!a.dz&&r&&(a.dz=r),a.at.some(e=>e.id===n.id)||a.at.push(n)};for(let e of T_)for(let n of e.items)t(n.a,{kind:`scene`,id:e.id,nom:e.nom});for(let[e,n]of Ou){let r=Ru.get(e);if(r)for(let i of n)t(i.n,{kind:`world`,id:e,nom:r.nom},i.dz)}return I_=[...e.values()],I_}function R_(e){let t=[];for(let n of T_)n.pays===e&&t.push({kind:`scene`,id:n.id,nom:n.nom,sub:k(`Scène signée · {0} · {1}`,{0:n.lieu.split(` · `)[0],1:n.annees.replace(`–`,`-`)}),acc:n.acc,fam:null});for(let n of Lu)n.pays===e&&t.push({kind:`world`,id:n.id,nom:n.nom,sub:v1(n)+` · `+n.annees,acc:n.acc,fam:n.fam});return t.sort((e,t)=>(e.kind===`scene`?0:1)-(t.kind===`scene`?0:1)||e.nom.localeCompare(t.nom,`fr`))}function z_(e,t){let n=u(e);if(!t||!n)return 0;if(n===t)return 4;if(n.startsWith(t))return 3;let r=String(e).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).split(/[^\p{L}\p{N}]+/u).filter(Boolean);for(let e=1;e<r.length;e++)if(r.slice(e).join(``).startsWith(t))return 2;return 0}function B_(e,t=null){let n=u(e),r={genres:F_(e,t),countries:[],artists:[],albums:[]};if(n.length<2)return r;let i=e=>z_(e,n),a=new Map;for(let e of Lu)a.set(e.pays,(a.get(e.pays)||0)+1);for(let e of T_)a.set(e.pays,(a.get(e.pays)||0)+1);r.countries=[...a.keys()].map(e=>({c:e,name:P_(e),n:a.get(e),r:Math.max(i(P_(e)),i(N_[e]||``))})).filter(e=>e.r).sort((e,t)=>t.r-e.r||e.name.localeCompare(t.name,`fr`)).map(({r:e,...t})=>t),r.artists=L_().map(e=>({a:e,r:i(e.n)})).filter(e=>e.r).sort((e,t)=>t.r-e.r||e.a.n.localeCompare(t.a.n,`fr`)).map(({a:{k:e,...t}})=>t);for(let e of T_)for(let t of e.items)(i(t.t)||t.ja&&i(t.ja))&&r.albums.push({it:t,scene:e.id,nom:e.nom});return r}var V_=e=>e?T_.filter(t=>O_(t,e).length).length:T_.length,H_=null,U_=null,W_=`data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=`,G_=new Audio;G_.preload=`none`,G_.playsInline=!0,G_.setAttribute(`playsinline`,``),document.addEventListener(`pointerdown`,()=>{try{G_.src=W_;let e=G_.play();e&&e.then(()=>G_.pause()).catch(()=>{})}catch{}},{once:!0,capture:!0});var K_=()=>H_;function q_(e){e.textContent=``;let t=I(`div`,`atlas`);e.appendChild(t);let n=I(`div`,`gholder`);t.appendChild(n);let r=I(`header`,`a-top`),i=I(`div`,`brand`),a=I(`div`,`kick`);i.append(Kn(),a),r.appendChild(i),t.appendChild(r);let o=R(`glass a-find`,z.search,k(`Rechercher`),()=>w1());t.appendChild(o);let s=I(`div`,`a-decs`);t.appendChild(s),X_(s);let c=I(`div`,`reticle`);c.innerHTML=`<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="24" fill="none" stroke="currentColor" stroke-width="1"/></svg>`,t.appendChild(c);let l=I(`aside`,`aimp`);t.appendChild(l);let u=I(`div`,`zctl`);u.append(L(`glass`,`+`,()=>H_&&H_.zoomBy(1.7)),L(`glass`,`−`,()=>H_&&H_.zoomBy(1/1.7))),t.appendChild(u);let d=I(`div`,`fchip`);t.appendChild(d);let f=I(`div`,`a-dock`),p=I(`div`,`dock-row`),m=L(`dbtn`,null,()=>k1());m.innerHTML=z.far+`<span>`+k(`Ailleurs`)+`</span>`;let h=L(`dbtn`,null,()=>j1());h.innerHTML=z.plane+`<span>`+k(`Avion`)+`</span>`;let g=L(`dbtn`,null,()=>{m1(),t_()});g.innerHTML=z.target+`<span>`+k(`Défi`)+`</span>`,p.append(m,h,g),f.appendChild(p),t.appendChild(f),J_=()=>{a.textContent=k(`Atlas · {0} scènes · {1} genres`,{0:T_.length,1:Lu.length}),o.setAttribute(`aria-label`,k(`Rechercher`)),m.querySelector(`span`).textContent=k(`Ailleurs`),h.querySelector(`span`).textContent=k(`Avion`),g.querySelector(`span`).textContent=k(`Défi`),X_(s),l.classList.remove(`on`),d.querySelector(`button`)?.setAttribute(`aria-label`,k(`Revenir au monde`))},J_(),H_=Eu(n,T_,{onPick:e=>D1(e.id),onPickMany:e=>{let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,k(`Même ville`)),I(`h2`,`sh-h`,k(`Quelle scène ?`))),e.forEach(e=>{let n=L(`scbtn wide`,null,()=>{U(),setTimeout(()=>D1(e.id),280)});n.style.setProperty(`--a`,e.acc),n.append(I(`b`,``,e.nom),I(`span`,``,e.lieu+` · `+e.annees)),t.appendChild(n)}),H(t,{closeButton:!0})},onAim:e=>s1(()=>h1(e,l,c)),onAimWorld:e=>{e&&s1(()=>g1(e,l,c))},onPickWorld:e=>y1(e.id),onTouch:()=>{i1++,c1(),m1()},canIdle:()=>!nr(),onFocus:e=>{if(d.textContent=``,d.classList.toggle(`on`,!!e),e){let t=R(``,z.x,k(`Revenir au monde`),()=>H_?.reset());d.append(I(`span`,``,e),t)}}},Lu),H_.setDim(e=>!!F.dec&&!O_(e,F.dec).length),Q_(),Du(t,n,()=>H_,()=>W.view()===`atlas`&&!nr()),Mi(`advance`,e=>{e&&e.sc&&W.view()===`atlas`&&l1(`scene`,e.sc,{k:2.6})}),a1=()=>h1(null,l,c),$n(()=>{let e=o1;o1=null,e?.()}),Mi(`state`,e=>{e===`playing`&&m1()})}var J_=null,Y_=()=>{J_&&J_()};function X_(e){e.textContent=``,[null,...D_].forEach(t=>{let n=L(`dchip`+(F.dec===t?` on`:``),t?k_(t):k(`Toutes`),()=>{F.dec=t,ke(),X_(e),Q_(),H_?.redraw()});V_(t)||(n.disabled=!0),e.appendChild(n)})}var Z_=()=>typeof F.fam==`string`&&zu(F.fam)?F.fam:null;function Q_(){let e=Z_();H_?.setWorldFilter(t=>!!e&&t.fam!==e,e=>!Vu(e,F.dec))}var $_=()=>H_&&H_.start(),e1=()=>{H_&&H_.stop(),m1()},t1=!1,n1,r1=null,i1=0,a1=()=>{},o1=null,s1=e=>{t1?r1=e:e()};function c1(){if(clearTimeout(n1),!t1)return;t1=!1;let e=r1;r1=null,e?.()}function l1(e,t,n={}){H_?(a1(),t1=!0,r1=null,clearTimeout(n1),n1=setTimeout(c1,(n.ms||1400)+1500),H_[e===`scene`?`focusScene`:`focusWorld`](t,{...n,done:()=>{c1(),n.done?.()}})):n.done?.()}function u1(e,t,n,r,i){let a=++i1;l1(e,t,{...n,done:async()=>{let[e]=await Promise.all([r,new Promise(e=>setTimeout(e,700))]);a===i1&&W.view()===`atlas`&&!nr()&&i(e)}})}function d1(e,t,n){c1(),H_&&(H_[e===`scene`?`focusScene`:`focusWorld`](t,{k:n,dy:Math.round(innerHeight*.27)}),o1=()=>{l1(e,t,{k:H_.state.k,ms:650}),H_.setActive(null)})}var f1={sc:null,t:void 0,tok:0},p1=new Map;function m1(){clearTimeout(f1.t),f1.tok++,G_.paused||G_.pause();let e=document.querySelector(`.aimp .astat`);e&&(e.textContent=``)}function h1(e,t,n){if(f1.sc=e,m1(),n.classList.toggle(`lock`,!!e),!e){t.classList.remove(`on`);return}t.textContent=``,t.style.setProperty(`--a`,e.acc),t.append(I(`span`,`kick`,e.lieu.split(` · `)[0]+` · `+e.annees.replace(/\s/g,``)),I(`b`,``,e.nom),I(`p`,``,e.histoire[0]));let r=I(`span`,`astat`);if(t.appendChild(r),t.appendChild(L(`pill cop`,k(`Ouvrir`),()=>D1(e.id))),t.classList.add(`on`),G.state===`playing`||nr())return;let i=f1.tok;f1.t=setTimeout(async()=>{r.textContent=k(`♪ Je cherche un extrait…`);let t=p1.get(e.id);if(!t){let n=O_(e,F.dec).slice().sort(()=>Math.random()-.5).slice(0,2);for(let e of n){let n=await A_(e,-4);if(n)try{let e=(await j_(n)).find(e=>e.src);if(e){t={src:e.src,txt:n.a+` — `+e.t};break}}catch{}}t&&p1.set(e.id,t)}if(i!==f1.tok||f1.sc!==e||G.state===`playing`||W.view()!==`atlas`||nr())return;if(!t){r.textContent=k(`Pas d'extrait pour l'instant`);return}G_.src=t.src,G_.currentTime=0;let n=G_.play();r.textContent=`♪ `+t.txt,n&&n.catch(()=>{r.textContent=k(`Touche la carte pour activer le son`)})},900)}function g1(e,t,n){f1.sc=null,m1(),n.classList.add(`lock`),t.textContent=``,t.style.setProperty(`--a`,e.acc),t.append(I(`span`,`kick`,e.ville+` · `+e.annees),I(`b`,``,e.nom)),e.origine&&t.appendChild(I(`p`,``,e.origine));let r=I(`span`,`astat`);t.appendChild(r),t.appendChild(L(`pill cop`,k(`Ouvrir`),()=>y1(e.id))),t.classList.add(`on`);let i=cd(e.id)?.arts||[];if(G.state===`playing`||nr()||!i.length)return;let a=f1.tok;f1.t=setTimeout(async()=>{r.textContent=k(`♪ Je cherche un extrait…`);let t=p1.get(`w:`+e.id);if(!t){for(let e of i.slice(0,2)){let n;try{n=(await b1(e))[0]}catch{n=void 0}if(n)try{let e=(await j_(n)).find(e=>e.src);if(e){t={src:e.src,txt:n.a+` — `+e.t};break}}catch{}}t&&p1.set(`w:`+e.id,t)}if(a!==f1.tok||G.state===`playing`||W.view()!==`atlas`||nr())return;if(!t){r.textContent=k(`Pas d'extrait pour l'instant`);return}G_.src=t.src,G_.currentTime=0;let n=G_.play();r.textContent=`♪ `+t.txt,n&&n.catch(()=>{r.textContent=k(`Touche la carte pour activer le son`)})},900)}function _1(e,t=6){return Lu.filter(t=>t.id!==e.id).map(t=>({x:t,d:td(e.ll,t.ll)*(t.fam===e.fam?1:1.8)})).sort((e,t)=>e.d-t.d).slice(0,t).map(e=>e.x)}var v1=e=>{let t=P_(e.pays);return e.ville&&e.ville!==t?e.ville+` · `+t:t};function y1(e,t={}){let n=Ru.get(e);if(!n)return;m1(),tn({g:n.id,c:n.pays}),d1(`world`,e,3.6);let r=zu(n.fam),i=cd(n.id),a=vd.get(n.id),o=I(`div`,`scene wgenre`);o.style.setProperty(`--a`,n.acc);let s=I(`div`,`sc-hero`),c=Bu(n,900);if(c){let e=new Image;e.alt=``,e.decoding=`async`,e.referrerPolicy=`no-referrer`,e.onload=()=>s.classList.add(`ok`),e.onerror=()=>e.remove(),e.src=c,s.appendChild(e)}s.appendChild(I(`i`,`tint`));let l=I(`div`,`sc-ht`);l.append(I(`div`,`kick`,v1(n)+` · `+n.annees),I(`h2`,``,n.nom)),s.appendChild(l),o.appendChild(s);let d=I(`div`,`wg-meta`);if(r){let e=I(`span`,`wg-fam`,r[1]);e.style.setProperty(`--f`,r[2]),d.appendChild(e)}if(n.adn.forEach(e=>d.appendChild(I(`span`,`wg-adn`,e))),o.appendChild(d),n.origine){let e=I(`div`,`sc-hist`);e.appendChild(I(`p`,``,n.origine)),o.appendChild(e)}if(a&&(a.fr||a.en)){let e=I(`div`,`wg-wiki`);e.appendChild(I(`p`,`wg-wait`,k(`Wikipédia…`))),o.appendChild(e),Vd(n.id,a.fr,a.en,a.qid).then(t=>{if(e.textContent=``,!t){e.remove();return}a.exact||e.appendChild(I(`div`,`kick`,k(`Pour situer · {0}`,{0:t.title}))),e.appendChild(I(`p`,``,zd(t.text,620)));let n=I(`p`,`wg-src`);n.append(k(`Source : `),S1(t.url,k(`Wikipédia`)+de(t.lang)+` · `+t.title),k(` · texte sous licence `),S1(`https://creativecommons.org/licenses/by-sa/4.0/deed.fr`,`CC BY-SA 4.0`)),e.appendChild(n)},()=>e.remove())}if(i&&i.arts&&i.arts.length){o.appendChild(I(`p`,`curator`,k(`Atlas mondial`)+` · `+ie(i.arts.length,`{n} artiste vérifié`,`{n} artistes vérifiés`)));let e=I(`div`,`sc-acts`),r=L(`big cop`,null,()=>O1(i,null));r.innerHTML=z.vinyl+`<span>`+k(`Sortir un disque`)+`</span>`,e.append(r,L(`big ghost`,k(`Remplir le bac`),()=>{U(),W.bac(i.id,null)})),o.appendChild(e),o.appendChild(A1(i.id,()=>null));let a=I(`div`,`wg-arts`),s=I(`div`,`wg-albums`),c=async(e,t)=>{a.querySelectorAll(`.on`).forEach(e=>e.classList.remove(`on`)),t.classList.add(`on`);let r={};s.__tok=r,s.textContent=``,s.appendChild(I(`p`,`muted`,`…`));let o=[];try{o=(await b1(e)).slice(0,9)}catch{o=[]}s.__tok===r&&(s.textContent=``,o.length?o.forEach(t=>{let r=L(`acard`,null);r.appendChild(V(t));let a=I(`div`,`am`);a.append(I(`b`,``,t.t),I(`span`,``,t.a+(t.year?` · `+t.year:``))),r.appendChild(a),r.addEventListener(`click`,()=>rg({...t,sc:i.id,cc2:n.pays,why:n.nom+` · `+e.n},{ctx:{kind:`world`,label:n.nom}})),s.appendChild(r)}):s.appendChild(I(`p`,`muted`,k(`Pas trouvé en écoute pour l'instant.`))))},l=Math.max(0,t.artist?i.arts.findIndex(e=>u(e.n)===u(t.artist)):0);i.arts.forEach((e,t)=>{let n=L(`wg-art`,e.n,()=>c(e,n));a.appendChild(n),t===l&&requestAnimationFrame(()=>{c(e,n),t&&n.scrollIntoView?.({inline:`center`,block:`nearest`})})}),o.append(a,s)}let f=_1(n);if(f.length){o.appendChild(I(`p`,`curator`,k(`Genres voisins`)));let e=I(`div`,`wg-near`);f.forEach(t=>{let n=L(`wg-nb`,null,()=>{U(),setTimeout(()=>y1(t.id),280)});n.style.setProperty(`--a`,t.acc),n.append(I(`b`,``,t.nom),I(`span`,``,t.ville+` · `+t.annees)),e.appendChild(n)}),o.appendChild(e)}H(o,{half:!0,closeButton:!0})}async function b1(e){return(await M_(e,-4)).filter(t=>od(t,e)&&!x1.test(t.t))}var x1=/best of|greatest|collection|essential|anthology|hits|karaoke/i,S1=(e,t)=>Un(``,t,e),C1=Rr;function w1(){let e=I(`div`,`sh-pad gsearch`);e.append(I(`div`,`kick`,k(`Atlas`)),I(`h2`,`sh-h`,k(`Rechercher`)));let t=I(`input`,`gs-in`);t.type=`search`,t.placeholder=k(`Artiste, titre, album, genre, pays…`),t.enterKeyHint=`search`,t.autocapitalize=`none`,t.autocomplete=`off`,t.spellcheck=!1,t.setAttribute(`aria-label`,k(`Rechercher`)),e.appendChild(t);let n=I(`div`,`sc-decs gs-fams`);e.appendChild(n);let r=I(`div`,`kick gs-count`),i=I(`div`,`gs-res`),a=I(`div`,`gs-web`);e.append(r,i,a);let o=null,s=0,c,l=()=>{n.textContent=``,[null,...Mu.map(e=>e[0])].forEach(e=>{let t=e?zu(e):null,r=L(`dchip`+(Z_()===e?` on`:``),t?t[1]:k(`Toutes familles`),()=>{F.fam=e,ke(),Q_(),l(),v()});t&&r.style.setProperty(`--f`,t[2]),n.appendChild(r)})},d=(e,t,n)=>e.appendChild(I(`p`,`gs-sec`,k(t)+(n?` · `+n:``))),f=(e,t,n,r,i,a)=>{let o=L(`gs-row `+e,null,r);if(i&&o.style.setProperty(`--a`,i),a){let e=I(`img`,`gs-pic`);e.alt=``,e.loading=`lazy`,e.decoding=`async`,e.referrerPolicy=`no-referrer`,e.src=a,o.appendChild(e)}else o.appendChild(I(`i`,e===`sig`?`gs-dot sig`:`gs-dot`));let s=I(`div`);return s.append(I(`b`,``,t),I(`span`,``,n)),o.appendChild(s),o},p=e=>{U();let t=e.kind===`scene`;u1(t?`scene`:`world`,e.id,{k:t?3:3.6},Promise.resolve(),()=>t?D1(e.id):y1(e.id))},m=(e,t)=>{let n=document.createDocumentFragment();t.forEach(e=>n.appendChild(f(e.kind===`scene`?`sig`:``,e.nom,e.sub,()=>p(e),e.acc))),e.appendChild(n)},h=e=>{let t=e.at[0],n=t.kind===`scene`;U(),u1(n?`scene`:`world`,t.id,{k:n?3:3.6},Promise.resolve(),()=>n?D1(t.id):y1(t.id,{artist:e.n}))},g=async(e,t,n)=>{let r=await A_(e,-6);if(!r){B(k(`Pas trouvé en écoute pour l'instant.`));return}let i=E_.get(t);rg({...r,y0:e.y,year:e.y,sc:t,cc2:i?i.pays:void 0,why:k(`Sélection {0}`,{0:n})},{ctx:{kind:`scene`,label:n}})},_=(e,t,n,r)=>{if(t.slice(0,n).forEach(t=>e.appendChild(r(t))),t.length>n){let i=L(`lnk gs-more`,k(`Voir les {n} autres`,{n:t.length-n}),()=>{i.remove(),t.slice(n).forEach(t=>e.insertBefore(r(t),null))});e.appendChild(i)}},v=()=>{if(i.textContent=``,o){let e=o,t=R_(e),n=L(`dchip on gs-back`,`× `+P_(e),()=>{o=null,v()});i.appendChild(n),d(i,j(`Genres`),t.length),m(i,t),r.textContent=``;return}let e=t.value,n=B_(e,Z_()),a=u(e).length>=2,s=n.genres.length+n.countries.length+n.artists.length+n.albums.length;if(r.textContent=a?``:n.genres.length?k(`{n} genres`,{n:n.genres.length}):``,a&&n.artists.length&&(d(i,j(`Artistes`),n.artists.length),_(i,n.artists,5,e=>f(`art`,e.n,e.at.map(e=>e.nom).slice(0,3).join(` · `),()=>h(e)))),a&&n.albums.length&&(d(i,j(`Albums de la Sélection`),n.albums.length),_(i,n.albums,5,e=>f(`alb`,e.it.t,e.it.a+` · `+e.it.y+` · `+e.nom,()=>void g(e.it,e.scene,e.nom)))),a&&n.countries.length&&(d(i,j(`Pays`),n.countries.length),n.countries.forEach(e=>i.appendChild(f(`cty`,e.name,ie(e.n,`{n} genre`,`{n} genres`),()=>{o=e.c,v()})))),n.genres.length){a&&d(i,j(`Genres`),n.genres.length);let e=n.genres;a?_(i,e,8,e=>f(e.kind===`scene`?`sig`:``,e.nom,e.sub,()=>p(e),e.acc)):m(i,e)}a&&!s&&i.appendChild(I(`p`,`empty sm`,k(`Rien dans l'Atlas pour l'instant.`))),!a&&!n.genres.length&&i.appendChild(I(`p`,`empty sm`,k(`Aucun genre trouvé.`))),y(e,n)},y=(e,t)=>{clearTimeout(c),a.textContent=``;let n=++s;u(e).length<2||(a.appendChild(I(`p`,`gs-sec gs-wait`,k(`Partout · recherche…`))),c=setTimeout(()=>{C1(e).then(r=>{if(n!==s)return;a.textContent=``;let i=new Set(t.artists.map(e=>u(e.n))),o=u(e),c=r.artists.filter(e=>z_(e.n,o)),l=(c.length?c:r.artists.slice(0,1)).filter(e=>!i.has(u(e.n)));(l.length||r.albums.length||r.tracks.length)&&(a.appendChild(I(`p`,`gs-sec gs-websec`,k(`Partout · en écoute sur Deezer`))),l.length&&(d(a,j(`Artistes`)),l.forEach(e=>a.appendChild(f(`art`,e.n,e.fans?ie(e.fans,`{n} fan`,`{n} fans`):k(`Artiste`),()=>E1(e.n,e.dz),void 0,e.pic)))),r.albums.length&&(d(a,j(`Albums`)),r.albums.forEach(e=>a.appendChild(f(`alb`,e.t,e.a,()=>rg(e,{ctx:{kind:`search`,label:k(`Recherche`)}}),void 0,e.cover)))),r.tracks.length&&(d(a,j(`Titres`)),r.tracks.forEach(e=>a.appendChild(f(`trk`,e.t,e.a+` · `+e.al.t,()=>rg({...e.al,why:e.t},{ctx:{kind:`search`,label:k(`Recherche`)}}),void 0,e.al.cover)))))},()=>{n===s&&(a.textContent=``,a.appendChild(I(`p`,`gs-sec`,k(`Partout · recherche en ligne indisponible (réseau ?)`))))})},350))};t.addEventListener(`input`,()=>{o=null,v()}),l(),v(),H(e,{tall:!0,closeButton:!0,onClose:()=>{clearTimeout(c),s++}}),setTimeout(()=>t.focus(),350)}function T1(e){let t=ad(e),n=u(t?.n||e);E1(t?.n||e,L_().find(e=>e.k===n)?.dz,t?.ja)}function E1(e,t,n=null){let r=I(`div`,`sh-pad gsartist`);r.append(I(`div`,`kick`,k(`Artiste`)),I(`h2`,`sh-h`,e));let i=I(`div`,`wg-albums`);i.appendChild(I(`p`,`muted`,`…`)),r.appendChild(i),H(r,{half:!0,closeButton:!0}),M_({n:e,ja:n,c:``,dec:[],tier:2,m:[],dz:t,am:null,anyEra:!0},-4).then(n=>{i.textContent=``;let a=n.filter(e=>!x1.test(e.t)).slice(0,12),o=e.split(/\s*(?:&|,|\bfeat\.?|\band\b|\s[x×]\s)\s*/i)[0];!a.length&&!t&&o&&o!==e?r.isConnected&&T1(o):a.length?a.forEach(t=>{let n=L(`acard`,null);n.appendChild(V(t));let r=I(`div`,`am`);r.append(I(`b`,``,t.t),I(`span`,``,t.a+(t.year?` · `+t.year:``))),n.appendChild(r),n.addEventListener(`click`,()=>rg({...t,why:e},{ctx:{kind:`search`,label:e}})),i.appendChild(n)}):i.appendChild(I(`p`,`muted`,k(`Pas trouvé en écoute pour l'instant.`)))},()=>{i.textContent=``,i.appendChild(I(`p`,`muted`,k(`Pas trouvé en écoute pour l'instant.`)))})}function D1(e,t={}){let n=E_.get(e);if(!n)return;U_=n,m1(),tn({sc:n.id,c:n.pays}),d1(`scene`,e,3);let r=t.dec===void 0?F.dec&&O_(n,F.dec).length?F.dec:null:t.dec,i=I(`div`,`scene`);i.style.setProperty(`--a`,n.acc);let a=I(`div`,`sc-hero`),o=Au(n.photo,900);if(o){let e=new Image;e.alt=``,e.decoding=`async`,e.referrerPolicy=`no-referrer`,e.onload=()=>a.classList.add(`ok`),e.onerror=()=>e.remove(),e.src=o,a.appendChild(e)}a.appendChild(I(`i`,`tint`));let s=I(`div`,`sc-ht`);s.append(I(`div`,`kick`,n.lieu+` · `+n.annees),I(`h2`,``,n.nom)),a.appendChild(s),i.appendChild(a),t.banner&&i.appendChild(t.banner);let c=I(`div`,`sc-hist`);n.histoire.forEach(e=>c.appendChild(I(`p`,``,e))),i.appendChild(c),i.appendChild(I(`p`,`curator`,k(`Sélection Tuneaway · albums de référence, puis tout le catalogue`)));let l=I(`div`,`sc-acts`),u=L(`big cop`,null,()=>O1(n,r));u.innerHTML=z.vinyl+`<span>`+k(`Sortir un disque`)+`</span>`,l.append(u,L(`big ghost`,k(`Remplir le bac`),()=>{U(),W.bac(n.id,r)})),i.appendChild(l),i.appendChild(A1(n.id,()=>r));let d=I(`div`,`sc-decs`);i.appendChild(d);let f=I(`div`,`grid3`);i.appendChild(f);let p=()=>{d.textContent=``,[null,...n.decs].forEach(e=>{let t=O_(n,e).length;d.appendChild(L(`dchip`+(r===e?` on`:``),(e?k_(e):k(`Toutes`))+` · `+t,()=>{r=e,p()}))}),f.textContent=``;let e={};f.__tok=e,O_(n,r).forEach(t=>{let r=L(`acard`,null);r.appendChild(ng(t,n));let i=I(`div`,`am`);i.append(I(`b`,``,t.t),I(`span`,``,t.a+` · `+t.y)),r.appendChild(i),je(t)&&r.appendChild(I(`i`,`seen`,k(`déjà proposé`))),r.addEventListener(`click`,async()=>{let e=await A_(t,-6);e?rg({...e,y0:t.y,year:t.y,sc:n.id,cc2:n.pays,why:k(`Sélection {0}`,{0:n.nom})},{ctx:{kind:`scene`,label:n.nom}}):(B(k(`Pas encore trouvé en écoute · cherche-le en vinyle`)),W.shop({a:t.a,t:t.t,year:t.y,y0:t.y}),U())}),f.appendChild(r),A_(t,-1).then(t=>{f.__tok===e&&t&&t.cover&&r.replaceChild(V(t),r.firstChild)})})};p(),H(i,{half:!0,closeButton:!0})}async function O1(e,t){let n=fd({sc:e.id,dec:t,strict:!!e.world});B(k(`Je fouille le bac {0}…`,{0:e.nom}));let[r]=await n.next(1);r?(Me(r),U(),W.play(r,{ctx:{kind:`scene`,label:e.nom+(t?` · `+k_(t):``)}})):B(k(`Tu as tout vu dans cette époque. Change de décennie, ou active « revoir » dans Réglages.`))}async function k1(){let e=md(U_?U_.id:G.al&&G.al.sc||null);if(!e){B(k(`Tout a déjà été proposé. Réglages → revoir les disques déjà proposés.`));return}B(k(`Cap sur {0}…`,{0:e.sc.lieu.split(` · `)[0]})),U();let t=fd({sc:e.sc.id,dec:e.dec,adv:0}).next(1);u1(`scene`,e.sc.id,{k:3,ms:1700},t,([t])=>{let n=null;if(t){n=I(`div`,`farban`),n.appendChild(V(t));let r=I(`div`);r.append(I(`div`,`kick`,k(`Ailleurs · {0} · {1}`,{0:e.sc.lieu.split(` · `)[0],1:t.y0||k_(e.dec)})),I(`b`,``,t.t),I(`span`,``,t.a)),n.appendChild(r);let i=R(`pp sm`,z.play,k(`Sortir le disque`),()=>{Me(t),U(),W.play(t,{ctx:{kind:`far`,...ae(j(`Ailleurs · {0}`),{0:e.sc.nom})}})});n.append(i,eg(()=>t,`rb`))}D1(e.sc.id,{dec:e.dec,banner:n})})}function A1(e,t){let n=L(`sc-radio`,null,()=>{m1(),U(),y_({sc:e,dec:t()})});n.innerHTML=z.compass;let r=I(`div`);return r.append(I(`b`,``,k(`Découvrir des artistes`)),I(`span`,``,k(`Un morceau de chacun, puis le suivant`))),n.append(r,I(`i`,``,`→`)),n}async function j1(){let e=I(`div`,`vol`);e.append(I(`div`,`kick`,k(`Embarquement`)),I(`h2`,`sh-h`,k(`Trois escales, trois époques`)),I(`p`,`sh-sub`,k(`L'avion choisit trois scènes éloignées et un disque à chaque escale. Tu écoutes, il vole.`)));let t=I(`div`,`ticket`);t.appendChild(I(`p`,`muted`,k(`Préparation du vol…`))),e.appendChild(t);let n=L(`big cop`,k(`Embarquer`));n.disabled=!0,e.appendChild(n),e.appendChild(L(`big ghost`,k(`Autre itinéraire`),()=>j1())),H(e,{closeButton:!0});let r=await hd(U_?U_.id:G.al&&G.al.sc||null);if(!t.isConnected)return;if(t.textContent=``,r.length<2){t.appendChild(I(`p`,`muted`,k(`Pas assez de disques inédits pour un vol. Réglages → revoir les disques déjà proposés.`)));return}let i=()=>{t.textContent=``,t.appendChild(I(`div`,`route`,`✈ `+gd(r))),r.forEach((e,n)=>{let a=I(`div`,`stop`),o=e.sc.lieu.split(` · `)[0];a.style.setProperty(`--a`,e.sc.acc),a.append(I(`i`,``,String(n+1)),V(e.al));let s=I(`div`);s.append(I(`span`,`kick`,o+` · `+e.y+` · `+e.sc.nom),I(`b`,``,e.al.t),I(`span`,``,e.al.a)),a.appendChild(s),r.length>1&&a.appendChild(R(`stop-x`,z.x,k(`Passer l'escale {0}`,{0:o}),()=>{r.splice(n,1),i()})),t.appendChild(a)})};i(),n.disabled=!1,n.onclick=()=>{r.forEach(e=>Me(e.al)),nn(r.length),U();let e=k(`Vol · {0}`,{0:gd(r)});W.play(r[0].al,{queue:r.slice(1).map(e=>e.al),ctx:{kind:`vol`,label:e}}),H_?.focusScene(r[0].sc.id,{k:2.6})}}var M1=gi,N1=null;function P1(e){let{sc:t,it:n,key:r}=_d(),i=L(`daybadge`,null,e);i.setAttribute(`aria-label`,k(`Disque du jour : {0} · {1}`,{0:n.t,1:n.a})),i.style.setProperty(`--a`,t.acc);let a=I(`span`,`db-art`);return a.appendChild(ng(n,t)),i.append(a,I(`span`,`db-t`,k(`Du jour`))),(N1&&N1.key===r?N1.p:(N1={key:r,p:M1(n,-5)}).p).then(e=>{e&&e.cover&&(a.textContent=``,a.appendChild(V(e)))}),i}function F1(e){let{sc:t,it:n,key:r}=_d(),i=I(`article`,`daycard`+(e?` `+e:``));i.style.setProperty(`--a`,t.acc);let a=I(`div`,`dc-art`);a.appendChild(ng(n,t)),i.appendChild(a);let o=I(`div`,`dc-body`),s=new Date;o.append(I(`div`,`kick`,k(`Disque du jour · {0}`,{0:s.toLocaleDateString(re(),{day:`numeric`,month:`long`})})),I(`h3`,``,n.t),I(`p`,`dc-by`,n.a+` · `+n.y+` · `+t.lieu.split(` · `)[0]));let c=I(`p`,`dc-txt`,t.histoire[0]);o.appendChild(c);let l=I(`div`,`dc-row`),u=L(`pill cop`,null);return u.innerHTML=z.vinyl+`<span>`+k(`Sortir le disque`)+`</span>`,u.disabled=!0,l.appendChild(u),o.appendChild(l),i.appendChild(o),(N1&&N1.key===r?N1.p:(N1={key:r,p:M1(n,-5)}).p).then(e=>{if(!i.isConnected&&!i.parentNode)return;if(!e){u.textContent=k(`Introuvable en écoute`);return}let r={...e,y0:n.y,year:n.y,sc:t.id,cc2:t.pays,why:k(`Disque du jour`)};a.textContent=``,a.appendChild(V(r,!0)),u.disabled=!1,u.onclick=()=>{Me(r),W.play(r,{ctx:{kind:`day`,...ae(j(`Disque du jour`))}})},l.appendChild(eg(()=>r,`rb`)),Wd(r,260).then(e=>{e&&c.isConnected&&(c.textContent=e.text,c.classList.add(`wk`))}).catch(()=>{})}),i}var I1=1100,L1=-.12,R1=12,z1=72,B1=.6,V1=88;function H1(e,t){return{ty:-(t*e+R1*Math.min(e,1)),tz:-56*e,rx:16*Math.min(e,1)}}function U1(e,t,n,r,i){let a=r*Math.PI/180,o=e-18+t-i*Math.cos(a),s=n-i*Math.sin(a),c=L1*e;return c+(o-c)*I1/(I1-s)}function W1(e,t){let n=H1(e,t.step);return U1(t.H,n.ty,n.tz,n.rx,38+t.w)}var G1=(e,t=6)=>W1(e.back,e)>=t;function K1(e){for(let t=0;t<e.back;t++)if(W1(t,e)-W1(t+1,e)<46)return!1;return!0}function q1(e,t){if(!(e>0)||!(t>0))return q1(393,520);let n=Math.round(Math.max(150,Math.min(e*.8,340)));for(let[e,r]of[[3,180],[2,150],[1,100],[0,60]])for(let i=n;i>=Math.min(r,n);i-=2){let n=null;for(let r=38;r<=z1;r++){let a={w:i,step:r,back:e,H:t};if(K1(a)){n=a;break}}if(n&&G1(n)){for(;n.step<z1&&G1({...n,step:n.step+1},14);)n={...n,step:n.step+1};return n}}return{w:Math.max(40,Math.floor(t-18-38-6)),step:46,back:0,H:t}}var J1={transform:``,z:0,shade:0,hidden:!0},Y1=(e,t,n)=>`translate3d(-50%,${e.toFixed(1)}px,${t.toFixed(1)}px) rotateX(${n.toFixed(2)}deg)`;function X1(e,t){if(e<=-.6||e>=t.back+1)return J1;if(e>=0){let n=Math.min(e,t.back),r=H1(n,t.step),{ty:i,tz:a}=r,o=Math.min(.42,n*.12);if(e>t.back){let n=e-t.back;i+=n*t.step*.9,a-=n*30,o=Math.min(.6,o+n*.2)}return{transform:Y1(i,a,r.rx),z:1e3-Math.round(e*10),shade:o,hidden:!1}}let n=-e,r=n/B1;return{transform:Y1(n*40,0,-Z1(r)),z:1e3+Math.round(n*10),shade:Math.min(.35,r*.35),hidden:!1}}var Z1=e=>V1*(1-(1-Math.min(1,e))**2);function Q1(e,t,n){let r=e+Math.max(-13,Math.min(13,t))*.22;return Math.max(0,Math.min(n,Math.round(r)))}function $1(e,t){return e<0?e/(1+Math.abs(e)*2.5):e>t?t+(e-t)/(1+(e-t)*2.5):e}function e0(e,t,n,r=24){let i=Math.exp(-r*n),a=t+r*e;return[(e+a*n)*i,(t-r*a*n)*i]}var t0=`ph17tint`,n0=600,r0=[`#7a3b2e`,`#2f5d61`,`#563f7a`,`#24405e`,`#7a5a12`,`#36603a`,`#174a57`,`#7c1d2a`,`#5a1b3f`,`#2b4752`],i0=e=>`#`+e.map(e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,`0`)).join(``);function a0([e,t,n]){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2;if(r===i)return[0,0,a];let o=r-i,s=a>.5?o/(2-r-i):o/(r+i);return[(r===e?(t-n)/o+(t<n?6:0):r===t?(n-e)/o+2:(e-t)/o+4)/6,s,a]}function o0([e,t,n]){if(!t)return[n*255,n*255,n*255];let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=e=>(e=(e+1)%1,e<1/6?i+(r-i)*6*e:e<.5?r:e<2/3?i+(r-i)*(2/3-e)*6:i);return[a(e+1/3)*255,a(e)*255,a(e-1/3)*255]}function s0(e){let t=0,n=0,r=0,i=0;for(let a=0;a+3<e.length;a+=4){if(e[a+3]<128)continue;let[,o,s]=a0([e[a],e[a+1],e[a+2]]),c=.15+o*o*3*(1-Math.abs(s-.5)*1.6);t+=e[a]*c,n+=e[a+1]*c,r+=e[a+2]*c,i+=c}if(!i)return r0[0];let[a,o,s]=a0([t/i,n/i,r/i]);return i0(o0([a,Math.min(.85,o*1.1),Math.max(.22,Math.min(.58,s))]))}function c0(e){let t=parseInt(e.slice(1),16),n=[t>>16&255,t>>8&255,t&255].map(e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4));return .2126*n[0]+.7152*n[1]+.0722*n[2]>.32?`#17140f`:`#f6f0e6`}var l0=e=>r0[f(String(e.a)+e.t)%r0.length];function u0(e){return/mzstatic\.com/.test(e)?e.replace(/\/\d+x\d+bb\./,`/32x32bb.`):/dzcdn\.net/.test(e)?e.replace(/\/\d+x\d+-/,`/56x56-`):e}var d0=null,f0=()=>{if(!d0)try{d0=JSON.parse(localStorage.getItem(t0)||`{}`)||{}}catch{d0={}}return d0},p0=(e,t)=>{let n=f0();n[e]=t;let r=Object.keys(n);r.length>n0&&r.slice(0,r.length-n0).forEach(e=>delete n[e]);try{localStorage.setItem(t0,JSON.stringify(n))}catch{}},m0=e=>f0()[P(e)]||null,h0=new Map;function g0(e){let t=P(e),n=m0(e);if(n)return Promise.resolve(n);if(!e.cover||typeof document>`u`)return Promise.resolve(null);if(h0.has(t))return h0.get(t);let r=new Promise(n=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`;let i=setTimeout(()=>n(null),8e3);r.onload=()=>{clearTimeout(i);try{let e=document.createElement(`canvas`);e.width=e.height=16;let i=e.getContext(`2d`,{willReadFrequently:!0});if(!i){n(null);return}i.drawImage(r,0,0,16,16);let a=s0(i.getImageData(0,0,16,16).data);p0(t,a),n(a)}catch{n(null)}},r.onerror=()=>{clearTimeout(i),n(null)},r.src=u0(e.cover)}).finally(()=>h0.delete(t));return h0.set(t,r),r}var _0=Ba,v0=Ga,y0=Ua,b0=1500,x0=j(`Tous les genres`),Q={sc:null,dec:null,st:null,pool:[],all:!1,pos:0,i:0,loading:!1,done:!1,tok:0,seenT:void 0,widen:0},S0=null,C0=q1(0,0),w0=()=>Q.pool[Q.i]||null,T0=()=>Q.sc,E0=()=>Q.all?k(x0):T0().nom,D0=()=>[...new Set(_0.flatMap(e=>e.decs))].sort(),O0=e=>!!e&&(Q.all?_0.some(t=>v0(t,e).length):v0(T0(),e).length>0),k0=()=>Math.max(0,Q.pool.length-1),A0=e=>document.getElementById(e);function j0(e){S0=e,typeof window<`u`&&window.addEventListener(`resize`,()=>{X0(),$0()})}function M0(e,t){Q.all=!1,Q.sc=ld(e)||_0[0],Q.dec=t||null,I0()}function N0(){Q.sc?Q.gdec===F.dec?S0&&!S0.firstChild&&R0():(Q.gdec!==F.dec&&(Q.dec=O0(F.dec)?F.dec:Q.dec),I0()):(Q.all=F.lastSc===`all`,Q.sc=!Q.all&&G.al&&G.al.sc&&ld(G.al.sc)||ld(String(F.lastSc))||_0[0],Q.dec=O0(F.dec)?F.dec:null,I0()),requestAnimationFrame(()=>{X0(),$0()})}function P0(){S0&&S0.firstChild&&(nv(),R0())}function F0(){let e={dec:Q.widen>=1?null:Q.dec,seenOk:!!F.showSeen,exclude:Q.pool.map(P)};Q.st=Q.all?pd(e):fd({...e,sc:T0().id,strict:!0})}function I0(){Q.tok++,Q.pool=[],Q.pos=0,Q.i=0,Q.done=!1,Q.loading=!1,Q.gdec=F.dec,Q.widen=0,nv(),F.lastSc=Q.all?`all`:T0().id,ke(),F0(),R0(),W0()}function L0(){return Q.dec&&Q.widen<1?y0(Q.dec):k(`Toutes époques`)}function R0(){if(!S0)return;S0.textContent=``;let e=I(`header`,`vhead bac-head`),t=I(`div`),n=L(`bac-title`,null,()=>V0());n.setAttribute(`aria-label`,k(`Changer de scène ou d'époque · {0}`,{0:E0()})),n.append(I(`h1`,``,E0()),I(`i`,``,`▾`)),t.append(I(`div`,`kick`,L0()),n),e.append(t,P1(()=>H(F1(`full`),{closeButton:!0}))),S0.appendChild(e);let r=I(`div`,`binbox`),i=I(`div`,`bin`);i.id=`bin`,r.appendChild(i),S0.appendChild(r);let a=I(`button`,`bwhy`);a.id=`bwhy`,a.type=`button`,a.addEventListener(`click`,()=>{let e=w0();e&&rg(e,B0())}),S0.appendChild(a);let o=I(`div`,`bend`);o.id=`bend`,S0.appendChild(o);let s=I(`div`,`crow`),c=L(`big cop`,null,()=>sv());c.innerHTML=z.vinyl+`<span>`+k(`Sortir le disque`)+`</span>`,s.append(R(`rb`,z.x,k(`Écarter ce disque`),()=>ov(Q.i)),c,eg(()=>w0(),`rb`)),S0.appendChild(s),iv(i),q0(),X0(),$0(),uv(),z0?.disconnect(),typeof ResizeObserver<`u`&&(z0=new ResizeObserver(()=>{X0(),$0()}),z0.observe(r))}var z0=null,B0=()=>({ctx:{kind:`bac`,...ae(j(`Bac {0}`),{0:E0()+(Q.dec&&Q.widen<1?` · `+y0(Q.dec):``)})}});function V0(){let e=I(`div`,`sh-pad bac-pick`);e.append(I(`div`,`kick`,k(`Remplir le bac`)),I(`h2`,`sh-h`,k(`Quel genre, quelle époque ?`)));let t=I(`div`,`scgrid`);e.appendChild(t);let n=Q.all?null:T0(),r=Q.dec,i=null,a=I(`div`);e.insertBefore(a,t);let o=I(`div`,`sc-decs`);e.appendChild(o);let s=e=>e?e.decs:D0(),c=()=>{a.textContent=``;let e=L(`scbtn wide`+(n===null?` on`:``),null,()=>{n=null,c()});e.append(I(`b`,``,k(x0)),I(`span`,``,k(`Découverte libre · toutes les scènes mélangées`))),a.appendChild(e),t.textContent=``,_0.forEach(e=>{let i=L(`scbtn`+(e===n?` on`:``),null,()=>{n=e,r&&!v0(e,r).length&&(r=null),c()});i.style.setProperty(`--a`,e.acc),i.append(I(`b`,``,e.nom),I(`span`,``,e.lieu.split(` · `)[0]+` · `+e.annees.replace(/\s/g,``))),t.appendChild(i)}),o.textContent=``,[null,...s(n)].forEach(e=>o.appendChild(L(`dchip`+(r===e?` on`:``),e?y0(e):k(`Toutes`),()=>{r=e,c()}))),f.querySelectorAll(`.gs-row`).forEach(e=>e.classList.toggle(`on`,!!n&&e.dataset.id===n.id))},l=U0(``,null).length;e.append(I(`div`,`kick bac-pick-h`,k(`Tous les genres du monde · {n}`,{n:l})));let u=I(`input`,`gs-in`);u.type=`search`,u.placeholder=k(`Genre, ville, pays, artiste…`),u.enterKeyHint=`search`,u.autocapitalize=`none`,u.autocomplete=`off`,u.spellcheck=!1,u.setAttribute(`aria-label`,k(`Chercher un genre`));let d=I(`div`,`sc-decs gs-fams`),f=I(`div`,`gs-res`);e.append(u,d,f);let p=()=>{d.textContent=``,[null,...Mu.map(e=>e[0])].forEach(e=>{let t=e?zu(e):null,n=L(`dchip`+(i===e?` on`:``),t?t[1]:k(`Toutes familles`),()=>{i=e,p(),m()});t&&n.style.setProperty(`--f`,t[2]),d.appendChild(n)})},m=()=>{f.textContent=``;let e=U0(u.value,i);if(!e.length){f.appendChild(I(`p`,`empty sm`,k(`Aucun genre trouvé.`)));return}let t=document.createDocumentFragment();e.forEach(e=>{let i=L(`gs-row`+(n&&n.id===e.id?` on`:``),null,()=>{let t=ld(e.id);t&&(n=t,r=null,c())});i.dataset.id=e.id,i.style.setProperty(`--a`,e.acc);let a=I(`div`);a.append(I(`b`,``,e.nom),I(`span`,``,e.sub)),i.append(I(`i`,`gs-dot`),a),t.appendChild(i)}),f.appendChild(t)};u.addEventListener(`input`,m),p(),m(),c();let h=L(`big cop bac-pick-go`,k(`Remplir le bac`),()=>{U(),Q.all=n===null,n&&(Q.sc=n),Q.dec=r,I0()});e.appendChild(h),H(e,{tall:!0,closeButton:!0})}var H0=Object.fromEntries(Yl.map(e=>[e.c,e.name]));function U0(e,t){let n=u(e),r=[];for(let e of Lu){if(t&&e.fam!==t)continue;let i=Ou.get(e.id);if(!i||!i.length)continue;let a=fe(e.pays,H0[e.pays]||e.pays),o=u(e.nom),s=n?o.startsWith(n)?3:o.includes(n)?2:+!![e.ville,a,H0[e.pays]||``,...i.map(e=>e.n)].some(e=>u(e).includes(n)):1;s&&r.push({id:e.id,nom:e.nom,sub:(e.ville&&e.ville!==a?e.ville+` · `+a:a)+` · `+e.annees,acc:e.acc,fam:e.fam,s})}return r.sort((e,t)=>t.s-e.s||e.nom.localeCompare(t.nom)).map(({s:e,...t})=>t)}async function W0(){if(Q.loading||Q.done||!Q.st)return;Q.loading=!0;let e=Q.tok,t=0;for(let n=0,r=0;n<6&&r<24;n++){let i=await Q.st.next(1);if(e!==Q.tok)return;if(!i.length){if(Q.st.done)break;r++,n--;continue}let a=Q.pool.length;if(Q.pool.push(...i),J0(a),$0(),a||uv(),t+=i.length,Q.st.done)break}if(Q.loading=!1,!t){if(Q.widen===0&&Q.dec){B(k(`Plus rien d'inédit en {0} · le bac continue sur toutes les époques ({1})`,{0:y0(Q.dec),1:E0()})),Q.widen=1,F0();let e=S0?.querySelector(`.bac-head .kick`);return e&&(e.textContent=L0()),W0()}Q.done=!0,B(cv()),uv()}else $0()}function G0(e,t){let n=t=>{e.style.setProperty(`--tint`,t),e.style.setProperty(`--tint-ink`,c0(t))};n(m0(t)||l0(t)),m0(t)||g0(t).then(e=>{e&&n(e)})}function K0(e,t){let n=I(`div`,`rec`);n.dataset.i=String(t);let r=I(`div`,`rec-top`);r.append(I(`b`,``,e.t),I(`span`,``,e.a+(e.y0||e.year?` · `+(e.y0||e.year):``))),n.append(r,V(e,!0),I(`i`,`shade`));let i=n.querySelector(`img`);return i&&(i.setAttribute(`draggable`,`false`),i.loading=`eager`),G0(n,e),n}function q0(){let e=A0(`bin`);if(e){if(e.textContent=``,!Q.pool.length){let t=I(`div`,`rec skel`);t.append(I(`div`,`rec-top`),I(`div`,`cov`)),e.appendChild(t)}else Y0(e)}}function J0(e){let t=A0(`bin`);t&&(t.querySelector(`.skel`)?.remove(),Y0(t))}function Y0(e){if(!Q.pool.length)return;let t=Math.max(0,Math.floor(Q.pos)-2),n=Math.min(k0(),Math.ceil(Q.pos)+6),r=new Set;e.querySelectorAll(`.rec:not(.skel)`).forEach(e=>{let i=+(e.dataset.i||-1);i<t||i>n?!e.classList.contains(`gone`)&&!e.classList.contains(`out`)&&e.remove():r.add(i)});for(let i=t;i<=n;i++)!r.has(i)&&Q.pool[i]&&e.appendChild(K0(Q.pool[i],i))}function X0(){let e=A0(`bin`);if(!e)return;let t=e.getBoundingClientRect();C0=q1(t.width,t.height),e.style.setProperty(`--w`,C0.w+`px`)}var Z0=0;function Q0(){Z0||(Z0=requestAnimationFrame(()=>{Z0=0,$0()}))}function $0(){let e=A0(`bin`);if(!e)return;Y0(e),e.querySelectorAll(`.rec`).forEach(e=>{if(e.classList.contains(`gone`))return;let t=e.classList.contains(`skel`)?0:+(e.dataset.i||0),n=X1(t-Q.pos,C0);n.hidden?e.style.visibility=`hidden`:(e.style.visibility=``,e.style.transform=n.transform,e.style.zIndex=String(n.z),e.querySelector(`.shade`)?.style.setProperty(`opacity`,String(n.shade)),e.classList.toggle(`on`,t===Q.i))});let t=Math.max(0,Math.min(k0(),Math.round(Q.pos)));t!==Q.i&&(Q.i=t,e.querySelectorAll(`.rec.on`).forEach(e=>e.classList.remove(`on`)),e.querySelector(`.rec[data-i="${t}"]`)?.classList.add(`on`),uv()),Q.pool.length&&Q.i>Q.pool.length-8&&W0()}var ev=0,tv=0;function nv(){ev&&cancelAnimationFrame(ev),ev=0}function rv(e,t=0){tv=Math.max(0,Math.min(k0(),e)),nv();let n=performance.now(),r=Math.max(-13,Math.min(13,t)),i=e=>{let t=Math.min(.064,Math.max(0,e-n)/1e3);n=e;let[a,o]=e0(Q.pos-tv,r,t);Q.pos=tv+a,r=o,Math.abs(a)<.002&&Math.abs(r)<.05?(Q.pos=tv,ev=0,$0()):($0(),ev=requestAnimationFrame(i))};ev=requestAnimationFrame(i)}function iv(e){let t=0,n=0,r=0,i=!1,a=-1,o=``,s=null,c=!1,l=0,u=0,d=[];e.addEventListener(`pointerdown`,f=>{if(!i){nv(),e.classList.remove(`shift`),i=!0,a=f.pointerId,t=f.clientX,n=f.clientY,r=Q.pos,o=``,l=Date.now(),u=f.timeStamp,d=[[f.timeStamp,f.clientY]],s=f.target.closest(`.rec`),c=!!f.target.closest(`.rec-top`);try{e.setPointerCapture(f.pointerId)}catch{}}}),e.addEventListener(`pointermove`,e=>{if(!i||e.pointerId!==a)return;let c=e.clientX-t,l=e.clientY-n;!o&&(Math.abs(c)>8||Math.abs(l)>8)&&(o=Math.abs(c)>Math.abs(l)*1.3&&s&&+(s.dataset.i||-1)===Q.i?`x`:`y`),o===`x`&&s?(s.classList.add(`drag`),s.style.translate=`${Math.min(0,c)}px 0`,s.style.rotate=`${Math.min(0,c)/30}deg`):o===`y`&&(Q.pos=$1(r+l/110,k0()),Q0(),d.push([e.timeStamp,e.clientY]),d.length>12&&d.shift())});let f=(e,n=!1)=>{if(!i||e.pointerId!==a)return;i=!1;let r=e.clientX-t;if(o===`x`&&s){let t=s;t.classList.remove(`drag`);let i=e.timeStamp-u,a=i>0&&r<-30&&-r/i>.35;if(!n&&(r<-80||a)){ov(+(t.dataset.i||0));return}t.classList.add(`back`),t.style.translate=``,t.style.rotate=``,setTimeout(()=>t.classList.remove(`back`),220)}else if(o===`y`){let e=d[d.length-1],t=d.find(t=>e[0]-t[0]<=100)||d[0],r=e[0]-t[0],i=n||r<30?0:(e[1]-t[1])/r*1e3/110;rv(Q1(Q.pos,i,k0()),i)}else if(!n&&Date.now()-l<450&&s&&!s.classList.contains(`skel`)){let e=+(s.dataset.i||0);if(e!==Q.i){rv(e);return}if(c){let e=w0();e&&rg(e,B0());return}sv(s)}};e.addEventListener(`pointerup`,e=>f(e)),e.addEventListener(`pointercancel`,e=>f(e,!0));let p;e.addEventListener(`wheel`,e=>{e.preventDefault(),nv(),Q.pos=$1(Q.pos+e.deltaY/154,k0()),Q0(),clearTimeout(p),p=setTimeout(()=>rv(Math.round(Q.pos)),120)},{passive:!1})}var av;function ov(e){if(!Q.pool.length)return;let t=A0(`bin`),n=t?.querySelector(`.rec[data-i="${e}"]:not(.gone)`),r=Q.pool[e];n&&(n.classList.remove(`drag`,`back`),n.classList.add(`gone`),n.dataset.i=`-1`,n.style.translate=``,n.style.rotate=``,setTimeout(()=>n.remove(),300)),Q.pool.splice(e,1),t?.querySelectorAll(`.rec:not(.gone)`).forEach(t=>{let n=+(t.dataset.i||-1);n>e&&(t.dataset.i=String(n-1))}),Q.pos=Math.min(Q.pos,k0()),Q.i=-1,t&&(t.classList.add(`shift`),clearTimeout(av),av=setTimeout(()=>t.classList.remove(`shift`),260)),$0(),r&&setTimeout(()=>Me(r),260)}function sv(e){let t=w0();if(t){if(e=e||document.querySelector(`#bin .rec[data-i="${Q.i}"]`),Me(t),e){let t=e;t.classList.add(`out`),setTimeout(()=>t.classList.remove(`out`),900)}setTimeout(()=>W.play(t,B0()),e?420:0)}}var cv=()=>Q.all?k(`Tout le catalogue t'a été proposé.`):k(`Tout le {0} disponible t'a été proposé.`,{0:E0()});function lv(e){Q.all||e.appendChild(L(`lnk`,k(x0),()=>{Q.all=!0,Q.dec=null,I0()})),e.append(L(`lnk`,k(`Changer de scène`),()=>V0()),L(`lnk`,k(`Revoir les déjà proposés`),()=>{F.showSeen=!0,ke(),I0()}))}function uv(){let e=A0(`bwhy`),t=A0(`bend`);if(!e||!t)return;clearTimeout(Q.seenT),t.textContent=``;let n=w0();n?(e.textContent=n.why?k(`Pourquoi ce disque : {0}`,{0:n.why}):``,Q.done&&Q.i>=k0()&&(e.textContent=cv(),lv(t)),Q.seenT=setTimeout(()=>{w0()===n&&Me(n)},b0)):(e.textContent=Q.done?cv():k(`Je sors le bac…`),Q.done&&lv(t))}var dv=/^https:\/\/(www\.)?deezer\.com\//,fv=/^https:\/\/(music|itunes)\.apple\.com\//;function pv(e,t){let n=encodeURIComponent(`${t.a} ${t.t}`.replace(/\s+/g,` `).trim()),r=t.url||``;switch(e){case`deezer`:return dv.test(r)?r:`https://www.deezer.com/search/${n}`;case`spotify`:return`https://open.spotify.com/search/${n}`;case`apple`:return Xd(fv.test(r)?r:`https://music.apple.com/fr/search?term=${n}`);case`ytmusic`:return`https://music.youtube.com/search?q=${n}`}}function mv(e,t){switch(e){case`deezer`:return dv.test(t)?t.replace(dv,`deezer://www.deezer.com/`):null;case`spotify`:{let e=/^https:\/\/open\.spotify\.com\/search\/(.+)$/.exec(t);return e?`spotify:search:${e[1]}`:null}case`apple`:return fv.test(t)?t.replace(/^https:\/\//,`music://`):null;case`ytmusic`:return null}}function hv(){if(typeof navigator>`u`)return!1;let e=navigator.userAgent||``,t=/iPhone|iPad|iPod/i.test(e)||/Macintosh/i.test(e)&&(navigator.maxTouchPoints||0)>1,n=navigator.standalone===!0;try{typeof matchMedia==`function`&&matchMedia(`(display-mode: standalone)`).matches&&(n=!0)}catch{}return t&&n}function gv(e,t,n){let r=!1,i=()=>{document.visibilityState===`hidden`&&(r=!0)},a=()=>{r=!0};document.addEventListener(`visibilitychange`,i),window.addEventListener(`pagehide`,a),window.addEventListener(`blur`,a);try{location.href=e}catch{}setTimeout(()=>{if(document.removeEventListener(`visibilitychange`,i),window.removeEventListener(`pagehide`,a),window.removeEventListener(`blur`,a),r||document.visibilityState===`hidden`)return;let e=I(`div`,`lfall`);e.append(I(`p`,``,A(k(`L'appli {0} ne s'ouvre pas ?`,{0:n}))));let o=I(`a`,`big cop lfall-go`,k(`Ouvrir sur le web`));o.href=t,o.target=`_blank`,o.rel=`noopener noreferrer`,o.addEventListener(`click`,()=>U()),e.append(o),H(e)},1800)}var _v=e=>`<svg viewBox="0 0 24 24" aria-hidden="true">${e}</svg>`,vv=[[`deezer`,`Deezer`,_v(`<path d="M4 19v-3M8.5 19v-6M13 19v-9M17.5 19v-5M21 19v-2"/>`)],[`spotify`,`Spotify`,_v(`<circle cx="12" cy="12" r="9"/><path d="M7 9.6c3.6-1 7.6-.7 10.6 1.1M7.6 12.9c3-.8 6-.5 8.5.9M8.2 16c2.3-.6 4.5-.4 6.4.6"/>`)],[`apple`,`Apple Music`,_v(`<path d="M9.5 17.5V6.2l10-2v11.2"/><circle cx="7" cy="17.5" r="2.5"/><circle cx="17" cy="15.4" r="2.5"/>`)],[`ytmusic`,`YouTube Music`,_v(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path class="f" d="M10.6 9.7v4.6l3.8-2.3z"/>`)]],yv=_v(`<path d="M4 15.5V12a8 8 0 0 1 16 0v3.5"/><path d="M4 14.5h3.2V20H5a1 1 0 0 1-1-1zM20 14.5h-3.2V20H19a1 1 0 0 0 1-1z"/>`),bv=null;function xv(e=!1){if(!bv)return;let{pop:t,anchor:n,off:r}=bv;bv=null,r(),n.setAttribute(`aria-expanded`,`false`),t.classList.remove(`on`),t.classList.add(`out`),setTimeout(()=>t.remove(),160),e&&n.focus()}function Sv(e,t,n){if(bv){let t=bv.anchor===e;if(xv(),t)return}let r=I(`div`,`lpop`);r.setAttribute(`role`,`menu`),r.id=`lpop`,r.appendChild(I(`div`,`kick`,k(`Écouter en entier sur`))),vv.forEach(([e,i,a])=>{let o=I(`a`,`lrow`);o.href=pv(e,t),o.target=`_blank`,o.rel=`noopener noreferrer`,o.setAttribute(`role`,`menuitem`),o.dataset.p=e,o.innerHTML=a,o.append(I(`span`,``,i),I(`i`,``,`↗`)),o.addEventListener(`click`,t=>{t.preventDefault();try{n&&n()}catch{}let r=hv()?mv(e,o.href):null;xv(),r?gv(r,o.href,i):window.open(o.href,`_blank`,`noopener,noreferrer`)}),r.appendChild(o)}),document.body.appendChild(r);let i=e.getBoundingClientRect(),a=window.innerWidth||390,o=window.innerHeight||800,s=Math.min(248,a-24),c=r.offsetHeight||236,l=Math.max(12,Math.min(i.left,a-s-12)),u=i.bottom+8+c<o-12;r.style.width=s+`px`,r.style.left=l+`px`,r.style.top=(u?i.bottom+8:Math.max(12,i.top-8-c))+`px`,r.style.setProperty(`--o`,`${Math.round(i.left+i.width/2-l)}px ${u?`0`:`100%`}`),e.setAttribute(`aria-expanded`,`true`),e.setAttribute(`aria-controls`,`lpop`);let d=t=>{let n=t.target;!r.contains(n)&&!e.contains(n)&&xv()},f=e=>{e.key===`Escape`&&(e.preventDefault(),xv(!0))},p=()=>xv();document.addEventListener(`pointerdown`,d,!0),document.addEventListener(`keydown`,f),window.addEventListener(`scroll`,p,!0),bv={pop:r,anchor:e,off:()=>{document.removeEventListener(`pointerdown`,d,!0),document.removeEventListener(`keydown`,f),window.removeEventListener(`scroll`,p,!0)}},requestAnimationFrame(()=>{bv&&bv.pop===r&&r.classList.add(`on`)}),r.querySelector(`a`)?.focus({preventScroll:!0})}function Cv(e){let t=Sn(e.finish)?e.opacity:1,n=Mn(e.primaryColor,t),r=e.secondaryColor;return e.finish===`splatter`?`radial-gradient(circle at 30% 34%,${r} 0 11%,transparent 12%),radial-gradient(circle at 70% 64%,${r} 0 8%,transparent 9%),radial-gradient(circle at 64% 26%,${r} 0 5%,transparent 6%),${n}`:e.finish===`marble`?`linear-gradient(128deg,${n} 0 34%,${r} 46%,${n} 58%,${r} 74%,${n} 86%)`:n}var wv=(e,t)=>Object.entries(t.s).every(([t,n])=>t===`opacity`?Math.abs(e.opacity-n)<.01:String(e[t]).toUpperCase()===String(n).toUpperCase());function Tv(){let e=document.getElementById(`v-deck`);if(e&&e.scrollTop>0)try{e.scrollTo({top:0,behavior:`smooth`})}catch{e.scrollTop=0}Ev()}function Ev(){let e=kn(),t,n=I(`div`,`sh-pad vyp`),r=I(`div`,`vyp-head`),i=I(`div`);i.append(I(`div`,`kick`,k(`Pressage du vinyle`)),I(`h2`,`sh-h`,k(`Style du disque`)));let a=L(`lnk vyp-reset`,k(`Réinitialiser`),()=>{x({...yn}),B(k(`Retour au noir classique`))});r.append(i,a),n.appendChild(r);let o=I(`div`,`seg vyp-fin`);o.setAttribute(`role`,`group`),o.setAttribute(`aria-label`,k(`Matière`)),bn.forEach(([t,n])=>{let r=L(``,k(n),()=>{e.finish!==t&&x(Dn(e,t))});r.dataset.f=t,o.appendChild(r)});let s=I(`p`,`vyp-desc`),c=I(`div`,`vyp-chips`),l=I(`div`,`vyp-ctl`),u=(t,n)=>{let r=I(`label`,`vyp-color`),i=I(`input`);return i.type=`color`,i.dataset.k=n,i.addEventListener(`input`,()=>x({...e,[n]:i.value.toUpperCase()},!0)),r.append(i,I(`span`,``,t)),{lab:r,inp:i}},d=u(k(`Couleur`),`primaryColor`),f=u(k(`Seconde couleur`),`secondaryColor`),p=I(`label`,`vyp-op`),m=I(`span`,``,``),h=I(`input`);h.type=`range`,h.min=String(wn*100),h.max=`100`,h.step=`1`,h.addEventListener(`input`,()=>x({...e,opacity:h.value/100},!0));let g=I(`span`,`vyp-oph`);g.append(I(`span`,``,k(`Opacité`)),m),p.append(g,h);let _=I(`div`,`vyp-colors`);_.append(d.lab,f.lab),l.append(_,p),n.append(o,s,c,l);let v=null;function y(){let t=xn[e.finish];v!==e.finish&&(v=e.finish,c.textContent=``,t.forEach(t=>{let n=L(`vyp-chip`,null,()=>x(On(e,t)));n.setAttribute(`aria-label`,k(t.name));let r=I(`i`);r.style.background=Cv({...e,...t.s,finish:e.finish}),n.append(r,I(`span`,``,k(t.name))),c.appendChild(n)}),c.hidden=!t.length),[...c.children].forEach((n,r)=>{let i=wv(e,t[r]);n.classList.toggle(`on`,i),n.setAttribute(`aria-pressed`,String(i))})}function b(){o.querySelectorAll(`button`).forEach(t=>{let n=t.dataset.f===e.finish;t.classList.toggle(`on`,n),t.setAttribute(`aria-pressed`,String(n))});let t=bn.find(t=>t[0]===e.finish);s.textContent=k(t[2])+` · `+k(t[3]),y(),l.hidden=e.finish===`classic`,f.lab.hidden=!Cn(e.finish),p.hidden=!Sn(e.finish),document.activeElement!==d.inp&&(d.inp.value=e.primaryColor.toLowerCase()),document.activeElement!==f.inp&&(f.inp.value=e.secondaryColor.toLowerCase()),document.activeElement!==h&&(h.value=String(Math.round(e.opacity*100))),m.textContent=Math.round(e.opacity*100)+` %`,a.hidden=e.finish===`classic`}function x(n,r=!1){e=n,Bn(e),b(),clearTimeout(t),r?t=setTimeout(()=>An(e),400):An(e)}b(),H(n,{clear:!0,closeButton:!0,onClose:()=>{clearTimeout(t),An(e)}})}var Dv=[[`mat`,j(`Mat`)],[`laque`,j(`Laqué`)],[`bois`,j(`Bois`)],[`alu`,j(`Aluminium`)],[`acryl`,j(`Acrylique`)]],Ov=[[`noir`,j(`Noir`)],[`blanc`,j(`Blanc`)],[`argent`,j(`Argent`)],[`rouge`,j(`Rouge`)],[`bleu`,j(`Bleu nuit`)],[`vert`,j(`Vert forêt`)],[`noyer`,j(`Noyer`)]],kv={color:`noir`,mat:`mat`},Av=e=>e===`bois`?[Ov[6],...Ov.slice(0,6)]:Ov.slice(0,6),jv=e=>Dv.some(t=>t[0]===e),Mv=e=>Ov.some(t=>t[0]===e);function Nv(e,t){let n=jv(t)?t:kv.mat,r=Mv(e)?e:n===`bois`?`noyer`:kv.color;return r===`noyer`&&n!==`bois`&&(r=`noir`),{color:r,mat:n}}function Pv(e){if(jv(e.ttMat)||Mv(e.ttColor))return Nv(e.ttColor,e.ttMat);let t=e.ttTheme;return t===`bois`?{color:`noyer`,mat:`bois`}:t===`noir`||t===`blanc`||t===`rouge`?{color:t,mat:`mat`}:{...kv}}var Fv={mat:{noir:[26,27,30],blanc:[232,231,227],argent:[152,154,158],rouge:[158,36,28],bleu:[30,42,70],vert:[36,58,44]},laque:{noir:[12,12,14],blanc:[242,241,238],argent:[176,178,182],rouge:[176,28,24],bleu:[22,34,66],vert:[22,54,38]},alu:{noir:[54,55,59],blanc:[226,226,224],argent:[188,190,194],rouge:[152,42,36],bleu:[46,66,106],vert:[48,80,60]}},Iv={noyer:[[128,88,60],[50,31,20]],noir:[[70,61,54],[15,12,10]],blanc:[[230,220,202],[168,148,120]],argent:[[190,186,178],[106,100,92]],rouge:[[164,70,48],[74,22,12]],bleu:[[72,94,130],[20,30,50]],vert:[[84,110,86],[22,38,26]]},Lv={noir:[18,18,22,.82],blanc:[236,236,233,.92],argent:[205,215,222,.22],rouge:[196,32,32,.66],bleu:[40,72,150,.62],vert:[36,128,86,.58]},Rv=[9,9,11],zv=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Bv=e=>`rgb(${e.map(Math.round).join(`,`)})`,Vv=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},Hv=e=>.2126*Vv(e[0])+.7152*Vv(e[1])+.0722*Vv(e[2]),Uv=e=>e.color===`noyer`?`noir`:e.color;function Wv(e){if(e.mat===`bois`){let[t,n]=Iv[e.color],r=zv(t,n,.3);return{fill:Bv(r),seen:r}}if(e.mat===`acryl`){let[t,n,r,i]=Lv[Uv(e)];return{fill:`rgba(${t},${n},${r},${i})`,seen:zv(Rv,[t,n,r],i)}}let t=Fv[e.mat][Uv(e)];return{fill:Bv(t),seen:t}}function Gv(e){let{fill:t,seen:n}=Wv(e),r=Hv(n),i=r>.3,a=r<.012,o=e=>Bv(a?zv(n,[255,255,255],e*.4):zv(n,[0,0,0],i?e*.45:e)),s=n[0]>110&&n[0]>n[1]*1.8&&n[0]>n[2]*1.8,c=e.mat===`alu`||e.mat===`acryl`?0:i?.22:e.mat===`bois`?.05:.04;return{"--tt-plinth":t,"--tt-base":o(.25),"--tt-key":o(.32),"--tt-keytop":o(.2),"--tt-top1":e.mat===`bois`?`rgba(255,236,214,${c})`:`rgba(255,255,255,${c})`,"--tt-ring":i?`rgba(0,0,0,.14)`:`rgba(255,255,255,.16)`,"--tt-edge":i?`rgba(0,0,0,.12)`:`rgba(255,255,255,.14)`,"--tt-ink":i?`rgba(30,30,32,.64)`:e.mat===`bois`?`rgba(255,238,220,.66)`:`rgba(244,244,245,.58)`,"--tt-metal":i?`#3a3b3f`:`#c9c9ce`,"--tt-arm":i?`#4a4b50`:`#dcdce0`,"--tt-screw":i?`#77767a`:`#8d8d93`,"--tt-shadow":i?`rgba(0,0,0,.4)`:`rgba(0,0,0,.6)`,"--tt-led":s?`#FFD2C2`:`var(--cop)`}}var Kv=e=>Wv(e).fill,qv=new Set([`bois`,`alu`,`mat`]);function Jv(e){let t=e>>>0,n=()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296,r=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}let i=new Uint8Array(512);for(let e=0;e<512;e++)i[e]=r[e&255];let a=new Float32Array(256);for(let e=0;e<256;e++)a[e]=n();return(e,t)=>{let n=Math.floor(e),r=Math.floor(t),o=e-n,s=t-r,c=o*o*(3-2*o),l=s*s*(3-2*s),u=n&255,d=r&255,f=a[i[i[u]+d]],p=a[i[i[u+1]+d]],m=a[i[i[u]+d+1]],h=a[i[i[u+1]+d+1]];return f+(p-f)*c+(m-f)*l+(f-p-m+h)*c*l}}var Yv=null,Xv=()=>Yv||(Yv=[3,17,29,41].map(Jv)),Zv=e=>e<0?0:e>1?1:e,Qv=(e,t,n)=>{let r=Zv((n-e)/(t-e));return r*r*(3-2*r)},$v=(e,t,n,r)=>{let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=a*e(t*o,n*o),s+=a,a*=.5,o*=2.03;return i/s},ey=(e,t)=>{let n=e*374761393+t*668265263|0;return n=Math.imul(n^n>>>13,0x4bf19f61),((n^n>>>16)>>>0)/4294967296};function ty(e,t,n,r,i,a,o,s){let[c,l,u,d]=Xv(),f=o.w/t,p=o.h/n,m=e.mat===`bois`?Iv[e.color]:null,h=e.mat===`bois`?[0,0,0]:Fv[e.mat][Uv(e)],g=Hv(h)<.1?120:75;for(let n=i;n<a;n++){let i=o.y+n*p;for(let a=0;a<t;a++){let _=o.x+a*f,v=(n*t+a)*4,y=o.edge?1-.14*(1-Qv(0,9,Math.min(_,360-_,i,280-i))):1,b,x,S;if(m){let e=i+16*($v(c,_*.0042,i*.009,3)-.5)+5*Math.sin(_*.0085+2*l(_*.003,i*.006)),t=e*(.12+.06*u(_*.0016+3,i*.0022))+2.4*$v(l,_*.0021,e*.028,2),r=Math.floor(t),o=t-r,f=o**5.5*(.25+.75*ey(r&1023,77)**.7)+o**1.6*.12,p=u(_*.03,e*1.35)*.65+d(_*.012,e*.5)*.35,h=Qv(.8,.95,d(_*.16,e*2.4)),g=$v(c,_*.0045+11,e*.012+5,3),v=f*.7+h*.8+(p-.5)*.5,C=Zv(.2+.58*f+.12*(p-.5)+.2*h+.4*(g-.5)),w=n>0?s[a]:v;s[a]=v;let T=(1+Math.max(-.1,Math.min(.1,(w-v)*1.1)))*y,[E,D]=m;b=(E[0]+(D[0]-E[0])*C)*T,x=(E[1]+(D[1]-E[1])*C)*T,S=(E[2]+(D[2]-E[2])*C)*T}else if(e.mat===`alu`){let e=i/p,t=c(_*.012,e*.45)*.5+l(_*.035,e*1.15)*.3+d(_*.004,e*.12)*.2,r=.2*Math.exp(-(((_-100)/62)**2))+.07*Math.exp(-(((_-285)/34)**2)),o=(1+(t-.5)*.3+(ey(a,n)-.5)*.06-i/280*.07)*y;b=h[0]*o+g*r,x=h[1]*o+g*r,S=h[2]*o+g*r}else{let e=(1+(ey(a,n)-.5)*.045+($v(c,_*.02,i*.02,2)-.5)*.05-i/280*.04)*y;b=h[0]*e,x=h[1]*e,S=h[2]*e}r[v]=b,r[v+1]=x,r[v+2]=S,r[v+3]=255}}}function ny(e,t){try{let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r?{c:n,g:r}:null}catch{return null}}var ry=new Map,iy=new Map,ay=e=>e.mat+`|`+e.color,oy=e=>ry.get(ay(e))||null;function sy(e){if(!qv.has(e.mat))return Promise.resolve(null);let t=ay(e),n=ry.get(t);if(n)return Promise.resolve(n);let r=iy.get(t);return r||(r=(async()=>{let n=e.mat===`alu`?1080:e.mat===`bois`?900:720,r=Math.round(n*280/360),i=ny(n,r);if(!i)return null;let a=i.g.createImageData(n,r),o=new Float32Array(n),s={x:0,y:0,w:360,h:280,edge:!0};for(let t=0;t<r;t+=48)ty(e,n,r,a.data,t,Math.min(r,t+48),s,o),await new Promise(e=>setTimeout(e,0));i.g.putImageData(a,0,0);let c=null;try{c=i.c.toDataURL(`image/jpeg`,.9)}catch{c=null}return c&&ry.set(t,c),c})(),iy.set(t,r),r.then(()=>iy.delete(t),()=>iy.delete(t)),r)}var cy=new Map;function ly(e){if(e.mat!==`bois`&&e.mat!==`alu`)return null;let t=ay(e);if(cy.has(t))return cy.get(t);let n=ny(96,66),r=null;if(n){let t=n.g.createImageData(96,66);ty(e,96,66,t.data,0,66,{x:40,y:60,w:64,h:44,edge:!1},new Float32Array(96)),n.g.putImageData(t,0,0);try{r=n.c.toDataURL(`image/jpeg`,.88)}catch{r=null}}return cy.set(t,r),r}function uy(e,t){e.dataset.color=t.color,e.dataset.mat=t.mat;let n=Gv(t);for(let t in n)e.style.setProperty(t,n[t]);let r=e.querySelector(`.tt-tex`);if(!r)return;let i=t.mat+`|`+t.color;if(r.dataset.k=i,!qv.has(t.mat)){r.classList.remove(`on`),r.removeAttribute(`href`);return}let a=oy(t);a?(r.setAttribute(`href`,a),r.classList.add(`on`)):(r.classList.remove(`on`),sy(t).then(e=>{e&&r.dataset.k===i&&(r.setAttribute(`href`,e),requestAnimationFrame(()=>r.classList.add(`on`)))}))}var dy={rest:5,start:31,sweep:14},fy=(e,t)=>e?dy.start+Math.max(0,Math.min(1,t))*dy.sweep:dy.rest,py=33,my=!1;function hy(e){py=e,document.querySelectorAll(`.rega`).forEach(t=>{t.dataset.speed=String(e),t.querySelectorAll(`.tt-hit.k33,.tt-hit.k45`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.classList.contains(`k`+e))))})}var gy=0,_y=()=>Array.from({length:17},(e,t)=>{let n=152+t*6.6,r=t%4==0;return`<path class="tt-grad" d="M${r?324:327} ${n.toFixed(1)}h${r?8:5}"/>`}).join(``);function vy(e,t=kv,n={}){let r=I(`div`,`rega`);r.dataset.speed=String(py);let i=`ttb`+ ++gy;r.innerHTML=`<svg class="rg-base" viewBox="0 0 360 280" aria-hidden="true">
<defs><clipPath id="${i}c"><rect x="2" y="2" width="356" height="272" rx="8"/></clipPath>
<linearGradient id="${i}g" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".42" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
<linearGradient id="${i}r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${i}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".1"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
<linearGradient id="${i}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
<linearGradient id="${i}e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#fff" stop-opacity=".16"/><stop offset=".7" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".45"/></linearGradient></defs>
<rect class="tt-shadow" x="6" y="10" width="350" height="268" rx="9"/>
<g class="tt-inner"><rect x="12" y="15" width="340" height="255" rx="6" fill="none" stroke="#fff" stroke-opacity=".16"/><g fill="#fff" fill-opacity=".1" stroke="#fff" stroke-opacity=".24"><circle cx="26" cy="28" r="11"/><circle cx="336" cy="28" r="11"/><circle cx="26" cy="250" r="11"/><circle cx="336" cy="250" r="11"/></g><path d="M300 62C318 90 330 120 333 150M60 240C90 236 110 236 128 230" fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="2"/><rect x="246" y="224" width="58" height="36" rx="2" fill="#fff" fill-opacity=".05" stroke="#fff" stroke-opacity=".13"/></g>
<rect class="tt-plinth" x="2" y="2" width="356" height="272" rx="8"/>
<image class="tt-tex" x="2" y="2" width="356" height="272" preserveAspectRatio="none" clip-path="url(#${i}c)"/>
<g class="tt-fx tt-fx-mat"><rect x="2" y="2" width="356" height="272" rx="8" fill="url(#${i}m)"/></g>
<g class="tt-fx tt-fx-laque" clip-path="url(#${i}c)"><rect x="2" y="2" width="356" height="272" fill="url(#${i}g)"/><path d="M40 2H118L46 274H-32z" fill="url(#${i}r)"/><path d="M150 2H172L100 274H78z" fill="url(#${i}r)" opacity=".55"/><rect x="3" y="3" width="354" height="270" rx="7" fill="none" stroke="#fff" stroke-opacity=".24"/></g>
<g class="tt-fx tt-fx-bois" clip-path="url(#${i}c)"><rect x="2" y="2" width="356" height="272" fill="url(#${i}s)"/><rect x="3" y="3" width="354" height="270" rx="7" fill="none" stroke="#ffeedd" stroke-opacity=".14"/></g>
<g class="tt-fx tt-fx-alu"><rect x="3.2" y="3.2" width="353.6" height="269.6" rx="6.8" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width=".8"/></g>
<g class="tt-fx tt-fx-acryl" clip-path="url(#${i}c)"><rect x="9" y="12" width="346" height="258" rx="6" fill="#fff" fill-opacity=".045" stroke="#fff" stroke-opacity=".12"/><path d="M60 2H130L58 274H-12z" fill="url(#${i}r)"/><path d="M176 2H190L118 274H104z" fill="url(#${i}r)" opacity=".6"/><rect x="6.5" y="6.5" width="347" height="263" rx="5" fill="none" stroke="#fff" stroke-opacity=".24"/><rect x="3" y="3" width="354" height="270" rx="7.2" fill="none" stroke="url(#${i}e)" stroke-width="2.4"/></g>
<rect class="tt-top" x="2" y="2" width="356" height="272" rx="8"/>
<rect class="tt-edge" x="2.5" y="2.5" width="355" height="271" rx="7.5"/>
<g class="tt-screw"><circle cx="8" cy="8" r="2.4"/><circle cx="352" cy="8" r="2.4"/><circle cx="8" cy="268" r="2.4"/><circle cx="352" cy="268" r="2.4"/></g>
<text class="tt-brand" x="16" y="16">TUNEAWAY</text><text class="tt-sub" x="72" y="15.6">DIRECT DRIVE TURNTABLE SYSTEM</text>
<circle class="tt-platter" cx="130" cy="140" r="113"/>
<circle class="tt-dots" cx="130" cy="140" r="111.2" stroke-width="1.7" stroke-dasharray=".9 2.98"/>
<circle class="tt-dots" cx="130" cy="140" r="108.3" stroke-width="1.5" stroke-dasharray=".85 2.9"/>
<circle class="tt-dots" cx="130" cy="140" r="105.8" stroke-width="1.2" stroke-dasharray=".8 2.8" opacity=".6"/>
<path class="tt-strobe" d="M83.9 238.8 A109 109 0 0 1 31.2 186.1"/>
<circle class="tt-rim" cx="130" cy="140" r="112.5"/>
<path class="tt-glint" d="M36 92 A106 106 0 0 1 112 35"/>
<g transform="translate(20 46)"><circle class="tt-knobring" r="12"/><circle class="tt-knob" r="9.5"/><path class="tt-knobmark" d="M0 -8.5V-4"/></g>
<text class="tt-lbl" x="20" y="67" text-anchor="middle">POWER</text>
<g transform="translate(33 229)"><circle class="tt-base" r="8"/><circle class="tt-ring" r="8"/><circle class="rg-led" r="3.4"/></g>
<rect class="tt-key" x="8" y="240" width="40" height="30" rx="2"/><rect class="tt-keytop" x="10" y="242" width="36" height="26" rx="1.5"/>
<text class="tt-keytxt" x="28" y="257.5" text-anchor="middle">START · STOP</text>
<g class="tt-k33"><rect class="tt-key" x="54" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="64" y="263.5" text-anchor="middle">33</text><circle class="tt-kled" cx="64" cy="250" r="1.6"/></g>
<g class="tt-k45"><rect class="tt-key" x="78" y="254" width="20" height="14" rx="1.5"/><text class="tt-keytxt" x="88" y="263.5" text-anchor="middle">45</text><circle class="tt-kled" cx="88" cy="250" r="1.6"/></g>
<g transform="translate(300 62)"><circle class="tt-base" r="27"/><circle class="tt-ring" r="27"/><circle class="tt-ring" r="20"/><circle class="tt-bear" r="10"/></g>
<g transform="translate(334 30)"><circle class="tt-knobring" r="7"/><circle class="tt-knob" r="5.5"/><path class="tt-knobmark" d="M0 -5V-2"/></g>
<text class="tt-lbl" x="334" y="44" text-anchor="middle">ANTI-SKATE</text>
<rect class="tt-rest" x="309" y="176" width="6" height="16" rx="1.5"/>
<g transform="translate(323 204) rotate(-30)"><rect class="tt-key" x="-2" y="-9" width="4" height="14" rx="1.5"/></g>
<g transform="translate(282 258)"><circle class="tt-base" r="6"/><circle class="tt-ring" r="6"/><circle class="tt-target" r="2.2"/></g>
<rect class="tt-slot" x="337" y="150" width="7" height="110" rx="3"/>${_y()}
<text class="tt-lbl" x="322" y="154" text-anchor="end">+8</text><text class="tt-lbl" x="322" y="207" text-anchor="end">0</text><text class="tt-lbl" x="322" y="260" text-anchor="end">−8</text>
<g transform="translate(340.5 205)"><rect class="tt-fader" x="-10" y="-6" width="20" height="12" rx="1.5"/><path class="tt-fadermark" d="M-8 0h16"/></g>
<circle class="tt-qled" cx="354" cy="205" r="1.6"/>
<text class="tt-lbl" x="340" y="271" text-anchor="middle">PITCH</text>
</svg>
<i class="rg-cast"></i><div class="rg-flip"><div class="rg-disc"><div class="rg-press"></div><div class="rg-fine"></div><div class="rg-grooves"></div><div class="rg-label"></div><i class="rg-spindle"></i></div></div>
<div class="rg-sheen"></div>
<svg class="rg-arm" viewBox="0 0 360 280" aria-hidden="true"><g class="rg-armg">
<path class="tt-armshadow" d="M304 66 L304 152 C304 184 296 192 296 210 C296 221 300 226 304 236"/>
<g class="rg-lift">
<g transform="translate(300 30)"><rect class="tt-weight" x="-8.5" y="-14" width="17" height="24" rx="2"/><path class="tt-ridge" d="M-8.5 -9h17M-8.5 -5h17M-8.5 -1h17M-8.5 3h17"/><rect class="tt-weight" x="-4" y="10" width="8" height="6" rx="1"/></g>
<path class="tt-tube" d="M300 44 L300 150 C300 182 292 190 292 208 C292 219 296 224 300 230"/>
<path class="tt-tubehi" d="M299 46 L299 150 C299 181 291 189 291 208"/>
<circle class="tt-pivot" cx="300" cy="62" r="6"/><circle class="tt-bear" cx="300" cy="62" r="2.2"/>
<g transform="translate(300 232) rotate(-14)"><path class="tt-shell" d="M-6 -9h12l1 17h-14z"/><rect class="tt-cart" x="-4" y="-3" width="8" height="9" rx="1"/><path class="tt-lift" d="M-7 -5 h-8"/></g>
</g>
</g></svg>`,uy(r,t);let a=r.querySelector(`.rg-flip`);a.addEventListener(`animationend`,()=>{a.classList.remove(`flipping`),r.classList.remove(`flipping`)});let o=r.querySelector(`.rg-label`);e&&e.cover?o.style.backgroundImage=`url("${e.cover}")`:(o.classList.add(`blank`),e&&o.appendChild(I(`span`,``,`Tuneaway`)));let s=(e,t,n)=>{let i=I(`button`,`tt-hit `+e);return i.type=`button`,i.setAttribute(`aria-label`,t),i.addEventListener(`click`,n),r.appendChild(i),i};return s(`ss`,k(`Démarrer / arrêter la lecture`),()=>{n.onStartStop?n.onStartStop():B(k(`Pose d'abord un disque : ouvre le Bac ou l'Atlas`))}),[33,45].forEach(e=>{s(`k`+e,k(`{0} tours`,{0:e}),()=>{hy(e),e===45&&!my&&(my=!0,B(k(`45 tours : le disque tourne plus vite à l'écran, le son ne change pas`)))}).setAttribute(`aria-pressed`,String(py===e))}),r}function yy(e={}){let t=I(`div`,`ttfinish`),n=I(`div`,`ttrows`);if(e.preview){let e=I(`div`,`ttprev`);e.setAttribute(`aria-hidden`,`true`),e.appendChild(vy(null,Pv(F))),t.appendChild(e)}t.appendChild(n);let r=t=>{if(F.ttColor=t.color,F.ttMat=t.mat,ke(),document.querySelectorAll(`.rega`).forEach(e=>uy(e,t)),o(),e.toast){let e=Dv.find(e=>e[0]===t.mat),n=Av(t.mat).find(e=>e[0]===t.color);B(k(`Finition : {0}, {1}`,{0:k(e[1]),1:k(n[1])}))}},i=(e,t,n,i)=>{let a=L(`ttth`+(i?` on`:``),null,()=>r(t));a.setAttribute(`aria-pressed`,String(i)),a.dataset.k=e;let o=I(`i`,`ttsw`);o.dataset.mat=t.mat,o.style.setProperty(`--c`,Kv(t));let s=ly(t);return s&&(o.style.backgroundImage=`url("${s}")`),a.append(o,I(`span`,``,k(n))),a},a=(e,t)=>{n.appendChild(I(`p`,`ttlab`,k(e)));let r=I(`div`,`ttthemes`);r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,k(e)),r.append(...t),n.appendChild(r)};function o(){let e=Pv(F),t=document.activeElement?.dataset?.k;n.textContent=``,a(j(`Matériau`),Dv.map(([t,n])=>i(`m:`+t,Nv(t===`bois`&&e.mat!==`bois`?`noyer`:e.color,t),n,t===e.mat))),a(j(`Couleur`),Av(e.mat).map(([t,n])=>i(`c:`+t,{color:t,mat:e.mat},n,t===e.color))),e.mat===`bois`&&n.appendChild(I(`p`,`ttnote`,k(`Le bois prend la couleur choisie comme une teinture ; « Noyer », c'est le bois naturel.`))),t&&n.querySelector(`[data-k="${t}"]`)?.focus()}return o(),t}function by(){let e=document.getElementById(`v-deck`);if(e&&e.scrollTop>0)try{e.scrollTo({top:0,behavior:`smooth`})}catch{e.scrollTop=0}let t=I(`div`,`sh-pad vyp ttsheet`),n=I(`div`);n.append(I(`div`,`kick`,k(`Finition de la platine`)),I(`h2`,`sh-h`,k(`Couleur et matériau`))),t.append(n,yy()),H(t,{clear:!0,closeButton:!0})}function xy(e){let t=I(`div`,`liner`),n=I(`div`,`ln-top`);n.appendChild(V(e,!0,`ln-cov`));let r=e.sc?Va.get(e.sc):null,i=I(`div`);i.append(I(`div`,`kick`,k(`Notes de pochette`)),I(`h2`,``,e.t),I(`p`,``,e.a+(e.y0||e.year?` · `+(e.y0||e.year):``))),n.appendChild(i),t.appendChild(n);let a=e=>{let n=I(`section`,`ln-b`);return n.appendChild(I(`h3`,``,e)),t.appendChild(n),n},o=a(k(`Histoire`)),s=I(`p`,``,k(`Recherche dans Wikipédia…`));o.appendChild(s);let c=a(k(`Pressage`)),l=I(`dl`,`ln-dl`);c.appendChild(l),l.append(I(`dt`,``,k(`Année`)),I(`dd`,``,String(e.y0||e.year||`—`)));let u=a(k(`Crédits`)),d=I(`p`,`muted`,k(`Recherche dans MusicBrainz… (1 requête par seconde : quelques secondes)`));u.appendChild(d);let f=a(k(`Sources`)),p=I(`div`,`ln-src`);return f.appendChild(p),r&&a(k(`La scène · {0}`,{0:r.nom})).appendChild(I(`p`,``,r.histoire.join(` `))),Wd(e,640).then(e=>{s.isConnected&&(e?(s.textContent=e.text,o.appendChild(Un(`src`,k(`Lire la suite sur Wikipédia`)+de(e.lang)+` ↗`,e.url)),p.appendChild(Un(`chip`,k(`Texte : Wikipédia · CC BY-SA`),e.url))):s.textContent=k(`Pas d'article Wikipédia trouvé pour ce disque.`))}).catch(()=>{s.textContent=k(`Wikipédia ne répond pas pour l'instant.`)}),Fd(e).then(e=>{if(!d.isConnected)return;if(!e||!e.mb){d.textContent=k(`Disque introuvable dans MusicBrainz.`);return}let t=(e,t)=>{t&&l.append(I(`dt`,``,e),I(`dd`,``,t))};if(e.mb.date&&(l.querySelector(`dd`).textContent=e.mb.date.slice(0,4)),t(k(`Label`),e.label),t(k(`Référence`),e.catno),t(k(`Pays`),e.country),t(k(`Format`),e.format),t(k(`Date`),e.date),e.credits&&e.credits.length){d.remove();let t=I(`dl`,`ln-cr`);e.credits.forEach(e=>t.append(I(`dt`,``,e.role.split(`, `).map(e=>k(e)).join(`, `)),I(`dd`,``,e.names.join(`, `)))),u.appendChild(t)}else d.textContent=k(`Pas de crédits détaillés pour ce pressage dans MusicBrainz.`);p.appendChild(Un(`chip`,k(`Crédits : MusicBrainz · CC0`),e.url||`https://musicbrainz.org/release-group/`+e.mb.rg))}).catch(()=>{d.textContent=k(`MusicBrainz ne répond pas pour l'instant. Réessaie dans un moment.`)}),e.url&&p.appendChild(Un(`chip`,(Fa(e)===`Deezer`?`Deezer`:`Apple Music`)+` ↗`,Xd(e.url))),H(t,{tall:!0,closeButton:!0}),t}var Sy={bac:[/^Bac (.+)$/,j(`Bac {0}`)],crate:[/^Bac · (.+)$/,j(`Playlist · {0}`)],far:[/^Ailleurs · (.+)$/,j(`Ailleurs · {0}`)],review:[/^Avis · (.+)$/,j(`Avis · {0}`)],day:[/^Disque du jour$/,j(`Disque du jour`)],side:[/^Mis de côté$/,j(`Mis de côté`)],heart:[/^Coup de cœur$/,j(`Coup de cœur`)],shop:[/^Scanné en magasin$/,j(`Scanné en magasin`)]};function Cy(e){if(e.lk)return k(e.lk,e.lv);let t=e.kind?Sy[e.kind]:void 0,n=t&&e.label?t[0].exec(e.label):null;return t&&n?k(t[1],{0:n[1]||``}):e.label||``}var wy=e=>e.tracks.some(e=>e.src),Ty=(e,t=e.side)=>e.sides[t]?e.sides[t].l:`A`;function Ey(e){let t=e.state;if(t===`loading`)return k(`Je sors le disque de sa pochette…`);if(t===`starting`)return k(`Le bras se pose…`);if(t===`ready`)return wy(e)?k(`Touche lecture : le disque tourne, le bras se pose, la musique part.`):e.msg;if(t===`end`&&e.ctx?.kind===`radio`||t===`flip`)return e.msg;if(t===`end`)return k(`Fin du disque. Touche lecture pour le réécouter.`);if(t===`paused`&&e.msg)return e.msg;if(t===`paused`&&e.pendingSeek!=null){let t=e.sides[e.side]||{idx:[]},n=Math.max(0,t.idx.indexOf(e.i))+1;return k(`Reprise · face {0}, piste {1}`,{0:Ty(e),1:n})+(e.pendingSeek>2?k(` à {0}`,{0:ir(e.pendingSeek)}):``)}return``}function Dy(e){let t=e.ctx;return t&&(t.lk||t.label)?Cy(t)+(e.al&&e.al.why&&t.kind!==`day`?` · `+e.al.why:``):e.al&&e.al.why?k(`Pourquoi ce disque : {0}`,{0:e.al.why}):``}function Oy(e,t){return k(t?`Écoute intégrale`:`Extrait 30 s`)}function ky(e,t,n){let r=e.sides[e.side];if(!r)return 0;let i=Math.max(0,Math.min(1,n?t/n:0));return(Math.max(0,r.idx.indexOf(e.i))+i)/Math.max(1,r.idx.length)}var Ay=null,$={};function jy(e){Ay=e,Mi(`load`,()=>Ly()),Mi(`state`,()=>Yy()),Mi(`track`,()=>{Gy(),Yy()}),Mi(`time`,()=>Xy()),Mi(`flip`,()=>{let e=$.deck,t=e?.querySelector(`.rg-flip`);e&&t&&([e,t].forEach(e=>e.classList.remove(`flipping`)),e.offsetWidth,[e,t].forEach(e=>e.classList.add(`flipping`)))}),ya.seen=()=>e.classList.contains(`on`),Mi(`error`,e=>B(e)),Mi(`advance`,e=>{Ki()||B(k(`Escale suivante : {0}`,{0:e.t}))}),Mi(`queue`,()=>{By(),Gy()}),S_(),Ie(e=>{e===`heart`&&Wy(),e===`vinyl`&&Ry()}),Ly()}function My(){Ly()}function Ny(e){let t=I(`header`,`vhead dk-head`),n=I(`div`);n.append(I(`div`,`kick`,e),I(`h1`,``,k(`Platine`)));let r=R(`ib dk-press`,z.vinyl,k(`Pressage du vinyle`),()=>Tv()),i=R(`ib dk-finish`,z.deck,k(`Finition de la platine`),()=>by()),a=R(`ib`,z.down,k(`Réduire`),()=>W.go(W.back||`atlas`)),o=I(`div`,`dk-acts`);return o.append(r,i,a),t.append(n,o),t}function Py(e){let t=L(`pill lbtn`,null);return t.innerHTML=yv+`<span>`+k(`Écouter en entier`)+`</span>`,t.setAttribute(`aria-haspopup`,`menu`),t.setAttribute(`aria-expanded`,`false`),t.addEventListener(`click`,()=>{let n=Ri();Sv(t,{a:n&&n.a||e.a,t:n?n.t:e.t,url:n?n.url:null},()=>{(G.state===`playing`||G.state===`starting`)&&ua()})}),t}function Fy(e){let t=I(`button`,`dk-sleeve`);t.type=`button`,t.setAttribute(`aria-label`,k(`Notes de pochette`)),t.append(V(e,!0),I(`i`,`sw`,`↑`));let n=null;return t.addEventListener(`pointerdown`,e=>{n=e.clientY}),t.addEventListener(`pointermove`,t=>{n!=null&&n-t.clientY>36&&(n=null,xy(e))}),t.addEventListener(`pointerup`,()=>{n!=null&&xy(e),n=null}),t.addEventListener(`pointercancel`,()=>{n=null}),t}var Iy=null;function Ly(){if(!Ay)return;xv(),Ay.textContent=``,$={},(G.al&&G.al.id)!==Iy&&(Iy=G.al&&G.al.id,Ay.scrollTop=0);let e=G.al;if(!e){Ay.appendChild(Ny(k(`Aucun disque`)));let e=I(`div`,`dk-stage idle`);e.appendChild(vy(null,Pv(F))),Ay.appendChild(e);let t=I(`div`,`deck-ways`);t.append(L(`pill cop`,k(`Découvrir des artistes`),()=>void y_({sc:`*`,dec:null})),L(`pill ghost`,k(`Ouvrir le Bac`),()=>W.go(`bac`)),L(`pill ghost`,k(`Ouvrir l'Atlas`),()=>W.go(`atlas`))),Ay.append(Gn({cls:`deck-empty`,title:k(`La platine attend un disque.`),text:k(`Sors-en un du bac, ou commence par celui du jour.`),action:t}),F1(`indeck`));return}let t=e.sc?Va.get(e.sc):null;Ay.style.setProperty(`--a`,t&&t.acc||`var(--cop)`),$.head=Ny(k(`Face {0}`,{0:Ty(G)})),Ay.appendChild($.head);let n=I(`div`,`dk-stage`);$.deck=vy(e,Pv(F),{onStartStop:()=>ua()}),n.appendChild($.deck),Ay.appendChild(n);let r=I(`div`,`dk-now`),i=I(`div`,`dk-meta`);$.h2=I(`h2`),$.by=I(`p`),i.append($.h2,$.by),zy();let a=I(`div`,`srcline`);a.appendChild(I(`span`,`badge`,Oy(e,Fi().full))),e.url&&a.appendChild(Un(`srclink`,(Fa(e)===`Deezer`?`Deezer`:`Apple Music`)+` ↗`,Xd(e.url))),i.append(a,Py(e)),r.append(Fy(e),i),Ay.appendChild(r),$.ctx=I(`p`,`dk-ctx`,``),Ay.appendChild($.ctx);let o=I(`div`,`dk-prog`),s=I(`div`,`tr`);$.bar=I(`i`),s.appendChild($.bar),s.addEventListener(`click`,e=>{let t=s.getBoundingClientRect();Ca(Math.max(0,Math.min(1,(e.clientX-t.left)/t.width)))});let c=I(`div`,`tm`);$.t1=I(`span`,``,`0:00`),$.t2=I(`span`,``,`0:30`),$.tt=I(`span`,`tt`,``),c.append($.t1,$.tt,$.t2),o.append(s,c),Ay.appendChild(o);let l=I(`div`,`dk-ctl`);$.pp=R(`pp`,z.play,k(`Lecture / pause`),()=>ua()),$.heart=R(`rb heart`,z.heart,k(`Coup de cœur`),()=>{let e=Ri();if(!G.al)return;let t=Je(G.al,e?{i:e.i,t:e.t}:null);$.heart.classList.remove(`pop`),$.heart.offsetWidth,t&&$.heart.classList.add(`pop`);try{t&&navigator.vibrate&&navigator.vibrate(10)}catch{}B(t?k(`Coup de cœur{0}`,{0:e?` · `+e.t:``}):k(`Retiré de tes coups de cœur`)),Wy()}),l.append($.heart,R(`rb`,z.prev,k(`Piste précédente`),()=>ma()),$.pp,R(`rb`,z.next,k(`Piste suivante`),()=>pa()),eg(()=>G.al,`rb`)),Ay.appendChild(l),$.nextUp=I(`div`,`dk-nextup`),Ay.appendChild($.nextUp),By(),$.msg=I(`p`,`dk-msg`,``),Ay.appendChild($.msg),$.sides=I(`div`,`seg sides`),Ay.appendChild($.sides),$.list=I(`ol`,`tracks`),Ay.appendChild($.list),Ay.appendChild(I(`p`,`fine`,G.sides.length>1?k(`Faces estimées d'après la durée des pistes (le découpage réel du vinyle peut différer).`):``));let u=I(`div`,`dk-foot`),d=L(`tog`+(F.crackle?` on`:``),k(`Craquement`),()=>{F.crackle=!F.crackle,ke(),Wi(F.crackle),d.classList.toggle(`on`,F.crackle)});u.append(d,L(`tog`,k(`Notes de pochette`),()=>xy(e)),L(`tog`,k(`Playlist`),()=>tg(e)),L(`tog`,k(`Shop`),()=>W.shop(e)),L(`tog`,k(`Mon avis`),()=>Kh())),Ay.appendChild(u);let f=I(`div`,`dk-foot dk-mine`);$.own=L(`tog`,``,()=>B(kt(e)?k(`Ajouté à tes vinyles`):k(`Retiré de tes vinyles`))),$.want=L(`tog`,``,()=>B(At(e)?k(`Ajouté à ta wishlist vinyle`):k(`Retiré de ta wishlist`))),f.append($.own,$.want),Ay.appendChild(f),Ry(),Uy(),Gy(),Yy(),Xy()}function Ry(){let e=Dt(G.al),t=Ot(G.al);$.own&&$.want&&($.own.textContent=k(e?`✓ Je l'ai en vinyle`:`Je l'ai en vinyle`),$.want.textContent=k(t?`★ Dans ta wishlist`:`Wishlist vinyle`),[[$.own,e],[$.want,t]].forEach(([e,t])=>{e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,String(t))}))}function zy(){let e=G.al,t=Ki()?Ri():null,n=e&&(e.y0||e.year);e&&$.h2&&$.by&&($.h2.textContent=t?t.t:e.t,$.by.textContent=e.a+(t?` · `+e.t:``)+(n?` · `+n:``),$.ctx&&($.ctx.textContent=Dy(G)))}function By(){if(!$.nextUp)return;if(zy(),$.nextUp.textContent=``,G.queue.length){let e=G.queue[0],t=e.sc?Va.get(e.sc):null,n=G.ctx?.kind===`vol`,r=L(`pill ghost dk-skip`,null,()=>_a());r.append(I(`span`,``,n?k(`Passer à l'escale suivante · {0}`,{0:t?t.lieu.split(` · `)[0]:e.t}):Ki()?k(`Artiste suivant · {0}`,{0:e.a}):k(`Disque suivant · {0}`,{0:e.t})),I(`i`,``,`→`)),$.nextUp.appendChild(r)}let e=h_(G.al),t=I(`div`,`dk-radio`),n=Ki();if(n&&G.al){let e=G.al.a,t=I(`div`,`dk-radio`),n=L(`tog`,null,()=>W.artist(e)),r=L(`tog`,null,()=>x_());n.append(I(`span`,``,k(`Plus de {0}`,{0:e}))),r.append(I(`span`,``,k(`Tout l'album`))),t.append(n,r),$.nextUp.appendChild(t)}let r=L(`tog`+(n?` on`:``),null,()=>{Ki()?b_():y_(e||{sc:`*`,dec:null},G.al)});r.innerHTML=z.compass,r.append(I(`span`,``,k(`Découverte`))),r.setAttribute(`aria-pressed`,String(n));let i=L(`tog`,null,()=>w_(()=>Vy()));i.innerHTML=z.moon,$.sleep=I(`span`),i.appendChild($.sleep),Vy(),t.append(r,i),$.nextUp.appendChild(t)}function Vy(){if(!$.sleep)return;let e=C_(),t=e?k(`Encore {0} min`,{0:e}):k(`Minuteur`);$.sleep.textContent!==t&&($.sleep.textContent=t,$.sleep.parentElement.classList.toggle(`on`,!!e))}var Hy=()=>{let e=I(`u`,`eq`);return e.append(I(`i`),I(`i`),I(`i`)),e};function Uy(){if(!$.list||!$.sides)return;$.sides.textContent=``,G.sides.forEach((e,t)=>{let n=L(t===G.side?`on`:``,k(`Face {0}`,{0:e.l}),()=>{t!==G.side&&(G.state===`ready`?(G.side=t,G.i=e.idx[0],Uy(),Yy()):Sa(t))});$.sides.appendChild(n)}),$.sides.hidden=G.sides.length<2,$.list.textContent=``;let e=G.sides[G.side];e?e.idx.forEach((t,n)=>{let r=G.tracks[t],i=I(`li`,`trk`+(r.src?``:` off`)+(t===G.i?` cur`:``));i.dataset.i=String(t),i.append(I(`i`,``,e.l+(n+1)),I(`b`,``,r.t),I(`span`,``,r.ms?ir(r.ms/1e3):``),Hy()),r.src&&i.addEventListener(`click`,()=>da(t)),$.list.appendChild(i)}):G.tracks.length||$.list.appendChild(I(`li`,`empty sm`,G.state===`loading`?k(`Je sors la liste des pistes…`):G.msg||``))}function Wy(){if(!$.heart||!G.al)return;let e=Ri(),t=qe(G.al,e?{i:e.i,t:e.t}:null);$.heart.classList.toggle(`on`,t),$.heart.setAttribute(`aria-pressed`,String(t)),$.heart.setAttribute(`aria-label`,k(t?`Retirer des coups de cœur`:`Coup de cœur`))}function Gy(){if(Wy(),zy(),!$.list)return;$.list.querySelectorAll(`.trk`).forEach(e=>e.classList.toggle(`cur`,+(e.dataset.i||-1)===G.i));let e=Ri(),t=G.sides[G.side];$.tt&&($.tt.textContent=e?(t?t.l+(t.idx.indexOf(e.i)+1)+` · `:``)+e.t:``),$.head&&($.head.querySelector(`.kick`).textContent=k(`Face {0}`,{0:t?t.l:`A`})+(Ki()?` · `+k(`Découverte`):G.queue.length?` · `+ie(G.queue.length,`{n} escale ensuite`,`{n} escales ensuite`):``)),$.sides&&t&&!$.sides.querySelector(`.on`)?.textContent?.endsWith(t.l)&&Uy()}var Ky,qy=null;function Jy(e,t){t===`starting`?qy!==e&&(qy=e,e.classList.add(`cue-up`),clearTimeout(Ky),Ky=setTimeout(()=>e.classList.remove(`cue-up`),Oi)):(clearTimeout(Ky),qy=null,e.classList.toggle(`cue-up`,t===`flip`))}function Yy(){if(!Ay)return;let e=G.state,t=$.deck;document.body.classList.toggle(`playing`,e===`playing`),t&&$.pp&&$.msg&&(Jy(t,e),t.classList.toggle(`spin`,e===`playing`||e===`starting`),t.classList.toggle(`armdown`,e===`playing`||e===`paused`||e===`starting`),$.pp.innerHTML=e===`playing`||e===`starting`||e===`flip`?z.pause:z.play,$.pp.classList.toggle(`resume`,e===`paused`&&G.pendingSeek!=null||e===`ready`&&wy(G)),$.msg.textContent=Ey(G),$.ctx&&($.ctx.textContent=Dy(G)),Xy())}function Xy(){if(Vy(),!$.bar||!$.t1||!$.t2)return;let{t:e,d:t}=Ta(),n=Math.max(0,Math.min(1,t?e/t:0));if($.bar.style.width=(n*100).toFixed(2)+`%`,$.t1.textContent=ir(e),$.t2.textContent=ir(t||30),!G.sides[G.side]||!$.deck)return;let r=G.state===`playing`||G.state===`paused`||G.state===`starting`;$.deck.style.setProperty(`--arm`,fy(r,G.state===`starting`?0:ky(G,e,t))+`deg`)}var Zy=e=>_r(e),Qy=2600,$y=5.5,e2=5.5,t2=e=>new Promise(t=>setTimeout(t,e)),n2=Cf+`/functions/v1/clever-api`,r2=n2?n2+`?p=`:``;async function i2(e,t){if(!r2)return null;try{let n=t&&t.pass?await fetch(r2+encodeURIComponent(e),{method:t.method||`GET`,headers:{"x-dgs":t.pass}}):await fetch(r2+encodeURIComponent(e));return n.headers.get(`x-phono-relay`)?n:null}catch{return null}}var a2=0,o2=Promise.resolve();function s2(e,t){let n=async()=>{let n=Math.max(0,a2+Qy-Date.now());n&&await t2(n),a2=Date.now();let r=`https://api.discogs.com/`+e,i=await i2(e,t);if(!i&&t&&t.pass)throw Error(`discogs relay`);if(!i)try{i=await fetch(r)}catch{i=null}if(i){if(!i.ok)throw Error(`discogs `+i.status);if(i.status===204)return{};let e=await i.text();return e?JSON.parse(e):{}}let a=await Zy(r);if(!a||!a.meta||(a.meta.status||0)>=400)throw Error(`discogs `+(a&&a.meta&&a.meta.status));return a.data},r=o2.then(n,n);return o2=r.catch(()=>{}),r}var c2=(e,t)=>{try{let n=JSON.parse(localStorage.getItem(e)||`null`);if(n&&Date.now()-n.at<t*36e5)return n.v}catch{}},l2=(e,t)=>{try{localStorage.setItem(e,JSON.stringify({at:Date.now(),v:t}))}catch{}};async function u2(e){let t=`ph17dv:`+e,n=c2(t,$y);if(n)return n;let r=await s2(`masters/${e}/versions?per_page=100&sort=released&sort_order=asc`),i=(r&&r.versions||[]).filter(e=>/vinyl|lp/i.test((e.major_formats||[]).join(` `)+` `+(e.format||``))).map(e=>({id:e.id,y:+String(e.released||``).slice(0,4)||null,c:e.country||``,label:e.label||``,catno:e.catno||``,fmt:e.format||``,t:e.title||``}));return l2(t,i),i}var d2=e=>c2(`ph17dp:`+e,e2),f2=e=>c2(`ph17dr:`+e,$y);async function p2(e){let t=`ph17dp:`+e,n=c2(t,e2);if(n!==void 0)return n;let r=await s2(`marketplace/stats/${e}?curr_abbr=EUR`),i=r&&!r.blocked_from_sale?{low:r.lowest_price&&r.lowest_price.value!=null?+r.lowest_price.value:null,cur:r.lowest_price&&r.lowest_price.currency||`EUR`,n:r.num_for_sale||0}:{low:null,n:0,blocked:!!(r&&r.blocked_from_sale)};return l2(t,i),i}function m2(e){let t=(e.formats||[]).map(e=>[e.name,...e.descriptions||[],e.text||``].join(` `)).join(` `),n=String(e.notes||``),r=t+` `+n,i=[],a=(e,t)=>{e&&!i.includes(t)&&i.push(t)},o=/\b(1[4-9]0|2[0-2]0)\s*(?:g\b|gr\b|gram)/i.exec(t);return a(!!o,o?o[1]+` g`:``),a(/gatefold/i.test(t),j(`Gatefold`)),a(/picture disc/i.test(t),j(`Picture disc`)),a(/\b(red|blue|green|yellow|white|clear|transparent|translucent|marbled|splatter|colou?red|orange|purple|pink|gold|silver|smoke|swirl)\b/i.test(t)&&!/picture disc/i.test(t),j(`Couleur`)),a(/japan/i.test(e.country||``),j(`Japon`)),a(/\bobi\b/i.test(r),j(`OBI`)),a(/half[- ]speed/i.test(r),j(`Half-speed`)),a(/\bmono\b/i.test(t),j(`Mono`)),a(/remaster/i.test(t),j(`Remasterisé`)),a(/limited/i.test(t),j(`Édition limitée`)),a(/numbered/i.test(t),j(`Numérotée`)),a(/unofficial/i.test(t),j(`Non officielle`)),i.filter(Boolean)}var h2=!1,g2=null;function _2(e){g2=e,e&&(h2=!1)}async function v2(e,t){let n=encodeURIComponent,r=String(t.catno||``).split(`,`)[0].trim(),i=[t.t?`release_title=${n(t.t)}`:``,t.label?`label=${n(t.label)}`:``,t.y?`year=${t.y}`:``].filter(Boolean),a=[r&&!/^none$/i.test(r)?`catno=${n(r)}`:``,i.length>1?i.join(`&`):``].filter(Boolean),o;for(let t of a){let n=await s2(`database/search?type=release&${t}&per_page=100`);if(o=(n&&n.results||[]).find(t=>t.id===e),o)break}if(!o)throw Error(`discogs 401`);let s=o.community||{};return{id:e,title:b2(o.title||``).t,y:+String(o.year||``).slice(0,4)||null,country:o.country||``,labels:[...new Set((o.label||[]).map(e=>String(e).replace(/\s*\(\d+\)$/,``)).filter(Boolean))].slice(0,3),catnos:o.catno&&o.catno!==`none`?[String(o.catno)]:[],formats:(o.formats||[]).map(e=>[e.qty&&+e.qty>1?e.qty+` × `+e.name:e.name,(e.descriptions||[]).join(`, `),e.text||``].filter(Boolean).join(` · `)),tags:m2({formats:o.formats||[],country:o.country||``}),have:+s.have||0,want:+s.want||0,rating:null,votes:0,barcodes:[...new Set((o.barcode||[]).filter(e=>/^\d[\d ]{6,}\d$/.test(String(e).trim())).map(e=>String(e).replace(/\D/g,``)))],master:o.master_id||null}}async function y2(e,t){let n=`ph17dr:`+e,r=c2(n,$y);if(r)return r;let i;if(h2&&t&&!g2){let r=await v2(e,t);return l2(n,r),r}try{i=await s2(`releases/${e}`,g2?{pass:g2}:void 0)}catch(r){if(!t||!/401|relay/.test(String(r.message)))throw r;g2||(h2=!0);let i=await v2(e,t);return l2(n,i),i}let a=i&&i.community||{},o={id:e,title:i.title||``,y:+String(i.released||i.year||``).slice(0,4)||null,country:i.country||``,labels:[...new Set((i.labels||[]).map(e=>String(e.name||``).replace(/\s*\(\d+\)$/,``)).filter(Boolean))],catnos:[...new Set((i.labels||[]).map(e=>String(e.catno||``)).filter(e=>e&&e!==`none`))],formats:(i.formats||[]).map(e=>[e.qty&&+e.qty>1?e.qty+` × `+e.name:e.name,(e.descriptions||[]).join(`, `),e.text||``].filter(Boolean).join(` · `)),tags:m2(i),have:+a.have||0,want:+a.want||0,rating:a.rating&&a.rating.count?Math.round(a.rating.average*100)/100:null,votes:a.rating&&+a.rating.count||0,barcodes:[...new Set((i.identifiers||[]).filter(e=>/barcode/i.test(e.type||``)).map(e=>String(e.value||``).replace(/\D/g,``)).filter(Boolean))],master:i.master_id||null};return l2(n,o),o}function b2(e){let t=e=>e.replace(/\s*\(\d+\)/g,``).replace(/\*+/g,``).trim(),n=String(e||``).indexOf(` - `);return n<0?{a:``,t:t(e)}:{a:t(e.slice(0,n)),t:t(e.slice(n+3))}}async function x2(e){let t=`ph17db:`+e,n=c2(t,$y);if(n)return n;let r=await s2(`database/search?barcode=${encodeURIComponent(e)}&type=release&per_page=25`),i=(r&&r.results||[]).map(e=>{let{a:t,t:n}=b2(e.title||``),r=e.format||[];return{id:e.id,a:t,t:n,y:+String(e.year||``).slice(0,4)||null,c:e.country||``,labels:[...new Set(e.label||[])].slice(0,3),catno:e.catno||``,formats:r,master:e.master_id||null,thumb:e.cover_image&&!/spacer\.gif/.test(e.cover_image)?e.cover_image:e.thumb||null,vinyl:r.some(e=>/vinyl|lp/i.test(e))}}).sort((e,t)=>Number(t.vinyl)-Number(e.vinyl));return l2(t,i),i}var S2=e=>u(e).replace(/^the(?=.)/,``),C2=e=>P({a:``,t:e});function w2(e,t,n){let r=b2(n);return!r.a||!r.t?!1:S2(r.a)===S2(e)&&C2(r.t)===C2(t)}async function T2(e,t){let n=`ph17ds:`+S2(e)+`|`+C2(t),r=c2(n,$y);if(r)return r;let i=encodeURIComponent,a=null,o=[];for(let n of[`type=master&artist=${i(e)}&release_title=${i(t)}`,`type=master&q=${i(e+` `+t)}`]){let r=await s2(`database/search?${n}&per_page=15`),i=(r&&r.results||[]).find(n=>w2(e,t,n.title||``));if(i){a=i.id;break}}if(a)o=await u2(a);else{let n=await s2(`database/search?type=release&format=Vinyl&artist=${i(e)}&release_title=${i(t)}&per_page=50`),r=(n&&n.results||[]).filter(n=>w2(e,t,n.title||``)),s=r.find(e=>e.master_id);s?(a=s.master_id,o=await u2(s.master_id)):o=r.map(e=>({id:e.id,y:+String(e.year||``).slice(0,4)||null,c:e.country||``,label:(e.label||[])[0]||``,catno:e.catno||``,fmt:(e.format||[]).join(`, `),t:b2(e.title||``).t}))}let s={master:a,list:o};return l2(n,s),s}var E2=e=>`https://www.discogs.com/sell/release/`+e,D2=/limited|numbered|colou?red|picture disc|deluxe|box set|splatter|marbled|clear|transparent|translucent|special edition|anniversary/i,O2=/reissue|repress|remaster|re-?release|unofficial/i;function k2(e){let t=Math.min(...e.map(e=>e.y||9999));return e.map(e=>{let n=e.fmt+` `+e.t,r=/\blive\b/i.test(n)?`live`:D2.test(n)?`coll`:O2.test(n)?`reis`:e.y&&t<9999&&e.y<=t+2?`orig`:`reis`;return{...e,cat:r,jp:/japan/i.test(e.c),unoff:/unofficial/i.test(n)}})}var A2=[[`orig`,j(`Originaux`),j(`Pressages d'époque`)],[`reis`,j(`Rééditions`),j(`Rééditions et remasters`)],[`coll`,j(`Collector & couleur`),j(`Éditions limitées, couleur, picture disc`)],[`live`,j(`Live`),j(`Éditions live`)]],j2=e=>encodeURIComponent(e),M2=[[`Discogs`,e=>`https://www.discogs.com/search/?q=${j2(e)}&type=release&format_exact=Vinyl`],[`Fnac`,e=>`https://www.fnac.com/SearchResult/ResultList.aspx?Search=${j2(e+` vinyle`)}`],[`Cultura`,e=>`https://www.cultura.com/search/results?search_query=${j2(e+` vinyle`)}`],[`E.Leclerc`,e=>`https://www.e.leclerc/recherche?q=${j2(e+` vinyle`)}`],[`leboncoin`,e=>`https://www.leboncoin.fr/recherche?text=${j2(e+` vinyle`)}`],[`Vinted`,e=>`https://www.vinted.fr/catalog?search_text=${j2(e+` vinyle`)}`],[`eBay`,e=>`https://www.ebay.fr/sch/i.html?_nkw=${j2(e+` vinyle`)}`],[`iMusic`,e=>`https://www.google.com/search?q=${j2(`site:imusic.fr `+e+` vinyle`)}`],[j(`Disquaires proches`),()=>`https://www.google.com/maps/search/${j2(`disquaire vinyle`)}`]],N2={Discogs:`occasion`,Fnac:`neuf`,Cultura:`neuf`,"E.Leclerc":`neuf`,leboncoin:`occasion`,Vinted:`occasion`,eBay:`occasion`,iMusic:`neuf`,Amazon:`neuf`,"Disquaires proches":`local`},P2={Discogs:j(`neuf & occasion · toutes les annonces`),leboncoin:j(`occasion · annonces`),Vinted:j(`occasion · annonces`),eBay:j(`neuf & occasion · toutes les annonces`),"Disquaires proches":j(`carte autour de toi`)},F2=e=>String(e||``).replace(/\D/g,``);function I2(e){let t=F2(e);if(![8,12,13].includes(t.length))return!1;let n=t.slice(0,-1).split(``).map(Number),r=+t[t.length-1];return(10-n.reverse().reduce((e,t,n)=>e+t*(n%2==0?3:1),0)%10)%10===r}async function L2(e,t,n){let r=null,i,a=!1,o=()=>{a=!0,clearTimeout(i),r&&r.getTracks().forEach(e=>e.stop()),r=null;try{e.srcObject=null}catch{}};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return n(`unsupported`),{stop:o};try{r=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:`environment`},width:{ideal:1280},height:{ideal:720}}})}catch(e){return n(e?.name===`NotAllowedError`?`denied`:`failed`),{stop:o}}if(a)return o(),{stop:o};e.setAttribute(`playsinline`,``),e.muted=!0,e.srcObject=r;try{await e.play()}catch{}let s;try{s=(await y(async()=>{let{Z:e}=await import(`./zxing-lite-CHb2rY0X.js`);return{Z:e}},[],import.meta.url)).Z}catch{return o(),n(`failed`),{stop:o}}let c=new Map;c.set(s.DecodeHintType.POSSIBLE_FORMATS,[s.BarcodeFormat.EAN_13,s.BarcodeFormat.EAN_8,s.BarcodeFormat.UPC_A,s.BarcodeFormat.UPC_E]),c.set(s.DecodeHintType.TRY_HARDER,!0);let l=new s.MultiFormatOneDReader(c),u=document.createElement(`canvas`),d=u.getContext(`2d`,{willReadFrequently:!0}),f=()=>{if(a||!d)return;let n=e.videoWidth,r=e.videoHeight;if(n&&r){let i=n*.9,a=r*.45,f=(n-i)/2,p=(r-a)/2,m=Math.min(1,960/i);u.width=Math.round(i*m),u.height=Math.round(a*m),d.drawImage(e,f,p,i,a,0,0,u.width,u.height);let h=d.getImageData(0,0,u.width,u.height).data,g=new Uint8ClampedArray(u.width*u.height);for(let e=0,t=0;t<g.length;e+=4,t++)g[t]=(h[e]*299+h[e+1]*587+h[e+2]*114)/1e3;try{let e=l.decode(new s.BinaryBitmap(new s.HybridBinarizer(new s.RGBLuminanceSource(g,u.width,u.height))),c),n=F2(e.getText());if(I2(n)||e.getBarcodeFormat()===s.BarcodeFormat.UPC_E){o(),t(n);return}}catch{}l.reset()}i=setTimeout(f,140)};return f(),{stop:o}}function R2(e,t,n=Date.now()){let r=e.last||null,i=t.low!=null&&t.n>0,a=i&&e.target!=null&&t.low<=e.target,o={low:i?t.low:null,n:i?t.n:0,at:n,under:a},s=null;return a&&!(r&&r.under)?s={kind:`price`,low:t.low,at:n,seen:!1}:e.restock&&i&&r&&r.n===0&&(s={kind:`restock`,low:t.low,at:n,seen:!1}),{last:o,hit:s}}var z2=()=>Et().filter(e=>e.hit&&!e.hit.seen);function B2(){Et().forEach(e=>{e.hit&&!e.hit.seen&&It(e,{hit:{...e.hit,seen:!0}},!0)})}var V2=null;function H2(e=!1){return V2||(V2=(async()=>{let t=[],n=Date.now();for(let r of Et().slice()){let i=bt(r);if(!i||!e&&r.last&&n-r.last.at<198e5)continue;let a;try{a=await p2(i.id)}catch{continue}let o=R2(r,a,Date.now());It(r,o.hit?{last:o.last,hit:o.hit}:{last:o.last},!0),o.hit&&t.push(o.hit)}return t})().finally(()=>{V2=null}),V2)}function U2(){return Tt().map(e=>{let t=bt(e);return{al:e,ed:t,p:t?d2(t.id):void 0,r:t?f2(t.id):void 0}})}var W2=e=>!!e&&e.low!=null&&e.n>0;function G2(e){let t=e.filter(e=>e.ed),n=t.filter(e=>W2(e.p));return{total:Math.round(n.reduce((e,t)=>e+t.p.low,0)*100)/100,count:e.length,onSale:n.length,notOnSale:t.filter(e=>e.p&&!W2(e.p)).length,unknown:t.filter(e=>!e.p).length,noEdition:e.length-t.length,topPrice:n.slice().sort((e,t)=>t.p.low-e.p.low).slice(0,3),topWanted:t.filter(e=>e.r&&e.r.want>0).sort((e,t)=>t.r.want-e.r.want||t.r.want/Math.max(1,t.r.have)-e.r.want/Math.max(1,e.r.have)).slice(0,3)}}var K2=e=>e.filter(e=>e.ed&&(!e.p||!e.r));async function q2(e,t=()=>!0){let n=K2(U2()),r=0;for(let i of n){if(!t())break;try{i.p||await p2(i.ed.id),i.r||await y2(i.ed.id,{catno:i.ed.catno,label:i.ed.label,y:i.ed.y})}catch{}e(++r,n.length)}return r}var J2=`ph17auth:discogs`,Y2=`ph17auth:dgsn`,X2=15,Z2=`ph17auth:dgsk`,Q2=e=>{try{return JSON.parse(localStorage.getItem(e)||`null`)}catch{return null}},$2=Q2(J2);_2($2?$2.pass:null);var e4=new Set,t4=()=>e4.forEach(e=>{try{e()}catch{}});function n4(e){$2=e;try{e?localStorage.setItem(J2,JSON.stringify(e)):localStorage.removeItem(J2)}catch{}_2(e?e.pass:null),t4()}var r4=()=>!1;function i4(){let e=Q2(J2);return(e&&e.pass)!==($2&&$2.pass)&&($2=e,_2(e?e.pass:null)),$2}var a4=e=>(e4.add(e),()=>e4.delete(e));function o4(){let e=Q2(Y2);return!!e&&Date.now()-e.at<X2*6e4}function s4(e=location.origin+location.pathname){let t=new Uint8Array(24);crypto.getRandomValues(t);let n=Array.from(t,e=>`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`[e&63]).join(``);try{localStorage.setItem(Y2,JSON.stringify({n,at:Date.now()}))}catch{}return n2+`/oauth/start?n=`+n+`&back=`+encodeURIComponent(e)}async function c4(){let e=Q2(Y2);if(!e||!n2)return!1;if(Date.now()-e.at>X2*6e4)return localStorage.removeItem(Y2),!1;try{let t=await fetch(n2+`/oauth/claim?n=`+encodeURIComponent(e.n));if(!t.ok)return!1;let n=await t.json();return!n.pass||!n.user?!1:(localStorage.removeItem(Y2),n4({pass:n.pass,user:n.user,at:Date.now()}),!0)}catch{return!1}}function l4(){try{localStorage.removeItem(Y2)}catch{}t4()}function u4(){n4(null);try{localStorage.removeItem(Z2)}catch{}}var d4=()=>{let e=i4();return!!e&&e.auto!==!1};function f4(e){let t=i4();t&&n4({...t,auto:e})}var p4=()=>{let e=Q2(Z2);return e&&Array.isArray(e.c)&&Array.isArray(e.w)?e:null},m4=e=>{try{localStorage.setItem(Z2,JSON.stringify(e))}catch{}};function h4(e,t,n,r={c:[],w:[]},i=20){let a=new Set([...n.c,...r.c]),o=new Set([...n.w,...r.w]),s=[],c=[];e.forEach(e=>{let t=bt(e);t&&!a.has(t.id)&&!s.includes(t.id)&&s.push(t.id)}),t.forEach(e=>{let t=bt(e);!t||o.has(t.id)||a.has(t.id)||s.includes(t.id)||c.includes(t.id)||c.push(t.id)});let l=s.slice(0,i);return{c:l,w:c.slice(0,Math.max(0,i-l.length))}}var g4=!1;async function _4(e,t,n){let r=encodeURIComponent(e.user),i=0,a=0;try{for(let a of t.c){let t=await s2(`users/${r}/collection/releases/${a}`,{pass:e.pass}).catch(()=>null);t&&Array.isArray(t.releases)&&t.releases.length||(await s2(`users/${r}/collection/folders/1/releases/${a}`,{method:`POST`,pass:e.pass}),i++),n.c.push(a)}for(let i of t.w)await s2(`users/${r}/wants/${i}`,{method:`PUT`,pass:e.pass}),n.w.push(i),a++}catch{}return m4(n),{c:i,w:a}}async function v4(){let e=i4(),t=p4();if(!e||e.auto===!1||!t||g4)return{c:0,w:0};let n=h4(Tt(),Et(),t);if(!n.c.length&&!n.w.length)return{c:0,w:0};g4=!0;try{return await _4(e,n,t)}finally{g4=!1}}var y4=(e=Date.now())=>{let t=i4();return!!t&&e-(t.sync||0)>216e5},b4=e=>String(e||``).replace(/\s*\(\d+\)$/,``).replace(/\*+$/,``).trim();function x4(e){let t=e||[];return t.map((e,n)=>b4(e.name)+(n<t.length-1?e.join&&e.join!==`,`?` `+e.join+` `:`, `:``)).join(``).trim()}function S4(e){let t=e.basic_information||{};if(!t.id||!t.title)return null;let n=x4(t.artists);if(!n)return null;let r=+t.year||null,i=(t.labels||[])[0]||{},a=[t.cover_image,t.thumb].find(e=>typeof e==`string`&&/^https:/.test(e)&&!/spacer\.gif/.test(e))||null,o={id:t.id,y:r,c:``,label:b4(i.name||``),catno:i.catno&&i.catno!==`none`?String(i.catno):``,fmt:(t.formats||[]).map(e=>[e.name,...e.descriptions||[]].filter(Boolean).join(`, `)).join(` + `),tags:[]},s=Date.parse(e.date_added||``)||Date.now();return{id:`dg`+t.id,t:String(t.title),a:n,cover:a,year:r,y0:r,url:null,src:`discogs`,genre:(t.genres||[])[0]||null,sc:null,ed:o,at:s,target:null}}async function C4(e,t,n){let r=[];for(let i=1,a=1;i<=a&&i<=50;i++){let o=await s2(`${e}?per_page=100&page=${i}&sort=added&sort_order=desc`,{pass:$2.pass});r.push(...o&&o[t]||[]),a=o&&o.pagination&&+o.pagination.pages||1,n&&n(r.length)}return r}async function w4(e){let t=i4();if(!t)throw Error(`discogs link`);let n=encodeURIComponent(t.user),r=await C4(`users/${n}/collection/folders/0/releases`,`releases`,e),i=await C4(`users/${n}/wants`,`wants`,t=>e&&e(r.length+t)),a=e=>+((e.basic_information||{}).id||e.id)||0,o={c:r.map(a).filter(Boolean),w:i.map(a).filter(Boolean)},s=p4(),c=s?{c:[...s.c],w:[...s.w]}:{c:[],w:[]},l=e=>{let t=new Set(e);return e=>!s||!t.has(a(e))},u=r.filter(l(c.c)).map(S4).filter(Boolean),d=i.filter(l(c.w)).map(S4).filter(Boolean);c.c=[...new Set([...c.c,...o.c])],c.w=[...new Set([...c.w,...o.w])],m4(c);let f=Ft(u,d),p={c:0,w:0};if(t.auto!==!1&&!g4){g4=!0;try{p=await _4(t,h4(Tt(),Et(),c,o),c)}finally{g4=!1}}return n4({...i4()||t,sync:Date.now()}),{...f,seen:r.length+i.length,sentC:p.c,sentW:p.w}}async function T4(e,t){let n=i4();if(!n)throw Error(`discogs link`);let r=p4();r&&((e===`want`?r.w:r.c).push(t),m4(r));let i=encodeURIComponent(n.user);if(e===`want`)return await s2(`users/${i}/wants/${t}`,{method:`PUT`,pass:n.pass}),`added`;let a=await s2(`users/${i}/collection/releases/${t}`,{pass:n.pass}).catch(()=>null);return a&&Array.isArray(a.releases)&&a.releases.length?`already`:(await s2(`users/${i}/collection/folders/1/releases/${t}`,{method:`POST`,pass:n.pass}),`added`)}var E4=typeof location<`u`&&new URLSearchParams(location.search).has(`mock`),D4=wi,O4=[[`compare`,j(`Comparer`)],[`scan`,j(`Scanner`)],[`wish`,j(`Wishlist`)],[`coll`,j(`Collection`)]],k4=e=>k((A2.find(t=>t[0]===e)||[``,``])[1]),A4=`Data provided by Discogs`,j4=(e,t=!0)=>Un(`dgsattr`,A4+(t?`.`:``),e),M4=(e,t,n)=>{let r=t.lastIndexOf(A4);return e.append(document.createTextNode(r>=0?t.slice(0,r):t+` `),j4(n,r<0||t.slice(r+24).startsWith(`.`))),e},N4=null,P4=null,F4=6e3;function I4(e){N4=e,Ie(e=>{e===`vinyl`&&W.view()===`shop`&&!P4&&q4()}),setTimeout(()=>L4(!1),F4),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&L4(!1)}),z4()}async function L4(e){let t=[];try{t=await H2(e)}catch{t=[]}if(z4(),t.length){let e=z2()[0];B(t.length>1?k(`{0} alertes dans ta wishlist vinyle`,{0:t.length}):e?R4(e):k(`Alerte dans ta wishlist vinyle`))}return W.view()===`shop`&&!P4&&W4()===`wish`&&q4(),t}var R4=e=>e.hit.kind===`price`?k(`Alerte : {0} dès {1}`,{0:e.t,1:ar(e.hit.low)})+(e.target?k(` (prix visé {0})`,{0:ar(e.target)}):``):k(`Remis en vente : {0}`,{0:e.t})+(e.hit.low==null?``:k(` dès {0}`,{0:ar(e.hit.low)}));function z4(){let e=z2().length,t=document.querySelector(`#tabs button[data-v="shop"]`);if(!t)return;let n=t.querySelector(`.tabdot`);e?(n||(n=I(`i`,`tabdot`),t.appendChild(n)),n.textContent=String(e),n.setAttribute(`aria-label`,ie(e,`{n} alerte`,`{n} alertes`))):n?.remove()}function B4(e){e&&Bt(e),e!==void 0&&(P4=e),P4?u3(P4):q4()}var V4=()=>!!P4,H4=(e,t)=>{let n=I(`div`);return n.append(I(`b`,``,e),I(`span`,``,t)),n},U4=e=>[e.y?String(e.y):``,e.c,e.label,String(e.catno||``).split(`,`)[0].trim()].filter(Boolean).join(` · `),W4=()=>O4.some(e=>e[0]===F.shopTab)?F.shopTab:`compare`,G4=Va,K4=gi;function q4(){if(!N4)return;let e=N4;P4=null,e.textContent=``;let t=I(`header`,`vhead`),n=I(`div`);n.append(I(`div`,`kick`,k(`Vinyle physique`)),I(`h1`,``,k(`Shop`))),t.appendChild(n),e.appendChild(t);let r=I(`div`,`shtabs`);r.setAttribute(`role`,`tablist`),e.appendChild(r);let i=I(`div`,`shbody`);e.appendChild(i);let a={wish:Et().length,coll:Tt().length},o=()=>{r.textContent=``;let e=W4();O4.forEach(([t,n])=>{let i=L(`shtab`+(t===e?` on`:``),null,()=>{F.shopTab=t,ke(),o()});i.setAttribute(`role`,`tab`),i.setAttribute(`aria-selected`,String(t===e)),i.append(k(n)),a[t]&&i.appendChild(I(`i`,``,String(a[t]))),t===`wish`&&z2().length&&i.classList.add(`alert`),r.appendChild(i)}),i.textContent=``,e===`wish`?$4(i):e===`coll`?i3(i):e===`scan`?Y4(i):J4(i)};o()}function J4(e){e.appendChild(Wn(k(`Prix Discogs en direct : le plus bas, hors frais de port.`),k(`Prix Discogs en direct (plus bas prix, en euros, hors frais de port). Les autres enseignes ne publient pas leurs prix : Tuneaway ouvre leur recherche.`)));let t=I(`label`,`search`);t.innerHTML=z.search;let n=I(`input`);n.type=`search`,n.placeholder=k(`Artiste ou album…`),n.enterKeyHint=`search`,n.autocomplete=`off`,n.setAttribute(`aria-label`,k(`Chercher un disque`)),t.appendChild(n),e.appendChild(t);let r=I(`div`,`shopres`);e.appendChild(r);let i,a=0;n.addEventListener(`input`,()=>{clearTimeout(i),i=setTimeout(async()=>{let e=n.value.trim(),t=++a;if(r.textContent=``,e.length<2)return;r.appendChild(I(`p`,`muted`,k(`Recherche…`)));let i=[];try{i=await D4(e)}catch{i=[]}t===a&&(r.textContent=``,i.length?i.slice(0,12).forEach(e=>{let t=L(`lrow`,null,()=>B4(e));t.append(V(e),H4(e.t,e.a+(e.year?` · `+e.year:``))),r.appendChild(l3(t,e))}):r.appendChild(I(`p`,`muted`,k(`Rien trouvé.`))))},380)}),n.addEventListener(`keydown`,e=>{e.key===`Enter`&&n.blur()});let o=I(`div`,`shop-quick`);if(e.appendChild(o),n.addEventListener(`input`,()=>{o.hidden=n.value.trim().length>=2}),G.al){let e=G.al;o.appendChild(rr(``,k(`Sur la platine`)));let t=L(`lrow big`,null,()=>B4(e));t.append(V(e),H4(e.t,e.a+` · `+k(`éditions et prix`))),o.appendChild(t)}let s=(e,t)=>{if(!t.length)return;o.appendChild(rr(``,e,t.length));let n=I(`div`,`qrow`);t.slice(0,12).forEach(e=>{let t=L(`acard`,null,()=>B4(e));t.append(V(e),H4(e.t,e.a)),t.lastElementChild.className=`am`,n.appendChild(t)}),o.appendChild(n)},c=new Set,l=e=>e.filter(e=>{let t=P(e);return!c.has(t)&&(c.add(t),!0)});G.al&&c.add(P(G.al)),s(k(`Vus récemment`),l(zt())),s(k(`Écoutés récemment`),l(Yt(12).map(e=>({id:e.id,t:e.al,a:e.a,cover:e.cover,y0:e.y,year:e.y,src:e.src,sc:e.sc})))),s(k(`Mis de côté`),l(Be())),s(k(`Tes coups de cœur`),l(Ke()));let u=new Date,p=d(f(`rayon:`+u.getFullYear()+`-`+u.getMonth()+`-`+u.getDate())),m=Ka.slice(),h=I(`div`),g=I(`div`,`qrow`);h.append(rr(``,k(`Le rayon du jour`)),I(`p`,`fine top`,k(`Six disques de la Sélection Tuneaway à chercher en vinyle.`)),g);for(let e=0;e<6&&m.length;e++){let e=m.splice(Math.floor(p()*m.length),1)[0],t=L(`acard`,null);t.append(ng(e,G4.get(e.sc)),H4(e.t,e.a+` · `+e.y)),t.lastElementChild.className=`am`,g.appendChild(t);let n=K4(e,-6).catch(()=>null);n.then(e=>{e&&e.cover&&t.isConnected&&t.replaceChild(V(e),t.firstChild)}),t.addEventListener(`click`,()=>{n.then(t=>B4(t?{...t,y0:e.y,year:e.y,sc:e.sc}:{t:e.t,a:e.a,y0:e.y,year:e.y,sc:e.sc}))})}o.appendChild(h)}function Y4(e){e.appendChild(Wn(k(`En magasin : scanne le code-barres au dos du disque.`),k(`En magasin : scanne le code-barres au dos du disque (ou tape ses chiffres). Tuneaway retrouve l'édition exacte sur Discogs, te dit si tu l'as déjà et compare avec le prix en rayon.`)));let t=L(`big cop scan-cam`,null,()=>X4(e=>{r.value=e,Z4(e,a)}));t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8M10 8v8M13 8v8M16 8v8"/></svg><span>`+k(`Scanner avec la caméra`)+`</span>`,e.appendChild(t);let n=I(`form`,`scan-form`);n.setAttribute(`action`,`#`);let r=I(`input`,`scan-in`);r.type=`text`,r.inputMode=`numeric`,r.autocomplete=`off`,r.enterKeyHint=`search`,r.placeholder=k(`Code-barres (EAN, 13 chiffres)`),r.setAttribute(`aria-label`,k(`Code-barres`));let i=L(`pill`,k(`Chercher`));i.type=`submit`,n.append(r,i),e.appendChild(n);let a=I(`div`,`scanres`);e.appendChild(a),n.addEventListener(`submit`,e=>{e.preventDefault(),r.blur(),Z4(r.value,a)})}function X4(e){let t=I(`div`,`sh-pad camsheet`);t.append(I(`div`,`kick`,k(`Scanner`)),I(`h2`,`sh-h`,k(`Vise le code-barres`)));let n=I(`div`,`camframe`),r=I(`video`);r.setAttribute(`playsinline`,``),r.muted=!0,n.append(r,I(`i`,`camaim`)),t.appendChild(n);let i=I(`p`,`camst`,k(`J'ouvre la caméra…`));t.appendChild(i),t.appendChild(I(`p`,`fine`,k(`L'image reste sur ton téléphone : rien n'est envoyé. Le code est ensuite cherché sur Discogs.`)));let a=null,o=!1,s={unsupported:k(`La caméra n'est pas disponible ici. Tape le code-barres à la place.`),denied:k(`Accès à la caméra refusé. Tu peux l'autoriser dans Réglages › Safari › Caméra, ou taper le code-barres.`),failed:k(`La caméra n'a pas pu démarrer. Tape le code-barres à la place.`)};H(t,{tall:!0,closeButton:!0,onClose:()=>{o=!0,a?.stop()}}),L2(r,t=>{o||(U(),e(t))},e=>{i.textContent=s[e],i.classList.add(`err`)}).then(e=>{a=e,o?e.stop():i.classList.contains(`err`)||(i.textContent=k(`Tiens le disque à 15–20 cm, code-barres à l'horizontale.`))})}async function Z4(e,t){let n=F2(e);if(t.textContent=``,!I2(n)){t.appendChild(I(`p`,`muted`,k(n?`Ce code-barres ne semble pas valide (vérifie les chiffres).`:`Tape les chiffres sous le code-barres.`)));return}t.appendChild(I(`p`,`muted`,k(`Je cherche le {0} sur Discogs…`,{0:n})));let r=[];try{r=await x2(n)}catch{t.textContent=``,t.append(I(`p`,`muted`,k(`Discogs ne répond pas pour l'instant (limite : 25 requêtes par minute).`)),Un(`srcbtn`,k(`Chercher ce code sur Discogs ↗`),`https://www.discogs.com/search/?q=`+n+`&type=release`));return}if(!t.isConnected)return;if(t.textContent=``,!r.length){t.append(I(`p`,`muted`,k(`Aucun disque Discogs ne porte ce code-barres.`)),Un(`srcbtn`,k(`Chercher sur Discogs ↗`),`https://www.discogs.com/search/?q=`+n+`&type=release`));return}let i=I(`div`,`scancard`);t.appendChild(i);let a=I(`div`,`scanothers`);t.appendChild(a),Q4(i,r[0]),r.length>1&&(a.appendChild(I(`p`,`fine`,k(`{0} éditions portent ce code-barres :`,{0:r.length}))),r.slice(0,6).forEach(e=>{let t=L(`lrow`,null,()=>{Q4(i,e),i.scrollIntoView({block:`start`,behavior:`smooth`})});t.append(H4((e.y||`?`)+` · `+(e.c||`?`),e.formats.join(`, `)+(e.labels.length?` · `+e.labels[0]:``))),a.appendChild(t)}))}function Q4(e,t){e.textContent=``;let n={t:t.t,a:t.a,year:t.y,cover:t.thumb},r={id:t.id,y:t.y,c:t.c,label:t.labels[0]||``,catno:t.catno,fmt:t.formats.join(`, `),tags:[]},i=I(`div`,`sh-album`);i.appendChild(V(n,!0));let a=I(`div`);a.append(I(`h2`,``,t.t||k(`Sans titre`)),I(`p`,``,t.a),I(`p`,`edl`,U4(r))),t.vinyl||a.appendChild(I(`p`,`warn`,k(`Attention : ce code correspond à un {0}, pas à un vinyle.`,{0:t.formats[0]||k(`autre format`)}))),i.appendChild(a),e.appendChild(i);let o=I(`p`,`scanst`);e.appendChild(o);let s=()=>{let e=bt(jt(n)),r=bt(Mt(n));o.className=`scanst`,Dt(n)?(o.classList.add(`own`),o.textContent=e&&e.id===t.id?k(`✓ Tu l'as déjà — cette édition exacte`):k(`✓ Tu as déjà ce disque`)+(e?k(` (autre édition : {0})`,{0:U4(e)}):k(` (édition non précisée)`))):Ot(n)?(o.classList.add(`want`),o.textContent=k(`★ Dans ta wishlist`)+(r?r.id===t.id?k(` — c'est l'édition que tu cherches`):k(` (tu cherches : {0})`,{0:U4(r)}):``)):o.textContent=k(`Pas encore dans tes vinyles`)};s();let c=I(`div`,`edprice`);c.appendChild(I(`span`,`kick`,k(`Prix Discogs`))),c.appendChild(I(`b`,``,`…`)),e.appendChild(c);let l=I(`div`,`rayon`),u=I(`input`,`tgt`);u.type=`number`,u.inputMode=`decimal`,u.step=`0.5`,u.min=`0`,u.placeholder=k(`Prix en rayon €`),u.setAttribute(`aria-label`,k(`Prix en rayon`));let d=I(`p`,`rayv`);l.append(I(`span`,``,k(`Prix en rayon`)),u),e.append(l,d);let f=null,p=()=>{let e=parseFloat(u.value);if(d.textContent=``,d.className=`rayv`,!(e>0))return;if(f==null){d.textContent=k(`Pas de prix Discogs pour comparer.`);return}let t=Math.round((e-f)*100)/100;d.textContent=t===0?k(`Même prix que le moins cher sur Discogs (hors port).`):k(t<0?`{0} de moins que le moins cher sur Discogs (hors port).`:`{0} de plus que le moins cher sur Discogs (hors port).`,{0:ar(Math.abs(t))}),d.classList.add(t<=0?`lo`:`hi`)};u.addEventListener(`input`,p),p2(t.id).then(e=>{if(!c.isConnected)return;let n=e.low!=null&&e.n>0;f=n?e.low:null,c.textContent=``,c.append(I(`span`,`kick`,k(`Prix Discogs · cette édition`)),I(`b`,``,n?k(`dès {0}`,{0:ar(e.low)}):e.blocked?k(`Vente bloquée`):k(`Aucune en vente`)),M4(I(`span`),(n?k(`{0} en vente · + frais de port selon le vendeur · `,{0:e.n}):``)+k(`Data provided by Discogs`),E2(t.id))),p()},()=>{c.textContent=``,c.append(I(`span`,`kick`,k(`Prix Discogs`)),I(`b`,``,k(`Indisponible`)),I(`span`,``,k(`Discogs ne répond pas pour l'instant`)))});let m=I(`div`,`edacts`);e.appendChild(m);let h=L(`big cop`,null,async()=>{h.disabled=!0,h.lastChild.textContent=k(`Je cherche l'album…`);let e=await o3(n);h.disabled=!1,h.lastChild.textContent=k(`Écouter sur la platine`),e?W.play(e,{ctx:{kind:`shop`,...ae(j(`Scanné en magasin`))}}):B(k(`Pas trouvé en écoute pour l'instant`))});h.innerHTML=z.vinyl+`<span>`+k(`Écouter sur la platine`)+`</span>`;let g=L(`big ghost`,k(`Je l'ai — cette édition`),()=>{Nt(n,r),B(k(`Ajouté à tes vinyles : {0}`,{0:U4(r)})),s()}),_=L(`big ghost`,k(`Wishlist — cette édition`),()=>{Pt(n,r),B(k(`Ajouté à ta wishlist : {0}`,{0:U4(r)})),s()});m.append(h,g,_,L(`lnk`,k(`Toutes les éditions et les enseignes ›`),()=>B4(n))),e.appendChild(Un(`srcbtn`,k(`Voir cette édition sur Discogs ↗`),`https://www.discogs.com/release/`+t.id))}function $4(e){let t=Et();if(!t.length){e.appendChild(Gn({cls:`shop-empty`,icon:z.heart,title:k(`Ta wishlist est vide`),text:k(`Sur la fiche vinyle d'un disque : « Wishlist vinyle ».`)}));return}let n=I(`div`,`whead`);n.appendChild(I(`p`,`fine`,k(`Alertes vérifiées à chaque ouverture de l'app (prix Discogs de l'édition choisie, moins de 6 h, hors port). Pas de notification quand l'app est fermée.`)));let r=L(`pill`,k(`Vérifier maintenant`),async()=>{r.disabled=!0,r.textContent=k(`Vérification…`),await L4(!0),r.isConnected&&(r.disabled=!1,r.textContent=k(`Vérifier maintenant`))});n.appendChild(r),e.appendChild(n);let i=L(`big ghost wshare`,null,()=>e3());i.innerHTML=z.share+`<span>`+k(`Partager ma wishlist`)+`</span>`,e.appendChild(i),t.forEach(t=>{let n=t,r=bt(t),i=t.hit,a=t.last,o=I(`div`,`wrow`+(i&&!i.seen?` alert`:``)),s=V(n),c=H4(n.t,n.a+(r?` · `+U4(r):``)),l=I(`input`,`tgt`);l.type=`number`,l.inputMode=`decimal`,l.step=`0.5`,l.min=`0`,l.placeholder=k(`Prix visé €`),l.setAttribute(`aria-label`,k(`Prix visé`)),t.target&&(l.value=String(t.target)),l.addEventListener(`change`,()=>Lt(n,parseFloat(l.value))),s.addEventListener(`click`,()=>B4(n)),c.addEventListener(`click`,()=>B4(n)),o.append(s,c,l),e.appendChild(o);let u=I(`div`,`wstate`);if(!r)u.appendChild(L(`lnk`,k(`Choisis l'édition pour activer les alertes ›`),()=>B4(n)));else{i&&u.appendChild(I(`span`,`wchip `+i.kind,i.kind===`price`?k(`Sous ton prix visé`)+(i.seen?``:k(` · nouveau`)):k(`De nouveau en vente`)+(i.seen?``:k(` · nouveau`))));let e=d2(r.id);u.appendChild(I(`span`,`wprice`,e?e.low!=null&&e.n>0?k(`dès {0} · {1} en vente`,{0:ar(e.low),1:e.n}):k(`aucune en vente`):k(a?`prix à revérifier`:`prix pas encore vérifié`)));let n=L(`wrs`+(t.restock?` on`:``),t.restock?k(`✓ Prévenir si remis en vente`):k(`Prévenir si remis en vente`),()=>{let e=!t.restock;It(t,{restock:e},!0),n.classList.toggle(`on`,e),n.textContent=k(e?`✓ Prévenir si remis en vente`:`Prévenir si remis en vente`)});u.appendChild(n)}e.appendChild(u)}),e.appendChild(M4(I(`p`,`attr`),k(`Prix : Data provided by Discogs.`),`https://www.discogs.com/`)),B2(),z4()}function e3(){let e=Et(),t=F.name||``,n=I(`div`,`sh-pad`);n.append(I(`div`,`kick`,k(`Wishlist vinyle`)),I(`h2`,`sh-h`,k(`Partager ma wishlist`)),I(`p`,`sh-sub`,ie(e.length,`{n} disque`,`{n} disques`)+k(`. L'image se partage partout (Messages, Instagram…) ; le lien s'ouvre dans Tuneaway comme une playlist.`))),n.append(L(`big cop`,k(`Partager l'image`),async()=>{let e=await t3();e&&await n3(e,`wishlist-tuneaway.png`,k(`Ma wishlist vinyle sur Tuneaway`))}),L(`big ghost`,k(`Partager le lien`),async()=>{let n=vt({name:t?k(`Wishlist vinyle de {0}`,{0:t}):k(`Wishlist vinyle`),by:t,items:e.slice(0,40)});try{if(navigator.share){await navigator.share({title:k(`Ma wishlist vinyle`),url:n});return}}catch(e){if(e?.name===`AbortError`)return}try{await navigator.clipboard.writeText(n),B(k(`Lien copié`))}catch{prompt(k(`Copie ce lien :`),n)}})),n.appendChild(I(`p`,`fine`,k(`Ni ton historique ni tes prix visés ne sont envoyés : seulement les titres, les artistes et les éditions recherchées.`))),H(n,{closeButton:!0})}function t3(){let e=Et().slice(0,10),t=1080,n=1350,r=document.createElement(`canvas`);r.width=t,r.height=n;let i=r.getContext(`2d`);if(!i)return Promise.resolve(null);i.fillStyle=`#141517`,i.fillRect(0,0,t,n);let a=i.createRadialGradient(t*.85,n*.1,10,t*.85,n*.1,t);a.addColorStop(0,`rgba(201,138,91,.24)`),a.addColorStop(1,`rgba(201,138,91,0)`),i.fillStyle=a,i.fillRect(0,0,t,n),i.strokeStyle=`#C98A5B`,i.lineWidth=3,i.strokeRect(48,48,984,1254);let o=`-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif`,s=`ui-monospace,"SF Mono",Menlo,monospace`;i.fillStyle=`#EDE7DD`,i.font=`600 64px ${o}`,i.fillText(`Tuneaway`,110,180),i.fillStyle=`#C98A5B`,i.font=`500 26px ${s}`,i.fillText(`WISHLIST VINYLE`+(F.name?` · `+F.name.toUpperCase():``),110,228);let c=(e,t,n)=>{i.font=n;let r=e;for(;i.measureText(r).width>t&&r.length>3;)r=r.slice(0,-2);return r===e?e:r.trimEnd()+`…`};return e.forEach((e,t)=>{let n=320+t*96,r=bt(e);i.fillStyle=`#C98A5B`,i.font=`600 26px ${s}`,i.fillText(String(t+1).padStart(2,`0`),110,n),i.fillStyle=`#EDE7DD`,i.font=`650 36px ${o}`,i.fillText(c(e.t,700,`650 36px ${o}`),180,n),i.fillStyle=`#9A958C`,i.font=`500 26px ${o}`,i.fillText(c(e.a+(r?` · `+U4(r):``),700,`500 26px ${o}`),180,n+36)}),e.length||(i.fillStyle=`#9A958C`,i.font=`500 34px ${o}`,i.fillText(k(`Wishlist vide pour l'instant`),110,360)),Et().length>10&&(i.fillStyle=`#9A958C`,i.font=`500 26px ${o}`,i.fillText(`+ `+(Et().length-10)+` autres disques`,180,1280)),i.fillStyle=`#9A958C`,i.font=`500 24px ${s}`,i.fillText(k(`ATLAS MUSICAL · LIEU × ÉPOQUE × GENRE`),110,1250),new Promise(e=>r.toBlob(e,`image/png`))}async function n3(e,t,n){let r=new File([e],t,{type:e.type});try{if(navigator.canShare&&navigator.canShare({files:[r]})){await navigator.share({files:[r],text:n});return}}catch(e){if(e?.name===`AbortError`)return}let i=document.createElement(`a`);i.href=URL.createObjectURL(e),i.download=t,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1500)}var r3=!1;function i3(e){let t=Tt();if(!t.length){e.appendChild(Gn({cls:`shop-empty`,icon:z.vinyl,title:k(`Aucun vinyle pour l'instant`),text:k(`« Je l'ai en vinyle » sur la fiche d'un disque.`)}));return}let n=I(`div`,`shelfbox`);e.appendChild(n);let r=e=>{n.textContent=``;let i=U2(),a=G2(i),o=K2(i).length,s=I(`section`,`valcard`);s.append(I(`span`,`kick`,k(`Racheter tes éditions coûterait au minimum`)),I(`b`,``,a.onSale?ar(a.total):`—`));let c=[ie(a.onSale,`{n} édition en vente sur Discogs`,`{n} éditions en vente sur Discogs`)];if(a.notOnSale&&c.push(k(`{0} sans exemplaire en vente`,{0:a.notOnSale})),a.unknown&&c.push(k(`{0} prix à vérifier`,{0:a.unknown})),a.noEdition&&c.push(k(`{0} sans édition précisée`,{0:a.noEdition})),s.appendChild(I(`span`,``,c.join(` · `))),s.appendChild(M4(I(`p`,`fine`),k(`Ce n'est pas une cote : c'est la somme du moins cher des exemplaires en vente de chacune de tes éditions, hors frais de port (prix de moins de 6 h). Data provided by Discogs.`),`https://www.discogs.com/`)),e)s.appendChild(I(`p`,`valprog`,e));else if(o){let e=L(`pill`,k(`Mettre à jour les prix (≈ {0} min)`,{0:Math.ceil(o*5.2/60)}),async()=>{r3||(r3=!0,r(k(`Je demande les prix à Discogs… {0}/{1}`,{0:0,1:o})),await q2((e,t)=>{n.isConnected&&r(k(`Je demande les prix à Discogs… {0}/{1}`,{0:e,1:t}))},()=>n.isConnected),r3=!1,n.isConnected&&r())});s.appendChild(e)}n.appendChild(s),a.noEdition&&n.appendChild(I(`p`,`fine top`,k(`Pour compter un vinyle, précise son édition : ouvre-le, touche le pressage qui est le tien, puis « Je l'ai — cette édition ».`)));let l=(e,t,r)=>{t.length&&(n.appendChild(rr(``,e)),t.forEach((e,t)=>{let i=L(`lrow toprow`,null,()=>B4(e.al));i.append(I(`i`,`rank`,String(t+1)),V(e.al),H4(e.al.t,r(e))),n.appendChild(i)}))};l(k(`Les plus chères`),a.topPrice,e=>e.al.a+` · `+k(`dès {0}`,{0:ar(e.p.low)})+` · `+U4(e.ed)),l(k(`Les plus recherchées`),a.topWanted,e=>e.al.a+` · `+k(`{0} la veulent, {1} l'ont`,{0:M(e.r.want),1:M(e.r.have)})),n.appendChild(rr(``,k(`Mes vinyles`),t.length))};r(r3?k(`Mise à jour des prix en cours…`):void 0);let i=I(`div`,`olist`);t.forEach(e=>{let t=e,n=bt(e),r=L(`lrow`,null,()=>B4(t));r.append(V(t),H4(t.t,t.a+` · `+(n?U4(n):k(`édition non précisée`)))),i.appendChild(l3(r,t))}),e.appendChild(i)}var a3=()=>({ctx:{kind:`shop`,...ae(j(`Shop`))}});async function o3(e){try{return(await D4(e.a+` `+e.t)).find(t=>P(t)===P(e))||null}catch{return null}}async function s3(e,t){if(e.id)return e;t.disabled=!0;let n=await o3(e);return t.disabled=!1,n||B(k(`Pas trouvé en écoute pour l'instant`)),n}async function c3(e,t){let n=await s3(e,t);n&&W.play(n,{...a3(),autoplay:!0})}function l3(e,t){let n=I(`div`,`lplay`),r=R(`rb`,z.play,k(`Écouter {0} sur la platine`,{0:t.t}),()=>{c3(t,r)});return n.append(e,r),n}async function u3(e){if(!N4)return;let t=N4;t.textContent=``,t.scrollTop=0;let n=I(`header`,`vhead`),r=I(`div`);r.append(I(`div`,`kick`,k(`Shop · éditions vinyle`)),I(`h1`,``,k(`Le vinyle`))),n.append(r,R(`ib`,z.left,k(`Retour au Shop`),()=>{P4=null,q4()})),t.appendChild(n);let i=I(`div`,`sh-album`);i.appendChild(V(e,!0));let a=I(`div`);a.append(I(`h2`,``,e.t),I(`p`,``,e.a+(e.y0||e.year?` · `+(e.y0||e.year):``)));let o=I(`div`,`togs`),s=I(`p`,`mine`);a.append(o,s);let c=L(`tog`,null),l=L(`tog`,k(`Wishlist vinyle`)),u=new Map,d=()=>{let t=Dt(e),n=Ot(e),r=bt(jt(e)),i=bt(Mt(e));u.forEach((e,a)=>{e.classList.toggle(`mine`,t&&r?.id===a),e.classList.toggle(`wanted`,n&&i?.id===a&&!(t&&r?.id===a))}),c.classList.toggle(`on`,t),c.textContent=k(t?`✓ Je l'ai en vinyle`:`Je l'ai en vinyle`),l.classList.toggle(`on`,n),s.textContent=t?r?k(`Ton édition : {0}`,{0:U4(r)}):k(`Édition non précisée · touche une édition ci-dessous`):n&&i?k(`Recherchée : {0}`,{0:U4(i)}):``};c.addEventListener(`click`,()=>{let t=kt(e);d(),B(k(t?`Ajouté à tes vinyles`:`Retiré de tes vinyles`))}),l.addEventListener(`click`,()=>{let t=At(e);d(),B(k(t?`Ajouté à ta wishlist vinyle`:`Retiré de ta wishlist`))}),o.append(c,l),d(),i.appendChild(a),t.appendChild(i);let f=L(`big cop`,null,()=>{c3(e,f)});f.innerHTML=z.play+`<span>`+k(`Écouter`)+`</span>`;let p=L(`big ghost`,k(`Fiche du disque`),()=>{s3(e,p).then(e=>{e&&rg(e,a3())})}),m=I(`div`,`sh-acts`);m.append(f,p),t.appendChild(m);let h=i.firstElementChild;h.classList.add(`tap`),h.addEventListener(`click`,()=>p.click());let g=I(`button`,`pref`);g.type=`button`,t.appendChild(g);let _=I(`div`,`eds`);_.appendChild(I(`p`,`muted`,k(`Je cherche les éditions dans MusicBrainz puis Discogs…`))),t.appendChild(_);let v=I(`div`,`selp`);t.appendChild(v),t.appendChild(rr(``,k(`Chez les enseignes`)));let y=m3(t,e.a+` `+e.t);t.appendChild(I(`p`,`fine`,k(`Pas de « prix conseillé » calculé : seules les données Discogs sont accessibles librement. Une moyenne sur une seule source serait trompeuse.`)));let b=e.a+` `+e.t,x=null;try{x=E4?null:await Ad(e)}catch{x=void 0}if(!_.isConnected)return;let S=x&&x.discogsMaster?x.discogsMaster:null,C=[],w=!1;if(S)try{C=k2(await u2(S))}catch{w=!0}if(!S||!C.length&&!w){S=null,_.textContent=``,_.appendChild(I(`p`,`muted`,k(`Je cherche « {0} » directement sur Discogs…`,{0:e.t})));try{let t=await T2(e.a,e.t);S=t.master,C=k2(t.list)}catch{w=!0}}if(!_.isConnected)return;_.textContent=``;let T=M2[0][1](b),E=S?`https://www.discogs.com/master/`+S:T;if(!C.length){_.append(I(`p`,`muted`,k(w?`Discogs ne répond pas pour l'instant (limite : 25 requêtes par minute). Réessaie dans un moment.`:`Aucune édition vinyle connue pour ce disque sur Discogs (certains titres n'ont jamais été pressés en vinyle).`)),Un(`srcbtn`,k(`Chercher sur Discogs ↗`),T)),y.set(null,null);return}let D={};C.forEach(e=>(D[e.cat]=D[e.cat]||[]).push(e));let ee=new Map,O=new Map,te=[],ne=null,re=!1,A=e=>e.low!=null&&e.n>0?k(`dès {0} · {1} en vente sur Discogs`,{0:ar(e.low),1:e.n}):e.blocked?k(`vente bloquée sur Discogs`):k(`aucune en vente sur Discogs`),j=(e,t)=>{let n=O.get(e.id);n&&(n.textContent=A(t),n.classList.toggle(`ok`,t.low!=null&&t.n>0))},ae=(t,n)=>{ne=t,n&&(re=!0),u.forEach((e,n)=>{e.classList.toggle(`sel`,n===t.id),e.setAttribute(`aria-pressed`,String(n===t.id))}),v.textContent=``,v.classList.add(`on`);let r=I(`div`);r.append(I(`span`,`kick`,k(`Édition choisie`)+(n?``:k(` · automatiquement`))),I(`b`,``,U4(t)),I(`span`,``,k4(t.cat)+` · `+(t.jp?k(`Japon · `):``)+t.fmt.replace(/^Vinyl,?\s*/i,``).slice(0,70))),v.append(r,L(`pill`,k(`Fiche ›`),()=>f3(e,t,ee.get(t.id)||null,d)));let i=ee.get(t.id);y.set(t,i||null),i||p2(t.id).then(e=>{ee.set(t.id,e),j(t,e),ne===t&&y.set(t,e)},()=>{ne===t&&y.set(t,null,!0)})};A2.forEach(([e,t,n])=>{let r=D[e];if(!r)return;let i=I(`section`,`ed-sec`),a=I(`div`,`ed-h`);a.append(I(`b`,``,k(t)),I(`span`,``,k(n)+` · `+r.length)),i.appendChild(a);let o=I(`div`,`ed-row th`);[k(`Année`),k(`Pays · label`),k(`Édition`),k(`Prix (Discogs)`)].forEach(e=>o.appendChild(I(`span`,``,e))),i.appendChild(o),r.slice(0,8).forEach((e,t)=>{let n=L(`ed-row`,null,()=>ae(e,!0));n.setAttribute(`aria-label`,k(`Choisir l'édition {0}`,{0:U4(e)})),u.set(e.id,n);let r=I(`span`,`pc`,t<3?`…`:k(`toucher pour le prix`));O.set(e.id,r),n.append(I(`span`,`y`,e.y?String(e.y):`?`),I(`span`,`lb`,[e.c,e.label,String(e.catno||``).split(`,`)[0].trim()].filter(Boolean).join(` · `)),I(`span`,`fm`,(e.jp?k(`Japon · `):``)+e.fmt.replace(/^Vinyl,?\s*/i,``).slice(0,60)),r),i.appendChild(n),t<3&&te.push(e)}),r.length>8&&i.appendChild(Un(`lnk`,k(`Les {0} éditions sur Discogs ↗`,{0:r.length}),E)),_.appendChild(i)});let oe=I(`p`,`attr`);oe.append(j4(E,!1),document.createTextNode(k(` · données fournies par Discogs.`))),_.appendChild(oe),d();let M=bt(jt(e))||bt(Mt(e)),se=M&&C.find(e=>e.id===M.id)||D.orig&&D.orig[0]||C[0];ae(se,!1),M&&se.id===M.id&&(re=!0);let ce=null,le=null,ue=0;for(let e of te.slice(0,8)){if(!_.isConnected)return;try{let t=ee.get(e.id)||await p2(e.id);ee.set(e.id,t),ue++,j(e,t),ne===e&&y.set(e,t),t.low!=null&&t.n>0&&(ce==null||t.low<ce)&&(ce=t.low,le=e,d3(g,e,t,()=>{ae(e,!0)}),u.forEach((t,n)=>{t.querySelector(`.cheapb`)?.remove(),n===e.id&&t.querySelector(`.fm`)?.prepend(I(`i`,`cheapb`,k(`Moins cher trouvé`)))}));let n=g.querySelector(`.pn`);n&&(n.textContent=ie(ue,`Parmi {n} édition vérifiée`,`Parmi {n} éditions vérifiées`))}catch{let t=O.get(e.id);t&&(t.textContent=k(`indisponible`))}}_.isConnected&&(te.slice(8).forEach(e=>{let t=O.get(e.id);t&&t.textContent===`…`&&(t.textContent=k(`toucher pour le prix`))}),le&&!re&&ae(le,!1),ce==null&&ue&&(g.textContent=``,g.append(I(`span`,`kick`,k(`Meilleur prix Discogs`)),I(`b`,``,k(`Aucune en vente`)),I(`span`,``,k(`Parmi {0} éditions vérifiées · Data provided by Discogs`,{0:ue}))),g.classList.add(`on`,`none`)))}function d3(e,t,n,r){e.textContent=``,e.classList.add(`on`),e.classList.remove(`none`),e.append(I(`span`,`kick`,k(`Meilleur prix · sur Discogs`)),I(`b`,``,k(`dès {0}`,{0:ar(n.low)})),I(`span`,``,k(`{0} · {1} · {2} en vente sur Discogs`,{0:k4(t.cat),1:U4(t),2:n.n})),I(`span`,`pn`,``),I(`span`,`ship`,k(`+ frais de port selon le vendeur · Data provided by Discogs`))),e.onclick=()=>{r(),e.closest(`.view`)?.querySelector(`.selp`)?.scrollIntoView({block:`center`,behavior:`smooth`})}}async function f3(e,t,n,r){let i=I(`div`,`sh-pad edsheet`);i.append(I(`div`,`kick`,k(`{0} · édition Discogs`,{0:k4(t.cat)})),I(`h2`,`sh-h`,(t.y?t.y+` · `:``)+(t.c||k(`Pays inconnu`)))),i.appendChild(I(`p`,`ed-sub`,[t.label,String(t.catno||``).split(`,`)[0].trim()].filter(Boolean).join(` · `)));let a=I(`div`,`edtags`);i.appendChild(a);let o=I(`div`,`edfacts`);o.appendChild(I(`p`,`muted`,k(`Je lis la fiche Discogs…`))),i.appendChild(o);let s=I(`div`,`edprice`);i.appendChild(s);let c=I(`div`,`edacts`);if(i.appendChild(c),i4()){let e=I(`div`,`eddgs`),n=(e,n)=>async()=>{if(!e.disabled){e.disabled=!0;try{let r=await T4(n,t.id);B(k(n===`want`?`Ajouté à ta wantlist Discogs`:r===`already`?`Déjà dans ta collection Discogs`:`Ajouté à ta collection Discogs`)),e.classList.add(`on`),e.textContent=`✓ `+e.textContent.replace(/^\+\s*/,``)}catch{e.disabled=!1,B(k(`Discogs ne répond pas pour l'instant. Réessaie dans un moment.`))}}},r=L(`pill ghost`,k(`+ Ma collection Discogs`)),a=L(`pill ghost`,k(`+ Ma wantlist Discogs`));r.onclick=n(r,`coll`),a.onclick=n(a,`want`),e.append(r,a),i.appendChild(e)}i.appendChild(Un(`srcbtn`,k(`Voir cette édition sur Discogs ↗`),`https://www.discogs.com/release/`+t.id)),i.appendChild(M4(I(`p`,`attr`),k(`Data provided by Discogs.`),`https://www.discogs.com/release/`+t.id));let l=e=>{a.textContent=``,e.forEach(e=>a.appendChild(I(`span`,`edtag`,k(e)))),e.length||a.remove()};l(t.jp?[j(`Japon`)]:[]);let u=(e=[])=>({id:t.id,y:t.y,c:t.c,label:t.label,catno:t.catno,fmt:t.fmt,tags:e}),d=[],f=()=>{c.textContent=``;let n=bt(jt(e)),i=bt(Mt(e)),a=n?.id===t.id,o=i?.id===t.id;c.append(L(`big cop`+(a?` on`:``),k(a?`✓ C'est mon édition`:`Je l'ai — cette édition`),()=>{a||(Nt(e,u(d)),B(k(`Ton édition : {0}`,{0:U4(t)})),f(),r())}),L(`big ghost`+(o?` on`:``),k(o?`✓ Édition recherchée`:`Wishlist — cette édition`),()=>{o||(Pt(e,u(d)),B(k(`Ajoutée à ta wishlist : {0}`,{0:U4(t)})),f(),r())}))};f();let p=e=>{s.textContent=``;let t=e.low!=null&&e.n>0;s.append(I(`span`,`kick`,k(`Prix Discogs`)),I(`b`,``,t?k(`dès {0}`,{0:ar(e.low)}):e.blocked?k(`Vente bloquée`):k(`Aucune en vente`)),I(`span`,``,t?k(`{0} en vente · + frais de port selon le vendeur`,{0:e.n}):k(`Personne ne la vend en ce moment`)))};n&&p(n),H(i,{tall:!0,closeButton:!0});try{let e=await y2(t.id,{catno:t.catno,label:t.label,t:t.t,y:t.y});if(!i.isConnected)return;d=e.tags,l(e.tags),o.textContent=``;let n=(e,t)=>{let n=I(`div`,`edfact`);n.append(I(`span`,``,e),I(`b`,``,t)),o.appendChild(n)};e.formats.length&&n(k(`Format`),e.formats.join(` + `)),e.labels.length&&n(k(`Label`),e.labels.join(`, `)+(e.catnos.length?` · `+e.catnos.join(`, `):``)),n(k(`Communauté`),k(`{0} l'ont · {1} la veulent`,{0:M(e.have),1:M(e.want)})),e.rating!=null&&n(k(`Note Discogs`),M(e.rating)+` / 5 · `+ie(e.votes,`{n} vote`,`{n} votes`)),e.barcodes.length&&n(k(`Code-barres`),e.barcodes.slice(0,2).join(`, `))}catch{o.textContent=``,o.appendChild(I(`p`,`muted`,k(`Discogs ne répond pas pour l'instant (limite : 25 requêtes par minute).`)))}if(!n)try{let e=await p2(t.id);i.isConnected&&p(e)}catch{}}var p3=[[null,j(`Toutes`)],[`neuf`,j(`Neuf`)],[`occasion`,j(`Occasion`)],[`local`,j(`Disquaire`)]];function m3(e,t){let n=I(`div`,`sc-decs rt-kinds`),r=I(`div`,`retail`);e.append(n,r);let i=null,a=null,o=null,s=!1,c=()=>{n.textContent=``,p3.forEach(([e,t])=>n.appendChild(L(`dchip`+(i===e?` on`:``),k(t),()=>{i=e,c()}))),r.textContent=``;let e=tf();(e?[...M2.slice(0,-1),[`Amazon`,t=>nf(t,e)],M2[M2.length-1]]:M2).filter(([e])=>!i||N2[e]===i).forEach(([e,n])=>{let i=af(e,n(t)),c=P2[e]?k(P2[e]):k(`neuf · prix sur leur site`),l=`rt`,u=``;e===`Discogs`&&a?o&&o.low!=null&&o.n>0?(i=E2(a.id),l+=` here`,u=k(`Dispo ici`),c=ie(o.n,`{n} exemplaire dès {0} (+ port) · édition {1}`,`{n} exemplaires dès {0} (+ port) · édition {1}`,{0:ar(o.low),1:U4(a)})+` · `+k(`Data provided by Discogs`)):o?(i=`https://www.discogs.com/release/`+a.id,l+=` none`,c=k(`Aucun exemplaire en vente pour l'édition {0}`,{0:U4(a)})):c=k(s?`prix indisponible pour l'instant · édition {0}`:`je regarde les annonces de l'édition {0}…`,{0:U4(a)}):a&&e!==`Discogs`&&(c=N2[e]===`local`?k(`carte autour de toi · stock non communiqué`):k(`prix et stock non communiqués · recherche chez eux`));let d=Un(l,``,i);d.textContent=``;let f=I(`b`,``,k(e));u&&f.appendChild(I(`em`,`rtbadge`,u)),d.append(f,I(`span`,``,c),I(`i`,``,`↗`)),r.appendChild(d)})};return c(),{set(e,t,n=!1){a=e,o=t,s=n,c()}}}var h3=e=>{let t=Math.round((Date.now()-e)/864e5);return t<1?k(`aujourd'hui`):t===1?k(`hier`):t<31?k(`il y a {0} j`,{0:t}):new Date(e).toLocaleDateString(re(),{day:`numeric`,month:`short`,year:`numeric`})};function g3(e,t,n){let r=n||(t?Ke().slice(0,t):Ke());if(!r.length){e.appendChild(Gn({cls:`hempty`,icon:z.heart,title:k(`Ton espace coups de cœur est vide`),text:k(`Pendant l'écoute, touche le cœur à gauche de « Précédent » sur la platine : le morceau arrive ici, et tu pourras le relancer ou chercher son vinyle.`),action:L(`big ghost`,k(`Ouvrir la platine`),()=>W.go(`deck`))}));return}let i=I(`div`,`hlist`);r.forEach(e=>i.appendChild(_3(e))),e.appendChild(i)}function _3(e){let t=e,n=I(`div`,`hrow`),r=()=>{W.play(t,{ctx:{kind:`heart`,...ae(j(`Coup de cœur`))},at:e.tr?{i:e.tr.i}:void 0})},i=L(`hmain`,null,r);i.setAttribute(`aria-label`,k(`Écouter {0} sur la platine`,{0:e.tr?e.tr.t:e.t}));let a=I(`div`);a.append(I(`b`,``,e.tr?e.tr.t:e.t),I(`span`,``,(e.tr?e.t+` · `:``)+e.a),I(`i`,``,h3(e.at))),i.append(V(t),a);let o=I(`div`,`hacts`);return o.append(R(`hb play`,z.play,k(`Relancer sur la platine`),r),R(`hb`,z.bag,k(`Fiche vinyle (Shop)`),()=>W.shop(t)),R(`hb`,z.x,k(`Retirer des coups de cœur`),()=>{Je(t,e.tr),B(k(`Retiré de tes coups de cœur`))})),n.append(i,o),n}function v3(e){let t=I(`div`,`langs`);t.setAttribute(`role`,`radiogroup`),t.setAttribute(`aria-label`,k(`Langue`));let n=()=>{t.textContent=``;let r=ne();b.forEach(([i,a])=>{let o=L(`lang`+(i===r?` on`:``),null,async()=>{if(i===ne()||t.classList.contains(`busy`))return;t.classList.add(`busy`);let r=await ve(i);t.classList.remove(`busy`),r?(n(),e&&e(i)):B(k(`Hors ligne : cette langue n'est pas encore sur ton téléphone.`))});o.setAttribute(`role`,`radio`),o.setAttribute(`aria-checked`,String(i===r)),o.lang=i,o.append(I(`b`,``,a),I(`i`,``,i.toUpperCase())),t.appendChild(o)})};return n(),t}var y3=e=>`#tabs button[data-v="${e}"]`,b3=[{id:`atlas`,target:`#v-atlas .gholder`,tap:j(`Touche le globe`),title:j(`La carte des genres`),top:!0,text:j(`Fais tourner le globe du doigt, pince pour zoomer. Chaque point est un genre, posé là où il est né : touche-le pour écouter ses disques. « Avion » t'emmène en trois escales.`)},{id:`bac`,target:y3(`bac`),tap:j(`Touche « {0} »`),name:j(`Bac`),title:j(`Le bac à vinyles`),text:j(`Feuillette les disques du doigt, comme chez un disquaire. Touche une pochette pour la poser sur la platine.`)},{id:`deck`,target:y3(`deck`),tap:j(`Touche « {0} »`),name:j(`Platine`),title:j(`La platine`),infoTop:!0,text:j(`Extraits de 30 s, face A et face B. Le cœur garde un morceau, le marque-page met un disque de côté. « Écouter en entier » ouvre ton service de musique.`)},{id:`shop`,target:y3(`shop`),tap:j(`Touche « {0} »`),name:j(`Shop`),title:j(`Le comparateur de prix`),text:j(`Les prix vinyle de Discogs en direct, le scanner de code-barres en magasin et ta wishlist avec alertes.`)},{id:`coll`,target:y3(`coll`),tap:j(`Touche « {0} »`),name:j(`Collection`),title:j(`Tes coups de cœur`),text:j(`Ici : tes coups de cœur, tes disques mis de côté, ton passeport et tes réglages (langue, installation, visite guidée).`)}],x3=[`pointerdown`,`pointerup`,`mousedown`,`mouseup`,`click`,`touchstart`,`touchend`],S3=null;function C3(e){S3&&S3(`replaced`),U();let t=I(`div`,`tour`),n=I(`div`,`tour-ring off`),r=I(`div`,`tour-card`);r.setAttribute(`role`,`dialog`),r.setAttribute(`aria-label`,k(`Visite guidée`)),r.setAttribute(`aria-live`,`polite`),t.append(n,r),document.body.appendChild(t);let i=0,a=`tap`,o=null,s=null,c=e=>{if(a!==`tap`)return;let t=e.target;t&&(r.contains(t)||o&&o.contains(t))||(e.cancelable&&e.preventDefault(),e.stopPropagation())},l=()=>{if(a!==`tap`||!o){n.classList.add(`off`);return}let e=o,t=e.getBoundingClientRect(),i=t.bottom;[`mini`,`tabs`].forEach(n=>{let r=document.getElementById(n);if(!r||r.hidden||r.contains(e))return;let a=r.getBoundingClientRect().top;a>t.top&&a<i&&(i=a)});let s=Math.max(0,t.left-3),c=Math.max(0,t.top-3),l=Math.min(innerWidth,t.right+3),u=Math.min(innerHeight,i+3);n.style.transform=`translate(${Math.round(s)}px,${Math.round(c)}px)`,n.style.width=Math.round(l-s)+`px`,n.style.height=Math.round(u-c)+`px`,n.classList.toggle(`full`,(l-s)*(u-c)>innerWidth*innerHeight*.3),n.classList.remove(`off`),r.style.setProperty(`--ax`,Math.round(t.left+t.width/2-r.getBoundingClientRect().left)+`px`)},u=()=>I(`div`,`kick`,k(`Visite guidée · {0}/{1}`,{0:i+1,1:b3.length})),d=()=>L(`tour-quit`,k(`Quitter le tuto`),()=>_(`left`)),f=()=>{let e=b3[i];if(r.textContent=``,r.className=`tour-card `+a+(e.top||e.infoTop&&a===`info`?` top`:``),a===`tap`)r.append(u(),I(`b`,`tour-h`,A(e.name?k(e.tap,{0:k(e.name)}):k(e.tap))),d());else{let t=i===b3.length-1,n=L(`pill cop`,k(t?`Terminer`:`Suivant`),()=>{t?_(`done`):m(i+1)}),a=I(`div`,`tour-nav`);a.append(d(),n),r.append(u(),I(`b`,`tour-h`,k(e.title)),I(`p`,``,A(k(e.text))),a);try{n.focus({preventScroll:!0})}catch{}}l()},p=()=>{a===`tap`&&(a=`info`,s&&(s(),s=null),f())},m=e=>{i=e,a=`tap`,s&&(s(),s=null),U();let t=b3[i];if(t.id===`atlas`&&W.view()!==`atlas`&&W.go(`atlas`),o=document.querySelector(t.target),!o||!o.isConnected){a=`info`,f();return}let n=o,r=t.id===`atlas`?[`pointerup`,`click`]:[`click`];r.forEach(e=>n.addEventListener(e,p)),s=()=>r.forEach(e=>n.removeEventListener(e,p)),f()},h=e=>{e.key===`Escape`&&(e.stopPropagation(),_(`left`))},g=me(()=>f());x3.forEach(e=>document.addEventListener(e,c,{capture:!0,passive:!1})),document.addEventListener(`keydown`,h,!0),window.addEventListener(`resize`,l);let _=n=>{S3===_&&(S3=null,s&&s(),x3.forEach(e=>document.removeEventListener(e,c,{capture:!0})),document.removeEventListener(`keydown`,h,!0),window.removeEventListener(`resize`,l),g(),t.remove(),n!==`replaced`&&(ln({tour:n}),B(k(n===`done`?`Bonne écoute ! La visite se relance dans Collection › Réglages.`:`Visite arrêtée : elle se relance dans Collection › Réglages.`)),e&&e(n)))};S3=_,m(0)}var w3=`0x4AAAAAAGijUUklsevKJi53`,T3=`1x00000000000000000000AA`,E3=`https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit`,D3=8e3,O3=(e=location.hostname)=>/\.github\.io$/.test(e)?w3:T3,k3=()=>!/^https?:$/.test(location.protocol),A3=null;function j3(){let e=window;return e.turnstile?Promise.resolve(e.turnstile):A3||(A3=new Promise(t=>{let n=document.createElement(`script`);n.src=E3,n.async=!0,n.defer=!0;let r=setTimeout(()=>t(null),1e4);n.onload=()=>{clearTimeout(r),t(e.turnstile||null)},n.onerror=()=>{clearTimeout(r),A3=null,t(null)},document.head.appendChild(n)}),A3)}function M3(e){if(k3())return{token:async()=>null,reset:()=>{}};let t=null,n=!1,r=null,i=null,a=[],o=e=>{let t=a;a=[],t.forEach(t=>t(e))};return j3().then(a=>{if(i=a,!a)n=!0,o(null);else try{r=a.render(e,{sitekey:O3(),theme:`dark`,appearance:`interaction-only`,size:`flexible`,callback:e=>{t=e,n=!1,o(e)},"expired-callback":()=>{t=null},"error-callback":()=>(n=!0,o(null),!0)})}catch{n=!0,o(null)}}),{token:()=>t?Promise.resolve(t):n?Promise.resolve(null):new Promise(e=>{let t=setTimeout(()=>{a=a.filter(e=>e!==n),e(null)},D3),n=n=>{clearTimeout(t),e(n)};a.push(n)}),reset:()=>{if(t=null,n=!1,i&&r)try{i.reset(r)}catch{}}}}var N3=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function P3(e,t){try{let n=window.PasswordCredential;n&&navigator.credentials?.store&&navigator.credentials.store(new n({id:e,password:t,name:e})).catch(()=>{})}catch{}}function F3(e,t){let n=!1,r=async()=>{if(!n&&!t.value&&`PasswordCredential`in window&&navigator.credentials?.get){n=!0;try{let n=await navigator.credentials.get({password:!0,mediation:`optional`});n&&n.password&&!t.value&&(e.value=n.id,t.value=n.password)}catch{}}};e.addEventListener(`focus`,r),t.addEventListener(`focus`,r)}function I3(e,t){let n=I(`form`,`acc-form`);n.noValidate=!0,n.method=`post`,n.action=`#`;let r=(e,t)=>{let r=I(`label`,`pfield`);r.append(I(`span`,``,e),t),n.appendChild(r)},i=I(`input`);i.type=`email`,i.name=`email`,i.autocomplete=e===`signup`?`email`:`username`,i.inputMode=`email`,i.maxLength=254,i.required=!0,i.spellcheck=!1,i.id=`acc-email`,e===`login`&&(i.value=tp()),i.setAttribute(`autocapitalize`,`none`),i.setAttribute(`autocorrect`,`off`),i.setAttribute(`enterkeyhint`,`next`),r(k(`E-mail`),i);let a=I(`input`);a.type=`password`,a.name=`password`,a.autocomplete=e===`signup`?`new-password`:`current-password`,a.maxLength=72,a.required=!0,a.id=`acc-password`,a.setAttribute(`enterkeyhint`,`go`),e===`signup`&&(a.minLength=8,a.setAttribute(`passwordrules`,`minlength: 8; maxlength: 72;`));let o=L(`acc-eye`,k(`Afficher`),()=>{let e=a.type===`password`;a.type=e?`text`:`password`,o.textContent=k(e?`Masquer`:`Afficher`),o.setAttribute(`aria-pressed`,String(e))});o.setAttribute(`aria-pressed`,`false`);let s=I(`div`,`acc-pw`);s.append(a,o),r(k(e===`signup`?`Mot de passe · 8 caractères minimum`:`Mot de passe`),s),e===`login`&&(F3(i,a),typeof matchMedia==`function`&&matchMedia(`(pointer: coarse)`).matches&&n.appendChild(I(`p`,`acc-fine`,A(k(`Mot de passe déjà enregistré sur ton téléphone ? Touche un champ, puis choisis ton compte au-dessus du clavier : tout se remplit.`)))));let c=e!==`signup`,l=L(`acc-check`,null,()=>{c=!c,l.setAttribute(`aria-checked`,String(c)),c&&(f.textContent=``)});if(e===`signup`){l.setAttribute(`role`,`checkbox`),l.setAttribute(`aria-checked`,`false`);let e=I(`div`,`acc-terms`),t=I(`p`),r=`acc-terms-`+Math.random().toString(36).slice(2,8);t.id=r,l.setAttribute(`aria-labelledby`,r),t.append(A(k(`J'ai 15 ans ou plus et j'accepte les conditions d'utilisation et la politique de confidentialité.`))+` `,L(`acc-read`,k(`Conditions d'utilisation`),()=>uf(`terms`)),` · `,L(`acc-read`,k(`Confidentialité`),()=>uf(`privacy`))),e.append(l,t),n.appendChild(e)}let u=I(`div`,`acc-cap`);n.appendChild(u);let d=M3(u),f=I(`p`,`acc-err`);f.setAttribute(`role`,`alert`),n.appendChild(f);let p=k(e===`signup`?`Créer mon compte`:`Me connecter`),m=I(`button`,`big cop`,p);if(m.type=`submit`,n.appendChild(m),e===`signup`&&n.appendChild(I(`p`,`acc-fine`,A(k(`Ton e-mail sert seulement à te connecter. Garde bien ton mot de passe : il ne peut pas encore être réinitialisé par e-mail.`)))),t.onSwitch){let r=t.onSwitch;n.appendChild(L(`acc-switch`,k(e===`signup`?`Déjà un compte ? Se connecter`:`Pas encore de compte ? En créer un`),()=>r(e===`signup`?`login`:`signup`)))}let h=!1;return n.addEventListener(`submit`,async r=>{if(r.preventDefault(),h)return;let s=i.value.trim(),u=a.value;if(f.textContent=``,!N3.test(s)){f.textContent=k(`Cet e-mail ne semble pas valide.`),i.focus();return}if(e===`signup`?u.length<8:!u){f.textContent=k(e===`signup`?`Mot de passe trop court : au moins 8 caractères.`:`Écris ton mot de passe.`),a.focus();return}if(!c){f.textContent=k(`Coche la case pour créer ton compte.`),l.focus();return}a.type=`password`,o.textContent=k(`Afficher`),o.setAttribute(`aria-pressed`,`false`),h=!0,m.disabled=!0,m.textContent=k(`Un instant…`),n.classList.add(`busy`);let g=await d.token(),_=e===`signup`?await fm(s,u,{terms:of,terms_at:new Date().toISOString()},g):await pm(s,u,g);d.reset(),h=!1,m.disabled=!1,m.textContent=p,n.classList.remove(`busy`),_.ok?(P3(s,u),n.remove(),t.onDone(_)):f.textContent=_.why}),n}function L3(e=`login`){let t=I(`div`,`sh-pad acc-sheet`),n=e=>{t.textContent=``,t.append(I(`div`,`kick`,k(`Compte Tuneaway`)),I(`h2`,`sh-h`,k(e===`signup`?`Créer un compte`:`Se connecter`)),I(`p`,`acc-lead`,A(k(`Tes réglages et une copie de ta collection te suivent sur tous tes appareils.`))),I3(e,{onSwitch:n,onDone:e=>{U(),B(e.fresh?k(`Compte créé`):k(`Connecté`)),setTimeout(()=>{mm(`auto`)},350)}}))};n(e),H(t,{closeButton:!0})}var R3=e=>{try{let t=new Date(e),n=new Date().toDateString()===t.toDateString();return t.toLocaleString(re(),n?{hour:`2-digit`,minute:`2-digit`}:{day:`numeric`,month:`short`,hour:`2-digit`,minute:`2-digit`})}catch{return``}};function z3(e,t){return e===`sync`?k(`Envoi en cours…`):e===`wait`?k(`Modifications en attente d'envoi`):e===`behind`?k(`Une version plus récente t'attend`):e===`offline`?k(`Hors ligne : envoi au retour du réseau`):e===`conflict`?k(`Deux versions différentes : à toi de choisir`):e===`error`?k(`Le compte ne répond pas pour l'instant`):t?k(`À jour · {0}`,{0:R3(t)}):k(`À jour`)}function B3(e){if(!up())return;e.appendChild(rr(``,k(`Compte`)));let t=(t,n,r)=>{let i=I(`div`,`srow`),a=I(`div`);return a.append(I(`b`,``,t),I(`span`,``,n)),i.append(a,r),e.appendChild(i),i},n=Np();if(!n){t(k(`Compte Tuneaway`),k(`Retrouve tes réglages et ta collection sur tous tes appareils.`),L(`pill cop`,k(`Se connecter`),()=>L3(`login`)));return}t(n.email||k(`Compte Tuneaway`),k(`Connecté · réglages synchronisés`),L(`pill ghost`,k(`Se déconnecter`),async e=>{e.currentTarget.disabled=!0,await ym(),B(k(`Déconnecté · tes données restent sur ce téléphone`))})).classList.add(`acc-me`);let r=Fp();t(k(`Copie de tes données`),z3(r.status,r.at),L(`pill`,r.status===`conflict`||r.status===`behind`?k(`Choisir`):k(`Synchroniser`),e=>{e.currentTarget.disabled=!0,hm(`auto`)})),t(k(`Supprimer mon compte`),k(`Efface ton compte et sa copie en ligne. Ce téléphone garde tes données.`),L(`pill ghost`,k(`Supprimer`),()=>V3()))}function V3(){let e=I(`div`,`sh-pad`),t=I(`p`,`acc-err`);t.setAttribute(`role`,`alert`);let n=L(`big acc-danger`,k(`Supprimer définitivement`),async()=>{n.disabled=!0,t.textContent=``;let e=await bm();e.ok?(U(),B(k(`Compte supprimé · tes données restent sur ce téléphone`))):(n.disabled=!1,t.textContent=e.why)});e.append(I(`div`,`kick`,k(`Compte Tuneaway`)),I(`h2`,`sh-h`,A(k(`Supprimer ton compte ?`))),I(`p`,`acc-lead`,A(k(`Ton e-mail, tes réglages et la copie de tes données seront effacés du serveur, pour de bon. Ce qui est sur ce téléphone reste.`))),t,n,L(`big ghost`,k(`Annuler`),()=>U())),H(e,{closeButton:!0})}var H3=e=>{if(!e)return k(`un autre appareil`);let[t,n]=e.split(`-`);return(t===`ios`?`iPhone / iPad`:t===`android`?`Android`:k(`Ordinateur`))+` · `+k(n===`app`?`app installée`:`navigateur`)},U3=e=>[ie(e.hearts,`{n} coup de cœur`,`{n} coups de cœur`),ie(e.crates,`{n} playlist`,`{n} playlists`),ie(e.plays,`{n} écoute`,`{n} écoutes`)].join(` · `);function W3(e,t){let n=document.getElementById(`sheetin`);if(!n||typeof MutationObserver!=`function`)return;let r=new MutationObserver(()=>{e.isConnected||(r.disconnect(),t())});r.observe(n,{childList:!0})}function G3(e){return new Promise(t=>{let n=!1,r=e=>{n||(n=!0,t(e))},i=I(`div`,`sh-pad acc-choice`),a=(e,t,n,i)=>{let a=L(`acc-opt`,null,()=>{r(i),U()});return a.append(I(`b`,``,e),I(`span`,``,t),I(`i`,``,n)),a};i.append(I(`div`,`kick`,k(`Compte Tuneaway`)),I(`h2`,`sh-h`,A(k(`Quelle collection garder ?`))),I(`p`,`acc-lead`,A(k(`Ce téléphone et ton compte ont des données différentes. Celle que tu gardes remplace l'autre.`))),a(k(`Celle du compte`),U3(e.remote.sum),k(`Copie du {0} · {1}`,{0:R3(Date.parse(e.remote.saved_at)),1:H3(e.remote.device)}),`remote`),a(k(`Celle de ce téléphone`),U3(e.local),k(`Sur cet appareil`),`local`),I(`p`,`acc-fine`,A(k(`Dans le doute : Réglages › Sauvegarde › Exporter d'abord.`))),L(`big ghost`,k(`Plus tard`),()=>{r(null),U()})),H(i,{onClose:()=>r(null)}),W3(i,()=>r(null))})}function K3(e){return new Promise(t=>{let n=!1,r=e=>{n||(n=!0,t(e))},i=I(`div`,`sh-pad`);i.append(I(`div`,`kick`,k(`Compte Tuneaway`)),I(`h2`,`sh-h`,A(k(`Ta collection a changé ailleurs`))),I(`p`,`acc-lead`,A(k(`Une version plus récente vient de {0} ({1}). Mettre ce téléphone à jour ? L'app se recharge.`,{0:H3(e.device),1:R3(Date.parse(e.saved_at))}))),L(`big cop`,k(`Mettre à jour`),()=>{r(!0),U()}),L(`big ghost`,k(`Plus tard`),()=>{r(!1),U()})),H(i,{onClose:()=>r(!1)}),W3(i,()=>r(!1))})}Ip({conflict:G3,update:K3});var q3=!1;async function J3(e,t=!1){if(q3)return!1;q3=!0;try{let e=await w4();return(!t||e.own||e.want)&&B(k(`Synchro Discogs : +{0} vinyles, +{1} recherchés`,{0:e.own,1:e.want})),(e.sentC||e.sentW)&&setTimeout(()=>B(k(`Envoyés vers Discogs : {0}`,{0:e.sentC+e.sentW})),t&&!(e.own||e.want)?0:2600),!0}catch{return t||B(k(`Discogs ne répond pas pour l'instant. Réessaie dans un moment.`)),!1}finally{q3=!1,e&&e()}}function Y3(e,t){if(!r4())return;let n=(t,n,r)=>{let i=I(`div`,`srow`),a=I(`div`);a.append(I(`b`,``,t),I(`span`,``,n)),i.append(a,r),e.appendChild(i)};e.appendChild(rr(``,`Discogs`));let r=i4();if(!r){o4()&&n(k(`Liaison en cours…`),k(`Autorise Tuneaway sur Discogs, puis reviens ici.`),L(`pill ghost`,k(`Vérifier`),async()=>{await c4()?(B(k(`Discogs lié : {0}`,{0:i4().user})),t(),J3(t)):B(k(`Liaison en cours…`))})),n(k(`Lier mon compte Discogs`),k(`Importe ta collection et ta wantlist, et ajoute des disques depuis Tuneaway.`),L(`pill`,k(`Lier`),()=>location.assign(s4())));return}let i=L(`pill`,k(q3?`Synchro…`:`Synchroniser`),async()=>{i.disabled=!0,i.textContent=k(`Synchro…`),await J3(t)});i.disabled=q3,n(k(`Compte Discogs : {0}`,{0:r.user}),(r.sync?k(`Dernière synchro : {0}`,{0:ce(r.sync)}):k(`Pas encore synchronisé.`))+` · `+k(`automatique toutes les 6 h`),i);let a=L(`sw`+(d4()?` on`:``),null,()=>{let e=!d4();f4(e),a.classList.toggle(`on`,e),a.setAttribute(`aria-pressed`,String(e))});a.setAttribute(`aria-pressed`,String(d4())),a.setAttribute(`aria-label`,k(`Envoyer mes ajouts vers Discogs`)),a.appendChild(I(`i`)),n(k(`Envoyer mes ajouts vers Discogs`),k(`Un vinyle ou une wishlist ajoutés ici avec leur édition vont aussi sur Discogs. Rien n'est jamais retiré.`),a);let o=L(`pill ghost`,k(`Délier`),()=>{o.dataset.a?(u4(),B(k(`Discogs délié.`)),t()):(o.dataset.a=`1`,o.textContent=k(`Confirmer`))});n(k(`Délier Discogs`),k(`Tuneaway oublie l'accès ; les disques déjà importés restent.`),o),e.appendChild(I(`p`,`fine`,k(`Pour retirer aussi l'autorisation côté Discogs : Discogs › Paramètres › Applications.`)))}function X3(e){if(!r4())return;a4(e);let t=new URLSearchParams(location.search),n=t.get(`dgs`);if(n){t.delete(`dgs`),t.delete(`why`),t.delete(`msg`);try{history.replaceState(null,``,location.pathname+(t.toString()?`?`+t:``)+location.hash)}catch{}}let r=async t=>{if(o4())await c4()&&(B(k(`Discogs lié : {0}`,{0:i4().user})),J3(e));else if(t&&n===`ok`&&!i4()){let e=I(`div`);e.append(I(`p`,`sh-sub`,k(`C'est fait ! Reviens dans l'app Tuneaway : la liaison s'y termine toute seule.`)),L(`big cop`,`OK`,()=>U())),H(e,{half:!0})}},i=()=>{navigator.onLine!==!1&&y4()&&J3(e,!0)};n===`no`||n===`err`?(l4(),B(k(n===`no`?`Liaison Discogs annulée.`:`Discogs n'a pas pu être lié. Réessaie.`))):r(!!n),setTimeout(i,6e3),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&(i4(),r(!1),i())});let a=null;Ie(e=>{e===`vinyl`&&d4()&&!q3&&(a&&clearTimeout(a),a=setTimeout(async()=>{a=null;let e=await v4();e.c+e.w&&B(k(`Envoyés vers Discogs : {0}`,{0:e.c+e.w}))},5e3))})}var Z3=gi,Q3=()=>({kind:`log`,...ae(j(`Déjà écouté`))});async function $3(e){let t={y0:e.y,year:e.y,sc:e.sc,genre:e.g,cc2:e.c};if(e.id)return{id:e.id,t:e.al,a:e.a,cover:e.cover,src:e.src||null,url:null,...t};let n=await Z3({a:e.a,t:e.al,y:e.y},-9).catch(()=>null);return n?{...n,...t}:null}async function e6(e,t){let n=await $3(e);n?t?(U(),W.play(n,{autoplay:!0,ctx:Q3()})):rg(n,{ctx:Q3()}):B(k(`Disque introuvable en écoute pour l'instant`))}function t6(){let e=I(`div`,`hs-row`);return Yt(12).forEach(t=>{let n=L(`hs-card`,null,()=>void e6(t,!1));n.append(V({cover:t.cover,a:t.a,t:t.al}),I(`b`,``,t.al),I(`span`,``,t.a)),e.appendChild(n)}),e}function n6(e){let t=L(`lrow`,null,()=>void e6(e,!0)),n=I(`div`);return t.setAttribute(`aria-label`,k(`Écouter {0} sur la platine`,{0:e.al})),n.append(I(`b`,``,e.al),I(`span`,``,[e.a,e.y,e.c?B6(e.c):null].filter(Boolean).join(` · `))),t.append(V({cover:e.cover,a:e.a,t:e.al}),n,I(`i`,`hs-t`,new Date(e.t).toLocaleTimeString(re(),{hour:`2-digit`,minute:`2-digit`}))),t}var r6=e=>{let t=new Date(e);return+new Date(t.getFullYear(),t.getMonth(),t.getDate())};function i6(e){let t=Math.round((r6(Date.now())-e)/864e5);return t===0?k(`Aujourd'hui`):t===1?k(`Hier`):ce(e,{weekday:`long`,day:`numeric`,month:`long`,...new Date(e).getFullYear()===new Date().getFullYear()?{}:{year:`numeric`}})}function a6(){let e=Jt(),t=I(`div`,`hs`),n=I(`div`,`sh-pad`);n.append(I(`div`,`kick`,ie(e.length,`{n} écoute`,`{n} écoutes`)),I(`h2`,`sh-h`,k(`Journal d'écoute`)));let r=I(`input`);r.type=`search`,r.placeholder=k(`Artiste, disque, pays, année…`),r.setAttribute(`aria-label`,r.placeholder),r.enterKeyHint=`search`,r.autocomplete=`off`;let i=I(`div`,`inrow`);i.appendChild(r),n.appendChild(i);let a=I(`div`);t.append(n,a);let o=60,s=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),c=()=>{a.textContent=``;let t=s(r.value).split(/\s+/).filter(Boolean),n=t.length?e.filter(e=>{let n=s([e.al,e.a,e.y,e.c?B6(e.c):``].join(` `));return t.every(e=>n.includes(e))}):e,i=0;n.slice(0,o).forEach(e=>{let t=r6(e.t);t!==i&&(i=t,a.appendChild(I(`div`,`kick hs-day`,i6(t)))),a.appendChild(n6(e))}),n.length||a.appendChild(I(`p`,`empty sm`,k(`Rien dans ton journal pour cette recherche.`))),n.length>o&&a.appendChild(L(`big ghost`,k(`Voir plus`),()=>{o+=100,c()}))};r.addEventListener(`input`,()=>{o=60,c()}),c(),H(t,{tall:!0,closeButton:!0})}var o6=`#F4F4F5`,s6=`#8A8A93`,c6=`#FF6B1F`,l6=`#09090B`,u6=`"Inter Tight Variable",-apple-system,"Helvetica Neue",Arial,sans-serif`,d6=`"JetBrains Mono Variable",ui-monospace,Menlo,monospace`,f6=null,p6=()=>f6=f6||fetch(`geo/countries-110m.json`).then(e=>e.json()).then(e=>{let t=Hl(e,e.objects.countries);return t.features=t.features.filter(e=>Number(e.id)!==10),t}).catch(e=>{throw f6=null,e});function m6(e,t,n,r,i,a,o=1){let s=Pl().scale(i/(2*Math.PI)).rotate([-11,0]).translate([n+i/2,0]),c=r-s([11,80])[1];s.translate([n+i/2,c]);let l=ul(s,e);t&&(e.beginPath(),t.features.forEach(e=>l(e)),e.fillStyle=`#26262B`,e.fill(),e.strokeStyle=`#3F3F46`,e.lineWidth=.7*o,e.stroke()),e.strokeStyle=c6,e.globalAlpha=.6,e.lineWidth=1.2*o,e.beginPath();for(let t=1;t<a.length;t++){let n=ac(a[t-1],a[t]),r=NaN;for(let t=0;t<=24;t++){let a=s(n(t/24));t&&Math.abs(a[0]-r)<i/2?e.lineTo(a[0],a[1]):e.moveTo(a[0],a[1]),r=a[0]}}e.stroke(),e.globalAlpha=1,e.fillStyle=c6,new Set(a.map(e=>e.join())).forEach(t=>{let n=s(t.split(`,`).map(Number));e.beginPath(),e.arc(n[0],n[1],3.2*o,0,7),e.fill()})}async function h6(e,t,n,r){try{await Promise.all([document.fonts.load(`800 80px ${u6}`),document.fonts.load(`500 28px ${d6}`)])}catch{}let i=document.createElement(`canvas`);i.width=e,i.height=t;let a=i.getContext(`2d`);return a.fillStyle=l6,a.fillRect(0,0,e,t),a.fillStyle=c6,a.fillRect(0,0,e,250),a.textBaseline=`alphabetic`,g6(a,n.toUpperCase(),80,100,500,28,l6,{font:d6}),g6(a,r,76,195,800,92,l6,{max:e-150}),{cv:i,c:a}}function g6(e,t,n,r,i,a,o,s={}){let c=a;do e.font=`${i} ${c}px ${s.font||`"Inter Tight Variable",-apple-system,"Helvetica Neue",Arial,sans-serif`}`,c-=2;while(s.max&&c>20&&e.measureText(t).width>s.max);return e.fillStyle=o,e.fillText(t,n,r),e.measureText(t).width}var _6=e=>new Promise(t=>e.toBlob(t,`image/png`));async function v6(e,t,n,r){let i=new File([e],t,{type:n});try{if(navigator.canShare&&navigator.canShare({files:[i]})){await navigator.share({files:[i],text:r});return}}catch(e){if(e?.name===`AbortError`)return}let a=document.createElement(`a`);a.href=URL.createObjectURL(e),a.download=t,document.body.appendChild(a),a.click(),setTimeout(()=>{URL.revokeObjectURL(a.href),a.remove()},1500)}var y6=new Map(Yl.map(e=>[e.c,e.ll]));function b6(e){let t=e.sc?Va.get(e.sc)||Ru.get(e.sc):null;return t&&t.ll||e.g&&Ru.get(e.g)?.ll||e.c&&y6.get(e.c)||null}function x6(e,t){let n=new Map;return e.forEach(e=>{let r=t(e);r!=null&&r!==``&&n.set(r,(n.get(r)||0)+1)}),[...n].map(([e,t])=>({v:e,n:t})).sort((e,t)=>t.n-e.n)}function S6(e,t){let n=e.filter(e=>new Date(e.t).getFullYear()===t).sort((e,t)=>t.t-e.t),r=n.slice().reverse(),i=[];r.forEach(e=>{let t=b6(e),n=i[i.length-1];t&&!(n&&n[0]===t[0]&&n[1]===t[1])&&i.push(t)});let a=0;for(let e=1;e<i.length;e++)a+=td(i[e-1],i[e])*6371;let o=e=>{let t=new Date(e);return Math.round(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5)},s=[...new Set(r.map(e=>o(e.t)))],c=+!!s.length,l=c;for(let e=1;e<s.length;e++)l=s[e]===s[e-1]+1?l+1:1,c=Math.max(c,l);let u=x6(n,e=>e.k),d=u[0]&&n.find(e=>e.k===u[0].v)||null;return{year:t,n:n.length,discs:u.length,days:s.length,countries:x6(n,e=>e.c),genres:x6(n,e=>e.sc||(e.g&&!/^(music|musique|ミュージック)$/i.test(e.g)?e.g:null)),artists:x6(n,e=>e.a),decades:x6(n,e=>e.y?Math.floor(e.y/10)*10:null).sort((e,t)=>e.v-t.v),km:Math.round(a),route:i,first:r[0]||null,last:n[0]||null,top:u[0]&&u[0].n>1?d:null,run:c,month:x6(n,e=>new Date(e.t).getMonth())[0]?.v??null}}var C6=e=>{let t=new Map;return e.forEach(e=>{let n=new Date(e.t).getFullYear();t.set(n,(t.get(n)||0)+1)}),[...t].sort((e,t)=>t[0]-e[0]).map(([e,t])=>({y:e,n:t}))},w6=e=>Va.get(e)?.nom||Ru.get(e)?.nom||e,T6=Ua,E6=40075;function D6(){let e=C6(Jt()),t=new Date().getFullYear(),n=e.find(e=>e.n>=5),r=e.find(e=>e.y===t)?.n||0,i=L(`rc-card`,null,()=>n&&j6(n.y)),a=I(`div`);return a.append(I(`span`,`kick`,k(`Ton année`)),I(`b`,``,String(n?n.y:t))),a.appendChild(I(`span`,``,n?ie(n.n,`{n} disque, un tour du monde`,`{n} disques, un tour du monde`):ie(5-r,`Encore {n} disque à écouter pour l'ouvrir`,`Encore {n} disques à écouter pour l'ouvrir`))),i.append(a,I(`i`,``,n?`→`:r+`/5`)),i.disabled=!n,i}function O6(e,t,n=5){let r=I(`div`,`rc-bars`),i=Math.max(1,...e.map(e=>e.n));return e.slice(0,n).forEach((e,n)=>{let a=I(`div`,`rc-bar`+(e.n===i?` top`:``)),o=I(`i`);o.style.setProperty(`--w`,Math.round(e.n/i*100)+`%`),o.style.setProperty(`--d`,n*60+`ms`),a.append(I(`span`,``,t(e.v)),I(`b`,``,String(e.n)),o),r.appendChild(a)}),r}var k6=(e,t)=>{let n=I(`div`,`rc-big`);return n.append(I(`b`,``,e),I(`span`,``,t)),n},A6=null;function j6(e){if(A6)return;let t=S6(Jt(),e),n=I(`section`,`recap`);n.setAttribute(`role`,`dialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-label`,k(`Ton année`)+` `+e),(document.getElementById(`app`)||document.body).appendChild(n),A6=n;let r=[`views`,`mini`,`tabs`].map(e=>document.getElementById(e)).filter(e=>!!e);r.forEach(e=>{e.inert=!0});let i=Jt().filter(t=>new Date(t.t).getFullYear()===e),a=(e,t)=>{let n=L(`rc-disc`,null,async t=>{t.stopPropagation();let n=await $3(e);n?(d(),W.play(n,{autoplay:!0,ctx:{kind:`log`,...ae(j(`Ton année`))}})):B(k(`Disque introuvable en écoute pour l'instant`))}),r=I(`div`);return r.append(I(`span`,`kick`,t),I(`b`,``,e.al),I(`span`,``,e.a)),n.append(V({cover:e.cover,a:e.a,t:e.al}),r),n.setAttribute(`aria-label`,k(`Écouter {0} sur la platine`,{0:e.al})),n},o=[{kick:k(`Ton année`),h:String(e),draw:e=>{let n=I(`div`,`rc-mosaic`);Yt(9,i).forEach(e=>n.appendChild(V({cover:e.cover,a:e.a,t:e.al}))),e.append(n,k6(M(t.discs),t.discs>1?k(`disques différents`):k(`disque`))),e.appendChild(I(`p`,`rc-p`,A(ie(t.days,`sur {n} jour d'écoute`,`sur {n} jours d'écoute`)+(t.run>1?` · `+k(`jusqu'à {0} jours d'affilée`,{0:t.run}):``))))}}];if(t.route.length>1&&o.push({kick:k(`Ton voyage`),h:k(`{0} km sans bouger`,{0:M(t.km)}),draw:e=>{let n=I(`canvas`,`rc-map`);e.append(n,I(`p`,`rc-p`,A(t.km>=E6?k(`D'un disque à l'autre, tu as fait {0} fois le tour de la Terre.`,{0:M(Math.round(t.km/E6*10)/10)}):k(`La distance entre les lieux de naissance de tes disques, dans l'ordre où tu les as écoutés.`))));let r=e=>{let r=n.clientWidth||353,i=Math.min(3,devicePixelRatio||1);n.width=r*i,n.height=Math.round(r*.57)*i,m6(n.getContext(`2d`),e,0,0,n.width,t.route,i)};requestAnimationFrame(()=>p6().then(r,()=>r(null)))}}),t.countries.length&&o.push({kick:k(`Tes pays`),h:B6(t.countries[0].v),draw:e=>{e.append(k6(String(t.countries.length),t.countries.length>1?k(`pays écoutés`):k(`pays écouté`)),O6(t.countries,B6))}}),t.genres.length&&o.push({kick:k(`Tes genres`),h:w6(t.genres[0].v),draw:e=>{e.append(k6(String(t.genres.length),t.genres.length>1?k(`genres différents`):k(`genre`)),O6(t.genres,w6))}}),t.decades.length){let e=t.decades.reduce((e,t)=>t.n>e.n?t:e);o.push({kick:k(`Ton époque`),h:k(`Les {0}`,{0:T6(e.v)}),draw:n=>{let r=I(`div`,`rc-cols`),i=e.n;t.decades.forEach((t,n)=>{let a=I(`div`,t===e?`top`:``),o=I(`i`);o.style.setProperty(`--h`,Math.max(4,Math.round(t.n/i*100))+`%`),o.style.setProperty(`--d`,n*60+`ms`);let s=I(`div`);s.appendChild(o),a.append(I(`b`,``,String(t.n)),s,I(`span`,``,(t.v>=2e3?t.v:String(t.v).slice(2))+`s`)),r.appendChild(a)}),n.appendChild(r)}})}o.push({kick:k(`Ton artiste`),h:t.artists[0]?.v||``,draw:e=>{let n=t.artists[0],r=i.find(e=>e.a===n.v);if(e.appendChild(I(`p`,`rc-p`,ie(n.n,`{n} écoute cette année`,`{n} écoutes cette année`))),e.appendChild(a(t.top||r,t.top?k(`Le disque le plus écouté`):k(`Son dernier disque passé`))),t.first&&t.first!==(t.top||r)&&e.appendChild(a(t.first,k(`Le tout premier, le {0}`,{0:ce(t.first.t,{day:`numeric`,month:`long`})}))),t.artists.length>2){let n=O6(t.artists,e=>e);n.classList.add(`more`),e.appendChild(n)}}}),o.push({kick:k(`À partager`),h:k(`Ton année en une image`),draw:n=>{let r=new Image;r.className=`rc-img`,r.alt=k(`Ton année en une image`);let i=null,a=``,o=L(`big cop`,null,async t=>{t.stopPropagation(),i&&await v6(i,`tuneaway-${e}.png`,`image/png`,k(`Mon année {0} sur Tuneaway`,{0:e}))});o.innerHTML=z.share+`<span></span>`,o.querySelector(`span`).textContent=k(`Partager l'image`),o.disabled=!0,n.append(r,o),M6(t).then(e=>{i=e,e&&(a=URL.createObjectURL(e),r.src=a,r.onload=()=>URL.revokeObjectURL(a),o.disabled=!1)})}});let s=0,c=I(`header`,`rc-top`),l=I(`div`,`qz-bar`),u=I(`div`,`rc-body`);o.forEach(()=>l.appendChild(I(`i`)));let d=()=>{n.remove(),A6=null,r.forEach(e=>{e.inert=!1}),document.removeEventListener(`keydown`,m)};c.append(l,R(`ib`,z.x,k(`Fermer`),d)),n.append(c,u);let f=()=>{[...l.children].forEach((e,t)=>{e.className=t<s?`ok`:t===s?`on`:``});let e=o[s];u.textContent=``;let t=I(`div`,`rc-page`);t.append(I(`div`,`kick`,e.kick),I(`h1`,``,e.h)),e.draw(t),u.appendChild(t),u.scrollTop=0;let r=I(`div`,`rc-nav`);s&&r.appendChild(L(`big ghost`,k(`Retour`),()=>{s--,f()})),r.appendChild(L(`big `+(s===o.length-1?`ghost`:`cop`),s===o.length-1?k(`Fermer`):k(`Suite`),()=>p())),n.querySelector(`.rc-nav`)?.remove(),n.appendChild(r)},p=()=>{s===o.length-1?d():(s++,f())};u.addEventListener(`click`,e=>{if(e.target.closest(`button,a`))return;let t=u.getBoundingClientRect();(e.clientX-t.left)/t.width<.3?s&&(s--,f()):s<o.length-1&&p()});let m=e=>{e.key===`Escape`?d():e.key===`ArrowRight`&&s<o.length-1?p():e.key===`ArrowLeft`&&s&&(s--,f())};document.addEventListener(`keydown`,m),f()}async function M6(e){let{cv:t,c:n}=await h6(1080,1920,`Tuneaway`+(F.name?` · `+F.name:``),k(`Mon année {0}`,{0:e.year}));m6(n,await p6().catch(()=>null),40,338,1e3,e.route,2.4),g6(n,M(e.km)+` km`,76,1040,800,132,o6,{max:930}),g6(n,k(`d'un disque à l'autre`).toUpperCase(),80,1090,500,28,s6,{font:d6,max:920}),[[e.discs,e.discs>1?k(`disques`):k(`disque`)],[e.countries.length,k(`pays`)],[e.genres.length,k(`genres`)]].forEach(([e,t],r)=>{let i=80+r*320;g6(n,M(e),i-4,1250,800,110,c6,{max:300}),g6(n,t.toUpperCase(),i,1294,500,26,s6,{font:d6,max:300})});let r=e.decades.length?e.decades.reduce((e,t)=>t.n>e.n?t:e):null;return[[k(`Pays`),e.countries[0]&&B6(e.countries[0].v)],[k(`Genre`),e.genres[0]&&w6(e.genres[0].v)],[k(`Époque`),r&&T6(r.v)],[k(`Artiste`),e.artists[0]?.v]].filter(e=>e[1]).forEach(([e,t],r)=>{let i=1410+r*104;n.fillStyle=`#26262B`,n.fillRect(80,i-62,920,2),g6(n,e.toUpperCase(),80,i,500,26,s6,{font:d6}),g6(n,String(t),330,i+6,800,48,o6,{max:670})}),g6(n,`TUNEAWAY.GITHUB.IO`,80,1850,500,26,c6,{font:d6}),_6(t)}var N6=t({squarePhoto:()=>X6}),P6=[[`bib`,j(`Bibliothèque`)],[`pass`,j(`Passeport`)],[`crates`,j(`Playlists`)],[`set`,j(`Réglages`)]],F6=gi,I6=Or,L6=e=>{let t=Va.get(e);return t?t.nom:Ru.get(e)?.nom||e},R6=Ua,z6=Object.fromEntries(Yl.map(e=>[e.c,e.name])),B6=e=>fe(e,z6[e]||e),V6=null,H6=null,U6=[`bib`,`pass`,`crates`,`set`].includes(String(F.collTab))?F.collTab:`bib`,W6=`hearts`;function G6(e){V6=e,Ie(()=>{W.view()===`coll`&&K6()}),Ap(()=>{W.view()===`coll`&&U6===`set`&&K6()}),X3(()=>{W.view()===`coll`&&U6===`set`&&K6()})}function K6(e){if(!V6)return;e&&(e===`side`||e===`hearts`||e===`vinyls`?(U6=`bib`,W6=e,nb=W6):[`bib`,`pass`,`crates`,`set`].includes(e)&&(U6=e),H6=null,F.collTab=U6,ke());let t=V6,n=t.scrollTop;t.textContent=``;let r=I(`header`,`vhead`),i=I(`div`);i.append(I(`div`,`kick`,Np()?k(`Tuneaway · avec ton compte`):k(`Tuneaway · sur cet appareil`)),I(`h1`,``,k(`Collection`))),r.appendChild(i),t.appendChild(r),t.appendChild(J6());let a=I(`div`,`seg coll`),o={bib:Ke().length+Be().length+Tt().length,crates:ft().length};P6.forEach(([e,t])=>{let n=L(U6===e?`on`:``,null,()=>{U6=e,H6=null,F.collTab=e,ke(),K6()});n.append(I(`span`,``,k(t))),o[e]&&n.append(I(`i`,``,String(o[e]))),a.appendChild(n)}),t.appendChild(a);let s=I(`div`,`cbody`);t.appendChild(s),U6===`bib`?tb(s):U6===`crates`?sb(s):U6===`pass`?rb(s):db(s),t.scrollTop=n}function q6(e=`avatar`){let t=on(),n=I(`div`,e);if(t.photo){let e=new Image;e.alt=``,e.src=t.photo,n.appendChild(e)}else n.textContent=(F.name||`?`).trim().slice(0,1).toUpperCase()||`?`;return n}function J6(){let e=on(),t=Sf(),n=I(`section`,`pcard`),r=I(`div`,`ptop`),i=I(`div`,`pwho`);i.append(I(`b`,``,F.name||k(`Ton pseudo`)),I(`span`,`pstatus`,e.status||k(`Ajoute un statut`))),r.append(q6(),i,L(`pill`,k(`Modifier`),()=>Z6())),n.appendChild(r),e.bio&&n.appendChild(I(`p`,`pbio`,e.bio));let a=I(`div`,`pgrade`);a.append(I(`span`,`kick`,k(`Grade`)),I(`span`,`gbadge g`+t.grade.tier,k(t.grade.name)));let o=L(`pinfo`,null,()=>Y6(!0));o.innerHTML=z.info,o.append(I(`span`,``,k(`Infos`))),o.setAttribute(`aria-label`,k(`Voir tous les grades`)),a.appendChild(o),n.appendChild(a);let s=I(`div`,`pstats`);[[t.xp.toLocaleString(re()),`XP`],[String(t.a.countries),k(`Pays`)],[String(t.variety),k(`Variété /100`)]].forEach(([e,t])=>{let n=I(`div`,`pstat`+(e.length>4?` long`:``));n.append(I(`b`,``,e),I(`span`,``,t)),s.appendChild(n)}),n.appendChild(s);let c=I(`div`,`xpbar`),l=I(`i`);l.style.width=Math.round(t.grade.pct*100)+`%`,c.appendChild(l),n.appendChild(c);let u=I(`div`,`pnext`);return u.append(I(`span`,``,t.grade.next?k(`Encore {0} XP pour « {1} »`,{0:t.grade.need.toLocaleString(re()),1:k(t.grade.next)}):k(`Grade maximal atteint`)),L(`lnk xphow`,k(`Comment gagner ›`),()=>Y6())),n.appendChild(u),n}function Y6(e=!1){let t=Sf(),n=I(`div`,`sh-pad xpsh`);n.append(I(`div`,`kick`,k(`Grade de collectionneur`)),I(`h2`,`sh-h`,k(t.grade.name)+` · `+t.xp.toLocaleString(re())+` XP`));let r=I(`div`),i=I(`div`);n.append(...e?[i,r]:[r,i]),e&&r.appendChild(rr(``,k(`Comment gagner de l'XP`))),r.appendChild(I(`p`,`fine`,k(`Calculé à partir de ce que tu fais vraiment dans Tuneaway, sur ton téléphone. Chaque chose ne compte qu'une fois (un même disque réécouté ne rapporte rien de plus).`)));let a=I(`div`,`xprules`);hf.forEach(([e,n,r])=>{let i=I(`div`,`xprule`);i.append(I(`span`,``,k(r)),I(`b`,``,`+`+n),I(`i`,``,String(t.a[e]))),a.appendChild(i)}),r.appendChild(a),t.grade.next&&i.appendChild(I(`p`,`fine`,k(`Encore {0} XP pour « {1} »`,{0:t.grade.need.toLocaleString(re()),1:k(t.grade.next)}))),i.appendChild(rr(``,k(`Les grades`),pf.length));let o=I(`div`,`glist`);pf.forEach(([e,n],r)=>{let i=I(`div`,`grow`+(r===t.grade.i?` on`:r<t.grade.i?` done`:``));i.append(I(`em`,``,String(r+1)),I(`span`,`gbadge g`+mf(r),k(e)),I(`i`,``,r===t.grade.i?k(`Ton grade`):(r<t.grade.i?`✓ `:``)+n.toLocaleString(re())+` XP`)),o.appendChild(i)}),i.appendChild(o),n.appendChild(I(`p`,`fine`,k(`Variété musicale (0 à 100) : nombre de pays, de décennies, de genres et de familles de genres que tu as explorés.`))),H(n,{tall:!0,closeButton:!0}),e&&t.grade.i>5&&requestAnimationFrame(()=>{let e=o.querySelector(`.grow.on`),t=document.getElementById(`sheet`);e&&t&&(t.scrollTop+=e.getBoundingClientRect().top-t.getBoundingClientRect().top-t.clientHeight*.4)})}function X6(e,t=256){return new Promise((n,r)=>{let i=URL.createObjectURL(e),a=new Image;a.onload=()=>{let e=Math.min(a.naturalWidth,a.naturalHeight),o=document.createElement(`canvas`);o.width=o.height=t;let s=o.getContext(`2d`);s?(s.drawImage(a,(a.naturalWidth-e)/2,(a.naturalHeight-e)/2,e,e,0,0,t,t),URL.revokeObjectURL(i),n(o.toDataURL(`image/jpeg`,.82))):(URL.revokeObjectURL(i),r(Error(`canvas`)))},a.onerror=()=>{URL.revokeObjectURL(i),r(Error(`image`))},a.src=i})}function Z6(){let e=on(),t=I(`div`,`sh-pad pedit`);t.append(I(`div`,`kick`,Np()?k(`Profil`):k(`Profil · sur cet appareil`)),I(`h2`,`sh-h`,k(`Modifier mon profil`)));let n=I(`div`,`pphoto`),r=I(`div`);r.appendChild(q6(`avatar big`)),n.appendChild(r);let i=I(`input`);i.type=`file`,i.accept=`image/*`,i.hidden=!0;let a,o=L(`pill`,k(`Choisir une photo`),()=>i.click()),s=L(`pill ghost`,k(`Retirer`),()=>{a=null,r.textContent=``;let e=I(`div`,`avatar big`);e.textContent=(F.name||`?`).slice(0,1).toUpperCase(),r.appendChild(e)});i.addEventListener(`change`,async()=>{let e=i.files&&i.files[0];if(e)try{a=await X6(e),r.textContent=``;let t=I(`div`,`avatar big`),n=new Image;n.src=a,t.appendChild(n),r.appendChild(t)}catch{B(k(`Cette image n'a pas pu être lue`))}});let c=I(`div`,`togs`);c.append(o,s),n.append(c,i),t.appendChild(n);let l=(e,n)=>{let r=I(`label`,`pfield`);return r.append(I(`span`,``,e),n),t.appendChild(r),n},u=I(`input`);u.value=F.name||``,u.maxLength=30,u.placeholder=k(`Ton pseudo`),u.setAttribute(`autocomplete`,`nickname`),l(k(`Pseudo (signe aussi tes playlists partagées)`),u);let d=I(`input`);d.value=e.status,d.maxLength=60,d.placeholder=k(`Ex. En train de digger la City Pop`),l(k(`Statut`),d);let f=I(`textarea`);f.value=e.bio,f.maxLength=160,f.rows=3,f.placeholder=k(`Quelques mots sur tes goûts`),l(`Bio`,f),t.appendChild(I(`p`,`fine`,Np()?k(`Avec ton compte, une copie de ton profil est gardée en ligne, pour toi seul. Ton pseudo et ta photo ne sont montrés que si tu partages quelque chose (playlist, passeport).`):k(`Tout reste sur ton téléphone. Ton pseudo et ta photo ne quittent l'appareil que si tu partages quelque chose (playlist, passeport).`))),t.appendChild(L(`big cop`,k(`Enregistrer`),()=>{sn({name:u.value,status:d.value,bio:f.value,...a===void 0?{}:{photo:a}})?(U(),B(k(`Profil enregistré`)),K6()):B(k(`Pas assez de place pour la photo sur ce téléphone`))})),H(t,{tall:!0,closeButton:!0})}var Q6={hearts:4,side:6,vinyls:4},$6=null,eb=`t`;function tb(e){let t=Ke(),n=Be(),r=Tt();if(Jt().length){let t=rr(``,k(`Écoutés récemment`));t.classList.add(`hs-head`),t.appendChild(L(`lnk`,k(`Journal`),()=>a6())),e.append(t,t6())}if(!t.length&&!n.length&&!r.length){e.appendChild(Gn({icon:z.vinyl,title:k(`Ta bibliothèque est vide`),text:k(`Pendant l'écoute, le cœur garde un morceau et le marque-page met un disque de côté. Sur la fiche vinyle (Shop) : « Je l'ai ».`)}));let t=I(`div`,`deck-ways`);t.append(L(`pill cop`,k(`Écouter le disque du jour`),()=>W.go(`deck`)),L(`pill ghost`,k(`Ouvrir l'Atlas`),()=>W.go(`atlas`))),Jt().length||e.appendChild(t);return}let i=(t,n,r)=>{let i=rr(``,n,r||null);i.classList.add(`bibsec`),i.dataset.shelf=t,r>Q6[t]&&i.appendChild(L(`lnk`,k($6===t?`Réduire`:`Tout voir`),()=>{$6=$6===t?null:t,K6()})),e.appendChild(i)},a=(e,t)=>$6===e?eb===`a`?t.slice().sort((e,t)=>e.a.localeCompare(t.a,re(),{sensitivity:`base`})):eb===`y`?t.slice().sort((e,t)=>(e.y0||e.year||9999)-(t.y0||t.year||9999)):t:t.slice(0,Q6[e]),o=(t,n)=>{if($6!==t)return;let r=I(`div`,`bibtools`),i=I(`input`),a=I(`div`,`togs`);i.type=`search`,i.placeholder=k(`Filtrer…`),i.setAttribute(`aria-label`,k(`Filtrer cette liste`)),i.autocomplete=`off`,i.enterKeyHint=`search`;let o=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase();i.addEventListener(`input`,()=>{let e=o(i.value.trim());n().forEach(t=>{t.hidden=!!e&&!o(t.textContent||``).includes(e)})}),[[`t`,k(`Récents`)],[`a`,k(`Artiste`)],[`y`,k(`Année`)]].forEach(([e,t])=>a.appendChild(L(`tog`+(eb===e?` on`:``),t,()=>{eb=e,K6()}))),r.append(i,a),e.appendChild(r)},s=t=>e.appendChild(I(`p`,`empty sm bibhint`,t));if(i(`hearts`,k(`Coups de cœur`),t.length),t.length){let n=I(`div`);o(`hearts`,()=>[...n.querySelectorAll(`.hrow`)]),g3(n,void 0,a(`hearts`,t)),e.appendChild(n)}else s(k(`Pendant l'écoute, touche le cœur à gauche de « Précédent » : le morceau arrive ici.`));if(i(`side`,k(`Mis de côté`),n.length),n.length){let t=I(`div`,`grid3`);o(`side`,()=>[...t.children]),a(`side`,n).forEach(e=>{let n=e,r=L(`acard`,null,()=>rg(n,{ctx:{kind:`side`,...ae(j(`Mis de côté`))}}));r.appendChild(V(n));let i=I(`div`,`am`);i.append(I(`b`,``,n.t),I(`span`,``,n.a)),r.appendChild(i),t.appendChild(r)}),e.appendChild(t)}else s(k(`Touche le marque-page à droite de « Suivant » sur la platine pour garder un disque ici.`));i(`vinyls`,k(`Mes vinyles`),r.length);let c=[];if(r.length&&o(`vinyls`,()=>c),r.length?a(`vinyls`,r).forEach(t=>{let n=t,r=bt(t),i=L(`lrow`,null,()=>W.shop(n)),a=I(`div`);a.append(I(`b`,``,n.t),I(`span`,``,n.a+` · `+(r?[r.y,r.c,r.label].filter(Boolean).join(` · `):k(`édition non précisée`)))),i.append(V(n),a),e.appendChild(i),c.push(i)}):s(k(`Sur la fiche vinyle d'un disque (Shop) : « Je l'ai — cette édition ».`)),e.appendChild(I(`div`,`bibgap`)),e.appendChild(Wn(k(`Hors ligne : pochettes et notes oui, l'écoute non.`),k(`Les pochettes et les notes restent consultables hors ligne. L'écoute, elle, demande du réseau (les extraits ne peuvent pas être stockés).`))),nb){let t=e.querySelector(`.bibsec[data-shelf="${nb}"]`);nb=null,t&&t.scrollIntoView&&requestAnimationFrame(()=>t.scrollIntoView({block:`start`}))}}var nb=null;function rb(e){let t=Sf(),n=en(),r=I(`section`,`passport`),i=I(`div`,`pp-id`),a=I(`div`);a.append(I(`span`,`kick`,k(`Passeport Tuneaway`)),I(`b`,``,F.name||k(`Collectionneur`)),I(`span`,`gbadge g`+t.grade.tier,k(t.grade.name))),i.append(q6(`avatar`),a),r.appendChild(i);let o=I(`div`,`pbig four`);[[t.a.countries,k(`pays`)],[t.a.genres,k(`genres`)],[t.a.decades,k(`décennies`)],[t.a.flights,k(`vols`)]].forEach(([e,t])=>{let n=I(`div`);n.append(I(`b`,``,String(e)),I(`span`,``,String(t))),o.appendChild(n)}),r.appendChild(o),r.appendChild(I(`p`,`pline`,k(`Variété musicale : {0}/100`,{0:t.variety}))),e.append(D6(),r),e.appendChild(rr(``,k(`Tampons`),t.stamps.filter(e=>e.got).length+`/`+t.stamps.length));let s=I(`div`,`tampons`);t.stamps.forEach(e=>{let t=I(`div`,`tampon`+(e.got?` got`:``));t.append(I(`b`,``,e.name),I(`span`,``,e.got?k(`Obtenu`):e.how)),s.appendChild(t)}),e.appendChild(s);let c=Object.entries(n.c).sort((e,t)=>e[1]-t[1]).map(e=>e[0]),l=[...new Set(Jt().map(e=>e.c).filter(e=>!!e))].filter(e=>!n.c[e]),u=c.concat(l);e.appendChild(rr(``,k(`Pays visités`),u.length));let d=I(`div`,`stamps pad`);u.forEach(e=>d.appendChild(I(`span`,`stamp`,B6(e)))),u.length||d.appendChild(I(`span`,`muted`,k(`Ouvre une scène ou un genre dans l'Atlas pour tamponner ton premier pays.`))),e.appendChild(d);let f=Object.keys(n.sc).concat(Object.keys(n.g));e.appendChild(rr(``,k(`Genres découverts`),f.length));let p=I(`div`,`gdisc`);f.slice(-60).reverse().forEach(e=>{let t=Ru.get(e),n=t?zu(t.fam):null,r=I(`span`,`gchip`,L6(e));n?r.style.setProperty(`--f`,n[2]):r.classList.add(`sig`),p.appendChild(r)}),f.length||p.appendChild(I(`span`,`muted`,k(`Les fiches de genre que tu ouvres dans l'Atlas s'ajoutent ici.`))),e.appendChild(p),ib(e)}function ib(e){let t=Qt(),n=e=>e.toLocaleDateString(re(),{day:`numeric`,month:`short`});e.appendChild(rr(``,k(`Cette semaine`)));let r=I(`section`,`passcard`);r.append(I(`div`,`kick`,k(`Semaine du {0} au {1}`,{0:n(t.from),1:n(t.to)})));let i=I(`div`,`pbig`);[[t.countries.length,k(`pays`)],[t.decades.length,k(`décennies`)],[t.fresh.length,k(`genres nouveaux`)]].forEach(([e,t])=>{let n=I(`div`);n.append(I(`b`,``,String(e)),I(`span`,``,t)),i.appendChild(n)}),r.appendChild(i);let a=I(`div`,`stamps`);t.countries.forEach(e=>a.appendChild(I(`span`,`stamp`,B6(e)))),t.countries.length||a.appendChild(I(`span`,`muted`,k(`Aucun tampon cette semaine.`))),r.appendChild(a),t.decades.length&&r.appendChild(I(`p`,`pline`,k(`Époques : {0}`,{0:t.decades.map(R6).join(` · `)}))),t.fresh.length&&r.appendChild(I(`p`,`pline`,k(`Nouveau pour toi : {0}`,{0:t.fresh.map(L6).join(` · `)}))),r.appendChild(I(`p`,`pline`,ie(t.n,`{n} disque écouté cette semaine`,`{n} disques écoutés cette semaine`))),e.appendChild(r);let o=L(`big cop`,null,()=>ob(t));o.innerHTML=z.share+`<span>`+k(`Partager mon passeport de la semaine`)+`</span>`,e.appendChild(o),e.appendChild(rr(``,k(`Écoutes de la semaine`),t.items.length)),t.items.slice(0,8).forEach(t=>e.appendChild(n6(t))),Jt().length>Math.min(8,t.items.length)&&e.appendChild(L(`big ghost`,k(`Tout le journal`),()=>a6())),t.items.length||e.appendChild(I(`p`,`empty sm`,k(`Écoute un disque pour tamponner ton passeport.`)));let s=[1,2,3].map(e=>Qt(new Date(Date.now()-e*7*864e5))).filter(e=>e.n);s.length&&(e.appendChild(rr(``,k(`Semaines précédentes`))),s.forEach(t=>e.appendChild(I(`p`,`pline`,k(`{0} → {1} · {2} pays · {3} décennies · {4} genres nouveaux`,{0:n(t.from),1:n(t.to),2:t.countries.length,3:t.decades.length,4:t.fresh.length})))))}async function ab(e){let t=e=>ce(e,{day:`numeric`,month:`short`}),{cv:n,c:r}=await h6(1080,1350,k(`Semaine du {0} au {1}`,{0:t(e.from),1:t(e.to)}),k(`Passeport Tuneaway`));F.name&&g6(r,F.name+` · `+k(Sf().grade.name),80,330,650,36,o6,{max:920}),[[e.countries.length,k(`pays`)],[e.decades.length,k(`décennies`)],[e.fresh.length,k(`genres nouveaux`)]].forEach(([e,t],n)=>{let i=80+n*320;g6(r,String(e),i-6,530,800,180,c6),g6(r,t.toUpperCase(),i,580,500,25,s6,{font:d6,max:300})});let i=80,a=690;return r.font=`500 28px ${d6}`,e.countries.slice(0,14).forEach(e=>{let t=B6(e).toUpperCase();r.font=`500 28px ${d6}`;let n=r.measureText(t).width+44;i+n>1e3&&(i=80,a+=80),r.fillStyle=`#1A1A1F`,r.fillRect(i,a-42,n,64),g6(r,t,i+22,a,500,28,o6,{font:d6}),i+=n+14}),a+=110,e.decades.length&&(g6(r,k(`Époques : {0}`,{0:e.decades.map(R6).join(` · `)}),80,a,650,36,o6,{max:920}),a+=62),e.fresh.length&&g6(r,k(`Nouveau : {0}`,{0:e.fresh.slice(0,4).map(L6).join(` · `)}),80,a,650,36,o6,{max:920}),g6(r,k(`ATLAS MUSICAL · LIEU × ÉPOQUE × GENRE`),80,1280,500,25,s6,{font:d6,max:920}),_6(n)}async function ob(e){let t=await ab(e);t&&await v6(t,`passeport-tuneaway.png`,`image/png`,k(`{0} pays, {1} décennies, {2} genres nouveaux cette semaine sur Tuneaway`,{0:e.countries.length,1:e.decades.length,2:e.fresh.length}))}function sb(e){let t=ft();if(H6){let n=t.find(e=>e.id===H6);if(n){cb(e,n);return}H6=null}let n=I(`form`,`inrow`),r=I(`input`);r.placeholder=k(`Nouvelle playlist (ex. Jazz dimanche matin)`),r.maxLength=40,r.setAttribute(`aria-label`,k(`Nom de la nouvelle playlist`));let i=L(`pill cop`,k(`Créer`));i.type=`submit`,n.append(r,i),n.addEventListener(`submit`,e=>{e.preventDefault();let t=r.value.trim();t&&(mt(t),K6())}),e.appendChild(n),t.length||e.appendChild(Gn({icon:z.crate,title:k(`Une playlist d'albums, rien qu'à toi`),text:k(`Une humeur, un voyage, une soirée… Tu peux l'envoyer à un ami : il reçoit un lien.`)})),t.forEach(t=>{let n=L(`crt`,null,()=>{H6=t.id,K6()}),r=I(`div`,`stk`);t.items.slice(0,4).forEach((e,t)=>{let n=V(e);n.style.setProperty(`--i`,String(t)),r.appendChild(n)}),t.items.length||r.appendChild(I(`div`,`cov empty0`));let i=I(`div`);i.append(I(`b`,``,t.name),I(`span`,``,ie(t.items.length,`{n} disque`,`{n} disques`)+(t.by?k(` · de {0}`,{0:t.by}):``))),n.append(r,i),e.appendChild(n)})}function cb(e,t){e.appendChild(L(`lnk`,k(`← Mes playlists`),()=>{H6=null,K6()})),e.append(I(`h2`,`ch2`,t.name),I(`p`,`sh-sub`,ie(t.items.length,`{n} disque`,`{n} disques`)+(t.by?k(` · sélection de {0}`,{0:t.by}):``)));let n=I(`div`,`togs`),r=L(`pill cop`,k(`Écouter la playlist`),async()=>{let e=(await Promise.all(t.items.map(e=>e.id?e:F6({a:e.a,t:e.t,y:e.year},-2)))).filter(e=>!!e);e.length?W.play(e[0],{queue:e.slice(1),ctx:{kind:`crate`,...ae(j(`Playlist · {0}`),{0:t.name})}}):B(k(`Aucun disque trouvé en écoute`))}),i=!1,a=L(`pill ghost`,k(`Supprimer`),()=>{if(!i){i=!0,a.textContent=k(`Confirmer ?`);return}let e=ft().indexOf(t);e>=0&&ft().splice(e,1),pt(),H6=null,K6()});n.append(r,L(`pill`,k(`Partager`),()=>lb(t)),a),e.appendChild(n),t.items.length?t.items.forEach(n=>{let r=n,i=I(`div`,`lrow`),a=I(`div`);a.append(I(`b`,``,r.t),I(`span`,``,r.a+(r.year?` · `+r.year:``))),i.append(V(r),a,R(`ib`,z.x,k(`Retirer`),e=>{e.stopPropagation(),ht(t,r),K6()})),i.addEventListener(`click`,()=>rg(r)),e.appendChild(i)}):e.appendChild(I(`p`,`empty sm`,k(`Playlist vide. Sur un disque : bouton « Playlist » → cette playlist.`)))}async function lb(e){let t=vt(e),n=k(`Ma playlist « {0} » sur Tuneaway`,{0:e.name});try{if(navigator.share){await navigator.share({title:e.name,text:n,url:t});return}}catch(e){if(e?.name===`AbortError`)return}try{await navigator.clipboard.writeText(t),B(k(`Lien copié`))}catch{prompt(k(`Copie ce lien :`),t)}}function ub(e){let t=I(`div`,`sh-pad`);t.append(I(`div`,`kick`,k(`Playlist partagée`)+(e.by?k(` par {0}`,{0:e.by}):``)),I(`h2`,`sh-h`,e.name),I(`p`,`sh-sub`,ie(e.items.length,`{n} disque`,`{n} disques`)));let n=I(`div`,`grid3`);t.appendChild(n);let r=Array(e.items.length).fill(null);e.items.forEach((e,t)=>{let i=L(`acard`,null);i.appendChild(ng({a:e.a,t:e.t,y:e.year},null));let a=I(`div`,`am`);a.append(I(`b`,``,e.t),I(`span`,``,e.a)),i.appendChild(a),n.appendChild(i),F6({a:e.a,t:e.t,y:e.year},-3).then(n=>{n&&(r[t]={...n,y0:e.year||n.year},n.cover&&i.replaceChild(V(n),i.firstChild),i.onclick=()=>rg(r[t]))})});let i=L(`big cop`,k(`Garder cette playlist`),()=>{mt(e.name,e.items,e.by),U(),B(k(`Playlist ajoutée à ta collection`)),W.go(`coll`),K6(`crates`)}),a=L(`big ghost`,k(`Écouter`),()=>{let t=r.filter(e=>!!e);t.length?(U(),W.play(t[0],{queue:t.slice(1),ctx:{kind:`crate`,...ae(j(`Playlist · {0}`),{0:e.name})}})):B(k(`Les disques chargent encore…`))});t.append(i,a),H(t,{tall:!0})}function db(e){let t=(t,n,r)=>{let i=I(`div`,`srow`),a=I(`div`);a.append(I(`b`,``,t),I(`span`,``,n)),i.append(a,r),e.appendChild(i)},n=(e,t)=>{let n=L(`sw`+(e?` on`:``),null,()=>{let e=!n.classList.contains(`on`);n.classList.toggle(`on`,e),n.setAttribute(`aria-pressed`,String(e)),t(e)});return n.setAttribute(`aria-pressed`,String(e)),n.appendChild(I(`i`)),n};B3(e),Y3(e,()=>{W.view()===`coll`&&U6===`set`&&K6()}),e.appendChild(rr(``,k(`Langue`))),e.appendChild(v3()),e.appendChild(rr(``,k(`Prise en main`)));let r=Pf(),i=k(r?`Installer l'app sur l'ordinateur`:`Installer l'app sur l'écran d'accueil`);Mf()?t(i,k(r?`C'est fait : Tuneaway s'ouvre dans sa propre fenêtre.`:`C'est fait : Tuneaway s'ouvre depuis ton écran d'accueil.`),L(`pill ghost`,k(`Revoir le tuto`),()=>Zf({again:!0}))):t(i,k(r?`Sa propre fenêtre, comme un vrai logiciel.`:`Plein écran, comme une vraie application.`),L(`pill`,k(`Voir le tuto`),()=>Zf())),t(k(`Relancer la visite guidée`),k(`Les écrans de Tuneaway en une minute, sur la vraie interface.`),L(`pill ghost`,k(`Lancer`),()=>C3())),e.appendChild(rr(``,k(`Platine`))),e.appendChild(yy({preview:!0,toast:!0})),t(k(`Pressage du vinyle`),k(`Noir, couleur, cristal, marbré ou splatter : à voir en direct sur la platine.`),L(`pill`,k(`Régler`),()=>{W.go(`deck`),Tv()})),t(k(`Craquement du vinyle`),k(`Un léger souffle superposé, jamais mélangé au son.`),n(!!F.crackle,e=>{F.crackle=e,ke(),Wi(e)})),e.appendChild(rr(``,k(`Taille du texte`))),e.appendChild(fr()),e.appendChild(rr(``,k(`Découverte`))),t(k(`Revoir les disques déjà proposés`),k(`{0} disques mémorisés · d'habitude, ils ne reviennent jamais.`,{0:Ne()}),n(!!F.showSeen,e=>{F.showSeen=e,ke()}));let a=L(`pill ghost`,k(`Effacer`),()=>{a.dataset.a?(Pe(),B(k(`Mémoire des propositions effacée`)),K6()):(a.dataset.a=`1`,a.textContent=k(`Confirmer`))});t(k(`Mémoire des propositions`),k(`Repartir de zéro : tout pourra être reproposé.`),a),e.appendChild(rr(``,k(`Sauvegarde`))),Np()?e.appendChild(Wn(k(`Ton compte garde aussi une copie à jour de tes données.`),k(`Avec ton compte, une copie de tes données (collection, playlists, coups de cœur, passeport, profil…) est gardée en ligne et te suit sur tes appareils. Le fichier exporté reste une sécurité de plus, rien qu'à toi.`))):e.appendChild(Wn(k(`Tes données restent sur ce téléphone : pense à les exporter.`),k(`Tes données (collection, playlists, coups de cœur, passeport, profil…) vivent sur ce téléphone. Exporte-les de temps en temps : le fichier permet de tout retrouver sur un autre appareil ou après une réinstallation.`))),t(k(`Exporter mes données`),k(`Un fichier « .json » à garder (Fichiers, iCloud, mail…).`),L(`pill`,k(`Exporter`),()=>fb()));let o=I(`input`);o.type=`file`,o.accept=`application/json,.json`,o.hidden=!0,o.addEventListener(`change`,async()=>{let e=o.files&&o.files[0];o.value=``,e&&pb(await e.text())}),t(k(`Importer une sauvegarde`),k(`Remplace les données de ce téléphone par celles du fichier.`),L(`pill ghost`,k(`Importer`),()=>o.click())),e.appendChild(o),e.appendChild(rr(``,k(`Écoute`))),e.appendChild(Wn(k(`Extraits de 30 s (Apple Music, Deezer en secours).`),k(`Les extraits durent 30 secondes : c'est ce qu'autorisent Apple Music et Deezer sans compte. L'écoute intégrale arrivera avec MusicKit (abonnement Apple Music + compte développeur Apple). Apple est la source principale ; Deezer prend le relais si Apple ne répond pas sur ton réseau.`)));let s=I(`div`,`diag`),c=L(`pill`,k(`Tester la connexion`),async()=>{c.disabled=!0,s.textContent=k(`Test…`);let e=await I6();s.textContent=``,e.forEach(([e,t,n])=>s.appendChild(I(`p`,n?`ok`:`ko`,(n?`✓ `:`✗ `)+e+` : `+t))),c.disabled=!1});e.append(c,s),e.appendChild(rr(``,k(`Sources & mentions`))),[[j(`Écoute`),j(`Extraits Apple Music (iTunes Search API) · secours Deezer. Chaque disque renvoie vers sa page Apple Music.`)],[j(`Crédits, labels, pressages`),j(`MusicBrainz (données CC0), 1 requête par seconde maximum.`)],[j(`Histoires des disques et des genres`),j(`Wikipédia, texte sous licence CC BY-SA 4.0, avec lien vers l'article.`)],[j(`Genres et artistes de l'Atlas mondial`),j(`Wikidata (CC0), artistes vérifiés sur Deezer.`)],[j(`Éditions et prix vinyle`),j(`Discogs. « This application uses Discogs' API but is not affiliated with, sponsored or endorsed by Discogs. 'Discogs' is a trademark of Zink Media, LLC. »`)],[j(`Lecture des codes-barres`),j(`ZXing (licence Apache 2.0), sur ton téléphone.`)],[j(`Images de la Terre`),j(`NASA Visible Earth : The Blue Marble et Earth's City Lights (domaine public). Contours : Natural Earth via world-atlas.`)],[j(`Photos des scènes`),j(`Unsplash (licence Unsplash).`)],[j(`Sélections`),j(`Sélection Tuneaway : albums de référence documentés pour chaque scène, puis accès au catalogue Apple Music / Deezer.`)],up()?[j(`Vie privée`),j(`Sans compte, tout reste sur ton téléphone. Avec un compte, ton e-mail, tes réglages et une copie de tes données sont gardés en ligne chez Supabase, pour toi seul. Aucun pistage publicitaire.`)]:[j(`Vie privée`),j(`Aucun compte, aucun pistage publicitaire. Tout reste sur ton téléphone.`)]].forEach(([t,n])=>{let r=I(`div`,`mrow`);r.append(I(`b`,``,k(t)),I(`span`,``,k(n))),e.appendChild(r)});let l=Yd();l&&(e.appendChild(rr(``,k(`Soutenir Tuneaway`))),t(k(`Faire un don`),k(`Tuneaway est gratuit et sans pub. Un don aide à le garder ainsi ; il ne débloque rien de plus.`),Un(`pill`,k(`Donner`)+` ↗`,l))),e.appendChild(rr(``,k(`Légal`))),ff(t),e.appendChild(I(`p`,`fine`,k(`Tuneaway · {0} écoutes enregistrées sur cet appareil.`,{0:Jt().length})))}async function fb(){let e=fn(),t=Object.keys(e.data).length;await v6(new Blob([JSON.stringify(e)],{type:`application/json`}),`tuneaway-sauvegarde-`+e.at.slice(0,10)+`.json`,`application/json`,k(`Sauvegarde Tuneaway`)),B(k(`Sauvegarde prête · {0} éléments`,{0:t}))}function pb(e){let t;try{t=JSON.parse(e)}catch{B(k(`Ce fichier n'est pas lisible`));return}let n=pn(t);if(!n.ok){B(n.why);return}let r=String(t.at||``).slice(0,10),i=I(`div`,`sh-pad`);i.append(I(`div`,`kick`,k(`Importer une sauvegarde`)),I(`h2`,`sh-h`,k(`Remplacer tes données ?`)),I(`p`,`sh-sub`,(r?k(`Sauvegarde du {0}`,{0:ce(r)}):k(`Sauvegarde`))+` · `+k(`{0} éléments. Les données actuelles de ce téléphone seront remplacées (pense à exporter d'abord si besoin).`,{0:n.keys.length}))),i.append(L(`big cop`,k(`Remplacer et recharger`),()=>{try{mn(t),B(k(`Sauvegarde importée`)),setTimeout(()=>location.reload(),600)}catch(e){B(e.message)}}),L(`big ghost`,k(`Annuler`),()=>U())),H(i,{closeButton:!0})}var mb=()=>!cn.seen,hb=null;function gb(e={}){if(hb)return;let t=I(`div`,`welcome`);t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.tabIndex=-1,(document.getElementById(`app`)||document.body).appendChild(t),hb=t,document.body.classList.add(`welcoming`);let n=[`views`,`mini`,`tabs`].map(e=>document.getElementById(e)).filter(e=>!!e);n.forEach(e=>{e.inert=!0});let r=`hello`,i=!1,a=(e,n)=>{let r=I(`header`,`vhead`),i=I(`div`);i.append(I(`div`,`kick`,e),I(`h1`,``,n)),r.appendChild(i),t.appendChild(r)},o=(...e)=>{let n=I(`div`,`w-foot`);n.append(...e),t.appendChild(n)},s=()=>{ln({install:`later`}),h()},c=()=>{ve(ne(),{quiet:!0}),ln({seen:!0,at:Date.now()})},l=()=>{Nf()?(r=`install`,m()):h()},u=()=>{a(k(`Bienvenue`),`Tuneaway`),t.appendChild(I(`div`,`w-lab`,k(`Langue`))),t.appendChild(v3(()=>m()));let e=I(`div`,`w-hero`),n=new Image;n.src=`favicon.svg?v=10`,n.alt=``,n.width=n.height=84,n.decoding=`async`,e.append(n,I(`p`,`w-tag`,k(`La musique du monde, lieu par lieu, époque par époque, disque par disque.`))),t.appendChild(e);let i=I(`ol`,`w-list`);[k(`Un globe : {0} scènes signées et {1} genres du monde entier.`,{0:Ba.length,1:Lu.length}),k(`Un bac à feuilleter et une platine : extraits de 30 s.`),k(`Un shop : les prix vinyle de Discogs, en direct.`)].forEach((e,t)=>{let n=I(`li`);n.append(I(`i`,``,String(t+1).padStart(2,`0`)),I(`span`,``,A(e))),i.appendChild(n)}),t.appendChild(i),up()?o(L(`big cop`,k(`Créer un compte`),()=>{r=`signup`,m()}),L(`big ghost`,k(`Se connecter`),()=>{r=`login`,m()}),L(`w-skip`,k(`Continuer sans compte`),()=>{c(),l()}),I(`p`,`w-fine`,A(k(`Sans compte : tout reste sur ce téléphone.`)))):o(L(`big cop`,k(`Commencer`),()=>{c(),l()}),I(`p`,`w-fine`,A(k(`Sans compte : tout reste sur ce téléphone.`))))},d=e=>{a(k(`Compte Tuneaway`),k(e===`signup`?`Créer un compte`:`Se connecter`)),t.appendChild(I(`p`,`w-sub`,A(k(`Tes réglages et une copie de ta collection te suivent sur tous tes appareils.`))));let n=I(`div`,`w-acc`);n.appendChild(I3(e,{onSwitch:e=>{r=e,m()},onDone:e=>{i=e.tutorialSeen,c(),l()}})),t.appendChild(n),o(L(`big ghost`,k(`Retour`),()=>{r=`hello`,m()}))},f=()=>{let e=Pf();a(k(e?`Ordinateur`:`Écran d'accueil`),k(`Installer Tuneaway`)),t.append(I(`p`,`w-q`,A(k(e?`Tu veux installer Tuneaway sur ton ordinateur comme un vrai logiciel ?`:`Tu veux installer Tuneaway sur ton écran d'accueil comme une vraie application ?`))),I(`p`,`w-sub`,k(e?`Sa propre fenêtre, une icône dans le menu Démarrer ou le Dock. Gratuit.`:`Plein écran, une icône à toi, et l'app s'ouvre d'un geste. Gratuit, sans App Store.`))),o(L(`big cop`,k(`Voir le tuto d'installation`),()=>{ln({install:`tuto`}),r=`tuto`,m()}),L(`big ghost`,k(`Plus tard`),s))},p=()=>{a(Pf()?k(`Ordinateur`):k(`Écran d'accueil`),k(`Installer Tuneaway`)),t.appendChild(Xf({onDone:()=>h()})),o(L(`big cop`,k(`C'est fait`),()=>h()),L(`big ghost`,k(`Plus tard`),s))};function m(){t.textContent=``,t.setAttribute(`aria-label`,k(`Bienvenue`)),r===`hello`?u():r===`install`?f():r===`tuto`?p():d(r),t.scrollTop=0}function h(){if(hb!==t)return;hb=null,document.body.classList.remove(`welcoming`),n.forEach(e=>{e.inert=!1}),t.classList.add(`out`),setTimeout(()=>t.remove(),240),e.onClose&&e.onClose();let r=()=>{i||setTimeout(()=>{hb||_b()},280)};Np()?mm(`auto`).then(e=>{e!==`reload`&&r()}):r()}m();try{t.focus({preventScroll:!0})}catch{}}function _b(){let e=!1,t=I(`div`,`sh-pad tour-offer`);t.append(I(`div`,`kick`,k(`Visite guidée`)),I(`h2`,`sh-h`,A(k(`On fait le tour ?`))),I(`p`,`inst-lead`,A(k(`Une minute pour découvrir les écrans, sur la vraie interface. Tu peux la quitter à tout moment.`))));let n=I(`div`,`w-two`);n.append(L(`big ghost`,k(`Faire la visite guidée`),()=>{e=!0,U(),C3()}),L(`big ghost`,k(`Passer et explorer librement`),()=>{e=!0,ln({tour:`skipped`}),U()})),t.appendChild(n),H(t,{onClose:()=>{e||ln({tour:`skipped`})}})}var vb=``,yb=`atlas`,bb=[`atlas`,`bac`,`deck`,`shop`,`comm`,`coll`];function xb(e){if(e===`heart`){xb(`coll`),K6(`hearts`);return}bb.includes(e)||(e=`atlas`),U(),e===`deck`&&vb&&vb!==`deck`&&(yb=vb),W.back=yb;let t=vb;vb=e,document.querySelectorAll(`.view`).forEach(t=>t.classList.toggle(`on`,t.id===`v-`+e)),document.querySelectorAll(`#tabs button`).forEach(t=>t.classList.toggle(`on`,t.dataset.v===e)),document.body.dataset.view=e,e===`atlas`?$_():e1(),e===`bac`&&N0(),e===`shop`&&t!==`shop`&&B4(),e===`coll`&&K6(),e===`comm`&&zh(),Cb()}W.go=xb,W.view=()=>vb,W.play=(e,t={})=>{$i(e,{queue:t.queue||[],ctx:t.ctx||null,autoplay:!!t.autoplay,...t.at?{at:t.at}:{}}),xb(`deck`)},W.shop=e=>{xb(`shop`),B4(e||null)},W.scene=(e,t)=>{xb(`atlas`),D1(e,t||{})},W.artist=e=>T1(e),W.bac=(e,t)=>{M0(e,t),xb(`bac`)},W.refresh=()=>{vb===`coll`&&K6()};var Sb=Vn(`mini`);function Cb(){let e=!!G.al&&vb!==`deck`;if(Sb.hidden=!e,document.body.classList.toggle(`hasmini`,e),!e)return;if(Sb.__al!==G.al){Sb.__al=G.al,Sb.textContent=``;let e=V(G.al);e.classList.add(`mv`);let t=I(`div`,`mt`);t.append(I(`b`,``,G.al.t),I(`span`,``,G.al.a));let n=R(`mp`,z.play,k(`Lecture / pause`),e=>{e.stopPropagation(),ua()}),r=I(`div`,`mbar`);r.appendChild(I(`i`)),Sb.append(e,t,n,r)}let t=Sb.querySelector(`.mp`);t&&(t.innerHTML=G.state===`playing`?z.pause:z.play);let n=Sb.querySelector(`.mt span`),r=Ri();n&&(n.textContent=G.al.a+(r&&G.state!==`ready`?` · `+r.t:``)),Sb.classList.toggle(`pl`,G.state===`playing`)}Sb.addEventListener(`click`,()=>{G.al&&xb(`deck`)}),Mi(`state`,Cb),Mi(`track`,Cb),Mi(`load`,()=>{Sb.__al=null,Cb()}),Mi(`time`,()=>{if(Sb.hidden)return;let{t:e,d:t}=Ta(),n=Sb.querySelector(`.mbar i`);n&&(n.style.width=Math.min(100,t?e/t*100:0)+`%`)}),document.querySelectorAll(`#tabs button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.v;if(t===vb){let e=Vn(`v-`+t);if(t===`atlas`){let e=K_();e&&e.reset()}else e&&e.scrollTo({top:0,behavior:`smooth`});t===`shop`&&B4(null)}else xb(t)})),Vn(`scrim`).addEventListener(`click`,()=>U()),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&nr()&&U()});var wb={atlas:j(`Atlas`),bac:j(`Bac`),deck:j(`Platine`),shop:j(`Shop`),comm:j(`Communauté`),coll:j(`Collection`)};function Tb(){document.title=k(`Tuneaway · Atlas musical`),document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,k(`Découvrir la musique du monde, lieu par lieu, époque par époque, disque par disque.`)),document.querySelectorAll(`#tabs button`).forEach(e=>{let t=e.querySelector(`span`);t&&wb[e.dataset.v]&&(t.textContent=k(wb[e.dataset.v]))}),document.querySelectorAll(`.view`).forEach(e=>{let t=wb[e.id.slice(2)];t&&e.setAttribute(`aria-label`,k(t))}),Sb.setAttribute(`aria-label`,k(`Ouvrir la platine`))}me(()=>{U(),Tb(),Y_(),My(),P0(),vb===`shop`?B4():vb===`coll`?K6():vb===`comm`&&zh(),Sb.__al=null,Cb()});var Eb=!1;function Db(){if(Eb)return;Eb=!0,dr(),Tb(),cr({canStep:()=>vb!==`atlas`,step:()=>{vb===`shop`&&V4()?B4(null):xb(vb===`deck`&&yb!==`deck`?yb:`atlas`)}}),lr({has:()=>!!G.al,view:()=>vb,toggle:ua,next:pa,prev:ma}),q_(Vn(`v-atlas`)),j0(Vn(`v-bac`)),jy(Vn(`v-deck`)),I4(Vn(`v-shop`)),Rh(Vn(`v-comm`)),G6(Vn(`v-coll`)),Hr(),xb(`atlas`),Aa().then(e=>{e&&Cb()}).catch(()=>{});let e=lt(location.hash);if(e){try{history.replaceState(null,``,location.pathname+location.search)}catch{}setTimeout(()=>Xh(e),400)}let t=yt(location.hash);if(t){try{history.replaceState(null,``,location.pathname+location.search)}catch{}setTimeout(()=>ub(t),400)}Lf(),mb()&&!e&&!t&&(e1(),gb({onClose:()=>{vb===`atlas`&&$_()}})),gm({quiet:!!(e||t)}),setTimeout(()=>{},4e3),window.addEventListener(`hashchange`,()=>{let e=lt(location.hash);if(e){try{history.replaceState(null,``,location.pathname+location.search)}catch{}Xh(e);return}let t=yt(location.hash);if(t){try{history.replaceState(null,``,location.pathname+location.search)}catch{}ub(t)}}),`serviceWorker`in navigator&&/^https?:/.test(location.protocol)&&!/localhost|127\.0\.0\.1/.test(location.hostname)&&navigator.serviceWorker.register(`sw.js`).catch(()=>{}),window.addEventListener(`online`,()=>B(k(`De retour en ligne`))),window.addEventListener(`offline`,()=>B(k(`Hors ligne · ta sélection reste consultable`))),window.__app={P:G,go:xb,NAV:W,get view(){return vb},SET:F,globe:()=>K_()}}var Ob=`phono-rescue`,kb=!1;function Ab(e=document){let t=e.getElementById(`v-atlas`),n=e.getElementById(`tabs`);return!t||!n||t.childElementCount===0}function jb(e=Date.now(),t=()=>location.reload()){let n=0;try{n=Number(sessionStorage.getItem(Ob)||0)}catch{}if(e-n<6e4)return!1;try{sessionStorage.setItem(Ob,String(e))}catch{}return t(),!0}var Mb=()=>{let e=window;typeof e.__phonoRescue==`function`&&e.__phonoRescue()};function Nb(e){let t=window,n=()=>{kb&&document.visibilityState!==`hidden`&&Ab()&&!jb()&&Mb()};return window.addEventListener(`pageshow`,n),document.addEventListener(`visibilitychange`,n),Promise.resolve().then(e).then(()=>{kb=!0,t.__phonoOK=!0,document.getElementById(`rescue`)?.remove()},e=>{console.error(`Tuneaway : démarrage impossible`,e),Mb()})}s(),Bn(),a||Nb(()=>ye().catch(()=>{}).then(()=>Db()));export{y as t};