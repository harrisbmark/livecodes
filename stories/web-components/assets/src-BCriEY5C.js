import{n as e,t}from"./chunk-BneVvdWh.js";import{n,t as r}from"./preload-helper-CV6hqhE5.js";import{d as i,f as a,p as o}from"./iframe-gOeIjvJg.js";function s(e){return e&&e.constructor&&typeof e.constructor.isBuffer==`function`&&e.constructor.isBuffer(e)}function c(e){return e}function l(e,t){t||={};let n=t.delimiter||`.`,r=t.maxDepth,i=t.transformKey||c,a={};function o(e,c,l){l||=1,Object.keys(e).forEach(function(u){let d=e[u],f=t.safe&&Array.isArray(d),p=Object.prototype.toString.call(d),m=s(d),h=p===`[object Object]`||p===`[object Array]`,g=c?c+n+i(u):i(u);if(!f&&!m&&h&&Object.keys(d).length&&(!t.maxDepth||l<r))return o(d,g,l+1);a[g]=d})}return o(e),a}function u(e,t){t||={};let n=t.delimiter||`.`,r=t.overwrite||!1,i=t.transformKey||c,a={};if(s(e)||Object.prototype.toString.call(e)!==`[object Object]`)return e;function o(e){let n=Number(e);return isNaN(n)||e.indexOf(`.`)!==-1||t.object?e:n}function d(e,t,r){return Object.keys(r).reduce(function(t,i){return t[e+n+i]=r[i],t},t)}function f(e){let t=Object.prototype.toString.call(e),n=t===`[object Array]`,r=t===`[object Object]`;if(!e)return!0;if(n)return!e.length;if(r)return!Object.keys(e).length}return e=Object.keys(e).reduce(function(n,r){let i=Object.prototype.toString.call(e[r]);return!(i===`[object Object]`||i===`[object Array]`)||f(e[r])?(n[r]=e[r],n):d(r,n,l(e[r],t))},{}),Object.keys(e).forEach(function(s){let c=s.split(n).map(i),l=o(c.shift()),d=o(c[0]),f=a;for(;d!==void 0;){if(l===`__proto__`)return;let e=Object.prototype.toString.call(f[l]),n=e===`[object Object]`||e===`[object Array]`;if(!r&&!n&&f[l]!==void 0)return;(r&&!n||!r&&f[l]==null)&&(f[l]=typeof d==`number`&&!t.object?[]:{}),f=f[l],c.length>0&&(l=o(c.shift()),d=o(c[0]))}f[l]=u(e[s],t)}),a}var d=e((()=>{})),f=e((()=>{(()=>{var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&t(e,c,{get:()=>i[c],enumerable:!(s=n(i,c))||s.enumerable});return e},c=((n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n)))(o((e,t)=>{var n=function(){var e=String.fromCharCode,t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,n=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$`,r={};function i(e,t){if(!r[e]){r[e]={};for(var n=0;n<e.length;n++)r[e][e.charAt(n)]=n}return r[e][t]}var a={compressToBase64:function(e){if(e==null)return``;var n=a._compress(e,6,function(e){return t.charAt(e)});switch(n.length%4){default:case 0:return n;case 1:return n+`===`;case 2:return n+`==`;case 3:return n+`=`}},decompressFromBase64:function(e){return e==null?``:e==``?null:a._decompress(e.length,32,function(n){return i(t,e.charAt(n))})},compressToUTF16:function(t){return t==null?``:a._compress(t,15,function(t){return e(t+32)})+` `},decompressFromUTF16:function(e){return e==null?``:e==``?null:a._decompress(e.length,16384,function(t){return e.charCodeAt(t)-32})},compressToUint8Array:function(e){for(var t=a.compress(e),n=new Uint8Array(t.length*2),r=0,i=t.length;r<i;r++){var o=t.charCodeAt(r);n[r*2]=o>>>8,n[r*2+1]=o%256}return n},decompressFromUint8Array:function(t){if(t==null)return a.decompress(t);for(var n=Array(t.length/2),r=0,i=n.length;r<i;r++)n[r]=t[r*2]*256+t[r*2+1];var o=[];return n.forEach(function(t){o.push(e(t))}),a.decompress(o.join(``))},compressToEncodedURIComponent:function(e){return e==null?``:a._compress(e,6,function(e){return n.charAt(e)})},decompressFromEncodedURIComponent:function(e){return e==null?``:e==``?null:(e=e.replace(/ /g,`+`),a._decompress(e.length,32,function(t){return i(n,e.charAt(t))}))},compress:function(t){return a._compress(t,16,function(t){return e(t)})},_compress:function(e,t,n){if(e==null)return``;var r,i,a={},o={},s=``,c=``,l=``,u=2,d=3,f=2,p=[],m=0,h=0,g;for(g=0;g<e.length;g+=1)if(s=e.charAt(g),Object.prototype.hasOwnProperty.call(a,s)||(a[s]=d++,o[s]=!0),c=l+s,Object.prototype.hasOwnProperty.call(a,c))l=c;else{if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++),a[c]=d++,l=String(s)}if(l!==``){if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++)}for(i=2,r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;for(;;)if(m<<=1,h==t-1){p.push(n(m));break}else h++;return p.join(``)},decompress:function(e){return e==null?``:e==``?null:a._decompress(e.length,32768,function(t){return e.charCodeAt(t)})},_decompress:function(t,n,r){var i=[],a=4,o=4,s=3,c=``,l=[],u,d,f,p,m,h,g,_={val:r(0),position:n,index:1};for(u=0;u<3;u+=1)i[u]=u;for(f=0,m=2**2,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;switch(f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;g=e(f);break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;g=e(f);break;case 2:return``}for(i[3]=g,d=g,l.push(g);;){if(_.index>t)return``;for(f=0,m=2**s,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;switch(g=f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 2:return l.join(``)}if(a==0&&(a=2**s,s++),i[g])c=i[g];else if(g===o)c=d+d.charAt(0);else return null;l.push(c),i[o++]=d+c.charAt(0),a--,d=c,a==0&&(a=2**s,s++)}}};return a}();t!==void 0&&t!=null&&(t.exports=n)})()),l={chrome:[`accelerometer`,`bluetooth`,`camera`,`clipboard-read`,`clipboard-write`,`display-capture`,`encrypted-media`,`geolocation`,`gyroscope`,`language-detector`,`language-model`,`local-network-access`,`microphone`,`midi`,`proofreader`,`rewriter`,`serial`,`summarizer`,`translator`,`web-share`,`writer`,`window-placement`,`xr-spatial-tracking`],firefox:[`camera`,`display-capture`,`geolocation`,`microphone`,`web-share`],default:[`accelerometer`,`ambient-light-sensor`,`camera`,`display-capture`,`encrypted-media`,`geolocation`,`gyroscope`,`microphone`,`midi`,`payment`,`serial`,`vr`,`web-share`,`xr-spatial-tracking`]},u=()=>{if(typeof navigator>`u`)return`default`;let e=navigator.userAgent;return/Firefox\//i.test(e)?`firefox`:/Chrome\//i.test(e)?`chrome`:`default`},d=()=>l[u()].filter(e=>{var t;let n=((t=globalThis.document?.featurePolicy)?.features)?.call(t);return n?n.includes(e):!0}).join(`; `),f={template:`markup`,style:`style`,script:`script`},p={markup:`html`,style:`css`,script:`javascript`},m=e=>{let t=e.replace(/^\n/,``).split(`
`);t.length>1&&t[t.length-1].trim()===``&&t.pop();let n=t.filter(e=>e.trim().length>0).map(e=>{let t=e.match(/^(\s*)/);return t?t[1].length:0}),r=n.length>0?Math.min(...n):0;return r===0?t.join(`
`):t.map(e=>e.slice(r)).join(`
`)},h=e=>{let t;if(e instanceof HTMLTemplateElement){let n=e.ownerDocument.createElement(`div`);n.appendChild(e.content.cloneNode(!0)),t=n.innerHTML}else t=e.textContent??``;return m(t)},g=e=>{let t=e.split(`.`);if(!(t.length<2))return t[t.length-1]},_=e=>{let t=Array.from(e.children).find(e=>e instanceof HTMLTemplateElement&&!e.hasAttribute(`lang`)&&!e.hasAttribute(`filename`));if(!t)return;let n=t.content,r=Array.from(n.children).filter(e=>e.tagName===`TEMPLATE`||e.tagName===`STYLE`||e.tagName===`SCRIPT`);return r.length===0?void 0:r.some(e=>e.hasAttribute(`filename`))?y(r):v(r)},v=e=>{let t={},n=new Set;for(let r of e){let e=f[r.tagName.toLowerCase()];!e||n.has(e)||(n.add(e),t[e]={language:r.getAttribute(`lang`)||p[e],content:h(r)},r.hasAttribute(`active`)&&(t.activeEditor=e))}return Object.keys(t).length>0?t:void 0},y=e=>{let t=[],n;for(let r of e){let e=r.getAttribute(`filename`);if(!e)continue;let i=h(r),a=r.getAttribute(`lang`)||g(e),o={filename:e,content:i};a&&(o.language=a),t.push(o),r.hasAttribute(`active`)&&(n=e)}if(t.length===0)return;let r={files:t};return n&&(r.activeEditor=n),r};async function b(e,t={}){typeof e==`object`&&!(e instanceof HTMLElement)&&(e.headless||e.view===`headless`)&&(t=e,e=null);let n=6e4,{config:r={},headless:i,loading:a=`lazy`,view:o}=t,s=i||o===`headless`,c=null,l=null,u=e=>{e.style.position=`absolute`,e.style.top=`0`,e.style.visibility=`hidden`,e.style.opacity=`0`};if(typeof e==`string`)c=document.querySelector(e);else if(e instanceof HTMLElement)c=e;else if(!(s&&typeof e==`object`))throw Error(`A valid container element is required.`);if(!c)if(s)c=document.createElement(`div`),u(c),document.body.appendChild(c);else throw Error(`Cannot find element: "${e}"`);let f=new URL(x(t)),p=f.origin;f.searchParams.set(`embed`,`true`),f.searchParams.set(`loading`,s?`eager`:a),f.searchParams.set(`sdkVersion`,`0.14.1`),typeof r==`object`&&Object.keys(r).length>0&&f.searchParams.set(`config`,`sdk`);let m=t.params;typeof m==`object`&&Object.keys(m).length>0&&JSON.stringify(m).length<1800&&Object.keys(m).forEach(e=>{f.searchParams.set(e,encodeURIComponent(String(m[e])))});let h=!1,g="Cannot call API methods after calling `destroy()`.",_=[],v=(e,t=`message`)=>{addEventListener(t,e),_.push(e)},y=(e,t=`message`)=>{removeEventListener(t,e);let n=_.indexOf(e);n>-1&&_.splice(n,1)},b=await new Promise(e=>{var t,n,i,o,m,h,g,_,b;if(!c)return;let x=c.dataset.height||c.style.height;if(x&&!s){let e=isNaN(Number(x))?x:x+`px`;c.style.height=e}c.dataset.defaultStyles!==`false`&&!s&&((t=c.style).backgroundColor||(t.backgroundColor=`#fff`),(n=c.style).border||(n.border=`1px solid black`),(i=c.style).borderRadius||(i.borderRadius=`8px`),(o=c.style).boxSizing||(o.boxSizing=`border-box`),(m=c.style).padding||(m.padding=`0`),(h=c.style).width||(h.width=`100%`),(g=c.style).height||(g.height=c.style.height||`300px`),c.style.minHeight=`200px`,c.style.flexGrow=`1`,(_=c.style).overflow||(_.overflow=`hidden`),(b=c.style).resize||(b.resize=`vertical`),getComputedStyle(c).getPropertyValue(`display`)===`inline`&&(c.style.display=`block`));let S=`livecodes`,C=c.querySelector(`iframe.${S}`),w=C||document.createElement(`iframe`);w.classList.add(S),w.title=`LiveCodes Embedded Playground`,w.setAttribute(`allow`,d()),w.setAttribute(`allowtransparency`,`true`),w.setAttribute(`allowpaymentrequest`,`true`),w.setAttribute(`allowfullscreen`,`true`),w.setAttribute(`sandbox`,`allow-same-origin allow-downloads allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-popups allow-presentation allow-scripts`);let T=a===`eager`?`eager`:`lazy`;w.setAttribute(`loading`,T),s?u(w):(w.style.height=`100%`,w.style.minHeight=`200px`,w.style.width=`100%`,w.style.margin=`0`,w.style.border=`0`,w.style.borderRadius=c.style.borderRadius),v(function e(t){t.source!==w.contentWindow||t.origin!==p||t.data?.type!==`livecodes-init`||(y(e),l=Number(t.data.payload.appVersion.replace(/^v/,``)))}),(!l||l<46)&&v(function e(t){var n;t.source!==w.contentWindow||t.origin!==p||t.data?.type!==`livecodes-get-config`||(y(e),(n=w.contentWindow)==null||n.postMessage({type:`livecodes-config`,payload:r},p))}),w.onload=()=>{e(w)},w.src=f.href,C||c.appendChild(w)}),S=new Promise(e=>{v(function t(n){n.source!==b.contentWindow||n.origin!==p||n.data?.type!==`livecodes-ready`||(y(t),e(),S.settled=!0)})}),C=()=>h?Promise.reject(g):new Promise(async e=>{var t;S.settled&&e(),(t=b.contentWindow)==null||t.postMessage({type:`livecodes-load`},p),await S,e()}),w=(e,t)=>new Promise(async(r,i)=>{var a;if(h)return i(g);await C();let o=re(),s=setTimeout(()=>{y(c),i(Error(`SDK call "${e}" timed out after ${n}ms.`))},n);function c(t){if(!(t.source!==b.contentWindow||t.origin!==p||t.data?.type!==`livecodes-api-response`||t.data?.id!==o)&&t.data.method===e){clearTimeout(s),y(c);let e=t.data.payload;e!=null&&e.error?i(e.error):r(e)}}v(c),(a=b.contentWindow)==null||a.postMessage({method:e,id:o,args:t},p)}),T={},E=[`load`,`ready`,`code`,`run`,`console`,`tests`,`destroy`],ee=(e,t)=>{var n;if(h)throw Error(g);return E.includes(e)?(w(`watch`,[e]),T[e]||(T[e]=[]),(n=T[e])==null||n.push(t),{remove:()=>{T[e]=T[e]?.filter(e=>e!==t),T[e]?.length===0&&w(`watch`,[e,`unsubscribe`])}}):{remove:()=>{}}},te=e=>({"livecodes-app-loaded":`load`,"livecodes-ready":`ready`,"livecodes-change":`code`,"livecodes-run":`run`,"livecodes-console":`console`,"livecodes-test-results":`tests`,"livecodes-destroy":`destroy`})[e];v(async function(e){var t;let n=te(e.data?.type??``);if(e.source!==b.contentWindow||e.origin!==p||!n||!T[n])return;let r=e.data?.payload;(t=T[n])==null||t.forEach(e=>{e(r)})});let ne=()=>{var e;(e=b?.remove)==null||e.call(b),Object.values(T).forEach(e=>{e.length=0}),_.forEach(e=>removeEventListener(`message`,e)),_.length=0,D&&c&&D.unobserve(c),h=!0},D;a===`lazy`&&`IntersectionObserver`in window&&(D=new IntersectionObserver((e,t)=>{e.forEach(async e=>{e.isIntersecting&&(await C(),t.unobserve(c))})},{rootMargin:`150px`}),D.observe(c));let re=()=>(String(Math.random())+Date.now().toFixed()).replace(`0.`,``);return{load:()=>C(),run:()=>w(`run`),format:e=>w(`format`,[e]),getShareUrl:e=>w(`getShareUrl`,[e]),getConfig:e=>w(`getConfig`,[e]),setConfig:e=>w(`setConfig`,[e]),getCode:()=>w(`getCode`),show:(e,t)=>w(`show`,[e,t]),runTests:()=>w(`runTests`),onChange:e=>ee(`code`,e),watch:ee,exec:(e,...t)=>w(`exec`,[e,...t]),destroy:()=>h?Promise.reject(g):(ne(),Promise.resolve())}}function x(e={}){let{appUrl:t=`https://livecodes.io`,params:n={},config:r={},headless:i,import:a,lite:o,view:s,...l}=e,u;try{u=new URL(t)}catch{throw Error(`${t} is not a valid URL.`)}let d=new URLSearchParams;Object.entries(l).forEach(([e,t])=>{t!==void 0&&u.searchParams.set(e,String(t))});let f=e.view===`headless`||i;if(o&&(console.warn(`Deprecation notice: "lite" option is deprecated. Use "config: { mode: 'lite' }" instead.`),typeof r==`object`&&r.mode==null?r.mode=`lite`:u.searchParams.set(`lite`,`true`)),s&&(console.warn(`Deprecation notice: The "view" option has been moved to "config.view". For headless mode use "headless: true".`),typeof r==`object`&&r.view==null&&s!==`headless`?r.view=s:u.searchParams.set(`view`,s)),typeof r==`string`)try{new URL(r),u.searchParams.set(`config`,encodeURIComponent(r))}catch{throw Error(`"config" is not a valid URL or configuration object.`)}else r&&typeof r==`object`&&Object.keys(r).length>0&&(r.title&&r.title!==`Untitled Project`&&u.searchParams.set(`title`,r.title),r.description&&r.description.length>0&&u.searchParams.set(`description`,r.description),r.theme&&u.searchParams.set(`theme`,r.theme),d.set(`config`,`code/`+(0,c.compressToEncodedURIComponent)(JSON.stringify(r))));if(n&&typeof n==`object`&&Object.keys(n).length>0)try{d.set(`params`,(0,c.compressToEncodedURIComponent)(JSON.stringify(n)))}catch{Object.keys(n).forEach(e=>{u.searchParams.set(e,encodeURIComponent(String(n[e])))})}return a&&u.searchParams.set(`x`,encodeURIComponent(a)),f&&u.searchParams.set(`headless`,`true`),d.toString().length>0&&(u.hash=d.toString()),u.href}var S=class extends HTMLElement{constructor(){super(...arguments),this._configCache=``,this._otherOptionsCache=``,this._connected=!1,this._updateScheduled=!1,this._generation=0}static get observedAttributes(){return[`app-url`,`config`,`import`,`loading`,`params`,`template`,`view`,`height`,`headless`,`lite`]}connectedCallback(){this._connected=!0,this._observeChildren(),this._scheduleUpdate(),this.style.display=`block`}disconnectedCallback(){var e,t;this._connected=!1,(e=this._childrenObserver)==null||e.disconnect(),this._childrenObserver=void 0,++this._generation,(t=this._playground)==null||t.destroy(),this._playground=void 0}attributeChangedCallback(e,t,n){t!==n&&this._connected&&this._scheduleUpdate()}get config(){return this._config}set config(e){this._config=e,this._connected&&this._scheduleUpdate()}get params(){return this._params}set params(e){this._params=e,this._connected&&this._scheduleUpdate()}get sdk(){return this._playground}destroy(){var e;++this._generation,(e=this._playground)==null||e.destroy(),this._playground=void 0}_observeChildren(){var e;(e=this._childrenObserver)==null||e.disconnect();let t=Array.from(this.children).find(e=>e instanceof HTMLTemplateElement&&!e.hasAttribute(`lang`)&&!e.hasAttribute(`filename`));t&&(this._childrenObserver=new MutationObserver(()=>{if(!this._connected||!this._playground)return;let e=_(this);e&&this._playground.setConfig(e)}),this._childrenObserver.observe(t.content,{childList:!0,subtree:!0,characterData:!0}))}_scheduleUpdate(){this._updateScheduled||(this._updateScheduled=!0,queueMicrotask(()=>{this._updateScheduled=!1,this._connected&&this._update()}))}_getConfigAttribute(){let e=this.getAttribute(`config`);if(e!=null)try{return JSON.parse(e)}catch{return}}_getParamsAttribute(){let e=this.getAttribute(`params`);if(e!=null)try{return JSON.parse(e)}catch{return}}_getEmbedOptions(){let e={},t=this.getAttribute(`app-url`);t!=null&&(e.appUrl=t);let n=this.getAttribute(`import`);n!=null&&(e.import=n);let r=this.getAttribute(`loading`);r!=null&&(e.loading=r);let i=this.getAttribute(`template`);i!=null&&(e.template=i);let a=this.getAttribute(`view`);a!=null&&(e.view=a),this.hasAttribute(`headless`)&&(e.headless=!0),this.hasAttribute(`lite`)&&(e.lite=!0);let o=_(this),s=this._getConfigAttribute(),c=this._config;(o||s||c!==void 0)&&(typeof c==`string`?e.config=c:e.config={...s||{},...o||{},...c||{}});let l=this._getParamsAttribute(),u=this._params;return(l||u!==void 0)&&(e.params={...l||{},...u||{}}),e}_update(){var e;let{config:t,...n}=this._getEmbedOptions(),r=JSON.stringify(n),i=JSON.stringify(t||``),a=this.getAttribute(`height`);if(a!=null){let e=Number(a)?`${a}px`:a;this.dataset.height=e,this.style.height=e}if(!this._playground||this._otherOptionsCache!==r){let a=++this._generation;this._otherOptionsCache=r,this._configCache=i,(e=this._playground)==null||e.destroy(),this._playground=void 0,b(this,{config:t,...n}).then(e=>{if(this._generation!==a){e.destroy();return}this._playground=e,this.dispatchEvent(new CustomEvent(`sdkready`,{detail:{sdk:e},bubbles:!0,composed:!0}))})}else{if(this._configCache===i)return;this._configCache=i,t&&this._playground.setConfig(t)}}};customElements.get(`live-codes`)||customElements.define(`live-codes`,S)})()})),p,m,h=e((()=>{n(),p=async e=>{let{LanguageSupport:t,StreamLanguage:n}=await r(async()=>{let{LanguageSupport:e,StreamLanguage:t}=await import(m.language);return{LanguageSupport:e,StreamLanguage:t}},[],import.meta.url);return new t(n.define(e))},m={html:`@codemirror/lang-html`,css:`@codemirror/lang-css`,javascript:`@codemirror/lang-javascript`,json:`@codemirror/lang-json`,language:`@codemirror/language`}})),g,_,v,y,b,x,S,C=e((()=>{g=[`esm.sh`,`skypack`,`esm.run`,`jsdelivr.esm`,`fastly.jsdelivr.esm`,`gcore.jsdelivr.esm`,`testingcf.jsdelivr.esm`,`jsdelivr.b-cdn.esm`,`jspm`],_=[`jsdelivr`,`fastly.jsdelivr`,`unpkg`,`gcore.jsdelivr`,`testingcf.jsdelivr`,`jsdelivr.b-cdn`,`npmcdn`],v=[`jsdelivr.gh`,`fastly.jsdelivr.gh`,`statically`,`gcore.jsdelivr.gh`,`testingcf.jsdelivr.gh`,`jsdelivr.b-cdn.gh`],y={getModuleUrl:(e,{isModule:t=!0,defaultCDN:n=`esm.sh`,external:r}={})=>{e=e.replace(/#nobundle/g,``);let i=e=>!r||!e.includes(`https://esm.sh`)?e:e.includes(`?`)?`${e}&external=${r}`:`${e}?external=${r}`,a=x(e,t,n);return a?i(a):t?i(`https://esm.sh/`+e):`https://cdn.jsdelivr.net/npm/`+e},getUrl:(e,t)=>e.startsWith(`http`)||e.startsWith(`data:`)?e:x(e,!1,t||b())||e,cdnLists:{npm:_,module:g,gh:v},checkCDNs:async(e,t)=>{let n=[t,...y.cdnLists.npm].filter(Boolean);for(let t of n)try{if((await fetch(y.getUrl(e,t),{method:`HEAD`})).ok)return t}catch{}return y.cdnLists.npm[0]}},b=()=>{if(globalThis.appCDN)return globalThis.appCDN;try{return new URL(location.href).searchParams.get(`appCDN`)||y.cdnLists.npm[0]}catch{return y.cdnLists.npm[0]}},x=(e,t,n)=>{let r=t&&e.startsWith(`unpkg:`)?`?module`:``;e.startsWith(`gh:`)?e=e.replace(`gh`,v[0]):e.includes(`:`)||(e=(n||(t?g[0]:_[0]))+`:`+e);for(let t of S){let[n,i]=t;if(n.test(e))return e.replace(n,i)+r}return null},S=[[/^(esm\.sh:)(.+)/i,`https://esm.sh/$2`],[/^(npm:)(.+)/i,`https://esm.sh/$2`],[/^(node:)(.+)/i,`https://esm.sh/$2`],[/^(jsr:)(.+)/i,`https://esm.sh/jsr/$2`],[/^(pr:)(.+)/i,`https://esm.sh/pr/$2`],[/^(pkg\.pr\.new:)(.+)/i,`https://esm.sh/pkg.pr.new/$2`],[/^(skypack:)(.+)/i,`https://cdn.skypack.dev/$2`],[/^(jsdelivr:)(.+)/i,`https://cdn.jsdelivr.net/npm/$2`],[/^(fastly\.jsdelivr:)(.+)/i,`https://fastly.jsdelivr.net/npm/$2`],[/^(gcore\.jsdelivr:)(.+)/i,`https://gcore.jsdelivr.net/npm/$2`],[/^(testingcf\.jsdelivr:)(.+)/i,`https://testingcf.jsdelivr.net/npm/$2`],[/^(jsdelivr\.b-cdn:)(.+)/i,`https://jsdelivr.b-cdn.net/npm/$2`],[/^(jsdelivr\.gh:)(.+)/i,`https://cdn.jsdelivr.net/gh/$2`],[/^(fastly\.jsdelivr\.gh:)(.+)/i,`https://fastly.jsdelivr.net/gh/$2`],[/^(gcore\.jsdelivr\.gh:)(.+)/i,`https://gcore.jsdelivr.net/gh/$2`],[/^(testingcf\.jsdelivr\.gh:)(.+)/i,`https://testingcf.jsdelivr.net/gh/$2`],[/^(jsdelivr\.b-cdn\.gh:)(.+)/i,`https://jsdelivr.b-cdn.net/gh/$2`],[/^(statically:)(.+)/i,`https://cdn.statically.io/gh/$2`],[/^(esm\.run:)(.+)/i,`https://esm.run/$2`],[/^(jsdelivr\.esm:)(.+)/i,`https://cdn.jsdelivr.net/npm/$2/+esm`],[/^(fastly\.jsdelivr\.esm:)(.+)/i,`https://fastly.jsdelivr.net/npm/$2/+esm`],[/^(gcore\.jsdelivr\.esm:)(.+)/i,`https://gcore.jsdelivr.net/npm/$2/+esm`],[/^(testingcf\.jsdelivr\.esm:)(.+)/i,`https://testingcf.jsdelivr.net/npm/$2/+esm`],[/^(jsdelivr\.b-cdn\.esm:)(.+)/i,`https://jsdelivr.b-cdn.net/npm/$2/+esm`],[/^(jspm:)(.+)/i,`https://jspm.dev/$2`],[/^(esbuild:)(.+)/i,`https://esbuild.vercel.app/$2`],[/^(bundle\.run:)(.+)/i,`https://bundle.run/$2`],[/^(unpkg:)(.+)/i,`https://unpkg.com/$2`],[/^(npmcdn:)(.+)/i,`https://npmcdn.com/$2`],[/^(bundlejs:)(.+)/i,`https://deno.bundlejs.com/?file&q=$2`],[/^(bundle:)(.+)/i,`https://deno.bundlejs.com/?file&q=$2`],[/^(deno:)(.+)/i,`https://deno.bundlejs.com/?file&q=https://deno.land/x/$2/mod.ts`],[/^(https:\/\/deno\.land\/.+)/i,`https://deno.bundlejs.com/?file&q=$1`],[/^(github:|https:\/\/github\.com\/)(.[^\/]+?)\/(.[^\/]+?)\/(?!releases\/)(?:(?:blob|raw)\/)?(.+?\/.+)/i,`https://deno.bundlejs.com/?file&q=https://cdn.jsdelivr.net/gh/$2/$3@$4`],[/^(gist\.github:)(.+?\/[0-9a-f]+\/raw\/(?:[0-9a-f]+\/)?.+)$/i,`https://gist.githack.com/$2`],[/^(gitlab:|https:\/\/gitlab\.com\/)([^\/]+.*\/[^\/]+)\/(?:raw|blob)\/(.+?)(?:\?.*)?$/i,`https://deno.bundlejs.com/?file&q=https://gl.githack.com/$2/raw/$3`],[/^(bitbucket:|https:\/\/bitbucket\.org\/)([^\/]+\/[^\/]+)\/(?:raw|src)\/(.+?)(?:\?.*)?$/i,`https://deno.bundlejs.com/?file&q=https://bb.githack.com/$2/raw/$3`],[/^(bitbucket:)snippets\/([^\/]+\/[^\/]+)\/revisions\/([^\/\#\?]+)(?:\?[^#]*)?(?:\#file-(.+?))$/i,`https://bb.githack.com/!api/2.0/snippets/$2/$3/files/$4`],[/^(bitbucket:)snippets\/([^\/]+\/[^\/\#\?]+)(?:\?[^#]*)?(?:\#file-(.+?))$/i,`https://bb.githack.com/!api/2.0/snippets/$2/HEAD/files/$3`],[/^(bitbucket:)\!api\/2.0\/snippets\/([^\/]+\/[^\/]+\/[^\/]+)\/files\/(.+?)(?:\?.*)?$/i,`https://bb.githack.com/!api/2.0/snippets/$2/files/$3`],[/^(api\.bitbucket:)2.0\/snippets\/([^\/]+\/[^\/]+\/[^\/]+)\/files\/(.+?)(?:\?.*)?$/i,`https://bb.githack.com/!api/2.0/snippets/$2/files/$3`],[/^(rawgit:)(.+?\/[0-9a-f]+\/raw\/(?:[0-9a-f]+\/)?.+)$/i,`https://gist.githack.com/$2`],[/^(rawgit:|https:\/\/raw\.githubusercontent\.com)(\/[^\/]+\/[^\/]+|[0-9A-Za-z-]+\/[0-9a-f]+\/raw)\/(.+)/i,`https://deno.bundlejs.com/?file&q=https://raw.githack.com/$2/$3`]]})),w,T,E,ee,te,ne,D,re,ie,ae,oe,se,ce,le,ue,de,O,fe,pe,k,me,he,ge,_e,ve,ye,A,be,xe,Se,Ce,we,Te,Ee,j,De,Oe,M,ke,Ae,je,N,Me,Ne,Pe,P,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,F,Ge,Ke,I,L,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,R,nt,rt,it,z=e((()=>{C(),{getUrl:w,getModuleUrl:T}=y,E=w(`@live-codes/browser-compilers@0.22.12/dist/`),ee=w(`art-template@4.13.2/lib/template-web.js`),te=w(`@asciidoctor/core@2.2.8/dist/browser/asciidoctor.js`),ne=w(`@assemblyscript/loader@0.27.29/umd/index.js`),D=w(`@hatemhosny/astro-internal@0.0.4/`),re=w(`@babel/standalone@7.26.4/babel.js`),ie=w(`@bbob/html@4.3.1/dist/index.min.js`),ae=w(`@bbob/preset-html5@4.3.1/dist/index.min.js`),oe=w(`biwascheme@0.8.0/release/biwascheme.js`),se=w(`@live-codes/browser-haskell@0.1.0/dist/`),ce=w(`brython@3.12.4/`),le=w(`cherry-cljs@0.6.38/`),ue=w(`@live-codes/clio-browser-compiler@0.0.3/public/build/`),de=w(`@live-codes/cljs-selfhosted-compiler@0.3.0/dist/`),O=w(`@live-codes/codemirror@0.4.7/build/`),fe=w(`@codemirror/legacy-modes@6.5.5/mode/`),pe=w(`coffeescript@2.7.0/lib/coffeescript-browser-compiler-legacy/coffeescript.js`),k=w(`@live-codes/dart-wasm@0.7.0/dist/`),me=w(`dot@1.1.3/doT.js`),he=w(`ejs@4.0.1/ejs.js`),ge=w(`eta@3.4.0/dist/eta.umd.js`),_e=`https://ahmedwael216.gitlab.io/fanak/runner/latest/`,ve=`https://ahmedwael216.gitlab.io/fanak/monaco/fanak.js`,ye=w(`gh:live-codes/gleam-precompiled@v0.5.0/`),A=w(`@live-codes/go2js@0.5.0/build/`),be=w(`handlebars@4.7.8/dist/`),xe=w(`imba@2.0.0-alpha.229/dist/`),Se=w(`gh:jscl-project/jscl-project.github.io@058adc599f0d012718ef3ad28e704a92c4dd741e/jscl.js`),Ce=w(`@live-codes/java-wasm@0.1.0/`),we=w(`latex.js@0.13.1/dist/`),Te=w(`latex.js@0.13.1/dist/latex.js`),Ee=w(`liquidjs@10.30.0/dist/liquid.browser.min.js`),j=w(`fengari-web@0.1.4/dist/fengari-web.js`),De=w(`malinajs@0.7.19/`),Oe=w(`mjml-browser@4.15.3/lib/index.js`),M=w(`@live-codes/monaco-languages@0.3.18/dist/`),ke=w(`mustache@4.2.0/mustache.js`),Ae=w(`@live-codes/nim-wasm@0.6.0/`),je=w(`nunjucks@3.2.4/browser/`),N=w(`https://cdn.opalrb.com/opal/1.8.2/`),Me=w(`parinfer@3.13.1/parinfer.js`),Ne=w(`@live-codes/pascal-wasm@0.1.0/dist/pascal-wasm.iife.min.js`),Pe=w(`@live-codes/postcss-import-url@0.1.2/dist/postcss-import-url.js`),P=w(`prettier@3.3.2/`),Fe=w(`@live-codes/prettier-plugin-minizinc@0.2.0/dist/standalone.js`),Ie=w(`@live-codes/prettier-plugin-rust@0.2.0/index.global.js`),Le=w(`@prettier/plugin-php@0.22.2/standalone.js`),Re=w(`requirejs@2.3.6/require.js`),ze=w(`riot@9.2.2/`),Be=w(`@ruby/wasm-wasi@2.7.2/dist/browser.umd.js`),Ve=w(`@live-codes/scala-wasm@0.1.2/`),He=w(`@live-codes/swift-wasm@0.1.0/`),Ue=w(`sql-formatter@12.2.1/dist/sql-formatter.min.js`),We=w(`sql.js@1.10.3/dist/`),F=w(`squint-cljs@0.4.81/`),Ge=w(`@stencil/core@3.2.2/compiler/stencil.js`),Ke=w(`stylis@4.3.6/dist/umd/stylis.js`),I=w(`svelte@5.39.12/`),L=w(`tau-prolog@0.3.4/modules/`),qe=w(`twig@1.17.1/twig.min.js`),Je=`5.9.3`,Ye=w(`typescript@${Je}/lib/typescript.js`),Xe=w(`uniter@2.18.0/dist/uniter.js`),Ze=w(`vue@2`),Qe=w(`vue@3/dist/vue.runtime.esm-browser.prod.js`),$e=w(`livecodes@${{}.SDK_VERSION}/vue.js`),et=w(`vue3-sfc-loader@0.9.5/dist/`),tt=w(`wabt@1.0.35/index.js`),R=w(`@wasm-fmt/clang-format@23.1.0/`),nt=w(`@wasm-fmt/ruff_fmt@0.15.20/`),rt=w(`@wasm-fmt/zig_fmt@0.16.0/`),it=w(`wasmoon@1.16.0/dist/index.js`)})),at,ot=e((()=>{h(),z(),n(),at={name:`ada-wasm`,title:`Ada (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-ada-wasm-script.js}}`],scriptType:`text/ada-wasm`,compiledCodeLanguage:`ada-wasm`,liveReload:!0},extensions:[`ada`,`adb`,`ads`,`hac`,`wasm.ada`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`ada.js`,language:`ada`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{pascal:e}=await import(O+`codemirror-lang-pascal.js`);return{pascal:e}},[],import.meta.url)).pascal)},codejar:{language:`ada`}}}})),st=e((()=>{ot()})),B,V=e((()=>{z(),P+``,B={babel:P+`plugins/babel.js`,estree:P+`plugins/estree.js`,glimmer:P+`plugins/glimmer.js`,html:P+`plugins/html.js`,markdown:P+`plugins/markdown.js`,postcss:P+`plugins/postcss.js`,php:Le,minizinc:Fe,pug:E+`prettier/parser-pug.js`,java:E+`prettier/parser-java.js`,rust:Ie}})),ct,lt=e((()=>{z(),V(),ct={name:`art-template`,title:`art`,longTitle:`art-template`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:ee,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-art-template-compiler.js}}`),self.createArtTemplateCompiler())},extensions:[`art`,`art-template`],editor:`markup`,editorLanguage:`html`}})),ut=e((()=>{lt()})),dt,H,U=e((()=>{dt=(e,t=!0)=>e.replace(/\\/g,t?`\\\\`:`\\`).replace(/`/g,"\\`").replace(/<\/script>/g,`<\\/script>`),H=(e,t)=>({...t.customSettings[e]}),{}.VERSION,{}.SDK_VERSION,{}.GIT_COMMIT,{}.REPO_URL,{}.DOCS_BASE_URL})),W=e((()=>{U(),z()})),ft,pt=e((()=>{z(),W(),ft={name:`asciidoc`,title:`AsciiDoc`,compiler:{url:te,factory:()=>{let e=window.Asciidoctor();return async(t,{config:n})=>e.convert(t,{standalone:!0,attributes:{nofooter:!0},...H(`asciidoc`,n)})}},extensions:[`adoc`,`asciidoc`,`asc`],editor:`markup`}})),mt=e((()=>{pt()})),ht,gt=e((()=>{z(),ht={name:`assembly-wasm`,title:`Assembly (Wasm)`,longTitle:`x86-64 Assembly (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-assembly-wasm-script.js}}`],scriptType:`text/assembly`,compiledCodeLanguage:`assembly-wasm`,liveReload:!0},extensions:[`asm`,`assembly`,`asm-wasm`,`assembly-wasm`,`x86`,`x86-64`,`nasm`,`wasm.asm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`asm.js`,language:`asm`},codejar:{language:`nasm`}},largeDownload:!0}})),_t=e((()=>{gt()})),vt,yt,bt=e((()=>{z(),V(),vt=E+`assemblyscript/assemblyscript.js`,yt={name:`assemblyscript`,title:`AS`,longTitle:`AssemblyScript`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel]}},compiler:{url:vt,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-assemblyscript-compiler.js}}`),self.createAssemblyscriptCompiler()),scripts:({baseUrl:e})=>[ne,e+`{{hash:lang-assemblyscript-script.js}}`],scriptType:`application/wasm-uint8`,compiledCodeLanguage:`wat`,types:{assemblyscript:{url:E+`types/assemblyscript.d.ts`,declareAsModule:!1,autoload:!0}}},extensions:[`as`,`ts`],editor:`script`,editorLanguage:`typescript`}})),xt=e((()=>{bt()})),St,Ct,wt=e((()=>{z(),V(),St=D+`compiler.min.js`,Ct={name:`astro`,title:`Astro`,formatter:{prettier:{name:`html`,pluginUrls:[B.html,B.babel]}},compiler:{url:St,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-astro-compiler.js}}`),self.createAstroCompiler())},extensions:[`astro`],editor:`markup`}})),Tt=e((()=>{wt()})),Et=e((()=>{})),G=e((()=>{Et(),U()})),Dt,Ot=e((()=>{G(),z(),V(),Dt={name:`babel`,title:`Babel`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{url:re,factory:()=>async(e,{config:t})=>{let n=H(`babel`,t),r=H(`@babel/preset-env`,t),i=H(`@babel/preset-typescript`,t),a=H(`@babel/preset-react`,t);return window.Babel.transform(e,{filename:`script.tsx`,presets:[[`env`,{modules:!1,...r}],[`typescript`,i],[`react`,a]],...n}).code}},extensions:[`es`,`babel`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{jsx:4}}}})),kt=e((()=>{Ot()})),At,jt=e((()=>{z(),At={name:`bbcode`,title:`BBCode`,compiler:{url:ie,factory:()=>(self.importScripts(ae),async e=>self.BbobHtml.default(e,self.BbobPresetHTML5.default()))},extensions:[`bbcode`,`bb`],editor:`markup`}})),Mt=e((()=>{jt()})),Nt,Pt=e((()=>{z(),Nt={name:`blazor-wasm`,title:`Blazor (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-blazor-wasm-script.js}}`],scriptType:`text/razor`,compiledCodeLanguage:`blazor-wasm`},extensions:[`razor`,`blazor`,`razor-wasm`,`wasm.razor`],editor:`script`,editorLanguage:`html`,editorSupport:{monaco:{languageSupport:M+`razor.js`,language:`razor`},codejar:{language:`razor`}},largeDownload:!0}})),Ft=e((()=>{Pt()})),It,Lt=e((()=>{It={name:`blockly`,title:`Blockly`,compiler:{factory:()=>async(e,{options:t})=>t?.blockly?.js||``},extensions:[`blockly.xml`,`xml`],editor:`script`,editorLanguage:`xml`}})),Rt=e((()=>{Lt()})),zt,Bt,Vt=e((()=>{z(),zt=E+`civet/civet.js`,Bt={name:`civet`,title:`Civet`,compiler:{url:zt,factory:()=>async e=>window.civet.compile(e,{js:!0})},extensions:[`civet`],editor:`script`,editorLanguage:`coffeescript`}})),Ht=e((()=>{Vt()})),Ut,K,Wt,Gt,Kt,qt,Jt=e((()=>{h(),G(),z(),n(),Ut=(e,t)=>{let n=H(e,t),r=JSON.stringify(n).replace(/</g,`\\u003c`);return`window.livecodes = window.livecodes || {};
window.livecodes.clangWasm = window.livecodes.clangWasm || {};
window.livecodes.clangWasm.settings = { ${JSON.stringify(e)}: ${r} };`},K=({name:e,title:t,longTitle:n,scriptType:i,extensions:a,fileName:o,editorLanguage:s})=>({name:e,title:t,longTitle:n,formatter:{factory:async()=>{let e=await r(()=>import(R+`clang-format-web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,o,`Google`)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-clang-wasm-script.js}}`],inlineScript:({config:t})=>Ut(e,t),scriptType:i,compiledCodeLanguage:e,liveReload:!0},extensions:a,editor:`script`,editorSupport:{monaco:{languageSupport:M+s+`.js`,language:s},codemirror:{languageSupport:async()=>p((await r(async()=>{let{cpp:e}=await import(O+`codemirror-lang-cpp.js`);return{cpp:e}},[],import.meta.url)).cpp)},codejar:{language:s===`objcpp`?`objc`:s}},largeDownload:!0}),Wt=K({name:`c-wasm`,title:`C (Wasm)`,scriptType:`text/c-wasm`,extensions:[`c`,`h`,`cwasm`,`c-wasm`,`wasm.c`,`clang.c`,`clang-c`],fileName:`main.c`,editorLanguage:`c`}),Gt=K({name:`cpp-wasm`,title:`C++ (Wasm)`,scriptType:`text/cpp-wasm`,extensions:[`cpp`,`cc`,`cp`,`cxx`,`c++`,`cppm`,`ixx`,`ii`,`hpp`,`cppwasm`,`cpp-wasm`,`wasm.cpp`,`clang`,`clang.cpp`,`clang-cpp`],fileName:`main.cpp`,editorLanguage:`cpp`}),Kt=K({name:`objc-wasm`,title:`Obj-C`,longTitle:`Objective-C (Wasm)`,scriptType:`text/objc-wasm`,extensions:[`m`,`objc`,`objc-wasm`,`objective-c`,`wasm.m`,`clang.m`,`clang-objc`],fileName:`main.m`,editorLanguage:`objc`}),qt=K({name:`objcpp-wasm`,title:`Obj-C++`,longTitle:`Objective-C++ (Wasm)`,scriptType:`text/objcpp-wasm`,extensions:[`mm`,`objcpp`,`objcpp-wasm`,`objc++`,`objective-c++`,`wasm.mm`,`clang.mm`,`clang-objcpp`],fileName:`main.mm`,editorLanguage:`objcpp`})})),Yt=e((()=>{Jt()})),Xt,Zt=e((()=>{z(),Xt={name:`clio`,title:`Clio`,compiler:{url:ue+`compile.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-clio-compiler.js}}`),self.createClioCompiler()),scripts:[ue+`exec.js`]},extensions:[`clio`],editor:`script`,editorLanguage:`coffeescript`}})),Qt=e((()=>{Zt()})),$t,en=e((()=>{$t=e=>typeof e==`string`?{code:e,info:{}}:e})),tn,nn=e((()=>{en(),tn=async(e,t,n,r={},i=self)=>new Promise(a=>{if(!e||!t||!n)return a($t(``));let o=async function(n){let r=n.data.payload;n.data.trigger===`compileInCompiler`&&r?.content===e&&r?.language===t&&(i.removeEventListener(`message`,o),a($t(r.compiled)))};i.addEventListener(`message`,o),i.postMessage({type:`compileInCompiler`,payload:{content:e,language:t,config:n,options:r}})})})),rn=e((()=>{U()})),an=e((()=>{W(),U(),rn()})),on=e((()=>{z()})),sn,cn,ln,un,dn,fn,pn,mn=e((()=>{G(),z(),sn={name:`autoprefixer`,title:`Autoprefixer`,isPostcssPlugin:!0,compiler:{url:E+`autoprefixer/autoprefixer.js`,factory:e=>self.autoprefixer.autoprefixer({...H(`autoprefixer`,e)})},editor:`style`},cn={name:`cssnano`,title:`cssnano`,isPostcssPlugin:!0,compiler:{url:E+`cssnano/cssnano.js`,factory:()=>{let e=self.cssnano.cssnanoPresetDefault().plugins,t=[];for(let n of e){let[e,r]=n;(r===void 0||typeof r==`object`&&!r.exclude||typeof r==`boolean`&&r===!0)&&t.push(e(r))}return t}},editor:`style`},ln={name:`postcssImportUrl`,title:`Import Url`,isPostcssPlugin:!0,compiler:{url:Pe,factory:e=>self.postcssImportUrl({...H(`postcssImportUrl`,e)})},editor:`style`},un={name:`postcssPresetEnv`,title:`Preset Env`,isPostcssPlugin:!0,compiler:{url:E+`postcss-preset-env/postcss-preset-env.js`,factory:e=>self.postcssPresetEnv.postcssPresetEnv({autoprefixer:!1,...H(`postcssPresetEnv`,e)})},editor:`style`},dn={name:`purgecss`,title:`PurgeCSS`,isPostcssPlugin:!0,needsHTML:!0,compiler:{url:E+`purgecss/purgecss.js`,factory:(e,t,n)=>self.purgecss.purgecss({...H(`purgecss`,e),content:[{raw:`<template>${n.html}\n<script>${e.script.content}<\/script></template>`,extension:`html`}]})},editor:`style`},fn={name:`tokencss`,title:`Token CSS`,isPostcssPlugin:!0,compiler:{url:E+`tokencss/tokencss.js`,factory:e=>{let t=H(`tokencss`,e);Object.keys(t).length===0&&(t.$schema=`https://tokencss.com/schema@0.0.1`,t.extends=`@tokencss/core/preset`);let n=t.extends?.includes(`@tokencss/core/preset`)?((e,t)=>{let n=JSON.parse(JSON.stringify(e));return Object.keys(t).forEach(e=>{n[e]=typeof t[e]!=`object`||Array.isArray(t[e])?t[e]:{...n[e],...t[e]}}),n})(self.tokencss.preset,t):t;return self.tokencss.tokencss({config:n})}},editor:`style`},pn={name:`cssmodules`,title:`CSS Modules`,isPostcssPlugin:!0,needsHTML:!0,compiler:{url:E+`postcss-modules/postcss-modules.js`,factory:(e,t,n)=>{let r=H(`cssmodules`,e);return self.postcssModules.postcssModules({localsConvention:`camelCase`,...r,getJSON(e,t,i){let a=r.addClassesToHTML!==!1,o=r.removeOriginalClasses===!0;a&&(n.html=self.postcssModules.addClassesToHtml(n.html,t,o)),n.compileInfo={...n.compileInfo,cssModules:t,...a?{modifiedHTML:n.html}:{}}}})}},editor:`style`}})),hn,gn=e((()=>{z(),hn={name:`postcss`,title:`Processors:`,isPostcssPlugin:!1,compiler:{url:E+`postcss/postcss.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:processor-postcss-compiler.js}}`),self.createPostcssCompiler())},editor:`style`,hidden:!0}})),_n=e((()=>{mn(),gn()})),vn,yn=e((()=>{z(),vn={name:`lightningcss`,title:`Lightning CSS`,isPostcssPlugin:!1,compiler:{url:E+`lightningcss/lightningcss.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:processor-lightningcss-compiler.js}}`),self.createLightningcssCompiler())},editor:`style`}})),bn=e((()=>{yn()})),xn,Sn=e((()=>{z(),xn={name:`tailwindcss`,title:`Tailwind CSS`,isPostcssPlugin:!1,needsHTML:!0,compiler:{url:E+`tailwindcss/tailwindcss.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:processor-tailwindcss-compiler.js}}`),self.createTailwindcssCompiler())},editor:`style`}})),Cn=e((()=>{Sn()})),wn,Tn=e((()=>{z(),wn={name:`unocss`,title:`UnoCSS`,isPostcssPlugin:!1,needsHTML:!0,compiler:{url:E+`unocss/unocss.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:processor-unocss-compiler.js}}`),self.createUnocssCompiler())},editor:`style`}})),En=e((()=>{Tn()})),Dn,On=e((()=>{z(),Dn={name:`windicss`,title:`Windi CSS`,isPostcssPlugin:!1,needsHTML:!0,compiler:{url:E+`windicss/windicss.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:processor-windicss-compiler.js}}`),self.createWindicssCompiler())},editor:`style`}})),kn=e((()=>{On()})),An,jn=e((()=>{bn(),_n(),Cn(),En(),kn(),An=[...[xn,Dn,wn,fn,dn,ln,sn,un,vn,cn,pn],hn]})),Mn=e((()=>{on(),Gl(),_n(),V(),jn(),W()})),Nn=e((()=>{Mn(),G()})),Pn,q,Fn,In=e((()=>{Pn=e=>{try{return new URL(e).hostname}catch{return``}},q=(e,t)=>e===t||e.endsWith(`.`+t),Fn=(e=location.origin)=>{let t=Pn(e);return!!(t&&(q(t,`livecodes.io`)||q(t,`livecodes.pages.dev`)||q(t,`localpen.pages.dev`)||{}.HOST_NAME&&q(t,{}.HOST_NAME)||q(t,`localhost`)||t===`127.0.0.1`||t.endsWith(`.test`)))}})),Ln=t(((e,t)=>{var n=(function(){var e=String.fromCharCode,t=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,n=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$`,r={};function i(e,t){if(!r[e]){r[e]={};for(var n=0;n<e.length;n++)r[e][e.charAt(n)]=n}return r[e][t]}var a={compressToBase64:function(e){if(e==null)return``;var n=a._compress(e,6,function(e){return t.charAt(e)});switch(n.length%4){default:case 0:return n;case 1:return n+`===`;case 2:return n+`==`;case 3:return n+`=`}},decompressFromBase64:function(e){return e==null?``:e==``?null:a._decompress(e.length,32,function(n){return i(t,e.charAt(n))})},compressToUTF16:function(t){return t==null?``:a._compress(t,15,function(t){return e(t+32)})+` `},decompressFromUTF16:function(e){return e==null?``:e==``?null:a._decompress(e.length,16384,function(t){return e.charCodeAt(t)-32})},compressToUint8Array:function(e){for(var t=a.compress(e),n=new Uint8Array(t.length*2),r=0,i=t.length;r<i;r++){var o=t.charCodeAt(r);n[r*2]=o>>>8,n[r*2+1]=o%256}return n},decompressFromUint8Array:function(t){if(t==null)return a.decompress(t);for(var n=Array(t.length/2),r=0,i=n.length;r<i;r++)n[r]=t[r*2]*256+t[r*2+1];var o=[];return n.forEach(function(t){o.push(e(t))}),a.decompress(o.join(``))},compressToEncodedURIComponent:function(e){return e==null?``:a._compress(e,6,function(e){return n.charAt(e)})},decompressFromEncodedURIComponent:function(e){return e==null?``:e==``?null:(e=e.replace(/ /g,`+`),a._decompress(e.length,32,function(t){return i(n,e.charAt(t))}))},compress:function(t){return a._compress(t,16,function(t){return e(t)})},_compress:function(e,t,n){if(e==null)return``;var r,i,a={},o={},s=``,c=``,l=``,u=2,d=3,f=2,p=[],m=0,h=0,g;for(g=0;g<e.length;g+=1)if(s=e.charAt(g),Object.prototype.hasOwnProperty.call(a,s)||(a[s]=d++,o[s]=!0),c=l+s,Object.prototype.hasOwnProperty.call(a,c))l=c;else{if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++),a[c]=d++,l=String(s)}if(l!==``){if(Object.prototype.hasOwnProperty.call(o,l)){if(l.charCodeAt(0)<256){for(r=0;r<f;r++)m<<=1,h==t-1?(h=0,p.push(n(m)),m=0):h++;for(i=l.charCodeAt(0),r=0;r<8;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}else{for(i=1,r=0;r<f;r++)m=m<<1|i,h==t-1?(h=0,p.push(n(m)),m=0):h++,i=0;for(i=l.charCodeAt(0),r=0;r<16;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1}u--,u==0&&(u=2**f,f++),delete o[l]}else for(i=a[l],r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;u--,u==0&&(u=2**f,f++)}for(i=2,r=0;r<f;r++)m=m<<1|i&1,h==t-1?(h=0,p.push(n(m)),m=0):h++,i>>=1;for(;;)if(m<<=1,h==t-1){p.push(n(m));break}else h++;return p.join(``)},decompress:function(e){return e==null?``:e==``?null:a._decompress(e.length,32768,function(t){return e.charCodeAt(t)})},_decompress:function(t,n,r){var i=[],a=4,o=4,s=3,c=``,l=[],u,d,f,p,m,h,g,_={val:r(0),position:n,index:1};for(u=0;u<3;u+=1)i[u]=u;for(f=0,m=2**2,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;switch(f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;g=e(f);break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;g=e(f);break;case 2:return``}for(i[3]=g,d=g,l.push(g);;){if(_.index>t)return``;for(f=0,m=2**s,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;switch(g=f){case 0:for(f=0,m=2**8,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 1:for(f=0,m=2**16,h=1;h!=m;)p=_.val&_.position,_.position>>=1,_.position==0&&(_.position=n,_.val=r(_.index++)),f|=(p>0?1:0)*h,h<<=1;i[o++]=e(f),g=o-1,a--;break;case 2:return l.join(``)}if(a==0&&(a=2**s,s++),i[g])c=i[g];else if(g===o)c=d+d.charAt(0);else return null;l.push(c),i[o++]=d+c.charAt(0),a--,d=c,a==0&&(a=2**s,s++)}}};return a})();typeof define==`function`&&define.amd?define(function(){return n}):t!==void 0&&t!=null&&(t.exports=n)})),Rn=e((()=>{Ln()})),zn=e((()=>{})),Bn=e((()=>{})),Vn=e((()=>{})),Hn=e((()=>{zn(),Bn(),Vn()})),Un=e((()=>{})),Wn=e((()=>{Hn(),U(),z()})),Gn=e((()=>{Rn(),Wn()})),Kn=e((()=>{Wn()})),qn=e((()=>{Hn()})),Jn=e((()=>{U(),Kn(),qn(),Wn()})),Yn=e((()=>{Gn(),Un(),Kn(),qn(),Wn(),Jn()})),Xn=e((()=>{Yn(),G()})),Zn=e((()=>{})),Qn=e((()=>{G()})),$n=e((()=>{`${{}.SANDBOX_HOST_NAME}${{}.SANDBOX_PORT}`,{}.SELF_HOSTED===`true`&&{}.SANDBOX_HOST_NAME!==`null`||location.hostname===`localhost`||location.hostname===`127.0.0.1`||{}.CI})),er=e((()=>{In(),{}.SELF_HOSTED===`true`?{}.SELF_HOSTED_SHARE:Fn()})),tr=e((()=>{rn()})),nr=e((()=>{In(),Xn(),Zn(),Qn(),C(),$n(),er(),tr()})),rr=e((()=>{Mn(),nr(),G(),Nn(),rn()})),ir=e((()=>{rr()})),ar=e((()=>{an(),nn(),Nn(),ir(),rn(),en()})),J,or,sr=e((()=>{z(),J=()=>{let e=Me;return self.importScripts(e),async e=>({formatted:window.parinfer.parenMode(e).text,cursorOffset:0})},or={name:`commonlisp`,title:`Lisp`,longTitle:`Common Lisp`,formatter:{factory:J},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Se,e+`{{hash:lang-commonlisp-script.js}}`],scriptType:`text/commonlisp`,compiledCodeLanguage:`commonlisp`},extensions:[`lisp`,`common-lisp`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`commonlisp.js`},codemirror:{language:`scheme`},codejar:{language:`scheme`}}}})),cr=e((()=>{sr()})),lr,ur=e((()=>{ar(),h(),z(),cr(),n(),lr={name:`clojurescript-cherry`,title:`CLJS (cherry)`,longTitle:`ClojureScript (cherry)`,formatter:{factory:J},compiler:{url:le+`lib/cherry.umd.js`,factory:()=>async(e,{config:t,options:n})=>{let r=self.CherryCljs.compileString(e);return e.includes(`#jsx`)?(await tn(r,`jsx`,t,n)).code:r},imports:{"cherry-cljs":le+`index.js`,"cherry-cljs/cljs.core.js":le+`cljs.core.js`,"cherry-cljs/lib/clojure.string.js":`lib/clojure.string.js`,"cherry-cljs/lib/clojure.set.js":`lib/clojure.set.js`,"cherry-cljs/lib/clojure.walk.js":`lib/clojure.walk.js`,"squint-cljs":F+`index.js`,"squint-cljs/core.js":F+`core.js`,"squint-cljs/string.js":F+`string.js`,"squint-cljs/src/squint/string.js":F+`src/squint/string.js`,"squint-cljs/src/squint/set.js":F+`src/squint/set.js`}},extensions:[`clojurescript-cherry`,`cljs-cherry`,`clojurescript`,`cljs`,`clj`,`cljc`,`edn`,`clojure`],deprecation:e=>[`clojurescript`,`cljs`,`clj`,`cljc`,`edn`,`clojure`].includes(e)?{old:`clojurescript-cherry`,new:`clojurescript-selfhosted`}:void 0,editor:`script`,editorSupport:{monaco:{languageSupport:M+`clojurescript.js`,language:`clojurescript`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{clojure:e}=await import(O+`codemirror-lang-clojure.js`);return{clojure:e}},[],import.meta.url)).clojure)},codejar:{language:`clojure`}}}})),dr=e((()=>{ur()})),fr,pr=e((()=>{h(),z(),n(),fr={name:`clojurescript-selfhosted`,title:`CLJS (self-hosted)`,longTitle:`ClojureScript (self-hosted compiler)`,compiler:{url:de+`index.iife.js`,factory:async()=>(await self.CljsSelfHosted.createCljsCompiler({baseUrl:de})).compile,scripts:[de+`cljs-runtime.js`],inlineScript:`(()=>{const cljs=(window.cljs=window.cljs||{});cljs.user=cljs.user||{};})();`},extensions:[`clojurescript`,`cljs-selfhosted`,`cljs`,`clj`,`cljc`,`edn`,`clojure`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`clojurescript.js`,language:`clojurescript`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{clojure:e}=await import(O+`codemirror-lang-clojure.js`);return{clojure:e}},[],import.meta.url)).clojure)},codejar:{language:`clojure`}},largeDownload:!0}})),mr=e((()=>{pr()})),hr,gr,_r=e((()=>{h(),G(),z(),n(),hr=e=>{let t=H(`cobol-wasm`,e);return`window.livecodes = window.livecodes || {};
window.livecodes.cobol = window.livecodes.cobol || {};
window.livecodes.cobol.settings = ${JSON.stringify(t).replace(/</g,`\\u003c`)};`},gr={name:`cobol-wasm`,title:`COBOL (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-cobol-wasm-script.js}}`],inlineScript:({config:e})=>hr(e),scriptType:`text/cobol-wasm`,compiledCodeLanguage:`cobol`,liveReload:!0},extensions:[`cobol`,`cob`,`cbl`,`cpy`,`gnucobol`,`wasm.cobol`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`cobol.js`,language:`cobol`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{cobol:e}=await import(O+`codemirror-lang-cobol.js`);return{cobol:e}},[],import.meta.url)).cobol)},codejar:{language:`cobol`}},largeDownload:!0}})),vr=e((()=>{_r()})),yr,br=e((()=>{h(),G(),z(),n(),yr={name:`coffeescript`,title:`Coffee`,longTitle:`CoffeeScript`,compiler:{url:pe,factory:()=>async(e,{config:t})=>window.CoffeeScript.compile(e,{bare:!0,...H(`coffeescript`,t)})},extensions:[`coffee`],editor:`script`,editorSupport:{codemirror:{languageSupport:async()=>p((await r(async()=>{let{coffeescript:e}=await import(O+`codemirror-lang-coffeescript.js`);return{coffeescript:e}},[],import.meta.url)).coffeescript)}}}})),xr=e((()=>{br()})),Sr,Cr,wr=e((()=>{z(),n(),Sr=E+`jscpp/JSCPP.es5.min.js`,Cr={name:`cpp`,title:`C++`,formatter:{factory:async()=>{let e=await r(()=>import(R+`clang-format-web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,`main.cpp`,`Google`)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Sr,e+`{{hash:lang-cpp-script.js}}`],scriptType:`text/cpp`,compiledCodeLanguage:`cpp`},extensions:[`cpp`,`cc`,`cp`,`cxx`,`c++`,`cppm`,`ixx`,`ii`,`hpp`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`cpp.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{cpp:e}=await import(O+`codemirror-lang-cpp.js`);return{cpp:e}},[],import.meta.url)).cpp()}}}})),Tr=e((()=>{wr()})),Er,Dr,Or=e((()=>{h(),G(),z(),n(),Er=e=>{let t=H(`crystal-wasm`,e);return`window.livecodes = window.livecodes || {};
window.livecodes.crystalWasm = window.livecodes.crystalWasm || {};
window.livecodes.crystalWasm.settings = { "crystal-wasm": ${JSON.stringify(t).replace(/</g,`\\u003c`)} };`},Dr={name:`crystal-wasm`,title:`Crystal (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-crystal-wasm-script.js}}`],inlineScript:({config:e})=>Er(e),scriptType:`text/crystal-wasm`,compiledCodeLanguage:`crystal-wasm`,liveReload:!0},extensions:[`cr`,`crystal`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`crystal.js`,language:`crystal`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{crystal:e}=await import(O+`codemirror-lang-crystal.js`);return{crystal:e}},[],import.meta.url)).crystal)},codejar:{language:`crystal`}},largeDownload:!0}})),kr=e((()=>{Or()})),Ar,jr=e((()=>{h(),z(),n(),Ar={name:`csharp-wasm`,title:`C# (Wasm)`,formatter:{factory:async()=>{let e=await r(()=>import(R+`clang-format-web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,`main.cs`,`Microsoft`)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-csharp-wasm-script.js}}`],scriptType:`text/csharp-wasm`,compiledCodeLanguage:`csharp-wasm`,liveReload:!0},extensions:[`cs`,`csharp`,`wasm.cs`,`cs-wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`csharp.js`,language:`csharp`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{csharp:e}=await import(O+`codemirror-lang-clike.js`);return{csharp:e}},[],import.meta.url)).csharp)},codejar:{language:`csharp`}},largeDownload:!0}})),Mr=e((()=>{jr()})),Nr,Pr=e((()=>{h(),V(),n(),Nr={name:`css`,title:`CSS`,info:!1,formatter:{prettier:{name:`css`,pluginUrls:[B.postcss]}},compiler:{factory:()=>async e=>e},extensions:[`css`],editor:`style`,editorSupport:{codemirror:{languageSupport:async()=>{let{css:e}=await r(async()=>{let{css:e}=await import(m.css);return{css:e}},[],import.meta.url);return e()}}}}})),Fr=e((()=>{Pr()})),Ir,Lr=e((()=>{h(),z(),n(),Ir={name:`d-wasm`,title:`D (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-d-wasm-script.js}}`],scriptType:`text/d-wasm`,compiledCodeLanguage:`d-wasm`,liveReload:!0},extensions:[`d`,`di`,`dlang`,`dmd`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`d.js`,language:`d`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{d:e}=await import(O+`codemirror-lang-d.js`);return{d:e}},[],import.meta.url)).d)},codejar:{language:`d`}},largeDownload:!0}})),Rr=e((()=>{Lr()})),zr,Br=e((()=>{h(),z(),n(),zr={name:`dart`,title:`Dart`,formatter:{factory:async()=>{self.importScripts(k+`dart-wasm.iife.js`);let e=await self.DartWasm.createCompiler({baseUrl:k});return async t=>({formatted:await e?.format(t)})}},compiler:{url:k+`dart-wasm.iife.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-dart-compiler.js}}`),self.createDartCompiler({engine:`dart`,assetBaseUrl:k})),scripts:({baseUrl:e})=>[k+`dart-wasm.iife.js`,e+`{{hash:lang-dart-script.js}}`]},extensions:[`dart`,`dartlang`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`dart.js`,language:`dart`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{dart:e}=await import(O+`codemirror-lang-clike.js`);return{dart:e}},[],import.meta.url)).dart)},codejar:{language:`dart`}},largeDownload:!0}})),Vr=e((()=>{Br()})),Hr,Ur,Wr=e((()=>{V(),n(),Hr=async(e,{baseUrl:t,config:n})=>{let{diagramsCompiler:i}=await r(async()=>{let{diagramsCompiler:e}=await import(t+`{{hash:lang-diagrams-compiler-esm.js}}`);return{diagramsCompiler:e}},[],import.meta.url);return i(e,{config:n})},Ur={name:`diagrams`,title:`Diagrams`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{factory:()=>async e=>e||``,runOutsideWorker:Hr},extensions:[`diagrams`,`diagram`,`graph`,`plt`],editor:`markup`,editorLanguage:`html`}})),Gr=e((()=>{Wr()})),Kr,qr=e((()=>{z(),V(),Kr={name:`dot`,title:`doT`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:me,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-dot-compiler.js}}`),self.createDotCompiler())},extensions:[`dot`],editor:`markup`,editorLanguage:`html`}})),Jr=e((()=>{qr()})),Yr,Xr,Zr=e((()=>{z(),n(),Yr=async(e,{baseUrl:t,config:n})=>{let{duckdbCompiler:i}=await r(async()=>{let{duckdbCompiler:e}=await import(t+`{{hash:lang-duckdb-compiler-esm.js}}`);return{duckdbCompiler:e}},[],import.meta.url);return i(e,{baseUrl:t,config:n})},Xr={name:`duckdb`,title:`DuckDB`,formatter:{factory:()=>(importScripts(Ue),async e=>({formatted:await self.sqlFormatter.format(e,{linesBetweenQueries:2}),cursorOffset:0}))},compiler:{factory:()=>async e=>e,runOutsideWorker:Yr,scripts:({baseUrl:e})=>[e+`{{hash:lang-sql-script.js}}`],scriptType:`application/json`,compiledCodeLanguage:`json`},extensions:[`duckdb.sql`,`duckdb`],editor:`script`,editorLanguage:`sql`}})),Qr=e((()=>{Zr()})),$r,ei=e((()=>{z(),V(),$r={name:`ejs`,title:`EJS`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:he,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-ejs-compiler.js}}`),self.createEjsCompiler())},extensions:[`ejs`],editor:`markup`,editorLanguage:`html`}})),ti=e((()=>{ei()})),ni,ri=e((()=>{h(),z(),n(),ni={name:`elixir-wasm`,title:`Elixir (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-elixir-wasm-script.js}}`],scriptType:`text/elixir-wasm`,compiledCodeLanguage:`elixir`,liveReload:!0},extensions:[`ex`,`exs`,`elixir`,`elixir-wasm`,`wasm.ex`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`elixir.js`,language:`elixir`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{ruby:e}=await import(O+`codemirror-lang-ruby.js`);return{ruby:e}},[],import.meta.url)).ruby)},codejar:{language:`elixir`}},largeDownload:!0}})),ii=e((()=>{ri()})),ai,oi=e((()=>{h(),z(),n(),ai={name:`elm`,title:`Elm`,compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-elm-compiler.js}}`),self.createElmCompiler())},extensions:[`elm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`elm.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{elm:e}=await import(O+`codemirror-lang-elm.js`);return{elm:e}},[],import.meta.url)).elm)}},largeDownload:!0}})),si=e((()=>{oi()})),ci,li=e((()=>{h(),z(),n(),ci={name:`erlang-wasm`,title:`Erlang (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-erlang-wasm-script.js}}`],scriptType:`text/erlang-wasm`,compiledCodeLanguage:`erlang`,liveReload:!0},extensions:[`erl`,`erlang`,`erlang-wasm`,`wasm.erl`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`erlang.js`,language:`erlang`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{erlang:e}=await import(O+`codemirror-lang-erlang.js`);return{erlang:e}},[],import.meta.url)).erlang)},codejar:{language:`erlang`}},largeDownload:!0}})),ui=e((()=>{li()})),di,fi=e((()=>{z(),V(),di={name:`eta`,title:`Eta`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:ge,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-eta-compiler.js}}`),self.createEtaCompiler())},extensions:[`eta`],editor:`markup`,editorLanguage:`html`}})),pi=e((()=>{fi()})),mi,hi=e((()=>{h(),z(),n(),mi={name:`fanak`,title:`Fanak`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-fanak-script.js}}`],scriptType:`text/fanak`,compiledCodeLanguage:`fanak`,liveReload:!0},extensions:[`fnk`,`fanak`],editor:`script`,editorSupport:{monaco:{language:`fanak`,languageSupport:async e=>{try{await(await r(()=>import(ve),[],import.meta.url)).default?.(e,()=>void 0,{baseUrl:_e})}catch{e.languages.register({id:`fanak`})}}},codemirror:{languageSupport:async()=>p((await r(async()=>{let{csharp:e}=await import(O+`codemirror-lang-clike.js`);return{csharp:e}},[],import.meta.url)).csharp)},codejar:{language:`csharp`}},largeDownload:!0}})),gi=e((()=>{hi()})),_i,vi=e((()=>{z(),cr(),_i={name:`fennel`,title:`Fennel`,formatter:{factory:J},compiler:{url:j,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-fennel-compiler.js}}`),self.createFennelCompiler()),scripts:[j],scriptType:`application/lua`,compiledCodeLanguage:`lua`},extensions:[`fnl`],editor:`script`,editorLanguage:`scheme`}})),yi=e((()=>{vi()})),bi,xi=e((()=>{G(),z(),V(),bi={name:`flow`,title:`Flow`,formatter:{prettier:{name:`babel-flow`,pluginUrls:[B.babel,B.html]}},compiler:{url:E+`flow-remove-types/flow-remove-types.js`,factory:()=>async(e,{config:t})=>window.flowRemoveTypes.transpile(e,{all:!0,...H(`flow`,t)}).toString()},extensions:[`flow`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{jsx:4}}}})),Si=e((()=>{xi()})),Ci,wi=e((()=>{z(),Vr(),Ci={...zr,name:`flutter`,title:`Flutter`,compiler:{url:k+`dart-wasm.iife.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-dart-compiler.js}}`),self.createDartCompiler({engine:`flutter`,assetBaseUrl:k})),scripts:({baseUrl:e})=>[k+`dart-wasm.iife.js`,e+`{{hash:lang-flutter-script.js}}`]},extensions:[`flutter`],editorLanguage:`dart`}})),Ti=e((()=>{wi()})),Ei,Di=e((()=>{h(),z(),n(),Ei={name:`fortran-wasm`,title:`Fortran (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-fortran-wasm-script.js}}`],scriptType:`text/fortran-wasm`,compiledCodeLanguage:`fortran`,liveReload:!0},extensions:[`f90`,`f95`,`f03`,`f08`,`f`,`for`,`ftn`,`fortran`,`lfortran`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`fortran.js`,language:`fortran`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{fortran:e}=await import(O+`codemirror-lang-fortran.js`);return{fortran:e}},[],import.meta.url)).fortran)},codejar:{language:`fortran`}},largeDownload:!0}})),Oi=e((()=>{Di()})),ki,Ai=e((()=>{h(),z(),n(),ki={name:`fsharp`,title:`F#`,compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-fsharp-compiler.js}}`),self.createFSharpCompiler())},extensions:[`fs`,`fsharp`,`fsx`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`fsharp.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{fSharp:e}=await import(O+`codemirror-lang-mllike.js`);return{fSharp:e}},[],import.meta.url)).fSharp)},codejar:{language:`fsharp`}}}})),ji=e((()=>{Ai()})),Mi,Ni=e((()=>{Mi={name:`fsharp-wasm`,title:`F# (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-fsharp-wasm-script.js}}`],scriptType:`text/fsharp-wasm`,compiledCodeLanguage:`fsharp`,liveReload:!0},extensions:[`fs`,`fsharp`,`fsx`,`wasm.fs`,`fs-wasm`,`wasm.fsx`],editor:`script`,editorSupport:{monaco:{language:`fsharp`},codemirror:{language:`fsharp`},codejar:{language:`fsharp`}},largeDownload:!0}})),Pi=e((()=>{Ni()})),Fi,Ii=e((()=>{h(),z(),n(),Fi={name:`gleam`,title:`Gleam`,compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-gleam-compiler.js}}`),self.createGleamCompiler()),loadAsExternalModule:!0,inlineModule:`(async() => {
      const main = (await import('./script')).main;
      if (typeof main === "function") main();
    })();
`},extensions:[`gleam`],editor:`script`,editorSupport:{monaco:{language:`swift`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{swift:e}=await import(O+`codemirror-lang-swift.js`);return{swift:e}},[],import.meta.url)).swift)},codejar:{language:`swift`}}}})),Li=e((()=>{Ii()})),Ri,zi=e((()=>{z(),n(),Ri={name:`go`,title:`Go`,formatter:{factory:()=>(importScripts(A+`go2js-format.js`),async e=>{if(!e)return{formatted:``,cursorOffset:0};let[t,n]=globalThis.go2jsFormat(e);return n?(console.error(n),{formatted:e,cursorOffset:0}):{formatted:t,cursorOffset:0}})},compiler:{url:A+`go2js-compile.js`,factory:()=>e=>new Promise(t=>{if(!e){t(``);return}let n=A.endsWith(`/`)?A.slice(0,-1):A;globalThis.go2jsCompile(e,n,(e,n)=>{e?(console.error(e),t(``)):t(n)})})},extensions:[`go`,`golang`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`go.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{go:e}=await import(O+`codemirror-lang-go.js`);return{go:e}},[],import.meta.url)).go()}}}})),Bi=e((()=>{zi()})),Vi,Hi=e((()=>{zi(),Vi={name:`go-wasm`,title:`Go (Wasm)`,formatter:Ri.formatter,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-go-wasm-script.js}}`],liveReload:!0,scriptType:`text/go-wasm`,compiledCodeLanguage:`go`},extensions:[`wasm.go`,`go-wasm`,`gowasm`],editor:`script`,editorLanguage:`go`,largeDownload:!0}})),Ui=e((()=>{Hi()})),Wi,Gi=e((()=>{z(),Wi={name:`haml`,title:`Haml`,compiler:{url:E+`clientside-haml-js/haml.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-haml-compiler.js}}`),self.createHamlCompiler())},extensions:[`haml`],editor:`markup`}})),Ki=e((()=>{Gi()})),qi,Ji,Yi=e((()=>{z(),V(),qi=be+`handlebars.min.js`,be+``,Ji={name:`handlebars`,title:`Handlebars`,formatter:{prettier:{name:`glimmer`,pluginUrls:[B.glimmer]}},compiler:{url:qi,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-handlebars-compiler.js}}`),self.createHandlebarsCompiler())},extensions:[`hbs`,`handlebars`],editor:`markup`,editorLanguage:`html`}})),Xi=e((()=>{Yi()})),Zi,Qi=e((()=>{h(),z(),n(),Zi={name:`haskell`,title:`Haskell`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[se+`browser-haskell.iife.js`,e+`{{hash:lang-haskell-script.js}}`],scriptType:`text/haskell`,liveReload:!0},extensions:[`hs`,`lhs`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`haskell.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{haskell:e}=await import(O+`codemirror-lang-haskell.js`);return{haskell:e}},[],import.meta.url)).haskell)}}}})),$i=e((()=>{Qi()})),ea,ta=e((()=>{h(),z(),n(),ea={name:`haskell-wasm`,title:`Haskell (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-haskell-wasm-script.js}}`],scriptType:`text/haskell-wasm`,compiledCodeLanguage:`haskell`,liveReload:!0},extensions:[`wasm.hs`,`hs-wasm`,`hswasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`haskell.js`,language:`haskell`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{haskell:e}=await import(O+`codemirror-lang-haskell.js`);return{haskell:e}},[],import.meta.url)).haskell)},codejar:{language:`haskell`}},largeDownload:!0}})),na=e((()=>{ta()})),ra,ia=e((()=>{h(),V(),n(),ra={name:`html`,title:`HTML`,info:!1,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{factory:()=>async e=>e},extensions:[`html`,`htm`],editor:`markup`,editorSupport:{codemirror:{languageSupport:async()=>{let{html:e}=await r(async()=>{let{html:e}=await import(m.html);return{html:e}},[],import.meta.url);return e()}}}}})),aa=e((()=>{ia()})),oa,sa=e((()=>{z(),oa={name:`imba`,title:`Imba`,compiler:{url:xe+`compiler.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-imba-compiler.js}}`),self.createImbaCompiler()),imports:{imba:xe+`imba.mjs`}},extensions:[`imba`],editor:`script`}})),ca=e((()=>{sa()})),la,ua=e((()=>{z(),n(),la={name:`io`,title:`Io`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-io-script.js}}`],scriptType:`text/io`,compiledCodeLanguage:`io`},extensions:[`io`,`iolang`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`io.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{io:e}=await import(O+`codemirror-lang-io.js`);return{io:e}},[],import.meta.url)).io()},codejar:{language:`io`}}}})),da=e((()=>{ua()})),fa,pa=e((()=>{z(),n(),fa={name:`janet-wasm`,title:`Janet (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-janet-wasm-script.js}}`],scriptType:`text/janet-wasm`,compiledCodeLanguage:`janet-wasm`,liveReload:!0},extensions:[`janet`,`wasm.janet`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`janet.js`,language:`janet`},codemirror:{languageSupport:async()=>(await r(async()=>{let{janet:e}=await import(O+`codemirror-lang-janet.js`);return{janet:e}},[],import.meta.url)).janet()},codejar:{language:`clojure`}}}})),ma=e((()=>{pa()})),ha,ga=e((()=>{z(),n(),ha={name:`java-8`,title:`Java 8`,formatter:{factory:async()=>{let e=await r(()=>import(R+`clang-format-web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,`main.java`,`Google`)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-java-8-script.js}}`],scriptType:`text/java`,compiledCodeLanguage:`java`,liveReload:!0},extensions:[`java-8`,`java8`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`java.js`,language:`java`},codemirror:{languageSupport:async()=>(await r(async()=>{let{java:e}=await import(O+`codemirror-lang-java.js`);return{java:e}},[],import.meta.url)).java()},codejar:{language:`java`}},largeDownload:!0}})),_a=e((()=>{ga()})),va,ya=e((()=>{z(),n(),va={name:`java-wasm`,title:`Java (Wasm)`,formatter:{factory:async()=>{let e=await r(()=>import(R+`clang-format-web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,`main.java`,`Google`)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Ce+`dist/java-wasm.iife.js`,e+`{{hash:lang-java-wasm-script.js}}`],scriptType:`text/java-wasm`,compiledCodeLanguage:`java-wasm`,liveReload:!0},extensions:[`java`,`java-wasm`],editor:`script`,editorLanguage:`java`,editorSupport:{monaco:{languageSupport:M+`java.js`,language:`java`},codemirror:{languageSupport:async()=>(await r(async()=>{let{java:e}=await import(O+`codemirror-lang-java.js`);return{java:e}},[],import.meta.url)).java()},codejar:{language:`java`}},largeDownload:!0}})),ba=e((()=>{ya()})),xa,Sa=e((()=>{h(),V(),n(),xa={name:`javascript`,title:`JS`,longTitle:`JavaScript`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{factory:()=>async e=>e},extensions:[`js`,`mjs`],editor:`script`,editorSupport:{codemirror:{languageSupport:async()=>{let{javascript:e}=await r(async()=>{let{javascript:e}=await import(m.javascript);return{javascript:e}},[],import.meta.url);return e()}}}}})),Ca=e((()=>{Sa()})),wa,Ta,Ea=e((()=>{z(),wa=`${E}jinja/jinja.js`,Ta={name:`jinja`,title:`Jinja`,formatter:{factory:()=>(self.importScripts(wa),async(e,t,n)=>({formatted:new self.Jinja.Template(e).format({indent:n?.tabSize||2}),cursorOffset:t}))},compiler:{url:wa,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-jinja-compiler.js}}`),self.createJinjaCompiler())},extensions:[`jinja`],editor:`markup`,editorLanguage:`html`}})),Da=e((()=>{Ea()})),Oa,ka=e((()=>{h(),V(),n(),Oa={name:`jsx`,title:`JSX`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:`typescript`,extensions:[`jsx`],editor:`script`,editorLanguage:`javascript`,editorSupport:{codemirror:{languageSupport:async()=>{let{javascript:e}=await r(async()=>{let{javascript:e}=await import(m.javascript);return{javascript:e}},[],import.meta.url);return e({jsx:!0})}},compilerOptions:{jsx:4}}}})),Aa,ja=e((()=>{h(),V(),n(),Aa={name:`tsx`,title:`TSX`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:`typescript`,extensions:[`tsx`],editor:`script`,editorLanguage:`typescript`,editorSupport:{codemirror:{languageSupport:async()=>{let{javascript:e}=await r(async()=>{let{javascript:e}=await import(m.javascript);return{javascript:e}},[],import.meta.url);return e({jsx:!0,typescript:!0})}},compilerOptions:{checkJs:!0,strictNullChecks:!0,jsx:4}}}})),Ma=e((()=>{ka(),ja()})),Na,Pa=e((()=>{h(),z(),n(),Na={name:`julia`,title:`Julia`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-julia-script.js}}`],liveReload:!0,scriptType:`text/julia`,compiledCodeLanguage:`julia`},extensions:[`jl`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`julia.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{julia:e}=await import(O+`codemirror-lang-julia.js`);return{julia:e}},[],import.meta.url)).julia)}},largeDownload:!0}})),Fa=e((()=>{Pa()})),Ia,La,Ra=e((()=>{h(),U(),z(),n(),Ia=e=>H(`kotlin`,e).target===`wasm`,La={name:`kotlin`,title:`Kotlin`,compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-kotlin-compiler.js}}`),self.createKotlinCompiler()),scripts:({baseUrl:e,config:t})=>Ia(t)?[e+`{{hash:lang-kotlin-wasm-script.js}}`]:[],scriptType:({config:e})=>Ia(e)?`text/kotlin-wasm`:void 0,compiledCodeLanguage:({config:e})=>Ia(e)?`json`:void 0},extensions:[`kt`,`kts`,`kotlin`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`kotlin.js`,language:`kotlin`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{kotlin:e}=await import(O+`codemirror-lang-clike.js`);return{kotlin:e}},[],import.meta.url)).kotlin)},codejar:{language:`kotlin`}},largeDownload:!0}})),za=e((()=>{Ra()})),Ba,Va,Ha,Ua,Wa=e((()=>{G(),z(),n(),Ba=null,Va=()=>(Ba||=r(()=>import(Te).then(e=>e),[],import.meta.url).catch(e=>{throw Ba=null,e}),Ba),Ha=e=>{let t=e,n=t?.message||String(e),r=t?.location?.start;return r?.line?`${n} (line ${r.line}, column ${r.column??1})`:n},Ua=async(e,{config:t})=>{if(!e.trim())return``;try{let{HtmlGenerator:n,parse:r}=await Va(),i=new n({hyphenate:!1,...H(`latex`,t)});r(e,{generator:i});let a=i.htmlDocument(we),o=[...a.head.querySelectorAll(`link[rel="stylesheet"]`)].map(e=>`@import url("${e.getAttribute(`href`)}") layer(latex);`).join(`
`),s=a.documentElement.getAttribute(`style`),c=s?`@layer latex {\n:root {${s}}\n}`:``;return`${o||c?`<style>${o}${c}</style>`:``}${a.body.innerHTML}`}catch(e){return{code:``,info:{errors:[Ha(e)]}}}}})),Ga,Ka=e((()=>{h(),z(),Wa(),n(),Ga={name:`latex`,title:`LaTeX`,compiler:{factory:()=>async e=>e,runOutsideWorker:Ua,scripts:[we+`js/base.js`],compiledCodeLanguage:`html`},extensions:[`tex`,`latex`,`ltx`],editor:`markup`,editorSupport:{monaco:{languageSupport:M+`latex.js`},codemirror:{language:`latex`,languageSupport:async()=>p((await r(async()=>{let{stex:e}=await import(fe+`stex.js`);return{stex:e}},[],import.meta.url)).stex)},codejar:{language:`latex`}}}})),qa=e((()=>{Ka(),Wa()})),Ja,Ya=e((()=>{h(),G(),z(),V(),n(),Ja={name:`less`,title:`Less`,formatter:{prettier:{name:`less`,pluginUrls:[B.postcss]}},compiler:{url:E+`less/less.js`,factory:()=>async(e,{config:t})=>(await window.less.render(e,{...H(`less`,t)})).css},extensions:[`less`],editor:`style`,editorSupport:{codemirror:{languageSupport:async()=>p((await r(async()=>{let{less:e}=await import(O+`codemirror-lang-less.js`);return{less:e}},[],import.meta.url)).less)}}}})),Xa=e((()=>{Ya()})),Za,Qa=e((()=>{z(),V(),n(),Za={name:`liquid`,title:`Liquid`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:Ee,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-liquid-compiler.js}}`),self.createLiquidCompiler())},extensions:[`liquid`,`liquidjs`],editor:`markup`,editorLanguage:`html`,editorSupport:{codemirror:{languageSupport:async()=>(await r(async()=>{let{liquid:e}=await import(O+`codemirror-lang-liquid.js`);return{liquid:e}},[],import.meta.url)).liquid()}}}})),$a=e((()=>{Qa()})),eo,to=e((()=>{h(),G(),z(),n(),eo={name:`livescript`,title:`LiveScript`,compiler:{url:E+`livescript/livescript-min.js`,factory:()=>async(e,{config:t})=>window.require(`livescript`).compile(e,{bare:!0,...H(`livescript`,t)}),scripts:[E+`livescript/prelude-browser-min.js`]},extensions:[`ls`],editor:`script`,editorSupport:{monaco:{language:`coffeescript`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{livescript:e}=await import(O+`codemirror-lang-livescript.js`);return{livescript:e}},[],import.meta.url)).livescript)}}}})),no=e((()=>{to()})),ro,io,ao,oo=e((()=>{h(),z(),n(),ro=E+`lua-fmt/lua-fmt.js`,io={factory:()=>(self.importScripts(ro),async(e,t)=>({formatted:self.luaFmt.formatText(e),cursorOffset:t}))},ao={name:`lua`,title:`Lua`,formatter:io,compiler:{factory:()=>async e=>e,scripts:[j],scriptType:`application/lua`,compiledCodeLanguage:`lua`},extensions:[`lua`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`lua.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{lua:e}=await import(O+`codemirror-lang-lua.js`);return{lua:e}},[],import.meta.url)).lua)}}}})),so=e((()=>{oo()})),co,lo=e((()=>{z(),oo(),co={name:`lua-wasm`,title:`Lua (Wasm)`,formatter:io,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[it,e+`{{hash:lang-lua-wasm-script.js}}`],scriptType:`application/lua`,compiledCodeLanguage:`lua`},extensions:[`wasm.lua`,`luawasm`],editor:`script`,editorLanguage:`lua`}})),uo=e((()=>{lo()})),fo,po=e((()=>{z(),V(),fo={name:`malina`,title:`Malina.js`,formatter:{prettier:{name:`html`,pluginUrls:[B.html,B.babel]}},compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-malina-compiler.js}}`),self.createMalinaCompiler()),imports:{"malinajs/runtime.js":`${De}runtime.js`}},extensions:[`xht`],editor:`script`,editorLanguage:`html`}})),mo=e((()=>{po()})),ho,go=e((()=>{z(),V(),n(),ho={name:`markdown`,title:`Markdown`,formatter:{prettier:{name:`markdown`,pluginUrls:[B.markdown,B.html]}},compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-markdown-compiler.js}}`),self.createMarkdownCompiler()),scripts:({baseUrl:e})=>[e+`{{hash:lang-markdown-script.js}}`]},extensions:[`md`,`markdown`,`mdown`,`mkdn`],editor:`markup`,editorSupport:{codemirror:{languageSupport:async()=>(await r(async()=>{let{markdown:e}=await import(O+`codemirror-lang-markdown.js`);return{markdown:e}},[],import.meta.url)).markdown()}}}})),_o=e((()=>{go()})),vo,yo,bo=e((()=>{nn(),G(),z(),V(),n(),vo=async(e,{config:t,worker:n})=>new Promise(async i=>{if(!e)return i(``);let[a,{default:o}]=await Promise.all([r(()=>import(E+`mdx/mdx.js`),[],import.meta.url),r(()=>import(E+`remark-gfm/remark-gfm.js`),[],import.meta.url)]),s=(await a.compile(e,{remarkPlugins:[o],...H(`mdx`,t)})).value,c=(await tn(`import React from "react";
import { createRoot } from "react-dom/client";
${dt((e=>e.replace(/, {[^}]*} = _components/g,``).replace(/const {[^:]*} = props.components[^;]*;/g,``))(s),!1)}
createRoot(document.querySelector('#__livecodes_mdx_root__')).render(<MDXContent />,);
`,`jsx`,t,{},n)).code;i(`<div id="__livecodes_mdx_root__"></div><script type="module">${c}<\/script>`)}),yo={name:`mdx`,title:`MDX`,formatter:{prettier:{name:`markdown`,pluginUrls:[B.markdown,B.html]}},compiler:{factory:()=>async e=>e,runOutsideWorker:vo,compiledCodeLanguage:`javascript`},extensions:[`mdx`],editor:`markup`,editorLanguage:`markdown`}})),xo=e((()=>{bo()})),So,Co=e((()=>{z(),V(),n(),So={name:`minizinc`,title:`MiniZinc`,formatter:{prettier:{name:`minizinc`,pluginUrls:[B.minizinc]}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-minizinc-script.js}}`],scriptType:`text/minizinc`,compiledCodeLanguage:`minizinc`},extensions:[`mzn`,`dzn`,`minizinc`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`minizinc.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{MiniZinc:e}=await import(O+`codemirror-lang-minizinc.js`);return{MiniZinc:e}},[],import.meta.url)).MiniZinc()}}}})),wo=e((()=>{Co()})),To,Eo=e((()=>{G(),z(),V(),To={name:`mjml`,title:`MJML`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:Oe,factory:()=>async(e,{config:t})=>{if(!e.trim())return``;let{html:n,errors:r}=self.mjml(e,H(`mjml`,t));return r?.forEach(e=>{console.warn(e.formattedMessage)}),n}},extensions:[`mjml`],editor:`markup`,editorLanguage:`xml`}})),Do=e((()=>{Eo()})),Oo,ko=e((()=>{z(),V(),Oo={name:`mustache`,title:`Mustache`,formatter:{prettier:{name:`glimmer`,pluginUrls:[B.glimmer]}},compiler:{url:ke,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-mustache-compiler.js}}`),self.createMustacheCompiler())},extensions:[`mustache`],editor:`markup`,editorLanguage:`html`}})),Ao=e((()=>{ko()})),jo,Mo=e((()=>{z(),W(),n(),jo={name:`nim`,title:`Nim`,compiler:{url:Ae+`dist/nim-wasm.global.js`,factory:()=>{let e=new Map,t=new Map,n=async(n=`js`,r=!0,i)=>{let a=`${n}:${r}:${JSON.stringify(i??null)}`,o=e.get(a);if(!o){let s=(async()=>{let e=i?await self.nimWasm.resolveLibraries(i,{cache:t}):{};return self.nimWasm.createCompiler({target:n,emit:`single`,baseUrl:Ae+`assets/nim/`,packages:Object.keys(e).length?e:r})})();s.catch(()=>{e.get(a)===s&&e.delete(a)}),e.set(a,s),o=s}return o};return async(e,{config:t})=>{let r=H(`nim`,t)??{},i=r.target||`js`,a=r.packages!==!1,o;try{o=await n(i,a,r.libraries)}catch(e){return{code:``,info:{errors:[`Could not load Nim libraries: ${e?.message??e}`]}}}let s=await o.run(e,``,{execute:!1});return s.compiledCode?i===`js`?{code:`(() => {
`+s.compiledCode+`
})();`,info:{}}:{code:s.compiledCode,info:{}}:{code:``,info:{errors:s.errors||[`Nim produced no output.`]}}}},compiledCodeLanguage:({config:e})=>{let t=H(`nim`,e)?.target||`js`;return t===`js`?`javascript`:t+`-wasm`},scripts:({baseUrl:e,config:t})=>(H(`nim`,t)?.target||`js`)===`js`?[]:[e+`{{hash:lang-clang-wasm-script.js}}`],scriptType:({config:e})=>{let t=H(`nim`,e)?.target||`js`;return t===`js`?void 0:`text/${t}-wasm`}},extensions:[`nim`,`nims`,`nimble`,`nim-js`,`js.nim`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`nim.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{nim:e}=await import(O+`codemirror-lang-nim.js`);return{nim:e}},[],import.meta.url)).nim()}}}})),No,Po,Fo=e((()=>{G(),z(),n(),No=e=>{let t=H(`nim-wasm`,e);return`window.livecodes = window.livecodes || {};
window.livecodes.nimWasm = window.livecodes.nimWasm || {};
window.livecodes.nimWasm.settings = { "nim-wasm": ${JSON.stringify(t).replace(/</g,`\\u003c`)} };`},Po={name:`nim-wasm`,title:`Nim (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-nim-wasm-script.js}}`],inlineScript:({config:e})=>No(e),scriptType:`text/nim-wasm`,compiledCodeLanguage:`nim-wasm`,liveReload:!0},extensions:[`nimwasm`,`wasm.nim`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`nim.js`,language:`nim`},codemirror:{languageSupport:async()=>(await r(async()=>{let{nim:e}=await import(O+`codemirror-lang-nim.js`);return{nim:e}},[],import.meta.url)).nim()},codejar:{language:`nim`}},largeDownload:!0}})),Io=e((()=>{Mo(),Fo()})),Lo,Ro,zo=e((()=>{z(),V(),Lo=je+`nunjucks.min.js`,je+``,Ro={name:`nunjucks`,title:`Nunjucks`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:Lo,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-nunjucks-compiler.js}}`),self.createNunjucksCompiler())},extensions:[`njk`,`nunjucks`],editor:`markup`,editorLanguage:`html`}})),Bo=e((()=>{zo()})),Vo,Ho=e((()=>{h(),z(),n(),Vo={name:`ocaml`,title:`OCaml`,compiler:`rescript`,deprecation:e=>[`ocaml`,`ml`,`mli`].includes(e)?{old:`rescript-ocaml`,new:`ocaml-js`}:void 0,extensions:[`ml`,`mli`,`rescript-ocaml`],editor:`script`,editorSupport:{monaco:{language:`csharp`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{oCaml:e}=await import(O+`codemirror-lang-mllike.js`);return{oCaml:e}},[],import.meta.url)).oCaml)}}}})),Uo=e((()=>{Ho()})),Wo,Go,Ko=e((()=>{h(),z(),n(),Wo=async(e,{baseUrl:t,language:n})=>{let{ocamlCompiler:i}=await r(async()=>{let{ocamlCompiler:e}=await import(t+`{{hash:lang-ocaml-js-compiler-esm.js}}`);return{ocamlCompiler:e}},[],import.meta.url);return i(e,{baseUrl:t,language:n})},Go={name:`ocaml-js`,title:`OCaml (JS)`,longTitle:`OCaml (compiled to JavaScript)`,compiler:{factory:()=>async e=>e,runOutsideWorker:Wo},extensions:[`ocaml-js`,`js.ocaml`,`js.ml`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`ocaml.js`,language:`ocaml`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{oCaml:e}=await import(O+`codemirror-lang-mllike.js`);return{oCaml:e}},[],import.meta.url)).oCaml)},codejar:{language:`ocaml`}},largeDownload:!0}})),qo=e((()=>{Ko()})),Jo,Yo,Xo=e((()=>{G(),z(),n(),Jo=e=>{let t=H(`odin-wasm`,e);return`window.livecodes = window.livecodes || {};
window.livecodes.odinWasm = window.livecodes.odinWasm || {};
window.livecodes.odinWasm.settings = { "odin-wasm": ${JSON.stringify(t).replace(/</g,`\\u003c`)} };`},Yo={name:`odin-wasm`,title:`Odin (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-odin-wasm-script.js}}`],inlineScript:({config:e})=>Jo(e),scriptType:`text/odin-wasm`,compiledCodeLanguage:`odin-wasm`,liveReload:!0},extensions:[`odin`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`odin.js`,language:`odin`},codemirror:{languageSupport:async()=>(await r(async()=>{let{odin:e}=await import(O+`codemirror-lang-odin.js`);return{odin:e}},[],import.meta.url)).odin()},codejar:{language:`odin`}},largeDownload:!0}})),Zo=e((()=>{Xo()})),Qo,$o=e((()=>{h(),z(),n(),Qo={name:`pascal`,title:`Pascal`,compiler:{url:Ne,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-pascal-compiler.js}}`),self.createPascalCompiler())},extensions:[`pascal`,`pas`,`pp`,`pas2js`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`pascal.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{pascal:e}=await import(O+`codemirror-lang-pascal.js`);return{pascal:e}},[],import.meta.url)).pascal)}},largeDownload:!0}})),es=e((()=>{$o()})),ts,ns=e((()=>{h(),z(),n(),ts={name:`perl`,title:`Perl`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[E+`perlito/perlito5.min.js`,e+`{{hash:lang-perl-script.js}}`],scriptType:`text/perl`},extensions:[`pl`,`pm`],editor:`script`,editorSupport:{codemirror:{languageSupport:async()=>p((await r(async()=>{let{perl:e}=await import(O+`codemirror-lang-perl.js`);return{perl:e}},[],import.meta.url)).perl)}}}})),rs=e((()=>{ns()})),is,as=e((()=>{z(),V(),n(),is={name:`php`,title:`PHP`,formatter:{prettier:{name:`php`,pluginUrls:[B.php]}},compiler:{factory:()=>async e=>(e=e.trim(),e.startsWith(`<?php`)&&(e=e.replace(`<?php`,`/* <?php */`),e.endsWith(`?>`)&&(e=e.replace(`?>`,`/* ?> */`))),e),scripts:[Xe],deferScripts:!0,scriptType:`text/x-uniter-php`,compiledCodeLanguage:`php`},extensions:[`php`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`php.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{php:e}=await import(O+`codemirror-lang-php.js`);return{php:e}},[],import.meta.url)).php()}}}})),os=e((()=>{as()})),ss,cs=e((()=>{z(),V(),ss={name:`php-wasm`,title:`PHP (Wasm)`,formatter:{prettier:{name:`php`,pluginUrls:[B.php]}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[E+`php-wasm/php-wasm.js`,e+`{{hash:lang-php-wasm-script.js}}`],scriptType:`text/php-wasm`,compiledCodeLanguage:`php`},extensions:[`wasm.php`,`phpwasm`],editor:`script`,editorLanguage:`php`}})),ls=e((()=>{cs()})),us,ds,fs=e((()=>{z(),n(),us=async(e,{baseUrl:t,config:n})=>{let{pgSqlCompiler:i}=await r(async()=>{let{pgSqlCompiler:e}=await import(t+`{{hash:lang-postgresql-compiler-esm.js}}`);return{pgSqlCompiler:e}},[],import.meta.url);return i(e,{baseUrl:t,config:n})},ds={name:`postgresql`,title:`PostgreSQL`,formatter:{factory:()=>(importScripts(Ue),async e=>({formatted:await self.sqlFormatter.format(e,{linesBetweenQueries:2}),cursorOffset:0}))},compiler:{factory:()=>async e=>e,runOutsideWorker:us,scripts:({baseUrl:e})=>[e+`{{hash:lang-sql-script.js}}`],scriptType:`application/json`,compiledCodeLanguage:`json`},extensions:[`pg.sql`,`pgsql`,`pgsql.sql`,`pgsql`,`pg`,`pglite`,`pglite.sql`,`postgresql`,`postgres`,`postgre.sql`,`postgresql.sql`],editor:`script`,editorLanguage:`sql`}})),ps=e((()=>{fs()})),ms,hs=e((()=>{z(),n(),ms={name:`prolog`,title:`Prolog`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[L+`core.js`,L+`charsio.js`,L+`dom.js`,L+`format.js`,L+`js.js`,L+`lists.js`,L+`os.js`,L+`promises.js`,L+`random.js`,L+`statistics.js`,e+`{{hash:lang-prolog-script.js}}`],scriptType:`text/prolog`,compiledCodeLanguage:`prolog`},extensions:[`prolog.pl`,`prolog`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`prolog.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{prolog:e}=await import(O+`codemirror-lang-prolog.js`);return{prolog:e}},[],import.meta.url)).prolog()}}}})),gs=e((()=>{hs()})),_s,vs=e((()=>{z(),_s={name:`pug`,title:`Pug`,compiler:{url:E+`pug/pug.min.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-pug-compiler.js}}`),self.createPugCompiler())},extensions:[`pug`,`jade`],editor:`markup`}})),ys=e((()=>{vs()})),bs,xs,Ss=e((()=>{z(),n(),bs={factory:async()=>{let e=await r(()=>import(nt+`ruff_fmt_web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t,`main.py`)})}},xs={name:`python-wasm`,title:`Py (Wasm)`,longTitle:`Python (Wasm)`,formatter:bs,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-python-wasm-script.js}}`],liveReload:!0,scriptType:`text/python`,compiledCodeLanguage:`python`},extensions:[`wasm.py`,`py3`,`pyodide`,`py-wasm`,`pythonwasm`,`pywasm`],editor:`script`,editorLanguage:`python`,largeDownload:!0}})),Cs,ws,Ts,Es=e((()=>{U(),z(),Ss(),n(),Cs=ce+`brython.min.js`,ws=ce+`brython_stdlib.js`,Ts={name:`python`,title:`Python`,formatter:bs,compiler:{factory:()=>async e=>e,scripts:({compiled:e,config:t})=>{let{autoloadStdlib:n}=H(`python`,t);return[Cs,...n!==!1&&e.match(/^(?:from[ ]+(\S+)[ ]+)?import[ ]+(\S+)(?:[ ]+as[ ]+\S+)?[ ]*$/gm)?[ws]:[]]},scriptType:`text/python`,compiledCodeLanguage:`python`},extensions:[`py`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`python.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{python:e}=await import(O+`codemirror-lang-python.js`);return{python:e}},[],import.meta.url)).python()}}}})),Ds=e((()=>{Es()})),Os=e((()=>{Ss()})),ks,As=e((()=>{h(),z(),n(),ks={name:`r`,title:`R`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-r-script-esm.js}}`],inlineScript:`
    livecodes.r = livecodes.r || {config: {}};
    // reset config before next load
    livecodes.r.config = {};
    livecodes.r.evaluated = new Promise((resolve) => {
      addEventListener('load', async () => {
        await livecodes.r.loaded;
        if (livecodes.r.config?.autoEvaluate !== false) {
          await livecodes.r.run();
          resolve();
        }
      });
    });
    `,liveReload:!0,scriptType:`text/r`,compiledCodeLanguage:`r`},extensions:[`r`,`rlang`,`rstats`,`r-wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`r.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{r:e}=await import(O+`codemirror-lang-r.js`);return{r:e}},[],import.meta.url)).r)}},largeDownload:!0}})),js=e((()=>{As()})),Ms,Ns=e((()=>{z(),V(),W(),Ms={name:`react`,title:`React`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{dependencies:[`babel`],url:E+`babel-plugin-react-compiler/babel-plugin-react-compiler.js`,factory:()=>async(e,{config:t,language:n})=>{let r=H(`babel`,t),i=H(`@babel/preset-env`,t),a=H(`@babel/preset-typescript`,t),o=H(`@babel/preset-react`,t),s=H(`babel-plugin-react-compiler`,t),c=window.Babel.transform(e,{filename:`script.tsx`,presets:[[`env`,{modules:!1,...i}],...n===`react-tsx`?[`typescript`,a]:[],[`react`,{runtime:`automatic`,...o}]],plugins:[[window.reactCompiler.reactCompiler,s]],...r,sourceMaps:!0});return{code:c.code,info:{sourceMaps:c.map?{script:JSON.stringify(c.map)}:void 0}}}},extensions:[`react.jsx`,`react-jsx`],editor:`script`,editorLanguage:`javascript`,editorSupport:{compilerOptions:{jsx:4}}}})),Ps,Fs=e((()=>{V(),Ps={name:`react-tsx`,title:`React (TSX)`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:`react`,extensions:[`react.tsx`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{checkJs:!0,strictNullChecks:!0,jsx:4}}}})),Is=e((()=>{Ns(),Fs()})),Ls,Rs,zs,Bs=e((()=>{h(),G(),z(),V(),n(),Ls=(e,t)=>{let n={...H(`typescript`,t),...H(t.script.language,t)};return!!(n.jsx||n.jsxFactory||new RegExp(/\/\*\*[\s\*]*((@jsx)|(@jsxImportSource))\s/g).test(e))},Rs={target:`es2020`,jsx:`react`,allowUmdGlobalAccess:!0,esModuleInterop:!0},zs={name:`typescript`,title:`TS`,longTitle:`TypeScript`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:{url:Ye,factory:()=>async(e,{config:t})=>{let n=window.ts,r={...Rs,...[`jsx`,`tsx`].includes(t.script.language)&&!Ls(e,t)?{jsx:`react-jsx`}:{},...H(`typescript`,t),...H(t.script.language,t),sourceMap:!0},{options:i,errors:a}=n.convertCompilerOptionsFromJson(r,``);a?.length&&console.warn(`TypeScript compiler option errors:`,a);let o=n.transpileModule(e,{compilerOptions:i});return{code:o.outputText.replace(/\n?\/\/# sourceMappingURL=\S+/m,``),info:{sourceMaps:o.sourceMapText?{script:o.sourceMapText}:void 0}}}},extensions:[`ts`,`mts`,`typescript`],editor:`script`,editorSupport:{codemirror:{languageSupport:async()=>{let{javascript:e}=await r(async()=>{let{javascript:e}=await import(m.javascript);return{javascript:e}},[],import.meta.url);return e({typescript:!0})}},compilerOptions:{checkJs:!0,strictNullChecks:!0}}}})),Vs=e((()=>{Bs()})),Hs,Us,Ws=e((()=>{z(),V(),Vs(),W(),Hs=E+`react-native-web/react-native-web.js`,Us={name:`react-native`,title:`RN`,longTitle:`React Native`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{dependencies:[`typescript`],factory:()=>async(e,{config:t,language:n})=>window.ts.transpile(e,{...Rs,jsx:`react-jsx`,...H(`typescript`,t),...H(n,t)}),imports:{react:Hs,"react-native":Hs}},extensions:[`react-native.jsx`],editor:`script`,editorLanguage:`javascript`,editorSupport:{compilerOptions:{jsx:4}}}})),Gs,Ks=e((()=>{V(),Gs={name:`react-native-tsx`,title:`RN (TSX)`,longTitle:`React Native (TSX)`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:`react-native`,extensions:[`react-native.tsx`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{checkJs:!0,strictNullChecks:!0,jsx:4}}}})),qs=e((()=>{Ws(),Ks()})),Js,Ys,Xs,Zs=e((()=>{n(),Js=async(e,{baseUrl:t,language:n})=>{let{rescriptCompiler:i}=await r(async()=>{let{rescriptCompiler:e}=await import(t+`{{hash:lang-rescript-compiler-esm.js}}`);return{rescriptCompiler:e}},[],import.meta.url);return i(e,{baseUrl:t,language:n})},Ys=(e,t)=>(importScripts(e+`{{hash:lang-rescript-formatter.js}}`),self.createRescriptFormatter(e,t)),Xs={name:`rescript`,title:`ReScript`,formatter:{factory:Ys},compiler:{factory:()=>async e=>e,runOutsideWorker:Js,scriptType:`module`},extensions:[`res`,`resi`],editor:`script`,editorLanguage:`javascript`,editorSupport:{monaco:{language:`csharp`}}}})),Qs=e((()=>{Zs()})),$s,ec=e((()=>{Qs(),$s={name:`reason`,title:`Reason`,formatter:{factory:Ys},compiler:`rescript`,extensions:[`re`,`rei`],editor:`script`,editorLanguage:`javascript`,editorSupport:{monaco:{language:`csharp`}}}})),tc=e((()=>{ec()})),nc,rc=e((()=>{nc={name:`richtext`,title:`Rich Text`,longTitle:`Rich Text Editor`,compiler:{factory:()=>async(e,{config:t})=>t.markup.content||``,styles:[`{{hash:quill.css}}`]},extensions:[`rte`,`rte.html`,`rich`],editor:`markup`,editorLanguage:`html`}})),ic=e((()=>{rc()})),ac,oc,sc,cc=e((()=>{z(),V(),ac=ze+`riot+compiler.min.js`,oc=ze+`riot.min.js`,sc={name:`riot`,title:`Riot.js`,formatter:{prettier:{name:`html`,pluginUrls:[B.html,B.babel]}},compiler:{url:ac,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-riot-compiler.js}}`),self.createRiotCompiler()),scripts:[oc],scriptType:`module`},extensions:[`riot`,`riotjs`],editor:`script`,editorLanguage:`html`}})),lc=e((()=>{cc()})),uc,dc,fc=e((()=>{h(),G(),z(),n(),uc=(e,t={})=>Array.from(new Set([...e.matchAll(new RegExp(/^\s*self\.\$require\("(\S+)"\);/gm))].map(e=>e[1]).map(e=>e.split(`/`)[0]).filter(e=>t.hasOwnProperty(e)||e!==`opal`).map(e=>t[e]||`${N+e}.min.js`))),dc={name:`ruby`,title:`Ruby`,compiler:{url:N+`opal.min.js`,factory:()=>(importScripts(N+`opal-parser.min.js`),self.Opal.config.unsupported_features_severity=`ignore`,self.Opal.load(`opal-parser`),async(e,{config:t})=>{let{autoloadStdlib:n,requireMap:r,...i}=H(`ruby`,t),a=e.includes(`$0`)?`$0 = __FILE__
`:``;return self.Opal.compile(a+e,i)}),scripts:({compiled:e,config:t})=>{let{autoloadStdlib:n,requireMap:r}=H(`ruby`,t),i=uc(e,r),a=n===!1?[]:i;return[N+`opal.min.js`,...a]}},extensions:[`rb`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`ruby.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{ruby:e}=await import(O+`codemirror-lang-ruby.js`);return{ruby:e}},[],import.meta.url)).ruby)}}}})),pc=e((()=>{fc()})),mc,hc=e((()=>{z(),mc={name:`ruby-wasm`,title:`Ruby (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Be,e+`{{hash:lang-ruby-wasm-script.js}}`],liveReload:!0,scriptType:`text/ruby-wasm`,compiledCodeLanguage:`ruby`},extensions:[`wasm.rb`,`rubywasm`],editor:`script`,editorLanguage:`ruby`,largeDownload:!0}})),gc=e((()=>{hc()})),_c,vc=e((()=>{h(),z(),V(),n(),_c={name:`rust-wasm`,title:`Rust (Wasm)`,formatter:{prettier:{name:`rust`,pluginUrls:[B.rust]}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-rust-wasm-script.js}}`],scriptType:`text/rust-wasm`,compiledCodeLanguage:`rust`,liveReload:!0},extensions:[`rs`,`rust`,`wasm.rs`,`rs-wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`rust.js`,language:`rust`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{rust:e}=await import(O+`codemirror-lang-rust.js`);return{rust:e}},[],import.meta.url)).rust)},codejar:{language:`rust`}},largeDownload:!0}})),yc=e((()=>{vc()})),bc,xc=e((()=>{h(),z(),n(),bc={name:`scala-wasm`,title:`Scala (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Ve+`dist/scala-wasm.iife.js`,e+`{{hash:lang-scala-wasm-script.js}}`],scriptType:`text/scala-wasm`,compiledCodeLanguage:`scala`,liveReload:!0},extensions:[`scala`,`scala-wasm`,`wasm.scala`],editor:`script`,editorLanguage:`scala`,editorSupport:{monaco:{languageSupport:M+`scala.js`,language:`scala`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{scala:e}=await import(O+`codemirror-lang-clike.js`);return{scala:e}},[],import.meta.url)).scala)},codejar:{language:`scala`}},largeDownload:!0}})),Sc=e((()=>{xc()})),Cc,wc=e((()=>{h(),z(),cr(),n(),Cc={name:`scheme`,title:`Scheme`,formatter:{factory:J},compiler:{factory:()=>async e=>e,scripts:[oe],scriptType:`text/biwascheme`,compiledCodeLanguage:`scheme`},extensions:[`scm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`scheme.js`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{scheme:e}=await import(O+`codemirror-lang-scheme.js`);return{scheme:e}},[],import.meta.url)).scheme)}}}})),Tc=e((()=>{wc()})),Ec,Dc=e((()=>{z(),n(),Ec={name:`sass`,title:`Sass`,compiler:`scss`,extensions:[`sass`],editor:`style`,editorSupport:{codemirror:{languageSupport:async()=>(await r(async()=>{let{sass:e}=await import(O+`codemirror-lang-scss.js`);return{sass:e}},[],import.meta.url)).sass({indented:!0})}}}})),Oc,kc=e((()=>{z(),V(),n(),Oc={name:`scss`,title:`SCSS`,formatter:{prettier:{name:`scss`,pluginUrls:[B.postcss]}},compiler:{url:E+`sass/sass.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-scss-compiler.js}}`),self.createScssCompiler())},extensions:[`scss`],editor:`style`,editorSupport:{codemirror:{languageSupport:async()=>(await r(async()=>{let{sass:e}=await import(O+`codemirror-lang-scss.js`);return{sass:e}},[],import.meta.url)).sass()}}}})),Ac=e((()=>{Dc(),kc()})),jc,Mc=e((()=>{z(),jc={name:`self`,title:`Self`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-self-script.js}}`],scriptType:`text/self`,compiledCodeLanguage:`self`},extensions:[`self`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`self.js`}}}})),Nc=e((()=>{Mc()})),Pc,Fc=e((()=>{C(),z(),V(),Pc={name:`solid`,title:`Solid`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{dependencies:[`babel`],url:E+`solid-babel-plugin/solid-babel-plugin.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-solid-compiler.js}}`),self.createSolidCompiler()),imports:{"solid-js":y.getModuleUrl(`solid-js@2`),"solid-js/":y.getModuleUrl(`solid-js@2`)+`/`,"@solidjs/web":y.getModuleUrl(`@solidjs/web@2`,{external:`solid-js`})},types:{"@solidjs/web/jsx-runtime":{url:E+`types/solid-js-2-jsx.d.ts`,declareAsModule:!1,autoload:!0}}},extensions:[`solid.jsx`],editor:`script`,editorLanguage:`javascript`,editorSupport:{compilerOptions:{jsx:1,jsxImportSource:`@solidjs/web`,jsxFactory:`JSX`,jsxFragmentFactory:`Fragment`}}}})),Ic,Lc=e((()=>{V(),Ic={name:`solid.tsx`,title:`Solid (TS)`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:`solid`,extensions:[`solid.tsx`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{checkJs:!0,strictNullChecks:!0,jsx:1,jsxImportSource:`@solidjs/web`,jsxFactory:`JSX`,jsxFragmentFactory:`Fragment`}}}})),Rc=e((()=>{Fc(),Lc()})),zc,Bc,Vc=e((()=>{z(),n(),zc=`application/json`,Bc={name:`sql`,title:`SQL`,formatter:{factory:()=>(importScripts(Ue),async e=>({formatted:await self.sqlFormatter.format(e,{linesBetweenQueries:2}),cursorOffset:0}))},compiler:{url:We+`sql-wasm.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-sql-compiler.js}}`),self.createSqlCompiler()),scripts:({baseUrl:e})=>[e+`{{hash:lang-sql-script.js}}`],scriptType:zc,compiledCodeLanguage:`json`},extensions:[`sql`,`sqlite`,`sqlite3`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`sql.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{sql:e}=await import(O+`codemirror-lang-sql.js`);return{sql:e}},[],import.meta.url)).sql()}}}})),Hc=e((()=>{Vc()})),Uc,Wc=e((()=>{G(),z(),V(),Uc={name:`stencil`,title:`Stencil`,formatter:{prettier:{name:`babel-ts`,pluginUrls:[B.babel,B.html]}},compiler:{url:Ge,factory:()=>async(e,{config:t})=>(await window.stencil.transpile(e,{sourceMap:!1,target:`es2019`,...H(`stencil`,t)})).code,types:{"@stencil/core":{url:E+`types/stencil-core.d.ts`,declareAsModule:!1}}},extensions:[`stencil.tsx`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{jsx:1,jsxFactory:`h`,jsxFragmentFactory:`Fragment`}}}})),Gc=e((()=>{Wc()})),Kc,qc=e((()=>{z(),Kc={name:`stylis`,title:`Stylis`,compiler:{url:Ke,factory:()=>async e=>{let{compile:t,serialize:n,stringify:r,middleware:i,prefixer:a}=window.stylis;return n(t(e),i([a,r]))}},extensions:[`stylis`],editor:`style`,editorLanguage:`scss`}})),Jc=e((()=>{qc()})),Yc,Xc=e((()=>{h(),z(),n(),Yc={name:`stylus`,title:`Stylus`,compiler:{url:E+`stylus/stylus.min.js`,factory:()=>async e=>window.stylus.render(e)},extensions:[`styl`],editor:`style`,editorSupport:{codemirror:{languageSupport:async()=>p((await r(async()=>{let{stylus:e}=await import(O+`codemirror-lang-stylus.js`);return{stylus:e}},[],import.meta.url)).stylus)}}}})),Zc=e((()=>{Xc()})),Qc,$c=e((()=>{G(),z(),V(),Qc={name:`sucrase`,title:`Sucrase`,formatter:{prettier:{name:`babel`,pluginUrls:[B.babel,B.html]}},compiler:{url:E+`sucrase/sucrase.js`,factory:()=>async(e,{config:t})=>window.sucrase.transform(e,{transforms:[`jsx`,`typescript`],...H(`sucrase`,t)}).code},extensions:[`sucrase`],editor:`script`,editorLanguage:`typescript`,editorSupport:{compilerOptions:{jsx:4}}}})),el=e((()=>{$c()})),tl,Y,nl,rl=e((()=>{z(),V(),n(),tl=E+`vue-compiler-sfc/vue-compiler-sfc.js`,Y={name:`vue`,title:`Vue`,longTitle:`Vue SFC`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:tl,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-vue-compiler.js}}`),self.createVueCompiler()),imports:{vue:Qe,"livecodes/vue":$e}},extensions:[`vue`,`vue3`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`vue.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{vue:e}=await import(O+`codemirror-lang-vue.js`);return{vue:e}},[],import.meta.url)).vue()},codejar:{language:`html`},compilerOptions:{jsx:1,jsxFactory:`h`,jsxFragmentFactory:`Fragment`}}},nl={...Y,name:`vue-app`,compiler:`vue`,extensions:[`app.vue`],editor:`markup`,editorSupport:{...Y.editorSupport,monaco:{language:`vue`}}}})),il,al,ol=e((()=>{nr(),z(),V(),rl(),n(),il={name:`svelte`,title:`Svelte`,formatter:{prettier:{name:`html`,pluginUrls:[B.html,B.babel]}},compiler:{url:I+`compiler/index.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-svelte-compiler.js}}`),self.createSvelteCompiler()),imports:{"#client/constants":I+`src/internal/client/constants.js`,"#compiler/builders":I+`src/compiler/utils/builders.js`,svelte:I+`src/index-client.js`,"svelte/animate":I+`src/animate/index.js`,"svelte/attachments":I+`src/attachments/index.js`,"svelte/easing":I+`src/easing/index.js`,"svelte/internal":I+`src/internal/index.js`,"svelte/internal/client":I+`src/internal/client/index.js`,"svelte/internal/disclose-version":I+`src/internal/disclose-version.js`,"svelte/internal/flags/legacy":I+`src/internal/flags/legacy.js`,"svelte/internal/flags/tracing":I+`src/internal/flags/tracing.js`,"svelte/internal/server":I+`src/internal/server/index.js`,"svelte/legacy":I+`src/legacy/legacy-client.js`,"svelte/motion":I+`src/motion/index.js`,"svelte/reactivity":I+`src/reactivity/index-client.js`,"svelte/reactivity/window":I+`src/reactivity/window/index.js`,"svelte/server":I+`src/server/index.js`,"svelte/store":I+`src/store/index-client.js`,"svelte/transition":I+`src/transition/index.js`,"svelte/events":I+`src/events/index.js`,clsx:y.getModuleUrl(`clsx`),"esm-env":y.getModuleUrl(`esm-env`)},inlineScript:`globalThis.process = { env: { NODE_ENV: "production" } };`},extensions:[`svelte`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`svelte.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{svelte:e}=await import(O+`codemirror-lang-svelte.js`);return{svelte:e}},[],import.meta.url)).svelte()},codejar:{language:`html`}}},al={...il,name:`svelte-app`,compiler:`svelte`,extensions:[`app.svelte`],editor:`markup`,editorSupport:{...Y.editorSupport,monaco:{language:`svelte`}}}})),sl=e((()=>{ol()})),cl,ll=e((()=>{h(),z(),n(),cl={name:`swift-wasm`,title:`Swift (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[He+`dist/swift-wasm.iife.js`,e+`{{hash:lang-swift-wasm-script.js}}`],scriptType:`text/swift-wasm`,compiledCodeLanguage:`swift`,liveReload:!0},extensions:[`swift`,`wasm.swift`,`swift-wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`swift.js`,language:`swift`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{swift:e}=await import(O+`codemirror-lang-swift.js`);return{swift:e}},[],import.meta.url)).swift)},codejar:{language:`swift`}},largeDownload:!0}})),ul=e((()=>{ll()})),dl,fl=e((()=>{h(),z(),n(),dl={name:`tcl`,title:`Tcl`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[Re,e+`{{hash:lang-tcl-script.js}}`],scriptType:`text/tcl`,compiledCodeLanguage:`tcl`},extensions:[`tcl`],editor:`script`,editorSupport:{codemirror:{languageSupport:async()=>p((await r(async()=>{let{tcl:e}=await import(O+`codemirror-lang-tcl.js`);return{tcl:e}},[],import.meta.url)).tcl)}}}})),pl=e((()=>{fl()})),ml,hl=e((()=>{z(),so(),ml={name:`teal`,title:`Teal`,formatter:io,compiler:{url:j,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-teal-compiler.js}}`),self.createTealCompiler()),scripts:[j],scriptType:`application/lua`,compiledCodeLanguage:`lua`},extensions:[`tl`],editor:`script`,editorLanguage:`lua`}})),gl=e((()=>{hl()})),_l,vl=e((()=>{z(),V(),_l={name:`twig`,title:`Twig`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:qe,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-twig-compiler.js}}`),self.createTwigCompiler())},extensions:[`twig`],editor:`markup`,editorLanguage:`html`}})),yl=e((()=>{vl()})),bl,xl=e((()=>{z(),n(),bl={name:`typst`,title:`Typst`,compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-typst-compiler.js}}`),self.createTypstCompiler())},extensions:[`typ`],editor:`markup`,editorSupport:{monaco:{languageSupport:M+`typst.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{typst:e}=await import(O+`codemirror-lang-typst.js`);return{typst:e}},[],import.meta.url)).typst()},codejar:{language:`markdown`}},largeDownload:!0}})),Sl=e((()=>{xl()})),Cl,wl=e((()=>{z(),n(),Cl={name:`v-wasm`,title:`V (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-v-wasm-script.js}}`],scriptType:`text/v-wasm`,compiledCodeLanguage:`v`,liveReload:!0},extensions:[`v`,`vlang`,`v-wasm`,`wasm.v`,`vsh`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`v.js`,language:`v`},codemirror:{languageSupport:async()=>(await r(async()=>{let{v:e}=await import(O+`codemirror-lang-v.js`);return{v:e}},[],import.meta.url)).v()},codejar:{language:`v`}},largeDownload:!0}})),Tl=e((()=>{wl()})),El,Dl=e((()=>{h(),z(),n(),El={name:`vb-wasm`,title:`VB.NET (Wasm)`,compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-vb-wasm-script.js}}`],scriptType:`text/vb-wasm`,compiledCodeLanguage:`vb-wasm`,liveReload:!0},extensions:[`vb`,`vbnet`,`wasm.vb`,`vb-wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`vb.js`,language:`vb`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{vb:e}=await import(O+`codemirror-lang-vb.js`);return{vb:e}},[],import.meta.url)).vb)},codejar:{language:`vbnet`}},largeDownload:!0}})),Ol=e((()=>{Dl()})),kl,Al=e((()=>{z(),V(),kl={name:`vento`,title:`Vento`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{url:E+`vento/vento.js`,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-vento-compiler.js}}`),self.createVentoCompiler())},extensions:[`vto`,`vento`],editor:`markup`,editorLanguage:`html`}})),jl=e((()=>{Al()})),Ml=e((()=>{rl()})),Nl,Pl,Fl=e((()=>{z(),V(),Nl=et+`vue2-sfc-loader.js`,Pl={name:`vue2`,title:`Vue 2`,longTitle:`Vue 2 SFC`,formatter:{prettier:{name:`html`,pluginUrls:[B.html]}},compiler:{factory:(e,t)=>(self.importScripts(t+`{{hash:lang-vue2-compiler.js}}`),self.createVue2Compiler()),scripts:[Ze,Nl],imports:{vue:Ze+`/dist/vue.runtime.esm-browser.prod.js`}},extensions:[`vue2`],editor:`script`,editorLanguage:`html`}})),Il=e((()=>{Fl()})),Ll,Rl,zl,Bl=e((()=>{z(),n(),Ll=E+`wast-refmt/wast-refmt.js`,Rl=`application/wasm-uint8`,zl={name:`wat`,title:`WAT`,longTitle:`WebAssembly Text`,formatter:{factory:()=>(importScripts(Ll),async e=>{let t=e;try{t=self.wastRefmt.format(e)}catch(e){console.warn(`failed parsing WAT`,e)}return{formatted:t,cursorOffset:0}})},compiler:{url:tt,factory:(e,t)=>(self.importScripts(t+`{{hash:lang-wat-compiler.js}}`),self.createWatCompiler()),scripts:({baseUrl:e})=>[e+`{{hash:lang-wat-script.js}}`],scriptType:Rl,compiledCodeLanguage:`Binary`},extensions:[`wat`,`wast`,`webassembly`,`wasm`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`wat.js`},codemirror:{languageSupport:async()=>(await r(async()=>{let{wast:e}=await import(O+`codemirror-lang-wast.js`);return{wast:e}},[],import.meta.url)).wast()},codejar:{language:`wasm`}}}})),Vl=e((()=>{Bl()})),Hl,Ul=e((()=>{h(),z(),n(),Hl={name:`zig-wasm`,title:`Zig (Wasm)`,formatter:{factory:async()=>{let e=await r(()=>import(rt+`zig_fmt_web.js`),[],import.meta.url);return await e.default(),async t=>({formatted:await e.format(t)})}},compiler:{factory:()=>async e=>e,scripts:({baseUrl:e})=>[e+`{{hash:lang-zig-wasm-script.js}}`],scriptType:`text/zig-wasm`,compiledCodeLanguage:`zig`,liveReload:!0},extensions:[`zig`],editor:`script`,editorSupport:{monaco:{languageSupport:M+`zig.js`,language:`zig`},codemirror:{languageSupport:async()=>p((await r(async()=>{let{rust:e}=await import(O+`codemirror-lang-rust.js`);return{rust:e}},[],import.meta.url)).rust)},codejar:{language:`zig`}},largeDownload:!0}})),Wl=e((()=>{Ul()})),X,Gl=e((()=>{st(),ut(),mt(),_t(),xt(),Tt(),kt(),Mt(),Ft(),Rt(),Ht(),Yt(),Qt(),dr(),mr(),vr(),xr(),cr(),Tr(),kr(),Mr(),Fr(),Rr(),Vr(),Gr(),Jr(),Qr(),ti(),ii(),si(),ui(),pi(),gi(),yi(),Si(),Ti(),Oi(),ji(),Pi(),Li(),Bi(),Ui(),Ki(),Xi(),$i(),na(),aa(),ca(),da(),ma(),_a(),ba(),Ca(),Da(),Ma(),Fa(),za(),qa(),Xa(),$a(),no(),so(),uo(),mo(),_o(),xo(),wo(),Do(),Ao(),Io(),Bo(),Uo(),qo(),Zo(),es(),rs(),os(),ls(),ps(),gs(),ys(),Ds(),Os(),js(),Is(),qs(),tc(),Qs(),ic(),lc(),pc(),gc(),yc(),Sc(),Tc(),Ac(),Nc(),Rc(),Hc(),Gc(),Jc(),Zc(),el(),sl(),ul(),pl(),gl(),yl(),Vs(),Sl(),Tl(),Ol(),jl(),Ml(),Il(),Vl(),Wl(),X=[ra,ho,yo,Ct,_s,ft,Ga,bl,Wi,Oo,Ji,$r,di,Ro,Za,Kr,_l,kl,ct,Ta,At,To,Ur,nc,Nr,Oc,Ec,Ja,Yc,Kc,xa,zs,bi,Dt,Qc,Oa,Aa,Ms,Ps,Us,Gs,Y,Pl,nl,il,al,Uc,Pc,Ic,sc,fo,yr,eo,Bt,Xt,oa,ai,Xs,$s,Vo,Go,jo,Po,Dr,Yo,fa,la,jc,Ts,xs,ks,dc,mc,Ri,Vi,is,ss,Cr,Wt,Gt,Kt,qt,Ei,Ir,zr,Ci,gr,_c,bc,cl,Hl,va,ha,Ar,Nt,Cl,El,ki,Mi,mi,ni,ci,Zi,ea,Cc,or,lr,fr,Fi,ts,ao,co,ml,_i,Na,La,dl,at,Qo,yt,zl,ht,Bc,ds,Xr,ms,So,It]})),Kl=e((()=>{Gl(),jn(),window.deps={translateString:(e,t)=>t,languages:X,processors:An}})),ql,Jl=e((()=>{ql={title:`Untitled Project`,description:``,head:`<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />`,htmlAttrs:`lang="en" class=""`,tags:[],autoupdate:!0,autosave:!1,autotest:!1,delay:1500,formatOnsave:!1,view:`split`,mode:`simple`,theme:`dark`,themeColor:void 0,layout:`responsive`,editorTheme:[`vs@light`,`vs-dark@dark`],appLanguage:void 0,recoverUnsaved:!0,showSpacing:!1,welcome:!1,readonly:!1,allowLangChange:!1,activeEditor:void 0,languages:[`html`,`css`,`javascript`],markup:{language:`html`,content:``},style:{language:`css`,content:``},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{},tests:{language:`typescript`,content:``},tools:{enabled:[`console`],active:``,status:`closed`},zoom:1,processors:[],customSettings:{},editor:`codejar`,fontFamily:void 0,fontSize:void 0,useTabs:!1,tabSize:2,lineNumbers:!0,wordWrap:!1,closeBrackets:!1,foldRegions:!1,semicolons:!0,singleQuote:!1,trailingComma:!0,minimap:!1,emmet:!1,editorMode:void 0,disableHomeLink:!1,version:{}.VERSION}})),Yl,Xl=e((()=>{Yl={ar:`العربية`,bn:`বাংলা`,de:`Deutsch`,en:`English`,es:`Español`,fa:`فارسی`,fr:`Français`,hi:`हिंदी`,hu:`Magyar`,id:`Bahasa Indonesia`,it:`Italiano`,ja:`日本語`,nl:`Nederlands`,pt:`Português`,ru:`Ру́сский`,tr:`Türkçe`,ur:`اردو`,"zh-CN":`中文（简体）`}})),Zl,Ql=e((()=>{Zl={name:`ada-wasm`,aliases:[`ada`],title:window.deps.translateString(`templates.starter.ada-wasm`,`Ada (Wasm) Starter`),thumbnail:`assets/templates/ada.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/ada.png" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.ada.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      // wait till loaded
      await livecodes.ada.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    // get initial output
    update(livecodes.ada.output);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.ada.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = Number(count);
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`ada-wasm`,content:`with HAT; use HAT;

procedure Ada_Demo is
  Current : Integer;
begin
  -- The current count arrives on standard input, so every run is a fresh
  -- program that prints the next value.
  Get (Current);
  Put_Line ("Ada");
  Put_Line (Current + 1, 1);
end Ada_Demo;
`}}})),$l,eu=e((()=>{$l={name:`angular`,aliases:[`ng`],title:window.deps.translateString(`templates.starter.angular`,`Angular Starter`),thumbnail:`assets/templates/angular.svg`,activeEditor:`script`,markup:{language:`html`,content:`<app>Loading...</app>
`},style:{language:`css`,content:``},script:{language:`typescript`,content:`import { Component, Input, NgModule, enableProdMode } from '@angular/core@12.2.13';
import { CommonModule } from '@angular/common@12.2.13';
import { BrowserModule } from '@angular/platform-browser@12.2.13';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic@12.2.13';
import 'zone.js@0.12.0/dist/zone';

// app.component.ts
@Component({
  selector: "app",
  styles: [
    \`
  .container,
  .container button {
    text-align: center;
    font: 1em sans-serif;
  }
  .logo {
    width: 150px;
  }
  \`,
  ],
  template: \`
    <div class="container">
      <heading name="{{name}}"></heading>
      <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/angular.svg" />
      <p>You clicked {{count}} times.</p>
      <button type="button" (click)="increment()">Click me</button>
    </div>
  \`,
})
class AppComponent {
  count = 0;
  name = "Angular";

  constructor() {}

  increment() {
    this.count += 1;
  }
}

// heading.component.ts
@Component({
  selector: "heading",
  template: "<h1>{{title}}</h1>",
})
class HeadingComponent {
  @Input() name: string;
  title: string;

  ngOnInit() {
    this.title = \`Hello, \${this.name}!\`;
  }
}

// app.module.ts
@NgModule({
  imports: [BrowserModule, CommonModule],
  declarations: [AppComponent, HeadingComponent],
  bootstrap: [AppComponent],
  providers: [],
})
class AppModule {}

// main.ts
// enableProdMode();
platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch((err: Error) => console.error(err));
`},customSettings:{typescript:{experimentalDecorators:!0}}}})),tu,nu=e((()=>{tu={name:`assembly-wasm`,aliases:[`asm`,`x86`],title:window.deps.translateString(`templates.starter.assembly-wasm`,`Assembly (Wasm) Starter`),thumbnail:`assets/templates/assembly.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/assembly.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.assemblyWasm.input = "-1";

  addEventListener("load", async () => {
    const button = document.querySelector("#counter-button");

    try {
      // wait till the assembler and the emulator have been downloaded
      await livecodes.assemblyWasm.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    // get initial output
    show(livecodes.assemblyWasm.output, livecodes.assemblyWasm.error);

    button.onclick = async () => {
      button.disabled = true;
      // The current count is the program's standard input, so every run is a fresh
      // program that reads it, adds one and prints the result.
      const { output, error } = await livecodes.assemblyWasm.run(window.count);
      show(output, error);
    };

    // surface a program that does not assemble instead of crashing on a null output
    function show(output, error) {
      if (error != null || output == null) {
        button.innerText = "Error";
        console.error(error);
        return;
      }
      update(output);
    }

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split("\\n");

      if (!isNaN(Number(count))) {
        window.count = Number(count);
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`assembly-wasm`,content:`; Reads a number on standard input, increments it and prints the result.
; The page passes the current count as input, so every run is a fresh program.

    xor rax, rax           ; read(0, inbuf, 16)
    xor rdi, rdi
    lea rsi, [rip + inbuf]
    mov rdx, 16
    syscall

    lea rsi, [rip + inbuf] ; parse the number, which may be negative
    xor rbx, rbx
    mov r8, 1
    movzx rcx, byte ptr [rsi]
    cmp cl, 45             ; '-'
    jne parse
    mov r8, -1
    inc rsi
parse:
    movzx rcx, byte ptr [rsi]
    sub cl, 48
    cmp cl, 9
    ja parsed
    imul rbx, rbx, 10
    add rbx, rcx
    inc rsi
    jmp parse
parsed:
    imul rbx, r8           ; apply the sign
    inc rbx                ; this run's count

    mov rax, 1             ; write(1, title, 9)
    mov rdi, 1
    lea rsi, [rip + title]
    mov rdx, 9
    syscall

    lea rdi, [rip + outbuf + 16]
    mov byte ptr [rdi], 10 ; trailing newline
    mov rax, rbx
    mov r10, 10
tostring:
    xor rdx, rdx
    div r10
    add dl, 48
    dec rdi
    mov byte ptr [rdi], dl
    test rax, rax
    jnz tostring

    lea rdx, [rip + outbuf + 17]
    sub rdx, rdi           ; the digits and the newline
    mov rsi, rdi
    mov rax, 1             ; write(1, digits, length)
    mov rdi, 1
    syscall

    mov rax, 60            ; exit(0)
    xor rdi, rdi
    syscall

title:
    .ascii "Assembly"
    .byte 10
inbuf:
    .zero 16
outbuf:
    .zero 17
`}}})),ru,iu=e((()=>{ru={name:`assemblyscript`,aliases:[`as`],title:window.deps.translateString(`templates.starter.assemblyscript`,`AssemblyScript Starter`),thumbnail:`assets/templates/assemblyscript.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/assemblyscript.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>loading...</button>
</div>

<script>
  (async() => {
    // The \`loadWasm\` method of \`livecodes\` global object
    // optionally takes an import object and
    // returns a promise which resolves to an object
    // exposing the compiled wasm module, wasm text and wasm binary
    const { wasmModule, text, binary } = await livecodes.loadWasm();
    const { __getString, getTitle, increment } = wasmModule.exports;

    const title = document.querySelector('#title');
    const counter = document.querySelector("#counter");
    const button = document.querySelector("#counter-button");
    let count = 0;

    title.innerHTML = __getString(getTitle());
    button.innerText = 'Click me';
    button.disabled = false;

    button.addEventListener("click", () => {
      count = increment(count);
      counter.innerText = count;
    }, false);

  })();
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`assemblyscript`,content:`export function getTitle(): string {
  return "AssemblyScript";
}
export function increment(num: i32): i32 {
  return num + 1;
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),au,ou=e((()=>{au={name:`astro`,title:window.deps.translateString(`templates.starter.astro`,`Astro Starter`),thumbnail:`assets/templates/astro.svg`,activeEditor:`markup`,markup:{language:`astro`,content:`---
import {format} from 'date-fns';

const title = "Astro";

const builtAt: Date = new Date();
const builtAtFormatted = format(builtAt, 'MMMM dd, yyyy -- H:mm:ss.SSS');
---
<html lang="en">

<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width" />
	<title>Welcome to Astro</title>
  <style>
    .container,
    .container button {
      text-align: center;
      font: 1em sans-serif;
    }
    .logo {
      width: 150px;
    }
    .note {
      margin: 1rem;
      padding: 1rem;
      border-radius: 4px;
      background: #E4E5E6;
      border: 1px solid #BBB;
    }
  </style>
</head>

<body>
  <div class="container">
    <h1>Hello, {title}!</h1>
    <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/astro.svg" />
    <p>You clicked <span id="counter">0</span> times.</p>
    <button id="counter-button">Click me</button>
    <p class="note">
      <strong>RENDERED AT:</strong><br/>
      {builtAtFormatted}
    </p>
  </div>
  <script>
    let count = 0
    document
      .querySelector("#counter-button")
      .addEventListener("click", () => {
        count += 1;
        document.querySelector("#counter").innerText = count;
    });
  <\/script>
</body>

</html>
`},style:{language:`css`,content:``},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),su,cu=e((()=>{su={name:`backbone`,title:window.deps.translateString(`templates.starter.backbone`,`Backbone Starter`),thumbnail:`assets/templates/backbone.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/backbone.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`javascript`,content:`var Counter = Backbone.Model.extend({
  defaults: {
    value: 0,
    title: 'Backbone'
  },
  increment: function() {
    this.set({ value: this.get('value') + 1 });
  }
});
var counter = new Counter();

var AppView = Backbone.View.extend({
  el:'.container',
  render: function() {
    this.$('#counter').html(this.model.get('value'));
    this.$('#title').html(this.model.get('title'));
  },
  events:{
    'click #counter-button': 'addOne',
  },
  initialize: function() {
    this.model.on('change', this.render, this);
    this.render();
  },
  addOne: function() {
    this.model.increment();
    this.render();
  }
});
var view = new AppView({ model: counter });
`},stylesheets:[],scripts:[`https://cdnjs.cloudflare.com/ajax/libs/underscore.js/1.8.3/underscore-min.js`,`https://cdnjs.cloudflare.com/ajax/libs/jquery/3.1.0/jquery.min.js`,`https://cdnjs.cloudflare.com/ajax/libs/backbone.js/1.3.3/backbone-min.js`],cssPreset:``,imports:{},types:{}}})),lu,uu=e((()=>{lu={name:`blank`,title:window.deps.translateString(`templates.starter.blank`,`Blank Project`),thumbnail:`assets/templates/blank.svg`,activeEditor:`markup`,markup:{language:`html`,content:``},style:{language:`css`,content:``},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),du,fu=e((()=>{du={name:`blazor-wasm`,aliases:[`blazor`,`razor`],title:window.deps.translateString(`templates.starter.blazor-wasm`,`Blazor (Wasm) Starter`),thumbnail:`assets/templates/blazor.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <img class="logo" alt="Blazor logo" src="{{ __livecodes_baseUrl__ }}assets/templates/blazor.svg" />
  <div id="blazor-app">Loading...</div>
</div>
`},style:{language:`css`,content:`body {
  font: 1em system-ui, -apple-system, sans-serif;
}
.container {
  text-align: center;
}
.logo {
  width: 120px;
}
#counter-button {
  font: inherit;
  padding: 0.4em 1.1em;
  cursor: pointer;
}
`},script:{language:`blazor-wasm`,content:`<h1>Hello, Blazor!</h1>

<p>You clicked <span id="counter">@count</span> times.</p>

<button id="counter-button" @onclick="Increment">Click me</button>

@code {
    private int count;

    private void Increment() => count++;
}
`}}})),pu,mu=e((()=>{pu={name:`blockly`,title:window.deps.translateString(`templates.starter.blockly`,`Blockly Starter`),thumbnail:`assets/templates/blockly.svg`,activeEditor:`script`,markup:{language:`html`,content:`<xml
  data-src="{{ __CDN_URL__ }}@live-codes/blockly-utils@0.2.0/src/dom-blocks.xml"
  data-type="blockly/xml"
  style="display: none"
></xml>
<script
  src="{{ __CDN_URL__ }}@live-codes/blockly-utils@0.2.0/src/dom-blocks.js"
  type="blockly/script"
><\/script>

<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/blockly.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`blockly`,content:`<xml xmlns="https://developers.google.com/blockly/xml">
  <variables>
    <variable id="?\`Dl!ysD-zLY64Lpe)c(">count</variable>
  </variables>
  <block type="dom_set_property" id="sr4sLpCoHdr%yw}lz]{u" x="35" y="35">
    <value name="element">
      <shadow type="dom_element_selector" id="8q6b-NxGim%yU^KHWg+M">
        <value name="selector">
          <shadow type="text" id="8MF#)_03uL#%YWyCDgM^">
            <field name="TEXT">

            </field>
          </shadow>
        </value>
      </shadow>
      <block type="dom_element_by_id" id="hXkkuwcC=n!.Z6H?$ROO">
        <value name="id">
          <shadow type="text" id="q=C\`rbb\`[ki-OOw7GiYK">
            <field name="TEXT">title</field>
          </shadow>
        </value>
      </block>
    </value>
    <value name="property">
      <shadow type="dom_element_properties" id="AHLrrpzt[m1Yx/4?2U-{">
        <field name="property">innerText</field>
      </shadow>
    </value>
    <value name="value">
      <shadow type="text" id="M8W]wK^:#Db^F_bIEad3">
        <field name="TEXT">Blockly</field>
      </shadow>
    </value>
    <next>
      <block type="variables_set" id="Ecm7Dkj.nJmeV{jTL8Y_">
        <field name="VAR" id="?\`Dl!ysD-zLY64Lpe)c(">count</field>
        <value name="VALUE">
          <block type="math_number" id="D%LW6COR3l5[Z9MCjx/L">
            <field name="NUM">0</field>
          </block>
        </value>
      </block>
    </next>
  </block>
  <block type="dom_handle_event" id="K,_92]w;quNkxuUv*s9n" x="35" y="270">
    <value name="element">
      <shadow type="dom_element_selector" id="QV~_0VyIy(*b{r\`yJWy1">
        <value name="selector">
          <shadow type="text" id="iYe)MS{x+-J}5Kph!n7M">
            <field name="TEXT">button</field>
          </shadow>
        </value>
      </shadow>
    </value>
    <value name="event">
      <shadow type="dom_events" id="Dfnt}40u]T$?:p:S}irM">
        <field name="event">click</field>
      </shadow>
    </value>
    <statement name="event_handler">
      <block type="math_change" id="dxKITU6a]\`3w(sSIus2K">
        <field name="VAR" id="?\`Dl!ysD-zLY64Lpe)c(">count</field>
        <value name="DELTA">
          <shadow type="math_number" id="_exnsV4gci%)lqM3#)2A">
            <field name="NUM">1</field>
          </shadow>
        </value>
        <next>
          <block type="dom_set_property" id="c]gWo#)7YgY8eszx.]fO">
            <value name="element">
              <shadow type="dom_element_selector" id="\`p]W.N%K-bP39x)tC,j0">
                <value name="selector">
                  <shadow type="text" id="}uE=/^7ZJn-xR4v1Oumn">
                    <field name="TEXT">

                    </field>
                  </shadow>
                </value>
              </shadow>
              <block type="dom_element_by_id" id="PWFAw[cc{xg0qf}Frlw|">
                <value name="id">
                  <shadow type="text" id="}0V..:dc(=V;hNFV53R[">
                    <field name="TEXT">counter</field>
                  </shadow>
                </value>
              </block>
            </value>
            <value name="property">
              <shadow type="dom_element_properties" id=")K$1i925QSZjn/w:{j[Z">
                <field name="property">innerText</field>
              </shadow>
            </value>
            <value name="value">
              <shadow type="text" id="gu4kA*Ig3*6\`sGaI*P6C">
                <field name="TEXT">

                </field>
              </shadow>
              <block type="variables_get" id="LmiNr+~z9=zAWH]H8gqm">
                <field name="VAR" id="?\`Dl!ysD-zLY64Lpe)c(">count</field>
              </block>
            </value>
          </block>
        </next>
      </block>
    </statement>
  </block>
</xml>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),hu,gu=e((()=>{hu={name:`bootstrap`,aliases:[`bs`],title:window.deps.translateString(`templates.starter.bootstrap`,`Bootstrap Starter`),thumbnail:`assets/templates/bootstrap.svg`,activeEditor:`markup`,markup:{language:`html`,content:`<nav class="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Navbar</a>
    <button
      class="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarsExampleDefault"
      aria-controls="navbarsExampleDefault"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarsExampleDefault">
      <ul class="navbar-nav me-auto mb-2 mb-md-0">
        <li class="nav-item active">
          <a class="nav-link" aria-current="page" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Link</a>
        </li>
        <li class="nav-item">
          <a
            class="nav-link disabled"
            href="#"
            tabindex="-1"
            aria-disabled="true"
            >Disabled</a
          >
        </li>
        <li class="nav-item dropdown">
          <a
            class="nav-link dropdown-toggle"
            href="#"
            id="dropdown01"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            >Dropdown</a
          >
          <ul class="dropdown-menu" aria-labelledby="dropdown01">
            <li><a class="dropdown-item" href="#">Action</a></li>
            <li><a class="dropdown-item" href="#">Another action</a></li>
            <li><a class="dropdown-item" href="#">Something else here</a></li>
          </ul>
        </li>
      </ul>
      <form class="d-flex">
        <input
          class="form-control me-2"
          type="search"
          placeholder="Search"
          aria-label="Search"
        />
        <button class="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>

<main class="container">
  <div class="starter-template text-center py-5 px-3">
    <h1>Bootstrap starter template</h1>
    <p class="lead">
      Use this document as a way to quickly start any new project.<br />
      All you get is this text and a mostly barebones HTML document.
    </p>
  </div>
</main>
`},style:{language:`css`,content:`body {
  padding-top: 5rem;
}

.bd-placeholder-img {
  font-size: 1.125rem;
  text-anchor: middle;
  -webkit-user-select: none;
  -moz-user-select: none;
  user-select: none;
}

@media (min-width: 768px) {
  .bd-placeholder-img-lg {
    font-size: 3.5rem;
  }
}
`},script:{language:`javascript`,content:``},stylesheets:[`{{ __CDN_URL__ }}bootstrap@5.3.0/dist/css/bootstrap.min.css`],scripts:[`{{ __CDN_URL__ }}bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js`],cssPreset:``,imports:{},types:{}}})),_u,vu=e((()=>{_u={name:`civet`,title:window.deps.translateString(`templates.starter.civet`,`Civet Starter`),thumbnail:`assets/templates/civet.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/civet.png" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`civet`,content:`titleElement := document.getElementById 'title'
counterElement := document.getElementById 'counter'
button := document.getElementById 'counter-button'

title := 'Civet'
titleElement.innerText = title

counter := (count: number) => => count += 1
increment := counter 0
function handleClick: void counterElement.innerText = increment()

button.addEventListener 'click', handleClick
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),yu,bu,xu,Su,Cu=e((()=>{yu=({name:e,language:t,api:n,title:r,thumbnail:i,code:a})=>({name:e,title:r,thumbnail:i,activeEditor:`script`,markup:{language:`html`,content:`
<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}${i}" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.${n}.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.${n}.loaded;

    // get initial output
    const initialOutput = livecodes.${n}.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.${n}.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`.trimStart()},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:t,content:a}}),bu=yu({name:`c-wasm`,language:`c-wasm`,api:`c`,title:window.deps.translateString(`templates.starter.c-wasm`,`C (Wasm) Starter`),thumbnail:`assets/templates/c.svg`,code:`#include <stdio.h>

int main(void) {
    char title[] = "C";
    printf("%s\\n", title);

    int count;
    scanf("%d", &count);
    count += 1;
    printf("%d\\n", count);

    return 0;
}
`}),xu={...yu({name:`cpp-wasm`,language:`cpp-wasm`,api:`cpp`,title:window.deps.translateString(`templates.starter.cpp-wasm`,`C++ (Wasm) Starter`),thumbnail:`assets/templates/cpp.svg`,code:`#include <iostream>
using namespace std;

int main() {
    char title[] = "C++";
    cout << title << endl;

    int count;
    cin >> count;
    count += 1;
    cout << count << endl;

    return 0;
}
`}),aliases:[`clang`,`c++-wasm`]},Su=yu({name:`objc-wasm`,language:`objc-wasm`,api:`objc`,title:window.deps.translateString(`templates.starter.objc-wasm`,`Objective-C (Wasm) Starter`),thumbnail:`assets/templates/objective-c.svg`,code:`#import <stdio.h>
#import <objc/runtime.h>

__attribute__((objc_root_class))
@interface Counter {
    Class isa;
    int _count;
}
- (id)initWithCount:(int)count;
- (int)increment;
@end

@implementation Counter
- (id)initWithCount:(int)count {
    _count = count;
    return self;
}
- (int)increment {
    return ++_count;
}
@end

int main(void) {
    char title[] = "Objective-C";
    printf("%s\\n", title);

    int count;
    scanf("%d", &count);

    Counter *counter = class_createInstance(objc_getClass("Counter"), 0);
    counter = [counter initWithCount:count];
    printf("%d\\n", [counter increment]);

    return 0;
}
`})})),wu,Tu=e((()=>{wu={name:`clio`,title:window.deps.translateString(`templates.starter.clio`,`Clio Starter`),thumbnail:`assets/templates/clio.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1 id="title">Hello, World!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/clio.png" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`clio`,content:`fn capitalize str:
  (str.charAt 0 -> .toUpperCase) + (str.slice 1 -> .toLowerCase)

fn greet name:
  f"Hello, {name}!"

fn setTitle name:
  title = document.querySelector "#title"
  title.innerText = name -> capitalize -> greet

fn increment value:
  (Number value) + 1

fn activateBtn btn:
  btn.disabled = false
  btn.innerText = "Click me"
  btn

fn onBtnClick:
  counter = document.querySelector "#counter"
  counter.innerText = increment counter.innerText

export fn main argv:
  setTitle "clio"
  document.querySelector "#counter-button"
    -> activateBtn
    -> .addEventListener "click" onBtnClick
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Eu,Du=e((()=>{Eu={name:`clojurescript-cherry`,aliases:[`cljs-cherry`,`clojurescript`,`cljs`],title:window.deps.translateString(`templates.starter.clojurescript`,`ClojureScript (Cherry) Starter`),thumbnail:`assets/templates/cljs.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">Loading...</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`clojurescript-cherry`,content:`(ns react.component
  (:require
    ;; you may use npm packages
    ["canvas-confetti$default" :as confetti]
    ["react$default" :as React]
    ["react" :refer [useState]]
    ["react-dom/client" :refer [createRoot]]))

(defn Counter [^:js {:keys [name]}]
  (let [[counter setCount] (useState 0)]
    #jsx [:div
            {:className "container"}
            [:h1 (str "Hello, " name "!")]
            [:img
              {:className "logo"
              :alt "logo"
              :src "{{ __livecodes_baseUrl__ }}assets/templates/cljs.svg"}]
            [:p "You clicked " counter " times."]
            [:button
              {:onClick (fn []
                          (if (= (mod counter 3) 0) (confetti))
                          (setCount (inc counter)))}
              "Click me"]]))

(def title "ClojureScript")
(print (str "Hello, " title "!"))
(defonce root (createRoot (js/document.querySelector "#app")))
(.render root #jsx [Counter #js {:name title}])
`}}})),Ou,ku=e((()=>{Ou={name:`clojurescript-selfhosted`,aliases:[`cljs-selfhosted`],title:window.deps.translateString(`templates.starter.cljs-selfhosted`,`CLJS (self-hosted) Starter`),thumbnail:`assets/templates/cljs.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/cljs.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`clojurescript-selfhosted`,content:`(ns starter.core)

;; macros are evaluated at compile time
(defmacro unless
  "Evaluates body unless test is truthy."
  [test & body]
  \`(when-not ~test ~@body))

(defn set-text! [selector text]
  (set! (.-innerText (js/document.querySelector selector)) text))

(def title "ClojureScript")

(set-text! "#title" title)

(def counter (atom 0))

;; you can use JS interop to wire up DOM events
(.addEventListener
  (js/document.querySelector "#counter-button")
  "click"
  (fn [_]
    (swap! counter inc)
    (set-text! "#counter" (str @counter))))

;; check console
(unless (empty? title)
  (js/console.log (str "Hello, " title "!")))
`}}})),Au,ju=e((()=>{Au={name:`cobol-wasm`,title:window.deps.translateString(`templates.starter.cobol-wasm`,`COBOL Starter`),thumbnail:`assets/templates/cobol.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/cobol.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.cobol.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      // wait till loaded
      await livecodes.cobol.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    // get initial output
    const initialOutput = livecodes.cobol.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.cobol.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = Number(count);
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`cobol`,content:`IDENTIFICATION DIVISION.
PROGRAM-ID. COUNTER.
DATA DIVISION.
WORKING-STORAGE SECTION.
01 WS-COUNT PIC S9(3).
01 WS-OUT PIC ZZZ9.
PROCEDURE DIVISION.
    DISPLAY "COBOL"
    ACCEPT WS-COUNT
    ADD 1 TO WS-COUNT
    MOVE WS-COUNT TO WS-OUT
    DISPLAY FUNCTION TRIM(WS-OUT)
    STOP RUN.
`}}})),Mu,Nu=e((()=>{Mu={name:`coffeescript`,aliases:[`coffee`],title:window.deps.translateString(`templates.starter.coffeescript`,`CoffeeScript Starter`),thumbnail:`assets/templates/coffeescript.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/coffeescript.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`coffeescript`,content:`titleElement = document.getElementById 'title'
counterElement = document.getElementById 'counter'
button = document.getElementById 'counter-button'

title = 'CoffeeScript'
titleElement.innerText = title

counter = (count) -> -> count += 1
increment = counter 0

button.addEventListener('click',
  -> counterElement.innerText = increment())
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Pu,Fu=e((()=>{Pu={name:`commonlisp`,aliases:[`lisp`],title:window.deps.translateString(`templates.starter.commonlisp`,`Common Lisp Starter`),thumbnail:`assets/templates/commonlisp.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1 id="title">Hello, World!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/commonlisp.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`commonlisp`,content:`(defun set-attribute (&key selector attribute value)
  (let ((node
         (#j:document:querySelector selector)))
    (setf (jscl::oget node attribute) value)
    node))

(let ((title "Common Lisp"))
  (set-attribute :selector "#title" :attribute "innerHTML"
      :value (format nil "Hello, ~A!" title)))

(let ((counter 0))
  (set-attribute :selector "#counter-button" :attribute "onclick"
    :value #'(lambda (ev)
              (setf counter (+ counter 1))
              (set-attribute :selector "#counter" :attribute "innerHTML"
               :value counter))))

(#j:console:clear)
(write "Hello, Common Lisp!")
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Iu,Lu=e((()=>{Iu={name:`cpp`,aliases:[`c++`],title:window.deps.translateString(`templates.starter.cpp`,`C++ Starter`),thumbnail:`assets/templates/cpp.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/cpp.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>

<script>
  // set initial input
  livecodes.cpp.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.cpp.loaded;

    // get initial output
    const initialOutput = livecodes.cpp.output;
    update(initialOutput);

    button.onclick = async () => {
      // run with new input
      const {output, error, exitCode} = await livecodes.cpp.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`cpp`,content:`#include <iostream>
using namespace std;

int main() {
    char title[] = "C++";
    cout << title << endl;

    int count;
    cin >> count;
    count += 1;
    cout << count << endl;

    return 0;
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Ru,zu=e((()=>{Ru={name:`crystal-wasm`,aliases:[`crystal`],title:window.deps.translateString(`templates.starter.crystal-wasm`,`Crystal Starter`),thumbnail:`assets/templates/crystal.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/crystal.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.crystalWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.crystalWasm.loaded;

    // get initial output
    const initialOutput = livecodes.crystalWasm.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.crystalWasm.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`cr`,content:`title = "Crystal"
count = gets.try(&.to_i?) || -1

puts title
puts count + 1
`}}})),Bu,Vu=e((()=>{Bu={name:`csharp-wasm`,aliases:[`c#-wasm`],title:window.deps.translateString(`templates.starter.csharp-wasm`,`C# (Wasm) Starter`),thumbnail:`assets/templates/csharp.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/csharp.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.csharp.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.csharp.loaded;

    // get initial output
    const initialOutput = livecodes.csharp.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.csharp.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`csharp-wasm`,content:`using System;

class Program
{
    static void Main()
    {
        string title = "C#";
        Console.WriteLine(title);

        string input = Console.ReadLine();
        int count = int.Parse(input);
        count += 1;
        Console.WriteLine(count);
    }
}
`}}})),Hu,Uu=e((()=>{Hu={name:`d-wasm`,title:window.deps.translateString(`templates.starter.d-wasm`,`D Starter`),thumbnail:`assets/templates/d.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/d.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.d.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.d.loaded;

    // get initial output
    const initialOutput = livecodes.d.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.d.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`d`,content:`import std.stdio;
import std.string : strip;
import std.conv : to;

void main()
{
    writeln("D");
    int count = readln().strip().to!int;
    writeln(count + 1);
}
`}}})),Wu,Gu=e((()=>{Wu={name:`d3`,title:window.deps.translateString(`templates.starter.d3`,`D3 Starter`),thumbnail:`assets/templates/d3.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="chart">Loading...</div>
`},style:{language:`css`,content:`.bar {
  fill: steelblue;
}

.bar:hover {
  fill: orange;
}
`},script:{language:`javascript`,content:`import * as d3 from "d3";

const data = [150, 230, 180, 90];

const svg = d3
  .select("#chart")
  .html('')
  .append("svg")
  .attr("width", 300)
  .attr("height", 200);

svg
  .selectAll(".bar")
  .data(data)
  .enter()
  .append("rect")
  .attr("class", "bar")
  .attr("width", (d) => d)
  .attr("height", 40)
  .attr("y", (d, i) => i * 50 + 10)
  .attr("x", 10);
`}}})),Ku,qu=e((()=>{Ku={name:`daisyui`,title:window.deps.translateString(`templates.starter.daisyui`,`daisyUI Starter`),thumbnail:`assets/templates/daisyui.svg`,activeEditor:`markup`,markup:{language:`html`,content:`<!-- based on https://daisyui.com/tailwindplay/ -->

<!-- buttons -->
<div class="p-4">
  <button class="btn btn-primary">primary</button>
  <button class="btn btn-secondary">secondary</button>
  <button class="btn btn-accent">accent</button>
</div>

<!-- same buttons with another theme! -->
<div class="p-4" data-theme="abyss">
  <button class="btn btn-primary">Primary</button>
  <button class="btn btn-secondary">Secondary</button>
  <button class="btn btn-accent">Accent</button>
</div>
<div class="p-4" data-theme="purplewind">
  <button class="btn btn-primary">Primary</button>
  <button class="btn btn-secondary">Secondary</button>
  <button class="btn btn-accent">Accent</button>
</div>

<!-- tab -->
<div class="tabs tabs-lift p-4">
  <button class="tab">Tab 1</button>
  <button class="tab tab-active">Tab 2</button>
  <button class="tab">Tab 3</button>
  <button class="tab"></button>
</div>

<!-- toggle, checkbox, radio -->
<div class="p-4">
  <input type="checkbox" class="toggle" />
  <input type="checkbox" class="toggle toggle-primary" />
  <input type="checkbox" class="toggle toggle-secondary" />
  <input type="checkbox" class="toggle toggle-accent" />
  <br/>
  <input type="checkbox" class="checkbox" />
  <input type="checkbox" class="checkbox-primary checkbox" />
  <input type="checkbox" class="checkbox-secondary checkbox" />
  <input type="checkbox" class="checkbox-accent checkbox" />
  <br/>
  <input type="radio" name="radio" class="radio" />
  <input type="radio" name="radio" class="radio-primary radio" />
  <input type="radio" name="radio" class="radio-secondary radio" />
  <input type="radio" name="radio" class="radio-accent radio" />
</div>

<!-- card -->
<div class="card m-4 w-80 shadow-sm">
  <figure>
    <img src="{{ __livecodes_baseUrl__ }}assets/templates/daisyui-5.webp" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">DaisyUI 5.0</h2>
    <p>Rerum reiciendis beatae tenetur excepturi aut pariatur est eos. Sit sit necessitatibus.</p>
  </div>
</div>

<!-- dropdown -->
<details class="dropdown m-4">
  <summary class="btn m-1">open/close dropdown</summary>
  <ul class="dropdown-content menu z-[2] w-52 rounded-box bg-base-200 p-2">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</details>

<!-- Open the modal using ID.showModal() method -->
<button class="btn" onclick="my_modal_1.showModal()">open modal</button>
<dialog id="my_modal_1" class="modal">
  <form method="dialog" class="modal-box">
    <p class="py-4">Press ESC key or click the button below to close</p>
    <div class="modal-action">
      <button class="btn">Close</button>
    </div>
  </form>
</dialog>

<!-- steps -->
<ul class="steps my-4 w-full">
  <li class="step step-primary">Register</li>
  <li class="step step-primary">Choose plan</li>
  <li class="step">Purchase</li>
  <li class="step">Receive Product</li>
</ul>

<!-- chat bubble -->
<div class="chat chat-start m-4">
  <div class="avatar chat-image">
    <div class="w-10 rounded-full">
      <img src="{{ __livecodes_baseUrl__ }}assets/templates/daisy-profile-picture.webp" />
    </div>
  </div>
  <div class="chat-bubble">see all components <a class="link" target="_blank" href="https://daisyui.com/components">Here</a></div>
</div>
`},style:{language:`css`,content:`@import "tailwindcss";
@plugin "daisyui"{
  themes: light --default, dark --prefersdark, abyss;
}


/**
  A custom theme made with
  https://daisyui.com/theme-generator/
*/

@plugin "daisyui/theme" {
  name: "purplewind";
  default: false;
  prefersdark: false;
  color-scheme: "light";
  --color-base-100: oklch(96% 0.016 293.756);
  --color-base-200: oklch(94% 0.029 294.588);
  --color-base-300: oklch(89% 0.057 293.283);
  --color-base-content: oklch(38% 0.189 293.745);
  --color-primary: oklch(82% 0.12 346.018);
  --color-primary-content: oklch(28% 0.109 3.907);
  --color-secondary: oklch(82% 0.119 306.383);
  --color-secondary-content: oklch(29% 0.149 302.717);
  --color-accent: oklch(80% 0.105 251.813);
  --color-accent-content: oklch(28% 0.091 267.935);
  --color-neutral: oklch(38% 0.189 293.745);
  --color-neutral-content: oklch(96% 0.016 293.756);
  --color-info: oklch(54% 0.245 262.881);
  --color-info-content: oklch(97% 0.014 254.604);
  --color-success: oklch(60% 0.118 184.704);
  --color-success-content: oklch(98% 0.014 180.72);
  --color-warning: oklch(68% 0.162 75.834);
  --color-warning-content: oklch(98% 0.026 102.212);
  --color-error: oklch(58% 0.253 17.585);
  --color-error-content: oklch(96% 0.015 12.422);
  --radius-selector: 0.25rem;
  --radius-field: 0.25rem;
  --radius-box: 0.5rem;
  --size-selector: 0.25rem;
  --size-field: 0.25rem;
  --border: 2px;
  --depth: 1;
  --noise: 1;
}
`},script:{language:`javascript`,content:``},processors:[`tailwindcss`]}})),Ju,Yu=e((()=>{Ju={name:`dart`,aliases:[`dartlang`],title:window.deps.translateString(`templates.starter.dart`,`Dart Starter`),thumbnail:`assets/templates/dart.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/dart.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`dart`,content:`import 'dart:js_interop';

@JS('document')
external Document get document;

extension type Document(JSObject _) implements JSObject {
  external Element? querySelector(String selectors);
}

extension type Element(JSObject _) implements JSObject {
  external set textContent(String value);
  external set disabled(bool value);
  external set onclick(JSFunction? value);
}

void main() {
  document.querySelector('#name')?.textContent = 'Dart';

  final counter = document.querySelector('#counter');
  final button = document.querySelector('#counter-button');
  if (counter == null || button == null) return;

  var count = 0;
  button.disabled = false;
  button.textContent = 'Click me';
  button.onclick = (JSAny? _) {
    count++;
    counter.textContent = '$count';
  }.toJS;
}
`}}})),Xu,Zu=e((()=>{Xu={name:`diagrams`,title:window.deps.translateString(`templates.starter.diagrams`,`Diagrams Starter`),thumbnail:`assets/templates/diagrams.svg`,activeEditor:`markup`,markup:{language:`diagrams`,contentUrl:`{{ __livecodes_baseUrl__ }}assets/templates/diagrams-starter.html`},style:{language:`css`,content:`.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.container div {
  width: 100%;
  text-align: center;
}

.container img {
  width: 80%;
  max-width: 600px;
}

.container h3:not(:nth-child(1)) {
  margin-top: 3em;
}
`},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Qu,$u=e((()=>{Qu={name:`duckdb`,title:window.deps.translateString(`templates.starter.duckdb`,`DuckDB Starter`),thumbnail:`assets/templates/duckdb.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="output">
  <details open>
    <summary>Tables</summary>
    <div id="tables"></div>
  </details>
  <details open>
    <summary>Result</summary>
    <pre><code id="result"></code></pre>
  </details>
  <details open>
    <summary>Result as objects</summary>
    <pre><code id="obj-result"></code></pre>
  </details>
</div>

<script>
  livecodes.sql.render('#tables');

  livecodes.sql.getResult().then((result) => {
    console.log(result)
    document.querySelector('#result').innerHTML =  JSON.stringify(result, null, 2);
  }).catch(console.error);


  livecodes.sql.getResultAsObjects().then((results) => {
    results.forEach(console.table);
    document.querySelector('#obj-result').innerHTML = JSON.stringify(results, null, 2);
  }).catch(console.error);
<\/script>
`},style:{language:`css`,content:`#output {
  color: #3d3d3d;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

#output summary {
  cursor: pointer;
}

#output table {
  border: 1px solid #ddd;
  border-collapse: separate;
  border-radius: 4px;
  border-spacing: 0;
  font-size: 0.9em;
  margin: 1em;
  width: 95%;
}

#output th,
#output td {
  padding: 0.5em;
}

#output tr:nth-child(odd) {
  background-color: #f2f2f2;
}

#output pre {
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  display: inline-block;
  margin: 1em;
  min-width: 95%;
  padding: 1em;
}
`},script:{language:`duckdb`,content:`-- based on https://stackoverflow.com/q/7745609

CREATE TABLE IF NOT EXISTS quotes (
  id int NOT NULL,
  rev int NOT NULL,
  quote varchar NOT NULL,
  PRIMARY KEY (id, rev)
);

INSERT INTO quotes (id, rev, quote) VALUES
  (1, 1, 'Simplicity is the ultimate sophistication. – Leonardo da Vinci'),
  (2, 1, 'Change the world by being yourself. – Amy Poehler'),
  (1, 2, 'Every moment is a fresh beginning. – T.S Eliot'),
  (1, 3, 'Whatever you do, do it well. – Walt Disney');

SELECT a.id, a.rev, a.quote
FROM quotes a
INNER JOIN (
    SELECT id, MAX(rev) rev
    FROM quotes
    GROUP BY id
) b ON a.id = b.id AND a.rev = b.rev;

SELECT a.*
FROM quotes a
LEFT OUTER JOIN quotes b
    ON a.id = b.id AND a.rev < b.rev
WHERE b.id IS NULL;

SELECT a.id, a.rev, a.quote
  FROM (SELECT id, rev, quote,
               ROW_NUMBER() OVER (PARTITION BY id ORDER BY rev DESC) rank
          FROM quotes) a
  WHERE a.rank = 1;
`}}})),ed,td=e((()=>{ed={name:`elixir-wasm`,title:window.deps.translateString(`templates.starter.elixir-wasm`,`Elixir Starter`),thumbnail:`assets/templates/elixir.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="Elixir logo" src="{{ __livecodes_baseUrl__ }}assets/templates/elixir.png" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  livecodes.elixir.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      await livecodes.elixir.loaded;
    } catch (error) {
      button.innerText = "Error";
      console.error(error);
      return;
    }

    update(livecodes.elixir.output);

    button.onclick = async () => {
      button.disabled = true;
      try {
        const { output } = await livecodes.elixir.run(window.count);
        update(output);
      } finally {
        button.disabled = false;
      }
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`elixir-wasm`,content:`count =
  case livecodes_input do
    "" -> 0
    value -> String.to_integer(String.trim(value))
  end

IO.puts("Elixir")
IO.puts(count + 1)
`}}})),nd,rd=e((()=>{nd={name:`elm`,title:window.deps.translateString(`templates.starter.elm`,`Elm Starter`),thumbnail:`assets/templates/elm.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 100px;
}
`},script:{language:`elm`,content:`module Main exposing (main)

import Browser
import Html exposing (Html, button, div, h1, img, p, span, text)
import Html.Attributes exposing (alt, class, id, src)
import Html.Events exposing (onClick)


type alias Model =
    Int


type Msg
    = Increment


update : Msg -> Model -> Model
update msg model =
    case msg of
        Increment ->
            model + 1


view : Model -> Html Msg
view model =
    div [ class "container" ]
        [ h1 []
            [ text "Hello, "
            , span [ id "name" ] [ text "Elm" ]
            , text "!"
            ]
        , img [ class "logo", alt "logo", src "{{ __livecodes_baseUrl__ }}assets/templates/elm.svg" ] []
        , p []
            [ text "You clicked "
            , span [ id "counter" ] [ text (String.fromInt model) ]
            , text " times."
            ]
        , button [ id "counter-button", onClick Increment ]
            [ text "Click me" ]
        ]


main : Program () Model Msg
main =
    Browser.sandbox { init = 0, update = update, view = view }
`}}})),id,ad=e((()=>{id={name:`erlang-wasm`,title:window.deps.translateString(`templates.starter.erlang-wasm`,`Erlang Starter`),thumbnail:`assets/templates/erlang.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="Erlang logo" src="{{ __livecodes_baseUrl__ }}assets/templates/erlang.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  livecodes.erlang.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      await livecodes.erlang.loaded;
    } catch (error) {
      button.innerText = "Error";
      console.error(error);
      return;
    }

    update(livecodes.erlang.output);

    button.onclick = async () => {
      button.disabled = true;
      try {
        const { output } = await livecodes.erlang.run(window.count);
        update(output);
      } finally {
        button.disabled = false;
      }
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`erlang-wasm`,content:`Count =
  case io:get_line("") of
    eof -> 0;
    Value -> binary_to_integer(binary:replace(Value, <<"\\n">>, <<>>, [global]))
  end,
io:format("Erlang~n"),
io:format("~p~n", [Count + 1]).
`}}})),od,sd=e((()=>{od={name:`fanak`,title:window.deps.translateString(`templates.starter.fanak`,`Fanak Starter`),thumbnail:`assets/templates/fanak.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Fanak</h1>
  <pre id="output">Loading...</pre>
</div>

<script>
  addEventListener('load', async () => {
    const output = document.querySelector('#output');
    try {
      // wait till the compiler + program have run
      await livecodes.fanak.loaded;
      // Show the error even when the program printed nothing (e.g. a panic),
      // while keeping any partial output.
      const parts = [livecodes.fanak.output, livecodes.fanak.error].filter(Boolean);
      output.innerText = parts.join('\\n');
    } catch (err) {
      output.innerText = 'Failed to load the Fanak compiler: ' + (err && err.message ? err.message : err);
    }
  });
<\/script>
`},style:{language:`css`,content:`.container {
  font: 1em sans-serif;
}
#output {
  background: #f4f4f4;
  padding: 1em;
  border-radius: 4px;
}
`},script:{language:`fanak`,content:`Unit main() {
	runUnit(println("Hello, Fanak!"));
	int answer = 6 * 7;
	runUnit(println(answer));
}
`}}})),cd,ld=e((()=>{cd={name:`fennel`,title:window.deps.translateString(`templates.starter.fennel`,`Fennel Starter`),thumbnail:`assets/templates/fennel.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/fennel.svg" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`fennel`,content:`(global js (require :js))
(global window js.global)
(global document window.document)
(tset (document:getElementById :title) :innerHTML :Fennel)
(global Counter {:count 0})
(fn Counter.new [self o]
  (set-forcibly! o (or o {}))
  (setmetatable o self)
  (set self.__index self)
  o)
(fn Counter.increment [self] (set self.count (+ self.count 1)))
(fn Counter.show [self]
  (let [counter-el (document:getElementById :counter)]
    (set counter-el.innerHTML (: "You clicked %d times." :format self.count))))
(global counter (Counter:new nil))
(global button (document:querySelector "#counter-button"))
(button:addEventListener :click (fn [] (counter:increment) (counter:show)))
`}}})),ud,dd=e((()=>{ud={name:`flutter`,title:window.deps.translateString(`templates.starter.flutter`,`Flutter Starter`),thumbnail:`assets/templates/flutter.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div>Loading...</div>`},style:{language:`css`,content:``},script:{language:`flutter`,content:`import 'package:flutter/material.dart';

void main() {
  print('Hello from Flutter!');
  runApp(const CounterApp());
}

class CounterApp extends StatefulWidget {
  const CounterApp({super.key});

  @override
  State<CounterApp> createState() => _CounterAppState();
}

class _CounterAppState extends State<CounterApp> {
  int _count = 0;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      home: Scaffold(
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Text('Hello, Flutter!', style: TextStyle(fontSize: 24)),
              const SizedBox(height: 16),
              const FlutterLogo(size: 120),
              const SizedBox(height: 16),
              Text('You clicked $_count times.', style: const TextStyle(fontSize: 16)),
              const SizedBox(height: 12),
              ElevatedButton(
                onPressed: () => setState(() => _count++),
                child: const Text('Click me'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
`}}})),fd,pd=e((()=>{fd={name:`fortran-wasm`,title:window.deps.translateString(`templates.starter.fortran-wasm`,`Fortran Starter`),thumbnail:`assets/templates/fortran.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/fortran.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.fortran.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.fortran.loaded;

    // get initial output
    const initialOutput = livecodes.fortran.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.fortran.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`fortran`,content:`program counter
implicit none
integer :: count

print *, 'Fortran'

read *, count
count = count + 1
print *, count
end program
`}}})),md,hd=e((()=>{md={name:`fsharp`,aliases:[`f#`,`fs`],title:window.deps.translateString(`templates.starter.fsharp`,`F# Starter`),thumbnail:`assets/templates/fsharp.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/fsharp.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`fsharp`,content:`module Hello

open Browser.Dom

let counter () =
  let count = ref 0
  let button = document.querySelector("#counter-button")
  let display = document.querySelector("#counter")
  button.addEventListener("click", fun _ ->
    count.Value <- count.Value + 1
    display.textContent <- string count.Value
  )

let main () =
  let name = document.querySelector("#name")
  name.textContent <- "F#"
  printfn "Hello from F#!"
  counter ()
`}}})),gd,_d=e((()=>{gd={name:`fsharp-wasm`,aliases:[`f#-wasm`],title:window.deps.translateString(`templates.starter.fsharp-wasm`,`F# (Wasm) Starter`),thumbnail:`assets/templates/fsharp.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/fsharp.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.fsharp.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.fsharp.loaded;

    // get initial output
    const initialOutput = livecodes.fsharp.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.fsharp.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`fsharp-wasm`,content:`let title = "F#"
printfn "%s" title

let input = System.Console.ReadLine()
let count = int input + 1
printfn "%d" count
`}}})),Z,vd,yd,bd=e((()=>{z(),Z=ye+`build/packages/plinth/src/plinth/`,vd=ye+`build/dev/javascript/plinth/plinth/`,yd={name:`gleam`,title:window.deps.translateString(`templates.starter.gleam`,`Gleam Starter`),thumbnail:`assets/templates/gleam.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1 id="title">Hello, World!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/gleam.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>

`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`gleam`,content:`import gleam/int
import gleam/io
import gleam/result
import gleam/dynamic
import plinth/browser/document
import plinth/browser/element
import plinth/browser/event
// see docs for using custom modules:
// https://livecodes.io/docs/languages/gleam

pub fn main() {
  say_hello()
  counter()
}

fn say_hello() {
  let greeting = hello("Gleam")
  let assert Ok(title) = document.query_selector("#title")
  element.set_inner_html(title, greeting)
  io.println(cowsay(greeting))
}

fn counter() {
  document.add_event_listener("click", fn(ev) {
    let target = dynamic.unsafe_coerce(event.target(ev))
    case element.get_attribute(target, "id") {
        Ok("counter-button") -> increment()
        _ -> Nil
    }
  })
}

fn increment() {
  let assert Ok(el) = document.query_selector("#counter")
  let assert Ok(_) = el
  |> element.inner_text
  |> int.parse
  |> result.map(fn(n) { n + 1 })
  |> result.map(int.to_string)
  |> result.map(element.set_inner_html(el, _))
  Nil
}

// custom module
@external(javascript, "my_pkg/greet.js", "hello")
pub fn hello(str: String) -> String

// npm module
@external(javascript, "npm:cowsay2", "say")
pub fn cowsay(str: String) -> String
`},customSettings:{imports:{"my_pkg/greet.js":ye+`demo/greet.js`},gleam:{modules:{"plinth/browser/document":{srcUrl:Z+`browser/document.gleam`,compiledUrl:vd+`browser/document.mjs`},"plinth/browser/element":{srcUrl:Z+`browser/element.gleam`,compiledUrl:vd+`browser/element.mjs`},"plinth/browser/event":{srcUrl:Z+`browser/event.gleam`,compiledUrl:vd+`browser/event.mjs`}}}}}})),xd,Sd=e((()=>{xd={name:`go`,aliases:[`golang`],title:window.deps.translateString(`templates.starter.go`,`Go Starter`),thumbnail:`assets/templates/go.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/go.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 250px;
}
`},script:{language:`go`,content:`package main

import (
	"fmt"
	"syscall/js"
	"time"
)

func main() {
	title := querySelector("#title")
	title.Set("innerHTML", "Golang")

	registerCounter()

	// yes, you can use goroutines (check the console)
	go greet()
  fmt.Println("Hello!")
}

func querySelector(id string) js.Value {
	return js.Global().Get("document").Call("querySelector", id)
}

func registerCounter() {
	btn := querySelector("#counter-button")
	counter := querySelector("#counter")
	count := 0

	var cb js.Func
	cb = js.FuncOf(func(this js.Value, args []js.Value) interface{} {
		count += 1
		counter.Set("innerHTML", count)
		return nil
	})
	btn.Call("addEventListener", "click", cb)
}

func greet() {
	if hours, _, _ := time.Now().Clock(); hours < 12 {
		fmt.Println("Good morning")
	} else if hours < 18 {
		fmt.Println("Good afternoon")
	} else {
		fmt.Println("Good evening")
	}
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Cd,wd=e((()=>{Cd={name:`go-wasm`,aliases:[`golang-wasm`],title:window.deps.translateString(`templates.starter.go-wasm`,`Go (Wasm) Starter`),thumbnail:`assets/templates/go.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Go (Wasm)</h1>
  <img class="logo" alt="Go logo" src="{{ __livecodes_baseUrl__ }}assets/templates/go.svg" />

  <div class="demo-section">
    <h2>Interactive Counter</h2>
    <p>Current count: <span id="counter">0</span></p>
    <button id="increment-btn" disabled>Loading...</button>
  </div>

  <div class="demo-section">
    <h2>Stdin Input Demo</h2>
    <p>Enter your name:</p>
    <input type="text" id="name-input" placeholder="Your name" />
    <button id="greet-btn" disabled>Loading...</button>
    <p id="greeting"></p>
  </div>


</div>

<script>
  addEventListener('load', async () => {
    // Wait for Go WASM to load
    await livecodes.goWasm.loaded;

    const incrementBtn = document.querySelector("#increment-btn");
    const greetBtn = document.querySelector("#greet-btn");

    incrementBtn.disabled = false;
    incrementBtn.textContent = "Increment";
    greetBtn.disabled = false;
    greetBtn.textContent = "Greet";

    incrementBtn.onclick = async () => {
      const currentCount = document.querySelector("#counter").textContent;
      const {output, error} = await livecodes.goWasm.run(currentCount);
      if (error) {
        console.error('Error:', error);
      } else {
        document.querySelector("#counter").textContent = output;
      }
    };

    greetBtn.onclick = async () => {
      const name = document.querySelector("#name-input").value;
      if (!name.trim()) {
        alert('Please enter your name');
        return;
      }
      const {output, error} = await livecodes.goWasm.run(name);
      if (error) {
        console.error('Error:', error);
      } else {
        document.querySelector("#greeting").textContent = output;
      }
    };

  });
<\/script>
`},style:{language:`css`,content:`.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.logo {
  width: 150px;
  display: block;
  margin: 20px auto;
}

.demo-section {
  background: #f5f5f5;
  padding: 20px;
  margin: 20px 0;
  border-radius: 8px;
  border-left: 4px solid #00add8;
}

.demo-section h2 {
  margin-top: 0;
  color: #333;
}

button {
  background: #00add8;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  margin: 10px 5px;
}

button:hover:not(:disabled) {
  background: #0099c7;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

input[type="text"], input[type="number"] {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  margin: 5px;
  width: 200px;
}

#counter {
  font-weight: bold;
  color: #00add8;
  font-size: 24px;
}

#greeting, #result {
  font-weight: bold;
  color: #333;
  margin-top: 10px;
}
`},script:{language:`go-wasm`,content:`package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	// Read input from stdin
	scanner := bufio.NewScanner(os.Stdin)

	if scanner.Scan() {
		input := strings.TrimSpace(scanner.Text())

		if count, err := strconv.Atoi(input); err == nil {
			newCount := count + 1
			fmt.Println(newCount)
			return
		}

		fmt.Printf("Hello, %s!\\n", input)
	} else {
		fmt.Println("Hello from Go WebAssembly!")
	}
}
`}}})),Td,Ed=e((()=>{Td={name:`haskell`,aliases:[`hs`],title:window.deps.translateString(`templates.starter.haskell`,`Haskell Starter`),thumbnail:`assets/templates/haskell.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">Haskell</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/haskell.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.haskell.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.haskell.loaded;

    // get initial output
    update(livecodes.haskell.output);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error} = await livecodes.haskell.run(window.count);
      if (error) {
        console.error(error);
      }
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = String(output ?? '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 100px;
}
`},script:{language:`haskell`,content:`main :: IO ()
main = do
  putStrLn "Haskell"
  input <- getLine
  let count = case reads input of
        [(n, "")] -> n + 1
        _ -> 0
  print (count :: Int)
`}}})),Dd,Od=e((()=>{Dd={name:`haskell-wasm`,aliases:[`hs-wasm`],title:window.deps.translateString(`templates.starter.haskell-wasm`,`Haskell (Wasm) Starter`),thumbnail:`assets/templates/haskell.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">Haskell</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/haskell.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.haskellWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till the compiler is downloaded and the code has run
    await livecodes.haskellWasm.loaded;

    // get initial output
    update(livecodes.haskellWasm.output);

    button.onclick = async () => {
      button.disabled = true;
      // run again, passing the new input
      const { output, error } = await livecodes.haskellWasm.run(window.count);
      if (error) {
        console.error(error);
      }
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = String(output ?? '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 100px;
}
`},script:{language:`haskell-wasm`,content:`main :: IO ()
main = do
  putStrLn "Haskell"
  input <- getLine
  let count = case reads input of
        [(n, "")] -> n + 1
        _ -> 0
  print (count :: Int)
`}}})),kd,Ad=e((()=>{kd={name:`imba`,title:window.deps.translateString(`templates.starter.imba`,`Imba Starter`),thumbnail:`assets/templates/imba.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:``},script:{language:`imba`,content:`tag app-counter
	prop name = "Imba"
	prop count = 0

	css self
		text-align: center
		font: 1em sans-serif

	css .btn h:2em	w:10em	fs:1em

	<self>
		<h1> "Hello, {name}!"
		<img[h:100px] alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/imba.svg">
		<p> "You clicked {count} times."
		<button.btn @click=count++> "Click me"

imba.mount <app-counter>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),jd,Md=e((()=>{jd={name:`io`,title:window.deps.translateString(`templates.starter.io`,`Io Starter`),thumbnail:`assets/templates/io.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/io.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`io`,content:`"Hello from Io!" println

// The Io VM can call JavaScript and reach the page through the JS object.
JS document getElementById("name") set("innerText", "Io")

button := JS document getElementById("counter-button")
button set("innerText", "Click me")
button set("disabled", false)

count := 0
button addEventListener("click", block(
  count = count + 1
  JS document getElementById("counter") set("innerText", count)
  writeln("clicked ", count, " times")
))
`}}})),Nd,Pd=e((()=>{Nd={name:`janet-wasm`,aliases:[`janet`],title:window.deps.translateString(`templates.starter.janet-wasm`,`Janet (Wasm) Starter`),thumbnail:`assets/templates/janet.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>

  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/janet.png" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // The program reads standard input, so give it something to read on the first run.
  livecodes.janetWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      await livecodes.janetWasm.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    update(livecodes.janetWasm.output);

    button.onclick = async () => {
      button.disabled = true;
      const { output } = await livecodes.janetWasm.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`janet-wasm`,content:`# Read the counter from standard input; a blank or missing value counts as zero.
(def raw (string/trim (or (file/read stdin :all) "")))
(def n (or (scan-number raw) 0))
(print "Janet")
(print (inc n))
`}}})),Fd,Id=e((()=>{Fd={name:`java`,title:window.deps.translateString(`templates.starter.java`,`Java Starter`),thumbnail:`assets/templates/java.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/java.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>
<script>
  // set initial input
  livecodes.java.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.java.loaded;

    // get initial output
    const initialOutput = livecodes.java.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.java.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`java-wasm`,content:`import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {

  public static void main(String[] args) throws IOException {
    String title = "Java";
    System.out.println(title);

    BufferedReader reader = new BufferedReader(
      new InputStreamReader(System.in)
    );
    int count = Integer.parseInt(reader.readLine());
    count += 1;
    System.out.println(count);
  }
}
`}}})),Ld,Rd=e((()=>{Ld={name:`javascript`,aliases:[`js`],title:window.deps.translateString(`templates.starter.javascript`,`JavaScript Starter`),thumbnail:`assets/templates/javascript.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/javascript.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`javascript`,content:`const title = document.querySelector("#title");
const counter = document.querySelector("#counter");
const button = document.querySelector("#counter-button");

title.innerText = "JavaScript";
let count = 0;

button.addEventListener("click", () => {
  count++;
  counter.innerText = count;
});
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),zd,Bd=e((()=>{zd={name:`jest-react`,title:window.deps.translateString(`templates.starter.jest-react`,`Jest/React Starter`),thumbnail:`assets/templates/jest.svg`,activeEditor:`script`,autotest:!0,markup:{language:`html`,content:``},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
.info {
  color: #404040;
  font-size: 0.9em;
  margin: 2em;
}
`},script:{language:`jsx`,content:`import { useState } from "react";

export const increment = (count) => (count ?? 0) + 1;

function Counter(props) {
  const [count, setCount] = useState(0);
  return (
    <div className="container">
      <h1>Hello, {props.name}!</h1>
      <img className="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/jest.svg" />
      <p>You clicked {count} times.</p>
      <button onClick={() => setCount(increment(count))}>Click me</button>
      <p className="info">Run tests in the "Tests" panel below.</p>
    </div>
  );
}

export default function App() {
  return <Counter name="Jest with React" />;
}
`},tests:{language:`tsx`,content:`import { render, fireEvent, screen, cleanup } from "@testing-library/react";
import "@testing-library/jest-dom";
import { assert } from "chai";
import App, { increment } from "./script";

const renderComponent = () => {
  cleanup();
  render(<App />, {
    container: document.querySelector('#app')
  });
}

beforeEach(renderComponent);

afterAll(renderComponent);

describe("Increment", () => {
  test("should increment count", () => {
    expect(increment(3)).toBe(4);
  });

  test("should return 1 if no count was supplied", () => {
    assert.equal(increment(), 1);
  });
});

describe("Page", () => {
  test("Should display title", async () => {
    expect(screen.getByText("Hello", { exact: false })).toHaveTextContent(
      "Hello, Jest with React!"
    );
  });

  test("Should display logo", async () => {
    expect(document.querySelector('.logo').src).toContain('jest.svg');
  });

  test("Should increment counter on button click", async () => {
    await fireEvent.click(screen.getByText("Click me"));
    await fireEvent.click(screen.getByText("Click me"));
    await fireEvent.click(screen.getByText("Click me"));
    expect(screen.getByText("You clicked", { exact: false })).toHaveTextContent(
      "You clicked 3 times."
    );
  });
});
`},tools:{enabled:`all`,active:`tests`,status:`open`}}})),Vd,Hd=e((()=>{Vd={name:`jest`,title:window.deps.translateString(`templates.starter.jest`,`Jest Starter`),thumbnail:`assets/templates/jest.svg`,autotest:!0,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/jest.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
  <p class="info">Run tests in the "Tests" panel below.</p>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
.info {
  color: #404040;
  font-size: 0.9em;
  margin: 2em;
}
`},script:{language:`javascript`,content:`export class Counter {
  count;
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count += 1;
  }
  getValue() {
    return this.count;
  }
}

const title = document.querySelector("#title");
const count = document.querySelector("#counter");
const button = document.querySelector("#counter-button");

title.innerText = "Jest";
const counter = new Counter();
button.addEventListener(
  "click",
  () => {
    counter.increment();
    count.innerText = counter.getValue();
  },
  false
);
`},tests:{language:`tsx`,content:`import { fireEvent, screen } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { assert } from "chai";
import { Counter } from "./script";

describe("Counter Class", () => {
  test("Should initialize count with zero", () => {
    const counter = new Counter();
    expect(counter.getValue()).toBe(0);
  });

  test("Should increment", () => {
    const counter = new Counter();
    counter.increment();
    counter.increment();
    counter.increment();
    assert.equal(counter.getValue(), 3);
  });})

describe("Page", () => {
  test("Should display title", async () => {
    expect(screen.getByText("Hello", { exact: false })).toHaveTextContent(
      "Hello, Jest!"
    );
  });

  test("Should display logo", async () => {
    expect(document.querySelector('.logo').src).toContain('jest.svg');
  });

  test("Should increment counter on button click", async () => {
    fireEvent.click(screen.getByText("Click me"));
    fireEvent.click(screen.getByText("Click me"));
    fireEvent.click(screen.getByText("Click me"));
    expect(screen.getByText("You clicked", { exact: false })).toHaveTextContent(
      "You clicked 3 times."
    );
  });
});
`},tools:{enabled:`all`,active:`tests`,status:`open`}}})),Ud,Wd=e((()=>{Ud={name:`jquery`,title:window.deps.translateString(`templates.starter.jquery`,`jQuery Starter`),thumbnail:`assets/templates/jquery.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/jquery.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 300px;
}
`},script:{language:`javascript`,content:`import $ from "jquery";

$("#title").text('jQuery');

let count = 0;
$("#counter-button").click(() => {
  count += 1;
  $("#counter").text(count);
});
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Gd,Kd=e((()=>{Gd={name:`julia`,title:window.deps.translateString(`templates.starter.julia`,`Julia Starter`),thumbnail:`assets/templates/julia.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/julia.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.julia.input = "";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.julia.loaded;

    // get initial output
    const initialOutput = livecodes.julia.output;
    update(initialOutput);

    button.innerText = "Click me";
    button.disabled = false;
    button.onclick = async () => {
      // run with new input
      const output = await livecodes.julia.run(window.count);
      update(output);
    };

    function parseOutput(output) {
      return output.replace(/"/g, '').split('\\n');
    }

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = parseOutput(output);

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`julia`,content:`function increment(x)
    if x == ""
        return 0
    else
        num = parse(Int, x)
        num + 1
    end
end

function getTitle()
    "Julia"
end

function formatOutput(args...)
    join(map(x -> string(x), args), "\\n")
end

formatOutput(getTitle(), increment(livecodesInput))
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),qd,Jd=e((()=>{qd={name:`knockout`,title:window.deps.translateString(`templates.starter.knockout`,`Knockout Starter`),thumbnail:`assets/templates/knockout.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span data-bind="text: title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/knockout.svg" />
  <p>You clicked <span data-bind="text: numberOfClicks">0</span> times.</p>
  <button data-bind="click: registerClick">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 250px;
}
`},script:{language:`javascript`,content:`import ko from "knockout";

class ClickCounterViewModel {
  constructor() {
    this.title = 'Knockout';
    this.numberOfClicks = ko.observable(0);

    this.registerClick = function () {
      this.numberOfClicks(this.numberOfClicks() + 1);
    };
  }
}

ko.applyBindings(new ClickCounterViewModel());
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Yd,Xd=e((()=>{Yd={name:`kotlin`,title:window.deps.translateString(`templates.starter.kotlin`,`Kotlin Starter`),thumbnail:`assets/templates/kotlin.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/kotlin.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`kotlin`,content:`import kotlinx.browser.document

fun main() {
    var count = 0

    fun render() {
        document.getElementById("name")?.textContent = "Kotlin"
        document.getElementById("counter")?.textContent = count.toString()
    }

    document.getElementById("counter-button")?.addEventListener("click", {
        count += 1
        render()
    })
    render()

    println("Hello from Kotlin!")
}
`}}})),Zd,Qd=e((()=>{Zd={name:`latex`,aliases:[`tex`],title:window.deps.translateString(`templates.starter.latex`,`LaTeX Starter`),thumbnail:`assets/templates/latex.svg`,activeEditor:`markup`,markup:{language:`latex`,content:String.raw`
\documentclass{article}
\usepackage{hyperref}

\title{\LaTeX{} in LiveCodes}
\author{LiveCodes}
\date{\today}

\begin{document}

\maketitle

\begin{abstract}
\LaTeX{} documents are written in the markup editor and compiled to HTML in the browser using
\href{https://github.com/michael-brade/LaTeX.js}{\LaTeX{}.js}. Changes are previewed live as
you type.
\end{abstract}

\section{Getting started}
\label{sec:start}

Use \textbf{bold text}, \emph{italic text}, and \texttt{monospace text}. Sections, lists,
cross-references, and math are all supported.

\subsection{Lists}

\begin{itemize}
  \item Markup, sections, and cross-references
  \item Lists, links, and verbatim text
  \item Inline and displayed math
\end{itemize}

\begin{enumerate}
  \item Write \LaTeX{} in the markup editor.
  \item Preview the compiled document in the result page.
  \item Share or export your work.
\end{enumerate}

\section{Mathematics}

Inline math like $E = mc^2$ and displayed equations are typeset with KaTeX:

\[
  \int_{-\infty}^{\infty} e^{-x^2} \, dx = \sqrt{\pi}
\]

\[
  \sum_{i=1}^{n} i = \frac{n(n+1)}{2}
\]

\section{Text formatting}

Use \textbf{bold text} for emphasis, \emph{italic text} for definitions, and \texttt{monospace text}
for identifiers. See Section \ref{sec:start} for the overview.

\section{Links}

See the \href{https://www.latex-project.org/}{\LaTeX{} project website} and the
\href{https://livecodes.io/docs/languages/latex}{LiveCodes documentation}.

\end{document}
`.trimStart()},style:{language:`css`,content:``},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),$d,ef=e((()=>{$d={name:`lit`,title:window.deps.translateString(`templates.starter.lit`,`Lit Starter`),thumbnail:`assets/templates/lit.svg`,activeEditor:`script`,markup:{language:`html`,content:`<my-counter name="Lit"></my-counter>
`},style:{language:`css`,content:``},script:{language:`typescript`,content:`import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import { SignalWatcher, signal } from "@lit-labs/preact-signals";

@customElement("my-counter")
export class SignalExample extends SignalWatcher(LitElement) {
  @property()
  name = "World";

  count = signal(0);

  private _onClick() {
    this.count.value = this.count.value + 1;
  }

  render() {
    return html\`
      <h1>Hello, \${this.name}!</h1>
      <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/lit.svg" />
      <p>You clicked \${this.count.value} times.</p>
      <button @click=\${this._onClick}>Click me</button>
    \`;
  }

  static styles = css\`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    :host, button {
      font: 1em sans-serif;
    }
    .logo {
      width: 150px;
    }
  \`;
}
`},customSettings:{typescript:{experimentalDecorators:!0,useDefineForClassFields:!1}}}})),tf,nf=e((()=>{tf={name:`livescript`,aliases:[`ls`],title:window.deps.translateString(`templates.starter.livescript`,`LiveScript Starter`),thumbnail:`assets/templates/livescript.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/livescript.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`livescript`,content:`{ capitalize, join, map, words } = require 'prelude-ls'

title = 'live script'
|> words
|> map capitalize
|> join ''

(document.getElementById \\title).innerText = title

increment = (count) -> -> count += 1
counter = increment 0

counter-element = document.getElementById \\counter
button = document.getElementById \\counter-button

button.addEventListener \\click,
  -> counter-element.innerText = counter!
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),rf,af=e((()=>{rf={name:`lua`,title:window.deps.translateString(`templates.starter.lua`,`Lua Starter`),thumbnail:`assets/templates/lua.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/lua.svg" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`lua`,content:`js = require "js"
window = js.global
document = window.document

document:getElementById("title").innerHTML = "Lua"

Counter = {count = 0}
function Counter:new (o)
  o = o or {}
  setmetatable(o, self)
  self.__index = self
  return o
end
function Counter:increment ()
  self.count = self.count + 1
end
function Counter:show ()
  local counter_el = document:getElementById("counter")
  counter_el.innerHTML = ("You clicked %d times."):format(self.count)
end

counter = Counter:new(nil)
button = document:querySelector("#counter-button")
button:addEventListener("click", function()
  counter:increment()
  counter:show()
end)

-- check console
time = os.date("*t").hour
if time < 12 then
  print ("Good morning")
elseif time >= 12 and time < 18 then
  print ("Good afternoon")
else
  print ("Good evening")
end
`}}})),of,sf=e((()=>{of={name:`lua-wasm`,title:window.deps.translateString(`templates.starter.lua-wasm`,`Lua (Wasm) Starter`),thumbnail:`assets/templates/lua.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/lua.svg" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`lua-wasm`,content:`document = window.document
document:getElementById("title").innerHTML = "Lua"

Counter = {count = 0}
function Counter:new (o)
  o = o or {}
  setmetatable(o, self)
  self.__index = self
  return o
end
function Counter:increment ()
  self.count = self.count + 1
end
function Counter:show ()
  local counter_el = document:getElementById("counter")
  counter_el.innerHTML = ("You clicked %d times."):format(self.count)
end

counter = Counter:new(nil)
button = document:querySelector("#counter-button")
button:addEventListener("click", function()
  counter:increment()
  counter:show()
end)

-- check console
time = os.date("*t").hour
if time < 12 then
  print ("Good morning")
elseif time >= 12 and time < 18 then
  print ("Good afternoon")
else
  print ("Good evening")
end
`}}})),cf,lf=e((()=>{cf={name:`malina`,title:window.deps.translateString(`templates.starter.malina`,`Malina.js Starter`),thumbnail:`assets/templates/malina.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:``},script:{language:`malina`,content:`<script>
  let title = "Malina.js";
  let counter = 0;
  function increment() {
    counter += 1;
  }
<\/script>

<style>
  .container,
  .container button {
    text-align: center;
    font: 1em sans-serif;
  }
  .logo {
    width: 150px;
  }
</style>

<div class="container">
  <h1>Hello, {title}!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/malina.svg" />
  <p>You clicked {counter} times.</p>
  <button @click={increment}>Click me</button>
</div>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),uf,df=e((()=>{uf={name:`markdown`,aliases:[`md`],title:window.deps.translateString(`templates.starter.markdown`,`Markdown Starter`),thumbnail:`assets/templates/markdown.svg`,activeEditor:`markup`,markup:{language:`markdown`,content:`# Project Title

One Paragraph of project description goes here

## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. See deployment for notes on how to deploy the project on a live system.

### Installation

Make sure you have \`python 3.10+\` and \`pip\` installed. Then run:

\`\`\`bash
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
\`\`\`

Start the development server on \`localhost:8000\`:

\`\`\`bash
python manage.py runserver
\`\`\`

### Usage

Give an example of getting some data out of the system or using it for a little demo

\`\`\`python
from project_name import Client

client = Client(api_key="your-api-key")
resources = client.resources.list(limit=10)

for resource in resources:
    print(f"{resource.id}: {resource.name}")
\`\`\`

You can also use the \`--verbose\` flag for detailed output:

\`\`\`bash
python main.py --verbose
\`\`\`

### Frontend Integration

The API returns \`JSON\` responses that can be consumed by any frontend:

\`\`\`js
const res = await fetch('http://localhost:8000/api/resources');
const data = await res.json();
console.log(data);
\`\`\`

## Overview

A high-level look at how the system fits together. The \`Core API\` handles all business logic.

\`\`\`mermaid
graph TD
    A[Client] -->|Request| B[API Gateway]
    B --> C[Auth Service]
    B --> D[Core API]
    D --> E[(Database)]
    D --> F[(Cache)]
\`\`\`

## Running the tests

Run the full test suite with \`pytest\`:

\`\`\`bash
pytest --cov=project_name tests/
\`\`\`

### End to end tests

These tests verify the full request lifecycle from \`Client\` to \`Database\` and back.

\`\`\`python
def test_create_resource(client):
    response = client.post("/api/resources", json={"name": "Test"})
    assert response.status_code == 201
    assert response.json()["name"] == "Test"
\`\`\`

### Coding style tests

We use \`flake8\` and \`black\` to enforce consistent code style:

\`\`\`bash
flake8 project_name/
black --check project_name/
\`\`\`

## Deployment

Make sure \`Docker\` is installed, then build and run:

\`\`\`bash
docker build -t project-name .
docker run -p 8000:8000 --env-file .env project-name
\`\`\`

## Built With

* [Django](https://www.djangoproject.com/) - The web framework used
* [pip](https://pip.pypa.io/) - Dependency Management

## Contributing

Please read [CONTRIBUTING.md](https://gist.github.com/PurpleBooth/b24679402957c63ec426) for details on our code of conduct, and the process for submitting pull requests to us.

## Versioning

We use [SemVer](http://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/your/project/tags).

## Authors

* **Your Name** - *Initial work* - [YourGitHub](https://github.com/your-username)

See also the list of [contributors](https://github.com/your/project/contributors) who participated in this project.

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details

## Acknowledgments

* Give credit to anyone whose code was used
* Inspiration
* etc
`},style:{language:`css`,content:`@import "github-markdown-css";

body {
  border: 1px solid #e1e4e8;
  border-radius: 4px;
  padding: 20px;
  margin: 20px !important;
}
`},script:{language:`javascript`,content:`document.body.classList.add('markdown-body');
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),ff,pf=e((()=>{ff={name:`mdx`,title:window.deps.translateString(`templates.starter.mdx`,`MDX Starter`),thumbnail:`assets/templates/mdx.svg`,activeEditor:`markup`,markup:{language:`mdx`,content:`import { Greeting, Counter } from './script';

<Greeting name="MDX" />

![MDX Logo]({{ __livecodes_baseUrl__ }}assets/templates/mdx.svg)

<Counter />
`},style:{language:`css`,content:`body,
body button {
  text-align: center;
  font: 1em sans-serif;
}
img {
  width: 150px;
}
`},script:{language:`jsx`,content:`import { useState } from "react";

export const Greeting = (props) => <h1>Hello, {props.name || "World"}!</h1>;

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>You clicked {count} times.</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
`}}})),mf,hf=e((()=>{mf={name:`minizinc`,aliases:[`mzn`],title:window.deps.translateString(`templates.starter.minizinc`,`MiniZinc Starter`),thumbnail:`assets/templates/minizinc.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/minizinc.png" title="MiniZinc" />
  <button id="button" onclick="run()">Run</button>
  <div class="solver">
    <label for="solver" class="label">Solver:</label>
    <select id="solvers" hidden></select>
  </div>
  <label for="data" class="label">Data:</label>
  <textarea id="data">flour = 8000;
banana = 11;
sugar = 3000;
butter = 1500;
cocoa = 500;
</textarea>
  <div class="label">Output:</div>
  <pre id="output"></pre>
</div>

<script>
  const btn = document.getElementById('button');
  const menu = document.getElementById('solvers');
  const data = document.getElementById('data');
  const output = document.getElementById('output');

  const defaultSolver = 'Gecode';
  livecodes.minizinc.getSolvers().then((solvers) => {
    solvers.forEach((solver) => {
      const option = document.createElement('option');
      option.innerText = solver.name;
      if (solver.name === defaultSolver) {
        option.selected = true;
      }
      menu.append(option);
    })
    menu.hidden = false;
  });

  async function run() {

    btn.disabled = true;
    btn.innerText = 'Running...';
    output.innerHTML = 'Loading...';
    output.classList.remove('error');

    const config = {
      jsonOutput: false,
      options: { solver: menu.value || defaultSolver },
    };

    const result = await livecodes.minizinc.run({ dzn: data.value, config });

    if (result.status === 'ERROR') {
      output.classList.add('error');
      output.innerHTML = result.errors.map((err) => err.message).join('<br>');
    } else {
      output.innerHTML =
        result.solution?.output?.default ??
        result.solution?.output?.dzn ??
        JSON.stringify(
          result.solution?.output?.json ?? result.solution?.output ?? '',
          null,
          2,
        );
    }

    btn.disabled = false;
    btn.innerText = 'Run';
  }

  run();
<\/script>
`},style:{language:`css`,content:`* {
  box-sizing: border-box;
}

.container {
  text-align: center;
  font: 1em sans-serif;
  max-width: 900px;
  margin: 1em auto;
  padding: 0 2em;
}

.logo {
  width: 100px;
}

.label {
  display: block;
  text-align: left;
  margin: 0.5em 0;
  font-weight: bold;
}

#button {
  display: block;
  margin: 1em auto;
  width: 10em;
  height: 2em;
  background-color: #1491EB;
  border: 0;
  border-radius: 3px;
  color: #fff;
  font-size: 1em;
  cursor: pointer;
}

#button:hover {
  background-color: #1180cf;
}

#button:disabled {
  background-color: #6a9bbe;
}

.solver {
  display: flex;
  gap: 1em;
}

#data {
  height: 9em;
  resize: vertical;
}

#data, #output {
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 4px;
  color: #3d3d3d;
  margin: 1em auto;
  padding: 0.8em;
  text-align: left;
  width: 100%;
}

#output.error {
  color: red;
}
`},script:{language:`minizinc`,content:String.raw`
% from https://docs.minizinc.dev/en/stable/part_2_tutorial.html
% Baking cakes for the school fete (with data file)

int: flour;  % no. grams of flour available
int: banana;  % no. of bananas available
int: sugar;  % no. grams of sugar available
int: butter;  % no. grams of butter available
int: cocoa;  % no. grams of cocoa available

constraint assert(flour >= 0,
  "Invalid datafile: " ++ "Amount of flour should be non-negative");
constraint assert(banana >= 0,
  "Invalid datafile: " ++ "Amount of banana should be non-negative");
constraint assert(sugar >= 0,
  "Invalid datafile: " ++ "Amount of sugar should be non-negative");
constraint assert(butter >= 0,
  "Invalid datafile: " ++ "Amount of butter should be non-negative");
constraint assert(cocoa >= 0,
  "Invalid datafile: " ++ "Amount of cocoa should be non-negative");

var 0..100: b;  % no. of banana cakes
var 0..100: c;  % no. of chocolate cakes

% flour
constraint 250 * b + 200 * c <= flour;
% bananas
constraint 2 * b <= banana;
% sugar
constraint 75 * b + 150 * c <= sugar;
% butter
constraint 100 * b + 150 * c <= butter;
% cocoa
constraint 75 * c <= cocoa;

% maximize our profit
solve maximize 400 * b + 450 * c;

output [
  "no. of banana cakes = \(b)\n",
  "no. of chocolate cakes = \(c)\n"];
`.trimStart()}}})),gf,_f=e((()=>{gf={name:`nim`,title:window.deps.translateString(`templates.starter.nim`,`Nim Starter`),thumbnail:`assets/templates/nim.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/nim.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`nim`,content:`import dom

var count = 0

proc render() =
  document.getElementById("name").innerText = "Nim"
  document.getElementById("counter").innerText = $count

proc onClick(event: Event) =
  inc count
  render()

document.getElementById("counter-button").addEventListener("click", onClick)
render()
`}}})),vf,yf=e((()=>{vf={name:`nim-wasm`,title:window.deps.translateString(`templates.starter.nim-wasm`,`Nim (Wasm) Starter`),thumbnail:`assets/templates/nim.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/nim.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // The compiled program reads standard input, so give it something to read on the first run.
  livecodes.nimWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      await livecodes.nimWasm.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    update(livecodes.nimWasm.output);

    button.onclick = async () => {
      button.disabled = true;
      const { output } = await livecodes.nimWasm.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`nim-wasm`,content:`import std/strutils

echo "Nim"
let count = stdin.readLine().parseInt()
echo count + 1
`}}})),bf,xf=e((()=>{bf={name:`ocaml-js`,title:window.deps.translateString(`templates.starter.ocaml-js`,`OCaml (JS) Starter`),thumbnail:`assets/templates/ocaml.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/ocaml.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`ocaml-js`,content:`open Js_of_ocaml

let () =
  let select id =
    Js.Unsafe.meth_call Dom_html.document "querySelector"
      [| Js.Unsafe.inject (Js.string ("#" ^ id)) |]
  in
  let title = select "title" in
  let counter = select "counter" in
  let button = select "counter-button" in

  Js.Unsafe.set title "innerText" (Js.string "OCaml");
  let count = ref 0 in

  ignore
    (Js.Unsafe.meth_call button "addEventListener"
       [|
         Js.Unsafe.inject (Js.string "click");
         Js.Unsafe.inject
           (Js.wrap_callback (fun _ ->
                incr count;
                Js.Unsafe.set counter "innerText"
                  (Js.string (string_of_int !count))));
       |])
`}}})),Sf,Cf=e((()=>{Sf={name:`ocaml`,title:window.deps.translateString(`templates.starter.ocaml`,`Ocaml Starter`),thumbnail:`assets/templates/ocaml.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">Loading...</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 250px;
}
`},script:{language:`ocaml`,content:`module App =
  struct
    let make ~name  =
      let title = "Hello, " ^ name ^ "!" in

      let (count,setCount) = React.useState ((fun _ -> 0) [@bs]) in

      let times =
        match count with
        | 1 -> "once"
        | 2 -> "twice"
        | n -> (string_of_int n) ^ " times" in

      ((div ~className: "container"
          ~children:[((h1 ~children: [React.string title] ()) [@JSX]);
                    ((img ~className: "logo"
                        ~alt: "logo"
                        ~src: "{{ __livecodes_baseUrl__ }}assets/templates/ocaml.svg"
                        ~children:[] ()) [@JSX]);
                    ((p
                        ~children:[React.string ("You clicked "
                                                ^ times)] ()) [@JSX]);
                    ((button
                        ~onClick:((fun _ -> setCount ((fun _ -> count + 1) [@bs])) [@bs])
                        ~children:[React.string "Click me"] ())
                    [@JSX])] ()) [@JSX]) [@@react.component]
  end

let _ =
  match ReactDOM.querySelector "#app" with
  | ((Some (app)) [@explicit_arity]) ->
      ReactDOM.render
        ((App.createElement
            ~name: "OCaml"
            ~children:[] ()) [@JSX]) app
  | None  -> ()

let _ = print_endline "Hello, OCaml!"
`},customSettings:{imports:{react:`https://esm.sh/react@18.3.1`,"react/":`https://esm.sh/react@18.3.1/`,"react-dom":`https://esm.sh/react-dom@18.3.1`}}}})),wf,Tf=e((()=>{wf={name:`odin-wasm`,aliases:[`odin`],title:window.deps.translateString(`templates.starter.odin-wasm`,`Odin Starter`),thumbnail:`assets/templates/odin.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/odin.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.odinWasm.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.odinWasm.loaded;

    // get initial output
    const initialOutput = livecodes.odinWasm.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.odinWasm.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`odin`,content:`package main

import "core:bufio"
import "core:fmt"
import "core:os"
import "core:strconv"
import "core:strings"

main :: proc() {
	reader: bufio.Reader
	bufio.reader_init(&reader, os.to_reader(os.stdin))
	defer bufio.reader_destroy(&reader)

	fmt.println("Odin")

	count := -1
	for {
		line, err := bufio.reader_read_string(&reader, '\\n')
		// The last line may have no trailing newline, and that comes back as an
		// error together with the data — read the data first, then stop.
		if len(line) == 0 {
			break
		}
		if value, ok := strconv.parse_int(strings.trim_space(line)); ok {
			count = value
		}
		if err != nil {
			break
		}
	}
	fmt.println(count + 1)
}
`}}})),Ef,Df=e((()=>{Ef={name:`pascal`,title:window.deps.translateString(`templates.starter.pascal`,`Pascal Starter`),thumbnail:`assets/templates/pascal.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/pascal.png" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`pascal`,content:`program app;

uses
  web, sysutils;

var
  Count: Integer = 0;

function HandleClick(Event: TJSEvent): boolean;
var
  Counter: TJSElement;
begin
  Count := Count + 1;
  Counter := document.getElementById('counter');
  if (Counter <> nil) then
    Counter.innerHTML := 'You clicked ' + IntToStr(Count) + ' times.';
end;

var
  Title: TJSElement;
  Button: TJSElement;
begin
  Writeln('Hello from Pascal!');

  Title := document.getElementById('title');
  if (Title <> nil) then
    Title.innerHTML := 'Pascal';

  Button := document.getElementById('counter-button');
  if (Button <> nil) then
    Button.addEventListener('click', @HandleClick);
end.
`}}})),Of,kf=e((()=>{Of={name:`perl`,aliases:[`pl`],title:window.deps.translateString(`templates.starter.perl`,`Perl Starter`),thumbnail:`assets/templates/perl.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/perl.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`perl`,content:`use strict;

my $title = 'Perl';
JS::inline('document.getElementById("title").innerHTML') = $title;

{
package Counter;
  sub new {
    my $class = shift;
    my $self = {count => 0};
    return bless $self, $class;
  }
  sub count {
    my $self = shift;
    return $self->{count};
  }
  sub increment {
    my $self = shift;
    $self->{count}++;
  }
}

my $counter = Counter->new;

sub onClick {
    $counter->increment;
    JS::inline('document.getElementById("counter").innerHTML') =
    $counter->count;
}

JS::inline('document.getElementById("counter-button").onclick') = \\&onClick;

# check console
my ($sec,$min,$hour) = localtime(time);
if ($hour < 12) {
  print "Good morning";
} elsif ($hour >= 12 && $hour < 18) {
  print "Good afternoon";
} else {
  print "Good evening";
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Af,jf=e((()=>{Af={name:`phaser`,title:window.deps.translateString(`templates.starter.phaser`,`Phaser Starter`),thumbnail:`assets/templates/phaser.png`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">
  <div id="game-container"></div>
</div>
`},style:{language:`css`,content:`body {
  margin: 0;
  padding: 0;
  color: rgba(255, 255, 255, 0.87);
  background-color: #000000;
}

#app {
  width: 100%;
  height: 100vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}
`},script:{language:`javascript`,content:`// based on https://github.com/phaserjs/template-vite
// and https://phaser.io/sandbox/XyqPcjNr

import Phaser from "phaser";

// learn about adding assets in livecodes
// https://livecodes.io/docs/features/assets

class Boot extends Phaser.Scene {
  constructor() {
    super("Boot");
  }

  preload() {
    //  The Boot Scene is typically used to load in any assets you require for your Preloader, such as a game logo or background.
    //  The smaller the file size of the assets, the better, as the Boot Scene itself has no preloader.
    this.load.image("background", "https://cdn.jsdelivr.net/gh/phaserjs/template-vite@main/public/assets/bg.png");
  }

  create() {
    this.scene.start("Preloader");
  }
}

class Preloader extends Phaser.Scene {
  constructor() {
    super("Preloader");
  }

  init() {
    //  We loaded this image in our Boot Scene, so we can display it here
    this.add.image(512, 384, "background");

    //  A simple progress bar. This is the outline of the bar.
    this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

    //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
    const bar = this.add.rectangle(512 - 230, 384, 4, 28, 0xffffff);

    //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
    this.load.on("progress", (progress) => {
      //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
      bar.width = 4 + 460 * progress;
    });
  }

  preload() {
    //  Load the assets for the game - Replace with your own assets
    this.load.setBaseURL("https://labs.phaser.io");

    this.load.image("sky", "assets/skies/space3.png");
    this.load.image("logo", "assets/sprites/phaser3-logo.png");
    this.load.image("red", "assets/particles/red.png");
  }

  create() {
    //  When all the assets have loaded, it's often worth creating global objects here that the rest of the game can use.
    //  For example, you can define global animations here, so we can use them in other scenes.

    //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
    this.scene.start("MainMenu");
  }
}

class MainMenu extends Phaser.Scene {
  constructor() {
    super("MainMenu");
  }

  create() {
    this.add.image(512, 384, "background");

    this.add.image(512, 300, "logo");

    this.add
      .text(512, 460, "Main Menu", {
        fontFamily: "Arial Black",
        fontSize: 38,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    this.input.once("pointerdown", () => {
      this.scene.start("Game");
    });
  }
}

class Game extends Phaser.Scene {
  constructor() {
    super("Game");
  }

  create() {
    const sky = this.add.image(512, 384, "sky");
    sky.setScale(1.3);

    const particles = this.add.particles(0, 0, "red", {
      speed: 100,
      scale: { start: 1, end: 0 },
      blendMode: "ADD",
    });

    const logo = this.physics.add.image(400, 100, "logo");

    logo.setVelocity(100, 200);
    logo.setBounce(1, 1);
    logo.setCollideWorldBounds(true);

    particles.startFollow(logo);

    this.input.once("pointerdown", () => {
      this.scene.start("GameOver");
    });
  }
}

class GameOver extends Phaser.Scene {
  constructor() {
    super("GameOver");
  }

  create() {
    this.cameras.main.setBackgroundColor(0xff0000);

    this.add.image(512, 384, "background").setAlpha(0.5);

    this.add
      .text(512, 384, "Game Over", {
        fontFamily: "Arial Black",
        fontSize: 64,
        color: "#ffffff",
        stroke: "#000000",
        strokeThickness: 8,
        align: "center",
      })
      .setOrigin(0.5);

    this.input.once("pointerdown", () => {
      this.scene.start("MainMenu");
    });
  }
}

//  Find out more information about the Game Config at:
//  https://newdocs.phaser.io/docs/3.70.0/Phaser.Types.Core.GameConfig
/**
 * @type {Phaser.Types.Core.GameConfig}
 */
const config = {
  type: Phaser.AUTO,
  width: 1024,
  height: 768,
  parent: "game-container",
  backgroundColor: "#028af8",
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
    physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 200 },
    },
  },
  scene: [Boot, Preloader, MainMenu, Game, GameOver],
  autoFocus: false,
};

export default new Phaser.Game(config);
`}}})),Mf,Nf=e((()=>{Mf={name:`php`,title:window.deps.translateString(`templates.starter.php`,`PHP Starter`),thumbnail:`assets/templates/php.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">world</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/php.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`php`,content:`<?php
$title = 'PHP';
$document->getElementById('title')->innerText = $title;

$count = 0;

$document
  ->getElementById('counter-button')
  ->addEventListener('click', function () use (&$count, $document) {
    $count += 1;
    $document->getElementById('counter')->innerText = $count;
    echo "count: $count";
  });
`}}})),Pf,Ff=e((()=>{Pf={name:`php-wasm`,title:window.deps.translateString(`templates.starter.php-wasm`,`PHP (Wasm) Starter`),thumbnail:`assets/templates/php.svg`,activeEditor:`script`,markup:{language:`html`,content:`<p>
  <h1>Hello, <span id="title">world</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/php.svg" />
</p>
`},style:{language:`css`,content:`body {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`php-wasm`,content:`<?php
$title = "PHP";
vrzno_eval('document.getElementById("title").innerText = "' . $title . '"');

$time = date("H");
if ($time < 12) {
  $greeting = "Good morning!";
} elseif ($time < 17) {
  $greeting = "Good afternoon!";
} elseif ($time < 20) {
  $greeting = "Good evening!";
} else {
  $greeting = "Good night!";
}

$date = date("l jS \\of F, Y");

echo $greeting . "<br>Today is:<br>" . $date;
`}}})),If,Lf=e((()=>{If={name:`postgresql`,aliases:[`pg`,`postgres`,`pgsql`],title:window.deps.translateString(`templates.starter.postgresql`,`PostgreSQL Starter`),thumbnail:`assets/templates/postgresql.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="output">
  <details open>
    <summary>Tables</summary>
    <div id="tables"></div>
  </details>
  <details open>
    <summary>Result</summary>
    <pre><code id="result"></code></pre>
  </details>
  <details open>
    <summary>Result as objects</summary>
    <pre><code id="obj-result"></code></pre>
  </details>
</div>

<script>
  livecodes.sql.render('#tables');

  livecodes.sql.getResult().then((result) => {
    console.log(result)
    document.querySelector('#result').innerHTML =  JSON.stringify(result, null, 2);
  }).catch(console.error);


  livecodes.sql.getResultAsObjects().then((results) => {
    results.forEach(console.table);
    document.querySelector('#obj-result').innerHTML = JSON.stringify(results, null, 2);
  }).catch(console.error);
<\/script>
`},style:{language:`css`,content:`#output {
  color: #3d3d3d;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

#output summary {
  cursor: pointer;
}

#output table {
  border: 1px solid #ddd;
  border-collapse: separate;
  border-radius: 4px;
  border-spacing: 0;
  font-size: 0.9em;
  margin: 1em;
  width: 95%;
}

#output th,
#output td {
  padding: 0.5em;
}

#output tr:nth-child(odd) {
  background-color: #f2f2f2;
}

#output pre {
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  display: inline-block;
  margin: 1em;
  min-width: 95%;
  padding: 1em;
}
`},script:{language:`postgresql`,content:`-- based on https://stackoverflow.com/q/7745609

CREATE TABLE IF NOT EXISTS quotes (
  id int NOT NULL,
  rev int NOT NULL,
  quote varchar(200) NOT NULL,
  PRIMARY KEY (id, rev)
);

INSERT INTO quotes (id, rev, quote) VALUES
  ('1', '1', 'Simplicity is the ultimate sophistication. – Leonardo da Vinci'),
  ('2', '1', 'Change the world by being yourself. – Amy Poehler'),
  ('1', '2', 'Every moment is a fresh beginning. – T.S Eliot'),
  ('1', '3', 'Whatever you do, do it well. – Walt Disney');

SELECT a.id, a.rev, a.quote
FROM quotes a
INNER JOIN (
    SELECT id, MAX(rev) rev
    FROM quotes
    GROUP BY id
) b ON a.id = b.id AND a.rev = b.rev;

SELECT a.*
FROM quotes a
LEFT OUTER JOIN quotes b
    ON a.id = b.id AND a.rev < b.rev
WHERE b.id IS NULL;

SELECT a.id, a.rev, a.quote
  FROM (SELECT id, rev, quote,
               ROW_NUMBER() OVER (PARTITION BY id ORDER BY rev DESC) rank
          FROM quotes) a
  WHERE a.rank = 1;
`}}})),Rf,zf=e((()=>{Rf={name:`preact`,title:window.deps.translateString(`templates.starter.preact`,`Preact Starter`),thumbnail:`assets/templates/preact.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app"></div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`jsx`,content:`/** @jsx h */
import { h, render } from 'preact';
import { useSignal } from "@preact/signals";

function App(props) {
  const count = useSignal(0);
  return (
    <div class="container">
      <h1>Hello, {props.name}!</h1>
      <img className="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/preact.svg" />
      <p>You clicked {count} times.</p>
      <button onClick={() => count.value++}>Click me</button>
    </div>
  );
}

render(<App name="Preact" />, document.body);
`}}})),Bf,Vf=e((()=>{Bf={name:`prolog`,title:window.deps.translateString(`templates.starter.prolog`,`Prolog Starter`),thumbnail:`assets/templates/tau-prolog.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/tau-prolog.svg" title="Tau Prolog" />
	<form id="query-form" onsubmit="runQuery(); return false;">
		<input type="text" id="query" value="father(X, jack)." placeholder="Enter a query" />
		<input type="submit" value="Run query" id="button" />
		<pre id="result"></pre>
	</form>
</div>

<script>
  async function getTitle() {
    const session = await livecodes.prolog.createSession();
    session.query('title(X).');
    session.answer(function(answer) {
      document.getElementById("title").innerText = answer.lookup('X');
    });
  }

  async function runQuery() {
    const query = document.getElementById("query").value;
    const result = document.getElementById("result");

    const session = await livecodes.prolog.createSession({limit: 1000});
    session.promiseQuery(query).then(async () => {
      result.innerText = "";
      for await (let answer of session.promiseAnswers()) {
        if(pl.type.is_substitution(answer)) {
          console.log(session.format_answer(answer));
          result.innerText += session.format_answer(answer) + '\\n';
        }
      }
      if (result.innerText == "") {
        result.innerText = "false.";
      }
      result.classList.remove('error');
    }).catch((err) => {
      result.innerText = err;
      result.classList.add('error');
    })
  }

  getTitle();
  runQuery();
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
#query {
  width: 20em;
}
#result {
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  color: #3d3d3d;
  margin: 1em;
  padding: 1em;
  text-align: left;
}
#result.error {
  color: red;
}`},script:{language:`prolog`,content:`title('Prolog').

male(john).
male(oliver).
male(ali).
male(james).
male(jack).
male(harry).
female(helen).
female(sophie).
female(mary).
female(sue).

parent(john, mary).
parent(john, sue).
parent(helen, mary).
parent(helen, sue).
parent(oliver, james).
parent(sophie, james).
parent(mary, jack).
parent(ali, jack).
parent(sue, harry).
parent(james, harry).

father(X, Y):- male(X),
    parent(X, Y).

mother(X, Y):- female(X),
    parent(X, Y).

grandfather(X, Y):- male(X),
    parent(X, Z),
    parent(Z, Y).

grandmother(X, Y):- female(X),
    parent(X, Z),
    parent(Z, Y).

sister(X, Y):- female(X),
    father(F, Y),
    father(F, X),
    X \\= Y.
sister(X, Y):- female(X),
    mother(M, Y),
    mother(M, X),
    X \\= Y.

brother(X, Y):- male(X),
    father(F, Y),
    father(F, X),
    X \\= Y.
brother(X, Y):- male(X),
    mother(M, Y),
    mother(M, X),
    X \\= Y.

uncle(X, Y):- parent(Z, Y),
    brother(Z, X).

aunt(X, Y):- parent(Z, Y),
    sister(Z, X).

ancestor(X, Y):- parent(X, Y).
ancestor(X, Y):- parent(X, Z),
    ancestor(Z, Y).
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Hf,Uf=e((()=>{Hf={name:`python`,aliases:[`py`],title:window.deps.translateString(`templates.starter.python`,`Python Starter`),thumbnail:`assets/templates/python.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1 id="header">Hello, World!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/python.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`python`,content:`from browser import document
import time

title = 'Python'
document['header'].html = f"Hello, {title}!"

counter = 0

def increment(ev):
    global counter
    counter += 1
    document['counter'].html = str(counter)

document["counter-button"].bind("click", increment)

# check console
current_time = int(time.strftime('%H'))
if current_time < 12 :
      print('Good morning')
elif 12 <= current_time < 18:
      print('Good afternoon')
else:
      print('Good evening')
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Wf,Gf=e((()=>{Wf={name:`python-wasm`,aliases:[`pyodide`,`py-wasm`],title:window.deps.translateString(`templates.starter.python-wasm`,`Python (Wasm) Starter`),thumbnail:`assets/templates/python.svg`,activeEditor:`script`,markup:{language:`html`,content:`<h1 id="title">Hello, World!</h1>
<div id="loading">Loading...</div>
<div id="plots"></div>
`},style:{language:`css`,content:`h1 {
  text-align: center;
}
`},script:{language:`python-wasm`,content:`from js import document, XMLHttpRequest
import pandas as pd
import matplotlib.pyplot as plt
from io import StringIO


def load_data(url):
  req = XMLHttpRequest.new()
  req.open("GET", url, False)
  req.send()
  res = req.response
  return StringIO(f"""{res}""")


def prepare_data(dataframe):
  def add_species_id(x):
    if x == "setosa":
      return 0
    elif x == "versicolor":
      return 1
    return 2

  df = dataframe.copy()
  df["species_id"] = df["species"].apply(add_species_id)
  return df


data = load_data("https://raw.githubusercontent.com/mwaskom/seaborn-data/master/iris.csv")
df = pd.read_csv(data)
df = prepare_data(df)

formatter = plt.FuncFormatter(lambda i, *args: df["species"].unique()[int(i)])
fig = plt.figure(figsize=(6, 4))
plt.scatter(df[df.columns[0]], df[df.columns[1]], c=df["species_id"])
plt.colorbar(ticks=[0, 1, 2], format=formatter)
plt.xlabel(df.columns[0])
plt.ylabel(df.columns[1])
plt.title("Iris dataset")
plt.tight_layout()

# render plots in a specific DOM element
# plots = document.querySelector("#plots")
# document.pyodideMplTarget = plots

plt.show()

title = document.getElementById("title")
name = "Python"
title.innerHTML = f"Hello, {name}!"

loading = document.getElementById("loading")
loading.innerHTML = ""

# avoid leaving figures open
plt.close("all")
`}}})),Kf,qf=e((()=>{Kf={name:`r`,aliases:[`r-lang`,`rlang`],title:window.deps.translateString(`templates.starter.r`,`R Starter`),thumbnail:`assets/templates/r.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="output">Loading...</div>

<script>
  // livecodes.r.config = {
  //   container: '#output',
  //   canvasHeight: 309,
  //   canvasWidth: 500,
  //   canvasPointSize: 12,
  //   canvasBackground: 'transparent',
  // };
<\/script>
`},style:{language:`css`,content:``},script:{language:`r`,content:`head(iris)

PW <- iris$Petal.Width
PL <- iris$Petal.Length
species <- iris$Species
speciesID <- as.numeric(iris$Species)

fit <- lm(PW ~ PL)
summary(fit)

plot(PL, PW,
     pch = speciesID,
     col = speciesID,
     main = "Petal Width vs Length",
     xlab = "Petal Length",
     ylab = "Petal Width")
legend("topleft",
       levels(species),
       pch = 1:3,
       col = 1:3)


## This will take some time to load the packages

# library(dplyr)
# library(ggplot2)

# head(diamonds)

# diamonds %>%
#   filter(depth > 60) %>%
#   group_by(cut) %>%
#   summarize(mean_price = mean(price)) %>%
#   ggplot(aes(x = cut, y = mean_price, fill = cut)) +
#       geom_bar(stat = "identity")
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Jf,Yf=e((()=>{Jf={name:`react-native`,title:window.deps.translateString(`templates.starter.react-native`,`React Native Starter`),thumbnail:`assets/templates/react.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:``},script:{language:`react-native`,content:`import { useState } from "react";
import { Button, Image, StyleSheet, Text, View } from "react-native";

const logoUri = \`data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 841.9 595.3"><g fill="#61DAFB"><path d="M666.3 296.5c0-32.5-40.7-63.3-103.1-82.4 14.4-63.6 8-114.2-20.2-130.4-6.5-3.8-14.1-5.6-22.4-5.6v22.3c4.6 0 8.3.9 11.4 2.6 13.6 7.8 19.5 37.5 14.9 75.7-1.1 9.4-2.9 19.3-5.1 29.4-19.6-4.8-41-8.5-63.5-10.9-13.5-18.5-27.5-35.3-41.6-50 32.6-30.3 63.2-46.9 84-46.9V78c-27.5 0-63.5 19.6-99.9 53.6-36.4-33.8-72.4-53.2-99.9-53.2v22.3c20.7 0 51.4 16.5 84 46.6-14 14.7-28 31.4-41.3 49.9-22.6 2.4-44 6.1-63.6 11-2.3-10-4-19.7-5.2-29-4.7-38.2 1.1-67.9 14.6-75.8 3-1.8 6.9-2.6 11.5-2.6V78.5c-8.4 0-16 1.8-22.6 5.6-28.1 16.2-34.4 66.7-19.9 130.1-62.2 19.2-102.7 49.9-102.7 82.3 0 32.5 40.7 63.3 103.1 82.4-14.4 63.6-8 114.2 20.2 130.4 6.5 3.8 14.1 5.6 22.5 5.6 27.5 0 63.5-19.6 99.9-53.6 36.4 33.8 72.4 53.2 99.9 53.2 8.4 0 16-1.8 22.6-5.6 28.1-16.2 34.4-66.7 19.9-130.1 62-19.1 102.5-49.9 102.5-82.3zm-130.2-66.7c-3.7 12.9-8.3 26.2-13.5 39.5-4.1-8-8.4-16-13.1-24-4.6-8-9.5-15.8-14.4-23.4 14.2 2.1 27.9 4.7 41 7.9zm-45.8 106.5c-7.8 13.5-15.8 26.3-24.1 38.2-14.9 1.3-30 2-45.2 2-15.1 0-30.2-.7-45-1.9-8.3-11.9-16.4-24.6-24.2-38-7.6-13.1-14.5-26.4-20.8-39.8 6.2-13.4 13.2-26.8 20.7-39.9 7.8-13.5 15.8-26.3 24.1-38.2 14.9-1.3 30-2 45.2-2 15.1 0 30.2.7 45 1.9 8.3 11.9 16.4 24.6 24.2 38 7.6 13.1 14.5 26.4 20.8 39.8-6.3 13.4-13.2 26.8-20.7 39.9zm32.3-13c5.4 13.4 10 26.8 13.8 39.8-13.1 3.2-26.9 5.9-41.2 8 4.9-7.7 9.8-15.6 14.4-23.7 4.6-8 8.9-16.1 13-24.1zM421.2 430c-9.3-9.6-18.6-20.3-27.8-32 9 .4 18.2.7 27.5.7 9.4 0 18.7-.2 27.8-.7-9 11.7-18.3 22.4-27.5 32zm-74.4-58.9c-14.2-2.1-27.9-4.7-41-7.9 3.7-12.9 8.3-26.2 13.5-39.5 4.1 8 8.4 16 13.1 24 4.7 8 9.5 15.8 14.4 23.4zM420.7 163c9.3 9.6 18.6 20.3 27.8 32-9-.4-18.2-.7-27.5-.7-9.4 0-18.7.2-27.8.7 9-11.7 18.3-22.4 27.5-32zm-74 58.9c-4.9 7.7-9.8 15.6-14.4 23.7-4.6 8-8.9 16-13 24-5.4-13.4-10-26.8-13.8-39.8 13.1-3.1 26.9-5.8 41.2-7.9zm-90.5 125.2c-35.4-15.1-58.3-34.9-58.3-50.6 0-15.7 22.9-35.6 58.3-50.6 8.6-3.7 18-7 27.7-10.1 5.7 19.6 13.2 40 22.5 60.9-9.2 20.8-16.6 41.1-22.2 60.6-9.9-3.1-19.3-6.5-28-10.2zM310 490c-13.6-7.8-19.5-37.5-14.9-75.7 1.1-9.4 2.9-19.3 5.1-29.4 19.6 4.8 41 8.5 63.5 10.9 13.5 18.5 27.5 35.3 41.6 50-32.6 30.3-63.2 46.9-84 46.9-4.5-.1-8.3-1-11.3-2.7zm237.2-76.2c4.7 38.2-1.1 67.9-14.6 75.8-3 1.8-6.9 2.6-11.5 2.6-20.7 0-51.4-16.5-84-46.6 14-14.7 28-31.4 41.3-49.9 22.6-2.4 44-6.1 63.6-11 2.3 10.1 4.1 19.8 5.2 29.1zm38.5-66.7c-8.6 3.7-18 7-27.7 10.1-5.7-19.6-13.2-40-22.5-60.9 9.2-20.8 16.6-41.1 22.2-60.6 9.9 3.1 19.3 6.5 28.1 10.2 35.4 15.1 58.3 34.9 58.3 50.6-.1 15.7-23 35.6-58.4 50.6zM320.8 78.4z" /><circle cx="420.9" cy="296.5" r="45.7" /><path d="M520.5 78.1z" /></g></svg>\`;

function Link(props) {
  return (
    <Text
      {...props}
      accessibilityRole="link"
      style={StyleSheet.compose(styles.link, props.style)}
    />
  );
}

function Counter(props) {
  const [count, setCount] = useState(props.initialCount);
  return (
    <View>
      <Text style={styles.text}>You clicked {count} times.</Text>
      <Button onPress={() => setCount(count + 1)} title="Click me" />
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.app}>
      <View style={styles.header}>
        <Image
          accessibilityLabel="React logo"
          source={{ uri: logoUri }}
          resizeMode="contain"
          style={styles.logo}
        />
        <Text style={styles.title}>React Native for Web</Text>
      </View>
      <Text style={styles.text}>
        This is an example app built with{" "}
        <Link href="https://necolas.github.io/react-native-web/">
          React Native for Web
        </Link>
      </Text>
      <Counter initialCount={0}></Counter>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    marginHorizontal: "auto",
    marginVertical: 20,
    maxWidth: 500,
  },
  logo: {
    height: 150,
  },
  header: {
    padding: 20,
  },
  title: {
    fontWeight: "bold",
    fontSize: "1.5rem",
    marginVertical: "0.5em",
    textAlign: "center",
  },
  text: {
    lineHeight: "1.5em",
    fontSize: "1.125rem",
    marginVertical: "0.5em",
    textAlign: "center",
  },
  link: {
    color: "#1B95E0",
  },
});
`}}})),Xf,Zf=e((()=>{Xf={name:`react`,title:window.deps.translateString(`templates.starter.react`,`React Starter`),thumbnail:`assets/templates/react.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`react`,content:`import { useState } from "react";

function Counter(props) {
  const [count, setCount] = useState(0);
  return (
    <div className="container">
      <h1>Hello, {props.name}!</h1>
      <img className="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/react.svg" />
      <p>You clicked {count} times.</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}

export default function App() {
  return <Counter name="React" />;
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Qf,$f=e((()=>{Qf={name:`reason`,title:window.deps.translateString(`templates.starter.reason`,`Reason Starter`),thumbnail:`assets/templates/reason.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">Loading...</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`reason`,content:`module App = {
  [@react.component]
  let make = (~name) => {
    let title = "Hello, " ++ name ++ "!"

    let (count, setCount) = React.useState(() => 0);

    let times = switch (count) {
    | 1 => "once"
    | 2 => "twice"
    | n => string_of_int(n) ++ " times"
    };

    <div className="container">
      <h1> {React.string(title)} </h1>
      <img className="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/reason.svg" />
      <p> {React.string("You clicked " ++ times)} </p>
      <button onClick={_ => setCount(_ => count + 1)}>
        {React.string("Click me")}
      </button>
    </div>
  };
};

switch (ReactDOM.querySelector("#app")) {
| Some(app) => ReactDOM.render(<App name="ReasonReact" />, app)
| None => ()
}

Js.log("Hello, Reason!");
`},customSettings:{imports:{react:`https://esm.sh/react@18.3.1`,"react/":`https://esm.sh/react@18.3.1/`,"react-dom":`https://esm.sh/react-dom@18.3.1`}}}})),ep,tp=e((()=>{ep={name:`rescript`,title:window.deps.translateString(`templates.starter.rescript`,`ReScript Starter`),thumbnail:`assets/templates/rescript.png`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">Loading...</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`rescript`,content:`// import npm modules
@module("canvas-confetti") external confetti: () => unit = "default"

confetti()

module App = {
  @react.component
  let make = (~name: string) => {
    let title = "Hello, " ++ name ++ "!"

    let (count, setCount) = React.useState(_ => 0)
    let onClick = _evt => {
      if (mod(count + 1, 5) == 0) {
        confetti()
      }
      setCount(_prev => _prev + 1)
    }

    let times = switch count {
    | 1 => "once"
    | 2 => "twice"
    | n => String.make(n) ++ " times"
    }

    <div className="container">
      <h1> {title->React.string} </h1>
      <img className="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/rescript.png" />
      <p> {React.string("You clicked " ++ times)} </p>
      <button onClick> {React.string("Click me")} </button>
    </div>
  }
}

switch ReactDOM.querySelector("#app") {
| Some(rootElement) => {
    let root = ReactDOM.Client.createRoot(rootElement)
    ReactDOM.Client.Root.render(root, <App name="ReScript React" />)
  }
| None => () // do nothing
}

Console.log("Hello, ReScript!")
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),np,rp=e((()=>{np={name:`riot`,title:window.deps.translateString(`templates.starter.riot`,`Riot.js Starter`),thumbnail:`assets/templates/riot.svg`,activeEditor:`script`,markup:{language:`html`,content:`<counter title="Riot.js"></counter>

<script>
  livecodes.templateData = {
    url: 'https://riot.js.org/'
  }
<\/script>
`},style:{language:`css`,content:``},script:{language:`riot`,content:`<counter>
  <div class="container">
    <h1>Hello, { props.title }!</h1>
    <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/riot.svg" />
    <p>You clicked { state.count } times.</p>
    <button onclick="{ increment }">Click me</button>
    <div class="footer">
      <a href="{ props.url }" target="_blank">Riot.js Website</a>
    </div>
  </div>

  <style>
    .container,
    .container button {
      text-align: center;
      font: 1em sans-serif;
    }
    .logo {
      width: 150px;
    }
    .footer {
      font: 0.8em sans-serif;
      margin: 1.5em;
    }
  </style>

  <script>
    export default {
      onBeforeMount(props, state) {
        this.state = {
          count: 0,
        };
      },
      increment(e) {
        e.preventDefault();
        this.update({
          count: this.state.count + 1,
        });
      },
    };
  <\/script>
</counter>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),ip,ap=e((()=>{ip={name:`ruby`,aliases:[`rb`],title:window.deps.translateString(`templates.starter.ruby`,`Ruby Starter`),thumbnail:`assets/templates/ruby.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/ruby.svg" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`ruby`,content:`require "date"
require "native"

title = "Ruby"
$$.document.querySelector("#title").innerHTML = title

$counter = 0
$counter_element = $$.document.querySelector "#counter"

def increment
    $counter += 1
    $counter_element.innerHTML = "You clicked %d times." % [$counter]
end

button = $$.document.querySelector "button"
button.onclick = -> {increment}

# check console
current_time = Time.now.hour
msg = Date.today.strftime "happy %A!"
if current_time < 12
    puts "Good morning, " + msg
elsif current_time < 18
    puts "Good afternoon, " + msg
else
    puts "Good evening, " + msg
end
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),op,sp=e((()=>{op={name:`ruby-wasm`,aliases:[`rb-wasm`],title:window.deps.translateString(`templates.starter.ruby-wasm`,`Ruby (Wasm) Starter`),thumbnail:`assets/templates/ruby.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/ruby.svg" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`ruby-wasm`,content:`require "js"
require "date"

document = JS.global[:document]

title = "Ruby"
document.querySelector("#title")[:innerHTML] = title

counter = 0

button = document.querySelector "button"
button.addEventListener "click" do |e|
    counter += 1
    counter_element = document.querySelector "#counter"
    counter_element[:innerHTML] = "You clicked %d times." % [counter]
end

# check console
current_time = Time.now.hour
msg = Date.today.strftime "happy %A!"
if current_time < 12
    puts "Good morning, " + msg
elsif current_time < 18
    puts "Good afternoon, " + msg
else
    puts "Good evening, " + msg
end
`}}})),cp,lp=e((()=>{cp={name:`rust-wasm`,aliases:[`rust`,`rs`],title:window.deps.translateString(`templates.starter.rust-wasm`,`Rust (Wasm) Starter`),thumbnail:`assets/templates/rust.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/rust.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.rust.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.rust.loaded;

    // get initial output
    update(livecodes.rust.output);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.rust.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`rust-wasm`,content:`use std::io::BufRead;

fn main() {
    let title = "Rust";
    println!("{title}");

    let mut input = String::new();
    let bytes = std::io::stdin().lock().read_line(&mut input).unwrap();
    let count: i64 = if bytes == 0 {
        0
    } else {
        input.trim().parse().unwrap_or(0)
    };

    println!("{}", count + 1);
}
`}}})),up,dp=e((()=>{up={name:`scala`,title:window.deps.translateString(`templates.starter.scala`,`Scala Starter`),thumbnail:`assets/templates/scala.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/scala.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>
<script>
  // set initial input
  livecodes.scala.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      // wait till loaded
      await livecodes.scala.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    // get initial output
    const initialOutput = livecodes.scala.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.scala.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`scala-wasm`,content:`@main def counter(): Unit =
  val title = "Scala"
  println(title)
  val line = scala.io.StdIn.readLine()
  val count = line.trim.toInt + 1
  println(count)
`}}})),fp,pp=e((()=>{fp={name:`scheme`,title:window.deps.translateString(`templates.starter.scheme`,`Scheme Starter`),thumbnail:`assets/templates/scheme.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/scheme.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`scheme`,content:`(let ((title "Scheme"))
  (set-content! "#title" title))

(let ((counter 0))
  (add-handler! "#counter-button" "click"
    (lambda (ev)
      (set! counter (+ counter 1))
      (set-content! "#counter" (number->string counter)))))

; check console
(let ((time-now (date-hour (current-date))))
  (console-log
    (cond ((< time-now 12) "Good morning")
          ((< time-now 18) "Good afternoon")
          (else "Good evening"))))
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),mp,hp=e((()=>{mp={name:`self`,title:window.deps.translateString(`templates.starter.self`,`Self Starter`),thumbnail:`assets/templates/self.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/self.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // The program reads standard input, so give it something to read on the first run.
  livecodes.self.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      await livecodes.self.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    update(livecodes.self.output);

    button.onclick = async () => {
      button.disabled = true;
      const { output } = await livecodes.self.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || "").split("\\n");

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`self`,content:`'Self' printLine.
(stdin asInteger + 1) printLine.
`}}})),Q,gp,_p=e((()=>{Q=`https://cdn.jsdelivr.net/npm/@hatemhosny/shadcdn@0.0.14/build/`,gp={name:`shadcn-ui`,title:window.deps.translateString(`templates.starter.shadcnui`,`shadcn/ui Starter`),thumbnail:`assets/templates/shadcn-ui.svg`,activeEditor:`script`,markup:{language:`html`,content:`
<link rel="stylesheet" href="${Q}shadcdn.css">
<link rel="stylesheet" href="${Q}themes.css">
`.trimStart()},style:{language:`css`,content:`@tailwind base;
@tailwind components;
@tailwind utilities;


@layer base {
  :root .custom {
    --radius: 0.5rem;
  }
}
`},script:{language:`react-tsx`,content:`// from https://ui.shadcn.com/blocks/login#login-03
import { GalleryVerticalEnd } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  return (
    // \`dark\` for dark mode
    // themes: zinc, slate, stone, gray, neutral, red, rose, orange, green, blue, yellow, violet
    <div className="theme-violet custom">
      <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
        <div className="flex w-full max-w-sm flex-col gap-6">
          <a href="#" className="flex items-center gap-2 self-center font-medium text-foreground">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Acme Inc.
          </a>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}

function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Login with your Apple or Google account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid gap-6">
              <div className="flex flex-col gap-4">
                <Button variant="outline" className="w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                      fill="currentColor"
                    />
                  </svg>
                  Login with Apple
                </Button>
                <Button variant="outline" className="w-full">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Login with Google
                </Button>
              </div>
              <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                <span className="relative z-10 bg-background px-2 text-muted-foreground">
                  Or continue with
                </span>
              </div>
              <div className="grid gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto text-sm underline-offset-4 hover:underline"
                    >
                      Forgot your password?
                    </a>
                  </div>
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full">
                  Login
                </Button>
              </div>
              <div className="text-center text-sm">
                Don&apos;t have an account?{' '}
                <a href="#" className="underline underline-offset-4">
                  Sign up
                </a>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
      <div className="text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary  ">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{' '}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  );
}
`},processors:[`tailwindcss`],imports:{},types:{},customSettings:{imports:{react:`https://esm.sh/react`,"react/":`https://esm.sh/react/`,"react-dom":`https://esm.sh/react-dom`,"react-dom/":`https://esm.sh/react-dom/`,"@":`${Q}shadcdn.js`,"@/lib/utils":`${Q}shadcdn.js`,"@/components/ui/accordion":`${Q}shadcdn.js`,"@/components/ui/alert-dialog":`${Q}shadcdn.js`,"@/components/ui/alert":`${Q}shadcdn.js`,"@/components/ui/aspect-ratio":`${Q}shadcdn.js`,"@/components/ui/avatar":`${Q}shadcdn.js`,"@/components/ui/badge":`${Q}shadcdn.js`,"@/components/ui/button":`${Q}shadcdn.js`,"@/components/ui/calendar":`${Q}shadcdn.js`,"@/components/ui/card":`${Q}shadcdn.js`,"@/components/ui/checkbox":`${Q}shadcdn.js`,"@/components/ui/collapsible":`${Q}shadcdn.js`,"@/components/ui/command":`${Q}shadcdn.js`,"@/components/ui/context-menu":`${Q}shadcdn.js`,"@/components/ui/dialog":`${Q}shadcdn.js`,"@/components/ui/dropdown-menu":`${Q}shadcdn.js`,"@/components/ui/form":`${Q}shadcdn.js`,"@/components/ui/hover-card":`${Q}shadcdn.js`,"@/components/ui/input":`${Q}shadcdn.js`,"@/components/ui/label":`${Q}shadcdn.js`,"@/components/ui/menubar":`${Q}shadcdn.js`,"@/components/ui/navigation-menu":`${Q}shadcdn.js`,"@/components/ui/popover":`${Q}shadcdn.js`,"@/components/ui/progress":`${Q}shadcdn.js`,"@/components/ui/radio-group":`${Q}shadcdn.js`,"@/components/ui/scroll-area":`${Q}shadcdn.js`,"@/components/ui/select":`${Q}shadcdn.js`,"@/components/ui/separator":`${Q}shadcdn.js`,"@/components/ui/sheet":`${Q}shadcdn.js`,"@/components/ui/skeleton":`${Q}shadcdn.js`,"@/components/ui/slider":`${Q}shadcdn.js`,"@/components/ui/switch":`${Q}shadcdn.js`,"@/components/ui/table":`${Q}shadcdn.js`,"@/components/ui/tabs":`${Q}shadcdn.js`,"@/components/ui/textarea":`${Q}shadcdn.js`,"@/components/ui/toast":`${Q}shadcdn.js`,"@/components/ui/toaster":`${Q}shadcdn.js`,"@/components/ui/toggle":`${Q}shadcdn.js`,"@/components/ui/tooltip":`${Q}shadcdn.js`,"@/components/ui/use-toast":`${Q}shadcdn.js`,"@/components/ui/resizable":`${Q}shadcdn.js`,"@/components/ui/input-otp":`${Q}shadcdn.js`,"@/components/ui/breadcrumb":`${Q}shadcdn.js`,"@/components/ui/toggle-group":`${Q}shadcdn.js`,"@/components/ui/sonner":`${Q}shadcdn.js`,"@/components/ui/pagination":`${Q}shadcdn.js`,"@/components/ui/drawer":`${Q}shadcdn.js`,"@/components/ui/carousel":`${Q}shadcdn.js`,"@/components/ui/sidebar":`${Q}shadcdn.js`,"@/components/ui/chart":`${Q}shadcdn.js`},types:{"@/components":`${Q}shadcdn.d.ts`,"@/utils":`${Q}shadcdn.d.ts`}}}})),vp,yp=e((()=>{vp={name:`solid`,title:window.deps.translateString(`templates.starter.solid`,`Solid Starter`),thumbnail:`assets/templates/solid.svg`,activeEditor:`script`,markup:{language:`html`,content:``},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`solid.tsx`,content:`import { createSignal } from "solid-js";

function Counter(props: { name: string }) {
  const [count, setCount] = createSignal(0);
  const increment = () => setCount(count() + 1);
  return (
    <div class="container">
      <h1>Hello, {props.name}!</h1>
      <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/solid.svg" />
      <p>You clicked {count()} times.</p>
      <button onClick={increment}>Click me</button>
    </div>
  );
}

export default function App() {
  return <Counter name="Solid" />;
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),bp,xp=e((()=>{bp={name:`sql`,title:window.deps.translateString(`templates.starter.sql`,`SQL Starter`),thumbnail:`assets/templates/sqlite.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="output">
  <details open>
    <summary>Tables</summary>
    <div id="tables"></div>
  </details>
  <details open>
    <summary>Result</summary>
    <pre><code id="result"></code></pre>
  </details>
  <details open>
    <summary>Result as objects</summary>
    <pre><code id="obj-result"></code></pre>
  </details>
</div>

<script>
  livecodes.sql.render('#tables');

  livecodes.sql.getResult().then((result) => {
    console.log(result)
    document.querySelector('#result').innerHTML =  JSON.stringify(result, null, 2);
  }).catch(console.error);


  livecodes.sql.getResultAsObjects().then((results) => {
    results.forEach(console.table);
    document.querySelector('#obj-result').innerHTML = JSON.stringify(results, null, 2);
  }).catch(console.error);
<\/script>
`},style:{language:`css`,content:`#output {
  color: #3d3d3d;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
}

#output summary {
  cursor: pointer;
}

#output table {
  border: 1px solid #ddd;
  border-collapse: separate;
  border-radius: 4px;
  border-spacing: 0;
  font-size: 0.9em;
  margin: 1em;
  width: 95%;
}

#output th,
#output td {
  padding: 0.5em;
}

#output tr:nth-child(odd) {
  background-color: #f2f2f2;
}

#output pre {
  background-color: #fafafa;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  display: inline-block;
  margin: 1em;
  min-width: 95%;
  padding: 1em;
}
`},script:{language:`sql`,content:`-- based on https://stackoverflow.com/q/7745609

CREATE TABLE IF NOT EXISTS quotes (
  id int NOT NULL,
  rev int NOT NULL,
  quote varchar(200) NOT NULL,
  PRIMARY KEY (id, rev)
);

INSERT INTO quotes (id, rev, quote) VALUES
  ('1', '1', 'Simplicity is the ultimate sophistication. – Leonardo da Vinci'),
  ('2', '1', 'Change the world by being yourself. – Amy Poehler'),
  ('1', '2', 'Every moment is a fresh beginning. – T.S Eliot'),
  ('1', '3', 'Whatever you do, do it well. – Walt Disney');

SELECT a.id, a.rev, a.quote
FROM quotes a
INNER JOIN (
    SELECT id, MAX(rev) rev
    FROM quotes
    GROUP BY id
) b ON a.id = b.id AND a.rev = b.rev;

SELECT a.*
FROM quotes a
LEFT OUTER JOIN quotes b
    ON a.id = b.id AND a.rev < b.rev
WHERE b.id IS NULL;

SELECT a.id, a.rev, a.quote
  FROM (SELECT id, rev, quote,
               ROW_NUMBER() OVER (PARTITION BY id ORDER BY rev DESC) rank
          FROM quotes) a
  WHERE a.rank = 1;
`}}})),Sp,Cp=e((()=>{Sp={name:`stencil`,title:window.deps.translateString(`templates.starter.stencil`,`Stencil Starter`),thumbnail:`assets/templates/stencil.png`,activeEditor:`script`,markup:{language:`html`,content:`<my-app title="Stencil"></my-app>
`},style:{language:`css`,content:``},script:{language:`stencil`,content:`import { Component, Prop, h, State } from "@stencil/core";

@Component({
  tag: "my-app",
  styles: \`
    my-app,
    button {
      text-align: center;
      font: 1em sans-serif;
    }
    .logo {
      width: 150px;
    }
  \`,
})
export class App {
  @Prop() title: string;
  @State() count = 0;

  increment = () => {
    this.count += 1;
  };

  render() {
    return (
      <div class="container">
        <h1>Hello, {this.title}!</h1>
        <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/stencil.png" />
        <p>You clicked {this.count} times.</p>
        <button onClick={this.increment}>Click me</button>
      </div>
    );
  }
}
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),wp,Tp=e((()=>{wp={name:`svelte`,title:window.deps.translateString(`templates.starter.svelte`,`Svelte Starter`),thumbnail:`assets/templates/svelte.svg`,activeEditor:`script`,markup:{language:`svelte`,content:`<script>
import Counter from "./Component.svelte";
<\/script>

<Counter title="Svelte" />
`},style:{language:`css`,content:``},script:{language:`svelte`,content:`<script>
  let { title = "World" } = $props();
  let counter = $state(0);
  function increment() {
    counter += 1;
  }
<\/script>

<style>
  .container,
  .container button {
    text-align: center;
    font: 1em sans-serif;
  }
  .logo {
    width: 150px;
  }
</style>

<div class="container">
  <h1>Hello, {title}!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/svelte.svg" />
  <p>You clicked {counter} times.</p>
  <button on:click={increment}>Click me</button>
</div>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Ep,Dp=e((()=>{Ep={name:`swift-wasm`,aliases:[`swift`],title:window.deps.translateString(`templates.starter.swift-wasm`,`Swift (Wasm) Starter`),thumbnail:`assets/templates/swift.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/swift.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.swift.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    try {
      // wait till loaded
      await livecodes.swift.loaded;
    } catch (error) {
      // surface the boot error instead of crashing on a null output
      button.innerText = "Error";
      console.error(error);
      return;
    }

    // get initial output
    update(livecodes.swift.output);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output, error, exitCode } = await livecodes.swift.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`swift-wasm`,content:`// The current count arrives on standard input, so every run is a fresh process
// that prints the next value.
let current = Int(readLine() ?? "") ?? 0
print("Swift")
print(current + 1)

struct Greeting {
  let name: String
  var message: String { "Hello, \\(name)!" }
}

for name in ["World", "LiveCodes", "Swift"] {
  print(Greeting(name: name).message)
}
`}}})),Op,kp=e((()=>{Op={name:`tailwindcss`,aliases:[`tw`,`tailwind`],title:window.deps.translateString(`templates.starter.tailwindcss`,`Tailwind CSS Starter`),thumbnail:`assets/templates/tailwindcss.svg`,activeEditor:`markup`,markup:{language:`html`,content:`<div class="relative grid min-h-screen grid-cols-[1fr_2.5rem_auto_2.5rem_1fr] grid-rows-[1fr_1px_auto_1px_1fr] bg-white [--pattern-fg:var(--color-gray-950)]/5 dark:bg-gray-950 dark:[--pattern-fg:var(--color-white)]/10">
  <div class="col-start-3 row-start-3 flex max-w-lg flex-col bg-gray-100 p-2 dark:bg-white/10">
    <div class="rounded-xl bg-white p-10 text-sm/7 text-gray-700 dark:bg-gray-950 dark:text-gray-300">
      <img src="{{ __livecodes_baseUrl__ }}assets/templates/tailwind-play.svg" class="mb-11.5 h-6 dark:hidden" alt="Tailwind Play" />
      <img src="{{ __livecodes_baseUrl__ }}assets/templates/tailwind-play-dark.svg" class="mb-11.5 h-6 not-dark:hidden" alt="Tailwind Play" />
      <div class="space-y-6">
        <p>A template based on <a href="https://play.tailwindcss.com/" class="text-cyan-600 hover:text-cyan-700" target="_blank">Tailwind CSS playground</a>, including support for things like:</p>
        <ul class="space-y-3">
          <li class="flex items-center">
            <svg class="size-5.5 shrink-0" fill="none" stroke-linecap="square">
              <circle cx="11" cy="11" r="11" class="fill-sky-400/25" />
              <circle cx="11" cy="11" r="10.5" class="stroke-sky-400/25" />
              <path d="M8 11.5L10.5 14L14 8" class="stroke-sky-800 dark:stroke-sky-300" />
            </svg>
            <p class="ml-3">
              Customizing your theme with
              <code class="font-mono font-medium text-gray-950 dark:text-white">@theme</code>
            </p>
          </li>
          <li class="flex items-center">
            <svg class="size-5.5 shrink-0" fill="none" stroke-linecap="square">
              <circle cx="11" cy="11" r="11" class="fill-sky-400/25" />
              <circle cx="11" cy="11" r="10.5" class="stroke-sky-400/25" />
              <path d="M8 11.5L10.5 14L14 8" class="stroke-sky-800 dark:stroke-sky-300" />
            </svg>
            <p class="ml-3">
              Adding custom utilities with
              <code class="font-mono font-medium text-gray-950 dark:text-white">@utility</code>
            </p>
          </li>
          <li class="flex items-center">
            <svg class="size-5.5 shrink-0" fill="none" stroke-linecap="square">
              <circle cx="11" cy="11" r="11" class="fill-sky-400/25" />
              <circle cx="11" cy="11" r="10.5" class="stroke-sky-400/25" />
              <path d="M8 11.5L10.5 14L14 8" class="stroke-sky-800 dark:stroke-sky-300" />
            </svg>
            <p class="ml-3">
              Adding custom variants with
              <code class="font-mono font-medium text-gray-950 dark:text-white">@variant</code>
            </p>
          </li>
          <li class="flex items-center">
            <svg class="size-5.5 shrink-0" fill="none" stroke-linecap="square">
              <circle cx="11" cy="11" r="11" class="fill-sky-400/25" />
              <circle cx="11" cy="11" r="10.5" class="stroke-sky-400/25" />
              <path d="M8 11.5L10.5 14L14 8" class="stroke-sky-800 dark:stroke-sky-300" />
            </svg>
            <p class="ml-3">Code completion with instant preview</p>
          </li>
          <li class="flex items-center">
            <svg class="size-5.5 shrink-0" fill="none" stroke-linecap="square">
              <circle cx="11" cy="11" r="11" class="fill-sky-400/25" />
              <circle cx="11" cy="11" r="10.5" class="stroke-sky-400/25" />
              <path d="M8 11.5L10.5 14L14 8" class="stroke-sky-800 dark:stroke-sky-300" />
            </svg>
            <p class="ml-3">Viewing generated CSS code (in <code class="text-sm font-bold text-gray-900">Compiled</code> pane below)</p>
          </li>
        </ul>
        <p>Perfect for learning how the framework works, prototyping a new idea, or creating a demo to share online.</p>
      </div>
      <hr class="my-6 w-full border-(--pattern-fg)" />
      <p class="mb-3">Want to dig deeper into Tailwind?</p>
      <p class="font-semibold">
        <a href="https://tailwindcss.com/docs" class="text-gray-950 underline decoration-sky-400 underline-offset-3 hover:decoration-2 dark:text-white">Read the docs &rarr;</a>
      </p>
    </div>
  </div>
  <div class="relative -right-px col-start-2 row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed"></div>
  <div class="relative -left-px col-start-4 row-span-full row-start-1 border-x border-x-(--pattern-fg) bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] bg-fixed"></div>
  <div class="relative -bottom-px col-span-full col-start-1 row-start-2 h-px bg-(--pattern-fg)"></div>
  <div class="relative -top-px col-span-full col-start-1 row-start-4 h-px bg-(--pattern-fg)"></div>
</div>
`},style:{language:`css`,content:`@import "tailwindcss";

@theme {
  /* ... */
}
`},script:{language:`javascript`,content:``},processors:[`tailwindcss`]}})),Ap,jp=e((()=>{Ap={name:`tcl`,title:window.deps.translateString(`templates.starter.tcl`,`Tcl Starter`),thumbnail:`assets/templates/tcl.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/tcl.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set input
  livecodes.tcl.input = "-1";

  addEventListener("load", async () => {
    const button = document.querySelector("#counter-button");
    // wait till loaded
    await livecodes.tcl.loaded;
    button.innerText = "Click me";
    button.disabled = false;

    button.onclick = async () => {
      const {output, error} = await livecodes.tcl.run();
    };
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`tcl`,content:`set title "Tcl"
::wacl::dom attr "#name" innerText $title

set input [gets stdin]
if {[info exists count]} {
  incr count
} else {
  set count [expr $input + 1]
}
::wacl::dom attr "#counter" innerText $count
puts $count
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Mp,Np=e((()=>{Mp={name:`teal`,title:window.deps.translateString(`templates.starter.teal`,`Teal Starter`),thumbnail:`assets/templates/teal.png`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/teal.png" />
  <p id="counter">You clicked 0 times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`teal`,content:`global record Js
  record global
    record document
      querySelector: function(self: document, string): Element
    end
  end
end

global record Element
  innerHTML: string
  addEventListener: function(self: Element, string, function): nil
end

global js: Js = require "js"
global window = js.global
global document = window.document

global title = document:querySelector("#title")
global button = document:querySelector("#counter-button")
global counter_el = document:querySelector("#counter")

title.innerHTML = "Teal"

global count = 0
global function increment (current: integer): integer
  return current + 1
end

button:addEventListener("click", function()
  count = increment(count)
  counter_el.innerHTML = ("You clicked %d times."):format(count)
end)
`}}})),Pp,Fp=e((()=>{Pp={name:`typescript`,aliases:[`ts`],title:window.deps.translateString(`templates.starter.typescript`,`TypeScript Starter`),thumbnail:`assets/templates/typescript.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/typescript.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`typescript`,content:`class Counter {
  private count: number;
  constructor() {
    this.count = 0;
  }
  increment() {
    this.count += 1;
  }
  getValue() {
    return this.count;
  }
}

const title = document.querySelector<HTMLElement>("#title")!;
const count = document.querySelector<HTMLElement>("#counter")!;
const button = document.querySelector<HTMLElement>("#counter-button")!;

title.innerText = "TypeScript";
const counter = new Counter();
button.addEventListener(
  "click",
  () => {
    counter.increment();
    count.innerText = String(counter.getValue());
  },
  false
);
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Ip,Lp=e((()=>{Ip={name:`typst`,title:window.deps.translateString(`templates.starter.typst`,`Typst Starter`),thumbnail:`assets/templates/typst.svg`,activeEditor:`markup`,markup:{language:`typst`,content:`#set page(margin: (x: 2cm, y: 1.8cm), numbering: "1 / 1")
#set text(size: 11pt)
#set par(justify: true)
#set heading(numbering: "1.")

#let accent = rgb("#4f46e5")
#let soft = luma(245)

#let pill(body) = box(
  fill: accent.lighten(90%),
  inset: (x: 6pt, y: 2pt),
  radius: 999pt,
  text(fill: accent, size: 8.5pt, weight: "bold", body),
)

#show heading: set text(fill: accent)
#show link: set text(fill: blue, weight: 700)
#show link: underline

#align(center)[
  #text(size: 26pt, weight: "bold", fill: accent)[Typst Starter]
  #v(4pt)
  #text(size: 10pt, fill: gray)[A markup-based typesetting system that runs in your browser]
]

#v(6pt)
#line(length: 100%, stroke: 0.6pt + accent)
#v(4pt)

*Typst* is a markup-based typesetting system that is designed to be as powerful as LaTeX while being much easier to learn and use.

= Markup

Headings, _emphasis_, *strong*, #underline[underline], #strike[strikethrough],
#highlight[highlight] and #smallcaps[small caps] are all built in.

- Lists use a leading dash
- Links like #link("https://typst.app/")[typst.app] work in the text flow

#v(4pt)

+ Numbered lists work too
+ With automatic numbering
  + And nested content

= Scripting

Variables, functions and methods are part of the language (see #link("https://typst.app/docs/reference/scripting/")[scripting docs]):

#let fib(n) = if n < 2 { n } else { fib(n - 1) + fib(n - 2) }

The first ten Fibonacci numbers are #range(10).map(n => str(fib(n))).join(", ").

= Mathematics

Inline math such as $e^(i pi) + 1 = 0$ flows with the text, while displayed equations can be
numbered:

#set math.equation(numbering: "(1)")

$ integral_0^oo e^(-x^2) dif x = sqrt(pi) / 2 $

= Tables and figures

#figure(
  table(
    columns: (auto, 1fr, auto),
    align: (left, left, right),
    inset: (x: 8pt, y: 6pt),
    fill: (_, y) => if calc.odd(y) { soft },
    stroke: (_, y) => (bottom: if y == 0 { 0.8pt + accent } else { 0.3pt + luma(210) }),
    table.header([*Feature*], [*Description*], [*Status*]),
    [Markup], [Headings, lists and inline styles], pill[Ready],
    [Styling], [Fonts, colors and decorations], pill[Ready],
    [Scripting], [Variables, functions and loops], pill[Ready],
    [Typesetting], [Tables, figures and equations], pill[Ready],
  ),
  caption: [Striped rows, custom strokes and an automatic caption.],
)

#block(
  width: 100%,
  fill: soft,
  inset: (x: 10pt, y: 8pt),
  radius: 4pt,
)[
\`\`\`typst
#let greet(name) = [Hello, #name!]
#greet("Typst")
\`\`\`
]

= Packages

Packages from the #link("https://typst.app/universe/")[Typst Universe] can be imported directly and are fetched on demand:

#import "@preview/mmdr:0.2.2": mermaid

#figure(
  mermaid("graph LR; A[Typst markup] --> B[Compiler]; B --> C[SVG result];"),
  caption: [The *mmdr* package renders Mermaid diagrams from text.],
)
`},style:{language:`css`,content:`body {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin: 0;
  padding: 1rem;
  background: #ececec;
  box-sizing: border-box;
}

svg {
  display: block;
  max-width: 100%;
  height: auto;
  background: #fff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.15);
}
`},script:{language:`javascript`,content:``},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Rp,zp=e((()=>{Rp={name:`v-wasm`,title:window.deps.translateString(`templates.starter.v-wasm`,`V Starter`),thumbnail:`assets/templates/v.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/v.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.v.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.v.loaded;

    // get initial output
    const initialOutput = livecodes.v.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const { output } = await livecodes.v.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = (output || '').split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`v-wasm`,content:`import os

fn main() {
	count := os.input('').int()
	println('V')
	println(count + 1)
}
`}}})),Bp,Vp=e((()=>{Bp={name:`vb-wasm`,aliases:[`vb.net-wasm`,`vb`],title:window.deps.translateString(`templates.starter.vb-wasm`,`VB.NET (Wasm) Starter`),thumbnail:`assets/templates/vb.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/vb.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.vb.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.vb.loaded;

    // get initial output
    const initialOutput = livecodes.vb.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.vb.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`vb-wasm`,content:`Imports System

Module Program
    Sub Main()
        Dim title As String = "VB.NET"
        Console.WriteLine(title)

        Dim input As String = Console.ReadLine()
        Dim count As Integer = Integer.Parse(input)
        count += 1
        Console.WriteLine(count)
    End Sub
End Module
`}}})),Hp,Up=e((()=>{Hp={name:`vue`,title:window.deps.translateString(`templates.starter.vue`,`Vue SFC Starter`),thumbnail:`assets/templates/vue.svg`,activeEditor:`script`,markup:{language:`vue`,content:`<script setup lang="tsx">
import Counter from './Component.vue';
<\/script>

<template>
  <Counter name="Vue" />
</template>
`},style:{language:`css`,content:``},script:{language:`vue`,content:`<script setup lang="tsx">
  import { ref } from 'vue';

  interface Props {
    name?: string
  }
  const props = defineProps<Props>();
  const count = ref(0);
  const align = 'center';

  // define inline component
  function Greeting(props: Props) {
    return <h1>Hello, { props.name || 'World' }!</h1>
  }
<\/script>

<template>
  <div class="container">
    <Greeting :name="props.name" />
    <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/vue.svg" />
    <p>You clicked {{ count }} times.</p>
    <button @click="count++">Click me</button>
  </div>
</template>

<style scoped>
  .container,
  .container button {
    text-align: v-bind("align");
    font: 1em sans-serif;
  }
  .logo {
    width: 150px;
  }
</style>
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Wp,Gp=e((()=>{Wp={name:`vue2`,title:window.deps.translateString(`templates.starter.vue2`,`Vue 2 Starter`),thumbnail:`assets/templates/vue.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div id="app">
  <h1>Hello, Vue!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/vue.svg" />
  <p>You clicked {{ counter }} times.</p>
  <button @click="increment()">Click me</button>
</div>
`},style:{language:`css`,content:`#app,
#app button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`javascript`,content:`new Vue({
  el: "#app",
  data: {
    counter: 0,
  },
  methods: {
    increment() {
      this.counter += 1;
    },
  },
});
`},stylesheets:[],scripts:[`{{ __CDN_URL__ }}vue@2`],cssPreset:``,imports:{},types:{}}})),Kp,qp=e((()=>{Kp={name:`wat`,title:window.deps.translateString(`templates.starter.wat`,`WebAssembly Text Starter`),thumbnail:`assets/templates/webassembly.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="title">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/webassembly.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button">Click me</button>
</div>

<script>
  (async () => {
    const importObject = {
      title: {
        change: changeTitle,
      },
    };

    // The \`loadWasm\` method of \`livecodes\` global object
    // optionally takes an import object and
    // returns a promise which resolves to an object
    // exposing the compiled wasm module and wasm binary
    const { wasmModule, binary } = await livecodes.loadWasm(importObject);
    const { memory, setTitle, increment } = wasmModule.exports;

    function changeTitle(offset, length) {
      const bytes = new Uint8Array(memory.buffer, offset, length);
      const title = new TextDecoder("utf8").decode(bytes);
      document.querySelector("#title").innerText = title;
    }
    setTitle();

    const counter = document.querySelector("#counter");
    const button = document.querySelector("#counter-button");
    let count = 0;

    button.addEventListener(
      "click",
      () => {
        count = increment(count);
        counter.innerText = count;
      },
      false
    );
  })();
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`wat`,content:`(module
  (import "title" "change" (func $changeTitle (param i32) (param i32)))
  (export "memory" (memory $0))
  (export "setTitle" (func $setTitle))
  (export "increment" (func $increment))
  (memory $0 1)
  (data 0 (i32.const 0) "WebAssembly Text")
  (func $setTitle
    (call $changeTitle (i32.const 0) (i32.const 16))
  )
  (func $increment (param $0 i32) (result i32)
    (i32.add (local.get $0) (i32.const 1))
  )
)
`},stylesheets:[],scripts:[],cssPreset:``,imports:{},types:{}}})),Jp,Yp=e((()=>{Jp={name:`zig-wasm`,title:window.deps.translateString(`templates.starter.zig-wasm`,`Zig (Wasm) Starter`),thumbnail:`assets/templates/zig.svg`,activeEditor:`script`,markup:{language:`html`,content:`<div class="container">
  <h1>Hello, <span id="name">World</span>!</h1>
  <img class="logo" alt="logo" src="{{ __livecodes_baseUrl__ }}assets/templates/zig.svg" />
  <p>You clicked <span id="counter">0</span> times.</p>
  <button id="counter-button" disabled>Loading...</button>
</div>

<script>
  // set initial input
  livecodes.zig.input = "-1";

  addEventListener('load', async () => {
    const button = document.querySelector("#counter-button");

    // wait till loaded
    await livecodes.zig.loaded;

    // get initial output
    const initialOutput = livecodes.zig.output;
    update(initialOutput);

    button.onclick = async () => {
      button.disabled = true;
      // run with new input
      const {output, error, exitCode} = await livecodes.zig.run(window.count);
      update(output);
    };

    function update(output) {
      const counter = document.querySelector("#counter");
      const name = document.querySelector("#name");

      const [title, count] = output.split('\\n');

      if (!isNaN(Number(count))) {
        window.count = count;
        counter.innerText = window.count;
      }
      if (title) {
        name.innerText = title;
      }
      button.innerText = "Click me";
      button.disabled = false;
    }
  });
<\/script>
`},style:{language:`css`,content:`.container,
.container button {
  text-align: center;
  font: 1em sans-serif;
}
.logo {
  width: 150px;
}
`},script:{language:`zig-wasm`,content:`const std = @import("std");

pub fn main() !void {
    const stdout = std.io.getStdOut().writer();
    const stdin = std.io.getStdIn().reader();

    const title = "Zig";
    try stdout.print("{s}\\n", .{title});

    var buf: [100]u8 = undefined;
    const input = try stdin.readUntilDelimiterOrEof(&buf, '\\n');
    const count = try std.fmt.parseInt(i32, input.?, 10);
    try stdout.print("{}\\n", .{count + 1});
}
`}}})),Xp,Zp=e((()=>{Ql(),eu(),nu(),iu(),ou(),cu(),uu(),fu(),mu(),gu(),vu(),Cu(),Tu(),Du(),ku(),ju(),Nu(),Fu(),Lu(),zu(),Vu(),Uu(),Gu(),qu(),Yu(),Zu(),$u(),td(),rd(),ad(),sd(),ld(),dd(),pd(),hd(),_d(),bd(),Sd(),wd(),Ed(),Od(),Ad(),Md(),Pd(),Id(),Rd(),Bd(),Hd(),Wd(),Kd(),Jd(),Xd(),Qd(),ef(),nf(),af(),sf(),lf(),df(),pf(),hf(),_f(),yf(),xf(),Cf(),Tf(),Df(),kf(),jf(),Nf(),Ff(),Lf(),zf(),Vf(),Uf(),Gf(),qf(),Yf(),Zf(),$f(),tp(),rp(),ap(),sp(),lp(),dp(),pp(),hp(),_p(),yp(),xp(),Cp(),Tp(),Dp(),kp(),jp(),Np(),Fp(),Lp(),zp(),Vp(),Up(),Gp(),qp(),Yp(),Xp=[lu,Ld,Pp,Xf,Jf,Hp,$l,Rf,wp,vp,$d,Sp,uf,ff,Op,gp,Ku,hu,au,np,cf,Ud,su,qd,Vd,zd,Wu,Af,Wp,Mu,tf,_u,wu,kd,nd,ep,Qf,Sf,bf,gf,vf,Ru,wf,Nd,jd,mp,Hf,Wf,Kf,ip,op,xd,Cd,Mf,Pf,Iu,bu,xu,Su,Au,fd,Hu,ed,id,Rp,cp,up,Ep,Jp,Fd,Bu,du,Bp,md,gd,od,Td,Dd,fp,Pu,Eu,Ou,yd,Of,rf,of,Mp,cd,Gd,Yd,Ap,Zl,Ef,ru,Kp,tu,bp,If,Qu,Bf,mf,pu,Xu,Ju,ud,Zd,Ip]})),Qp=e((()=>{Jl(),Xl(),Gl(),Zp()})),$p,em=e((()=>{$p=`monaco:active4d.monaco:all-hallows-eve.monaco:amy.monaco:birds-of-paradise.monaco:blackboard.monaco:brilliance-black.monaco:brilliance-dull.monaco:catppuccin-latte.monaco:catppuccin-frappe.monaco:catppuccin-macchiato.monaco:catppuccin-mocha.monaco:chrome-devtools.monaco:clouds-midnight.monaco:clouds.monaco:cobalt.monaco:cobalt2.monaco:dawn.monaco:dracula.monaco:dreamweaver.monaco:eiffel.monaco:espresso-libre.monaco:github.monaco:github-dark.monaco:github-light.monaco:hc-black.monaco:hc-light.monaco:idle.monaco:idlefingers.monaco:iplastic.monaco:katzenmilch.monaco:krtheme.monaco:kuroir.monaco:lazy.monaco:magicwb-amiga.monaco:merbivore-soft.monaco:merbivore.monaco:monochrome.monaco:monochrome-dark.monaco:monoindustrial.monaco:monokai.monaco:monokai-bright.monaco:night-owl.monaco:nord.monaco:oceanic-next.monaco:pastels-on-dark.monaco:slush-and-poppies.monaco:solarized-dark.monaco:solarized-light.monaco:spacecadet.monaco:sunburst.monaco:textmate-mac-classic.monaco:tomorrow.monaco:tomorrow-night.monaco:tomorrow-night-blue.monaco:tomorrow-night-bright.monaco:tomorrow-night-eighties.monaco:twilight.monaco:upstream-sunburst.monaco:vibrant-ink.monaco:vs.monaco:vs-dark.monaco:xcode-default.monaco:zenburnesque.monaco:active4d.monaco:all-hallows-eve.monaco:amy.monaco:birds-of-paradise.monaco:blackboard.monaco:brilliance-black.monaco:brilliance-dull.monaco:catppuccin-latte.monaco:catppuccin-frappe.monaco:catppuccin-macchiato.monaco:catppuccin-mocha.monaco:chrome-devtools.monaco:clouds-midnight.monaco:clouds.monaco:cobalt.monaco:cobalt2.monaco:dawn.monaco:dracula.monaco:dreamweaver.monaco:eiffel.monaco:espresso-libre.monaco:github.monaco:github-dark.monaco:github-light.monaco:hc-black.monaco:hc-light.monaco:idle.monaco:idlefingers.monaco:iplastic.monaco:katzenmilch.monaco:krtheme.monaco:kuroir.monaco:lazy.monaco:magicwb-amiga.monaco:merbivore-soft.monaco:merbivore.monaco:monochrome.monaco:monochrome-dark.monaco:monoindustrial.monaco:monokai.monaco:monokai-bright.monaco:night-owl.monaco:nord.monaco:oceanic-next.monaco:pastels-on-dark.monaco:slush-and-poppies.monaco:solarized-dark.monaco:solarized-light.monaco:spacecadet.monaco:sunburst.monaco:textmate-mac-classic.monaco:tomorrow.monaco:tomorrow-night.monaco:tomorrow-night-blue.monaco:tomorrow-night-bright.monaco:tomorrow-night-eighties.monaco:twilight.monaco:upstream-sunburst.monaco:vibrant-ink.monaco:vs.monaco:vs-dark.monaco:xcode-default.monaco:zenburnesque.codemirror:amy.codemirror:aura.codemirror:ayu-light.codemirror:barf.codemirror:basic-light.codemirror:basic-dark.codemirror:bespin.codemirror:birds-of-paradise.codemirror:boys-and-girls.codemirror:catppuccin-latte.codemirror:catppuccin-frappe.codemirror:catppuccin-macchiato.codemirror:catppuccin-mocha.codemirror:clouds.codemirror:cobalt.codemirror:cm-light.codemirror:cool-glow.codemirror:dracula.codemirror:espresso.codemirror:github-dark.codemirror:github-light.codemirror:gruvbox-dark.codemirror:gruvbox-light.codemirror:material-dark.codemirror:material-light.codemirror:monochrome.codemirror:monochrome-dark.codemirror:noctis-lilac.codemirror:nord.codemirror:one-dark.codemirror:rose-pine-dawn.codemirror:smoothy.codemirror:solarized-dark.codemirror:solarized-light.codemirror:tokyo-night.codemirror:tokyo-night-day.codemirror:tokyo-night-storm.codemirror:tomorrow.codemirror:amy.codemirror:aura.codemirror:ayu-light.codemirror:barf.codemirror:basic-light.codemirror:basic-dark.codemirror:bespin.codemirror:birds-of-paradise.codemirror:boys-and-girls.codemirror:catppuccin-latte.codemirror:catppuccin-frappe.codemirror:catppuccin-macchiato.codemirror:catppuccin-mocha.codemirror:clouds.codemirror:cobalt.codemirror:cm-light.codemirror:cool-glow.codemirror:dracula.codemirror:espresso.codemirror:github-dark.codemirror:github-light.codemirror:gruvbox-dark.codemirror:gruvbox-light.codemirror:material-dark.codemirror:material-light.codemirror:monochrome.codemirror:monochrome-dark.codemirror:noctis-lilac.codemirror:nord.codemirror:one-dark.codemirror:rose-pine-dawn.codemirror:smoothy.codemirror:solarized-dark.codemirror:solarized-light.codemirror:tokyo-night.codemirror:tokyo-night-day.codemirror:tokyo-night-storm.codemirror:tomorrow.codejar:a11y-dark.codejar:atom-dark.codejar:base16-ateliersulphurpool-light.codejar:catppuccin-latte.codejar:catppuccin-frappe.codejar:catppuccin-macchiato.codejar:catppuccin-mocha.codejar:cb.codejar:coldark-cold.codejar:coldark-dark.codejar:coy.codejar:coy-without-shadows.codejar:darcula.codejar:dark.codejar:dracula.codejar:duotone-dark.codejar:duotone-earth.codejar:duotone-forest.codejar:duotone-light.codejar:duotone-sea.codejar:duotone-space.codejar:funky.codejar:ghcolors.codejar:gruvbox-dark.codejar:gruvbox-light.codejar:holi-theme.codejar:hopscotch.codejar:laserwave.codejar:lucario.codejar:material-dark.codejar:material-light.codejar:material-oceanic.codejar:monochrome.codejar:monochrome-dark.codejar:night-owl.codejar:nord.codejar:nord-2.codejar:okaidia.codejar:one-dark.codejar:one-light.codejar:pojoaque.codejar:shades-of-purple.codejar:solarized-dark-atom.codejar:solarized-light.codejar:synthwave84.codejar:tomorrow.codejar:twilight.codejar:vs.codejar:vsc-dark-plus.codejar:xonokai.codejar:z-touchs.codejar:a11y-dark.codejar:atom-dark.codejar:base16-ateliersulphurpool-light.codejar:catppuccin-latte.codejar:catppuccin-frappe.codejar:catppuccin-macchiato.codejar:catppuccin-mocha.codejar:cb.codejar:coldark-cold.codejar:coldark-dark.codejar:coy.codejar:coy-without-shadows.codejar:darcula.codejar:dark.codejar:dracula.codejar:duotone-dark.codejar:duotone-earth.codejar:duotone-forest.codejar:duotone-light.codejar:duotone-sea.codejar:duotone-space.codejar:funky.codejar:ghcolors.codejar:gruvbox-dark.codejar:gruvbox-light.codejar:holi-theme.codejar:hopscotch.codejar:laserwave.codejar:lucario.codejar:material-dark.codejar:material-light.codejar:material-oceanic.codejar:monochrome.codejar:monochrome-dark.codejar:night-owl.codejar:nord.codejar:nord-2.codejar:okaidia.codejar:one-dark.codejar:one-light.codejar:pojoaque.codejar:shades-of-purple.codejar:solarized-dark-atom.codejar:solarized-light.codejar:synthwave84.codejar:tomorrow.codejar:twilight.codejar:vs.codejar:vsc-dark-plus.codejar:xonokai.codejar:z-touchs`.split(`.`)})),$,tm,nm,rm=e((()=>{Kl(),Qp(),em(),$=(e,t=ql)=>{let n,r,i,a=e.split(`__`);a.length===2?[n,i]=a:[n,r,i]=a;let o=e=>typeof e==`string`?`text`:typeof e,s=r==null?t?.[i]:t?.[r]?.[i];return{table:{category:n,defaultValue:{summary:JSON.stringify(s,null,2)},...r?{subcategory:r}:{}},name:i,control:o(s),required:!1}},tm={config__title:{...$(`config__title`),description:`Project title. This is used as [result page](https://livecodes.io/docs/features/result) title and title meta tag.`,type:`string`,control:`text`},config__description:{...$(`config__description`),description:`Project description. Used in [result page](https://livecodes.io/docs/features/result) description meta tag.`,type:`string`,control:`text`},config__head:{...$(`config__head`),description:"Content added to the [result page](https://livecodes.io/docs/features/result) `<head>` element.",type:`string`,control:`text`},config__htmlAttrs:{...$(`config__htmlAttrs`),description:'Attributes added to the result page `<html>` element. It can be an object or a string.\n\nExample: `{ lang: "en", class: "dark" }` or `\'lang="en" class="dark"\'`, become `<html lang="en" class="dark">`.',type:`string`,control:`text`},config__tags:{...$(`config__tags`),description:`(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)

Project tags. Used in project filter and search.`,type:{name:`array`,value:[]},control:`object`},config__autoupdate:{...$(`config__autoupdate`),description:"If `true`, the result page is automatically updated on code change, after a time `delay`.",type:`boolean`,control:`boolean`},config__autosave:{...$(`config__autosave`),description:"(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)\n\nIf `true`, the project is automatically saved on code change, after a time `delay`.",type:`boolean`,control:`boolean`},config__autotest:{...$(`config__autotest`),description:"If `true`, the project is watched for code changes which trigger tests to auto-run, after a time `delay`.",type:`boolean`,control:`boolean`},config__delay:{...$(`config__delay`),description:"Time delay (in milliseconds) following code change, after which the result page is updated (if `autoupdate` is true), tests are auto-run (if `autotest` is true), and the project is saved (if `autosave` is true).",type:`number`,control:`number`},config__formatOnsave:{...$(`config__formatOnsave`),description:`(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)

If true, the code is automatically [formatted](https://livecodes.io/docs/features/code-format) on saving the project.`,type:`boolean`,control:`boolean`},config__view:{...$(`config__view`),description:`The [default view](https://livecodes.io/docs/features/default-view) for the playground.`,type:`string`,control:`inline-radio`,options:[`split`,`editor`,`result`]},config__mode:{...$(`config__mode`),description:`Sets the [display mode](https://livecodes.io/docs/features/display-modes).`,type:`string`,control:`inline-radio`,options:[`full`,`focus`,`simple`,`lite`,`result`,`editor`,`codeblock`]},config__theme:{...$(`config__theme`),description:`Sets the app [theme](https://livecodes.io/docs/features/themes) to light/dark mode.`,type:`string`,control:`inline-radio`,options:[`light`,`dark`]},config__themeColor:{...$(`config__themeColor`),description:`A string representing a CSS color value, used to set the app [theme color](https://livecodes.io/docs/features/themes).`,type:`string`,control:`color`},config__layout:{...$(`config__layout`),description:'Sets the app layout to horizontal or vertical. If set to `"responsive"` (the default) or `undefined`, the layout is vertical in small screens when the playground height is larger than its width, otherwise horizontal.',type:`string`,control:`inline-radio`,options:[`responsive`,`vertical`,`horizontal`]},config__editorTheme:{...$(`config__editorTheme`),description:`Sets the [code editor themes](https://livecodes.io/docs/configuration/configuration-object#editortheme).`,type:`string`,control:`select`,options:$p},config__appLanguage:{...$(`config__appLanguage`),description:'Spoken language code that sets the app UI language (e.g. `"ar"`, `"zh-CN"`). Used in translations for internationalization. If `undefined` (the default), the language is automatically detected based on the user\'s browser settings and falls back to English, if detection fails or the language is not supported.',type:`string`,control:`select`,options:Object.values(Yl),mapping:Object.keys(Yl).reduce((e,t)=>(e[Yl[t]]=t,e),{})},config__recoverUnsaved:{...$(`config__recoverUnsaved`),description:`(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)

Enables recovering last unsaved project when the app is reopened.`,type:`boolean`,control:`boolean`},config__showSpacing:{...$(`config__showSpacing`),description:`Enables [showing element spacing](https://livecodes.io/docs/features/result#show-spacings) in the result page.`,type:`boolean`,control:`boolean`},config__welcome:{...$(`config__welcome`),description:`(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)

If \`true\`, the [welcome screen](https://livecodes.io/docs/features/welcome) is displayed when the app loads.`,type:`boolean`,control:`boolean`},config__readonly:{...$(`config__readonly`),description:"If `true`, editors are loaded in read-only mode, where the user is not allowed to change the code.\n\nBy default, when `readonly` is set to `true`, the light-weight code editor [CodeJar](https://livecodes.io/docs/features/editor-settings#code-editor) is used. If you wish to use another editor, set the `editor` property.",type:`boolean`,control:`boolean`},config__allowLangChange:{...$(`config__allowLangChange`),description:`(Only in the [standalone app](https://livecodes.io/docs/getting-started#standalone-app), not in embedded playgrounds)

If \`false\`, the UI will not show the menu that allows changing editor language.`,type:`boolean`,control:`boolean`},config__activeEditor:{...$(`config__activeEditor`),description:`Selects the active editor to show.`,type:`string`,control:`inline-radio`,options:[`markup`,`style`,`script`]},config__languages:{...$(`config__languages`),description:`List of enabled languages.`,type:{name:`array`,value:[]},control:`object`},config__markup__language:{...$(`config__markup__language`),description:'Sets the markup editor language. This can be a language name, extension or alias (as defined in [language documentations](https://livecodes.io/docs/languages/)). (e.g. `"markdown"`, `"md"`)',type:`string`,control:`select`,options:X.filter(e=>e.editor===`markup`).map(e=>e.name)},config__markup__content:{...$(`config__markup__content`),description:`The initial content of the markup code editor.`,type:`string`,control:`text`},config__markup__contentUrl:{...$(`config__markup__contentUrl`),description:"A URL to load `content` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `content` property had no value.",type:`string`,control:`text`},config__markup__hiddenContent:{...$(`config__markup__hiddenContent`),description:`Hidden content that gets evaluated without being visible in the code editor. This can be useful in embedded playgrounds (e.g. for adding helper functions, utilities or tests).`,type:`string`,control:`text`},config__markup__hiddenContentUrl:{...$(`config__markup__hiddenContentUrl`),description:"A URL to load `hiddenContent` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `hiddenContent` property had no value.",type:`string`,control:`text`},config__markup__foldedLines:{...$(`config__markup__foldedLines`),description:"Lines that get folded when the editor loads. The code can be unfolded by clicking on arrow beside the line. This can be useful for less relevant code in embedded playgrounds. Example: `[{from: 1, to: 3}, {from: 5, to: 7}]`",type:{name:`array`,value:[]},control:`object`},config__markup__title:{...$(`config__markup__title`),description:`If set, this is used as the title of the editor in the UI, overriding the default title set to the language name (e.g. "index.html" can be used instead of "HTML").`,type:`string`,control:`text`},config__markup__hideTitle:{...$(`config__markup__hideTitle`),description:"If `true`, the code editor tab is hidden, however its code is still evaluated. This can be useful in embedded playgrounds (e.g. for hiding unnecessary code).",type:`boolean`,control:`boolean`},config__markup__order:{...$(`config__markup__order`),description:`The order of the editor in the UI.`,type:`number`,control:`text`},config__markup__selector:{...$(`config__markup__selector`),description:"A CSS selector to load `content` from [DOM import](https://livecodes.io/docs/features/import#import-code-from-dom).",type:`string`,control:`text`},config__markup__position:{...$(`config__markup__position`),description:"The initial position of the cursor in the markup code editor. Example: `{lineNumber: 5, column: 10}`",type:{name:`object`,value:{}},control:`object`},config__style__language:{...$(`config__style__language`),description:'Sets the style editor language. This can be a language name, extension or alias (as defined in [language documentations](https://livecodes.io/docs/languages/)). (e.g. `"css"`, `"scss"`)',type:`string`,control:`select`,options:X.filter(e=>e.editor===`style`).map(e=>e.name)},config__style__content:{...$(`config__style__content`),description:`The initial content of the style code editor.`,type:`string`,control:`text`},config__style__contentUrl:{...$(`config__style__contentUrl`),description:"A URL to load `content` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `content` property had no value.",type:`string`,control:`text`},config__style__hiddenContent:{...$(`config__style__hiddenContent`),description:`Hidden content that gets evaluated without being visible in the code editor. This can be useful in embedded playgrounds (e.g. for adding helper functions, utilities or tests).`,type:`string`,control:`text`},config__style__hiddenContentUrl:{...$(`config__style__hiddenContentUrl`),description:"A URL to load `hiddenContent` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `hiddenContent` property had no value.",type:`string`,control:`text`},config__style__foldedLines:{...$(`config__style__foldedLines`),description:"Lines that get folded when the editor loads. The code can be unfolded by clicking on arrow beside the line. This can be useful for less relevant code in embedded playgrounds. Example: `[{from: 1, to: 3}, {from: 5, to: 7}]`",type:{name:`array`,value:[]},control:`object`},config__style__title:{...$(`config__style__title`),description:`If set, this is used as the title of the editor in the UI, overriding the default title set to the language name (e.g. "styles.css" can be used instead of "CSS").`,type:`string`,control:`text`},config__style__hideTitle:{...$(`config__style__hideTitle`),description:"If `true`, the code editor tab is hidden, however its code is still evaluated. This can be useful in embedded playgrounds (e.g. for hiding unnecessary code).",type:`boolean`,control:`boolean`},config__style__order:{...$(`config__style__order`),description:`The order of the editor in the UI.`,type:`number`,control:`text`},config__style__selector:{...$(`config__style__selector`),description:"A CSS selector to load `content` from [DOM import](https://livecodes.io/docs/features/import#import-code-from-dom).",type:`string`,control:`text`},config__style__position:{...$(`config__style__position`),description:"The initial position of the cursor in the markup code editor. Example: `{lineNumber: 5, column: 10}`",type:{name:`object`,value:{}},control:`object`},config__script__language:{...$(`config__script__language`),description:'Sets the script editor language. This can be a language name, extension or alias (as defined in [language documentations](https://livecodes.io/docs/languages/)). (e.g. `"javascript"`, `"js"`)',type:`string`,control:`select`,options:X.filter(e=>e.editor===`script`).map(e=>e.name)},config__script__content:{...$(`config__script__content`),description:`The initial content of the script code editor.`,type:`string`,control:`text`},config__script__contentUrl:{...$(`config__script__contentUrl`),description:"A URL to load `content` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `content` property had no value.",type:`string`,control:`text`},config__script__hiddenContent:{...$(`config__script__hiddenContent`),description:`Hidden content that gets evaluated without being visible in the code editor. This can be useful in embedded playgrounds (e.g. for adding helper functions, utilities or tests).`,type:`string`,control:`text`},config__script__hiddenContentUrl:{...$(`config__script__hiddenContentUrl`),description:"A URL to load `hiddenContent` from. It has to be a valid URL that is CORS-enabled. The URL is only fetched if `hiddenContent` property had no value.",type:`string`,control:`text`},config__script__foldedLines:{...$(`config__script__foldedLines`),description:"Lines that get folded when the editor loads. The code can be unfolded by clicking on arrow beside the line. This can be useful for less relevant code in embedded playgrounds. Example: `[{from: 1, to: 3}, {from: 5, to: 7}]`",type:{name:`array`,value:[]},control:`object`},config__script__title:{...$(`config__script__title`),description:`If set, this is used as the title of the editor in the UI, overriding the default title set to the language name (e.g. "Python" can be used instead of "Py (Wasm)").`,type:`string`,control:`text`},config__script__hideTitle:{...$(`config__script__hideTitle`),description:"If `true`, the code editor tab is hidden, however its code is still evaluated. This can be useful in embedded playgrounds (e.g. for hiding unnecessary code).",type:`boolean`,control:`boolean`},config__script__order:{...$(`config__script__order`),description:`The order of the editor in the UI.`,type:`number`,control:`text`},config__script__selector:{...$(`config__script__selector`),description:"A CSS selector to load `content` from [DOM import](https://livecodes.io/docs/features/import#import-code-from-dom).",type:`string`,control:`text`},config__script__position:{...$(`config__script__position`),description:"The initial position of the cursor in the markup code editor. Example: `{lineNumber: 5, column: 10}`",type:{name:`object`,value:{}},control:`object`},config__stylesheets:{...$(`config__stylesheets`),description:`List of URLs for [external stylesheets](https://livecodes.io/docs/features/external-resources) to add to the [result page](https://livecodes.io/docs/features/result).`,type:{name:`array`,value:[]},control:`object`},config__scripts:{...$(`config__scripts`),description:`List of URLs for [external scripts](https://livecodes.io/docs/features/external-resources) to add to the [result page](https://livecodes.io/docs/features/result).`,type:{name:`array`,value:[]},control:`object`},config__cssPreset:{...$(`config__cssPreset`),description:`The [CSS preset](https://livecodes.io/docs/features/external-resources#css-presets) to use.`,type:`string`,control:`inline-radio`,options:[`normalize.css`,`reset-css`]},config__imports:{...$(`config__imports`),description:`Allows specifying custom import maps for [module imports](https://livecodes.io/docs/features/module-resolution#custom-module-resolution) ([more info](https://livecodes.io/docs/configuration/configuration-object#imports)).`,type:{name:`object`,value:{}},control:`object`},config__types:{...$(`config__types`),description:`Allows providing custom TypeScript type declarations for better editor intellisense ([more info](https://livecodes.io/docs/configuration/configuration-object#types)).`,type:{name:`object`,value:{}},control:`object`},config__tests__language:{...$(`config__tests__language`),description:'Sets the tests editor language. This can be a language name, extension or alias (as defined in [language documentations](https://livecodes.io/docs/languages/)). (e.g. `"typescript"`, `"ts"`)',type:`string`,control:`select`,options:X.filter(e=>e.editor===`script`).map(e=>e.name)},config__tests__content:{...$(`config__tests__content`),description:`The content of the tests code editor.`,type:`string`,control:`text`},config__tools__enabled:{...$(`config__tools__enabled`),description:'Enables/disables the [tools pane](https://livecodes.io/docs/features/tools-pane). It can be an array of tools to enable or `"all"` to enable all tools.',type:{name:`Array<'console' | 'compiled' | 'tests'> | 'all'`,value:[]}},config__tools__active:{...$(`config__tools__active`),description:`Sets the active tool in the [tools pane](https://livecodes.io/docs/features/tools-pane).`,type:`string`,control:`inline-radio`,options:[`console`,`compiled`,`tests`]},config__tools__status:{...$(`config__tools__status`),description:`Sets the status of the [tools pane](https://livecodes.io/docs/features/tools-pane).`,type:`string`,control:`inline-radio`,options:[`full`,`closed`,`open`,`none`]},config__zoom:{...$(`config__zoom`),description:`Sets result page [zoom level](https://livecodes.io/docs/features/result#result-page-zoom).`,type:`number`,control:`inline-radio`,options:[1,.5,.25]},config__processors:{...$(`config__processors`),description:`List of enabled [CSS processors](https://livecodes.io/docs/features/css#css-processors).`,type:{name:`array`,value:[]},control:`object`},config__customSettings:{...$(`config__customSettings`),description:`Defines [custom settings](https://livecodes.io/docs/advanced/custom-settings) for the current project.`,type:{name:`object`,value:{}},control:`object`},config__editor:{...$(`config__editor`),description:'Selects the [code editor](https://livecodes.io/docs/features/editor-settings#code-editor) to use.\n\nIf `undefined` (the default):<br />\nMonaco editor is used on desktop,<br />\nCodeMirror is used on mobile and in `simple` mode,<br />\nwhile CodeJar is used in [`codeblock` mode](https://livecodes.io/docs/features/display-modes#codeblock), in [`lite` mode](https://livecodes.io/docs/features/lite) and in `readonly` playgrounds.<br />\n\nIf set to `"auto"`, Monaco editor is used on desktop and CodeMirror is used on mobile regardless of other settings.',type:`string`,control:`inline-radio`,options:[`monaco`,`codemirror`,`codejar`,`auto`]},config__fontFamily:{...$(`config__fontFamily`),description:`Sets the code editor font family.`,type:`string`,control:`text`},config__fontSize:{...$(`config__fontSize`),description:"Sets the code editor font size.\n\nIf `undefined` (the default), the font size is set to `14` for the full app and `12` for embeds.",type:`number`,control:`number`},config__useTabs:{...$(`config__useTabs`),description:"If `true`, lines are indented with tabs instead of spaces. Also used in [code formatting](https://livecodes.io/docs/features/code-format).",type:`boolean`,control:`boolean`},config__tabSize:{...$(`config__useTabs`),description:`The number of spaces per indentation-level. Also used in [code formatting](https://livecodes.io/docs/features/code-format).`,type:`number`,control:`number`},config__lineNumbers:{...$(`config__lineNumbers`),description:'Shows line numbers in code editor. If set to `"relative"`, line numbers are shown relative to the current line. This can be useful with `vim` mode.',type:`boolean`,control:`inline-radio`,options:[`true`,`false`,`relative`],mapping:{true:!0,false:!1,relative:`relative`}},config__wordWrap:{...$(`config__wordWrap`),description:`Enables word-wrap for long lines.`,type:`boolean`,control:`boolean`},config__closeBrackets:{...$(`config__closeBrackets`),description:`Use auto-complete to close brackets and quotes.`,type:`boolean`,control:`boolean`},config__foldRegions:{...$(`config__foldRegions`),description:"When set to `true`, regions marked by `#region` and `#endregion` comments are folded when the project is loaded.",type:`boolean`,control:`boolean`},config__semicolons:{...$(`config__semicolons`),description:`Configures Prettier code formatter to use semi-colons.`,type:`boolean`,control:`boolean`},config__singleQuote:{...$(`config__singleQuote`),description:`Configures Prettier [code formatter](https://livecodes.io/docs/features/code-format) to use single quotes instead of double quotes.`,type:`boolean`,control:`boolean`},config__trailingComma:{...$(`config__trailingComma`),description:`Configures Prettier [code formatter](https://livecodes.io/docs/features/code-format) to use trailing commas.`,type:`boolean`,control:`boolean`},config__minimap:{...$(`config__minimap`),description:`Enables minimap in code editor.`,type:`boolean`,control:`boolean`},config__emmet:{...$(`config__emmet`),description:`Enables [Emmet](https://livecodes.io/docs/features/editor-settings#emmet).`,type:`boolean`,control:`boolean`},config__editorMode:{...$(`config__editorMode`),description:`Sets [editor mode](https://livecodes.io/docs/features/editor-settings#editor-modes).`,type:`string`,control:`inline-radio`,options:[`vim`,`emacs`]},config__disableHomeLink:{...$(`config__disableHomeLink`),description:'If `true`, the link on LiveCodes logo ("Edit on LiveCodes") is disabled in [embeds](https://livecodes.io/docs/features/embeds).',type:`boolean`,control:`boolean`}},nm={appUrl:{control:`text`,description:`Allows loading the playground from a custom URL (e.g. a [self-hosted app](https://livecodes.io/docs/features/self-hosting/) or a [permanent URL](https://livecodes.io/docs/features/permanent-url/)).`,type:`string`,required:!1,table:{category:`Embed Options`,defaultValue:{summary:`"https://livecodes.io"`}}},headless:{control:`boolean`,description:"When set to `true`, the playground is loaded in [headless mode](https://livecodes.io/docs/sdk/headless).",type:`boolean`,required:!1,table:{category:`Embed Options`,defaultValue:{summary:`false`}}},import:{control:`text`,description:`A resource to [import](https://livecodes.io/docs/features/import) (from any of the supported [sources](https://livecodes.io/docs/features/import#sources)).`,type:`string`,required:!1,table:{category:`Embed Options`}},loading:{control:`inline-radio`,description:`Sets how the playground loads.`,options:[`eager`,`lazy`,`click`],type:`string`,required:!1,table:{category:`Embed Options`,defaultValue:{summary:`"lazy"`,detail:`"eager": The playground loads immediately.
"lazy": A playground embedded low down in the page will not load until the user scrolls so that it approaches the viewport.
"click": The playground does not load automatically. Instead, a "Click-to-load" screen is shown.`}}},params:{control:`object`,description:`An object that represents [URL Query parameters](https://livecodes.io/docs/configuration/query-params), that can be used to configure the playground.`,type:{name:`object`,value:{}},required:!1,table:{category:`Embed Options`}},template:{control:`select`,description:`A [starter template](https://livecodes.io/docs/features/templates) to load.`,type:`string`,required:!1,table:{category:`Embed Options`},options:Xp.map(e=>e.name)},config:{table:{disable:!0}},...Object.keys(ql).filter(e=>!e.includes(`version`)).reduce((e,t)=>{let n=ql[t];return n&&typeof n==`object`&&[`markup`,`style`,`script`].includes(t)&&(n={contentUrl:void 0,hiddenContent:void 0,hiddenContentUrl:void 0,title:void 0,hideTitle:void 0,foldedLines:void 0,order:void 0,position:void 0,selector:void 0,...n}),`config__${t}`in tm?e[`config__${t}`]=tm[`config__${t}`]:n&&typeof n==`object`&&!Array.isArray(n)?Object.keys(n).forEach(n=>{e[`config__${t}__${n}`]=tm[`config__${t}__${n}`]||$(`config__${t}__${n}`)}):e[`config__${t}`]=$(`config__${t}`),e},{}),props:{control:`object`,required:!1,table:{readonly:!0,category:`Props`}},class:{control:`text`,type:`string`,required:!1,table:{category:`Styles`}},style:{control:`object`,required:!1,table:{category:`Styles`}},height:{control:`text`,type:`string`,required:!1,table:{category:`Styles`,defaultValue:{summary:`300px`}}}}})),im,am=e((()=>{im=location.hostname.startsWith(`localhost`)||location.hostname.startsWith(`127.0.0.1`)?`http://127.0.0.1:8080`:location.origin})),om=e((()=>{Kl(),rm(),Qp(),em(),am()})),sm,cm,lm,um=e((()=>{d(),i(),f(),om(),delete nm.class,delete nm.style,sm={component:`live-codes`,parameters:{layout:`fullscreen`},argTypes:nm},cm=e=>{let{params:t,height:n,class:r,style:i,...s}=e;return{args:{appUrl:im,...l(s,{delimiter:`__`}),...t?{params:t}:{},height:n,props:e},render:e=>{let t=u(e,{delimiter:`__`});return o`
        <live-codes
          app-url=${t.appUrl||im}
          loading=${t.loading||a}
          template=${t.template||a}
          height=${t.height||a}
          ?headless=${t.headless}
          .config=${t.config||a}
          .params=${t.params||a}
        ></live-codes>
      `},parameters:{docs:{source:{code:lm(e),language:`html`,type:`auto`,format:!0}}}}},lm=e=>{let{config:t,params:n,...r}=e,i=Object.entries(r).filter(([,e])=>e!=null).map(([e,t])=>{let n=e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`);return typeof t==`boolean`?t?n:null:`${n}="${t}"`}).filter(Boolean),a=i.length>0?`
  `+i.join(`
  `):``,o=[];return t&&o.push(`playground.config = ${JSON.stringify(t,null,2).split(`
`).join(`
  `)};`),n&&o.push(`playground.params = ${JSON.stringify(n,null,2).split(`
`).join(`
  `)};`),`
<live-codes${a}></live-codes>

<script type="module">
  import "livecodes/web-components";${o.length>0?`\n\n  const playground = document.querySelector("live-codes");\n  ${o.join(`
  `)}`:``}
<\/script>
`.trimStart()}})),dm=e((()=>{um()}));export{sm as n,cm as r,dm as t};