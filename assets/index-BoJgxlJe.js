(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const cf="divmaaer-theme";function uf(){var t;try{const e=localStorage.getItem(cf);if(e==="light"||e==="dark")return e}catch{}return(t=window.matchMedia)!=null&&t.call(window,"(prefers-color-scheme: light)").matches?"light":"dark"}function df(t,e=!1){if(document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme=t,e)try{localStorage.setItem(cf,t)}catch{}}/**
* @vue/shared v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Sc(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Et={},Rs=[],Kn=()=>{},ff=()=>!1,Ja=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Qa=t=>t.startsWith("onUpdate:"),jt=Object.assign,bc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Sp=Object.prototype.hasOwnProperty,St=(t,e)=>Sp.call(t,e),et=Array.isArray,Ps=t=>Pr(t)==="[object Map]",Vs=t=>Pr(t)==="[object Set]",hu=t=>Pr(t)==="[object Date]",it=t=>typeof t=="function",It=t=>typeof t=="string",Jn=t=>typeof t=="symbol",yt=t=>t!==null&&typeof t=="object",hf=t=>(yt(t)||it(t))&&it(t.then)&&it(t.catch),pf=Object.prototype.toString,Pr=t=>pf.call(t),bp=t=>Pr(t).slice(8,-1),mf=t=>Pr(t)==="[object Object]",Mc=t=>It(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,lr=Sc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),ja=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},Mp=/-\w/g,an=ja(t=>t.replace(Mp,e=>e.slice(1).toUpperCase())),yp=/\B([A-Z])/g,Hi=ja(t=>t.replace(yp,"-$1").toLowerCase()),eo=ja(t=>t.charAt(0).toUpperCase()+t.slice(1)),vo=ja(t=>t?`on${eo(t)}`:""),Wn=(t,e)=>!Object.is(t,e),va=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},gf=(t,e,n,i=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:i,value:n})},to=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let pu;const no=()=>pu||(pu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Yt(t){if(et(t)){const e={};for(let n=0;n<t.length;n++){const i=t[n],s=It(i)?wp(i):Yt(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(It(t)||yt(t))return t}const Tp=/;(?![^(]*\))/g,Ep=/:([^]+)/,Ap=/\/\*[^]*?\*\//g;function wp(t){const e={};return t.replace(Ap,"").split(Tp).forEach(n=>{if(n){const i=n.split(Ep);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function ht(t){let e="";if(It(t))e=t;else if(et(t))for(let n=0;n<t.length;n++){const i=ht(t[n]);i&&(e+=i+" ")}else if(yt(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Cp="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Rp=Sc(Cp);function _f(t){return!!t||t===""}function Pp(t,e){if(t.length!==e.length)return!1;let n=!0;for(let i=0;n&&i<t.length;i++)n=ki(t[i],e[i]);return n}function ki(t,e){if(t===e)return!0;let n=hu(t),i=hu(e);if(n||i)return n&&i?t.getTime()===e.getTime():!1;if(n=Jn(t),i=Jn(e),n||i)return t===e;if(n=et(t),i=et(e),n||i)return n&&i?Pp(t,e):!1;if(n=yt(t),i=yt(e),n||i){if(!n||!i)return!1;const s=Object.keys(t).length,r=Object.keys(e).length;if(s!==r)return!1;for(const a in t){const l=t.hasOwnProperty(a),c=e.hasOwnProperty(a);if(l&&!c||!l&&c||!ki(t[a],e[a]))return!1}}return String(t)===String(e)}function yc(t,e){return t.findIndex(n=>ki(n,e))}const vf=t=>!!(t&&t.__v_isRef===!0),G=t=>It(t)?t:t==null?"":et(t)||yt(t)&&(t.toString===pf||!it(t.toString))?vf(t)?G(t.value):JSON.stringify(t,xf,2):String(t),xf=(t,e)=>vf(e)?xf(t,e.value):Ps(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,s],r)=>(n[xo(i,r)+" =>"]=s,n),{})}:Vs(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>xo(n))}:Jn(e)?xo(e):yt(e)&&!et(e)&&!mf(e)?String(e):e,xo=(t,e="")=>{var n;return Jn(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ht;class Dp{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ht&&(Ht.active?(this.parent=Ht,this.index=(Ht.scopes||(Ht.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}const i=this.effects.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}}run(e){if(this._active){const n=Ht;try{return Ht=this,e()}finally{Ht=n}}}on(){++this._on===1&&(this.prevScope=Ht,Ht=this)}off(){if(this._on>0&&--this._on===0){if(Ht===this)Ht=this.prevScope;else{let e=Ht;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(n=0,i=s.length;n<i;n++)s[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Ip(){return Ht}let Ct;const So=new WeakSet;class Sf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ht&&(Ht.active?Ht.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,So.has(this)&&(So.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Mf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,mu(this),yf(this);const e=Ct,n=Dn;Ct=this,Dn=!0;try{return this.fn()}finally{Tf(this),Ct=e,Dn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ac(e);this.deps=this.depsTail=void 0,mu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?So.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){gl(this)&&this.run()}get dirty(){return gl(this)}}let bf=0,cr,ur;function Mf(t,e=!1){if(t.flags|=8,e){t.next=ur,ur=t;return}t.next=cr,cr=t}function Tc(){bf++}function Ec(){if(--bf>0)return;if(ur){let e=ur;for(ur=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;cr;){let e=cr;for(cr=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){t||(t=i)}e=n}}if(t)throw t}function yf(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Tf(t){let e,n=t.depsTail,i=n;for(;i;){const s=i.prevDep;i.version===-1?(i===n&&(n=s),Ac(i),Lp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}t.deps=e,t.depsTail=n}function gl(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Ef(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Ef(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===xr)||(t.globalVersion=xr,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!gl(t))))return;t.flags|=2;const e=t.dep,n=Ct,i=Dn;Ct=t,Dn=!0;try{yf(t);const s=t.fn(t._value);(e.version===0||Wn(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{Ct=n,Dn=i,Tf(t),t.flags&=-3}}function Ac(t,e=!1){const{dep:n,prevSub:i,nextSub:s}=t;if(i&&(i.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=i,t.nextSub=void 0),n.subs===t&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ac(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Lp(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Dn=!0;const Af=[];function Si(){Af.push(Dn),Dn=!1}function bi(){const t=Af.pop();Dn=t===void 0?!0:t}function mu(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Ct;Ct=void 0;try{e()}finally{Ct=n}}}let xr=0;class Up{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class wc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ct||!Dn||Ct===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ct)n=this.activeLink=new Up(Ct,this),Ct.deps?(n.prevDep=Ct.depsTail,Ct.depsTail.nextDep=n,Ct.depsTail=n):Ct.deps=Ct.depsTail=n,wf(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=Ct.depsTail,n.nextDep=void 0,Ct.depsTail.nextDep=n,Ct.depsTail=n,Ct.deps===n&&(Ct.deps=i)}return n}trigger(e){this.version++,xr++,this.notify(e)}notify(e){Tc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Ec()}}}function wf(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)wf(i)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const _l=new WeakMap,ts=Symbol(""),vl=Symbol(""),Sr=Symbol("");function $t(t,e,n){if(Dn&&Ct){let i=_l.get(t);i||_l.set(t,i=new Map);let s=i.get(n);s||(i.set(n,s=new wc),s.map=i,s.key=n),s.track()}}function di(t,e,n,i,s,r){const a=_l.get(t);if(!a){xr++;return}const l=c=>{c&&c.trigger()};if(Tc(),e==="clear")a.forEach(l);else{const c=et(t),o=c&&Mc(n);if(c&&n==="length"){const d=Number(i);a.forEach((f,h)=>{(h==="length"||h===Sr||!Jn(h)&&h>=d)&&l(f)})}else switch((n!==void 0||a.has(void 0))&&l(a.get(n)),o&&l(a.get(Sr)),e){case"add":c?o&&l(a.get("length")):(l(a.get(ts)),Ps(t)&&l(a.get(vl)));break;case"delete":c||(l(a.get(ts)),Ps(t)&&l(a.get(vl)));break;case"set":Ps(t)&&l(a.get(ts));break}}Ec()}function ds(t){const e=xt(t);return e===t?e:($t(e,"iterate",Sr),Tn(t)?e:e.map(Ln))}function io(t){return $t(t=xt(t),"iterate",Sr),t}function Hn(t,e){return Mi(t)?Ns(ns(t)?Ln(e):e):Ln(e)}const Np={__proto__:null,[Symbol.iterator](){return bo(this,Symbol.iterator,t=>Hn(this,t))},concat(...t){return ds(this).concat(...t.map(e=>et(e)?ds(e):e))},entries(){return bo(this,"entries",t=>(t[1]=Hn(this,t[1]),t))},every(t,e){return ti(this,"every",t,e,void 0,arguments)},filter(t,e){return ti(this,"filter",t,e,n=>n.map(i=>Hn(this,i)),arguments)},find(t,e){return ti(this,"find",t,e,n=>Hn(this,n),arguments)},findIndex(t,e){return ti(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return ti(this,"findLast",t,e,n=>Hn(this,n),arguments)},findLastIndex(t,e){return ti(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return ti(this,"forEach",t,e,void 0,arguments)},includes(...t){return Mo(this,"includes",t)},indexOf(...t){return Mo(this,"indexOf",t)},join(t){return ds(this).join(t)},lastIndexOf(...t){return Mo(this,"lastIndexOf",t)},map(t,e){return ti(this,"map",t,e,void 0,arguments)},pop(){return Ws(this,"pop")},push(...t){return Ws(this,"push",t)},reduce(t,...e){return gu(this,"reduce",t,e)},reduceRight(t,...e){return gu(this,"reduceRight",t,e)},shift(){return Ws(this,"shift")},some(t,e){return ti(this,"some",t,e,void 0,arguments)},splice(...t){return Ws(this,"splice",t)},toReversed(){return ds(this).toReversed()},toSorted(t){return ds(this).toSorted(t)},toSpliced(...t){return ds(this).toSpliced(...t)},unshift(...t){return Ws(this,"unshift",t)},values(){return bo(this,"values",t=>Hn(this,t))}};function bo(t,e,n){const i=io(t),s=i[e]();return i!==t&&!Tn(t)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=n(r.value)),r}),s}const Fp=Array.prototype;function ti(t,e,n,i,s,r){const a=io(t),l=a!==t&&!Tn(t),c=a[e];if(c!==Fp[e]){const f=c.apply(t,r);return l?Ln(f):f}let o=n;a!==t&&(l?o=function(f,h){return n.call(this,Hn(t,f),h,t)}:n.length>2&&(o=function(f,h){return n.call(this,f,h,t)}));const d=c.call(a,o,i);return l&&s?s(d):d}function gu(t,e,n,i){const s=io(t),r=s!==t&&!Tn(t);let a=n,l=!1;s!==t&&(r?(l=i.length===0,a=function(o,d,f){return l&&(l=!1,o=Hn(t,o)),n.call(this,o,Hn(t,d),f,t)}):n.length>3&&(a=function(o,d,f){return n.call(this,o,d,f,t)}));const c=s[e](a,...i);return l?Hn(t,c):c}function Mo(t,e,n){const i=xt(t);$t(i,"iterate",Sr);const s=i[e](...n);return(s===-1||s===!1)&&Pc(n[0])?(n[0]=xt(n[0]),i[e](...n)):s}function Ws(t,e,n=[]){Si(),Tc();const i=xt(t)[e].apply(t,n);return Ec(),bi(),i}const Op=Sc("__proto__,__v_isRef,__isVue"),Cf=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Jn));function Bp(t){Jn(t)||(t=String(t));const e=xt(this);return $t(e,"has",t),e.hasOwnProperty(t)}class Rf{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,i){if(n==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(s?r?Kp:Lf:r?If:Df).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const a=et(e);if(!s){let c;if(a&&(c=Np[n]))return c;if(n==="hasOwnProperty")return Bp}const l=Reflect.get(e,n,Qt(e)?e:i);if((Jn(n)?Cf.has(n):Op(n))||(s||$t(e,"get",n),r))return l;if(Qt(l)){const c=a&&Mc(n)?l:l.value;return s&&yt(c)?Sl(c):c}return yt(l)?s?Sl(l):Dr(l):l}}class Pf extends Rf{constructor(e=!1){super(!1,e)}set(e,n,i,s){let r=e[n];const a=et(e)&&Mc(n);if(!this._isShallow){const o=Mi(r);if(!Tn(i)&&!Mi(i)&&(r=xt(r),i=xt(i)),!a&&Qt(r)&&!Qt(i))return o||(r.value=i),!0}const l=a?Number(n)<e.length:St(e,n),c=Reflect.set(e,n,i,Qt(e)?e:s);return e===xt(s)&&c&&(l?Wn(i,r)&&di(e,"set",n,i):di(e,"add",n,i)),c}deleteProperty(e,n){const i=St(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&i&&di(e,"delete",n,void 0),s}has(e,n){const i=Reflect.has(e,n);return(!Jn(n)||!Cf.has(n))&&$t(e,"has",n),i}ownKeys(e){return $t(e,"iterate",et(e)?"length":ts),Reflect.ownKeys(e)}}class kp extends Rf{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Vp=new Pf,Hp=new kp,zp=new Pf(!0);const xl=t=>t,Vr=t=>Reflect.getPrototypeOf(t);function Gp(t,e,n){return function(...i){const s=this.__v_raw,r=xt(s),a=Ps(r),l=t==="entries"||t===Symbol.iterator&&a,c=t==="keys"&&a,o=s[t](...i),d=n?xl:e?Ns:Ln;return!e&&$t(r,"iterate",c?vl:ts),jt(Object.create(o),{next(){const{value:f,done:h}=o.next();return h?{value:f,done:h}:{value:l?[d(f[0]),d(f[1])]:d(f),done:h}}})}}function Hr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Wp(t,e){const n={get(s){const r=this.__v_raw,a=xt(r),l=xt(s);t||(Wn(s,l)&&$t(a,"get",s),$t(a,"get",l));const{has:c}=Vr(a),o=e?xl:t?Ns:Ln;if(c.call(a,s))return o(r.get(s));if(c.call(a,l))return o(r.get(l));r!==a&&r.get(s)},get size(){const s=this.__v_raw;return!t&&$t(xt(s),"iterate",ts),s.size},has(s){const r=this.__v_raw,a=xt(r),l=xt(s);return t||(Wn(s,l)&&$t(a,"has",s),$t(a,"has",l)),s===l?r.has(s):r.has(s)||r.has(l)},forEach(s,r){const a=this,l=a.__v_raw,c=xt(l),o=e?xl:t?Ns:Ln;return!t&&$t(c,"iterate",ts),l.forEach((d,f)=>s.call(r,o(d),o(f),a))}};return jt(n,t?{add:Hr("add"),set:Hr("set"),delete:Hr("delete"),clear:Hr("clear")}:{add(s){const r=xt(this),a=Vr(r),l=xt(s),c=!e&&!Tn(s)&&!Mi(s)?l:s;return a.has.call(r,c)||Wn(s,c)&&a.has.call(r,s)||Wn(l,c)&&a.has.call(r,l)||(r.add(c),di(r,"add",c,c)),this},set(s,r){!e&&!Tn(r)&&!Mi(r)&&(r=xt(r));const a=xt(this),{has:l,get:c}=Vr(a);let o=l.call(a,s);o||(s=xt(s),o=l.call(a,s));const d=c.call(a,s);return a.set(s,r),o?Wn(r,d)&&di(a,"set",s,r):di(a,"add",s,r),this},delete(s){const r=xt(this),{has:a,get:l}=Vr(r);let c=a.call(r,s);c||(s=xt(s),c=a.call(r,s)),l&&l.call(r,s);const o=r.delete(s);return c&&di(r,"delete",s,void 0),o},clear(){const s=xt(this),r=s.size!==0,a=s.clear();return r&&di(s,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Gp(s,t,e)}),n}function Cc(t,e){const n=Wp(t,e);return(i,s,r)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?i:Reflect.get(St(n,s)&&s in i?n:i,s,r)}const Xp={get:Cc(!1,!1)},qp={get:Cc(!1,!0)},Yp={get:Cc(!0,!1)};const Df=new WeakMap,If=new WeakMap,Lf=new WeakMap,Kp=new WeakMap;function $p(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Dr(t){return Mi(t)?t:Rc(t,!1,Vp,Xp,Df)}function Zp(t){return Rc(t,!1,zp,qp,If)}function Sl(t){return Rc(t,!0,Hp,Yp,Lf)}function Rc(t,e,n,i,s){if(!yt(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=s.get(t);if(r)return r;const a=$p(bp(t));if(a===0)return t;const l=new Proxy(t,a===2?i:n);return s.set(t,l),l}function ns(t){return Mi(t)?ns(t.__v_raw):!!(t&&t.__v_isReactive)}function Mi(t){return!!(t&&t.__v_isReadonly)}function Tn(t){return!!(t&&t.__v_isShallow)}function Pc(t){return t?!!t.__v_raw:!1}function xt(t){const e=t&&t.__v_raw;return e?xt(e):t}function Jp(t){return!St(t,"__v_skip")&&Object.isExtensible(t)&&gf(t,"__v_skip",!0),t}const Ln=t=>yt(t)?Dr(t):t,Ns=t=>yt(t)?Sl(t):t;function Qt(t){return t?t.__v_isRef===!0:!1}function fi(t){return Qp(t,!1)}function Qp(t,e){return Qt(t)?t:new jp(t,e)}class jp{constructor(e,n){this.dep=new wc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:xt(e),this._value=n?e:Ln(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,i=this.__v_isShallow||Tn(e)||Mi(e);e=i?e:xt(e),Wn(e,n)&&(this._rawValue=e,this._value=i?e:Ln(e),this.dep.trigger())}}function Da(t){return Qt(t)?t.value:t}const em={get:(t,e,n)=>e==="__v_raw"?t:Da(Reflect.get(t,e,n)),set:(t,e,n,i)=>{const s=t[e];return Qt(s)&&!Qt(n)?(s.value=n,!0):Reflect.set(t,e,n,i)}};function Uf(t){return ns(t)?t:new Proxy(t,em)}class tm{constructor(e,n,i){this.fn=e,this.setter=n,this._value=void 0,this.dep=new wc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=xr-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&Ct!==this)return Mf(this,!0),!0}get value(){const e=this.dep.track();return Ef(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function nm(t,e,n=!1){let i,s;return it(t)?i=t:(i=t.get,s=t.set),new tm(i,s,n)}const zr={},Ia=new WeakMap;let Ji;function im(t,e=!1,n=Ji){if(n){let i=Ia.get(n);i||Ia.set(n,i=[]),i.push(t)}}function sm(t,e,n=Et){const{immediate:i,deep:s,once:r,scheduler:a,augmentJob:l,call:c}=n,o=S=>s?S:Tn(S)||s===!1||s===0?hi(S,1):hi(S);let d,f,h,m,x=!1,p=!1;if(Qt(t)?(f=()=>t.value,x=Tn(t)):ns(t)?(f=()=>o(t),x=!0):et(t)?(p=!0,x=t.some(S=>ns(S)||Tn(S)),f=()=>t.map(S=>{if(Qt(S))return S.value;if(ns(S))return o(S);if(it(S))return c?c(S,2):S()})):it(t)?e?f=c?()=>c(t,2):t:f=()=>{if(h){Si();try{h()}finally{bi()}}const S=Ji;Ji=d;try{return c?c(t,3,[m]):t(m)}finally{Ji=S}}:f=Kn,e&&s){const S=f,E=s===!0?1/0:s;f=()=>hi(S(),E)}const g=Ip(),_=()=>{d.stop(),g&&g.active&&bc(g.effects,d)};if(r&&e){const S=e;e=(...E)=>{const y=S(...E);return _(),y}}let M=p?new Array(t.length).fill(zr):zr;const D=S=>{if(!(!(d.flags&1)||!d.dirty&&!S))if(e){const E=d.run();if(S||s||x||(p?E.some((y,A)=>Wn(y,M[A])):Wn(E,M))){h&&h();const y=Ji;Ji=d;try{const A=[E,M===zr?void 0:p&&M[0]===zr?[]:M,m];M=E,c?c(e,3,A):e(...A)}finally{Ji=y}}}else d.run()};return l&&l(D),d=new Sf(f),d.scheduler=a?()=>a(D,!1):D,m=S=>im(S,!1,d),h=d.onStop=()=>{const S=Ia.get(d);if(S){if(c)c(S,4);else for(const E of S)E();Ia.delete(d)}},e?i?D(!0):M=d.run():a?a(D.bind(null,!0),!0):d.run(),_.pause=d.pause.bind(d),_.resume=d.resume.bind(d),_.stop=_,_}function hi(t,e=1/0,n){if(e<=0||!yt(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Qt(t))hi(t.value,e,n);else if(et(t))for(let i=0;i<t.length;i++)hi(t[i],e,n);else if(Vs(t)||Ps(t))t.forEach(i=>{hi(i,e,n)});else if(mf(t)){for(const i in t)hi(t[i],e,n);for(const i of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,i)&&hi(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ir(t,e,n,i){try{return i?t(...i):t()}catch(s){so(s,e,n)}}function Un(t,e,n,i){if(it(t)){const s=Ir(t,e,n,i);return s&&hf(s)&&s.catch(r=>{so(r,e,n)}),s}if(et(t)){const s=[];for(let r=0;r<t.length;r++)s.push(Un(t[r],e,n,i));return s}}function so(t,e,n,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Et;if(e){let l=e.parent;const c=e.proxy,o=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const d=l.ec;if(d){for(let f=0;f<d.length;f++)if(d[f](t,c,o)===!1)return}l=l.parent}if(r){Si(),Ir(r,null,10,[t,c,o]),bi();return}}rm(t,n,s,i,a)}function rm(t,e,n,i=!0,s=!1){if(s)throw t;console.error(t)}const rn=[];let Vn=-1;const Ds=[];let Ui=null,Es=0;const Nf=Promise.resolve();let La=null;function Ff(t){const e=La||Nf;return t?e.then(this?t.bind(this):t):e}function am(t){let e=Vn+1,n=rn.length;for(;e<n;){const i=e+n>>>1,s=rn[i],r=br(s);r<t||r===t&&s.flags&2?e=i+1:n=i}return e}function Dc(t){if(!(t.flags&1)){const e=br(t),n=rn[rn.length-1];!n||!(t.flags&2)&&e>=br(n)?rn.push(t):rn.splice(am(e),0,t),t.flags|=1,Of()}}function Of(){La||(La=Nf.then(kf))}function om(t){if(!et(t))Ui&&t.id===-1?Ui.splice(Es+1,0,t):t.flags&1||(Ds.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Ds.push(t[e]);Of()}function _u(t,e,n=Vn+1){for(;n<rn.length;n++){const i=rn[n];if(i&&i.flags&2){if(t&&i.id!==t.uid)continue;rn.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Bf(t){if(Ds.length){const e=[...new Set(Ds)].sort((n,i)=>br(n)-br(i));if(Ds.length=0,Ui){for(let n=0;n<e.length;n++)Ui.push(e[n]);return}for(Ui=e,Es=0;Es<Ui.length;Es++){const n=Ui[Es];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Ui=null,Es=0}}const br=t=>t.id==null?t.flags&2?-1:1/0:t.id;function kf(t){try{for(Vn=0;Vn<rn.length;Vn++){const e=rn[Vn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Ir(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Vn<rn.length;Vn++){const e=rn[Vn];e&&(e.flags&=-2)}Vn=-1,rn.length=0,Bf(),La=null,(rn.length||Ds.length)&&kf()}}let mn=null,Vf=null;function Ua(t){const e=mn;return mn=t,Vf=t&&t.type.__scopeId||null,e}function lm(t,e=mn,n){if(!e||t._n)return t;const i=(...s)=>{i._d&&Ru(-1);const r=Ua(e),a=is.length;let l;try{l=t(...s)}finally{for(let c=is.length;c>a;c--)uh();Ua(r),i._d&&Ru(1)}return l};return i._n=!0,i._c=!0,i._d=!0,i}function Pe(t,e){if(mn===null)return t;const n=co(mn),i=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[r,a,l,c=Et]=e[s];r&&(it(r)&&(r={mounted:r,updated:r}),r.deep&&hi(a),i.push({dir:r,instance:n,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function Gi(t,e,n,i){const s=t.dirs,r=e&&e.dirs;for(let a=0;a<s.length;a++){const l=s[a];r&&(l.oldValue=r[a].value);let c=l.dir[i];c&&(Si(),Un(c,n,8,[t.el,l,t,e]),bi())}}function cm(t,e){if(Zt){let n=Zt.provides;const i=Zt.parent&&Zt.parent.provides;i===n&&(n=Zt.provides=Object.create(i)),n[t]=e}}function xa(t,e,n=!1){const i=cg();if(i||Is){let s=Is?Is._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&it(e)?e.call(i&&i.proxy):e}}const um=Symbol.for("v-scx"),dm=()=>xa(um);function dr(t,e,n){return Hf(t,e,n)}function Hf(t,e,n=Et){const{immediate:i,deep:s,flush:r,once:a}=n,l=jt({},n),c=e&&i||!e&&r!=="post";let o;if(Tr){if(r==="sync"){const m=dm();o=m.__watcherHandles||(m.__watcherHandles=[])}else if(!c){const m=()=>{};return m.stop=Kn,m.resume=Kn,m.pause=Kn,m}}const d=Zt;l.call=(m,x,p)=>Un(m,d,x,p);let f=!1;r==="post"?l.scheduler=m=>{un(m,d&&d.suspense)}:r!=="sync"&&(f=!0,l.scheduler=(m,x)=>{x?m():Dc(m)}),l.augmentJob=m=>{e&&(m.flags|=4),f&&(m.flags|=2,d&&(m.id=d.uid,m.i=d))};const h=sm(t,e,l);return Tr&&(o?o.push(h):c&&h()),h}function fm(t,e,n){const i=this.proxy,s=It(t)?t.includes(".")?zf(i,t):()=>i[t]:t.bind(i,i);let r;it(e)?r=e:(r=e.handler,n=e);const a=Lr(this),l=Hf(s,r.bind(i),n);return a(),l}function zf(t,e){const n=e.split(".");return()=>{let i=t;for(let s=0;s<n.length&&i;s++)i=i[n[s]];return i}}const hm=Symbol("_vte"),ro=t=>t.__isTeleport,yo=Symbol("_leaveCb");function pm(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==yi){e=n;break}}return e}function Gf(t){if(!Lc(t))return ro(t.type)&&t.children?pm(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&it(n.default))return n.default()}}function Ic(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;Ic(ro(n.type)&&Gf(n)||n,e)}else t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Wf(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function vu(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Na=new WeakMap;function fr(t,e,n,i,s=!1){if(et(t)){t.forEach((p,g)=>fr(p,e&&(et(e)?e[g]:e),n,i,s));return}if(hr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&fr(t,e,n,i.component.subTree);return}const r=i.shapeFlag&4?co(i.component):i.el,a=s?null:r,{i:l,r:c}=t,o=e&&e.r,d=l.refs===Et?l.refs={}:l.refs,f=l.setupState,h=xt(f),m=f===Et?ff:p=>vu(d,p)?!1:St(h,p),x=(p,g)=>!(g&&vu(d,g));if(o!=null&&o!==c){if(xu(e),It(o))d[o]=null,m(o)&&(f[o]=null);else if(Qt(o)){const p=e;x(o,p.k)&&(o.value=null),p.k&&(d[p.k]=null)}}if(it(c))Ir(c,l,12,[a,d]);else{const p=It(c),g=Qt(c);if(p||g){const _=()=>{if(t.f){const M=p?m(c)?f[c]:d[c]:x()||!t.k?c.value:d[t.k];if(s)et(M)&&bc(M,r);else if(et(M))M.includes(r)||M.push(r);else if(p)d[c]=[r],m(c)&&(f[c]=d[c]);else{const D=[r];x(c,t.k)&&(c.value=D),t.k&&(d[t.k]=D)}}else p?(d[c]=a,m(c)&&(f[c]=a)):g&&(x(c,t.k)&&(c.value=a),t.k&&(d[t.k]=a))};if(a){const M=()=>{_(),Na.delete(t)};M.id=-1,Na.set(t,M),un(M,n)}else xu(t),_()}}}function xu(t){const e=Na.get(t);e&&(e.flags|=8,Na.delete(t))}no().requestIdleCallback;no().cancelIdleCallback;const hr=t=>!!t.type.__asyncLoader,Lc=t=>t.type.__isKeepAlive;function mm(t,e){Xf(t,"a",e)}function gm(t,e){Xf(t,"da",e)}function Xf(t,e,n=Zt){const i=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(ao(e,i,n),n){let s=n.parent;for(;s&&s.parent;)Lc(s.parent.vnode)&&_m(i,e,n,s),s=s.parent}}function _m(t,e,n,i){const s=ao(e,t,i,!0);qf(()=>{bc(i[e],s)},n)}function ao(t,e,n=Zt,i=!1){if(n){const s=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...a)=>{Si();const l=Lr(n),c=Un(e,n,t,a);return l(),bi(),c});return i?s.unshift(r):s.push(r),r}}const Ei=t=>(e,n=Zt)=>{(!Tr||t==="sp")&&ao(t,(...i)=>e(...i),n)},vm=Ei("bm"),xm=Ei("m"),Sm=Ei("bu"),bm=Ei("u"),Mm=Ei("bum"),qf=Ei("um"),ym=Ei("sp"),Tm=Ei("rtg"),Em=Ei("rtc");function Am(t,e=Zt){ao("ec",t,e)}const wm="components";function To(t,e){return Rm(wm,t,!0,e)||t}const Cm=Symbol.for("v-ndc");function Rm(t,e,n=!0,i=!1){const s=mn||Zt;if(s){const r=s.type;{const l=pg(r,!1);if(l&&(l===e||l===an(e)||l===eo(an(e))))return r}const a=Su(s[t]||r[t],e)||Su(s.appContext[t],e);return!a&&i?r:a}}function Su(t,e){return t&&(t[e]||t[an(e)]||t[eo(an(e))])}function vt(t,e,n,i){let s;const r=n,a=et(t);if(a||It(t)){const l=a&&ns(t);let c=!1,o=!1;l&&(c=!Tn(t),o=Mi(t),t=io(t)),s=new Array(t.length);for(let d=0,f=t.length;d<f;d++)s[d]=e(c?o?Ns(Ln(t[d])):Ln(t[d]):t[d],d,void 0,r)}else if(typeof t=="number"){s=new Array(t);for(let l=0;l<t;l++)s[l]=e(l+1,l,void 0,r)}else if(yt(t))if(t[Symbol.iterator])s=Array.from(t,(l,c)=>e(l,c,void 0,r));else{const l=Object.keys(t);s=new Array(l.length);for(let c=0,o=l.length;c<o;c++){const d=l[c];s[c]=e(t[d],d,c,r)}}else s=[];return s}const bl=t=>t?ph(t)?co(t):bl(t.parent):null,pr=jt(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>bl(t.parent),$root:t=>bl(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Kf(t),$forceUpdate:t=>t.f||(t.f=()=>{Dc(t.update)}),$nextTick:t=>t.n||(t.n=Ff.bind(t.proxy)),$watch:t=>fm.bind(t)}),Eo=(t,e)=>t!==Et&&!t.__isScriptSetup&&St(t,e),Pm={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:i,data:s,props:r,accessCache:a,type:l,appContext:c}=t;if(e[0]!=="$"){const h=a[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return s[e];case 4:return n[e];case 3:return r[e]}else{if(Eo(i,e))return a[e]=1,i[e];if(s!==Et&&St(s,e))return a[e]=2,s[e];if(St(r,e))return a[e]=3,r[e];if(n!==Et&&St(n,e))return a[e]=4,n[e];Ml&&(a[e]=0)}}const o=pr[e];let d,f;if(o)return e==="$attrs"&&$t(t.attrs,"get",""),o(t);if((d=l.__cssModules)&&(d=d[e]))return d;if(n!==Et&&St(n,e))return a[e]=4,n[e];if(f=c.config.globalProperties,St(f,e))return f[e]},set({_:t},e,n){const{data:i,setupState:s,ctx:r}=t;return Eo(s,e)?(s[e]=n,!0):i!==Et&&St(i,e)?(i[e]=n,!0):St(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:s,props:r,type:a}},l){let c;return!!(n[l]||t!==Et&&l[0]!=="$"&&St(t,l)||Eo(e,l)||St(r,l)||St(i,l)||St(pr,l)||St(s.config.globalProperties,l)||(c=a.__cssModules)&&c[l])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:St(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function bu(t){return et(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Ml=!0;function Dm(t){const e=Kf(t),n=t.proxy,i=t.ctx;Ml=!1,e.beforeCreate&&Mu(e.beforeCreate,t,"bc");const{data:s,computed:r,methods:a,watch:l,provide:c,inject:o,created:d,beforeMount:f,mounted:h,beforeUpdate:m,updated:x,activated:p,deactivated:g,beforeDestroy:_,beforeUnmount:M,destroyed:D,unmounted:S,render:E,renderTracked:y,renderTriggered:A,errorCaptured:b,serverPrefetch:C,expose:I,inheritAttrs:U,components:z,directives:K,filters:B}=e;if(o&&Im(o,i,null),a)for(const H in a){const ae=a[H];it(ae)&&(i[H]=ae.bind(n))}if(s){const H=s.call(n,n);yt(H)&&(t.data=Dr(H))}if(Ml=!0,r)for(const H in r){const ae=r[H],j=it(ae)?ae.bind(n,n):it(ae.get)?ae.get.bind(n,n):Kn,ee=!it(ae)&&it(ae.set)?ae.set.bind(n):Kn,ce=Xn({get:j,set:ee});Object.defineProperty(i,H,{enumerable:!0,configurable:!0,get:()=>ce.value,set:Ae=>ce.value=Ae})}if(l)for(const H in l)Yf(l[H],i,n,H);if(c){const H=it(c)?c.call(n):c;Reflect.ownKeys(H).forEach(ae=>{cm(ae,H[ae])})}d&&Mu(d,t,"c");function ne(H,ae){et(ae)?ae.forEach(j=>H(j.bind(n))):ae&&H(ae.bind(n))}if(ne(vm,f),ne(xm,h),ne(Sm,m),ne(bm,x),ne(mm,p),ne(gm,g),ne(Am,b),ne(Em,y),ne(Tm,A),ne(Mm,M),ne(qf,S),ne(ym,C),et(I))if(I.length){const H=t.exposed||(t.exposed={});I.forEach(ae=>{Object.defineProperty(H,ae,{get:()=>n[ae],set:j=>n[ae]=j,enumerable:!0})})}else t.exposed||(t.exposed={});E&&t.render===Kn&&(t.render=E),U!=null&&(t.inheritAttrs=U),z&&(t.components=z),K&&(t.directives=K),C&&Wf(t)}function Im(t,e,n=Kn){et(t)&&(t=yl(t));for(const i in t){const s=t[i];let r;yt(s)?"default"in s?r=xa(s.from||i,s.default,!0):r=xa(s.from||i):r=xa(s),Qt(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:a=>r.value=a}):e[i]=r}}function Mu(t,e,n){Un(et(t)?t.map(i=>i.bind(e.proxy)):t.bind(e.proxy),e,n)}function Yf(t,e,n,i){let s=i.includes(".")?zf(n,i):()=>n[i];if(It(t)){const r=e[t];it(r)&&dr(s,r)}else if(it(t))dr(s,t.bind(n));else if(yt(t))if(et(t))t.forEach(r=>Yf(r,e,n,i));else{const r=it(t.handler)?t.handler.bind(n):e[t.handler];it(r)&&dr(s,r,t)}}function Kf(t){const e=t.type,{mixins:n,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:a}}=t.appContext,l=r.get(e);let c;return l?c=l:!s.length&&!n&&!i?c=e:(c={},s.length&&s.forEach(o=>Fa(c,o,a,!0)),Fa(c,e,a)),yt(e)&&r.set(e,c),c}function Fa(t,e,n,i=!1){const{mixins:s,extends:r}=e;r&&Fa(t,r,n,!0),s&&s.forEach(a=>Fa(t,a,n,!0));for(const a in e)if(!(i&&a==="expose")){const l=Lm[a]||n&&n[a];t[a]=l?l(t[a],e[a]):e[a]}return t}const Lm={data:yu,props:Tu,emits:Tu,methods:nr,computed:nr,beforeCreate:tn,created:tn,beforeMount:tn,mounted:tn,beforeUpdate:tn,updated:tn,beforeDestroy:tn,beforeUnmount:tn,destroyed:tn,unmounted:tn,activated:tn,deactivated:tn,errorCaptured:tn,serverPrefetch:tn,components:nr,directives:nr,watch:Nm,provide:yu,inject:Um};function yu(t,e){return e?t?function(){return jt(it(t)?t.call(this,this):t,it(e)?e.call(this,this):e)}:e:t}function Um(t,e){return nr(yl(t),yl(e))}function yl(t){if(et(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function tn(t,e){return t?[...new Set([].concat(t,e))]:e}function nr(t,e){return t?jt(Object.create(null),t,e):e}function Tu(t,e){return t?et(t)&&et(e)?[...new Set([...t,...e])]:jt(Object.create(null),bu(t),bu(e??{})):e}function Nm(t,e){if(!t)return e;if(!e)return t;const n=jt(Object.create(null),t);for(const i in e)n[i]=tn(t[i],e[i]);return n}function $f(){return{app:null,config:{isNativeTag:ff,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Fm=0;function Om(t,e){return function(i,s=null){it(i)||(i=jt({},i)),s!=null&&!yt(s)&&(s=null);const r=$f(),a=new WeakSet,l=[];let c=!1;const o=r.app={_uid:Fm++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:gg,get config(){return r.config},set config(d){},use(d,...f){return a.has(d)||(d&&it(d.install)?(a.add(d),d.install(o,...f)):it(d)&&(a.add(d),d(o,...f))),o},mixin(d){return r.mixins.includes(d)||r.mixins.push(d),o},component(d,f){return f?(r.components[d]=f,o):r.components[d]},directive(d,f){return f?(r.directives[d]=f,o):r.directives[d]},mount(d,f,h){if(!c){const m=o._ceVNode||$n(i,s);return m.appContext=r,h===!0?h="svg":h===!1&&(h=void 0),t(m,d,h),c=!0,o._container=d,d.__vue_app__=o,co(m.component)}},onUnmount(d){l.push(d)},unmount(){c&&(Un(l,o._instance,16),t(null,o._container),delete o._container.__vue_app__)},provide(d,f){return r.provides[d]=f,o},runWithContext(d){const f=Is;Is=o;try{return d()}finally{Is=f}}};return o}}let Is=null;const Bm=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${an(e)}Modifiers`]||t[`${Hi(e)}Modifiers`];function km(t,e,...n){if(t.isUnmounted)return;const i=t.vnode.props||Et;let s=n;const r=e.startsWith("update:"),a=r&&Bm(i,e.slice(7));a&&(a.trim&&(s=n.map(d=>It(d)?d.trim():d)),a.number&&(s=n.map(to)));let l,c=i[l=vo(e)]||i[l=vo(an(e))];!c&&r&&(c=i[l=vo(Hi(e))]),c&&Un(c,t,6,s);const o=i[l+"Once"];if(o){if(!t.emitted)t.emitted={};else if(t.emitted[l])return;t.emitted[l]=!0,Un(o,t,6,s)}}const Vm=new WeakMap;function Zf(t,e,n=!1){const i=n?Vm:e.emitsCache,s=i.get(t);if(s!==void 0)return s;const r=t.emits;let a={},l=!1;if(!it(t)){const c=o=>{const d=Zf(o,e,!0);d&&(l=!0,jt(a,d))};!n&&e.mixins.length&&e.mixins.forEach(c),t.extends&&c(t.extends),t.mixins&&t.mixins.forEach(c)}return!r&&!l?(yt(t)&&i.set(t,null),null):(et(r)?r.forEach(c=>a[c]=null):jt(a,r),yt(t)&&i.set(t,a),a)}function oo(t,e){return!t||!Ja(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),St(t,e[0].toLowerCase()+e.slice(1))||St(t,Hi(e))||St(t,e))}function Eu(t){const{type:e,vnode:n,proxy:i,withProxy:s,propsOptions:[r],slots:a,attrs:l,emit:c,render:o,renderCache:d,props:f,data:h,setupState:m,ctx:x,inheritAttrs:p}=t,g=Ua(t);let _,M;try{if(n.shapeFlag&4){const S=s||i,E=S;_=zn(o.call(E,S,d,f,m,h,x)),M=l}else{const S=e;_=zn(S.length>1?S(f,{attrs:l,slots:a,emit:c}):S(f,null)),M=e.props?l:Hm(l)}}catch(S){is.length=0,so(S,t,1),_=$n(yi)}let D=_;if(M&&p!==!1){const S=Object.keys(M),{shapeFlag:E}=D;S.length&&E&7&&(r&&S.some(Qa)&&(M=zm(M,r)),D=Fs(D,M,!1,!0))}if(n.dirs&&(D=Fs(D,null,!1,!0),D.dirs=D.dirs?D.dirs.concat(n.dirs):n.dirs),n.transition){const S=ro(D.type)&&Gf(D)||D;Ic(S,n.transition)}return _=D,Ua(g),_}const Hm=t=>{let e;for(const n in t)(n==="class"||n==="style"||Ja(n))&&((e||(e={}))[n]=t[n]);return e},zm=(t,e)=>{const n={};for(const i in t)(!Qa(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function Gm(t,e,n){const{props:i,children:s,component:r}=t,{props:a,children:l,patchFlag:c}=e,o=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return i?Au(i,a,o):!!a;if(c&8){const d=e.dynamicProps;for(let f=0;f<d.length;f++){const h=d[f];if(Jf(a,i,h)&&!oo(o,h))return!0}}}else return(s||l)&&(!l||!l.$stable)?!0:i===a?!1:i?a?Au(i,a,o):!0:!!a;return!1}function Au(t,e,n){const i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Jf(e,t,r)&&!oo(n,r))return!0}return!1}function Jf(t,e,n){const i=t[n],s=e[n];return n==="style"&&yt(i)&&yt(s)?!ki(i,s):i!==s}function Wm({vnode:t,parent:e,suspense:n},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===t&&(s.suspense.vnode.el=s.el=i,t=s),s===t)(t=e.vnode).el=i,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=i)}const Qf={},jf=()=>Object.create(Qf),eh=t=>Object.getPrototypeOf(t)===Qf;function Xm(t,e,n,i=!1){const s={},r=jf();t.propsDefaults=Object.create(null),th(t,e,s,r);for(const a in t.propsOptions[0])a in s||(s[a]=void 0);n?t.props=i?s:Zp(s):t.type.props?t.props=s:t.props=r,t.attrs=r}function qm(t,e,n,i){const{props:s,attrs:r,vnode:{patchFlag:a}}=t,l=xt(s),[c]=t.propsOptions;let o=!1;if((i||a>0)&&!(a&16)){if(a&8){const d=t.vnode.dynamicProps;for(let f=0;f<d.length;f++){let h=d[f];if(oo(t.emitsOptions,h))continue;const m=e[h];if(c)if(St(r,h))m!==r[h]&&(r[h]=m,o=!0);else{const x=an(h);s[x]=Tl(c,l,x,m,t,!1)}else m!==r[h]&&(r[h]=m,o=!0)}}}else{th(t,e,s,r)&&(o=!0);let d;for(const f in l)(!e||!St(e,f)&&((d=Hi(f))===f||!St(e,d)))&&(c?n&&(n[f]!==void 0||n[d]!==void 0)&&(s[f]=Tl(c,l,f,void 0,t,!0)):delete s[f]);if(r!==l)for(const f in r)(!e||!St(e,f))&&(delete r[f],o=!0)}o&&di(t.attrs,"set","")}function th(t,e,n,i){const[s,r]=t.propsOptions;let a=!1,l;if(e)for(let c in e){if(lr(c))continue;const o=e[c];let d;s&&St(s,d=an(c))?!r||!r.includes(d)?n[d]=o:(l||(l={}))[d]=o:oo(t.emitsOptions,c)||(!(c in i)||o!==i[c])&&(i[c]=o,a=!0)}if(r){const c=xt(n),o=l||Et;for(let d=0;d<r.length;d++){const f=r[d];n[f]=Tl(s,c,f,o[f],t,!St(o,f))}}return a}function Tl(t,e,n,i,s,r){const a=t[n];if(a!=null){const l=St(a,"default");if(l&&i===void 0){const c=a.default;if(a.type!==Function&&!a.skipFactory&&it(c)){const{propsDefaults:o}=s;if(n in o)i=o[n];else{const d=Lr(s);i=o[n]=c.call(null,e),d()}}else i=c;s.ce&&s.ce._setProp(n,i)}a[0]&&(r&&!l?i=!1:a[1]&&(i===""||i===Hi(n))&&(i=!0))}return i}const Ym=new WeakMap;function nh(t,e,n=!1){const i=n?Ym:e.propsCache,s=i.get(t);if(s)return s;const r=t.props,a={},l=[];let c=!1;if(!it(t)){const d=f=>{c=!0;const[h,m]=nh(f,e,!0);jt(a,h),m&&l.push(...m)};!n&&e.mixins.length&&e.mixins.forEach(d),t.extends&&d(t.extends),t.mixins&&t.mixins.forEach(d)}if(!r&&!c)return yt(t)&&i.set(t,Rs),Rs;if(et(r))for(let d=0;d<r.length;d++){const f=an(r[d]);wu(f)&&(a[f]=Et)}else if(r)for(const d in r){const f=an(d);if(wu(f)){const h=r[d],m=a[f]=et(h)||it(h)?{type:h}:jt({},h),x=m.type;let p=!1,g=!0;if(et(x))for(let _=0;_<x.length;++_){const M=x[_],D=it(M)&&M.name;if(D==="Boolean"){p=!0;break}else D==="String"&&(g=!1)}else p=it(x)&&x.name==="Boolean";m[0]=p,m[1]=g,(p||St(m,"default"))&&l.push(f)}}const o=[a,l];return yt(t)&&i.set(t,o),o}function wu(t){return t[0]!=="$"&&!lr(t)}const Uc=t=>t==="_"||t==="_ctx"||t==="$stable",Nc=t=>et(t)?t.map(zn):[zn(t)],Km=(t,e,n)=>{if(e._n)return e;const i=lm((...s)=>Nc(e(...s)),n);return i._c=!1,i},ih=(t,e,n)=>{const i=t._ctx;for(const s in t){if(Uc(s))continue;const r=t[s];if(it(r))e[s]=Km(s,r,i);else if(r!=null){const a=Nc(r);e[s]=()=>a}}},sh=(t,e)=>{const n=Nc(e);t.slots.default=()=>n},rh=(t,e,n)=>{for(const i in e)(n||!Uc(i))&&(t[i]=e[i])},$m=(t,e,n)=>{const i=t.slots=jf();if(t.vnode.shapeFlag&32){const s=e._;s?(rh(i,e,n),n&&gf(i,"_",s,!0)):ih(e,i)}else e&&sh(t,e)},Zm=(t,e,n)=>{const{vnode:i,slots:s}=t;let r=!0,a=Et;if(i.shapeFlag&32){const l=e._;l?n&&l===1?r=!1:rh(s,e,n):(r=!e.$stable,ih(e,s)),a=e}else e&&(sh(t,e),a={default:1});if(r)for(const l in s)!Uc(l)&&a[l]==null&&delete s[l]},un=tg;function Jm(t){return Qm(t)}function Qm(t,e){const n=no();n.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:a,createText:l,createComment:c,setText:o,setElementText:d,parentNode:f,nextSibling:h,setScopeId:m=Kn,insertStaticContent:x}=t,p=(R,L,W,le=null,ie=null,J=null,ge=void 0,he=null,pe=!!L.dynamicChildren)=>{if(R===L)return;R&&!Xs(R,L)&&(le=$(R),Ae(R,ie,J,!0),R=null),L.patchFlag===-2&&(pe=!1,L.dynamicChildren=null);const{type:te,ref:Me,shapeFlag:P}=L;switch(te){case lo:g(R,L,W,le);break;case yi:_(R,L,W,le);break;case Sa:R==null&&M(L,W,le,ge);break;case tt:z(R,L,W,le,ie,J,ge,he,pe);break;default:P&1?E(R,L,W,le,ie,J,ge,he,pe):P&6?K(R,L,W,le,ie,J,ge,he,pe):(P&64||P&128)&&te.process(R,L,W,le,ie,J,ge,he,pe,Ke)}Me!=null&&ie?fr(Me,R&&R.ref,J,L||R,!L):Me==null&&R&&R.ref!=null&&fr(R.ref,null,J,R,!0)},g=(R,L,W,le)=>{if(R==null)i(L.el=l(L.children),W,le);else{const ie=L.el=R.el;L.children!==R.children&&o(ie,L.children)}},_=(R,L,W,le)=>{R==null?i(L.el=c(L.children||""),W,le):L.el=R.el},M=(R,L,W,le)=>{[R.el,R.anchor]=x(R.children,L,W,le,R.el,R.anchor)},D=({el:R,anchor:L},W,le)=>{let ie;for(;R&&R!==L;)ie=h(R),i(R,W,le),R=ie;i(L,W,le)},S=({el:R,anchor:L})=>{let W;for(;R&&R!==L;)W=h(R),s(R),R=W;s(L)},E=(R,L,W,le,ie,J,ge,he,pe)=>{if(L.type==="svg"?ge="svg":L.type==="math"&&(ge="mathml"),R==null)y(L,W,le,ie,J,ge,he,pe);else{const te=R.el&&R.el._isVueCE?R.el:null;try{te&&te._beginPatch(),C(R,L,ie,J,ge,he,pe)}finally{te&&te._endPatch()}}},y=(R,L,W,le,ie,J,ge,he)=>{let pe,te;const{props:Me,shapeFlag:P,transition:De,dirs:ye}=R;if(pe=R.el=a(R.type,J,Me&&Me.is,Me),P&8?d(pe,R.children):P&16&&b(R.children,pe,null,le,ie,Ao(R,J),ge,he),ye&&Gi(R,null,le,"created"),A(pe,R,R.scopeId,ge,le),Me){for(const v in Me)v!=="value"&&!lr(v)&&r(pe,v,null,Me[v],J,le);"value"in Me&&r(pe,"value",null,Me.value,J),(te=Me.onVnodeBeforeMount)&&On(te,le,R)}ye&&Gi(R,null,le,"beforeMount");const w=jm(ie,De);w&&De.beforeEnter(pe),i(pe,L,W),((te=Me&&Me.onVnodeMounted)||w||ye)&&un(()=>{try{te&&On(te,le,R),w&&De.enter(pe),ye&&Gi(R,null,le,"mounted")}finally{}},ie)},A=(R,L,W,le,ie)=>{if(W&&m(R,W),le)for(let J=0;J<le.length;J++)m(R,le[J]);if(ie){let J=ie.subTree;if(L===J||ch(J.type)&&(J.ssContent===L||J.ssFallback===L)){const ge=ie.vnode;A(R,ge,ge.scopeId,ge.slotScopeIds,ie.parent)}}},b=(R,L,W,le,ie,J,ge,he,pe=0)=>{for(let te=pe;te<R.length;te++){const Me=R[te]=he?ui(R[te]):zn(R[te]);p(null,Me,L,W,le,ie,J,ge,he)}},C=(R,L,W,le,ie,J,ge)=>{const he=L.el=R.el;let{patchFlag:pe,dynamicChildren:te,dirs:Me}=L;pe|=R.patchFlag&16;const P=R.props||Et,De=L.props||Et;let ye;if(W&&Wi(W,!1),(ye=De.onVnodeBeforeUpdate)&&On(ye,W,L,R),Me&&Gi(L,R,W,"beforeUpdate"),W&&Wi(W,!0),te&&(!R.dynamicChildren||R.dynamicChildren.length!==te.length)&&(pe=0,ge=!1,te=null),(P.innerHTML&&De.innerHTML==null||P.textContent&&De.textContent==null)&&d(he,""),te?I(R.dynamicChildren,te,he,W,le,Ao(L,ie),J):ge||ae(R,L,he,null,W,le,Ao(L,ie),J,!1),pe>0){if(pe&16)U(he,P,De,W,ie);else if(pe&2&&P.class!==De.class&&r(he,"class",null,De.class,ie),pe&4&&r(he,"style",P.style,De.style,ie),pe&8){const w=L.dynamicProps;for(let v=0;v<w.length;v++){const N=w[v],V=P[N],Z=De[N];(Z!==V||N==="value")&&r(he,N,V,Z,ie,W)}}pe&1&&R.children!==L.children&&d(he,L.children)}else!ge&&te==null&&U(he,P,De,W,ie);((ye=De.onVnodeUpdated)||Me)&&un(()=>{ye&&On(ye,W,L,R),Me&&Gi(L,R,W,"updated")},le)},I=(R,L,W,le,ie,J,ge)=>{for(let he=0;he<L.length;he++){const pe=R[he],te=L[he],Me=pe.el&&(pe.type===tt||!Xs(pe,te)||pe.shapeFlag&198)?f(pe.el):W;p(pe,te,Me,null,le,ie,J,ge,!0)}},U=(R,L,W,le,ie)=>{if(L!==W){if(L!==Et)for(const J in L)!lr(J)&&!(J in W)&&r(R,J,L[J],null,ie,le);for(const J in W){if(lr(J))continue;const ge=W[J],he=L[J];ge!==he&&J!=="value"&&r(R,J,he,ge,ie,le)}"value"in W&&r(R,"value",L.value,W.value,ie)}},z=(R,L,W,le,ie,J,ge,he,pe)=>{const te=L.el=R?R.el:l(""),Me=L.anchor=R?R.anchor:l("");let{patchFlag:P,dynamicChildren:De,slotScopeIds:ye}=L;ye&&(he=he?he.concat(ye):ye),R==null?(i(te,W,le),i(Me,W,le),b(L.children||[],W,Me,ie,J,ge,he,pe)):P>0&&P&64&&De&&R.dynamicChildren&&R.dynamicChildren.length===De.length?(I(R.dynamicChildren,De,W,ie,J,ge,he),(L.key!=null||ie&&L===ie.subTree)&&ah(R,L,!0)):ae(R,L,W,Me,ie,J,ge,he,pe)},K=(R,L,W,le,ie,J,ge,he,pe)=>{L.slotScopeIds=he,R==null?L.shapeFlag&512?ie.ctx.activate(L,W,le,ge,pe):B(L,W,le,ie,J,ge,pe):X(R,L,pe)},B=(R,L,W,le,ie,J,ge)=>{const he=R.component=lg(R,le,ie);if(Lc(R)&&(he.ctx.renderer=Ke),ug(he,!1,ge),he.asyncDep){if(ie&&ie.registerDep(he,ne,ge),!R.el){const pe=he.subTree=$n(yi);_(null,pe,L,W),R.placeholder=pe.el}}else ne(he,R,L,W,ie,J,ge)},X=(R,L,W)=>{const le=L.component=R.component;if(Gm(R,L,W))if(le.asyncDep&&!le.asyncResolved){H(le,L,W);return}else le.next=L,le.update();else L.el=R.el,le.vnode=L},ne=(R,L,W,le,ie,J,ge)=>{const he=()=>{if(R.isMounted){let{next:P,bu:De,u:ye,parent:w,vnode:v}=R;{const be=oh(R);if(be){P&&(P.el=v.el,H(R,P,ge)),be.asyncDep.then(()=>{un(()=>{R.isUnmounted||te()},ie)});return}}let N=P,V;Wi(R,!1),P?(P.el=v.el,H(R,P,ge)):P=v,De&&va(De),(V=P.props&&P.props.onVnodeBeforeUpdate)&&On(V,w,P,v),Wi(R,!0);const Z=Eu(R),xe=R.subTree;R.subTree=Z,p(xe,Z,f(xe.el),$(xe),R,ie,J),P.el=Z.el,N===null&&Wm(R,Z.el),ye&&un(ye,ie),(V=P.props&&P.props.onVnodeUpdated)&&un(()=>On(V,w,P,v),ie)}else{let P;const{el:De,props:ye}=L,{bm:w,m:v,parent:N,root:V,type:Z}=R,xe=hr(L);Wi(R,!1),w&&va(w),!xe&&(P=ye&&ye.onVnodeBeforeMount)&&On(P,N,L),Wi(R,!0);{V.ce&&V.ce._hasShadowRoot()&&V.ce._injectChildStyle(Z,R.parent?R.parent.type:void 0);const be=R.subTree=Eu(R);p(null,be,W,le,R,ie,J),L.el=be.el}if(v&&un(v,ie),!xe&&(P=ye&&ye.onVnodeMounted)){const be=L;un(()=>On(P,N,be),ie)}(L.shapeFlag&256||N&&hr(N.vnode)&&N.vnode.shapeFlag&256)&&R.a&&un(R.a,ie),R.isMounted=!0,L=W=le=null}};R.scope.on();const pe=R.effect=new Sf(he);R.scope.off();const te=R.update=pe.run.bind(pe),Me=R.job=pe.runIfDirty.bind(pe);Me.i=R,Me.id=R.uid,pe.scheduler=()=>Dc(Me),Wi(R,!0),te()},H=(R,L,W)=>{L.component=R;const le=R.vnode.props;R.vnode=L,R.next=null,qm(R,L.props,le,W),Zm(R,L.children,W),Si(),_u(R),bi()},ae=(R,L,W,le,ie,J,ge,he,pe=!1)=>{const te=R&&R.children,Me=R?R.shapeFlag:0,P=L.children,{patchFlag:De,shapeFlag:ye}=L;if(De>0){if(De&128){ee(te,P,W,le,ie,J,ge,he,pe);return}else if(De&256){j(te,P,W,le,ie,J,ge,he,pe);return}}ye&8?(Me&16&&Xe(te,ie,J),P!==te&&d(W,P)):Me&16?ye&16?ee(te,P,W,le,ie,J,ge,he,pe):Xe(te,ie,J,!0):(Me&8&&d(W,""),ye&16&&b(P,W,le,ie,J,ge,he,pe))},j=(R,L,W,le,ie,J,ge,he,pe)=>{R=R||Rs,L=L||Rs;const te=R.length,Me=L.length,P=Math.min(te,Me);let De;for(De=0;De<P;De++){const ye=L[De]=pe?ui(L[De]):zn(L[De]);p(R[De],ye,W,null,ie,J,ge,he,pe)}te>Me?Xe(R,ie,J,!0,!1,P):b(L,W,le,ie,J,ge,he,pe,P)},ee=(R,L,W,le,ie,J,ge,he,pe)=>{let te=0;const Me=L.length;let P=R.length-1,De=Me-1;for(;te<=P&&te<=De;){const ye=R[te],w=L[te]=pe?ui(L[te]):zn(L[te]);if(Xs(ye,w))p(ye,w,W,null,ie,J,ge,he,pe);else break;te++}for(;te<=P&&te<=De;){const ye=R[P],w=L[De]=pe?ui(L[De]):zn(L[De]);if(Xs(ye,w))p(ye,w,W,null,ie,J,ge,he,pe);else break;P--,De--}if(te>P){if(te<=De){const ye=De+1,w=ye<Me?L[ye].el:le;for(;te<=De;)p(null,L[te]=pe?ui(L[te]):zn(L[te]),W,w,ie,J,ge,he,pe),te++}}else if(te>De)for(;te<=P;)Ae(R[te],ie,J,!0),te++;else{const ye=te,w=te,v=new Map;for(te=w;te<=De;te++){const Se=L[te]=pe?ui(L[te]):zn(L[te]);Se.key!=null&&v.set(Se.key,te)}let N,V=0;const Z=De-w+1;let xe=!1,be=0;const se=new Array(Z);for(te=0;te<Z;te++)se[te]=0;for(te=ye;te<=P;te++){const Se=R[te];if(V>=Z){Ae(Se,ie,J,!0);continue}let Be;if(Se.key!=null)Be=v.get(Se.key);else for(N=w;N<=De;N++)if(se[N-w]===0&&Xs(Se,L[N])){Be=N;break}Be===void 0?Ae(Se,ie,J,!0):(se[Be-w]=te+1,Be>=be?be=Be:xe=!0,p(Se,L[Be],W,null,ie,J,ge,he,pe),V++)}const de=xe?eg(se):Rs;for(N=de.length-1,te=Z-1;te>=0;te--){const Se=w+te,Be=L[Se],we=L[Se+1],Te=Se+1<Me?we.el||lh(we):le;se[te]===0?p(null,Be,W,Te,ie,J,ge,he,pe):xe&&(N<0||te!==de[N]?ce(Be,W,Te,2):N--)}}},ce=(R,L,W,le,ie=null)=>{const{el:J,type:ge,transition:he,children:pe,shapeFlag:te}=R;if(te&6){ce(R.component.subTree,L,W,le);return}if(te&128){R.suspense.move(L,W,le);return}if(te&64){ge.move(R,L,W,Ke);return}if(ge===tt){i(J,L,W);for(let P=0;P<pe.length;P++)ce(pe[P],L,W,le);i(R.anchor,L,W);return}if(ge===Sa){D(R,L,W);return}if(le!==2&&te&1&&he)if(le===0)he.persisted&&!J[yo]?i(J,L,W):(he.beforeEnter(J),i(J,L,W),un(()=>he.enter(J),ie));else{const{leave:P,delayLeave:De,afterLeave:ye}=he,w=()=>{R.ctx.isUnmounted?s(J):i(J,L,W)},v=()=>{const N=J._isLeaving||!!J[yo];J._isLeaving&&J[yo](!0),he.persisted&&!N?w():P(J,()=>{w(),ye&&ye()})};De?De(J,w,v):v()}else i(J,L,W)},Ae=(R,L,W,le=!1,ie=!1)=>{const{type:J,props:ge,ref:he,children:pe,dynamicChildren:te,shapeFlag:Me,patchFlag:P,dirs:De,cacheIndex:ye,memo:w}=R;if(P===-2&&(ie=!1),he!=null&&(Si(),fr(he,null,W,R,!0),bi()),ye!=null&&(L.renderCache[ye]=void 0),Me&256){L.ctx.deactivate(R);return}const v=Me&1&&De,N=!hr(R);let V;if(N&&(V=ge&&ge.onVnodeBeforeUnmount)&&On(V,L,R),Me&6)Oe(R.component,W,le);else{if(Me&128){R.suspense.unmount(W,le);return}v&&Gi(R,null,L,"beforeUnmount"),Me&64?R.type.remove(R,L,W,Ke,le):te&&!te.hasOnce&&(J!==tt||P>0&&P&64)?Xe(te,L,W,!1,!0):(J===tt&&P&384||!ie&&Me&16)&&Xe(pe,L,W),le&&ze(R)}const Z=w!=null&&ye==null;(N&&(V=ge&&ge.onVnodeUnmounted)||v||Z)&&un(()=>{V&&On(V,L,R),v&&Gi(R,null,L,"unmounted"),Z&&(R.el=null)},W)},ze=R=>{const{type:L,el:W,anchor:le,transition:ie}=R;if(L===tt){me(W,le);return}if(L===Sa){S(R);return}const J=()=>{s(W),ie&&!ie.persisted&&ie.afterLeave&&ie.afterLeave()};if(R.shapeFlag&1&&ie&&!ie.persisted){const{leave:ge,delayLeave:he}=ie,pe=()=>ge(W,J);he?he(R.el,J,pe):pe()}else J()},me=(R,L)=>{let W;for(;R!==L;)W=h(R),s(R),R=W;s(L)},Oe=(R,L,W)=>{const{bum:le,scope:ie,job:J,subTree:ge,um:he,m:pe,a:te}=R;Cu(pe),Cu(te),le&&va(le),ie.stop(),J&&(J.flags|=8,Ae(ge,R,L,W)),he&&un(he,L),un(()=>{R.isUnmounted=!0},L)},Xe=(R,L,W,le=!1,ie=!1,J=0)=>{for(let ge=J;ge<R.length;ge++)Ae(R[ge],L,W,le,ie)},$=R=>{if(R.shapeFlag&6)return $(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const L=h(R.anchor||R.el),W=L&&L[hm];return W?h(W):L};let oe=!1;const Ee=(R,L,W)=>{let le;R==null?L._vnode&&(Ae(L._vnode,null,null,!0),le=L._vnode.component):p(L._vnode||null,R,L,null,null,null,W),L._vnode=R,oe||(oe=!0,_u(le),Bf(),oe=!1)},Ke={p,um:Ae,m:ce,r:ze,mt:B,mc:b,pc:ae,pbc:I,n:$,o:t};return{render:Ee,hydrate:void 0,createApp:Om(Ee)}}function Ao({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Wi({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function jm(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function ah(t,e,n=!1){const i=t.children,s=e.children;if(et(i)&&et(s))for(let r=0;r<i.length;r++){const a=i[r];let l=s[r];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=s[r]=ui(s[r]),l.el=a.el),!n&&l.patchFlag!==-2&&ah(a,l)),l.type===lo&&(l.patchFlag===-1&&(l=s[r]=ui(l)),l.el=a.el),l.type===yi&&!l.el&&(l.el=a.el)}}function eg(t){const e=t.slice(),n=[0];let i,s,r,a,l;const c=t.length;for(i=0;i<c;i++){const o=t[i];if(o!==0){if(s=n[n.length-1],t[s]<o){e[i]=s,n.push(i);continue}for(r=0,a=n.length-1;r<a;)l=r+a>>1,t[n[l]]<o?r=l+1:a=l;o<t[n[r]]&&(r>0&&(e[i]=n[r-1]),n[r]=i)}}for(r=n.length,a=n[r-1];r-- >0;)n[r]=a,a=e[a];return n}function oh(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:oh(e)}function Cu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function lh(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?lh(e.subTree):null}const ch=t=>t.__isSuspense;function tg(t,e){e&&e.pendingBranch?et(t)?e.effects.push(...t):e.effects.push(t):om(t)}const tt=Symbol.for("v-fgt"),lo=Symbol.for("v-txt"),yi=Symbol.for("v-cmt"),Sa=Symbol.for("v-stc"),is=[];let gn=null;function re(t=!1){is.push(gn=t?null:[])}function uh(){is.pop(),gn=is[is.length-1]||null}let Mr=1;function Ru(t,e=!1){Mr+=t,t<0&&gn&&e&&(gn.hasOnce=!0)}function dh(t){return t.dynamicChildren=Mr>0?gn||Rs:null,uh(),Mr>0&&gn&&gn.push(t),t}function ue(t,e,n,i,s,r){return dh(u(t,e,n,i,s,r,!0))}function ba(t,e,n,i,s){return dh($n(t,e,n,i,s,!0))}function fh(t){return t?t.__v_isVNode===!0:!1}function Xs(t,e){return t.type===e.type&&t.key===e.key}const hh=({key:t})=>t??null,Ma=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?It(t)||Qt(t)||it(t)?{i:mn,r:t,k:e,f:!!n}:t:null);function u(t,e=null,n=null,i=0,s=null,r=t===tt?0:1,a=!1,l=!1){const c={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&hh(e),ref:e&&Ma(e),scopeId:Vf,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:mn};return l?(Oa(c,n),r&128&&t.normalize(c)):n&&(c.shapeFlag|=It(n)?8:16),Mr>0&&!a&&gn&&(c.patchFlag>0||r&6)&&c.patchFlag!==32&&gn.push(c),c}const $n=ng;function ng(t,e=null,n=null,i=0,s=null,r=!1){if((!t||t===Cm)&&(t=yi),fh(t)){const l=Fs(t,e,!0);return n&&Oa(l,n),Mr>0&&!r&&gn&&(l.shapeFlag&6?gn[gn.indexOf(t)]=l:gn.push(l)),l.patchFlag=-2,l}if(mg(t)&&(t=t.__vccOpts),e){e=ig(e);let{class:l,style:c}=e;l&&!It(l)&&(e.class=ht(l)),yt(c)&&(Pc(c)&&!et(c)&&(c=jt({},c)),e.style=Yt(c))}const a=It(t)?1:ch(t)?128:ro(t)?64:yt(t)?4:it(t)?2:0;return u(t,e,n,i,s,a,r,!0)}function ig(t){return t?Pc(t)||eh(t)?jt({},t):t:null}function Fs(t,e,n=!1,i=!1){const{props:s,ref:r,patchFlag:a,children:l,transition:c}=t,o=e?rg(s||{},e):s,d={__v_isVNode:!0,__v_skip:!0,type:t.type,props:o,key:o&&hh(o),ref:e&&e.ref?n&&r?et(r)?r.concat(Ma(e)):[r,Ma(e)]:Ma(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:l,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==tt?a===-1?16:a|16:a,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:c,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Fs(t.ssContent),ssFallback:t.ssFallback&&Fs(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return c&&i&&Ic(d,c.clone(d)),d}function ve(t=" ",e=0){return $n(lo,null,t,e)}function sg(t,e){const n=$n(Sa,null,t);return n.staticCount=e,n}function je(t="",e=!1){return e?(re(),ba(yi,null,t)):$n(yi,null,t)}function zn(t){return t==null||typeof t=="boolean"?$n(yi):et(t)?$n(tt,null,t.slice()):fh(t)?ui(t):$n(lo,null,String(t))}function ui(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Fs(t)}function Oa(t,e){let n=0;const{shapeFlag:i}=t;if(e==null)e=null;else if(et(e))n=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Oa(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!eh(e)?e._ctx=mn:s===3&&mn&&(mn.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(it(e)){if(i&65){Oa(t,{default:e});return}e={default:e,_ctx:mn},n=32}else e=String(e),i&64?(n=16,e=[ve(e)]):n=8;t.children=e,t.shapeFlag|=n}function rg(...t){const e={};for(let n=0;n<t.length;n++){const i=t[n];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=ht([e.class,i.class]));else if(s==="style")e.style=Yt([e.style,i.style]);else if(Ja(s)){const r=e[s],a=i[s];a&&r!==a&&!(et(r)&&r.includes(a))?e[s]=r?[].concat(r,a):a:a==null&&r==null&&!Qa(s)&&(e[s]=a)}else s!==""&&(e[s]=i[s])}return e}function On(t,e,n,i=null){Un(t,e,7,[n,i])}const ag=$f();let og=0;function lg(t,e,n){const i=t.type,s=(e?e.appContext:t.appContext)||ag,r={uid:og++,vnode:t,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Dp(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:nh(i,s),emitsOptions:Zf(i,s),emit:null,emitted:null,propsDefaults:Et,inheritAttrs:i.inheritAttrs,ctx:Et,data:Et,props:Et,attrs:Et,slots:Et,refs:Et,setupState:Et,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=km.bind(null,r),t.ce&&t.ce(r),r}let Zt=null;const cg=()=>Zt||mn;let Ba,yr;{const t=no(),e=(n,i)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(i),r=>{s.length>1?s.forEach(a=>a(r)):s[0](r)}};Ba=e("__VUE_INSTANCE_SETTERS__",n=>Zt=n),yr=e("__VUE_SSR_SETTERS__",n=>Tr=n)}const Lr=t=>{const e=Zt;return Ba(t),t.scope.on(),()=>{t.scope.off(),Ba(e)}},Pu=()=>{Zt&&Zt.scope.off(),Ba(null)};function ph(t){return t.vnode.shapeFlag&4}let Tr=!1;function ug(t,e=!1,n=!1){e&&yr(e);const{props:i,children:s}=t.vnode,r=ph(t);Xm(t,i,r,e),$m(t,s,n||e);const a=r?dg(t,e):void 0;return e&&yr(!1),a}function dg(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Pm);const{setup:i}=n;if(i){Si();const s=t.setupContext=i.length>1?hg(t):null,r=Lr(t),a=Ir(i,t,0,[t.props,s]),l=hf(a);if(bi(),r(),(l||t.sp)&&!hr(t)&&Wf(t),l){if(a.then(Pu,Pu),e)return a.then(c=>{yr(!0);try{Du(t,c,e)}finally{yr(!1)}}).catch(c=>{so(c,t,0)});t.asyncDep=a}else Du(t,a)}else mh(t)}function Du(t,e,n){it(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:yt(e)&&(t.setupState=Uf(e)),mh(t)}function mh(t,e,n){const i=t.type;t.render||(t.render=i.render||Kn);{const s=Lr(t);Si();try{Dm(t)}finally{bi(),s()}}}const fg={get(t,e){return $t(t,"get",""),t[e]}};function hg(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,fg),slots:t.slots,emit:t.emit,expose:e}}function co(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Uf(Jp(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in pr)return pr[n](t)},has(e,n){return n in e||n in pr}})):t.proxy}function pg(t,e=!0){return it(t)?t.displayName||t.name:t.name||e&&t.__name}function mg(t){return it(t)&&"__vccOpts"in t}const Xn=(t,e)=>nm(t,e,Tr),gg="3.5.41";/**
* @vue/runtime-dom v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let El;const Iu=typeof window<"u"&&window.trustedTypes;if(Iu)try{El=Iu.createPolicy("vue",{createHTML:t=>t})}catch{}const gh=El?t=>El.createHTML(t):t=>t,_g="http://www.w3.org/2000/svg",vg="http://www.w3.org/1998/Math/MathML",li=typeof document<"u"?document:null,Lu=li&&li.createElement("template"),xg={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{const s=e==="svg"?li.createElementNS(_g,t):e==="mathml"?li.createElementNS(vg,t):n?li.createElement(t,{is:n}):li.createElement(t);return t==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:t=>li.createTextNode(t),createComment:t=>li.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>li.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,s,r){const a=n?n.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===r||!(s=s.nextSibling)););else{Lu.innerHTML=gh(i==="svg"?`<svg>${t}</svg>`:i==="mathml"?`<math>${t}</math>`:t);const l=Lu.content;if(i==="svg"||i==="mathml"){const c=l.firstChild;for(;c.firstChild;)l.appendChild(c.firstChild);l.removeChild(c)}e.insertBefore(l,n)}return[a?a.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Sg=Symbol("_vtc");function bg(t,e,n){const i=t[Sg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const ka=Symbol("_vod"),_h=Symbol("_vsh"),Mg={name:"show",beforeMount(t,{value:e},{transition:n}){t[ka]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):qs(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:i}){!e!=!n&&(i?e?(i.beforeEnter(t),qs(t,!0),i.enter(t)):i.leave(t,()=>{qs(t,!1)}):qs(t,e))},beforeUnmount(t,{value:e}){qs(t,e)}};function qs(t,e){t.style.display=e?t[ka]:"none",t[_h]=!e}const yg=Symbol(""),Tg=/(?:^|;)\s*display\s*:/;function Eg(t,e,n){const i=t.style,s=It(n);let r=!1;if(n&&!s){if(e)if(It(e))for(const a of e.split(";")){const l=a.slice(0,a.indexOf(":")).trim();n[l]==null&&ir(i,l,"")}else for(const a in e)n[a]==null&&ir(i,a,"");for(const a in n){a==="display"&&(r=!0);const l=n[a];l!=null?wg(t,a,!It(e)&&e?e[a]:void 0,l)||ir(i,a,l):ir(i,a,"")}}else if(s){if(e!==n){const a=i[yg];a&&(n+=";"+a),i.cssText=n,r=Tg.test(n)}}else e&&t.removeAttribute("style");ka in t&&(t[ka]=r?i.display:"",t[_h]&&(i.display="none"))}const Uu=/\s*!important$/;function ir(t,e,n){if(et(n))n.forEach(i=>ir(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const i=Ag(t,e);Uu.test(n)?t.setProperty(Hi(i),n.replace(Uu,""),"important"):t[i]=n}}const Nu=["Webkit","Moz","ms"],wo={};function Ag(t,e){const n=wo[e];if(n)return n;let i=an(e);if(i!=="filter"&&i in t)return wo[e]=i;i=eo(i);for(let s=0;s<Nu.length;s++){const r=Nu[s]+i;if(r in t)return wo[e]=r}return e}function wg(t,e,n,i){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&It(i)&&n===i}const Fu="http://www.w3.org/1999/xlink";function Ou(t,e,n,i,s,r=Rp(e)){i&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Fu,e.slice(6,e.length)):t.setAttributeNS(Fu,e,n):n==null||r&&!_f(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Jn(n)?String(n):n)}function Bu(t,e,n,i,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?gh(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const l=r==="OPTION"?t.getAttribute("value")||"":t.value,c=n==null?t.type==="checkbox"?"on":"":String(n);(l!==c||!("_value"in t))&&(t.value=c),n==null&&t.removeAttribute(e),t._value=n;return}let a=!1;if(n===""||n==null){const l=typeof t[e];l==="boolean"?n=_f(n):n==null&&l==="string"?(n="",a=!0):l==="number"&&(n=0,a=!0)}try{t[e]=n}catch{}a&&t.removeAttribute(s||e)}function pi(t,e,n,i){t.addEventListener(e,n,i)}function Cg(t,e,n,i){t.removeEventListener(e,n,i)}const ku=Symbol("_vei");function Rg(t,e,n,i,s=null){const r=t[ku]||(t[ku]={}),a=r[e];if(i&&a)a.value=i;else{const[l,c]=Ig(e);if(i){const o=r[e]=Ng(i,s);pi(t,l,o,c)}else a&&(Cg(t,l,a,c),r[e]=void 0)}}const Pg=/(Once|Passive|Capture)$/,Dg=/^on:?(?:Once|Passive|Capture)$/;function Ig(t){let e,n;for(;(n=t.match(Pg))&&!Dg.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Hi(t.slice(2)),e]}let Co=0;const Lg=Promise.resolve(),Ug=()=>Co||(Lg.then(()=>Co=0),Co=Date.now());function Ng(t,e){const n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;const s=n.value;if(et(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const a=s.slice(),l=[i];for(let c=0;c<a.length&&!i._stopped;c++){const o=a[c];o&&Un(o,e,5,l)}}else Un(s,e,5,[i])};return n.value=t,n.attached=Ug(),n}const Vu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Fg=(t,e,n,i,s,r)=>{const a=s==="svg";e==="class"?bg(t,i,a):e==="style"?Eg(t,n,i):Ja(e)?Qa(e)||Rg(t,e,n,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Og(t,e,i,a))?(Bu(t,e,i),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Ou(t,e,i,a,r,e!=="value")):t._isVueCE&&(Bg(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!It(i)))?Bu(t,an(e),i,r,e):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),Ou(t,e,i,a))};function Og(t,e,n,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in t&&Vu(e)&&it(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Vu(e)&&It(n)?!1:e in t}function Bg(t,e){const n=t._def.props;if(!n)return!1;const i=an(e);return Array.isArray(n)?n.some(s=>an(s)===i):Object.keys(n).some(s=>an(s)===i)}const Vi=t=>{const e=t.props["onUpdate:modelValue"]||!1;return et(e)?n=>va(e,n):e};function kg(t){t.target.composing=!0}function Hu(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const _n=Symbol("_assign"),Gr=Symbol("_initialValue");function Ro(t,e,n){return e&&(t=t.trim()),n&&(t=to(t)),t}const Ve={created(t,{modifiers:{lazy:e,trim:n,number:i}},s){t.parentNode&&(t.type==="text"?t[Gr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Gr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[_n]=Vi(s);const r=i||s.props&&s.props.type==="number";pi(t,e?"change":"input",a=>{a.target.composing||t[_n](Ro(t.value,n,r))}),(n||r)&&pi(t,"change",()=>{t.value=Ro(t.value,n,r)}),e||(pi(t,"compositionstart",kg),pi(t,"compositionend",Hu),pi(t,"change",Hu))},mounted(t,{value:e,modifiers:{trim:n,number:i}}){const s=e??"",r=t[Gr];delete t[Gr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[_n](Ro(t.value,n,i)):t.value=s},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:i,trim:s,number:r}},a){if(t[_n]=Vi(a),t.composing)return;const l=(r||t.type==="number")&&!/^0\d/.test(t.value)?to(t.value):t.value,c=e??"";if(l===c)return;const o=t.getRootNode();(o instanceof Document||o instanceof ShadowRoot)&&o.activeElement===t&&t.type!=="range"&&(i&&e===n||s&&t.value.trim()===c)||(t.value=c)}},Vg={deep:!0,created(t,e,n){t[_n]=Vi(n),pi(t,"change",()=>{const i=t._modelValue,s=Os(t),r=t.checked,a=t[_n];if(et(i)){const l=yc(i,s),c=l!==-1;if(r&&!c)a(i.concat(s));else if(!r&&c){const o=[...i];o.splice(l,1),a(o)}}else if(Vs(i)){const l=new Set(i);r?l.add(s):l.delete(s),a(l)}else a(vh(t,r))})},mounted:zu,beforeUpdate(t,e,n){t[_n]=Vi(n),zu(t,e,n)}};function zu(t,{value:e,oldValue:n},i){t._modelValue=e;let s;if(et(e))s=yc(e,i.props.value)>-1;else if(Vs(e))s=e.has(i.props.value);else{if(e===n)return;s=ki(e,vh(t,!0))}t.checked!==s&&(t.checked=s)}const ya={created(t,{value:e},n){t.checked=ki(e,n.props.value),t[_n]=Vi(n),pi(t,"change",()=>{t[_n](Os(t))})},beforeUpdate(t,{value:e,oldValue:n},i){t[_n]=Vi(i),e!==n&&(t.checked=ki(e,i.props.value))}},Qi={deep:!0,created(t,{value:e,modifiers:{number:n}},i){t._modelValue=e,pi(t,"change",()=>{const s=Array.prototype.filter.call(t.options,r=>r.selected).map(r=>n?to(Os(r)):Os(r));t[_n](t.multiple?Vs(t._modelValue)?new Set(s):s:s[0]),t._assigning=!0,Ff(()=>{t._assigning=!1})}),t[_n]=Vi(i)},mounted(t,{value:e}){Gu(t,e)},beforeUpdate(t,{value:e},n){t._modelValue=e,t[_n]=Vi(n)},updated(t,{value:e}){t._assigning||Gu(t,e)}};function Gu(t,e){const n=t.multiple,i=et(e);if(!(n&&!i&&!Vs(e))){for(let s=0,r=t.options.length;s<r;s++){const a=t.options[s],l=Os(a);if(n)if(i){const c=typeof l;c==="string"||c==="number"?a.selected=e.some(o=>String(o)===String(l)):a.selected=yc(e,l)>-1}else a.selected=e.has(l);else if(ki(Os(a),e)){t.selectedIndex!==s&&(t.selectedIndex=s);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function Os(t){return"_value"in t?t._value:t.value}function vh(t,e){const n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}const xh={created(t,e,n){Wr(t,e,n,null,"created")},mounted(t,e,n){Wr(t,e,n,null,"mounted")},beforeUpdate(t,e,n,i){Wr(t,e,n,i,"beforeUpdate")},updated(t,e,n,i){Wr(t,e,n,i,"updated")}};function Hg(t,e){switch(t){case"SELECT":return Qi;case"TEXTAREA":return Ve;default:switch(e){case"checkbox":return Vg;case"radio":return ya;default:return Ve}}}function Wr(t,e,n,i,s){const a=Hg(t.tagName,n.props&&n.props.type)[s];a&&a(t,e,n,i)}const zg=["ctrl","shift","alt","meta"],Gg={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>zg.some(n=>t[`${n}Key`]&&!e.includes(n))},ct=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),i=e.join(".");return n[i]||(n[i]=(s,...r)=>{for(let a=0;a<e.length;a++){const l=Gg[e[a]];if(l&&l(s,e))return}return t(s,...r)})},Wg={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ft=(t,e)=>{const n=t._withKeys||(t._withKeys={}),i=e.join(".");return n[i]||(n[i]=s=>{if(!("key"in s))return;const r=Hi(s.key);if(e.some(a=>a===r||Wg[a]===r))return t(s)})},Xg=jt({patchProp:Fg},xg);let Wu;function qg(){return Wu||(Wu=Jm(Xg))}const Yg=(...t)=>{const e=qg().createApp(...t),{mount:n}=e;return e.mount=i=>{const s=$g(i);if(!s)return;const r=e._component;!it(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const a=n(s,!1,Kg(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),a},e};function Kg(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function $g(t){return It(t)?document.querySelector(t):t}const Zg="modulepreload",Jg=function(t){return"/calidadxx.github.io/"+t},Xu={},Qg=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=Jg(c),c in Xu)return;Xu[c]=!0;const o=c.endsWith(".css"),d=o?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const f=document.createElement("link");if(f.rel=o?"stylesheet":Zg,o||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),o)return new Promise((h,m)=>{f.addEventListener("load",h),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="186",jg=0,qu=1,e0=2,Ta=1,t0=2,sr=3,ss=0,dn=1,mi=2,_i=0,mr=1,ci=2,Yu=3,Ku=4,n0=5,As=100,i0=101,s0=102,r0=103,a0=104,o0=200,l0=201,c0=202,u0=203,Sh=204,bh=205,d0=206,f0=207,h0=208,p0=209,m0=210,g0=211,_0=212,v0=213,x0=214,Al=0,wl=1,Cl=2,Er=3,Rl=4,Pl=5,Dl=6,Il=7,Mh=0,S0=1,b0=2,Zn=0,yh=1,Th=2,Eh=3,Ah=4,wh=5,Ch=6,Rh=7,Ph=300,rs=301,Bs=302,Po=303,Do=304,uo=306,Ll=1e3,gi=1001,Ul=1002,zt=1003,M0=1004,Xr=1005,Jt=1006,Io=1007,ji=1008,yn=1009,Dh=1010,Ih=1011,Ar=1012,Oc=1013,Qn=1014,qn=1015,jn=1016,Bc=1017,kc=1018,wr=1020,Lh=35902,Uh=35899,Nh=1021,Fh=1022,Pn=1023,Ti=1026,es=1027,Oh=1028,Vc=1029,as=1030,Hc=1031,zc=1033,Ea=33776,Aa=33777,wa=33778,Ca=33779,Nl=35840,Fl=35841,Ol=35842,Bl=35843,kl=36196,Vl=37492,Hl=37496,zl=37488,Gl=37489,Va=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Kl=37811,$l=37812,Zl=37813,Jl=37814,Ql=37815,jl=37816,ec=37817,tc=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,Ha=36285,uc=36286,y0=3200,$u=0,T0=1,Oi="",bn="srgb",za="srgb-linear",Ga="linear",bt="srgb",Lo=7680,E0=519,A0=512,w0=513,C0=514,Gc=515,R0=516,P0=517,Wc=518,D0=519,I0=35044,Zu="300 es",Yn=2e3,Wa=2001;function L0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Xa(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function U0(){const t=Xa("canvas");return t.style.display="block",t}const Ju={};function Qu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Bh(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Qe(...t){t=Bh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=Bh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ls(...t){const e=t.join(" ");e in Ju||(Ju[e]=!0,Qe(...t))}function N0(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const F0={[Al]:wl,[Cl]:Dl,[Rl]:Il,[Er]:Pl,[wl]:Al,[Dl]:Cl,[Il]:Rl,[Pl]:Er};class ls{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uo=Math.PI/180,dc=180/Math.PI;function Ur(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function lt(t,e,n){return Math.max(e,Math.min(n,t))}function O0(t,e){return(t%e+e)%e}function No(t,e,n){return(1-n)*t+n*e}function Ys(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Qc=class Qc{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qc.prototype.isVector2=!0;let dt=Qc;class Hs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,l){let c=i[s+0],o=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],m=r[a+1],x=r[a+2],p=r[a+3];if(f!==p||c!==h||o!==m||d!==x){let g=c*h+o*m+d*x+f*p;g<0&&(h=-h,m=-m,x=-x,p=-p,g=-g);let _=1-l;if(g<.9995){const M=Math.acos(g),D=Math.sin(M);_=Math.sin(_*M)/D,l=Math.sin(l*M)/D,c=c*_+h*l,o=o*_+m*l,d=d*_+x*l,f=f*_+p*l}else{c=c*_+h*l,o=o*_+m*l,d=d*_+x*l,f=f*_+p*l;const M=1/Math.sqrt(c*c+o*o+d*d+f*f);c*=M,o*=M,d*=M,f*=M}}e[n]=c,e[n+1]=o,e[n+2]=d,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,s,r,a){const l=i[s],c=i[s+1],o=i[s+2],d=i[s+3],f=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return e[n]=l*x+d*f+c*m-o*h,e[n+1]=c*x+d*h+o*f-l*m,e[n+2]=o*x+d*m+l*h-c*f,e[n+3]=d*x-l*f-c*h-o*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(i/2),d=l(s/2),f=l(r/2),h=c(i/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*d*f+o*m*x,this._y=o*m*f-h*d*x,this._z=o*d*x+h*m*f,this._w=o*d*f-h*m*x;break;case"YXZ":this._x=h*d*f+o*m*x,this._y=o*m*f-h*d*x,this._z=o*d*x-h*m*f,this._w=o*d*f+h*m*x;break;case"ZXY":this._x=h*d*f-o*m*x,this._y=o*m*f+h*d*x,this._z=o*d*x+h*m*f,this._w=o*d*f-h*m*x;break;case"ZYX":this._x=h*d*f-o*m*x,this._y=o*m*f+h*d*x,this._z=o*d*x-h*m*f,this._w=o*d*f+h*m*x;break;case"YZX":this._x=h*d*f+o*m*x,this._y=o*m*f+h*d*x,this._z=o*d*x-h*m*f,this._w=o*d*f-h*m*x;break;case"XZY":this._x=h*d*f-o*m*x,this._y=o*m*f-h*d*x,this._z=o*d*x+h*m*f,this._w=o*d*f+h*m*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],l=n[5],c=n[9],o=n[2],d=n[6],f=n[10],h=i+l+f;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-o)*m,this._z=(a-s)*m}else if(i>l&&i>f){const m=2*Math.sqrt(1+i-l-f);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+o)/m}else if(l>f){const m=2*Math.sqrt(1+l-i-f);this._w=(r-o)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+f-i-l);this._w=(a-s)/m,this._x=(r+o)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,l=n._x,c=n._y,o=n._z,d=n._w;return this._x=i*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-i*o,this._z=r*d+a*o+i*c-s*l,this._w=a*d-i*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let c=1-n;if(l<.9995){const o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,n=Math.sin(n*o)/d,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const jc=class jc{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ju.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ju.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*i),d=2*(l*n-r*s),f=2*(r*i-a*n);return this.x=n+c*o+a*f-l*d,this.y=i+c*d+l*o-r*f,this.z=s+c*f+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,l=n.y,c=n.z;return this.x=s*c-r*l,this.y=r*a-i*c,this.z=i*l-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fo.copy(this).projectOnVector(e),this.sub(Fo)}reflect(e){return this.sub(Fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jc.prototype.isVector3=!0;let k=jc;const Fo=new k,ju=new Hs,eu=class eu{constructor(e,n,i,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,l,c,o)}set(e,n,i,s,r,a,l,c,o){const d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=n,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],l=i[3],c=i[6],o=i[1],d=i[4],f=i[7],h=i[2],m=i[5],x=i[8],p=s[0],g=s[3],_=s[6],M=s[1],D=s[4],S=s[7],E=s[2],y=s[5],A=s[8];return r[0]=a*p+l*M+c*E,r[3]=a*g+l*D+c*y,r[6]=a*_+l*S+c*A,r[1]=o*p+d*M+f*E,r[4]=o*g+d*D+f*y,r[7]=o*_+d*S+f*A,r[2]=h*p+m*M+x*E,r[5]=h*g+m*D+x*y,r[8]=h*_+m*S+x*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8];return n*a*d-n*l*o-i*r*d+i*l*c+s*r*o-s*a*c}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],f=d*a-l*o,h=l*c-d*r,m=o*r-a*c,x=n*f+i*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return e[0]=f*p,e[1]=(s*o-d*i)*p,e[2]=(l*i-s*a)*p,e[3]=h*p,e[4]=(d*n-s*c)*p,e[5]=(s*r-l*n)*p,e[6]=m*p,e[7]=(i*c-o*n)*p,e[8]=(a*n-i*r)*p,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,l){const c=Math.cos(r),o=Math.sin(r);return this.set(i*c,i*o,-i*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+n,0,0,1),this}scale(e,n){return Ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Oo.makeScale(e,n)),this}rotate(e){return Ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Oo.makeRotation(-e)),this}translate(e,n){return Ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Oo.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};eu.prototype.isMatrix3=!0;let nt=eu;const Oo=new nt,ed=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){const t={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===bt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===bt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ls("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ls("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[za]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:ed,fromXYZ:td,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:ed,fromXYZ:td,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),t}const ut=B0();function vi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Us(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let fs;class k0{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fs===void 0&&(fs=Xa("canvas")),fs.width=e.width,fs.height=e.height;const s=fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Xa("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(vi(n[i]/255)*255):n[i]=vi(n[i]);return{data:n,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let V0=0;class Xc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Bo(s[a].image)):r.push(Bo(s[a]))}else r=Bo(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Bo(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?k0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let H0=0;const ko=new k;class on extends ls{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=gi,s=gi,r=Jt,a=ji,l=Pn,c=yn,o=on.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ur(),this.name="",this.source=new Xc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Qe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Qe(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ph;on.DEFAULT_ANISOTROPY=1;const tu=class tu{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const c=e.elements,o=c[0],d=c[4],f=c[8],h=c[1],m=c[5],x=c[9],p=c[2],g=c[6],_=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-p)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+p)<.1&&Math.abs(x+g)<.1&&Math.abs(o+m+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(o+1)/2,S=(m+1)/2,E=(_+1)/2,y=(d+h)/4,A=(f+p)/4,b=(x+g)/4;return D>S&&D>E?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=y/i,r=A/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=b/r),this.set(i,s,r,n),this}let M=Math.sqrt((g-x)*(g-x)+(f-p)*(f-p)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(f-p)/M,this.z=(h-d)/M,this.w=Math.acos((o+m+_-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=lt(this.x,e.x,n.x),this.y=lt(this.y,e.y,n.y),this.z=lt(this.z,e.z,n.z),this.w=lt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=lt(this.x,e,n),this.y=lt(this.y,e,n),this.z=lt(this.z,e,n),this.w=lt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;let Dt=tu;class z0 extends ls{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n),this.textures=[];const s={width:e,height:n,depth:i.depth},r=new on(s),a=i.count;for(let l=0;l<a;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new Xc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends z0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class kh extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class G0 extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Za=class Za{constructor(e,n,i,s,r,a,l,c,o,d,f,h,m,x,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,l,c,o,d,f,h,m,x,p,g)}set(e,n,i,s,r,a,l,c,o,d,f,h,m,x,p,g){const _=this.elements;return _[0]=e,_[4]=n,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=c,_[2]=o,_[6]=d,_[10]=f,_[14]=h,_[3]=m,_[7]=x,_[11]=p,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*d,m=a*f,x=l*d,p=l*f;n[0]=c*d,n[4]=-c*f,n[8]=o,n[1]=m+x*o,n[5]=h-p*o,n[9]=-l*c,n[2]=p-h*o,n[6]=x+m*o,n[10]=a*c}else if(e.order==="YXZ"){const h=c*d,m=c*f,x=o*d,p=o*f;n[0]=h+p*l,n[4]=x*l-m,n[8]=a*o,n[1]=a*f,n[5]=a*d,n[9]=-l,n[2]=m*l-x,n[6]=p+h*l,n[10]=a*c}else if(e.order==="ZXY"){const h=c*d,m=c*f,x=o*d,p=o*f;n[0]=h-p*l,n[4]=-a*f,n[8]=x+m*l,n[1]=m+x*l,n[5]=a*d,n[9]=p-h*l,n[2]=-a*o,n[6]=l,n[10]=a*c}else if(e.order==="ZYX"){const h=a*d,m=a*f,x=l*d,p=l*f;n[0]=c*d,n[4]=x*o-m,n[8]=h*o+p,n[1]=c*f,n[5]=p*o+h,n[9]=m*o-x,n[2]=-o,n[6]=l*c,n[10]=a*c}else if(e.order==="YZX"){const h=a*c,m=a*o,x=l*c,p=l*o;n[0]=c*d,n[4]=p-h*f,n[8]=x*f+m,n[1]=f,n[5]=a*d,n[9]=-l*d,n[2]=-o*d,n[6]=m*f+x,n[10]=h-p*f}else if(e.order==="XZY"){const h=a*c,m=a*o,x=l*c,p=l*o;n[0]=c*d,n[4]=-f,n[8]=o*d,n[1]=h*f+p,n[5]=a*d,n[9]=m*f-x,n[2]=x*f-m,n[6]=l*d,n[10]=p*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,X0)}lookAt(e,n,i){const s=this.elements;return fn.subVectors(e,n),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ri.crossVectors(i,fn),Ri.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ri.crossVectors(i,fn)),Ri.normalize(),qr.crossVectors(fn,Ri),s[0]=Ri.x,s[4]=qr.x,s[8]=fn.x,s[1]=Ri.y,s[5]=qr.y,s[9]=fn.y,s[2]=Ri.z,s[6]=qr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],l=i[4],c=i[8],o=i[12],d=i[1],f=i[5],h=i[9],m=i[13],x=i[2],p=i[6],g=i[10],_=i[14],M=i[3],D=i[7],S=i[11],E=i[15],y=s[0],A=s[4],b=s[8],C=s[12],I=s[1],U=s[5],z=s[9],K=s[13],B=s[2],X=s[6],ne=s[10],H=s[14],ae=s[3],j=s[7],ee=s[11],ce=s[15];return r[0]=a*y+l*I+c*B+o*ae,r[4]=a*A+l*U+c*X+o*j,r[8]=a*b+l*z+c*ne+o*ee,r[12]=a*C+l*K+c*H+o*ce,r[1]=d*y+f*I+h*B+m*ae,r[5]=d*A+f*U+h*X+m*j,r[9]=d*b+f*z+h*ne+m*ee,r[13]=d*C+f*K+h*H+m*ce,r[2]=x*y+p*I+g*B+_*ae,r[6]=x*A+p*U+g*X+_*j,r[10]=x*b+p*z+g*ne+_*ee,r[14]=x*C+p*K+g*H+_*ce,r[3]=M*y+D*I+S*B+E*ae,r[7]=M*A+D*U+S*X+E*j,r[11]=M*b+D*z+S*ne+E*ee,r[15]=M*C+D*K+S*H+E*ce,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],d=e[2],f=e[6],h=e[10],m=e[14],x=e[3],p=e[7],g=e[11],_=e[15],M=c*m-o*h,D=l*m-o*f,S=l*h-c*f,E=a*m-o*d,y=a*h-c*d,A=a*f-l*d;return n*(p*M-g*D+_*S)-i*(x*M-g*E+_*y)+s*(x*D-p*E+_*A)-r*(x*S-p*y+g*A)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],d=e[10];return n*(a*d-l*o)-i*(r*d-l*c)+s*(r*o-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],f=e[9],h=e[10],m=e[11],x=e[12],p=e[13],g=e[14],_=e[15],M=n*l-i*a,D=n*c-s*a,S=n*o-r*a,E=i*c-s*l,y=i*o-r*l,A=s*o-r*c,b=d*p-f*x,C=d*g-h*x,I=d*_-m*x,U=f*g-h*p,z=f*_-m*p,K=h*_-m*g,B=M*K-D*z+S*U+E*I-y*C+A*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/B;return e[0]=(l*K-c*z+o*U)*X,e[1]=(s*z-i*K-r*U)*X,e[2]=(p*A-g*y+_*E)*X,e[3]=(h*y-f*A-m*E)*X,e[4]=(c*I-a*K-o*C)*X,e[5]=(n*K-s*I+r*C)*X,e[6]=(g*S-x*A-_*D)*X,e[7]=(d*A-h*S+m*D)*X,e[8]=(a*z-l*I+o*b)*X,e[9]=(i*I-n*z-r*b)*X,e[10]=(x*y-p*S+_*M)*X,e[11]=(f*S-d*y-m*M)*X,e[12]=(l*C-a*U-c*b)*X,e[13]=(n*U-i*C+s*b)*X,e[14]=(p*D-x*E-g*M)*X,e[15]=(d*E-f*D+h*M)*X,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,l=e.y,c=e.z,o=r*a,d=r*l;return this.set(o*a+i,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+i,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,l=n._z,c=n._w,o=r+r,d=a+a,f=l+l,h=r*o,m=r*d,x=r*f,p=a*d,g=a*f,_=l*f,M=c*o,D=c*d,S=c*f,E=i.x,y=i.y,A=i.z;return s[0]=(1-(p+_))*E,s[1]=(m+S)*E,s[2]=(x-D)*E,s[3]=0,s[4]=(m-S)*y,s[5]=(1-(h+_))*y,s[6]=(g+M)*y,s[7]=0,s[8]=(x+D)*A,s[9]=(g-M)*A,s[10]=(1-(h+p))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=hs.set(s[0],s[1],s[2]).length();const l=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);const o=1/a,d=1/l,f=1/c;return An.elements[0]*=o,An.elements[1]*=o,An.elements[2]*=o,An.elements[4]*=d,An.elements[5]*=d,An.elements[6]*=d,An.elements[8]*=f,An.elements[9]*=f,An.elements[10]*=f,n.setFromRotationMatrix(An),i.x=a,i.y=l,i.z=c,this}makePerspective(e,n,i,s,r,a,l=Yn,c=!1){const o=this.elements,d=2*r/(n-e),f=2*r/(i-s),h=(n+e)/(n-e),m=(i+s)/(i-s);let x,p;if(c)x=r/(a-r),p=a*r/(a-r);else if(l===Yn)x=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(l===Wa)x=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=f,o[9]=m,o[13]=0,o[2]=0,o[6]=0,o[10]=x,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,n,i,s,r,a,l=Yn,c=!1){const o=this.elements,d=2/(n-e),f=2/(i-s),h=-(n+e)/(n-e),m=-(i+s)/(i-s);let x,p;if(c)x=1/(a-r),p=a/(a-r);else if(l===Yn)x=-2/(a-r),p=-(a+r)/(a-r);else if(l===Wa)x=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=h,o[1]=0,o[5]=f,o[9]=0,o[13]=m,o[2]=0,o[6]=0,o[10]=x,o[14]=p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Za.prototype.isMatrix4=!0;let Pt=Za;const hs=new k,An=new Pt,W0=new k(0,0,0),X0=new k(1,1,1),Ri=new k,qr=new k,fn=new k,nd=new Pt,id=new Hs;class os{constructor(e=0,n=0,i=0,s=os.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],f=s[2],h=s[6],m=s[10];switch(n){case"XYZ":this._y=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}os.DEFAULT_ORDER="XYZ";class Vh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let q0=0;const sd=new k,ps=new Hs,ni=new Pt,Yr=new k,Ks=new k,Y0=new k,K0=new Hs,rd=new k(1,0,0),ad=new k(0,1,0),od=new k(0,0,1),ld={type:"added"},$0={type:"removed"},ms={type:"childadded",child:null},Vo={type:"childremoved",child:null};class ln extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new k,n=new os,i=new Hs,s=new k(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new nt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,n){return ps.setFromAxisAngle(e,n),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,n){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Yr.copy(e):Yr.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Ks,Yr,this.up):ni.lookAt(Yr,Ks,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ni),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),ms.child=e,this.dispatchEvent(ms),ms.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent($0),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Y0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,K0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){const f=c[o];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(e.animations,c))}}if(n){const l=a(e.geometries),c=a(e.materials),o=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),m=a(e.animations),x=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),o.length>0&&(i.textures=o),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(l){const c=[];for(const o in l){const d=l[o];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kr extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z0={type:"move"};class Ho{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const l=this._targetRay,c=this._grip,o=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(const p of e.hand.values()){const g=n.getJointPose(p,i),_=this._getHandJoint(o,p);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}const d=o.joints["index-finger-tip"],f=o.joints["thumb-tip"],h=d.position.distanceTo(f.position),m=.02,x=.005;o.inputState.pinching&&h>m+x?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=m-x&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Kr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function zo(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class mt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=ut.workingColorSpace){if(e=O0(e,1),n=lt(n,0,1),i=lt(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=zo(a,r,e+1/3),this.g=zo(a,r,e),this.b=zo(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,n=bn){function i(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=bn){const i=Hh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return ut.workingToColorSpace(qt.copy(this),e),Math.round(lt(qt.r*255,0,255))*65536+Math.round(lt(qt.g*255,0,255))*256+Math.round(lt(qt.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(qt.copy(this),n);const i=qt.r,s=qt.g,r=qt.b,a=Math.max(i,s,r),l=Math.min(i,s,r);let c,o;const d=(l+a)/2;if(l===a)c=0,o=0;else{const f=a-l;switch(o=d<=.5?f/(a+l):f/(2-a-l),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=o,e.l=d,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(qt.copy(this),n),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=bn){ut.workingToColorSpace(qt.copy(this),e);const n=qt.r,i=qt.g,s=qt.b;return e!==bn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+n,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Pi),e.getHSL($r);const i=No(Pi.h,$r.h,n),s=No(Pi.s,$r.s,n),r=No(Pi.l,$r.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new mt;mt.NAMES=Hh;class J0 extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new os,this.environmentIntensity=1,this.environmentRotation=new os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const wn=new k,ii=new k,Go=new k,si=new k,gs=new k,_s=new k,cd=new k,Wo=new k,Xo=new k,qo=new k,Yo=new Dt,Ko=new Dt,$o=new Dt;class Rn{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),wn.subVectors(e,n),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){wn.subVectors(s,n),ii.subVectors(i,n),Go.subVectors(e,n);const a=wn.dot(wn),l=wn.dot(ii),c=wn.dot(Go),o=ii.dot(ii),d=ii.dot(Go),f=a*o-l*l;if(f===0)return r.set(0,0,0),null;const h=1/f,m=(o*c-l*d)*h,x=(a*d-l*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,n,i,s,r,a,l,c){return this.getBarycoord(e,n,i,s,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,si.x),c.addScaledVector(a,si.y),c.addScaledVector(l,si.z),c)}static getInterpolatedAttribute(e,n,i,s,r,a){return Yo.setScalar(0),Ko.setScalar(0),$o.setScalar(0),Yo.fromBufferAttribute(e,n),Ko.fromBufferAttribute(e,i),$o.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(e,n,i,s){return wn.subVectors(i,n),ii.subVectors(e,n),wn.cross(ii).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),wn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Rn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,l;gs.subVectors(s,i),_s.subVectors(r,i),Wo.subVectors(e,i);const c=gs.dot(Wo),o=_s.dot(Wo);if(c<=0&&o<=0)return n.copy(i);Xo.subVectors(e,s);const d=gs.dot(Xo),f=_s.dot(Xo);if(d>=0&&f<=d)return n.copy(s);const h=c*f-d*o;if(h<=0&&c>=0&&d<=0)return a=c/(c-d),n.copy(i).addScaledVector(gs,a);qo.subVectors(e,r);const m=gs.dot(qo),x=_s.dot(qo);if(x>=0&&m<=x)return n.copy(r);const p=m*o-c*x;if(p<=0&&o>=0&&x<=0)return l=o/(o-x),n.copy(i).addScaledVector(_s,l);const g=d*x-m*f;if(g<=0&&f-d>=0&&m-x>=0)return cd.subVectors(r,s),l=(f-d)/(f-d+(m-x)),n.copy(s).addScaledVector(cd,l);const _=1/(g+p+h);return a=p*_,l=h*_,n.copy(i).addScaledVector(gs,a).addScaledVector(_s,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Nr{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Cn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Cn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Cn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zr.copy(i.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),Jr.subVectors(this.max,$s),vs.subVectors(e.a,$s),xs.subVectors(e.b,$s),Ss.subVectors(e.c,$s),Di.subVectors(xs,vs),Ii.subVectors(Ss,xs),Xi.subVectors(vs,Ss);let n=[0,-Di.z,Di.y,0,-Ii.z,Ii.y,0,-Xi.z,Xi.y,Di.z,0,-Di.x,Ii.z,0,-Ii.x,Xi.z,0,-Xi.x,-Di.y,Di.x,0,-Ii.y,Ii.x,0,-Xi.y,Xi.x,0];return!Zo(n,vs,xs,Ss,Jr)||(n=[1,0,0,0,1,0,0,0,1],!Zo(n,vs,xs,Ss,Jr))?!1:(Qr.crossVectors(Di,Ii),n=[Qr.x,Qr.y,Qr.z],Zo(n,vs,xs,Ss,Jr))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new k,new k,new k,new k,new k,new k,new k,new k],Cn=new k,Zr=new Nr,vs=new k,xs=new k,Ss=new k,Di=new k,Ii=new k,Xi=new k,$s=new k,Jr=new k,Qr=new k,qi=new k;function Zo(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){qi.fromArray(t,r);const l=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),o=n.dot(qi),d=i.dot(qi);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}const Ot=new k,jr=new dt;let Q0=0;class xi extends ls{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q0++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=I0,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)jr.fromBufferAttribute(this,n),jr.applyMatrix3(e),this.setXY(n,jr.x,jr.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Ys(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ys(n,this.array)),n}setX(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ys(n,this.array)),n}setY(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ys(n,this.array)),n}setZ(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ys(n,this.array)),n}setW(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class zh extends xi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Gh extends xi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Lt extends xi{constructor(e,n,i){super(new Float32Array(e),n,i)}}const j0=new Nr,Zs=new k,Jo=new k;class Fr{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):j0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);const n=Zs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Zs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Jo)),this.expandByPoint(Zs.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let e_=0;const Sn=new Pt,Qo=new ln,bs=new k,hn=new Nr,Js=new Nr,Vt=new k;class Gt extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(L0(e)?Gh:zh)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,n,i){return Sn.makeTranslation(e,n,i),this.applyMatrix4(Sn),this}scale(e,n,i){return Sn.makeScale(e,n,i),this.applyMatrix4(Sn),this}lookAt(e){return Qo.lookAt(e),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const l=n[r];Js.setFromBufferAttribute(l),this.morphTargetsRelative?(Vt.addVectors(hn.min,Js.min),hn.expandByPoint(Vt),Vt.addVectors(hn.max,Js.max),hn.expandByPoint(Vt)):(hn.expandByPoint(Js.min),hn.expandByPoint(Js.max))}hn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(n)for(let r=0,a=n.length;r<a;r++){const l=n[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)Vt.fromBufferAttribute(l,o),c&&(bs.fromBufferAttribute(e,o),Vt.add(bs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const l=[],c=[];for(let b=0;b<i.count;b++)l[b]=new k,c[b]=new k;const o=new k,d=new k,f=new k,h=new dt,m=new dt,x=new dt,p=new k,g=new k;function _(b,C,I){o.fromBufferAttribute(i,b),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),h.fromBufferAttribute(r,b),m.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),d.sub(o),f.sub(o),m.sub(h),x.sub(h);const U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(U),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(U),l[b].add(p),l[C].add(p),l[I].add(p),c[b].add(g),c[C].add(g),c[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,C=M.length;b<C;++b){const I=M[b],U=I.start,z=I.count;for(let K=U,B=U+z;K<B;K+=3)_(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const D=new k,S=new k,E=new k,y=new k;function A(b){E.fromBufferAttribute(s,b),y.copy(E);const C=l[b];D.copy(C),D.sub(E.multiplyScalar(E.dot(C))).normalize(),S.crossVectors(y,C);const U=S.dot(c[b])<0?-1:1;a.setXYZW(b,D.x,D.y,D.z,U)}for(let b=0,C=M.length;b<C;++b){const I=M[b],U=I.start,z=I.count;for(let K=U,B=U+z;K<B;K+=3)A(e.getX(K+0)),A(e.getX(K+1)),A(e.getX(K+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new xi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const s=new k,r=new k,a=new k,l=new k,c=new k,o=new k,d=new k,f=new k;if(e)for(let h=0,m=e.count;h<m;h+=3){const x=e.getX(h+0),p=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(n,x),r.fromBufferAttribute(n,p),a.fromBufferAttribute(n,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.fromBufferAttribute(i,g),l.add(d),c.add(d),o.add(d),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(g,o.x,o.y,o.z)}else for(let h=0,m=n.count;h<m;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Vt.fromBufferAttribute(e,n),Vt.normalize(),e.setXYZ(n,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(l,c){const o=l.array,d=l.itemSize,f=l.normalized,h=new o.constructor(c.length*d);let m=0,x=0;for(let p=0,g=c.length;p<g;p++){l.isInterleavedBufferAttribute?m=c[p]*l.data.stride+l.offset:m=c[p]*d;for(let _=0;_<d;_++)h[x++]=o[m++]}return new xi(h,d,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gt,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],o=e(c,i);n.setAttribute(l,o)}const r=this.morphAttributes;for(const l in r){const c=[],o=r[l];for(let d=0,f=o.length;d<f;d++){const h=o[d],m=e(h,i);c.push(m)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const o=a[l];n.addGroup(o.start,o.count,o.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const o=i[c];e.data.attributes[c]=o.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const o=this.morphAttributes[c],d=[];for(let f=0,h=o.length;f<h;f++){const m=o[f];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const o in s){const d=s[o];this.setAttribute(o,d.clone(n))}const r=e.morphAttributes;for(const o in r){const d=[],f=r[o];for(let h=0,m=f.length;h<m;h++)d.push(f[h].clone(n));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let o=0,d=a.length;o<d;o++){const f=a[o];this.addGroup(f.start,f.count,f.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jo=new k,t_=new k,n_=new nt;class Ni{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=jo.subVectors(i,n).cross(t_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||n_.getNormalMatrix(e),s=this.coplanarPoint(jo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let i_=0;class zs extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=mr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=bh,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=E0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lo,this.stencilZFail=Lo,this.stencilZPass=Lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Qe(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Qe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const l in r){const c=r[l];delete c.metadata,a.push(c)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ai=new k,el=new k,ea=new k,ta=new k;class qc{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ai.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,n),ai.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){el.copy(e).add(n).multiplyScalar(.5),ea.copy(n).sub(e).normalize(),ta.copy(this.origin).sub(el);const r=e.distanceTo(n)*.5,a=-this.direction.dot(ea),l=ta.dot(this.direction),c=-ta.dot(ea),o=ta.lengthSq(),d=Math.abs(1-a*a);let f,h,m,x;if(d>0)if(f=a*c-l,h=a*l-c,x=r*d,f>=0)if(h>=-x)if(h<=x){const p=1/d;f*=p,h*=p,m=f*(f+a*h+2*l)+h*(a*f+h+2*c)+o}else h=r,f=Math.max(0,-(a*h+l)),m=-f*f+h*(h+2*c)+o;else h=-r,f=Math.max(0,-(a*h+l)),m=-f*f+h*(h+2*c)+o;else h<=-x?(f=Math.max(0,-(-a*r+l)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+o):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+o):(f=Math.max(0,-(a*r+l)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+o);else h=a>0?-r:r,f=Math.max(0,-(a*h+l)),m=-f*f+h*(h+2*c)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(el).addScaledVector(ea,h),m}intersectSphere(e,n){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);const i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,l,c;const o=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return o>=0?(i=(e.min.x-h.x)*o,s=(e.max.x-h.x)*o):(i=(e.max.x-h.x)*o,s=(e.min.x-h.x)*o),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(l=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,n,i,s,r){const a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,f=e.x-a.x,h=e.y-a.y,m=e.z-a.z,x=n.x-a.x,p=n.y-a.y,g=n.z-a.z,_=i.x-a.x,M=i.y-a.y,D=i.z-a.z,S=Math.abs(c),E=Math.abs(o),y=Math.abs(d);let A,b,C,I,U,z,K,B,X,ne,H,ae;if(S>=E&&S>=y?(C=c,z=f,X=x,ae=_,c>=0?(A=o,b=d,I=h,U=m,K=p,B=g,ne=M,H=D):(A=d,b=o,I=m,U=h,K=g,B=p,ne=D,H=M)):E>=y?(C=o,z=h,X=p,ae=M,o>=0?(A=d,b=c,I=m,U=f,K=g,B=x,ne=D,H=_):(A=c,b=d,I=f,U=m,K=x,B=g,ne=_,H=D)):(C=d,z=m,X=g,ae=D,d>=0?(A=c,b=o,I=f,U=h,K=x,B=p,ne=_,H=M):(A=o,b=c,I=h,U=f,K=p,B=x,ne=M,H=_)),C===0)return null;const j=A/C,ee=b/C,ce=1/C,Ae=I-j*z,ze=U-ee*z,me=K-j*X,Oe=B-ee*X,Xe=ne-j*ae,$=H-ee*ae,oe=Xe*Oe-$*me,Ee=Ae*$-ze*Xe,Ke=me*ze-Oe*Ae;if(s){if(oe<0||Ee<0||Ke<0)return null}else if((oe<0||Ee<0||Ke<0)&&(oe>0||Ee>0||Ke>0))return null;const Ue=oe+Ee+Ke;if(Ue===0)return null;const R=ce*(oe*z+Ee*X+Ke*ae);return(Ue>0?R<0:R>0)?null:this.at(R/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gr extends zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new os,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ud=new Pt,Yi=new qc,na=new Fr,dd=new k,ia=new k,sa=new k,ra=new k,tl=new k,aa=new k,fd=new k,oa=new k;class vn extends ln{constructor(e=new Gt,n=new gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(r&&l){aa.set(0,0,0);for(let c=0,o=r.length;c<o;c++){const d=l[c],f=r[c];d!==0&&(tl.fromBufferAttribute(f,e),a?aa.addScaledVector(tl,d):aa.addScaledVector(tl.sub(n),d))}n.add(aa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(na.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(na,dd)===null||Yi.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(ud.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(ud),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Yi)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,p=h.length;x<p;x++){const g=h[x],_=a[g.materialIndex],M=Math.max(g.start,m.start),D=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,E=D;S<E;S+=3){const y=l.getX(S),A=l.getX(S+1),b=l.getX(S+2);s=la(this,_,e,i,o,d,f,y,A,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const x=Math.max(0,m.start),p=Math.min(l.count,m.start+m.count);for(let g=x,_=p;g<_;g+=3){const M=l.getX(g),D=l.getX(g+1),S=l.getX(g+2);s=la(this,a,e,i,o,d,f,M,D,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,p=h.length;x<p;x++){const g=h[x],_=a[g.materialIndex],M=Math.max(g.start,m.start),D=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let S=M,E=D;S<E;S+=3){const y=S,A=S+1,b=S+2;s=la(this,_,e,i,o,d,f,y,A,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const x=Math.max(0,m.start),p=Math.min(c.count,m.start+m.count);for(let g=x,_=p;g<_;g+=3){const M=g,D=g+1,S=g+2;s=la(this,a,e,i,o,d,f,M,D,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function s_(t,e,n,i,s,r,a,l){let c;if(e.side===dn?c=i.intersectTriangle(a,r,s,!0,l):c=i.intersectTriangle(s,r,a,e.side===ss,l),c===null)return null;oa.copy(l),oa.applyMatrix4(t.matrixWorld);const o=n.ray.origin.distanceTo(oa);return o<n.near||o>n.far?null:{distance:o,point:oa.clone(),object:t}}function la(t,e,n,i,s,r,a,l,c,o){t.getVertexPosition(l,ia),t.getVertexPosition(c,sa),t.getVertexPosition(o,ra);const d=s_(t,e,n,i,ia,sa,ra,fd);if(d){const f=new k;Rn.getBarycoord(fd,ia,sa,ra,f),s&&(d.uv=Rn.getInterpolatedAttribute(s,l,c,o,f,new dt)),r&&(d.uv1=Rn.getInterpolatedAttribute(r,l,c,o,f,new dt)),a&&(d.normal=Rn.getInterpolatedAttribute(a,l,c,o,f,new k),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:l,b:c,c:o,normal:new k,materialIndex:0};Rn.getNormal(ia,sa,ra,h.normal),d.face=h,d.barycoord=f}return d}class r_ extends on{constructor(e=null,n=1,i=1,s,r,a,l,c,o=zt,d=zt,f,h){super(null,a,l,c,o,d,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Fr,a_=new dt(.5,.5),ca=new k;class Wh{constructor(e=new Ni,n=new Ni,i=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Yn,i=!1){const s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],f=r[5],h=r[6],m=r[7],x=r[8],p=r[9],g=r[10],_=r[11],M=r[12],D=r[13],S=r[14],E=r[15];if(s[0].setComponents(o-a,m-d,_-x,E-M).normalize(),s[1].setComponents(o+a,m+d,_+x,E+M).normalize(),s[2].setComponents(o+l,m+f,_+p,E+D).normalize(),s[3].setComponents(o-l,m-f,_-p,E-D).normalize(),i)s[4].setComponents(c,h,g,S).normalize(),s[5].setComponents(o-c,m-h,_-g,E-S).normalize();else if(s[4].setComponents(o-c,m-h,_-g,E-S).normalize(),n===Yn)s[5].setComponents(o+c,m+h,_+g,E+S).normalize();else if(n===Wa)s[5].setComponents(c,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ki.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const n=a_.distanceTo(e.center);return Ki.radius=.7071067811865476+n,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fc extends zs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const qa=new k,Ya=new k,hd=new Pt,Qs=new qc,ua=new Fr,nl=new k,pd=new k;class Xh extends ln{constructor(e=new Gt,n=new fc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)qa.fromBufferAttribute(n,s-1),Ya.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=qa.distanceTo(Ya);e.setAttribute("lineDistance",new Lt(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;hd.copy(s).invert(),Qs.copy(e.ray).applyMatrix4(hd);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const m=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let p=m,g=x-1;p<g;p+=o){const _=d.getX(p),M=d.getX(p+1),D=da(this,e,Qs,c,_,M,p);D&&n.push(D)}if(this.isLineLoop){const p=d.getX(x-1),g=d.getX(m),_=da(this,e,Qs,c,p,g,x-1);_&&n.push(_)}}else{const m=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let p=m,g=x-1;p<g;p+=o){const _=da(this,e,Qs,c,p,p+1,p);_&&n.push(_)}if(this.isLineLoop){const p=da(this,e,Qs,c,x-1,m,x-1);p&&n.push(p)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function da(t,e,n,i,s,r,a){const l=t.geometry.attributes.position;if(qa.fromBufferAttribute(l,s),Ya.fromBufferAttribute(l,r),n.distanceSqToSegment(qa,Ya,nl,pd)>i)return;nl.applyMatrix4(t.matrixWorld);const o=e.ray.origin.distanceTo(nl);if(!(o<e.near||o>e.far))return{distance:o,point:pd.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const md=new k,gd=new k;class o_ extends Xh{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)md.fromBufferAttribute(n,s),gd.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+md.distanceTo(gd);e.setAttribute("lineDistance",new Lt(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hc extends zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _d=new Pt,pc=new qc,fa=new Fr,ha=new k;class l_ extends ln{constructor(e=new Gt,n=new hc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;_d.copy(s).invert(),pc.copy(e.ray).applyMatrix4(_d);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,o=i.index,f=i.attributes.position;if(o!==null){const h=Math.max(0,a.start),m=Math.min(o.count,a.start+a.count);for(let x=h,p=m;x<p;x++){const g=o.getX(x);ha.fromBufferAttribute(f,g),vd(ha,g,c,s,e,n,this)}}else{const h=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=h,p=m;x<p;x++)ha.fromBufferAttribute(f,x),vd(ha,x,c,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function vd(t,e,n,i,s,r,a){const l=pc.distanceSqToPoint(t);if(l<n){const c=new k;pc.closestPointToPoint(t,c),c.applyMatrix4(i);const o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class qh extends on{constructor(e=[],n=rs,i,s,r,a,l,c,o,d){super(e,n,i,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Cr extends on{constructor(e,n,i=Qn,s,r,a,l=zt,c=zt,o,d=Ti,f=1){if(d!==Ti&&d!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:f};super(h,s,r,a,l,c,d,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class c_ extends Cr{constructor(e,n=Qn,i=rs,s,r,a=zt,l=zt,c,o=Ti){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,n,i,s,r,a,l,c,o),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Yh extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Or extends Gt{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],o=[],d=[],f=[];let h=0,m=0;x("z","y","x",-1,-1,i,n,e,a,r,0),x("z","y","x",1,-1,i,n,-e,a,r,1),x("x","z","y",1,1,e,i,n,s,a,2),x("x","z","y",1,-1,e,i,-n,s,a,3),x("x","y","z",1,-1,e,n,i,s,r,4),x("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2));function x(p,g,_,M,D,S,E,y,A,b,C){const I=S/A,U=E/b,z=S/2,K=E/2,B=y/2,X=A+1,ne=b+1;let H=0,ae=0;const j=new k;for(let ee=0;ee<ne;ee++){const ce=ee*U-K;for(let Ae=0;Ae<X;Ae++){const ze=Ae*I-z;j[p]=ze*M,j[g]=ce*D,j[_]=B,o.push(j.x,j.y,j.z),j[p]=0,j[g]=0,j[_]=y>0?1:-1,d.push(j.x,j.y,j.z),f.push(Ae/A),f.push(1-ee/b),H+=1}}for(let ee=0;ee<b;ee++)for(let ce=0;ce<A;ce++){const Ae=h+ce+X*ee,ze=h+ce+X*(ee+1),me=h+(ce+1)+X*(ee+1),Oe=h+(ce+1)+X*ee;c.push(Ae,ze,Oe),c.push(ze,me,Oe),ae+=6}l.addGroup(m,ae,C),m+=ae,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yc extends Gt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};const r=[],a=[];l(s),o(i),d(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){const D=new k,S=new k,E=new k;for(let y=0;y<n.length;y+=3)m(n[y+0],D),m(n[y+1],S),m(n[y+2],E),c(D,S,E,M)}function c(M,D,S,E){const y=E+1,A=[];for(let b=0;b<=y;b++){A[b]=[];const C=M.clone().lerp(S,b/y),I=D.clone().lerp(S,b/y),U=y-b;for(let z=0;z<=U;z++)z===0&&b===y?A[b][z]=C:A[b][z]=C.clone().lerp(I,z/U)}for(let b=0;b<y;b++)for(let C=0;C<2*(y-b)-1;C++){const I=Math.floor(C/2);C%2===0?(h(A[b][I+1]),h(A[b+1][I]),h(A[b][I])):(h(A[b][I+1]),h(A[b+1][I+1]),h(A[b+1][I]))}}function o(M){const D=new k;for(let S=0;S<r.length;S+=3)D.x=r[S+0],D.y=r[S+1],D.z=r[S+2],D.normalize().multiplyScalar(M),r[S+0]=D.x,r[S+1]=D.y,r[S+2]=D.z}function d(){const M=new k;for(let D=0;D<r.length;D+=3){M.x=r[D+0],M.y=r[D+1],M.z=r[D+2];const S=g(M)/2/Math.PI+.5,E=_(M)/Math.PI+.5;a.push(S,1-E)}x(),f()}function f(){for(let M=0;M<a.length;M+=6){const D=a[M+0],S=a[M+2],E=a[M+4],y=Math.max(D,S,E),A=Math.min(D,S,E);y>.9&&A<.1&&(D<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function m(M,D){const S=M*3;D.x=e[S+0],D.y=e[S+1],D.z=e[S+2]}function x(){const M=new k,D=new k,S=new k,E=new k,y=new dt,A=new dt,b=new dt;for(let C=0,I=0;C<r.length;C+=9,I+=6){M.set(r[C+0],r[C+1],r[C+2]),D.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),y.set(a[I+0],a[I+1]),A.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),E.copy(M).add(D).add(S).divideScalar(3);const U=g(E);p(y,I+0,M,U),p(A,I+2,D,U),p(b,I+4,S,U)}}function p(M,D,S,E){E<0&&M.x===1&&(a[D]=M.x-1),S.x===0&&S.z===0&&(a[D]=E/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function _(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.vertices,e.indices,e.radius,e.detail)}}class u_{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let s=0;const r=i.length;let a;n?a=n:a=e*i[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=i[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const d=i[s],h=i[s+1]-d,m=(a-d)/h;return(s+m)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),l=this.getPoint(r),c=n||(a.isVector2?new dt:new k);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new k,s=[],r=[],a=[],l=new k,c=new Pt;for(let m=0;m<=e;m++){const x=m/e;s[m]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let o=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=o&&(o=d,i.set(1,0,0)),f<=o&&(o=f,i.set(0,1,0)),h<=o&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();const x=Math.acos(lt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,x))}a[m].crossVectors(s[m],r[m])}if(n===!0){let m=Math.acos(lt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function Kc(){let t=0,e=0,n=0,i=0;function s(r,a,l,c){t=r,e=l,n=-3*r+3*a-2*l-c,i=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,d,f){let h=(a-r)/o-(l-r)/(o+d)+(l-a)/d,m=(l-a)/d-(c-a)/(d+f)+(c-l)/f;h*=d,m*=d,s(a,l,h,m)},calc:function(r){const a=r*r,l=a*r;return t+e*r+n*a+i*l}}}const xd=new k,Sd=new k,il=new Kc,sl=new Kc,rl=new Kc;class d_ extends u_{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new k){const i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,d;this.closed||l>0?o=s[(l-1)%r]:(Sd.subVectors(s[0],s[1]).add(s[0]),o=Sd);const f=s[l%r],h=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=xd),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(o.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m),g=Math.pow(h.distanceToSquared(d),m);p<1e-4&&(p=1),x<1e-4&&(x=p),g<1e-4&&(g=p),il.initNonuniformCatmullRom(o.x,f.x,h.x,d.x,x,p,g),sl.initNonuniformCatmullRom(o.y,f.y,h.y,d.y,x,p,g),rl.initNonuniformCatmullRom(o.z,f.z,h.z,d.z,x,p,g)}else this.curveType==="catmullrom"&&(il.initCatmullRom(o.x,f.x,h.x,d.x,this.tension),sl.initCatmullRom(o.y,f.y,h.y,d.y,this.tension),rl.initCatmullRom(o.z,f.z,h.z,d.z,this.tension));return i.set(il.calc(c),sl.calc(c),rl.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class $c extends Yc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new $c(e.radius,e.detail)}}class fo extends Gt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,l=Math.floor(i),c=Math.floor(s),o=l+1,d=c+1,f=e/l,h=n/c,m=[],x=[],p=[],g=[];for(let _=0;_<d;_++){const M=_*h-a;for(let D=0;D<o;D++){const S=D*f-r;x.push(S,-M,0),p.push(0,0,1),g.push(D/l),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let M=0;M<l;M++){const D=M+o*_,S=M+o*(_+1),E=M+1+o*(_+1),y=M+1+o*_;m.push(D,S,y),m.push(S,E,y)}this.setIndex(m),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(p,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ka extends Gt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let o=0;const d=[],f=new k,h=new k,m=[],x=[],p=[],g=[];for(let _=0;_<=i;_++){const M=[],D=_/i,S=a+D*l,E=e*Math.cos(S),y=Math.sqrt(e*e-E*E);let A=0;_===0&&a===0?A=.5/n:_===i&&c===Math.PI&&(A=-.5/n);for(let b=0;b<=n;b++){const C=b/n,I=s+C*r;f.x=-y*Math.cos(I),f.y=E,f.z=y*Math.sin(I),x.push(f.x,f.y,f.z),h.copy(f).normalize(),p.push(h.x,h.y,h.z),g.push(C+A,1-D),M.push(o++)}d.push(M)}for(let _=0;_<i;_++)for(let M=0;M<n;M++){const D=d[_][M+1],S=d[_][M],E=d[_+1][M],y=d[_+1][M+1];(_!==0||a>0)&&m.push(D,S,y),(_!==i-1||c<Math.PI)&&m.push(S,E,y)}this.setIndex(m),this.setAttribute("position",new Lt(x,3)),this.setAttribute("normal",new Lt(p,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ka(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zc extends Gt{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);const c=[],o=[],d=[],f=[],h=new k,m=new k,x=new k;for(let p=0;p<=i;p++){const g=a+p/i*l;for(let _=0;_<=s;_++){const M=_/s*r;m.x=(e+n*Math.cos(g))*Math.cos(M),m.y=(e+n*Math.cos(g))*Math.sin(M),m.z=n*Math.sin(g),o.push(m.x,m.y,m.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),x.subVectors(m,h).normalize(),d.push(x.x,x.y,x.z),f.push(_/s),f.push(p/i)}}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,M=(s+1)*(p-1)+g-1,D=(s+1)*(p-1)+g,S=(s+1)*p+g;c.push(_,M,S),c.push(M,D,S)}this.setIndex(c),this.setAttribute("position",new Lt(o,3)),this.setAttribute("normal",new Lt(d,3)),this.setAttribute("uv",new Lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ks(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(bd(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(bd(s[0])){const r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function nn(t){const e={};for(let n=0;n<t.length;n++){const i=ks(t[n]);for(const s in i)e[s]=i[s]}return e}function bd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function f_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Kh(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const h_={clone:ks,merge:nn};var p_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p_,this.fragmentShader=m_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=f_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class g_ extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class __ extends zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class v_ extends zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pa=new k,ma=new Hs,Bn=new k;class $h extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(pa,ma,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Li=new k,Md=new dt,yd=new dt;class Mn extends $h{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=dc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,n){return this.getViewBounds(e,Md,yd),n.subVectors(yd,Md)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,n-=a.offsetY*i/o,s*=a.width/c,i*=a.height/o}const l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Zh extends $h{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,l=s+n,c=s-n;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ms=-90,ys=1;class x_ extends ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Ms,ys,e,n);s.layers=this.layers,this.add(s);const r=new Mn(Ms,ys,e,n);r.layers=this.layers,this.add(r);const a=new Mn(Ms,ys,e,n);a.layers=this.layers,this.add(a);const l=new Mn(Ms,ys,e,n);l.layers=this.layers,this.add(l);const c=new Mn(Ms,ys,e,n);c.layers=this.layers,this.add(c);const o=new Mn(Ms,ys,e,n);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,l,c]=n;for(const o of n)this.remove(o);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of n)this.add(o),o.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,l,c,o,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),i.texture.generateMipmaps=p,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(f,h,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class S_ extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class b_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Qe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const nu=class nu{constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){const r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};nu.prototype.isMatrix2=!0;let Td=nu;function Ed(t,e,n,i){const s=M_(i);switch(n){case Nh:return t*e;case Oh:return t*e/s.components*s.byteLength;case Vc:return t*e/s.components*s.byteLength;case as:return t*e*2/s.components*s.byteLength;case Hc:return t*e*2/s.components*s.byteLength;case Fh:return t*e*3/s.components*s.byteLength;case Pn:return t*e*4/s.components*s.byteLength;case zc:return t*e*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ca:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Bl:return Math.max(t,16)*Math.max(e,8)/4;case Nl:case Ol:return Math.max(t,8)*Math.max(e,8)/2;case kl:case Vl:case zl:case Gl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Va:case Wl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ec:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case tc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case nc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ic:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case sc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case rc:case ac:case oc:return Math.ceil(t/4)*Math.ceil(e/4)*16;case lc:case cc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ha:case uc:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function M_(t){switch(t){case yn:case Dh:return{byteLength:1,components:1};case Ar:case Ih:case jn:return{byteLength:2,components:1};case Bc:case kc:return{byteLength:2,components:4};case Qn:case Oc:case qn:return{byteLength:4,components:1};case Lh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jh(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function y_(t){const e=new WeakMap;function n(l,c){const o=l.array,d=l.usage,f=o.byteLength,h=t.createBuffer();t.bindBuffer(c,h),t.bufferData(c,o,d),l.onUploadCallback();let m;if(o instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)m=t.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(o instanceof Int16Array)m=t.SHORT;else if(o instanceof Uint32Array)m=t.UNSIGNED_INT;else if(o instanceof Int32Array)m=t.INT;else if(o instanceof Int8Array)m=t.BYTE;else if(o instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:h,type:m,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,o){const d=c.array,f=c.updateRanges;if(t.bindBuffer(o,l),f.length===0)t.bufferSubData(o,0,d);else{f.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<f.length;m++){const x=f[h],p=f[m];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++h,f[h]=p)}f.length=h+1;for(let m=0,x=f.length;m<x;m++){const p=f[m];t.bufferSubData(o,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,n(l,c));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(o.buffer,l,c),o.version=l.version}}return{get:s,remove:r,update:a}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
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
#endif`,A_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,D_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
#endif`,L_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,B_=`#ifdef USE_BUMPMAP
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y_=`#define PI 3.141592653589793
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
} // validated`,K_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",tv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sv=`#ifdef USE_ENVMAP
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
#endif`,rv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,av=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dv=`#ifdef USE_GRADIENTMAP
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
}`,fv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mv=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,gv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Mv=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,yv=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Av=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`#ifdef USE_MORPHTARGETS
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
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ax=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cx=`float getShadowMask() {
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
}`,ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,px=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ex=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,kx=`uniform vec3 diffuse;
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
}`,Vx=`#define LAMBERT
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
}`,Hx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,zx=`#define MATCAP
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
}`,Gx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Kx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Jx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,eS=`#include <common>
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
}`,tS=`uniform vec3 color;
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
}`,nS=`uniform float rotation;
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
}`,iS=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:T_,alphahash_pars_fragment:E_,alphamap_fragment:A_,alphamap_pars_fragment:w_,alphatest_fragment:C_,alphatest_pars_fragment:R_,aomap_fragment:P_,aomap_pars_fragment:D_,batching_pars_vertex:I_,batching_vertex:L_,begin_vertex:U_,beginnormal_vertex:N_,bsdfs:F_,iridescence_fragment:O_,bumpmap_pars_fragment:B_,clipping_planes_fragment:k_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:H_,clipping_planes_vertex:z_,color_fragment:G_,color_pars_fragment:W_,color_pars_vertex:X_,color_vertex:q_,common:Y_,cube_uv_reflection_fragment:K_,defaultnormal_vertex:$_,displacementmap_pars_vertex:Z_,displacementmap_vertex:J_,emissivemap_fragment:Q_,emissivemap_pars_fragment:j_,colorspace_fragment:ev,colorspace_pars_fragment:tv,envmap_fragment:nv,envmap_common_pars_fragment:iv,envmap_pars_fragment:sv,envmap_pars_vertex:rv,envmap_physical_pars_fragment:gv,envmap_vertex:av,fog_vertex:ov,fog_pars_vertex:lv,fog_fragment:cv,fog_pars_fragment:uv,gradientmap_pars_fragment:dv,lightmap_pars_fragment:fv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:pv,lights_pars_begin:mv,lights_toon_fragment:_v,lights_toon_pars_fragment:vv,lights_phong_fragment:xv,lights_phong_pars_fragment:Sv,lights_physical_fragment:bv,lights_physical_pars_fragment:Mv,lights_fragment_begin:yv,lights_fragment_maps:Tv,lights_fragment_end:Ev,lightprobes_pars_fragment:Av,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Cv,logdepthbuf_pars_vertex:Rv,logdepthbuf_vertex:Pv,map_fragment:Dv,map_pars_fragment:Iv,map_particle_fragment:Lv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:kv,morphtarget_pars_vertex:Vv,morphtarget_vertex:Hv,normal_fragment_begin:zv,normal_fragment_maps:Gv,normal_pars_fragment:Wv,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Zv,iridescence_pars_fragment:Jv,opaque_fragment:Qv,packing:jv,premultiplied_alpha_fragment:ex,project_vertex:tx,dithering_fragment:nx,dithering_pars_fragment:ix,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ax,shadowmap_pars_vertex:ox,shadowmap_vertex:lx,shadowmask_pars_fragment:cx,skinbase_vertex:ux,skinning_pars_vertex:dx,skinning_vertex:fx,skinnormal_vertex:hx,specularmap_fragment:px,specularmap_pars_fragment:mx,tonemapping_fragment:gx,tonemapping_pars_fragment:_x,transmission_fragment:vx,transmission_pars_fragment:xx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:Mx,worldpos_vertex:yx,background_vert:Tx,background_frag:Ex,backgroundCube_vert:Ax,backgroundCube_frag:wx,cube_vert:Cx,cube_frag:Rx,depth_vert:Px,depth_frag:Dx,distance_vert:Ix,distance_frag:Lx,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:kx,meshlambert_vert:Vx,meshlambert_frag:Hx,meshmatcap_vert:zx,meshmatcap_frag:Gx,meshnormal_vert:Wx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Kx,meshphysical_frag:$x,meshtoon_vert:Zx,meshtoon_frag:Jx,points_vert:Qx,points_frag:jx,shadow_vert:eS,shadow_frag:tS,sprite_vert:nS,sprite_frag:iS},Ie={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new mt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:nn([Ie.points,Ie.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:nn([Ie.common,Ie.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:nn([Ie.sprite,Ie.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:nn([Ie.lights,Ie.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const ga={r:0,b:0,g:0},sS=new Pt,Qh=new nt;Qh.set(-1,0,0,0,1,0,0,0,1);function rS(t,e,n,i,s,r){const a=new mt(0);let l=s===!0?0:1,c,o,d=null,f=0,h=null;function m(M){let D=M.isScene===!0?M.background:null;if(D&&D.isTexture){const S=M.backgroundBlurriness>0;D=e.get(D,S)}return D}function x(M){let D=!1;const S=m(M);S===null?g(a,l):S&&S.isColor&&(g(S,1),D=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function p(M,D){const S=m(D);S&&(S.isCubeTexture||S.mapping===uo)?(o===void 0&&(o=new vn(new Or(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ks(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),o.material.uniforms.envMap.value=S,o.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(D.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(Qh),o.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,(d!==S||f!==S.version||h!==t.toneMapping)&&(o.material.needsUpdate=!0,d=S,f=S.version,h=t.toneMapping),o.layers.enableAll(),M.unshift(o,o.geometry,o.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new vn(new fo(2,2),new ei({name:"BackgroundMaterial",uniforms:ks(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=ut.getTransfer(S.colorSpace)!==bt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||f!==S.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,d=S,f=S.version,h=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function g(M,D){M.getRGB(ga,Kh(t)),n.buffers.color.setClear(ga.r,ga.g,ga.b,D,r)}function _(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,D=1){a.set(M),l=D,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,g(a,l)},render:x,addToRenderList:p,dispose:_}}function aS(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function l(U,z,K,B,X){let ne=!1;const H=f(U,B,K,z);r!==H&&(r=H,o(r.object)),ne=m(U,B,K,X),ne&&x(U,B,K,X),X!==null&&e.update(X,t.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,S(U,z,K,B),X!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return t.createVertexArray()}function o(U){return t.bindVertexArray(U)}function d(U){return t.deleteVertexArray(U)}function f(U,z,K,B){const X=B.wireframe===!0;let ne=i[z.id];ne===void 0&&(ne={},i[z.id]=ne);const H=U.isInstancedMesh===!0?U.id:0;let ae=ne[H];ae===void 0&&(ae={},ne[H]=ae);let j=ae[K.id];j===void 0&&(j={},ae[K.id]=j);let ee=j[X];return ee===void 0&&(ee=h(c()),j[X]=ee),ee}function h(U){const z=[],K=[],B=[];for(let X=0;X<n;X++)z[X]=0,K[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:K,attributeDivisors:B,object:U,attributes:{},index:null}}function m(U,z,K,B){const X=r.attributes,ne=z.attributes;let H=0;const ae=K.getAttributes();for(const j in ae)if(ae[j].location>=0){const ce=X[j];let Ae=ne[j];if(Ae===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(Ae=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(Ae=U.instanceColor)),ce===void 0||ce.attribute!==Ae||Ae&&ce.data!==Ae.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function x(U,z,K,B){const X={},ne=z.attributes;let H=0;const ae=K.getAttributes();for(const j in ae)if(ae[j].location>=0){let ce=ne[j];ce===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));const Ae={};Ae.attribute=ce,ce&&ce.data&&(Ae.data=ce.data),X[j]=Ae,H++}r.attributes=X,r.attributesNum=H,r.index=B}function p(){const U=r.newAttributes;for(let z=0,K=U.length;z<K;z++)U[z]=0}function g(U){_(U,0)}function _(U,z){const K=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;K[U]=1,B[U]===0&&(t.enableVertexAttribArray(U),B[U]=1),X[U]!==z&&(t.vertexAttribDivisor(U,z),X[U]=z)}function M(){const U=r.newAttributes,z=r.enabledAttributes;for(let K=0,B=z.length;K<B;K++)z[K]!==U[K]&&(t.disableVertexAttribArray(K),z[K]=0)}function D(U,z,K,B,X,ne,H){H===!0?t.vertexAttribIPointer(U,z,K,X,ne):t.vertexAttribPointer(U,z,K,B,X,ne)}function S(U,z,K,B){p();const X=B.attributes,ne=K.getAttributes(),H=z.defaultAttributeValues;for(const ae in ne){const j=ne[ae];if(j.location>=0){let ee=X[ae];if(ee===void 0&&(ae==="instanceMatrix"&&U.instanceMatrix&&(ee=U.instanceMatrix),ae==="instanceColor"&&U.instanceColor&&(ee=U.instanceColor)),ee!==void 0){const ce=ee.normalized,Ae=ee.itemSize,ze=e.get(ee);if(ze===void 0)continue;const me=ze.buffer,Oe=ze.type,Xe=ze.bytesPerElement,$=Oe===t.INT||Oe===t.UNSIGNED_INT||ee.gpuType===Oc;if(ee.isInterleavedBufferAttribute){const oe=ee.data,Ee=oe.stride,Ke=ee.offset;if(oe.isInstancedInterleavedBuffer){for(let Ue=0;Ue<j.locationSize;Ue++)_(j.location+Ue,oe.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ue=0;Ue<j.locationSize;Ue++)g(j.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,me);for(let Ue=0;Ue<j.locationSize;Ue++)D(j.location+Ue,Ae/j.locationSize,Oe,ce,Ee*Xe,(Ke+Ae/j.locationSize*Ue)*Xe,$)}else{if(ee.isInstancedBufferAttribute){for(let oe=0;oe<j.locationSize;oe++)_(j.location+oe,ee.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<j.locationSize;oe++)g(j.location+oe);t.bindBuffer(t.ARRAY_BUFFER,me);for(let oe=0;oe<j.locationSize;oe++)D(j.location+oe,Ae/j.locationSize,Oe,ce,Ae*Xe,Ae/j.locationSize*oe*Xe,$)}}else if(H!==void 0){const ce=H[ae];if(ce!==void 0)switch(ce.length){case 2:t.vertexAttrib2fv(j.location,ce);break;case 3:t.vertexAttrib3fv(j.location,ce);break;case 4:t.vertexAttrib4fv(j.location,ce);break;default:t.vertexAttrib1fv(j.location,ce)}}}}M()}function E(){C();for(const U in i){const z=i[U];for(const K in z){const B=z[K];for(const X in B){const ne=B[X];for(const H in ne)d(ne[H].object),delete ne[H];delete B[X]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;const z=i[U.id];for(const K in z){const B=z[K];for(const X in B){const ne=B[X];for(const H in ne)d(ne[H].object),delete ne[H];delete B[X]}}delete i[U.id]}function A(U){for(const z in i){const K=i[z];for(const B in K){const X=K[B];if(X[U.id]===void 0)continue;const ne=X[U.id];for(const H in ne)d(ne[H].object),delete ne[H];delete X[U.id]}}}function b(U){for(const z in i){const K=i[z],B=U.isInstancedMesh===!0?U.id:0,X=K[B];if(X!==void 0){for(const ne in X){const H=X[ne];for(const ae in H)d(H[ae].object),delete H[ae];delete X[ne]}delete K[B],Object.keys(K).length===0&&delete i[z]}}}function C(){I(),a=!0,r!==s&&(r=s,o(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:A,initAttributes:p,enableAttribute:g,disableUnusedAttributes:M}}function oS(t,e,n){let i;function s(c){i=c}function r(c,o){t.drawArrays(i,c,o),n.update(o,i,1)}function a(c,o,d){d!==0&&(t.drawArraysInstanced(i,c,o,d),n.update(o,i,d))}function l(c,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,o,0,d);let h=0;for(let m=0;m<d;m++)h+=o[m];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function lS(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Pn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const b=A===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yn&&A!==qn&&!b&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=n.precision!==void 0?n.precision:"highp";const d=c(o);d!==o&&(Qe("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);const f=n.logarithmicDepthBuffer===!0,h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),_=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),D=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),y=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:M,maxVaryings:D,maxFragmentUniforms:S,maxSamples:E,samples:y}}function cS(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new Ni,l=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const m=f.length!==0||h||i!==0||s;return s=h,i=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){n=d(f,h,0)},this.setState=function(f,h,m){const x=f.clippingPlanes,p=f.clipIntersection,g=f.clipShadows,_=t.get(f);if(!s||x===null||x.length===0||r&&!g)r?d(null):o();else{const M=r?0:i,D=M*4;let S=_.clippingState||null;c.value=S,S=d(x,h,D,m);for(let E=0;E!==D;++E)S[E]=n[E];_.clippingState=S,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,m,x){const p=f!==null?f.length:0;let g=null;if(p!==0){if(g=c.value,x!==!0||g===null){const _=m+p*4,M=h.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<_)&&(g=new Float32Array(_));for(let D=0,S=m;D!==p;++D,S+=4)a.copy(f[D]).applyMatrix4(M,l),a.normal.toArray(g,S),g[S+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,g}}const Cs=4,uS=6,dS=20,fS=256,js=new Zh,Ad=new mt;let al=null,ol=0,ll=0,cl=!1;const hS=new k,$i=new k;class wd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:l=hS}=r;al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,l),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(al,ol,ll),this._renderer.xr.enabled=cl,e.scissorTest=!1,Ts(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===rs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),al=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),ll=this._renderer.getActiveMipmapLevel(),cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:jn,format:Pn,colorSpace:za,depthBuffer:!1},s=Cd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,n,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=pS(r)),this._blurMaterial=gS(r,e,n),this._ggxMaterial=mS(r,e,n)}return s}_compileMaterial(e){const n=new vn(new Gt,e);this._renderer.compile(n,js)}_sceneToCubeUV(e,n,i,s,r){const c=new Mn(90,1,n,i),o=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,m=f.toneMapping;f.getClearColor(Ad),f.toneMapping=Zn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vn(new Or,new gr({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));const p=this._backgroundBox,g=p.material;let _=!1;const M=e.background;M?M.isColor&&(g.color.copy(M),e.background=null,_=!0):(g.color.copy(Ad),_=!0);for(let D=0;D<6;D++){const S=D%3;S===0?(c.up.set(0,o[D],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[D],r.y,r.z)):S===1?(c.up.set(0,0,o[D]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[D],r.z)):(c.up.set(0,o[D],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[D]));const E=this._cubeSize;Ts(s,S*E,D>2?E:0,E,E),f.setRenderTarget(s),_&&f.render(p,c),f.render(e,c)}f.toneMapping=m,f.autoClear=h,e.background=M}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===rs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const l=r.uniforms;l.envMap.value=e;const c=this._cubeSize;Ts(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(a,js)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);n.autoClear=i}_applyGGXFilter(e,n,i){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,l=this._lodMeshes[i];l.material=a;const c=a.uniforms,o=i/(this._lodMeshes.length-1),d=n/(this._lodMeshes.length-1),f=Math.sqrt(o*o-d*d),h=o*1.25,m=f*h,{_lodMax:x}=this,p=this._sizeLods[i],g=3*p*(i>x-Cs?i-x+Cs:0),_=4*(this._cubeSize-p);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=x-n,Ts(r,g,_,3*p,2*p),s.setRenderTarget(r),s.render(l,js),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-i,Ts(e,g,_,3*p,2*p),s.setRenderTarget(e),s.render(l,js)}_blur(e,n,i,s){const r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,n,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,n,i,s,r){const a=this._renderer,l=this._blurMaterial,c=this._lodMeshes[s];c.material=l;const o=l.uniforms;o.envMap.value=e.texture,o.sigma.value=r,o.mipInt.value=this._lodMax-i;const d=this._sizeLods[s],f=3*d*(s>this._lodMax-Cs?s-this._lodMax+Cs:0),h=4*(this._cubeSize-d);Ts(n,f,h,3*d,2*d),a.setRenderTarget(n),a.render(c,js)}}function pS(t){const e=[],n=[];let i=t;const s=t-Cs+1+uS;for(let r=0;r<s;r++){const a=Math.pow(2,i);e.push(a);const l=1/(a-2),c=-l,o=1+l,d=[c,c,o,c,o,o,c,c,o,o,c,o],f=6,h=6,m=3,x=new Float32Array(m*h*f),p=new Float32Array(m*h*f);for(let _=0;_<f;_++){const M=_%3*2/3-1,D=_>2?0:-1,S=[M,D,0,M+2/3,D,0,M+2/3,D+1,0,M,D,0,M+2/3,D+1,0,M,D+1,0];x.set(S,m*h*_);for(let E=0;E<h;E++){const y=d[E*2]*2-1,A=d[E*2+1]*2-1;_===0?$i.set(1,A,y):_===1?$i.set(-y,1,-A):_===2?$i.set(-y,A,1):_===3?$i.set(-1,A,-y):_===4?$i.set(-y,-1,A):$i.set(y,A,-1),$i.toArray(p,(_*h+E)*m)}}const g=new Gt;g.setAttribute("position",new xi(x,m)),g.setAttribute("outputDirection",new xi(p,m)),n.push(new vn(g,null)),i>Cs&&i--}return{lodMeshes:n,sizeLods:e}}function Cd(t,e,n){const i=new In(t,e,n);return i.texture.mapping=uo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ts(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function mS(t,e,n){return new ei({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:fS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ho(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function gS(t,e,n){return new ei({name:"SphericalGaussianBlur",defines:{SAMPLES:dS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ho(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Rd(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Pd(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function ho(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class jh extends In{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qh(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Or(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:_i});r.uniforms.tEquirect.value=n;const a=new vn(s,r),l=n.minFilter;return n.minFilter===ji&&(n.minFilter=Jt),new x_(1,10,this).update(e,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}function _S(t){let e=new WeakMap,n=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){const m=h.mapping;if(m===Po||m===Do)if(e.has(h)){const x=e.get(h).texture;return l(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const p=new jh(x.height);return p.fromEquirectangularTexture(t,h),e.set(h,p),h.addEventListener("dispose",o),l(p.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const m=h.mapping,x=m===Po||m===Do,p=m===rs||m===Bs;if(x||p){let g=n.get(h);const _=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return i===null&&(i=new wd(t)),g=x?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return x&&M&&M.height>0||p&&M&&c(M)?(i===null&&(i=new wd(t)),g=x?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function l(h,m){return m===Po?h.mapping=rs:m===Do&&(h.mapping=Bs),h}function c(h){let m=0;const x=6;for(let p=0;p<x;p++)h[p]!==void 0&&m++;return m===x}function o(h){const m=h.target;m.removeEventListener("dispose",o);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function d(h){const m=h.target;m.removeEventListener("dispose",d);const x=n.get(m);x!==void 0&&(n.delete(m),x.dispose())}function f(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function vS(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Ls("WebGLRenderer: "+i+" extension not supported."),s}}}function xS(t,e,n,i){const s={},r=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete s[h.id];const m=r.get(h);m&&(e.remove(m),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,n.memory.geometries--}function l(f,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,n.memory.geometries++),h}function c(f){const h=f.attributes;for(const m in h)e.update(h[m],t.ARRAY_BUFFER)}function o(f){const h=[],m=f.index,x=f.attributes.position;let p=0;if(x===void 0)return;if(m!==null){const M=m.array;p=m.version;for(let D=0,S=M.length;D<S;D+=3){const E=M[D+0],y=M[D+1],A=M[D+2];h.push(E,y,y,A,A,E)}}else{const M=x.array;p=x.version;for(let D=0,S=M.length/3-1;D<S;D+=3){const E=D+0,y=D+1,A=D+2;h.push(E,y,y,A,A,E)}}const g=new(x.count>=65535?Gh:zh)(h,1);g.version=p;const _=r.get(f);_&&e.remove(_),r.set(f,g)}function d(f){const h=r.get(f);if(h){const m=f.index;m!==null&&h.version<m.version&&o(f)}else o(f);return r.get(f)}return{get:l,update:c,getWireframeAttribute:d}}function SS(t,e,n){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function c(f,h){t.drawElements(i,h,r,f*a),n.update(h,i,1)}function o(f,h,m){m!==0&&(t.drawElementsInstanced(i,h,r,f*a,m),n.update(h,i,m))}function d(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,m);let p=0;for(let g=0;g<m;g++)p+=h[g];n.update(p,i,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function bS(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=l*(r/3);break;case t.LINES:n.lines+=l*(r/2);break;case t.LINE_STRIP:n.lines+=l*(r-1);break;case t.LINE_LOOP:n.lines+=l*r;break;case t.POINTS:n.points+=l*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function MS(t,e,n){const i=new WeakMap,s=new Dt;function r(a,l,c){const o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(l);if(h===void 0||h.count!==f){let I=function(){b.dispose(),i.delete(l),l.removeEventListener("dispose",I)};var m=I;h!==void 0&&h.texture.dispose();const x=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],M=l.morphAttributes.normal||[],D=l.morphAttributes.color||[];let S=0;x===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let E=l.attributes.position.count*S,y=1;E>e.maxTextureSize&&(y=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const A=new Float32Array(E*y*4*f),b=new kh(A,E,y,f);b.type=qn,b.needsUpdate=!0;const C=S*4;for(let U=0;U<f;U++){const z=_[U],K=M[U],B=D[U],X=E*y*4*U;for(let ne=0;ne<z.count;ne++){const H=ne*C;x===!0&&(s.fromBufferAttribute(z,ne),A[X+H+0]=s.x,A[X+H+1]=s.y,A[X+H+2]=s.z,A[X+H+3]=0),p===!0&&(s.fromBufferAttribute(K,ne),A[X+H+4]=s.x,A[X+H+5]=s.y,A[X+H+6]=s.z,A[X+H+7]=0),g===!0&&(s.fromBufferAttribute(B,ne),A[X+H+8]=s.x,A[X+H+9]=s.y,A[X+H+10]=s.z,A[X+H+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:b,size:new dt(E,y)},i.set(l,h),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let x=0;for(let g=0;g<o.length;g++)x+=o[g];const p=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(t,"morphTargetBaseInfluence",p),c.getUniforms().setValue(t,"morphTargetInfluences",o)}c.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:r}}function yS(t,e,n,i,s){let r=new WeakMap;function a(o){const d=s.render.frame,f=o.geometry,h=e.get(o,f);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(n.update(o.instanceMatrix,t.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,t.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){const m=o.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return h}function l(){r=new WeakMap}function c(o){const d=o.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:l}}const TS={[yh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Ah]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Rh]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function ES(t,e,n,i,s,r){const a=new In(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,c=null;const o=new Gt;o.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const d=new g_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vn(o,d),h=new Zh(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,_=null,M=[],D=!1;this.setSize=function(S,E){a.setSize(S,E),l!==null&&l.setSize(S,E),c!==null&&c.setSize(S,E);for(let y=0;y<M.length;y++){const A=M[y];A.setSize&&A.setSize(S,E)}},this.setEffects=function(S){M=S,D=M.length>0&&M[0].isRenderPass===!0;const E=a.width,y=a.height;M.length>0&&l===null&&(l=new In(E,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}),c=new In(E,y,{type:jn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const b=M[A];b.setSize&&b.setSize(E,y)}},this.begin=function(S,E){if(p||S.toneMapping===Zn&&M.length===0)return!1;if(_=E,E!==null){const y=E.width,A=E.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return D===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Zn,!0},this.hasRenderPass=function(){return D},this.end=function(S,E){S.toneMapping=g,p=!0;let y=a,A=l;for(let b=0;b<M.length;b++){const C=M[b];C.enabled!==!1&&(C.render(S,A,y,E),C.needsSwap!==!1&&(y=A,A=A===l?c:l))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,d.defines={},ut.getTransfer(m)===bt&&(d.defines.SRGB_TRANSFER="");const b=TS[x];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(_),S.render(f,h),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o.dispose(),d.dispose()}}const ep=new on,mc=new Cr(1,1),tp=new kh,np=new G0,ip=new qh,Dd=[],Id=[],Ld=new Float32Array(16),Ud=new Float32Array(9),Nd=new Float32Array(4);function Gs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=Dd[s];if(r===void 0&&(r=new Float32Array(s),Dd[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=n,t[a].toArray(r,l)}return r}function Bt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function po(t,e){let n=Id[e];n===void 0&&(n=new Int32Array(e),Id[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function AS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function wS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2fv(this.addr,e),kt(n,e)}}function CS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Bt(n,e))return;t.uniform3fv(this.addr,e),kt(n,e)}}function RS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4fv(this.addr,e),kt(n,e)}}function PS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;Nd.set(i),t.uniformMatrix2fv(this.addr,!1,Nd),kt(n,i)}}function DS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;Ud.set(i),t.uniformMatrix3fv(this.addr,!1,Ud),kt(n,i)}}function IS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;Ld.set(i),t.uniformMatrix4fv(this.addr,!1,Ld),kt(n,i)}}function LS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function US(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2iv(this.addr,e),kt(n,e)}}function NS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3iv(this.addr,e),kt(n,e)}}function FS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4iv(this.addr,e),kt(n,e)}}function OS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function BS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2uiv(this.addr,e),kt(n,e)}}function kS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3uiv(this.addr,e),kt(n,e)}}function VS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4uiv(this.addr,e),kt(n,e)}}function HS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(mc.compareFunction=n.isReversedDepthBuffer()?Wc:Gc,r=mc):r=ep,n.setTexture2D(e||r,s)}function zS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||np,s)}function GS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||ip,s)}function WS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||tp,s)}function XS(t){switch(t){case 5126:return AS;case 35664:return wS;case 35665:return CS;case 35666:return RS;case 35674:return PS;case 35675:return DS;case 35676:return IS;case 5124:case 35670:return LS;case 35667:case 35671:return US;case 35668:case 35672:return NS;case 35669:case 35673:return FS;case 5125:return OS;case 36294:return BS;case 36295:return kS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return zS;case 35680:case 36300:case 36308:case 36293:return GS;case 36289:case 36303:case 36311:case 36292:return WS}}function qS(t,e){t.uniform1fv(this.addr,e)}function YS(t,e){const n=Gs(e,this.size,2);t.uniform2fv(this.addr,n)}function KS(t,e){const n=Gs(e,this.size,3);t.uniform3fv(this.addr,n)}function $S(t,e){const n=Gs(e,this.size,4);t.uniform4fv(this.addr,n)}function ZS(t,e){const n=Gs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function JS(t,e){const n=Gs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function QS(t,e){const n=Gs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function jS(t,e){t.uniform1iv(this.addr,e)}function eb(t,e){t.uniform2iv(this.addr,e)}function tb(t,e){t.uniform3iv(this.addr,e)}function nb(t,e){t.uniform4iv(this.addr,e)}function ib(t,e){t.uniform1uiv(this.addr,e)}function sb(t,e){t.uniform2uiv(this.addr,e)}function rb(t,e){t.uniform3uiv(this.addr,e)}function ab(t,e){t.uniform4uiv(this.addr,e)}function ob(t,e,n){const i=this.cache,s=e.length,r=po(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=mc:a=ep;for(let l=0;l!==s;++l)n.setTexture2D(e[l]||a,r[l])}function lb(t,e,n){const i=this.cache,s=e.length,r=po(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||np,r[a])}function cb(t,e,n){const i=this.cache,s=e.length,r=po(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||ip,r[a])}function ub(t,e,n){const i=this.cache,s=e.length,r=po(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||tp,r[a])}function db(t){switch(t){case 5126:return qS;case 35664:return YS;case 35665:return KS;case 35666:return $S;case 35674:return ZS;case 35675:return JS;case 35676:return QS;case 5124:case 35670:return jS;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ab;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}class fb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=XS(n.type)}}class hb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=db(n.type)}}class pb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const l=s[r];l.setValue(e,n[l.id],i)}}}const ul=/(\w+)(\])?(\[|\.)?/g;function Fd(t,e){t.seq.push(e),t.map[e.id]=e}function mb(t,e,n){const i=t.name,s=i.length;for(ul.lastIndex=0;;){const r=ul.exec(i),a=ul.lastIndex;let l=r[1];const c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){Fd(n,o===void 0?new fb(l,t,e):new hb(l,t,e));break}else{let f=n.map[l];f===void 0&&(f=new pb(l),Fd(n,f)),n=f}}}class Ra{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const l=e.getActiveUniform(n,a),c=e.getUniformLocation(n,l.name);mb(l,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const l=n[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function Od(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const gb=37297;let _b=0;function vb(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}const Bd=new nt;function xb(t){ut._getMatrix(Bd,ut.workingColorSpace,t);const e=`mat3( ${Bd.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case Ga:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function kd(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const l=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+vb(t.getShaderSource(e),l)}else return r}function Sb(t,e){const n=xb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const bb={[yh]:"Linear",[Th]:"Reinhard",[Eh]:"Cineon",[Ah]:"ACESFilmic",[Ch]:"AgX",[Rh]:"Neutral",[wh]:"Custom"};function Mb(t,e){const n=bb[e];return n===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const _a=new k;function yb(){ut.getLuminanceCoefficients(_a);const t=_a.x.toFixed(4),e=_a.y.toFixed(4),n=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Eb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ab(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let l=1;r.type===t.FLOAT_MAT2&&(l=2),r.type===t.FLOAT_MAT3&&(l=3),r.type===t.FLOAT_MAT4&&(l=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:l}}return n}function rr(t){return t!==""}function Vd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(t){return t.replace(wb,Rb)}const Cb=new Map;function Rb(t,e){let n=at[e];if(n===void 0){const i=Cb.get(e);if(i!==void 0)n=at[i],Qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return gc(n)}const Pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(t){return t.replace(Pb,Db)}function Db(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Ib={[Ta]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function Lb(t){return Ib[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ub={[rs]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[uo]:"ENVMAP_TYPE_CUBE_UV"};function Nb(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":Ub[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const Fb={[Bs]:"ENVMAP_MODE_REFRACTION"};function Ob(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Fb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Bb={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[S0]:"ENVMAP_BLENDING_MIX",[b0]:"ENVMAP_BLENDING_ADD"};function kb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Bb[t.combine]||"ENVMAP_BLENDING_NONE"}function Vb(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Hb(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,l=n.fragmentShader;const c=Lb(n),o=Nb(n),d=Ob(n),f=kb(n),h=Vb(n),m=Tb(n),x=Eb(r),p=s.createProgram();let g,_,M=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(rr).join(`
`),g.length>0&&(g+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(rr).join(`
`),_.length>0&&(_+=`
`)):(g=[Gd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),_=[Gd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+o:"",n.envMap?"#define "+d:"",n.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zn?"#define TONE_MAPPING":"",n.toneMapping!==Zn?at.tonemapping_pars_fragment:"",n.toneMapping!==Zn?Mb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Sb("linearToOutputTexel",n.outputColorSpace),yb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rr).join(`
`)),a=gc(a),a=Vd(a,n),a=Hd(a,n),l=gc(l),l=Vd(l,n),l=Hd(l,n),a=zd(a),l=zd(l),n.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,_=["#define varying in",n.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const D=M+g+a,S=M+_+l,E=Od(s,s.VERTEX_SHADER,D),y=Od(s,s.FRAGMENT_SHADER,S);s.attachShader(p,E),s.attachShader(p,y),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(U){if(t.debug.checkShaderErrors){const z=s.getProgramInfoLog(p)||"",K=s.getShaderInfoLog(E)||"",B=s.getShaderInfoLog(y)||"",X=z.trim(),ne=K.trim(),H=B.trim();let ae=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ae=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,p,E,y);else{const ee=kd(s,E,"vertex"),ce=kd(s,y,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+ee+`
`+ce)}else X!==""?Qe("WebGLProgram: Program Info Log:",X):(ne===""||H==="")&&(j=!1);j&&(U.diagnostics={runnable:ae,programLog:X,vertexShader:{log:ne,prefix:g},fragmentShader:{log:H,prefix:_}})}s.deleteShader(E),s.deleteShader(y),b=new Ra(s,p),C=Ab(s,p)}let b;this.getUniforms=function(){return b===void 0&&A(this),b};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,gb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_b++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=y,this}let zb=0;class Gb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Wb(e),n.set(e,i)),i}}class Wb{constructor(e){this.id=zb++,this.code=e,this.usedTimes=0}}function Xb(t){return t===as||t===Va||t===Ha}function qb(t,e,n,i,s,r){const a=new Vh,l=new Gb,c=new Set,o=[],d=new Map,f=i.logarithmicDepthBuffer;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,C,I,U,z,K){const B=U.fog,X=z.geometry,ne=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ae=e.get(b.envMap||ne,H),j=ae&&ae.mapping===uo?ae.image.height:null,ee=m[b.type];b.precision!==null&&(h=i.getMaxPrecision(b.precision),h!==b.precision&&Qe("WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ae=ce!==void 0?ce.length:0;let ze=0;X.morphAttributes.position!==void 0&&(ze=1),X.morphAttributes.normal!==void 0&&(ze=2),X.morphAttributes.color!==void 0&&(ze=3);let me,Oe,Xe,$;if(ee){const At=Gn[ee];me=At.vertexShader,Oe=At.fragmentShader}else{me=b.vertexShader,Oe=b.fragmentShader;const At=l.getVertexShaderStage(b),gt=l.getFragmentShaderStage(b);l.update(b,At,gt),Xe=At.id,$=gt.id}const oe=t.getRenderTarget(),Ee=t.state.buffers.depth.getReversed(),Ke=z.isInstancedMesh===!0,Ue=z.isBatchedMesh===!0,R=!!b.map,L=!!b.matcap,W=!!ae,le=!!b.aoMap,ie=!!b.lightMap,J=!!b.bumpMap&&b.wireframe===!1,ge=!!b.normalMap,he=!!b.displacementMap,pe=!!b.emissiveMap,te=!!b.metalnessMap,Me=!!b.roughnessMap,P=b.anisotropy>0,De=b.clearcoat>0,ye=b.dispersion>0,w=b.retroreflectivity>0,v=b.iridescence>0,N=b.sheen>0,V=b.transmission>0,Z=P&&!!b.anisotropyMap,xe=De&&!!b.clearcoatMap,be=De&&!!b.clearcoatNormalMap,se=De&&!!b.clearcoatRoughnessMap,de=v&&!!b.iridescenceMap,Se=v&&!!b.iridescenceThicknessMap,Be=N&&!!b.sheenColorMap,we=N&&!!b.sheenRoughnessMap,Te=!!b.specularMap,$e=!!b.specularColorMap,Je=!!b.specularIntensityMap,st=V&&!!b.transmissionMap,O=V&&!!b.thicknessMap,Ce=!!b.gradientMap,fe=!!b.alphaMap,Re=b.alphaTest>0,Fe=!!b.alphaHash,_e=!!b.extensions;let Ze=Zn;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Ze=t.toneMapping);const qe={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:me,fragmentShader:Oe,defines:b.defines,customVertexShaderID:Xe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:Ue,batchingColor:Ue&&z._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&z.instanceColor!==null,instancingMorph:Ke&&z.morphTexture!==null,outputColorSpace:oe===null?t.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:R,matcap:L,envMap:W,envMapMode:W&&ae.mapping,envMapCubeUVHeight:j,aoMap:le,lightMap:ie,bumpMap:J,normalMap:ge,displacementMap:he,emissiveMap:pe,normalMapObjectSpace:ge&&b.normalMapType===T0,normalMapTangentSpace:ge&&b.normalMapType===$u,packedNormalMap:ge&&b.normalMapType===$u&&Xb(b.normalMap.format),metalnessMap:te,roughnessMap:Me,anisotropy:P,anisotropyMap:Z,clearcoat:De,clearcoatMap:xe,clearcoatNormalMap:be,clearcoatRoughnessMap:se,dispersion:ye,retroreflection:w,iridescence:v,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:N,sheenColorMap:Be,sheenRoughnessMap:we,specularMap:Te,specularColorMap:$e,specularIntensityMap:Je,transmission:V,transmissionMap:st,thicknessMap:O,gradientMap:Ce,opaque:b.transparent===!1&&b.blending===mr&&b.alphaToCoverage===!1,alphaMap:fe,alphaTest:Re,alphaHash:Fe,combine:b.combine,mapUv:R&&x(b.map.channel),aoMapUv:le&&x(b.aoMap.channel),lightMapUv:ie&&x(b.lightMap.channel),bumpMapUv:J&&x(b.bumpMap.channel),normalMapUv:ge&&x(b.normalMap.channel),displacementMapUv:he&&x(b.displacementMap.channel),emissiveMapUv:pe&&x(b.emissiveMap.channel),metalnessMapUv:te&&x(b.metalnessMap.channel),roughnessMapUv:Me&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:be&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(b.sheenRoughnessMap.channel),specularMapUv:Te&&x(b.specularMap.channel),specularColorMapUv:$e&&x(b.specularColorMap.channel),specularIntensityMapUv:Je&&x(b.specularIntensityMap.channel),transmissionMapUv:st&&x(b.transmissionMap.channel),thicknessMapUv:O&&x(b.thicknessMap.channel),alphaMapUv:fe&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ge||P),vertexNormals:!!X.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(R||fe),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||X.attributes.normal===void 0&&ge===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ee,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:ze,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:K.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Ze,decodeVideoTexture:R&&b.map.isVideoTexture===!0&&ut.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:pe&&b.emissiveMap.isVideoTexture===!0&&ut.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mi,flipSided:b.side===dn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:_e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function g(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)C.push(I),C.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(_(C,b),M(C,b),C.push(t.outputColorSpace)),C.push(b.customProgramCacheKey),C.join()}function _(b,C){b.push(C.precision),b.push(C.outputColorSpace),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.mapUv),b.push(C.alphaMapUv),b.push(C.lightMapUv),b.push(C.aoMapUv),b.push(C.bumpMapUv),b.push(C.normalMapUv),b.push(C.displacementMapUv),b.push(C.emissiveMapUv),b.push(C.metalnessMapUv),b.push(C.roughnessMapUv),b.push(C.anisotropyMapUv),b.push(C.clearcoatMapUv),b.push(C.clearcoatNormalMapUv),b.push(C.clearcoatRoughnessMapUv),b.push(C.iridescenceMapUv),b.push(C.iridescenceThicknessMapUv),b.push(C.sheenColorMapUv),b.push(C.sheenRoughnessMapUv),b.push(C.specularMapUv),b.push(C.specularColorMapUv),b.push(C.specularIntensityMapUv),b.push(C.transmissionMapUv),b.push(C.thicknessMapUv),b.push(C.combine),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numSunLights),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numSunLightShadows),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.numLightProbes),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function M(b,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function D(b){const C=m[b.type];let I;if(C){const U=Gn[C];I=h_.clone(U.uniforms)}else I=b.uniforms;return I}function S(b,C){let I=d.get(C);return I!==void 0?++I.usedTimes:(I=new Hb(t,C,b,s),o.push(I),d.set(C,I)),I}function E(b){if(--b.usedTimes===0){const C=o.indexOf(b);o[C]=o[o.length-1],o.pop(),d.delete(b.cacheKey),b.destroy()}}function y(b){l.remove(b)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:D,acquireProgram:S,releaseProgram:E,releaseShaderCache:y,programs:o,dispose:A}}function Yb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let l=t.get(a);return l===void 0&&(l={},t.set(a,l)),l}function i(a){t.delete(a)}function s(a,l,c){t.get(a)[l]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Kb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Wd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Xd(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function l(h,m,x,p,g,_){let M=t[e];return M===void 0?(M={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:p,renderOrder:h.renderOrder,z:g,group:_},t[e]=M):(M.id=h.id,M.object=h,M.geometry=m,M.material=x,M.materialVariant=a(h),M.groupOrder=p,M.renderOrder=h.renderOrder,M.z=g,M.group=_),e++,M}function c(h,m,x,p,g,_,M){M.reversedDepth===!0&&(g=-g);const D=l(h,m,x,p,g,_);x.transmission>0?i.push(D):x.transparent===!0?s.push(D):n.push(D)}function o(h,m,x,p,g,_){const M=l(h,m,x,p,g,_);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):n.unshift(M)}function d(h,m){n.length>1&&n.sort(h||Kb),i.length>1&&i.sort(m||Wd),s.length>1&&s.sort(m||Wd)}function f(){for(let h=e,m=t.length;h<m;h++){const x=t[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:o,finish:f,sort:d}}function $b(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new Xd,t.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Zb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new mt};break;case"SpotLight":n={position:new k,direction:new k,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new mt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":n={color:new mt,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function Jb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Qb=0;function jb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function eM(t){const e=new Zb,n=Jb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new k);const s=new k,r=new Pt,a=new Pt;function l(o){let d=0,f=0,h=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let m=0,x=0,p=0,g=0,_=0,M=0,D=0,S=0,E=0,y=0,A=0,b=0,C=0,I=0;o.sort(jb);for(let z=0,K=o.length;z<K;z++){const B=o[z],X=B.color,ne=B.intensity,H=B.distance;let ae=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===as?ae=B.shadow.map.texture:ae=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=X.r*ne,f+=X.g*ne,h+=X.b*ne;else if(B.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(B.sh.coefficients[j],ne);I++}else if(B.isSunLight){const j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ee=B.shadow,ce=n.get(B);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[x]=ce,i.sunShadowMap[x]=ae;const Ae=ee.getViewportCount();for(let ze=0;ze<Ae;ze++)i.sunShadowMatrix[p+ze]=ee.getMatrix(ze),i.sunShadowCascade[p+ze]=ee._cascadeData[ze];p+=Ae,x++}i.sun[m]=j,m++}else if(B.isDirectionalLight){const j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const ee=B.shadow,ce=n.get(B);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,i.directionalShadow[g]=ce,i.directionalShadowMap[g]=ae,i.directionalShadowMatrix[g]=B.shadow.matrix,E++}i.directional[g]=j,g++}else if(B.isSpotLight){const j=e.get(B);j.position.setFromMatrixPosition(B.matrixWorld),j.color.copy(X).multiplyScalar(ne),j.distance=H,j.coneCos=Math.cos(B.angle),j.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),j.decay=B.decay,i.spot[M]=j;const ee=B.shadow;if(B.map&&(i.spotLightMap[b]=B.map,b++,ee.updateMatrices(B),B.castShadow&&C++),i.spotLightMatrix[M]=ee.matrix,B.castShadow){const ce=n.get(B);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,i.spotShadow[M]=ce,i.spotShadowMap[M]=ae,A++}M++}else if(B.isRectAreaLight){const j=e.get(B);j.color.copy(X).multiplyScalar(ne),j.halfWidth.set(B.width*.5,0,0),j.halfHeight.set(0,B.height*.5,0),i.rectArea[D]=j,D++}else if(B.isPointLight){const j=e.get(B);if(j.color.copy(B.color).multiplyScalar(B.intensity),j.distance=B.distance,j.decay=B.decay,B.castShadow){const ee=B.shadow,ce=n.get(B);ce.shadowIntensity=ee.intensity,ce.shadowBias=ee.bias,ce.shadowNormalBias=ee.normalBias,ce.shadowRadius=ee.radius,ce.shadowMapSize=ee.mapSize,ce.shadowCameraNear=ee.camera.near,ce.shadowCameraFar=ee.camera.far,i.pointShadow[_]=ce,i.pointShadowMap[_]=ae,i.pointShadowMatrix[_]=B.shadow.matrix,y++}i.point[_]=j,_++}else if(B.isHemisphereLight){const j=e.get(B);j.skyColor.copy(B.color).multiplyScalar(ne),j.groundColor.copy(B.groundColor).multiplyScalar(ne),i.hemi[S]=j,S++}}D>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const U=i.hash;(U.sunLength!==m||U.directionalLength!==g||U.pointLength!==_||U.spotLength!==M||U.rectAreaLength!==D||U.hemiLength!==S||U.numSunShadows!==x||U.numDirectionalShadows!==E||U.numPointShadows!==y||U.numSpotShadows!==A||U.numSpotMaps!==b||U.numLightProbes!==I)&&(i.sun.length=m,i.directional.length=g,i.spot.length=M,i.rectArea.length=D,i.point.length=_,i.hemi.length=S,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=I,U.sunLength=m,U.directionalLength=g,U.pointLength=_,U.spotLength=M,U.rectAreaLength=D,U.hemiLength=S,U.numSunShadows=x,U.numDirectionalShadows=E,U.numPointShadows=y,U.numSpotShadows=A,U.numSpotMaps=b,U.numLightProbes=I,i.version=Qb++)}function c(o,d){let f=0,h=0,m=0,x=0,p=0,g=0;const _=d.matrixWorldInverse;for(let M=0,D=o.length;M<D;M++){const S=o[M];if(S.isSunLight){const E=i.sun[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),f++}else if(S.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),h++}else if(S.isSpotLight){const E=i.spot[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),x++}else if(S.isRectAreaLight){const E=i.rectArea[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(_),m++}else if(S.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(_),g++}}}return{setup:l,setupView:c,state:i}}function qd(t){const e=new eM(t),n=[],i=[],s=[];function r(h){f.camera=h,n.length=0,i.length=0,s.length=0}function a(h){n.push(h)}function l(h){i.push(h)}function c(h){s.push(h)}function o(){e.setup(n)}function d(h){e.setupView(n,h)}const f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:o,setupLightsView:d,pushLight:a,pushShadow:l,pushLightProbeGrid:c}}function tM(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let l;return a===void 0?(l=new qd(t),e.set(s,[l])):r>=a.length?(l=new qd(t),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:n,dispose:i}}const nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sM=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],rM=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Yd=new Pt,er=new k,dl=new k;function aM(t,e,n){let i=new Wh;const s=new dt,r=new dt,a=new Dt,l=new __,c=new v_,o={},d=n.maxTextureSize,f={[ss]:dn,[dn]:ss,[mi]:mi},h=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const x=new Gt;x.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new vn(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let _=this.type;this.render=function(y,A,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===t0&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);const C=t.getRenderTarget(),I=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),z=t.state;z.setBlending(_i),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const K=_!==this.type;K&&A.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=y.length;B<X;B++){const ne=y[B],H=ne.shadow;if(H===void 0){Qe("WebGLShadowMap:",ne,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ae=H.getFrameExtents();s.multiply(ae),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ae.x),s.x=r.x*ae.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ae.y),s.y=r.y*ae.y,H.mapSize.y=r.y));const j=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||K===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===sr){if(ne.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new In(s.x,s.y,{format:as,type:jn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),H.map.texture.name=ne.name+".shadowMap",H.map.depthTexture=new Cr(s.x,s.y,qn),H.map.depthTexture.name=ne.name+".shadowMapDepth",H.map.depthTexture.format=Ti,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt}else ne.isPointLight?(H.map=new jh(s.x),H.map.depthTexture=new c_(s.x,Qn)):(H.map=new In(s.x,s.y),H.map.depthTexture=new Cr(s.x,s.y,Qn)),H.map.depthTexture.name=ne.name+".shadowMap",H.map.depthTexture.format=Ti,this.type===Ta?(H.map.depthTexture.compareFunction=j?Wc:Gc,H.map.depthTexture.minFilter=Jt,H.map.depthTexture.magFilter=Jt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=zt,H.map.depthTexture.magFilter=zt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();ne.isPointLight!==!0&&H.updateMatrices(ne,b);for(let ce=0;ce<ee;ce++){const Ae=H.getCamera(ce);if(ne.isPointLight){const ze=H.camera,me=H.matrix,Oe=ne.distance||ze.far;Oe!==ze.far&&(ze.far=Oe,ze.updateProjectionMatrix()),er.setFromMatrixPosition(ne.matrixWorld),ze.position.copy(er),dl.copy(ze.position),dl.add(sM[ce]),ze.up.copy(rM[ce]),ze.lookAt(dl),ze.updateMatrixWorld(),me.makeTranslation(-er.x,-er.y,-er.z),Yd.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Yd,ze.coordinateSystem,ze.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,ce),t.clear();else{ce===0&&(t.setRenderTarget(H.map),t.clear());const ze=H.getViewport(ce);a.set(r.x*ze.x,r.y*ze.y,r.x*ze.z,r.y*ze.w),z.viewport(a)}i=H.getFrustum(ce),S(A,b,Ae,ne,this.type)}H.isPointLightShadow!==!0&&this.type===sr&&M(H,b),H.needsUpdate=!1}_=this.type,g.needsUpdate=!1,t.setRenderTarget(C,I,U)};function M(y,A){const b=e.update(p);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new In(s.x,s.y,{format:as,type:jn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,t.setRenderTarget(y.mapPass),t.clear(),t.renderBufferDirect(A,null,b,h,p,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,t.setRenderTarget(y.map),t.clear(),t.renderBufferDirect(A,null,b,m,p,null)}function D(y,A,b,C){let I=null;const U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)I=U;else if(I=b.isPointLight===!0?c:l,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=I.uuid,K=A.uuid;let B=o[z];B===void 0&&(B={},o[z]=B);let X=B[K];X===void 0&&(X=I.clone(),B[K]=X,A.addEventListener("dispose",E)),I=X}if(I.visible=A.visible,I.wireframe=A.wireframe,C===sr?I.side=A.shadowSide!==null?A.shadowSide:A.side:I.side=A.shadowSide!==null?A.shadowSide:f[A.side],I.alphaMap=A.alphaMap,I.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,I.map=A.map,I.clipShadows=A.clipShadows,I.clippingPlanes=A.clippingPlanes,I.clipIntersection=A.clipIntersection,I.displacementMap=A.displacementMap,I.displacementScale=A.displacementScale,I.displacementBias=A.displacementBias,I.wireframeLinewidth=A.wireframeLinewidth,I.linewidth=A.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const z=t.properties.get(I);z.light=b}return I}function S(y,A,b,C,I){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===sr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const K=e.update(y),B=y.material;if(Array.isArray(B)){const X=K.groups;for(let ne=0,H=X.length;ne<H;ne++){const ae=X[ne],j=B[ae.materialIndex];if(j&&j.visible){const ee=D(y,j,C,I);y.onBeforeShadow(t,y,A,b,K,ee,ae),t.renderBufferDirect(b,null,K,ee,y,ae),y.onAfterShadow(t,y,A,b,K,ee,ae)}}}else if(B.visible){const X=D(y,B,C,I);y.onBeforeShadow(t,y,A,b,K,X,null),t.renderBufferDirect(b,null,K,X,y,null),y.onAfterShadow(t,y,A,b,K,X,null)}}const z=y.children;for(let K=0,B=z.length;K<B;K++)S(z[K],A,b,C,I)}function E(y){y.target.removeEventListener("dispose",E);for(const b in o){const C=o[b],I=y.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function oM(t,e){function n(){let O=!1;const Ce=new Dt;let fe=null;const Re=new Dt(0,0,0,0);return{setMask:function(Fe){fe!==Fe&&!O&&(t.colorMask(Fe,Fe,Fe,Fe),fe=Fe)},setLocked:function(Fe){O=Fe},setClear:function(Fe,_e,Ze,qe,At){At===!0&&(Fe*=qe,_e*=qe,Ze*=qe),Ce.set(Fe,_e,Ze,qe),Re.equals(Ce)===!1&&(t.clearColor(Fe,_e,Ze,qe),Re.copy(Ce))},reset:function(){O=!1,fe=null,Re.set(-1,0,0,0)}}}function i(){let O=!1,Ce=!1,fe=null,Re=null,Fe=null;return{setReversed:function(_e){if(Ce!==_e){const Ze=e.get("EXT_clip_control");_e?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ce=_e;const qe=Fe;Fe=null,this.setClear(qe)}},getReversed:function(){return Ce},setTest:function(_e){_e?oe(t.DEPTH_TEST):Ee(t.DEPTH_TEST)},setMask:function(_e){fe!==_e&&!O&&(t.depthMask(_e),fe=_e)},setFunc:function(_e){if(Ce&&(_e=F0[_e]),Re!==_e){switch(_e){case Al:t.depthFunc(t.NEVER);break;case wl:t.depthFunc(t.ALWAYS);break;case Cl:t.depthFunc(t.LESS);break;case Er:t.depthFunc(t.LEQUAL);break;case Rl:t.depthFunc(t.EQUAL);break;case Pl:t.depthFunc(t.GEQUAL);break;case Dl:t.depthFunc(t.GREATER);break;case Il:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Re=_e}},setLocked:function(_e){O=_e},setClear:function(_e){Fe!==_e&&(Fe=_e,Ce&&(_e=1-_e),t.clearDepth(_e))},reset:function(){O=!1,fe=null,Re=null,Fe=null,Ce=!1}}}function s(){let O=!1,Ce=null,fe=null,Re=null,Fe=null,_e=null,Ze=null,qe=null,At=null;return{setTest:function(gt){O||(gt?oe(t.STENCIL_TEST):Ee(t.STENCIL_TEST))},setMask:function(gt){Ce!==gt&&!O&&(t.stencilMask(gt),Ce=gt)},setFunc:function(gt,En,Nn){(fe!==gt||Re!==En||Fe!==Nn)&&(t.stencilFunc(gt,En,Nn),fe=gt,Re=En,Fe=Nn)},setOp:function(gt,En,Nn){(_e!==gt||Ze!==En||qe!==Nn)&&(t.stencilOp(gt,En,Nn),_e=gt,Ze=En,qe=Nn)},setLocked:function(gt){O=gt},setClear:function(gt){At!==gt&&(t.clearStencil(gt),At=gt)},reset:function(){O=!1,Ce=null,fe=null,Re=null,Fe=null,_e=null,Ze=null,qe=null,At=null}}}const r=new n,a=new i,l=new s,c=new WeakMap,o=new WeakMap;let d={},f={},h={},m=new WeakMap,x=[],p=null,g=!1,_=null,M=null,D=null,S=null,E=null,y=null,A=null,b=new mt(0,0,0),C=0,I=!1,U=null,z=null,K=null,B=null,X=null;const ne=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ae=0;const j=t.getParameter(t.VERSION);j.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ae>=1):j.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ae>=2);let ee=null,ce={};const Ae=t.getParameter(t.SCISSOR_BOX),ze=t.getParameter(t.VIEWPORT),me=new Dt().fromArray(Ae),Oe=new Dt().fromArray(ze);function Xe(O,Ce,fe,Re){const Fe=new Uint8Array(4),_e=t.createTexture();t.bindTexture(O,_e),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ze=0;Ze<fe;Ze++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(Ce,0,t.RGBA,1,1,Re,0,t.RGBA,t.UNSIGNED_BYTE,Fe):t.texImage2D(Ce+Ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Fe);return _e}const $={};$[t.TEXTURE_2D]=Xe(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=Xe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=Xe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=Xe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),oe(t.DEPTH_TEST),a.setFunc(Er),J(!1),ge(qu),oe(t.CULL_FACE),le(_i);function oe(O){d[O]!==!0&&(t.enable(O),d[O]=!0)}function Ee(O){d[O]!==!1&&(t.disable(O),d[O]=!1)}function Ke(O,Ce){return h[O]!==Ce?(t.bindFramebuffer(O,Ce),h[O]=Ce,O===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=Ce),O===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Ue(O,Ce){let fe=x,Re=!1;if(O){fe=m.get(Ce),fe===void 0&&(fe=[],m.set(Ce,fe));const Fe=O.textures;if(fe.length!==Fe.length||fe[0]!==t.COLOR_ATTACHMENT0){for(let _e=0,Ze=Fe.length;_e<Ze;_e++)fe[_e]=t.COLOR_ATTACHMENT0+_e;fe.length=Fe.length,Re=!0}}else fe[0]!==t.BACK&&(fe[0]=t.BACK,Re=!0);Re&&t.drawBuffers(fe)}function R(O){return p!==O?(t.useProgram(O),p=O,!0):!1}const L={[As]:t.FUNC_ADD,[i0]:t.FUNC_SUBTRACT,[s0]:t.FUNC_REVERSE_SUBTRACT};L[r0]=t.MIN,L[a0]=t.MAX;const W={[o0]:t.ZERO,[l0]:t.ONE,[c0]:t.SRC_COLOR,[Sh]:t.SRC_ALPHA,[m0]:t.SRC_ALPHA_SATURATE,[h0]:t.DST_COLOR,[d0]:t.DST_ALPHA,[u0]:t.ONE_MINUS_SRC_COLOR,[bh]:t.ONE_MINUS_SRC_ALPHA,[p0]:t.ONE_MINUS_DST_COLOR,[f0]:t.ONE_MINUS_DST_ALPHA,[g0]:t.CONSTANT_COLOR,[_0]:t.ONE_MINUS_CONSTANT_COLOR,[v0]:t.CONSTANT_ALPHA,[x0]:t.ONE_MINUS_CONSTANT_ALPHA};function le(O,Ce,fe,Re,Fe,_e,Ze,qe,At,gt){if(O===_i){g===!0&&(Ee(t.BLEND),g=!1);return}if(g===!1&&(oe(t.BLEND),g=!0),O!==n0){if(O!==_||gt!==I){if((M!==As||E!==As)&&(t.blendEquation(t.FUNC_ADD),M=As,E=As),gt)switch(O){case mr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ci:t.blendFunc(t.ONE,t.ONE);break;case Yu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ku:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case mr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ci:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Yu:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}D=null,S=null,y=null,A=null,b.set(0,0,0),C=0,_=O,I=gt}return}Fe=Fe||Ce,_e=_e||fe,Ze=Ze||Re,(Ce!==M||Fe!==E)&&(t.blendEquationSeparate(L[Ce],L[Fe]),M=Ce,E=Fe),(fe!==D||Re!==S||_e!==y||Ze!==A)&&(t.blendFuncSeparate(W[fe],W[Re],W[_e],W[Ze]),D=fe,S=Re,y=_e,A=Ze),(qe.equals(b)===!1||At!==C)&&(t.blendColor(qe.r,qe.g,qe.b,At),b.copy(qe),C=At),_=O,I=!1}function ie(O,Ce){O.side===mi?Ee(t.CULL_FACE):oe(t.CULL_FACE);let fe=O.side===dn;Ce&&(fe=!fe),J(fe),O.blending===mr&&O.transparent===!1?le(_i):le(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Re=O.stencilWrite;l.setTest(Re),Re&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),pe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?oe(t.SAMPLE_ALPHA_TO_COVERAGE):Ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function J(O){U!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),U=O)}function ge(O){O!==jg?(oe(t.CULL_FACE),O!==z&&(O===qu?t.cullFace(t.BACK):O===e0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ee(t.CULL_FACE),z=O}function he(O){O!==K&&(H&&t.lineWidth(O),K=O)}function pe(O,Ce,fe){O?(oe(t.POLYGON_OFFSET_FILL),(B!==Ce||X!==fe)&&(B=Ce,X=fe,a.getReversed()&&(Ce=-Ce),t.polygonOffset(Ce,fe))):Ee(t.POLYGON_OFFSET_FILL)}function te(O){O?oe(t.SCISSOR_TEST):Ee(t.SCISSOR_TEST)}function Me(O){O===void 0&&(O=t.TEXTURE0+ne-1),ee!==O&&(t.activeTexture(O),ee=O)}function P(O,Ce,fe){fe===void 0&&(ee===null?fe=t.TEXTURE0+ne-1:fe=ee);let Re=ce[fe];Re===void 0&&(Re={type:void 0,texture:void 0},ce[fe]=Re),(Re.type!==O||Re.texture!==Ce)&&(ee!==fe&&(t.activeTexture(fe),ee=fe),t.bindTexture(O,Ce||$[O]),Re.type=O,Re.texture=Ce)}function De(){const O=ce[ee];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ye(){try{t.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function w(){try{t.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function v(){try{t.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function N(){try{t.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function V(){try{t.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Z(){try{t.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function xe(){try{t.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function be(){try{t.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function se(){try{t.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function de(){try{t.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Se(O){return f[O]!==void 0?f[O]:t.getParameter(O)}function Be(O,Ce){f[O]!==Ce&&(t.pixelStorei(O,Ce),f[O]=Ce)}function we(O){me.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),me.copy(O))}function Te(O){Oe.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Oe.copy(O))}function $e(O,Ce){let fe=o.get(Ce);fe===void 0&&(fe=new WeakMap,o.set(Ce,fe));let Re=fe.get(O);Re===void 0&&(Re=t.getUniformBlockIndex(Ce,O.name),fe.set(O,Re))}function Je(O,Ce){const Re=o.get(Ce).get(O);c.get(Ce)!==Re&&(t.uniformBlockBinding(Ce,Re,O.__bindingPointIndex),c.set(Ce,Re))}function st(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},f={},ee=null,ce={},h={},m=new WeakMap,x=[],p=null,g=!1,_=null,M=null,D=null,S=null,E=null,y=null,A=null,b=new mt(0,0,0),C=0,I=!1,U=null,z=null,K=null,B=null,X=null,me.set(0,0,t.canvas.width,t.canvas.height),Oe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:oe,disable:Ee,bindFramebuffer:Ke,drawBuffers:Ue,useProgram:R,setBlending:le,setMaterial:ie,setFlipSided:J,setCullFace:ge,setLineWidth:he,setPolygonOffset:pe,setScissorTest:te,activeTexture:Me,bindTexture:P,unbindTexture:De,compressedTexImage2D:ye,compressedTexImage3D:w,texImage2D:se,texImage3D:de,pixelStorei:Be,getParameter:Se,updateUBOMapping:$e,uniformBlockBinding:Je,texStorage2D:xe,texStorage3D:be,texSubImage2D:v,texSubImage3D:N,compressedTexSubImage2D:V,compressedTexSubImage3D:Z,scissor:we,viewport:Te,reset:st}}function lM(t,e,n,i,s,r,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new dt,d=new WeakMap,f=new Set;let h;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return x?new OffscreenCanvas(w,v):Xa("canvas")}function g(w,v,N){let V=1;const Z=ye(w);if((Z.width>N||Z.height>N)&&(V=N/Math.max(Z.width,Z.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const xe=Math.floor(V*Z.width),be=Math.floor(V*Z.height);h===void 0&&(h=p(xe,be));const se=v?p(xe,be):h;return se.width=xe,se.height=be,se.getContext("2d").drawImage(w,0,0,xe,be),Qe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+xe+"x"+be+")."),se}else return"data"in w&&Qe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function _(w){return w.generateMipmaps}function M(w){t.generateMipmap(w)}function D(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(w,v,N,V,Z,xe=!1){if(w!==null){if(t[w]!==void 0)return t[w];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let be;V&&(be=e.get("EXT_texture_norm16"),be||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=v;if(v===t.RED&&(N===t.FLOAT&&(se=t.R32F),N===t.HALF_FLOAT&&(se=t.R16F),N===t.UNSIGNED_BYTE&&(se=t.R8),N===t.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),N===t.SHORT&&be&&(se=be.R16_SNORM_EXT)),v===t.RED_INTEGER&&(N===t.UNSIGNED_BYTE&&(se=t.R8UI),N===t.UNSIGNED_SHORT&&(se=t.R16UI),N===t.UNSIGNED_INT&&(se=t.R32UI),N===t.BYTE&&(se=t.R8I),N===t.SHORT&&(se=t.R16I),N===t.INT&&(se=t.R32I)),v===t.RG&&(N===t.FLOAT&&(se=t.RG32F),N===t.HALF_FLOAT&&(se=t.RG16F),N===t.UNSIGNED_BYTE&&(se=t.RG8),N===t.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),N===t.SHORT&&be&&(se=be.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(N===t.UNSIGNED_BYTE&&(se=t.RG8UI),N===t.UNSIGNED_SHORT&&(se=t.RG16UI),N===t.UNSIGNED_INT&&(se=t.RG32UI),N===t.BYTE&&(se=t.RG8I),N===t.SHORT&&(se=t.RG16I),N===t.INT&&(se=t.RG32I)),v===t.RGB_INTEGER&&(N===t.UNSIGNED_BYTE&&(se=t.RGB8UI),N===t.UNSIGNED_SHORT&&(se=t.RGB16UI),N===t.UNSIGNED_INT&&(se=t.RGB32UI),N===t.BYTE&&(se=t.RGB8I),N===t.SHORT&&(se=t.RGB16I),N===t.INT&&(se=t.RGB32I)),v===t.RGBA_INTEGER&&(N===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),N===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),N===t.UNSIGNED_INT&&(se=t.RGBA32UI),N===t.BYTE&&(se=t.RGBA8I),N===t.SHORT&&(se=t.RGBA16I),N===t.INT&&(se=t.RGBA32I)),v===t.RGB&&(N===t.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),N===t.SHORT&&be&&(se=be.RGB16_SNORM_EXT),N===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),N===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),v===t.RGBA){const de=xe?Ga:ut.getTransfer(Z);N===t.FLOAT&&(se=t.RGBA32F),N===t.HALF_FLOAT&&(se=t.RGBA16F),N===t.UNSIGNED_BYTE&&(se=de===bt?t.SRGB8_ALPHA8:t.RGBA8),N===t.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),N===t.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),N===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),N===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function E(w,v){let N;return w?v===null||v===Qn||v===wr?N=t.DEPTH24_STENCIL8:v===qn?N=t.DEPTH32F_STENCIL8:v===Ar&&(N=t.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===wr?N=t.DEPTH_COMPONENT24:v===qn?N=t.DEPTH_COMPONENT32F:v===Ar&&(N=t.DEPTH_COMPONENT16),N}function y(w,v){return _(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==Jt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function A(w){const v=w.target;v.removeEventListener("dispose",A),C(v),v.isVideoTexture&&d.delete(v),v.isHTMLTexture&&f.delete(v)}function b(w){const v=w.target;v.removeEventListener("dispose",b),U(v)}function C(w){const v=i.get(w);if(v.__webglInit===void 0)return;const N=w.source,V=m.get(N);if(V){const Z=V[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&I(w),Object.keys(V).length===0&&m.delete(N)}i.remove(w)}function I(w){const v=i.get(w);t.deleteTexture(v.__webglTexture);const N=w.source,V=m.get(N);delete V[v.__cacheKey],a.memory.textures--}function U(w){const v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let Z=0;Z<v.__webglFramebuffer[V].length;Z++)t.deleteFramebuffer(v.__webglFramebuffer[V][Z]);else t.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)t.deleteFramebuffer(v.__webglFramebuffer[V]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const N=w.textures;for(let V=0,Z=N.length;V<Z;V++){const xe=i.get(N[V]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(N[V])}i.remove(w)}let z=0;function K(){z=0}function B(){return z}function X(w){z=w}function ne(){const w=z;return w>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function H(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ae(w,v){const N=i.get(w);if(w.isVideoTexture&&P(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){const V=w.image;if(V===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(N,w,v);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+v)}function j(w,v){const N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Ee(N,w,v);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+v)}function ee(w,v){const N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Ee(N,w,v);return}n.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+v)}function ce(w,v){const N=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&N.__version!==w.version){Ke(N,w,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+v)}const Ae={[Ll]:t.REPEAT,[gi]:t.CLAMP_TO_EDGE,[Ul]:t.MIRRORED_REPEAT},ze={[zt]:t.NEAREST,[M0]:t.NEAREST_MIPMAP_NEAREST,[Xr]:t.NEAREST_MIPMAP_LINEAR,[Jt]:t.LINEAR,[Io]:t.LINEAR_MIPMAP_NEAREST,[ji]:t.LINEAR_MIPMAP_LINEAR},me={[A0]:t.NEVER,[D0]:t.ALWAYS,[w0]:t.LESS,[Gc]:t.LEQUAL,[C0]:t.EQUAL,[Wc]:t.GEQUAL,[R0]:t.GREATER,[P0]:t.NOTEQUAL};function Oe(w,v){if(v.type===qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Jt||v.magFilter===Io||v.magFilter===Xr||v.magFilter===ji||v.minFilter===Jt||v.minFilter===Io||v.minFilter===Xr||v.minFilter===ji)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,Ae[v.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Ae[v.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Ae[v.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,ze[v.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,ze[v.minFilter]),v.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===zt||v.minFilter!==Xr&&v.minFilter!==ji||v.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Xe(w,v){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",A));const V=v.source;let Z=m.get(V);Z===void 0&&(Z={},m.set(V,Z));const xe=H(v);if(xe!==w.__cacheKey){Z[xe]===void 0&&(Z[xe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Z[xe].usedTimes++;const be=Z[w.__cacheKey];be!==void 0&&(Z[w.__cacheKey].usedTimes--,be.usedTimes===0&&I(v)),w.__cacheKey=xe,w.__webglTexture=Z[xe].texture}return N}function $(w,v,N){return Math.floor(Math.floor(w/N)/v)}function oe(w,v,N,V){const xe=w.updateRanges;if(xe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,N,V,v.data);else{xe.sort((Be,we)=>Be.start-we.start);let be=0;for(let Be=1;Be<xe.length;Be++){const we=xe[be],Te=xe[Be],$e=we.start+we.count,Je=$(Te.start,v.width,4),st=$(we.start,v.width,4);Te.start<=$e+1&&Je===st&&$(Te.start+Te.count-1,v.width,4)===Je?we.count=Math.max(we.count,Te.start+Te.count-we.start):(++be,xe[be]=Te)}xe.length=be+1;const se=n.getParameter(t.UNPACK_ROW_LENGTH),de=n.getParameter(t.UNPACK_SKIP_PIXELS),Se=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Be=0,we=xe.length;Be<we;Be++){const Te=xe[Be],$e=Math.floor(Te.start/4),Je=Math.ceil(Te.count/4),st=$e%v.width,O=Math.floor($e/v.width),Ce=Je,fe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,st),n.pixelStorei(t.UNPACK_SKIP_ROWS,O),n.texSubImage2D(t.TEXTURE_2D,0,st,O,Ce,fe,N,V,v.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,se),n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function Ee(w,v,N){let V=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(V=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(V=t.TEXTURE_3D);const Z=Xe(w,v),xe=v.source;n.bindTexture(V,w.__webglTexture,t.TEXTURE0+N);const be=i.get(xe);if(xe.version!==be.__version||Z===!0){if(n.activeTexture(t.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const fe=ut.getPrimaries(ut.workingColorSpace),Re=v.colorSpace===Oi?null:ut.getPrimaries(v.colorSpace),Fe=v.colorSpace===Oi||fe===Re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let de=g(v.image,!1,s.maxTextureSize);de=De(v,de);const Se=r.convert(v.format,v.colorSpace),Be=r.convert(v.type);let we=S(v.internalFormat,Se,Be,v.normalized,v.colorSpace,v.isVideoTexture);Oe(V,v);let Te;const $e=v.mipmaps,Je=v.isVideoTexture!==!0,st=be.__version===void 0||Z===!0,O=xe.dataReady,Ce=y(v,de);if(v.isDepthTexture)we=E(v.format===es,v.type),st&&(Je?n.texStorage2D(t.TEXTURE_2D,1,we,de.width,de.height):n.texImage2D(t.TEXTURE_2D,0,we,de.width,de.height,0,Se,Be,null));else if(v.isDataTexture)if($e.length>0){Je&&st&&n.texStorage2D(t.TEXTURE_2D,Ce,we,$e[0].width,$e[0].height);for(let fe=0,Re=$e.length;fe<Re;fe++)Te=$e[fe],Je?O&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Te.width,Te.height,Se,Be,Te.data):n.texImage2D(t.TEXTURE_2D,fe,we,Te.width,Te.height,0,Se,Be,Te.data);v.generateMipmaps=!1}else Je?(st&&n.texStorage2D(t.TEXTURE_2D,Ce,we,de.width,de.height),O&&oe(v,de,Se,Be)):n.texImage2D(t.TEXTURE_2D,0,we,de.width,de.height,0,Se,Be,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Je&&st&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,we,$e[0].width,$e[0].height,de.depth);for(let fe=0,Re=$e.length;fe<Re;fe++)if(Te=$e[fe],v.format!==Pn)if(Se!==null)if(Je){if(O)if(v.layerUpdates.size>0){const Fe=Ed(Te.width,Te.height,v.format,v.type);for(const _e of v.layerUpdates){const Ze=Te.data.subarray(_e*Fe/Te.data.BYTES_PER_ELEMENT,(_e+1)*Fe/Te.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,_e,Te.width,Te.height,1,Se,Ze)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,de.depth,Se,Te.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,we,Te.width,Te.height,de.depth,0,Te.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?O&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,Te.width,Te.height,de.depth,Se,Be,Te.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,we,Te.width,Te.height,de.depth,0,Se,Be,Te.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Je&&st&&n.texStorage2D(t.TEXTURE_2D,Ce,we,$e[0].width,$e[0].height);for(let fe=0,Re=$e.length;fe<Re;fe++)Te=$e[fe],v.format!==Pn?Se!==null?Je?O&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,Te.width,Te.height,Se,Te.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,we,Te.width,Te.height,0,Te.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?O&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Te.width,Te.height,Se,Be,Te.data):n.texImage2D(t.TEXTURE_2D,fe,we,Te.width,Te.height,0,Se,Be,Te.data)}else if(v.isDataArrayTexture)if(Je){if(st&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,we,de.width,de.height,de.depth),O)if(v.layerUpdates.size>0){const fe=Ed(de.width,de.height,v.format,v.type);for(const Re of v.layerUpdates){const Fe=de.data.subarray(Re*fe/de.data.BYTES_PER_ELEMENT,(Re+1)*fe/de.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Re,de.width,de.height,1,Se,Be,Fe)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Be,de.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,we,de.width,de.height,de.depth,0,Se,Be,de.data);else if(v.isData3DTexture)Je?(st&&n.texStorage3D(t.TEXTURE_3D,Ce,we,de.width,de.height,de.depth),O&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Be,de.data)):n.texImage3D(t.TEXTURE_3D,0,we,de.width,de.height,de.depth,0,Se,Be,de.data);else if(v.isFramebufferTexture){if(st)if(Je)n.texStorage2D(t.TEXTURE_2D,Ce,we,de.width,de.height);else{let fe=de.width,Re=de.height;for(let Fe=0;Fe<Ce;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,we,fe,Re,0,Se,Be,null),fe>>=1,Re>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in t){const fe=t.canvas;if(fe.hasAttribute("layoutsubtree")||fe.setAttribute("layoutsubtree","true"),de.parentNode!==fe){fe.appendChild(de),f.add(v),fe.onpaint=Re=>{const Fe=Re.changedElements;for(const _e of f)Fe.includes(_e.image)&&(_e.needsUpdate=!0)},fe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,de);else{const Fe=t.RGBA,_e=t.RGBA,Ze=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Fe,_e,Ze,de)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if($e.length>0){if(Je&&st){const fe=ye($e[0]);n.texStorage2D(t.TEXTURE_2D,Ce,we,fe.width,fe.height)}for(let fe=0,Re=$e.length;fe<Re;fe++)Te=$e[fe],Je?O&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,Se,Be,Te):n.texImage2D(t.TEXTURE_2D,fe,we,Se,Be,Te);v.generateMipmaps=!1}else if(Je){if(st){const fe=ye(de);n.texStorage2D(t.TEXTURE_2D,Ce,we,fe.width,fe.height)}O&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,Se,Be,de)}else n.texImage2D(t.TEXTURE_2D,0,we,Se,Be,de);_(v)&&M(V),be.__version=xe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ke(w,v,N){if(v.image.length!==6)return;const V=Xe(w,v),Z=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+N);const xe=i.get(Z);if(Z.version!==xe.__version||V===!0){n.activeTexture(t.TEXTURE0+N);const be=ut.getPrimaries(ut.workingColorSpace),se=v.colorSpace===Oi?null:ut.getPrimaries(v.colorSpace),de=v.colorSpace===Oi||be===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Se=v.isCompressedTexture||v.image[0].isCompressedTexture,Be=v.image[0]&&v.image[0].isDataTexture,we=[];for(let _e=0;_e<6;_e++)!Se&&!Be?we[_e]=g(v.image[_e],!0,s.maxCubemapSize):we[_e]=Be?v.image[_e].image:v.image[_e],we[_e]=De(v,we[_e]);const Te=we[0],$e=r.convert(v.format,v.colorSpace),Je=r.convert(v.type),st=S(v.internalFormat,$e,Je,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,Ce=xe.__version===void 0||V===!0,fe=Z.dataReady;let Re=y(v,Te);Oe(t.TEXTURE_CUBE_MAP,v);let Fe;if(Se){O&&Ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,st,Te.width,Te.height);for(let _e=0;_e<6;_e++){Fe=we[_e].mipmaps;for(let Ze=0;Ze<Fe.length;Ze++){const qe=Fe[Ze];v.format!==Pn?$e!==null?O?fe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,qe.width,qe.height,$e,qe.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,st,qe.width,qe.height,0,qe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,0,0,qe.width,qe.height,$e,Je,qe.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze,st,qe.width,qe.height,0,$e,Je,qe.data)}}}else{if(Fe=v.mipmaps,O&&Ce){Fe.length>0&&Re++;const _e=ye(we[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Re,st,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Be){O?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,we[_e].width,we[_e].height,$e,Je,we[_e].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,st,we[_e].width,we[_e].height,0,$e,Je,we[_e].data);for(let Ze=0;Ze<Fe.length;Ze++){const At=Fe[Ze].image[_e].image;O?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,At.width,At.height,$e,Je,At.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,st,At.width,At.height,0,$e,Je,At.data)}}else{O?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,$e,Je,we[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,st,$e,Je,we[_e]);for(let Ze=0;Ze<Fe.length;Ze++){const qe=Fe[Ze];O?fe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,0,0,$e,Je,qe.image[_e]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ze+1,st,$e,Je,qe.image[_e])}}}_(v)&&M(t.TEXTURE_CUBE_MAP),xe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Ue(w,v,N,V,Z,xe){const be=r.convert(N.format,N.colorSpace),se=r.convert(N.type),de=S(N.internalFormat,be,se,N.normalized,N.colorSpace),Se=i.get(v),Be=i.get(N);if(Be.__renderTarget=v,!Se.__hasExternalTextures){const we=Math.max(1,v.width>>xe),Te=Math.max(1,v.height>>xe);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,xe,de,we,Te,v.depth,0,be,se,null):n.texImage2D(Z,xe,de,we,Te,0,be,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),Me(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,V,Z,Be.__webglTexture,0,te(v)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,V,Z,Be.__webglTexture,xe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function R(w,v,N){if(t.bindRenderbuffer(t.RENDERBUFFER,w),v.depthBuffer){const V=v.depthTexture,Z=V&&V.isDepthTexture?V.type:null,xe=E(v.stencilBuffer,Z),be=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Me(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,te(v),xe,v.width,v.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,te(v),xe,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,xe,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,w)}else{const V=v.textures;for(let Z=0;Z<V.length;Z++){const xe=V[Z],be=r.convert(xe.format,xe.colorSpace),se=r.convert(xe.type),de=S(xe.internalFormat,be,se,xe.normalized,xe.colorSpace);Me(v)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,te(v),de,v.width,v.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,te(v),de,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,de,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function L(w,v,N){const V=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(v.depthTexture);if(Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,v.depthTexture);const Se=r.convert(v.depthTexture.format),Be=r.convert(v.depthTexture.type);let we;v.depthTexture.format===Ti?we=t.DEPTH_COMPONENT24:v.depthTexture.format===es&&(we=t.DEPTH24_STENCIL8);for(let Te=0;Te<6;Te++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,v.width,v.height,0,Se,Be,null)}}else ae(v.depthTexture,0);const xe=Z.__webglTexture,be=te(v),se=V?t.TEXTURE_CUBE_MAP_POSITIVE_X+N:t.TEXTURE_2D,de=v.depthTexture.format===es?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ti)Me(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,se,xe,0,be):t.framebufferTexture2D(t.FRAMEBUFFER,de,se,xe,0);else if(v.depthTexture.format===es)Me(v)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,se,xe,0,be):t.framebufferTexture2D(t.FRAMEBUFFER,de,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(w){const v=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),V){const Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,V.removeEventListener("dispose",Z)};V.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=V}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let V=0;V<6;V++)L(v.__webglFramebuffer[V],w,V);else{const V=w.texture.mipmaps;V&&V.length>0?L(v.__webglFramebuffer[0],w,0):L(v.__webglFramebuffer,w,0)}else if(N){v.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[V]),v.__webglDepthbuffer[V]===void 0)v.__webglDepthbuffer[V]=t.createRenderbuffer(),R(v.__webglDepthbuffer[V],w,!1);else{const Z=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer[V];t.bindRenderbuffer(t.RENDERBUFFER,xe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,xe)}}else{const V=w.texture.mipmaps;if(V&&V.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),R(v.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,xe),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,xe)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function le(w,v,N){const V=i.get(w);v!==void 0&&Ue(V.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),N!==void 0&&W(w)}function ie(w){const v=w.texture,N=i.get(w),V=i.get(v);w.addEventListener("dispose",b);const Z=w.textures,xe=w.isWebGLCubeRenderTarget===!0,be=Z.length>1;if(be||(V.__webglTexture===void 0&&(V.__webglTexture=t.createTexture()),V.__version=v.version,a.memory.textures++),xe){N.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer[se]=[];for(let de=0;de<v.mipmaps.length;de++)N.__webglFramebuffer[se][de]=t.createFramebuffer()}else N.__webglFramebuffer[se]=t.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){N.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)N.__webglFramebuffer[se]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(be)for(let se=0,de=Z.length;se<de;se++){const Se=i.get(Z[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&Me(w)===!1){N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let se=0;se<Z.length;se++){const de=Z[se];N.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[se]);const Se=r.convert(de.format,de.colorSpace),Be=r.convert(de.type),we=S(de.internalFormat,Se,Be,de.normalized,de.colorSpace,w.isXRRenderTarget===!0),Te=te(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,Te,we,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,N.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=t.createRenderbuffer(),R(N.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(xe){n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture),Oe(t.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Ue(N.__webglFramebuffer[se][de],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,de);else Ue(N.__webglFramebuffer[se],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);_(v)&&M(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(be){for(let se=0,de=Z.length;se<de;se++){const Se=Z[se],Be=i.get(Se);let we=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(we=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(we,Be.__webglTexture),Oe(we,Se),Ue(N.__webglFramebuffer,w,Se,t.COLOR_ATTACHMENT0+se,we,0),_(Se)&&M(we)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,V.__webglTexture),Oe(se,v),v.mipmaps&&v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Ue(N.__webglFramebuffer[de],w,v,t.COLOR_ATTACHMENT0,se,de);else Ue(N.__webglFramebuffer,w,v,t.COLOR_ATTACHMENT0,se,0);_(v)&&M(se),n.unbindTexture()}w.depthBuffer&&W(w)}function J(w){const v=w.textures;for(let N=0,V=v.length;N<V;N++){const Z=v[N];if(_(Z)){const xe=D(w),be=i.get(Z).__webglTexture;n.bindTexture(xe,be),M(xe),n.unbindTexture()}}}const ge=[],he=[];function pe(w){if(w.samples>0){if(Me(w)===!1){const v=w.textures,N=w.width,V=w.height;let Z=t.COLOR_BUFFER_BIT;const xe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,be=i.get(w),se=v.length>1;if(se)for(let Se=0;Se<v.length;Se++)n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);const de=w.texture.mipmaps;de&&de.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Se=0;Se<v.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const Be=i.get(v[Se]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Be,0)}t.blitFramebuffer(0,0,N,V,0,0,N,V,Z,t.NEAREST),c===!0&&(ge.length=0,he.length=0,ge.push(t.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(ge.push(xe),he.push(xe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,he)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<v.length;Se++){n.bindFramebuffer(t.FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.RENDERBUFFER,be.__webglColorRenderbuffer[Se]);const Be=i.get(v[Se]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,be.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Se,t.TEXTURE_2D,Be,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){const v=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function te(w){return Math.min(s.maxSamples,w.samples)}function Me(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function P(w){const v=a.render.frame;d.get(w)!==v&&(d.set(w,v),w.update())}function De(w,v){const N=w.colorSpace,V=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==za&&N!==Oi&&(ut.getTransfer(N)===bt?(V!==Pn||Z!==yn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",N)),v}function ye(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(o.width=w.naturalWidth||w.width,o.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(o.width=w.displayWidth,o.height=w.displayHeight):(o.width=w.width,o.height=w.height),o}this.allocateTextureUnit=ne,this.resetTextureUnits=K,this.getTextureUnits=B,this.setTextureUnits=X,this.setTexture2D=ae,this.setTexture2DArray=j,this.setTexture3D=ee,this.setTextureCube=ce,this.rebindTextures=le,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Me,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function cM(t,e){function n(i,s=Oi){let r;const a=ut.getTransfer(s);if(i===yn)return t.UNSIGNED_BYTE;if(i===Bc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dh)return t.BYTE;if(i===Ih)return t.SHORT;if(i===Ar)return t.UNSIGNED_SHORT;if(i===Oc)return t.INT;if(i===Qn)return t.UNSIGNED_INT;if(i===qn)return t.FLOAT;if(i===jn)return t.HALF_FLOAT;if(i===Nh)return t.ALPHA;if(i===Fh)return t.RGB;if(i===Pn)return t.RGBA;if(i===Ti)return t.DEPTH_COMPONENT;if(i===es)return t.DEPTH_STENCIL;if(i===Oh)return t.RED;if(i===Vc)return t.RED_INTEGER;if(i===as)return t.RG;if(i===Hc)return t.RG_INTEGER;if(i===zc)return t.RGBA_INTEGER;if(i===Ea||i===Aa||i===wa||i===Ca)if(a===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===Vl||i===Hl||i===zl||i===Gl||i===Va||i===Wl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kl||i===Vl)return a===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return r.COMPRESSED_R11_EAC;if(i===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return r.COMPRESSED_RG11_EAC;if(i===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xl||i===ql||i===Yl||i===Kl||i===$l||i===Zl||i===Jl||i===Ql||i===jl||i===ec||i===tc||i===nc||i===ic||i===sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$l)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ql)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ic)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===sc)return a===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===ac||i===oc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===rc)return a===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===cc||i===Ha||i===uc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`;class fM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Yh(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ei({vertexShader:uM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vn(new fo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hM extends ls{constructor(e,n){super();const i=this;let s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,f=null,h=null,m=null,x=null;const p=typeof XRWebGLBinding<"u",g=new fM,_={},M=n.getContextAttributes();let D=null,S=null;const E=[],y=[],A=new dt;let b=null,C=null;const I=new Mn;I.viewport=new Dt;const U=new Mn;U.viewport=new Dt;const z=[I,U],K=new S_;let B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let oe=E[$];return oe===void 0&&(oe=new Ho,E[$]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function($){let oe=E[$];return oe===void 0&&(oe=new Ho,E[$]=oe),oe.getGripSpace()},this.getHand=function($){let oe=E[$];return oe===void 0&&(oe=new Ho,E[$]=oe),oe.getHandSpace()};function ne($){const oe=y.indexOf($.inputSource);if(oe===-1)return;const Ee=E[oe];Ee!==void 0&&(Ee.update($.inputSource,$.frame,o||a),Ee.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ae);for(let $=0;$<E.length;$++){const oe=y[$];oe!==null&&(y[$]=null,E[$].disconnect(oe))}B=null,X=null,g.reset();for(const $ in _)delete _[$];if(e.setRenderTarget(D),m=null,h=null,f=null,s=null,S=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(A.width,A.height,!1),C!==null){const $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function($){o=$},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(A),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ke=null,Ue=null;M.depth&&(Ue=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ee=M.stencil?es:Ti,Ke=M.stencil?wr:Qn);const R={colorFormat:n.RGBA8,depthFormat:Ue,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(R),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new In(h.textureWidth,h.textureHeight,{format:Pn,type:yn,depthTexture:new Cr(h.textureWidth,h.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,n,Ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new In(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae($){for(let oe=0;oe<$.removed.length;oe++){const Ee=$.removed[oe],Ke=y.indexOf(Ee);Ke>=0&&(y[Ke]=null,E[Ke].disconnect(Ee))}for(let oe=0;oe<$.added.length;oe++){const Ee=$.added[oe];let Ke=y.indexOf(Ee);if(Ke===-1){for(let R=0;R<E.length;R++)if(R>=y.length){y.push(Ee),Ke=R;break}else if(y[R]===null){y[R]=Ee,Ke=R;break}if(Ke===-1)break}const Ue=E[Ke];Ue&&Ue.connect(Ee)}}const j=new k,ee=new k;function ce($,oe,Ee){j.setFromMatrixPosition(oe.matrixWorld),ee.setFromMatrixPosition(Ee.matrixWorld);const Ke=j.distanceTo(ee),Ue=oe.projectionMatrix.elements,R=Ee.projectionMatrix.elements,L=Ue[14]/(Ue[10]-1),W=Ue[14]/(Ue[10]+1),le=(Ue[9]+1)/Ue[5],ie=(Ue[9]-1)/Ue[5],J=(Ue[8]-1)/Ue[0],ge=(R[8]+1)/R[0],he=L*J,pe=L*ge,te=Ke/(-J+ge),Me=te*-J;if(oe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Me),$.translateZ(te),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ue[10]===-1)$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const P=L+te,De=W+te,ye=he-Me,w=pe+(Ke-Me),v=le*W/De*P,N=ie*W/De*P;$.projectionMatrix.makePerspective(ye,w,v,N,P,De),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Ae($,oe){oe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(oe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let oe=$.near,Ee=$.far;g.texture!==null&&(g.depthNear>0&&(oe=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),K.near=U.near=I.near=oe,K.far=U.far=I.far=Ee,(B!==K.near||X!==K.far)&&(s.updateRenderState({depthNear:K.near,depthFar:K.far}),B=K.near,X=K.far),K.layers.mask=$.layers.mask|6,I.layers.mask=K.layers.mask&-5,U.layers.mask=K.layers.mask&-3;const Ke=$.parent,Ue=K.cameras;Ae(K,Ke);for(let R=0;R<Ue.length;R++)Ae(Ue[R],Ke);Ue.length===2?ce(K,I,U):K.projectionMatrix.copy(I.projectionMatrix),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),ze($,K,Ke)};function ze($,oe,Ee){Ee===null?$.matrix.copy(oe.matrixWorld):($.matrix.copy(Ee.matrixWorld),$.matrix.invert(),$.matrix.multiply(oe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(oe.projectionMatrix),$.projectionMatrixInverse.copy(oe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=dc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function($){c=$,h!==null&&(h.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(K)},this.getCameraTexture=function($){return _[$]};let me=null;function Oe($,oe){if(d=oe.getViewerPose(o||a),x=oe,d!==null){const Ee=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ke=!1;Ee.length!==K.cameras.length&&(K.cameras.length=0,Ke=!0);for(let W=0;W<Ee.length;W++){const le=Ee[W];let ie=null;if(m!==null)ie=m.getViewport(le);else{const ge=f.getViewSubImage(h,le);ie=ge.viewport,W===0&&(e.setRenderTargetTextures(S,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(S))}let J=z[W];J===void 0&&(J=new Mn,J.layers.enable(W),J.viewport=new Dt,z[W]=J),J.matrix.fromArray(le.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(le.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ie.x,ie.y,ie.width,ie.height),W===0&&(K.matrix.copy(J.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),Ke===!0&&K.cameras.push(J)}const Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){f=i.getBinding();const W=f.getDepthInformation(Ee[0]);W&&W.isValid&&W.texture&&g.init(W,s.renderState)}if(Ue&&Ue.includes("camera-access")&&p){e.state.unbindTexture(),f=i.getBinding();for(let W=0;W<Ee.length;W++){const le=Ee[W].camera;if(le){let ie=_[le];ie||(ie=new Yh,_[le]=ie);const J=f.getCameraImage(le);ie.sourceTexture=J}}}}for(let Ee=0;Ee<E.length;Ee++){const Ke=y[Ee],Ue=E[Ee];Ke!==null&&Ue!==void 0&&Ue.update(Ke,oe,o||a)}me&&me($,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),x=null}const Xe=new Jh;Xe.setAnimationLoop(Oe),this.setAnimationLoop=function($){me=$},this.dispose=function(){}}}const pM=new Pt,sp=new nt;sp.set(-1,0,0,0,1,0,0,0,1);function mM(t,e){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Kh(t)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,M,D,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),f(g,_)):_.isMeshPhongMaterial?(r(g,_),d(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),h(g,_),_.isMeshPhysicalMaterial&&m(g,_,S)):_.isMeshMatcapMaterial?(r(g,_),x(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),p(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&l(g,_)):_.isPointsMaterial?c(g,_,M,D):_.isSpriteMaterial?o(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===dn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===dn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);const M=e.get(_),D=M.envMap,S=M.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(pM.makeRotationFromEuler(S)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sp),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function l(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,M,D){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*M,g.scale.value=D*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function d(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function f(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function h(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function m(g,_,M){g.ior.value=_.ior,_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===dn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,_){_.matcap&&(g.matcap.value=_.matcap)}function p(g,_){const M=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gM(t,e,n,i){let s={},r={},a=[];const l=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,E){const y=E.program;i.uniformBlockBinding(S,y)}function o(S,E){let y=s[S.id];y===void 0&&(g(S),y=d(S),s[S.id]=y,S.addEventListener("dispose",M));const A=E.program;i.updateUBOMapping(S,A);const b=e.render.frame;r[S.id]!==b&&(h(S),r[S.id]=b)}function d(S){const E=f();S.__bindingPointIndex=E;const y=t.createBuffer(),A=S.__size,b=S.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,A,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,y),y}function f(){for(let S=0;S<l;S++)if(a.indexOf(S)===-1)return a.push(S),S;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const E=s[S.id],y=S.uniforms,A=S.__cache;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let b=0,C=y.length;b<C;b++){const I=y[b];if(Array.isArray(I))for(let U=0,z=I.length;U<z;U++)m(I[U],b,U,A);else m(I,b,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(S,E,y,A){if(p(S,E,y,A)===!0){const b=S.__offset,C=S.value;if(Array.isArray(C)){let I=0;for(let U=0;U<C.length;U++){const z=C[U],K=_(z);x(z,S.__data,I),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(I+=K.storage/Float32Array.BYTES_PER_ELEMENT)}}else x(C,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,S.__data)}}function x(S,E,y){typeof S=="number"||typeof S=="boolean"?E[0]=S:S.isMatrix3?(E[0]=S.elements[0],E[1]=S.elements[1],E[2]=S.elements[2],E[3]=0,E[4]=S.elements[3],E[5]=S.elements[4],E[6]=S.elements[5],E[7]=0,E[8]=S.elements[6],E[9]=S.elements[7],E[10]=S.elements[8],E[11]=0):ArrayBuffer.isView(S)?E.set(new S.constructor(S.buffer,S.byteOffset,E.length)):S.toArray(E,y)}function p(S,E,y,A){const b=S.value,C=E+"_"+y;if(A[C]===void 0)return typeof b=="number"||typeof b=="boolean"?A[C]=b:ArrayBuffer.isView(b)?A[C]=b.slice():A[C]=b.clone(),!0;{const I=A[C];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return A[C]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(I.equals(b)===!1)return I.copy(b),!0}}return!1}function g(S){const E=S.uniforms;let y=0;const A=16;for(let C=0,I=E.length;C<I;C++){const U=Array.isArray(E[C])?E[C]:[E[C]];for(let z=0,K=U.length;z<K;z++){const B=U[z],X=Array.isArray(B.value)?B.value:[B.value];for(let ne=0,H=X.length;ne<H;ne++){const ae=X[ne],j=_(ae),ee=y%A,ce=ee%j.boundary,Ae=ee+ce;y+=ce,Ae!==0&&A-Ae<j.storage&&(y+=A-Ae),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=j.storage}}}const b=y%A;return b>0&&(y+=A-b),S.__size=y,S.__cache={},this}function _(S){const E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(E.boundary=16,E.storage=S.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",S),E}function M(S){const E=S.target;E.removeEventListener("dispose",M);const y=a.indexOf(E.__bindingPointIndex);a.splice(y,1),t.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function D(){for(const S in s)t.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:o,dispose:D}}const _M=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function vM(){return kn===null&&(kn=new r_(_M,16,16,as,jn),kn.name="DFG_LUT",kn.minFilter=Jt,kn.magFilter=Jt,kn.wrapS=gi,kn.wrapT=gi,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class xM{constructor(e={}){const{canvas:n=U0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=yn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;const p=m,g=new Set([zc,Hc,Vc]),_=new Set([yn,Qn,Ar,wr,Bc,kc]),M=new Uint32Array(4),D=new Int32Array(4),S=new k;let E=null,y=null;const A=[],b=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let U=!1,z=null,K=null,B=null,X=null;this._outputColorSpace=bn;let ne=0,H=0,ae=null,j=-1,ee=null;const ce=new Dt,Ae=new Dt;let ze=null;const me=new mt(0);let Oe=0,Xe=n.width,$=n.height,oe=1,Ee=null,Ke=null;const Ue=new Dt(0,0,Xe,$),R=new Dt(0,0,Xe,$);let L=!1;const W=new Wh;let le=!1,ie=!1;const J=new Pt,ge=new k,he=new Dt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Me(){return ae===null?oe:1}let P=i;function De(T,F){return n.getContext(T,F)}let ye,w,v,N,V,Z,xe,be,se,de,Se,Be,we,Te,$e,Je,st,O,Ce,fe,Re,Fe,_e;try{const T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Fc}`),n.addEventListener("webglcontextlost",At,!1),n.addEventListener("webglcontextrestored",gt,!1),n.addEventListener("webglcontextcreationerror",En,!1),P===null){const F="webgl2";if(P=De(F,T),P===null)throw De(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(T){throw n.removeEventListener("webglcontextlost",At,!1),n.removeEventListener("webglcontextrestored",gt,!1),n.removeEventListener("webglcontextcreationerror",En,!1),pt("WebGLRenderer: "+T.message),T}function Ze(){ye=new vS(P),ye.init(),Re=new cM(P,ye),w=new lS(P,ye,e,Re),v=new oM(P,ye),w.reversedDepthBuffer&&h&&v.buffers.depth.setReversed(!0),K=P.createFramebuffer(),B=P.createFramebuffer(),X=P.createFramebuffer(),N=new bS(P),V=new Yb,Z=new lM(P,ye,v,V,w,Re,N),xe=new _S(I),be=new y_(P),Fe=new aS(P,be),se=new xS(P,be,N,Fe),de=new yS(P,se,be,Fe,N),O=new MS(P,w,Z),$e=new cS(V),Se=new qb(I,xe,ye,w,Fe,$e),Be=new mM(I,V),we=new $b,Te=new tM(ye),st=new rS(I,xe,v,de,x,c),Je=new aM(I,de,w),_e=new gM(P,N,w,v),Ce=new oS(P,ye,N),fe=new SS(P,ye,N),N.programs=Se.programs,I.capabilities=w,I.extensions=ye,I.properties=V,I.renderLists=we,I.shadowMap=Je,I.state=v,I.info=N}p!==yn&&(C=new ES(p,n.width,n.height,l,s,r));const qe=new hM(I,P);this.xr=qe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(Xe,$,!1))},this.getSize=function(T){return T.set(Xe,$)},this.setSize=function(T,F,Q=!0){if(qe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=T,$=F,n.width=Math.floor(T*oe),n.height=Math.floor(F*oe),Q===!0&&(n.style.width=T+"px",n.style.height=F+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Xe*oe,$*oe).floor()},this.setDrawingBufferSize=function(T,F,Q){Xe=T,$=F,oe=Q,n.width=Math.floor(T*Q),n.height=Math.floor(F*Q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(p===yn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ce)},this.getViewport=function(T){return T.copy(Ue)},this.setViewport=function(T,F,Q,q){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,F,Q,q),v.viewport(ce.copy(Ue).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(R)},this.setScissor=function(T,F,Q,q){T.isVector4?R.set(T.x,T.y,T.z,T.w):R.set(T,F,Q,q),v.scissor(Ae.copy(R).multiplyScalar(oe).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(T){v.setScissorTest(L=T)},this.setOpaqueSort=function(T){Ee=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Q=!0){let q=0;if(T){let Y=!1;if(ae!==null){const Ne=ae.texture.format;Y=g.has(Ne)}if(Y){const Ne=ae.texture.type,He=_.has(Ne),Le=st.getClearColor(),Ge=st.getClearAlpha(),Ye=Le.r,rt=Le.g,ot=Le.b;He?(M[0]=Ye,M[1]=rt,M[2]=ot,M[3]=Ge,P.clearBufferuiv(P.COLOR,0,M)):(D[0]=Ye,D[1]=rt,D[2]=ot,D[3]=Ge,P.clearBufferiv(P.COLOR,0,D))}else q|=P.COLOR_BUFFER_BIT}F&&(q|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){n.removeEventListener("webglcontextlost",At,!1),n.removeEventListener("webglcontextrestored",gt,!1),n.removeEventListener("webglcontextcreationerror",En,!1),st.dispose(),we.dispose(),Te.dispose(),V.dispose(),xe.dispose(),de.dispose(),Fe.dispose(),_e.dispose(),Se.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",su),qe.removeEventListener("sessionend",ru),zi.stop()};function At(T){T.preventDefault(),Qu("WebGLRenderer: Context Lost."),U=!0}function gt(){Qu("WebGLRenderer: Context Restored."),U=!1;const T=N.autoReset,F=Je.enabled,Q=Je.autoUpdate,q=Je.needsUpdate,Y=Je.type;Ze(),N.autoReset=T,Je.enabled=F,Je.autoUpdate=Q,Je.needsUpdate=q,Je.type=Y}function En(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Nn(T){const F=T.target;F.removeEventListener("dispose",Nn),hp(F)}function hp(T){pp(T),V.remove(T)}function pp(T){const F=V.get(T).programs;F!==void 0&&(F.forEach(function(Q){Se.releaseProgram(Q)}),T.isShaderMaterial&&Se.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Q,q,Y,Ne){F===null&&(F=pe);const He=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Le=_p(T,F,Q,q,Y);v.setMaterial(q,He);let Ge=Q.index,Ye=1;if(q.wireframe===!0){if(Ge=se.getWireframeAttribute(Q),Ge===void 0)return;Ye=2}const rt=Q.drawRange,ot=Q.attributes.position;let We=rt.start*Ye,_t=(rt.start+rt.count)*Ye;Ne!==null&&(We=Math.max(We,Ne.start*Ye),_t=Math.min(_t,(Ne.start+Ne.count)*Ye)),Ge!==null?(We=Math.max(We,0),_t=Math.min(_t,Ge.count)):ot!=null&&(We=Math.max(We,0),_t=Math.min(_t,ot.count));const Nt=_t-We;if(Nt<0||Nt===1/0)return;Fe.setup(Y,q,Le,Q,Ge);let Rt,Tt=Ce;if(Ge!==null&&(Rt=be.get(Ge),Tt=fe,Tt.setIndex(Rt)),Y.isMesh)q.wireframe===!0?(v.setLineWidth(q.wireframeLinewidth*Me()),Tt.setMode(P.LINES)):Tt.setMode(P.TRIANGLES);else if(Y.isLine){let Wt=q.linewidth;Wt===void 0&&(Wt=1),v.setLineWidth(Wt*Me()),Y.isLineSegments?Tt.setMode(P.LINES):Y.isLineLoop?Tt.setMode(P.LINE_LOOP):Tt.setMode(P.LINE_STRIP)}else Y.isPoints?Tt.setMode(P.POINTS):Y.isSprite&&Tt.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Tt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Wt=Y._multiDrawStarts,ke=Y._multiDrawCounts,en=Y._multiDrawCount,ft=Ge?be.get(Ge).bytesPerElement:1,xn=V.get(q).currentProgram.getUniforms();for(let Fn=0;Fn<en;Fn++)xn.setValue(P,"_gl_DrawID",Fn),Tt.render(Wt[Fn]/ft,ke[Fn])}else if(Y.isInstancedMesh)Tt.renderInstances(We,Nt,Y.count);else if(Q.isInstancedBufferGeometry){const Wt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ke=Math.min(Q.instanceCount,Wt);Tt.renderInstances(We,Nt,ke)}else Tt.render(We,Nt)};function iu(T,F,Q,q){z!==null&&T.isNodeMaterial&&z.setObject(q,T),le===!0&&$e.setState(T,Q,!1),T.transparent===!0&&T.side===mi&&T.forceSinglePass===!1?(T.side=dn,T.needsUpdate=!0,kr(T,F,q),T.side=ss,T.needsUpdate=!0,kr(T,F,q),T.side=mi):kr(T,F,q)}this.compile=function(T,F,Q=null){Q===null&&(Q=T),z!==null&&z.renderStart(T,F,Q),y=Te.get(Q),y.init(F),b.push(y),Q.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),T!==Q&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),z!==null&&z.updateLights(y.state.lightsArray),ie=this.localClippingEnabled,le=$e.init(this.clippingPlanes,ie),le===!0&&$e.setGlobalState(this.clippingPlanes,F),z!==null&&Je.render(y.state.shadowsArray,Q,F);const q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ne=Y.material;if(Ne)if(Array.isArray(Ne))for(let He=0;He<Ne.length;He++){const Le=Ne[He];iu(Le,Q,F,Y),q.add(Le)}else iu(Ne,Q,F,Y),q.add(Ne)}),y=b.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(T,F,Q=null){const q=this.compile(T,F,Q);return new Promise(Y=>{function Ne(){if(q.forEach(function(He){const Ge=V.get(He).currentProgram;(Ge===void 0||Ge.isReady())&&q.delete(He)}),q.size===0){Y(T);return}setTimeout(Ne,10)}ye.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let go=null;function mp(T){go&&go(T)}function su(){zi.stop()}function ru(){zi.start()}const zi=new Jh;zi.setAnimationLoop(mp),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(T){go=T,qe.setAnimationLoop(T),T===null?zi.stop():zi.start()},qe.addEventListener("sessionstart",su),qe.addEventListener("sessionend",ru),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(T,F);const Q=qe.enabled===!0&&qe.isPresenting===!0,q=C!==null&&(ae===null||Q)&&C.begin(I,ae);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(F),F=qe.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,F,ae),y=Te.get(T,b.length),y.init(F),y.state.textureUnits=Z.getTextureUnits(),b.push(y),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),W.setFromProjectionMatrix(J,Yn,F.reversedDepth),ie=this.localClippingEnabled,le=$e.init(this.clippingPlanes,ie),E=we.get(T,A.length),E.init(),A.push(E),qe.enabled===!0&&qe.isPresenting===!0){const He=I.xr.getDepthSensingMesh();He!==null&&_o(He,F,-1/0,I.sortObjects)}_o(T,F,0,I.sortObjects),E.finish(),z!==null&&z.updateLights(y.state.lightsArray),I.sortObjects===!0&&E.sort(Ee,Ke),te=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,te&&st.addToRenderList(E,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),le===!0&&$e.beginShadows();const Y=y.state.shadowsArray;if(Je.render(Y,T,F),le===!0&&$e.endShadows(),(q&&C.hasRenderPass())===!1){const He=E.opaque,Le=E.transmissive;if(y.setupLights(),F.isArrayCamera){const Ge=F.cameras;if(Le.length>0)for(let Ye=0,rt=Ge.length;Ye<rt;Ye++){const ot=Ge[Ye];ou(He,Le,T,ot)}te&&st.render(T);for(let Ye=0,rt=Ge.length;Ye<rt;Ye++){const ot=Ge[Ye];au(E,T,ot,ot.viewport)}}else Le.length>0&&ou(He,Le,T,F),te&&st.render(T),au(E,T,F)}ae!==null&&H===0&&(Z.updateMultisampleRenderTarget(ae),Z.updateRenderTargetMipmap(ae)),q&&C.end(I),T.isScene===!0&&T.onAfterRender(I,T,F),Fe.resetDefaultState(),j=-1,ee=null,b.pop(),b.length>0?(y=b[b.length-1],Z.setTextureUnits(y.state.textureUnits),le===!0&&$e.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?E=A[A.length-1]:E=null,z!==null&&z.renderEnd()};function _o(T,F,Q,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)y.pushLightProbeGrid(T);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(W)){q&&he.setFromMatrixPosition(T.matrixWorld).applyMatrix4(J);const He=de.update(T),Le=T.material;Le.visible&&E.push(T,He,Le,Q,he.z,null,F)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(W))){const He=de.update(T),Le=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),he.copy(T.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),he.copy(He.boundingSphere.center)),he.applyMatrix4(T.matrixWorld).applyMatrix4(J)),Array.isArray(Le)){const Ge=He.groups;for(let Ye=0,rt=Ge.length;Ye<rt;Ye++){const ot=Ge[Ye],We=Le[ot.materialIndex];We&&We.visible&&E.push(T,He,We,Q,he.z,ot,F)}}else Le.visible&&E.push(T,He,Le,Q,he.z,null,F)}}const Ne=T.children;for(let He=0,Le=Ne.length;He<Le;He++)_o(Ne[He],F,Q,q)}function au(T,F,Q,q){const{opaque:Y,transmissive:Ne,transparent:He}=T;y.setupLightsView(Q),le===!0&&$e.setGlobalState(I.clippingPlanes,Q),q&&v.viewport(ce.copy(q)),Y.length>0&&Br(Y,F,Q),Ne.length>0&&Br(Ne,F,Q),He.length>0&&Br(He,F,Q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function ou(T,F,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[q.id]===void 0){const We=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:We?jn:yn,minFilter:ji,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Ne=y.state.transmissionRenderTarget[q.id],He=q.viewport||ce;Ne.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);const Le=I.getRenderTarget(),Ge=I.getActiveCubeFace(),Ye=I.getActiveMipmapLevel();I.setRenderTarget(Ne),I.getClearColor(me),Oe=I.getClearAlpha(),Oe<1&&I.setClearColor(16777215,.5),I.clear(),te&&st.render(Q);const rt=I.toneMapping;I.toneMapping=Zn;const ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),le===!0&&$e.setGlobalState(I.clippingPlanes,q),Br(T,Q,q),Z.updateMultisampleRenderTarget(Ne),Z.updateRenderTargetMipmap(Ne),ye.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let _t=0,Nt=F.length;_t<Nt;_t++){const Rt=F[_t],{object:Tt,geometry:Wt,material:ke,group:en}=Rt;if(ke.side===mi&&Tt.layers.test(q.layers)){const ft=ke.side;ke.side=dn,ke.needsUpdate=!0,lu(Tt,Q,q,Wt,ke,en),ke.side=ft,ke.needsUpdate=!0,We=!0}}We===!0&&(Z.updateMultisampleRenderTarget(Ne),Z.updateRenderTargetMipmap(Ne))}I.setRenderTarget(Le,Ge,Ye),I.setClearColor(me,Oe),ot!==void 0&&(q.viewport=ot),I.toneMapping=rt}function Br(T,F,Q){const q=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,Ne=T.length;Y<Ne;Y++){const He=T[Y],{object:Le,geometry:Ge,group:Ye}=He;let rt=He.material;rt.allowOverride===!0&&q!==null&&(rt=q),Le.layers.test(Q.layers)&&lu(Le,F,Q,Ge,rt,Ye)}}function lu(T,F,Q,q,Y,Ne){z!==null&&Y.isNodeMaterial&&z.setObject(T,Y),T.onBeforeRender(I,F,Q,q,Y,Ne),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(I,F,Q,q,T,Ne),Y.transparent===!0&&Y.side===mi&&Y.forceSinglePass===!1?(Y.side=dn,Y.needsUpdate=!0,I.renderBufferDirect(Q,F,q,Y,T,Ne),Y.side=ss,Y.needsUpdate=!0,I.renderBufferDirect(Q,F,q,Y,T,Ne),Y.side=mi):I.renderBufferDirect(Q,F,q,Y,T,Ne),T.onAfterRender(I,F,Q,q,Y,Ne)}function kr(T,F,Q){F.isScene!==!0&&(F=pe);const q=V.get(T),Y=y.state.lights,Ne=y.state.shadowsArray,He=Y.state.version,Le=Se.getParameters(T,Y.state,Ne,F,Q,y.state.lightProbeGridArray),Ge=Se.getProgramCacheKey(Le);let Ye=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,q.fog=F.fog;const rt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=xe.get(T.envMap||q.environment,rt),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ye===void 0&&(T.addEventListener("dispose",Nn),Ye=new Map,q.programs=Ye);let ot=Ye.get(Ge);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===He)return uu(T,Le),ot}else Le.uniforms=Se.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,Q,Le),T.onBeforeCompile(Le,I),ot=Se.acquireProgram(Le,Ge),Ye.set(Ge,ot),q.uniforms=Le.uniforms;const We=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=$e.uniform),uu(T,Le),q.needsLights=xp(T),q.lightsStateVersion=He,q.needsLights&&(We.ambientLightColor.value=Y.state.ambient,We.lightProbe.value=Y.state.probe,We.sunLights.value=Y.state.sun,We.sunLightShadows.value=Y.state.sunShadow,We.directionalLights.value=Y.state.directional,We.directionalLightShadows.value=Y.state.directionalShadow,We.spotLights.value=Y.state.spot,We.spotLightShadows.value=Y.state.spotShadow,We.rectAreaLights.value=Y.state.rectArea,We.ltc_1.value=Y.state.rectAreaLTC1,We.ltc_2.value=Y.state.rectAreaLTC2,We.pointLights.value=Y.state.point,We.pointLightShadows.value=Y.state.pointShadow,We.hemisphereLights.value=Y.state.hemi,We.sunShadowMatrix.value=Y.state.sunShadowMatrix,We.sunShadowCascade.value=Y.state.sunShadowCascade,We.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,We.spotLightMatrix.value=Y.state.spotLightMatrix,We.spotLightMap.value=Y.state.spotLightMap,We.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.lightProbeGrid=y.state.lightProbeGridArray.length>0,q.currentProgram=ot,q.uniformsList=null,ot}function cu(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=Ra.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function uu(T,F){const Q=V.get(T);Q.outputColorSpace=F.outputColorSpace,Q.batching=F.batching,Q.batchingColor=F.batchingColor,Q.instancing=F.instancing,Q.instancingColor=F.instancingColor,Q.instancingMorph=F.instancingMorph,Q.skinning=F.skinning,Q.morphTargets=F.morphTargets,Q.morphNormals=F.morphNormals,Q.morphColors=F.morphColors,Q.morphTargetsCount=F.morphTargetsCount,Q.numClippingPlanes=F.numClippingPlanes,Q.numIntersection=F.numClipIntersection,Q.vertexAlphas=F.vertexAlphas,Q.vertexTangents=F.vertexTangents,Q.toneMapping=F.toneMapping}function gp(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;S.setFromMatrixPosition(F.matrixWorld);for(let Q=0,q=T.length;Q<q;Q++){const Y=T[Q];if(Y.texture!==null&&Y.boundingBox.containsPoint(S))return Y}return null}function _p(T,F,Q,q,Y){F.isScene!==!0&&(F=pe),Z.resetTextureUnits();const Ne=F.fog,He=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?F.environment:null,Le=ae===null?I.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ut.workingColorSpace,Ge=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ye=xe.get(q.envMap||He,Ge),rt=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ot=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),We=!!Q.morphAttributes.position,_t=!!Q.morphAttributes.normal,Nt=!!Q.morphAttributes.color;let Rt=Zn;q.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Rt=I.toneMapping);const Tt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Wt=Tt!==void 0?Tt.length:0,ke=V.get(q),en=y.state.lights;if(le===!0&&(ie===!0||T!==ee)){const wt=T===ee&&q.id===j;$e.setState(q,T,wt)}let ft=!1;q.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==en.state.version||ke.outputColorSpace!==Le||Y.isBatchedMesh&&ke.batching===!1||!Y.isBatchedMesh&&ke.batching===!0||Y.isBatchedMesh&&ke.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&ke.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&ke.instancing===!1||!Y.isInstancedMesh&&ke.instancing===!0||Y.isSkinnedMesh&&ke.skinning===!1||!Y.isSkinnedMesh&&ke.skinning===!0||Y.isInstancedMesh&&ke.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ke.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ke.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ke.instancingMorph===!1&&Y.morphTexture!==null||ke.envMap!==Ye||q.fog===!0&&ke.fog!==Ne||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==$e.numPlanes||ke.numIntersection!==$e.numIntersection)||ke.vertexAlphas!==rt||ke.vertexTangents!==ot||ke.morphTargets!==We||ke.morphNormals!==_t||ke.morphColors!==Nt||ke.toneMapping!==Rt||ke.morphTargetsCount!==Wt||!!ke.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(ft=!0):(ft=!0,ke.__version=q.version);let xn=ke.currentProgram;ft===!0&&(xn=kr(q,F,Y),z&&q.isNodeMaterial&&z.onUpdateProgram(q,xn,ke));let Fn=!1,Ai=!1,cs=!1;const Mt=xn.getUniforms(),Ut=ke.uniforms;if(v.useProgram(xn.program)&&(Fn=!0,Ai=!0,cs=!0),q.id!==j&&(j=q.id,Ai=!0),ke.needsLights){const wt=gp(y.state.lightProbeGridArray,Y);ke.lightProbeGrid!==wt&&(ke.lightProbeGrid=wt,Ai=!0)}if(Fn||ee!==T){v.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",T.projectionMatrix),Mt.setValue(P,"viewMatrix",T.matrixWorldInverse);const Ci=Mt.map.cameraPosition;Ci!==void 0&&Ci.setValue(P,ge.setFromMatrixPosition(T.matrixWorld)),w.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),ee!==T&&(ee=T,Ai=!0,cs=!0)}if(ke.needsLights&&(en.state.sunShadowMap.length>0&&Mt.setValue(P,"sunShadowMap",en.state.sunShadowMap,Z),en.state.directionalShadowMap.length>0&&Mt.setValue(P,"directionalShadowMap",en.state.directionalShadowMap,Z),en.state.spotShadowMap.length>0&&Mt.setValue(P,"spotShadowMap",en.state.spotShadowMap,Z),en.state.pointShadowMap.length>0&&Mt.setValue(P,"pointShadowMap",en.state.pointShadowMap,Z)),Y.isSkinnedMesh){Mt.setOptional(P,Y,"bindMatrix"),Mt.setOptional(P,Y,"bindMatrixInverse");const wt=Y.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),Mt.setValue(P,"boneTexture",wt.boneTexture,Z))}Y.isBatchedMesh&&(Mt.setOptional(P,Y,"batchingTexture"),Mt.setValue(P,"batchingTexture",Y._matricesTexture,Z),Mt.setOptional(P,Y,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",Y._indirectTexture,Z),Mt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",Y._colorsTexture,Z));const wi=Q.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&O.update(Y,Q,xn),(Ai||ke.receiveShadow!==Y.receiveShadow)&&(ke.receiveShadow=Y.receiveShadow,Mt.setValue(P,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=vM()),Ai){if(Mt.setValue(P,"toneMappingExposure",I.toneMappingExposure),ke.needsLights&&vp(Ut,cs),Ne&&q.fog===!0&&Be.refreshFogUniforms(Ut,Ne),Be.refreshMaterialUniforms(Ut,q,oe,$,y.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.lightProbeGrid){const wt=ke.lightProbeGrid;Ut.probesSH.value=wt.texture,Ut.probesMin.value.copy(wt.boundingBox.min),Ut.probesMax.value.copy(wt.boundingBox.max),Ut.probesResolution.value.copy(wt.resolution)}Ra.upload(P,cu(ke),Ut,Z)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ra.upload(P,cu(ke),Ut,Z),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Mt.setValue(P,"center",Y.center),Mt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Mt.setValue(P,"normalMatrix",Y.normalMatrix),Mt.setValue(P,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const wt=q.uniformsGroups;for(let Ci=0,us=wt.length;Ci<us;Ci++){const fu=wt[Ci];_e.update(fu,xn),_e.bind(fu,xn)}}return xn}function vp(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function xp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(T,F,Q){const q=V.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),V.get(T.texture).__webglTexture=F,V.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const Q=V.get(T);Q.__webglFramebuffer=F,Q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Q=0){ae=T,ne=F,H=Q;let q=null,Y=!1,Ne=!1;if(T){const Le=V.get(T);if(Le.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(P.FRAMEBUFFER,Le.__webglFramebuffer),ce.copy(T.viewport),Ae.copy(T.scissor),ze=T.scissorTest,v.viewport(ce),v.scissor(Ae),v.setScissorTest(ze),j=-1;return}else if(Le.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(Le.__hasExternalTextures)Z.rebindTextures(T,V.get(T.texture).__webglTexture,V.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const rt=T.depthTexture;if(Le.__boundDepthTexture!==rt){if(rt!==null&&V.has(rt)&&(T.width!==rt.image.width||T.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}const Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ne=!0);const Ye=V.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[F])?q=Ye[F][Q]:q=Ye[F],Y=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?q=V.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?q=Ye[Q]:q=Ye,ce.copy(T.viewport),Ae.copy(T.scissor),ze=T.scissorTest}else ce.copy(Ue).multiplyScalar(oe).floor(),Ae.copy(R).multiplyScalar(oe).floor(),ze=L;if(Q!==0&&(q=K),v.bindFramebuffer(P.FRAMEBUFFER,q)&&v.drawBuffers(T,q),v.viewport(ce),v.scissor(Ae),v.setScissorTest(ze),Y){const Le=V.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,Q)}else if(Ne){const Le=F;for(let Ge=0;Ge<T.textures.length;Ge++){const Ye=V.get(T.textures[Ge]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ge,Ye.__webglTexture,Q,Le)}}else if(T!==null&&Q!==0){const Le=V.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Le.__webglTexture,Q)}j=-1};function du(T){const F=V.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=w.textureFormatReadable(T.format),F.__typeReadable=w.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Q,q,Y,Ne,He,Le=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge){v.bindFramebuffer(P.FRAMEBUFFER,Ge);try{const Ye=T.textures[Le],rt=Ye.format,ot=Ye.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le);const We=du(Ye);if(We.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&Q>=0&&Q<=T.height-Y&&P.readPixels(F,Q,q,Y,Re.convert(rt),Re.convert(ot),Ne)}finally{const Ye=ae!==null?V.get(ae).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(T,F,Q,q,Y,Ne,He,Le=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=V.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&He!==void 0&&(Ge=Ge[He]),Ge)if(F>=0&&F<=T.width-q&&Q>=0&&Q<=T.height-Y){v.bindFramebuffer(P.FRAMEBUFFER,Ge);const Ye=T.textures[Le],rt=Ye.format,ot=Ye.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Le);const We=du(Ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,Ne.byteLength,P.STREAM_READ),P.readPixels(F,Q,q,Y,Re.convert(rt),Re.convert(ot),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Nt=ae!==null?V.get(ae).__webglFramebuffer:null;v.bindFramebuffer(P.FRAMEBUFFER,Nt);const Rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await N0(P,Rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ne),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(_t),P.deleteSync(Rt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Q=0){const q=Math.pow(2,-Q),Y=Math.floor(T.image.width*q),Ne=Math.floor(T.image.height*q),He=F!==null?F.x:0,Le=F!==null?F.y:0;Z.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,He,Le,Y,Ne),v.unbindTexture()},this.copyTextureToTexture=function(T,F,Q=null,q=null,Y=0,Ne=0){let He,Le,Ge,Ye,rt,ot,We,_t,Nt;const Rt=T.isCompressedTexture?T.mipmaps[Ne]:T.image;if(Q!==null)He=Q.max.x-Q.min.x,Le=Q.max.y-Q.min.y,Ge=Q.isBox3?Q.max.z-Q.min.z:1,Ye=Q.min.x,rt=Q.min.y,ot=Q.isBox3?Q.min.z:0;else{const Ut=Math.pow(2,-Y);He=Math.floor(Rt.width*Ut),Le=Math.floor(Rt.height*Ut),T.isDataArrayTexture?Ge=Rt.depth:T.isData3DTexture?Ge=Math.floor(Rt.depth*Ut):Ge=1,Ye=0,rt=0,ot=0}q!==null?(We=q.x,_t=q.y,Nt=q.z):(We=0,_t=0,Nt=0);const Tt=Re.convert(F.format),Wt=Re.convert(F.type);let ke;F.isData3DTexture?(Z.setTexture3D(F,0),ke=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),ke=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),ke=P.TEXTURE_2D),v.activeTexture(P.TEXTURE0),v.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),v.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),v.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const en=v.getParameter(P.UNPACK_ROW_LENGTH),ft=v.getParameter(P.UNPACK_IMAGE_HEIGHT),xn=v.getParameter(P.UNPACK_SKIP_PIXELS),Fn=v.getParameter(P.UNPACK_SKIP_ROWS),Ai=v.getParameter(P.UNPACK_SKIP_IMAGES);v.pixelStorei(P.UNPACK_ROW_LENGTH,Rt.width),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt.height),v.pixelStorei(P.UNPACK_SKIP_PIXELS,Ye),v.pixelStorei(P.UNPACK_SKIP_ROWS,rt),v.pixelStorei(P.UNPACK_SKIP_IMAGES,ot);const cs=T.isDataArrayTexture||T.isData3DTexture,Mt=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const Ut=V.get(T),wi=V.get(F),wt=V.get(Ut.__renderTarget),Ci=V.get(wi.__renderTarget);v.bindFramebuffer(P.READ_FRAMEBUFFER,wt.__webglFramebuffer),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ci.__webglFramebuffer);for(let us=0;us<Ge;us++)cs&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,V.get(T).__webglTexture,Y,ot+us),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,V.get(F).__webglTexture,Ne,Nt+us)),P.blitFramebuffer(Ye,rt,He,Le,We,_t,He,Le,P.DEPTH_BUFFER_BIT,P.NEAREST);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||V.has(T)){const Ut=V.get(T),wi=V.get(F);v.bindFramebuffer(P.READ_FRAMEBUFFER,B),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,X);for(let wt=0;wt<Ge;wt++)cs?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ut.__webglTexture,Y,ot+wt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ut.__webglTexture,Y),Mt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wi.__webglTexture,Ne,Nt+wt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wi.__webglTexture,Ne),Y!==0?P.blitFramebuffer(Ye,rt,He,Le,We,_t,He,Le,P.COLOR_BUFFER_BIT,P.NEAREST):Mt?P.copyTexSubImage3D(ke,Ne,We,_t,Nt+wt,Ye,rt,He,Le):P.copyTexSubImage2D(ke,Ne,We,_t,Ye,rt,He,Le);v.bindFramebuffer(P.READ_FRAMEBUFFER,null),v.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Mt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(ke,Ne,We,_t,Nt,He,Le,Ge,Tt,Wt,Rt.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(ke,Ne,We,_t,Nt,He,Le,Ge,Tt,Rt.data):P.texSubImage3D(ke,Ne,We,_t,Nt,He,Le,Ge,Tt,Wt,Rt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ne,We,_t,He,Le,Tt,Wt,Rt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ne,We,_t,Rt.width,Rt.height,Tt,Rt.data):P.texSubImage2D(P.TEXTURE_2D,Ne,We,_t,He,Le,Tt,Wt,Rt);v.pixelStorei(P.UNPACK_ROW_LENGTH,en),v.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft),v.pixelStorei(P.UNPACK_SKIP_PIXELS,xn),v.pixelStorei(P.UNPACK_SKIP_ROWS,Fn),v.pixelStorei(P.UNPACK_SKIP_IMAGES,Ai),Ne===0&&F.generateMipmaps&&P.generateMipmap(ke),v.unbindTexture()},this.initRenderTarget=function(T){V.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),v.unbindTexture()},this.resetState=function(){ne=0,H=0,ae=null,v.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}}function Pa(){const t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function rp(t,e={},n=Pa()){if(t.completed)return{label:"Realizado",tone:"ok"};const i=e[t.type==="landings"?"landings":t.basis];if(t.type!=="calendar"&&(i===""||i==null))return{label:"Sin lectura actual",tone:"muted"};const s=t.type==="calendar"?(Date.parse(t.due)-Date.parse(n))/864e5:Number(t.due)-Number(i);return Number.isFinite(s)?s<=0?{label:"Vencido",tone:"danger"}:s<=Number(t.warning??10)?{label:"Próximo",tone:"warn"}:{label:"OK",tone:"ok"}:{label:"Sin datos",tone:"muted"}}function SM(t,e,n){const i={...t,lastService:e};if(Number(t.interval)>0){if(t.type==="calendar"){const s=new Date(`${e}T00:00:00Z`);s.setUTCDate(s.getUTCDate()+Number(t.interval)),i.due=s.toISOString().slice(0,10)}else i.due=Number(n)+Number(t.interval);i.completed=!1}else i.completed=!0;return i}const mo=(t,e)=>{const n=t.__vccOpts||t;for(const[i,s]of e)n[i]=s;return n},bM={id:"mantenimiento",class:"panel maintenance-view"},MM={class:"maintenance-heading"},yM=["disabled"],TM={key:0},EM={key:1},AM={key:2},wM={key:3},CM={class:"maintenance-filter"},RM=["value"],PM=["disabled"],DM=["disabled"],IM=["disabled"],LM=["disabled"],UM={key:1,class:"panel-sub"},NM={role:"status",class:"panel-sub"},FM=["disabled"],OM={class:"maintenance-fields"},BM=["disabled"],kM=["value"],VM={key:0},HM=["type","step"],zM=["min","step"],GM=["step"],WM=["max"],XM={class:"maintenance-actions"},qM={class:"maintenance-fields"},YM=["max"],KM={key:0},$M=["step"],ZM={class:"maintenance-actions"},JM=["disabled"],QM={class:"maintenance-table-wrap"},jM={class:"maintenance-table"},ey=["onClick"],ty={key:0},ny={class:"maintenance-actions"},iy=["disabled","onClick"],sy=["disabled","onClick"],ry=["disabled","onClick"],ay={key:0},oy={__name:"MaintenanceView",props:{aircrafts:{type:Array,required:!0},selectedId:String,canEdit:Boolean,cloudStatus:{type:String,default:"Conectando"},cloudError:Boolean,cloudErrorMessage:String},emits:["save"],setup(t,{emit:e}){const n=t,i=e,s=fi(""),r=fi(null),a=fi(null),l=fi(""),c=fi({}),o={calendar:"Calendario",hours:"Horas",landings:"Aterrizajes"},d=Xn(()=>n.aircrafts.find(E=>E.id===s.value));dr(()=>{var E;return(E=d.value)==null?void 0:E.maintenanceCounters},E=>{c.value={engine:"",flight:"",landings:"",...E}},{immediate:!0,deep:!0});const f=Xn(()=>n.aircrafts.filter(E=>!s.value||E.id===s.value).flatMap(E=>(E.maintenance||[]).map(y=>({aircraft:E,item:y})))),h=E=>E.type==="calendar"?"fecha":E.type==="landings"?"aterrizajes":"h",m=E=>rp(E.item,E.aircraft.maintenanceCounters);function x(E,y,A=E.maintenanceCounters||{}){n.canEdit&&(i("save",{aircraftId:E.id,items:y,counters:{...A}}),l.value="Cambios registrados. Consulta el estado de Firebase en esta pestaña.")}function p(E){var y;a.value=null,r.value=E?{...E.item,aircraftId:E.aircraft.id}:{aircraftId:s.value||n.selectedId||((y=n.aircrafts[0])==null?void 0:y.id),name:"",type:"calendar",component:"",basis:"engine",due:"",interval:"",warning:10,lastService:""}}function g(){if(!n.canEdit||!r.value.name.trim())return;const{aircraftId:E,...y}=r.value,A=n.aircrafts.find(I=>I.id===E);if(!A)return;const b=[...A.maintenance||[]],C=b.findIndex(I=>I.id===y.id);y.id||(y.id=crypto.randomUUID()),y.completed=!1,C<0?b.push(y):b[C]=y,x(A,b),r.value=null}function _(){x(d.value,d.value.maintenance||[],c.value)}function M(E){var y,A;!n.canEdit||!window.confirm(`¿Eliminar el mantenimiento «${E.item.name}» de ${E.aircraft.code}?`)||(x(E.aircraft,E.aircraft.maintenance.filter(b=>b.id!==E.item.id)),((y=r.value)==null?void 0:y.id)===E.item.id&&(r.value=null),((A=a.value)==null?void 0:A.item.id)===E.item.id&&(a.value=null))}function D(E){var y;r.value=null,a.value={...E,date:Pa(),reading:((y=E.aircraft.maintenanceCounters)==null?void 0:y[E.item.type==="landings"?"landings":E.item.basis])??""}}function S(){var I;if(!n.canEdit)return;const{aircraft:E,item:y,date:A,reading:b}=a.value,C=n.aircrafts.find(U=>U.id===E.id);if(!((I=C==null?void 0:C.maintenance)!=null&&I.some(U=>U.id===y.id))){a.value=null;return}x(C,C.maintenance.map(U=>U.id===y.id?SM(U,A,b):U)),a.value=null}return(E,y)=>(re(),ue("section",bM,[u("div",MM,[y[19]||(y[19]=u("div",null,[u("h2",null,"Mantenimiento"),u("p",{class:"panel-sub"},"Programa inspecciones y controla los vencimientos de tus aeronaves.")],-1)),u("button",{class:"table-btn",disabled:!t.canEdit||!t.aircrafts.length,onClick:y[0]||(y[0]=A=>p())},"+ Añadir mantenimiento",8,yM)]),u("div",{class:ht(["maintenance-sync",{"has-error":t.cloudError}]),role:"status","aria-live":"polite"},[u("strong",null,"Firebase · "+G(t.cloudStatus),1),t.cloudError?(re(),ue("span",TM,"No se pudo confirmar la sincronización. "+G(t.cloudErrorMessage),1)):t.cloudStatus==="Guardando"?(re(),ue("span",EM,"Guardando los cambios en Firebase…")):t.cloudStatus==="Guardado"||t.cloudStatus==="Sincronizado"?(re(),ue("span",AM,"Datos sincronizados con Firebase.")):(re(),ue("span",wM,"El estado de conexión se actualiza automáticamente."))],2),u("label",CM,[y[21]||(y[21]=ve("Aeronave ",-1)),Pe(u("select",{"onUpdate:modelValue":y[1]||(y[1]=A=>s.value=A)},[y[20]||(y[20]=u("option",{value:""},"Todas las aeronaves",-1)),(re(!0),ue(tt,null,vt(t.aircrafts,A=>(re(),ue("option",{key:A.id,value:A.id},G(A.code)+" — "+G(A.name),9,RM))),128))],512),[[Qi,s.value]])]),d.value?(re(),ue("form",{key:0,class:"maintenance-counters",onSubmit:ct(_,["prevent"])},[u("label",null,[y[22]||(y[22]=ve("Horas de motor actuales",-1)),Pe(u("input",{"onUpdate:modelValue":y[2]||(y[2]=A=>c.value.engine=A),type:"number",min:"0",step:"0.1",disabled:!t.canEdit},null,8,PM),[[Ve,c.value.engine,void 0,{number:!0}]])]),u("label",null,[y[23]||(y[23]=ve("Horas de vuelo actuales",-1)),Pe(u("input",{"onUpdate:modelValue":y[3]||(y[3]=A=>c.value.flight=A),type:"number",min:"0",step:"0.1",disabled:!t.canEdit},null,8,DM),[[Ve,c.value.flight,void 0,{number:!0}]])]),u("label",null,[y[24]||(y[24]=ve("Aterrizajes actuales",-1)),Pe(u("input",{"onUpdate:modelValue":y[4]||(y[4]=A=>c.value.landings=A),type:"number",min:"0",step:"1",disabled:!t.canEdit},null,8,IM),[[Ve,c.value.landings,void 0,{number:!0}]])]),u("button",{class:"table-btn",disabled:!t.canEdit},"Guardar lecturas",8,LM)],32)):je("",!0),t.canEdit?je("",!0):(re(),ue("p",UM,"Solo lectura. Los editores pueden gestionar mantenimientos.")),u("p",NM,G(l.value),1),r.value?(re(),ue("form",{key:2,class:"maintenance-form",onSubmit:ct(g,["prevent"])},[u("h3",null,G(r.value.id?"Editar mantenimiento":"Nuevo mantenimiento"),1),u("fieldset",{disabled:!t.canEdit},[u("div",OM,[u("label",null,[y[25]||(y[25]=ve("Aeronave *",-1)),Pe(u("select",{"onUpdate:modelValue":y[5]||(y[5]=A=>r.value.aircraftId=A),required:"",disabled:!!r.value.id},[(re(!0),ue(tt,null,vt(t.aircrafts,A=>(re(),ue("option",{key:A.id,value:A.id},G(A.code),9,kM))),128))],8,BM),[[Qi,r.value.aircraftId]])]),u("label",null,[y[26]||(y[26]=ve("Nombre *",-1)),Pe(u("input",{"onUpdate:modelValue":y[6]||(y[6]=A=>r.value.name=A),required:"",maxlength:"160",placeholder:"Ej. Cambio de aceite y filtro de 50 h"},null,512),[[Ve,r.value.name,void 0,{trim:!0}]])]),u("label",null,[y[28]||(y[28]=ve("Tipo *",-1)),Pe(u("select",{"onUpdate:modelValue":y[7]||(y[7]=A=>r.value.type=A),onChange:y[8]||(y[8]=A=>{r.value.due="",r.value.interval="",r.value.warning=10})},[...y[27]||(y[27]=[u("option",{value:"calendar"},"Calendario (por fecha)",-1),u("option",{value:"hours"},"Horas",-1),u("option",{value:"landings"},"Aterrizajes",-1)])],544),[[Qi,r.value.type]])]),u("label",null,[y[29]||(y[29]=ve("Componente (opcional)",-1)),Pe(u("input",{"onUpdate:modelValue":y[9]||(y[9]=A=>r.value.component=A),maxlength:"120",list:"maintenance-components",placeholder:"Célula / general"},null,512),[[Ve,r.value.component,void 0,{trim:!0}]]),y[30]||(y[30]=u("datalist",{id:"maintenance-components"},[u("option",null,"Célula / general"),u("option",null,"Motor izquierdo"),u("option",null,"Motor derecho"),u("option",null,"Hélice izquierda"),u("option",null,"Hélice derecha")],-1))]),r.value.type==="hours"?(re(),ue("label",VM,[y[32]||(y[32]=ve("Medido respecto a",-1)),Pe(u("select",{"onUpdate:modelValue":y[10]||(y[10]=A=>r.value.basis=A)},[...y[31]||(y[31]=[u("option",{value:"engine"},"Horas de motor",-1),u("option",{value:"flight"},"Horas de vuelo",-1)])],512),[[Qi,r.value.basis]])])):je("",!0),u("label",null,[ve("Vencimiento ("+G(h(r.value))+") *",1),Pe(u("input",{"onUpdate:modelValue":y[11]||(y[11]=A=>r.value.due=A),required:"",type:r.value.type==="calendar"?"date":"number",min:"0",step:r.value.type==="landings"?1:.1},null,8,HM),[[xh,r.value.due]])]),u("label",null,[ve("Repetir cada ("+G(r.value.type==="calendar"?"días":h(r.value))+", opcional)",1),Pe(u("input",{"onUpdate:modelValue":y[12]||(y[12]=A=>r.value.interval=A),type:"number",min:r.value.type==="hours"?.1:1,step:r.value.type==="hours"?.1:1},null,8,zM),[[Ve,r.value.interval,void 0,{number:!0}]])]),u("label",null,[ve("Avisar antes ("+G(r.value.type==="calendar"?"días":h(r.value))+")",1),Pe(u("input",{"onUpdate:modelValue":y[13]||(y[13]=A=>r.value.warning=A),required:"",type:"number",min:"0",step:r.value.type==="hours"?.1:1},null,8,GM),[[Ve,r.value.warning,void 0,{number:!0}]])]),u("label",null,[y[33]||(y[33]=ve("Último servicio",-1)),Pe(u("input",{"onUpdate:modelValue":y[14]||(y[14]=A=>r.value.lastService=A),type:"date",max:Da(Pa)()},null,8,WM),[[Ve,r.value.lastService]])])]),u("div",XM,[y[34]||(y[34]=u("button",{class:"table-btn",type:"submit"},"Guardar mantenimiento",-1)),u("button",{class:"table-btn",type:"button",onClick:y[15]||(y[15]=A=>r.value=null)},"Cancelar")])],8,FM)],32)):je("",!0),a.value?(re(),ue("form",{key:3,class:"maintenance-form",onSubmit:ct(S,["prevent"])},[u("h3",null,"Registrar servicio: "+G(a.value.item.name),1),u("div",qM,[u("label",null,[y[35]||(y[35]=ve("Fecha del servicio *",-1)),Pe(u("input",{"onUpdate:modelValue":y[16]||(y[16]=A=>a.value.date=A),type:"date",required:"",max:Da(Pa)()},null,8,YM),[[Ve,a.value.date]])]),a.value.item.type!=="calendar"?(re(),ue("label",KM,[ve("Lectura al realizar el servicio ("+G(h(a.value.item))+") *",1),Pe(u("input",{"onUpdate:modelValue":y[17]||(y[17]=A=>a.value.reading=A),type:"number",min:"0",step:a.value.item.type==="landings"?1:.1,required:""},null,8,$M),[[Ve,a.value.reading,void 0,{number:!0}]])])):je("",!0)]),y[36]||(y[36]=u("p",{class:"panel-sub"},"Si hay un intervalo, el próximo vencimiento se calcula desde este servicio.",-1)),u("div",ZM,[u("button",{class:"table-btn",disabled:!t.canEdit},"Confirmar servicio",8,JM),u("button",{type:"button",class:"table-btn",onClick:y[18]||(y[18]=A=>a.value=null)},"Cancelar")])],32)):je("",!0),u("div",QM,[u("table",jM,[y[38]||(y[38]=u("thead",null,[u("tr",null,[u("th",null,"Aeronave"),u("th",null,"Ítem / componente"),u("th",null,"Tipo"),u("th",null,"Vencimiento"),u("th",null,"Intervalo"),u("th",null,"Último servicio"),u("th",null,"Estado"),u("th",null,"Acciones")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(f.value,A=>(re(),ue("tr",{key:`${A.aircraft.id}-${A.item.id}`},[u("td",null,[u("button",{class:"table-btn",onClick:b=>s.value=A.aircraft.id},G(A.aircraft.code),9,ey)]),u("td",null,[u("strong",null,G(A.item.name),1),u("small",null,G(A.item.component||"Célula / general"),1)]),u("td",null,[ve(G(o[A.item.type]),1),A.item.type==="hours"?(re(),ue("small",ty,G(A.item.basis==="flight"?"Horas de vuelo":"Horas de motor"),1)):je("",!0)]),u("td",null,G(A.item.due)+" "+G(A.item.type==="calendar"?"":h(A.item)),1),u("td",null,G(A.item.interval?`${A.item.interval} ${A.item.type==="calendar"?"días":h(A.item)}`:"Sin repetición"),1),u("td",null,G(A.item.lastService||"—"),1),u("td",null,[u("span",{class:ht(["maintenance-status",m(A).tone])},G(m(A).label),3)]),u("td",null,[u("div",ny,[u("button",{class:"table-btn",disabled:!t.canEdit||A.item.completed,onClick:b=>D(A)},"Realizado",8,iy),u("button",{class:"table-btn",disabled:!t.canEdit,onClick:b=>p(A)},"Editar",8,sy),u("button",{class:"table-btn",disabled:!t.canEdit,onClick:b=>M(A)},"Eliminar",8,ry)])])]))),128)),f.value.length?je("",!0):(re(),ue("tr",ay,[...y[37]||(y[37]=[u("td",{colspan:"8",class:"maintenance-empty"},"No hay mantenimientos registrados. Añade el primero para programar su seguimiento.",-1)])]))])])])]))}},ly=mo(oy,[["__scopeId","data-v-b77ade6a"]]);function fl(t,e,n=!1){const i=Kd(t),s=Kd(e);if(i===null||s===null)return"";const r=s-i;return r<0&&!n?"":Number((r<0?r+24:r).toFixed(2)).toString()}function Kd(t){const e=String(t??"").trim();if(!e)return null;const n=e.match(/^(\d+):([0-5]\d)$/),i=n?Number(n[1])+Number(n[2])/60:Number(e);return Number.isFinite(i)&&i>=0?i:null}const cy={id:"vuelos",class:"panel flights-view"},uy={class:"flight-section"},dy=["disabled"],fy=["value"],hy={class:"flight-section"},py={class:"flight-section"},my={class:"flight-role"},gy={key:0},_y=["required"],vy={class:"flight-fields"},xy={class:"flight-section"},Sy={class:"flight-fields"},by={class:"flight-section"},My={class:"flight-fields"},yy={class:"flight-section flight-logbook"},Ty={class:"flight-fields"},Ey=["value"],Ay=["value"],wy={class:"flight-section"},Cy={key:0,class:"flight-message",role:"status"},Ry={key:1,class:"flight-note"},Py={class:"flight-actions"},Dy=["disabled"],Iy={class:"saved-flights"},Ly={class:"flight-table-wrap"},Uy={class:"flight-table"},Ny={key:0},Fy={__name:"FlightsView",props:{aircrafts:{type:Array,required:!0},selectedId:String,canEdit:Boolean},emits:["save"],setup(t,{emit:e}){const n=t,i=e,s=fi(""),r=()=>{var x;return{aircraftId:n.selectedId||((x=n.aircrafts[0])==null?void 0:x.id)||"",date:f(),role:"pic",pic:"",secondCrew:"",secondCrewRole:"",departure:"",arrival:"",engineStart:"",engineStop:"",takeoff:"",landing:"",engineStartMeter:"",engineEndMeter:"",flightStartMeter:"",flightEndMeter:"",nature:"",passengers:""}},a=Dr(r()),l=Xn(()=>n.aircrafts.flatMap(x=>(x.flights||[]).map(p=>({...p,aircraftCode:x.code}))).sort((x,p)=>p.date.localeCompare(x.date))),c=(x,p)=>fl(x,p),o=Xn(()=>a.engineStartMeter||a.engineEndMeter?c(a.engineStartMeter,a.engineEndMeter):fl(a.engineStart,a.engineStop,!0)),d=Xn(()=>a.flightStartMeter||a.flightEndMeter?c(a.flightStartMeter,a.flightEndMeter):fl(a.takeoff,a.landing,!0));dr(()=>n.selectedId,x=>{x&&!a.aircraftId&&(a.aircraftId=x)});function f(){const x=new Date;return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`}function h(){Object.assign(a,r()),s.value=""}function m(){if(!n.canEdit)return;const x=n.aircrafts.find(g=>g.id===a.aircraftId);if(!x)return;const p={...a,id:crypto.randomUUID(),departure:a.departure.toUpperCase(),arrival:a.arrival.toUpperCase(),engineTime:o.value,flightTime:d.value};i("save",{aircraftId:x.id,flights:[...x.flights||[],p]}),h(),s.value="Vuelo registrado correctamente."}return(x,p)=>(re(),ue("section",cy,[u("div",{class:"flights-heading"},[p[20]||(p[20]=u("h2",null,[u("span",{"aria-hidden":"true"},"⊕"),ve(" Registrar un vuelo")],-1)),u("button",{class:"table-btn",type:"button",onClick:h},"× Cancelar")]),u("form",{class:"flight-form",onSubmit:ct(m,["prevent"])},[p[77]||(p[77]=u("section",{class:"flight-section"},[u("h3",null,[u("span",{"aria-hidden":"true"},"⌖"),ve(" Ruta GPS "),u("small",null,"(opcional)")]),u("p",null,"Sube un archivo GPX, KML o CSV como referencia para este registro."),u("input",{type:"file",accept:".gpx,.kml,.csv"})],-1)),u("section",uy,[p[22]||(p[22]=u("h3",null,[u("span",{"aria-hidden":"true"},"✈"),ve(" Avión")],-1)),u("label",null,[p[21]||(p[21]=ve("Avión ",-1)),Pe(u("select",{"onUpdate:modelValue":p[0]||(p[0]=g=>a.aircraftId=g),required:"",disabled:!t.aircrafts.length},[(re(!0),ue(tt,null,vt(t.aircrafts,g=>(re(),ue("option",{key:g.id,value:g.id},G(g.code)+" — "+G(g.name),9,fy))),128))],8,dy),[[Qi,a.aircraftId]])])]),u("section",hy,[u("label",null,[p[23]||(p[23]=ve("Fecha ",-1)),p[24]||(p[24]=u("span",{class:"required"},"*",-1)),Pe(u("input",{"onUpdate:modelValue":p[1]||(p[1]=g=>a.date=g),type:"date",required:""},null,512),[[Ve,a.date]])])]),u("section",py,[p[38]||(p[38]=u("h3",null,[u("span",{"aria-hidden":"true"},"♧"),ve(" Tripulación y rol")],-1)),u("fieldset",my,[p[31]||(p[31]=u("legend",null,"Mi papel en este vuelo",-1)),u("label",null,[Pe(u("input",{"onUpdate:modelValue":p[2]||(p[2]=g=>a.role=g),type:"radio",value:"pic"},null,512),[[ya,a.role]]),p[25]||(p[25]=ve()),p[26]||(p[26]=u("strong",null,"PIC",-1)),p[27]||(p[27]=ve(" — Piloto al mando",-1))]),u("label",null,[Pe(u("input",{"onUpdate:modelValue":p[3]||(p[3]=g=>a.role=g),type:"radio",value:"dual"},null,512),[[ya,a.role]]),p[28]||(p[28]=ve()),p[29]||(p[29]=u("strong",null,"Estudiante dual",-1))]),u("label",null,[Pe(u("input",{"onUpdate:modelValue":p[4]||(p[4]=g=>a.role=g),type:"radio",value:"none"},null,512),[[ya,a.role]]),p[30]||(p[30]=ve(" No estoy registrando nada en mi libro de registro de piloto.",-1))])]),a.role!=="none"?(re(),ue("label",gy,[p[32]||(p[32]=ve("PIC / Comandante ",-1)),p[33]||(p[33]=u("span",{class:"required"},"*",-1)),Pe(u("input",{"onUpdate:modelValue":p[5]||(p[5]=g=>a.pic=g),required:a.role!=="none",maxlength:"120",placeholder:"Nombre del piloto al mando"},null,8,_y),[[Ve,a.pic,void 0,{trim:!0}]])])):je("",!0),u("div",vy,[u("label",null,[p[34]||(p[34]=ve("Segundo tripulante ",-1)),p[35]||(p[35]=u("small",null,"(opcional)",-1)),Pe(u("input",{"onUpdate:modelValue":p[6]||(p[6]=g=>a.secondCrew=g),maxlength:"120",placeholder:"p. ej. M. Dupont"},null,512),[[Ve,a.secondCrew,void 0,{trim:!0}]])]),u("label",null,[p[37]||(p[37]=ve("Rol ",-1)),Pe(u("select",{"onUpdate:modelValue":p[7]||(p[7]=g=>a.secondCrewRole=g)},[...p[36]||(p[36]=[sg('<option value="" data-v-0a387bf3>Seleccionar...</option><option value="PIC" data-v-0a387bf3>PIC — Piloto al mando</option><option value="SIC" data-v-0a387bf3>SIC — Segundo al mando</option><option value="Instructor" data-v-0a387bf3>Instructor</option><option value="Estudiante" data-v-0a387bf3>Estudiante</option><option value="Observador" data-v-0a387bf3>Observador</option>',6)])],512),[[Qi,a.secondCrewRole]])])])]),u("section",xy,[p[47]||(p[47]=u("h3",null,[u("span",{"aria-hidden":"true"},"⌖"),ve(" Ruta")],-1)),u("div",Sy,[u("label",null,[p[39]||(p[39]=ve("Salida ",-1)),p[40]||(p[40]=u("small",null,"(OACI)",-1)),p[41]||(p[41]=ve()),p[42]||(p[42]=u("span",{class:"required"},"*",-1)),Pe(u("input",{"onUpdate:modelValue":p[8]||(p[8]=g=>a.departure=g),required:"",maxlength:"4",placeholder:"Ej. EBOS"},null,512),[[Ve,a.departure,void 0,{trim:!0}]])]),u("label",null,[p[43]||(p[43]=ve("Llegada ",-1)),p[44]||(p[44]=u("small",null,"(OACI)",-1)),p[45]||(p[45]=ve()),p[46]||(p[46]=u("span",{class:"required"},"*",-1)),Pe(u("input",{"onUpdate:modelValue":p[9]||(p[9]=g=>a.arrival=g),required:"",maxlength:"4",placeholder:"Ej. EBBR"},null,512),[[Ve,a.arrival,void 0,{trim:!0}]])])])]),u("section",by,[p[52]||(p[52]=u("h3",null,[u("span",{"aria-hidden":"true"},"◷"),ve(" Horarios "),u("small",null,"(UTC, opcional)")],-1)),p[53]||(p[53]=u("p",{class:"flight-note"},"La salida y la llegada corresponden al arranque y la parada del motor. El despegue y el aterrizaje corresponden al segmento de vuelo.",-1)),u("div",My,[u("label",null,[p[48]||(p[48]=ve("Salida ",-1)),Pe(u("input",{"onUpdate:modelValue":p[10]||(p[10]=g=>a.engineStart=g),type:"time"},null,512),[[Ve,a.engineStart]])]),u("label",null,[p[49]||(p[49]=ve("Llegada ",-1)),Pe(u("input",{"onUpdate:modelValue":p[11]||(p[11]=g=>a.engineStop=g),type:"time"},null,512),[[Ve,a.engineStop]])]),u("label",null,[p[50]||(p[50]=ve("Despegue ",-1)),Pe(u("input",{"onUpdate:modelValue":p[12]||(p[12]=g=>a.takeoff=g),type:"time"},null,512),[[Ve,a.takeoff]])]),u("label",null,[p[51]||(p[51]=ve("Tiempo de aterrizaje ",-1)),Pe(u("input",{"onUpdate:modelValue":p[13]||(p[13]=g=>a.landing=g),type:"time"},null,512),[[Ve,a.landing]])])])]),u("section",yy,[p[69]||(p[69]=u("h3",null,[u("span",{"aria-hidden":"true"},"▤"),ve(" Libro de registro de la aeronave "),u("small",null,"(contadores, fotos, combustible)")],-1)),p[70]||(p[70]=u("h4",null,"◉ Contadores",-1)),p[71]||(p[71]=u("p",null,"Tanto la notación de horas decimales (1.5) como la notación de dos puntos H:MM (1:30) funcionan.",-1)),u("div",Ty,[u("label",null,[p[54]||(p[54]=ve("Arranque del contador del motor ",-1)),p[55]||(p[55]=u("small",null,"(h, opcional)",-1)),Pe(u("input",{"onUpdate:modelValue":p[14]||(p[14]=g=>a.engineStartMeter=g),inputmode:"decimal",placeholder:"p. ej. 784.3"},null,512),[[Ve,a.engineStartMeter]])]),u("label",null,[p[56]||(p[56]=ve("Fin del contador del motor ",-1)),p[57]||(p[57]=u("small",null,"(h, opcional)",-1)),Pe(u("input",{"onUpdate:modelValue":p[15]||(p[15]=g=>a.engineEndMeter=g),inputmode:"decimal"},null,512),[[Ve,a.engineEndMeter]])]),u("label",null,[p[58]||(p[58]=ve("Tiempo de funcionamiento del motor ",-1)),p[59]||(p[59]=u("small",null,"(h, calculado automáticamente)",-1)),u("input",{value:o.value,readonly:""},null,8,Ey),p[60]||(p[60]=u("small",null,"Calculado a partir de los contadores de motor o los horarios de salida/llegada.",-1))]),p[68]||(p[68]=u("span",{"aria-hidden":"true"},null,-1)),u("label",null,[p[61]||(p[61]=ve("Inicio del contador de vuelos ",-1)),p[62]||(p[62]=u("small",null,"(h)",-1)),Pe(u("input",{"onUpdate:modelValue":p[16]||(p[16]=g=>a.flightStartMeter=g),inputmode:"decimal"},null,512),[[Ve,a.flightStartMeter]])]),u("label",null,[p[63]||(p[63]=ve("Extremo del contador de vuelos ",-1)),p[64]||(p[64]=u("small",null,"(h)",-1)),Pe(u("input",{"onUpdate:modelValue":p[17]||(p[17]=g=>a.flightEndMeter=g),inputmode:"decimal"},null,512),[[Ve,a.flightEndMeter]])]),u("label",null,[p[65]||(p[65]=ve("Tiempo de vuelo ",-1)),p[66]||(p[66]=u("small",null,"(h, calculado automáticamente)",-1)),u("input",{value:d.value,readonly:""},null,8,Ay),p[67]||(p[67]=u("small",null,"Calculado a partir de los contadores de vuelo o los tiempos de despegue/aterrizaje.",-1))])])]),u("section",wy,[p[76]||(p[76]=u("h3",null,[u("span",{"aria-hidden":"true"},"◇"),ve(" Naturaleza y pasajeros")],-1)),u("label",null,[p[72]||(p[72]=ve("Naturaleza del vuelo ",-1)),p[73]||(p[73]=u("small",null,"(opcional)",-1)),Pe(u("input",{"onUpdate:modelValue":p[18]||(p[18]=g=>a.nature=g),maxlength:"160",placeholder:"p. ej. Navegación"},null,512),[[Ve,a.nature,void 0,{trim:!0}]])]),u("label",null,[p[74]||(p[74]=ve("Pasajeros ",-1)),p[75]||(p[75]=u("small",null,"(opcional)",-1)),Pe(u("textarea",{"onUpdate:modelValue":p[19]||(p[19]=g=>a.passengers=g),rows:"2",maxlength:"500",placeholder:"Nombre de los pasajeros"},null,512),[[Ve,a.passengers,void 0,{trim:!0}]])])]),s.value?(re(),ue("p",Cy,G(s.value),1)):je("",!0),t.canEdit?je("",!0):(re(),ue("p",Ry,"Solo los editores pueden registrar vuelos.")),u("div",Py,[u("button",{class:"table-btn",type:"submit",disabled:!t.canEdit||!t.aircrafts.length},"Guardar vuelo",8,Dy),u("button",{class:"table-btn",type:"button",onClick:h},"Cancelar")])],32),u("section",Iy,[p[80]||(p[80]=u("h3",null,"Vuelos registrados",-1)),u("div",Ly,[u("table",Uy,[p[79]||(p[79]=u("thead",null,[u("tr",null,[u("th",null,"Fecha"),u("th",null,"Aeronave"),u("th",null,"Ruta"),u("th",null,"PIC"),u("th",null,"Tiempo de vuelo")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(l.value,g=>(re(),ue("tr",{key:g.id},[u("td",null,G(g.date),1),u("td",null,G(g.aircraftCode),1),u("td",null,G(g.departure)+" → "+G(g.arrival),1),u("td",null,G(g.pic||"—"),1),u("td",null,G(g.flightTime||"—"),1)]))),128)),l.value.length?je("",!0):(re(),ue("tr",Ny,[...p[78]||(p[78]=[u("td",{colspan:"5",class:"flight-empty"},"Aún no hay vuelos registrados.",-1)])]))])])])])]))}},Oy=mo(Fy,[["__scopeId","data-v-0a387bf3"]]),By={id:"detalle-aeronave",class:"aircraft-detail"},ky={class:"detail-page-heading"},Vy={class:"detail-grid"},Hy={class:"detail-section"},zy={class:"detail-title"},Gy={class:"detail-count"},Wy={class:"detail-actions"},Xy=["disabled"],qy=["disabled","onClick"],Yy={key:1,class:"detail-empty"},Ky={class:"detail-section"},$y={class:"expiry-badge"},Zy={key:0,class:"detail-empty"},Jy={class:"detail-section"},Qy={class:"detail-title"},jy={class:"detail-form-grid"},e1={class:"detail-actions"},t1=["disabled"],n1={class:"pending-badge"},i1={key:1,class:"detail-empty"},s1={class:"detail-section"},r1={class:"detail-title"},a1={class:"detail-actions"},o1={key:0,class:"detail-empty"},l1={class:"detail-section"},c1={key:0,class:"expiry-badge"},u1={key:1,class:"detail-empty detail-message"},d1={id:"rutas-gps",class:"detail-section gps-section"},f1={class:"gps-placeholder"},h1={class:"detail-grid detail-lower-grid"},p1={class:"detail-section detail-wide"},m1={key:0,class:"detail-components"},g1={key:0},_1={key:0},v1={key:1},x1={key:1,class:"detail-empty detail-message"},S1={class:"detail-section"},b1={class:"fuel-summary"},M1={__name:"AircraftDetailView",props:{aircraft:{type:Object,required:!0},canEdit:Boolean},emits:["back","open-flights","save-details"],setup(t,{emit:e}){const n=t,i=e,s=fi(!1),r=fi(!1),a=fi(""),l=Dr({date:h(),start:"13:00",end:"15:00",pilot:""}),c=Xn(()=>(n.aircraft.knownIssues||[]).filter(_=>!_.resolved)),o=Xn(()=>n.aircraft.reservations||[]),d=Xn(()=>[...n.aircraft.flights||[]].sort((_,M)=>M.date.localeCompare(_.date)).slice(0,3)),f=Xn(()=>(n.aircraft.maintenance||[]).filter(_=>!_.completed).slice(0,3));function h(){const _=new Date;return`${_.getFullYear()}-${String(_.getMonth()+1).padStart(2,"0")}-${String(_.getDate()).padStart(2,"0")}`}function m(){if(!n.canEdit||!a.value)return;const _=[...n.aircraft.knownIssues||[],{id:crypto.randomUUID(),description:a.value,date:h(),resolved:!1}];i("save-details",{aircraftId:n.aircraft.id,knownIssues:_}),a.value="",s.value=!1}function x(_){if(!n.canEdit)return;const M=(n.aircraft.knownIssues||[]).map(D=>D.id===_.id?{...D,resolved:!0}:D);i("save-details",{aircraftId:n.aircraft.id,knownIssues:M})}function p(){if(!n.canEdit||!l.pilot.trim()||l.end<=l.start)return;const _={...l,id:crypto.randomUUID(),status:"Pendiente"};i("save-details",{aircraftId:n.aircraft.id,reservations:[...o.value,_]}),l.date=h(),l.start="13:00",l.end="15:00",l.pilot="",r.value=!1}function g(){var _;(_=document.getElementById("rutas-gps"))==null||_.scrollIntoView({behavior:"smooth",block:"start"})}return(_,M)=>{var D;return re(),ue("section",By,[u("div",ky,[u("div",null,[M[13]||(M[13]=u("p",{class:"panel-sub"},"Ficha de aeronave",-1)),u("h2",null,[ve(G(t.aircraft.code)+" ",1),u("span",null,"— "+G(t.aircraft.name),1)])]),u("button",{class:"table-btn",type:"button",onClick:M[0]||(M[0]=S=>i("back"))},"← Aeronaves")]),u("div",Vy,[u("section",Hy,[u("div",zy,[M[14]||(M[14]=u("h3",null,[u("span",{class:"detail-icon danger"},"♟"),ve(" Puntos conocidos activos")],-1)),u("span",Gy,G(c.value.length),1),u("button",{class:"table-btn primary-btn",type:"button",onClick:M[1]||(M[1]=S=>s.value=!s.value)},"＋ Informar de un problema")]),s.value?(re(),ue("form",{key:0,class:"detail-inline-form",onSubmit:ct(m,["prevent"])},[u("label",null,[M[15]||(M[15]=ve("Descripción del problema ",-1)),Pe(u("input",{"onUpdate:modelValue":M[2]||(M[2]=S=>a.value=S),required:"",maxlength:"240",placeholder:"Describe el problema"},null,512),[[Ve,a.value,void 0,{trim:!0}]])]),u("div",Wy,[u("button",{class:"table-btn primary-btn",disabled:!t.canEdit},"Guardar problema",8,Xy),u("button",{class:"table-btn",type:"button",onClick:M[3]||(M[3]=S=>s.value=!1)},"Cancelar")])],32)):je("",!0),(re(!0),ue(tt,null,vt(c.value,S=>(re(),ue("div",{key:S.id,class:"detail-list-row"},[u("strong",null,G(S.description),1),u("time",null,G(S.date),1),u("button",{class:"table-btn",type:"button",disabled:!t.canEdit,onClick:E=>x(S)},"Resolver",8,qy)]))),128)),!c.value.length&&!s.value?(re(),ue("p",Yy,"No hay puntos conocidos activos.")):je("",!0)]),u("section",Ky,[M[16]||(M[16]=u("h3",null,[u("span",{class:"detail-icon"},"♧"),ve(" Certificados")],-1)),(re(!0),ue(tt,null,vt(t.aircraft.certificates||[],S=>(re(),ue("div",{key:S.id,class:"certificate-row"},[u("span",$y,"ⓘ "+G(S.name)+" vence el "+G(S.expiresAt),1)]))),128)),(t.aircraft.certificates||[]).length?je("",!0):(re(),ue("p",Zy,"No se han registrado certificados."))]),M[24]||(M[24]=u("section",{class:"detail-section"},[u("h3",null,[u("span",{class:"detail-icon"},"▦"),ve(" Masa y equilibrio")]),u("p",{class:"detail-empty detail-message"},"La envolvente W&B aún no está configurada.")],-1)),u("section",Jy,[u("div",Qy,[M[17]||(M[17]=u("h3",null,[u("span",{class:"detail-icon purple"},"▦"),ve(" Reservas")],-1)),u("button",{class:"table-btn primary-btn",type:"button",onClick:M[4]||(M[4]=S=>r.value=!r.value)},"＋ Nueva reserva")]),r.value?(re(),ue("form",{key:0,class:"detail-inline-form",onSubmit:ct(p,["prevent"])},[u("div",jy,[u("label",null,[M[18]||(M[18]=ve("Fecha",-1)),Pe(u("input",{"onUpdate:modelValue":M[5]||(M[5]=S=>l.date=S),type:"date",required:""},null,512),[[Ve,l.date]])]),u("label",null,[M[19]||(M[19]=ve("Desde",-1)),Pe(u("input",{"onUpdate:modelValue":M[6]||(M[6]=S=>l.start=S),type:"time",required:""},null,512),[[Ve,l.start]])]),u("label",null,[M[20]||(M[20]=ve("Hasta",-1)),Pe(u("input",{"onUpdate:modelValue":M[7]||(M[7]=S=>l.end=S),type:"time",required:""},null,512),[[Ve,l.end]])]),u("label",null,[M[21]||(M[21]=ve("Piloto",-1)),Pe(u("input",{"onUpdate:modelValue":M[8]||(M[8]=S=>l.pilot=S),required:"",maxlength:"120"},null,512),[[Ve,l.pilot,void 0,{trim:!0}]])])]),u("div",e1,[u("button",{class:"table-btn primary-btn",disabled:!t.canEdit},"Guardar reserva",8,t1),u("button",{class:"table-btn",type:"button",onClick:M[9]||(M[9]=S=>r.value=!1)},"Cancelar")])],32)):je("",!0),(re(!0),ue(tt,null,vt(o.value,S=>(re(),ue("div",{key:S.id,class:"detail-list-row reservation-row"},[u("span",n1,G(S.status||"Pendiente"),1),u("time",null,G(S.date)+" "+G(S.start),1),u("span",null,G(S.end),1),u("span",null,G(S.pilot),1)]))),128)),!o.value.length&&!r.value?(re(),ue("p",i1,"No hay reservas registradas.")):je("",!0)]),u("section",s1,[u("div",r1,[M[22]||(M[22]=u("h3",null,[u("span",{class:"detail-icon blue"},"▤"),ve(" Vuelos recientes")],-1)),u("div",a1,[u("button",{class:"table-btn primary-btn",type:"button",onClick:M[10]||(M[10]=S=>i("open-flights"))},"＋ Registrar un vuelo"),u("button",{class:"table-btn",type:"button",onClick:M[11]||(M[11]=S=>i("open-flights"))},"⌖ Importar GPS"),u("button",{class:"table-btn",type:"button",onClick:g},"▥ Pistas")])]),(re(!0),ue(tt,null,vt(d.value,S=>(re(),ue("div",{key:S.id,class:"recent-flight-row"},[u("time",null,G(S.date),1),u("strong",null,G(S.departure)+" → "+G(S.arrival),1),u("span",null,G(S.flightTime?`${S.flightTime} h`:"—"),1)]))),128)),d.value.length?je("",!0):(re(),ue("p",o1,"Aún no se han registrado vuelos."))]),u("section",l1,[M[23]||(M[23]=u("h3",null,[u("span",{class:"detail-icon orange"},"⚒"),ve(" Mantenimiento")],-1)),f.value.length?(re(),ue("p",c1,"◷ "+G(f.value.length)+" próximamente",1)):je("",!0),(re(!0),ue(tt,null,vt(f.value,S=>(re(),ue("div",{key:S.id,class:"maintenance-row"},[u("strong",null,G(S.name),1),u("span",null,G(Da(rp)(S,t.aircraft.maintenanceCounters).label),1)]))),128)),f.value.length?je("",!0):(re(),ue("p",u1,"No hay mantenimientos próximos registrados."))])]),u("section",d1,[M[26]||(M[26]=u("h3",null,[u("span",{class:"detail-icon teal"},"▱"),ve(" Rutas GPS")],-1)),u("div",f1,[M[25]||(M[25]=u("p",null,"No hay rutas GPS para mostrar.",-1)),u("button",{class:"table-btn",type:"button",onClick:M[12]||(M[12]=S=>i("open-flights"))},"Importar una ruta desde Vuelos")])]),u("div",h1,[M[32]||(M[32]=u("section",{class:"detail-section"},[u("h3",null,[u("span",{class:"detail-icon danger"},"♡"),ve(" Aeronavegabilidad")]),u("p",{class:"detail-empty detail-message"},"No se han configurado documentos de aeronavegabilidad.")],-1)),u("section",p1,[M[27]||(M[27]=u("h3",null,"Componentes",-1)),(D=t.aircraft.rows)!=null&&D.length?(re(),ue("div",m1,[(re(!0),ue(tt,null,vt(t.aircraft.rows,S=>(re(),ue("div",{key:`${S.component}-${S.series}`,class:"detail-component-row"},[u("strong",null,[ve(G(S.component||"Componente sin nombre"),1),S.series?(re(),ue("small",g1," · "+G(S.series),1)):je("",!0)]),S.workshop?(re(),ue("span",_1,"Taller: "+G(S.workshop),1)):je("",!0),S.overhaul?(re(),ue("span",v1,"Overhaul: "+G(S.overhaul),1)):je("",!0)]))),128))])):(re(),ue("p",x1,"No hay componentes registrados para esta aeronave."))]),u("section",S1,[M[30]||(M[30]=u("div",{class:"detail-title"},[u("h3",null,[u("span",{class:"detail-icon orange"},"▣"),ve(" Registro de combustible")])],-1)),u("div",b1,[M[28]||(M[28]=u("span",null,"Combustible a bordo",-1)),u("strong",null,G(t.aircraft.fuelOnBoard||"Desconocido"),1),M[29]||(M[29]=u("small",null,"Anota el combustible restante al final de cada vuelo para verlo aquí.",-1))]),M[31]||(M[31]=u("p",{class:"detail-empty detail-message"},"Aún no se han registrado repostajes.",-1))]),M[33]||(M[33]=u("section",{class:"detail-section"},[u("h3",null,[u("span",{class:"detail-icon blue"},"▱"),ve(" Documentos")]),u("p",{class:"detail-empty detail-message"},"No hay documentos registrados para esta aeronave.")],-1))])])}}},y1=mo(M1,[["__scopeId","data-v-8c11d36c"]]);function $d(t=globalThis.localStorage){try{const e=t&&t.getItem?t.getItem("sr_aero_fleet_v1"):null;if(!e)return!1;const n=JSON.parse(e);return!!(n&&Array.isArray(n.aircrafts)&&n.aircrafts.length>0)}catch{return!1}}const T1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='9'/%3e%3cpath%20d='M12%208v8M8%2012h8'/%3e%3c/svg%3e",E1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%206%20A2%202%200%200%201%205%204%20H9%20L11%206%20H19%20A2%202%200%200%201%2021%208%20V10'%3e%3c/path%3e%3cpath%20d='M3%2010%20H21%20A1.5%201.5%200%200%201%2022.4%2012%20L19.5%2019%20A2%202%200%200%201%2017.7%2020%20H5%20A2%202%200%200%201%203%2018%20Z'%3e%3c/path%3e%3c/svg%3e",hl="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%202%20C11.3%202%2011%203.2%2011%204%20V9%20L3%2013%20V15%20L11%2013%20V18%20L8%2020%20V22%20L12%2021%20L16%2022%20V20%20L13%2018%20V13%20L21%2015%20V13%20L13%209%20V4%20C13%203.2%2012.7%202%2012%202Z'%3e%3c/path%3e%3c/svg%3e",Zd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M10.3%203.6%201.8%2018a2%202%200%200%200%201.7%203h17a2%202%200%200%200%201.7-3L13.7%203.6a2%202%200%200%200-3.4%200Z'/%3e%3cpath%20d='M12%209v4m0%204h.01'/%3e%3c/svg%3e",Jd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='5'%20width='18'%20height='16'%20rx='2'/%3e%3cpath%20d='M16%203v4M8%203v4M3%2010h18M8%2014h.01M12%2014h.01M16%2014h.01M8%2018h.01M12%2018h.01'/%3e%3c/svg%3e",A1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='m15%2018-6-6%206-6'/%3e%3c/svg%3e",Qd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M14.7%206.3a4%204%200%200%200-5-5L7%204l3%203-3%203-3-3-2.7%202.7a4%204%200%200%200%205%205L14%2022l3-3-7.7-7.7'/%3e%3c/svg%3e",jd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='3'%20width='7'%20height='9'%20rx='1'/%3e%3crect%20x='14'%20y='3'%20width='7'%20height='5'%20rx='1'/%3e%3crect%20x='14'%20y='12'%20width='7'%20height='9'%20rx='1'/%3e%3crect%20x='3'%20y='16'%20width='7'%20height='5'%20rx='1'/%3e%3c/svg%3e",ef="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cellipse%20cx='12'%20cy='5'%20rx='9'%20ry='3'/%3e%3cpath%20d='M3%205v7c0%201.7%204%203%209%203s9-1.3%209-3V5M3%2012v7c0%201.7%204%203%209%203s9-1.3%209-3v-7'/%3e%3c/svg%3e",w1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%2399b4d7'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%205v16M3%203h5a4%204%200%200%201%204%202%204%204%200%200%201%204-2h5v16h-5a4%204%200%200%200-4%202%204%204%200%200%200-4-2H3z'/%3e%3c/svg%3e",tf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%206h18M8%206V4h8v2m3%200-1%2015H6L5%206M10%2011v6m4-6v6'/%3e%3c/svg%3e",C1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%203v12m-5-5%205%205%205-5M5%2021h14'/%3e%3c/svg%3e",R1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%2020h9M16.5%203.5a2.1%202.1%200%200%201%203%203L8%2018l-4%201%201-4Z'/%3e%3c/svg%3e",P1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='m9%2018%206-6-6-6'/%3e%3c/svg%3e",nf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%2012a9%209%200%201%200%203-6.7L3%208'/%3e%3cpath%20d='M3%203v5h5M12%207v5l3%202'/%3e%3c/svg%3e",D1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M2%2012s3.5-7%2010-7%2010%207%2010%207-3.5%207-10%207-10-7-10-7z'/%3e%3ccircle%20cx='12'%20cy='12'%20r='3'/%3e%3c/svg%3e",I1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M15%203h4a2%202%200%200%201%202%202v14a2%202%200%200%201-2%202h-4M10%2017l5-5-5-5M15%2012H3'/%3e%3c/svg%3e",L1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M4%206h16'/%3e%3cpath%20d='M4%2012h16'/%3e%3cpath%20d='M4%2018h16'/%3e%3c/svg%3e",sf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%203%204%206v6c0%205%203%208%208%2010%205-2%208-5%208-10V6z'/%3e%3cpath%20d='m8%2012%203%203%205-6'/%3e%3c/svg%3e",U1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%2012a9%209%200%201%200%203-6.7'/%3e%3cpath%20d='M3%204v6h6'/%3e%3cpath%20d='M12%208v5l3%202'/%3e%3c/svg%3e",N1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M19%2021H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2h11l5%205v11a2%202%200%200%201-2%202Z'/%3e%3cpath%20d='M17%2021v-8H7v8M7%203v5h8'/%3e%3c/svg%3e",rf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='11'%20cy='11'%20r='7'/%3e%3cpath%20d='m20%2020-4-4'/%3e%3c/svg%3e",F1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='13'%20r='8'/%3e%3cpath%20d='M12%209v4l3%202M9%202h6'/%3e%3c/svg%3e",O1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M9%2021H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2h4M16%2017l5-5-5-5M21%2012H9'/%3e%3c/svg%3e",B1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M17%2018a5%205%200%200%200%200-10%207%207%200%200%200-13%203%204%204%200%200%200%201%208h5'/%3e%3cpath%20d='m8%2016%203%203-3%203m8-12-3-3%203-3'/%3e%3c/svg%3e",k1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='8'%20r='4'/%3e%3cpath%20d='M4%2021a8%208%200%200%201%2016%200'/%3e%3c/svg%3e",V1="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='5'%20width='18'%20height='16'%20rx='2'/%3e%3cpath%20d='M16%203v4M8%203v4M3%2010h18M12%2014v3m0%201h.01'/%3e%3c/svg%3e",ar="sr_aero_fleet_v1",ap="sr_aero_fleet_meta_v1",H1="dashboards",z1="main",op=20,G1=30,lp=G1*864e5,Kt=new Date;Kt.setHours(0,0,0,0);const cp="calidad@divmaaer.com",W1=[cp,"marlonchca3@gmail.com","marlonchca@hotmail.com","gato0247@gmail.com","jorgequintana3107@gmail.com","tatianamhl250197@gmail.com"],up={apiKey:"AIzaSyDRAZZ4VafNNIi3G9_USyARksFqgKYE5Fo",authDomain:"calidadddddd.firebaseapp.com",projectId:"calidadddddd",storageBucket:"calidadddddd.firebasestorage.app",messagingSenderId:"532433890487",appId:"1:532433890487:web:d7011a757f953c03363132",measurementId:"G-60JGPFZ5TL"},dp=[{component:"Mi-17 MTV-1",series:"96019",workshop:"Helicentro",overhaul:"20/03/2020",assigned:"2,000 h",consumed:"860 h",remaining:"1,140 h",due:"20/03/2028"},{component:"Motor 1 TV3-117BM",series:"7087882200433",workshop:"URAL",overhaul:"12/04/2016",assigned:"1,500 h",consumed:"828.5 h",remaining:"671.5 h",due:"12/04/2026"},{component:"Motor 2 TV3-117BM",series:"7087884000357",workshop:"BORYSFEN",overhaul:"21/04/2016",assigned:"1,500 h",consumed:"828.5 h",remaining:"671.5 h",due:"21/04/2026"},{component:"AI-9B",series:"7080924200355",workshop:"OOO ARP Motor",overhaul:"16/07/2020",assigned:"600 arr",consumed:"694 arr",remaining:"-94 arr",due:"16/07/2028"},{component:"VR-14",series:"L0701003MP2",workshop:"AO REDUCTOR PM",overhaul:"19/09/2017",assigned:"2,000 h",consumed:"828 h",remaining:"1,172 h",due:"19/09/2027"}];function _r(t){return JSON.parse(JSON.stringify(t))}function af(){try{return JSON.parse(localStorage.getItem(ap)||"{}")||{}}catch{return{}}}function tr(t){try{localStorage.setItem(ap,JSON.stringify({updatedAt:t}))}catch{}}function pl(){return{selectedId:"pnp-501",changes:[],trash:[],aircrafts:[{id:"pnp-501",code:"PNP-501",name:"Mi-17 MTV-1",rows:_r(dp).map(Fi),flights:[]},{id:"pnp-506",code:"PNP-506",name:"Mi-171",rows:[],flights:[]}]}}function pn(t){const e=parseFloat(String(t).replace(/[^0-9.-]/g,""));return Number.isFinite(e)?e:0}function Rr(t){const e=Number(t);return Number.isFinite(e)?Number.isInteger(e)?String(e):String(Number(e.toFixed(2))):"0"}function vr(t){return String(t||"").trim().toUpperCase()==="NO OVERHAUL"}function $a(t){return String(t||"").trim().toUpperCase()==="ON CONDITION"}function or(){return Bi(Kt)}function Fi(t){const e=vr(t.overhaul),n=String(t.assignedTboHours??t.assigned??""),i=String(t.assignedTboYears??""),s=String(t.consumedTboHours??t.consumed??""),r=or(),a=String(t.assignedTsnHours??""),l=String(t.assignedTsnYears??""),c=String(t.consumedTsnHours??""),o=Rr(pn(a)-pn(c)),d=xc(t.manufactureDate||t.fabricationDate||t.fechaFabricacion),f=$a(l)?"ON CONDITION":d||String(t.remainingTsnYears||""),h=Rr(pn(n)-pn(s)),m=e?"":vc(t.overhaul,i)||String(t.due||""),x=m;return{component:String(t.component||""),partNumber:String(t.partNumber||""),series:String(t.series||""),manufactureDate:String(t.manufactureDate||t.fabricationDate||t.fechaFabricacion||""),workshop:String(t.workshop||""),overhaul:String(t.overhaul||""),assigned:n,consumed:s,remaining:h,assignedTboHours:n,assignedTboYears:i,consumedTboHours:s,consumedTboYears:r,assignedTsnHours:a,assignedTsnYears:l,consumedTsnHours:c,consumedTsnYears:r,remainingTboHours:h,remainingTboYears:x,remainingTsnHours:o,remainingTsnYears:f,motorStartsTsn:String(t.motorStartsTsn||""),gasHoursTsn:String(t.gasHoursTsn||""),motorStartsTbo:String(t.motorStartsTbo||""),gasHoursTbo:String(t.gasHoursTbo||""),apuStartsTsn:String(t.apuStartsTsn||""),apuGasHoursTsn:String(t.apuGasHoursTsn||""),apuStartsTbo:String(t.apuStartsTbo||""),apuGasHoursTbo:String(t.apuGasHoursTbo||""),notes:String(t.notes||""),due:m}}function ws(t){if(!Array.isArray(t))return[];const e=Date.now();return t.map((n,i)=>{const s=Number(n.deletedAt||0),r=Number(n.expiresAt||(s?s+lp:0));return{id:String(n.id||`${s||e}-${i}`),type:n.type==="aircraft"?"aircraft":"component",aircraftId:String(n.aircraftId||""),aircraftCode:String(n.aircraftCode||""),aircraftName:String(n.aircraftName||""),name:String(n.name||""),deletedAt:s,expiresAt:r,data:n.data&&typeof n.data=="object"?_r(n.data):null}}).filter(n=>n.deletedAt>0&&n.expiresAt>e&&n.data).sort((n,i)=>i.deletedAt-n.deletedAt)}function _c(t){return Array.isArray(t)?t.map((e,n)=>({id:String(e.id||`${e.timestamp||Date.now()}-${n}`),timestamp:Number(e.timestamp||0),action:String(e.action||"Cambio registrado"),detail:String(e.detail||""),aircraftCode:String(e.aircraftCode||""),user:String(e.user||"")})).filter(e=>e.timestamp>0).sort((e,n)=>n.timestamp-e.timestamp).slice(0,op):[]}function X1(){const t=localStorage.getItem(ar);if(!t)return pl();try{const e=JSON.parse(t);return!Array.isArray(e.aircrafts)||e.aircrafts.length===0?pl():((!e.selectedId||!e.aircrafts.find(n=>n.id===e.selectedId))&&(e.selectedId=e.aircrafts[0].id),e.changes=_c(e.changes),e.trash=ws(e.trash),e.aircrafts=e.aircrafts.map(n=>({...n,rows:Array.isArray(n.rows)?n.rows.map(Fi):[]})),e)}catch{return pl()}}function sn(t){const e=String(t).trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!e)return null;const n=Number(e[1]),i=Number(e[2]),s=Number(e[3]),r=new Date(s,i-1,n);return r.getFullYear()!==s||r.getMonth()!==i-1||r.getDate()!==n?null:r}function Bi(t){const e=String(t.getDate()).padStart(2,"0"),n=String(t.getMonth()+1).padStart(2,"0");return`${e}/${n}/${t.getFullYear()}`}function fp(t,e){const n=pn(e);if(n<=0)return null;const i=new Date(t),s=Math.round(n*12),r=i.getDate();i.setDate(1),i.setMonth(i.getMonth()+s);const a=new Date(i.getFullYear(),i.getMonth()+1,0).getDate();return i.setDate(Math.min(r,a)),i}function vc(t,e){if(vr(t))return"";const n=sn(t),i=n?fp(n,e):null;return i?Bi(i):""}function xc(t){const e=sn(t);if(!e||e>Kt)return"";const n=Kt.getTime()-e.getTime();return Rr(n/(365.25*864e5))}function of(t,e){if($a(e))return"ON CONDITION";const n=sn(t),i=n?fp(n,e):null;return i?Bi(i):""}function Jc(t){return String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\x20-\x7E]/g," ").replace(/\s+/g," ").trim()}function q1(t){return Jc(t).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}function Zi(t){return Jc(t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"aeronave"}function oi(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function lf(t,e){const n=Jc(t).split(" ").filter(Boolean),i=[];let s="";return n.forEach(r=>{const a=s?`${s} ${r}`:r;if(a.length>e&&s){i.push(s),s=r;return}s=a}),s&&i.push(s),i.length?i:["--"]}function Y1(){return Object.values(up).every(t=>t&&!String(t).startsWith("REEMPLAZAR_"))}function K1(t){return W1.includes(String(t||"").toLowerCase())}function ml(t){return new Promise((e,n)=>{if(document.querySelector(`script[src="${t}"]`)){e();return}const i=document.createElement("script");i.src=t,i.onload=e,i.onerror=n,document.head.appendChild(i)})}const $1={name:"App",components:{MaintenanceView:ly,FlightsView:Oy,AircraftDetailView:y1},data(){return{activeView:"dashboard",activeMenuLabel:"Dashboard",authBusy:!1,authHint:"Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.",authHintError:!1,authReady:!1,cloudErrorMessage:"",cloudStatus:"Local",cloudStatusError:!1,currentUser:null,dbReady:!1,fleet:X1(),firestoreUnsubscribe:null,hasLoadedRemoteFleet:!1,isOwner:!1,isApplyingRemoteFleet:!1,isSavingToFirestore:!1,lastLocalWriteAt:0,lastSyncAt:$d(localStorage)?Number(af().updatedAt||0):0,loginEmail:"",loginPassword:"",componentAddMenuOpen:!1,searchQuery:"",searchFeedback:"",searchTargetAircraftId:"",searchTargetRowIndex:null,dashboardDetailOpen:!1,dashboardDetailType:"total",openOverhaulMenuIndex:null,passwordVisible:!1,loginThreeCleanup:null,syncSource:"local",mobileMenuOpen:!1,sidebarCollapsed:!1,textSizeLarge:!1,theme:uf(),icons:{add:T1,open:E1,aircrafts:hl,alerts:Zd,calendar:Jd,collapse:A1,components:Qd,dashboard:jd,database:ef,delete:tf,download:C1,due:V1,edit:R1,expand:P1,eye:D1,history:nf,login:I1,menu:L1,overhaul:sf,restore:U1,save:N1,search:rf,serviceTime:F1,signOut:O1,sync:B1,user:k1},newAircraft:{code:"",name:"",notes:""},editingAircraftId:"",editingAircraftDraft:{code:"",name:"",notes:""},draggingAircraftId:"",draggingRowIndex:null,libraries:[{name:"MI-17",url:"https://drive.google.com/drive/folders/1FAvHNVqNPrDSDbB3pBei97i04xMdDT_u"},{name:"AN-32B",url:"https://drive.google.com/drive/folders/183xlhi3jih3fhf6rAqKT8H1W5P-A4-cw"},{name:"EC-145",url:"https://drive.google.com/drive/folders/10usjPlLVowQVQKqXmGyPQyQn0V2885hn"}],menuItems:[{label:"Dashboard",target:"dashboard",icon:jd},{label:"Aeronaves",target:"aeronaves",icon:hl},{label:"Buscar",target:"buscar",icon:rf},{label:"Componentes",target:"componentes",icon:Qd},{label:"Mantenimiento",target:"mantenimiento",icon:sf},{label:"Vuelos",target:"vuelos",icon:hl},{label:"Biblioteca",target:"biblioteca",icon:w1},{label:"Base de datos",target:"base-datos",icon:ef},{label:"Alertas",target:"alertas",icon:Zd},{label:"Calendario",target:"calendario",icon:Jd},{label:"Historial",target:"historial",icon:nf},{label:"Papelera",target:"papelera",icon:tf}]}},computed:{activeUser(){return this.currentUser},isAuthenticated(){return!!(this.currentUser&&!this.currentUser.isAnonymous)},todayLabel(){return Bi(Kt)},authStatus(){return this.isAuthenticated?this.isOwner?"Editor":"Solo lectura":"No autenticado"},currentAircraft(){return this.fleet.aircrafts.find(t=>t.id===this.fleet.selectedId)||null},currentRows(){return this.currentAircraft?this.currentAircraft.rows:[]},normalizedSearchQuery(){return this.normalizeSearchTerm(this.searchQuery)},searchResults(){const t=this.normalizedSearchQuery;return t?this.fleet.aircrafts.flatMap(e=>(Array.isArray(e.rows)?e.rows:[]).map((n,i)=>{const s=String(n.component||""),r=String(n.series||""),a=this.normalizeSearchTerm(s),l=this.normalizeSearchTerm(r);if(!a.includes(t)&&!l.includes(t))return null;const c=this.getStatus(n);return{key:`${e.id}-${i}-${s}-${r}`,aircraftId:e.id,aircraftCode:e.code||"--",rowIndex:i,component:s||"Sin nombre",series:r||"--",logo:this.componentLogo(n),categoryClass:this.categoryClass(n),status:c,statusClass:this.statusClass(n),exact:a===t||l===t}}).filter(Boolean)).sort((e,n)=>Number(n.exact)-Number(e.exact)||e.aircraftCode.localeCompare(n.aircraftCode)):[]},cloudStatusText(){return this.cloudStatus.toLowerCase()},syncSourceText(){return this.syncSource==="remote"?"Remoto":"Local"},lastSyncLabel(){return this.lastSyncAt?new Intl.DateTimeFormat("es-PE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date(this.lastSyncAt)):"Sin datos"},metrics(){const t=this.currentRows,e=t.length,n=t.filter(d=>this.getStatus(d)==="CRITICO").length,i=t.filter(d=>this.getStatus(d)==="ALERTA").length,s=t.filter(d=>this.getStatus(d)==="OK").length,r=t.filter(d=>{const f=sn(d.due);if(!f)return!1;const h=Math.floor((f-Kt)/864e5);return h>=0&&h<=90}).length,a=t.filter(d=>{const f=sn(d.due);if(!f)return!1;const h=Math.floor((f-Kt)/864e5);return h>=0&&h<=180}).length,l=t.reduce((d,f)=>d+this.rowConsumedHours(f),0),c=t.reduce((d,f)=>d+this.rowRemainingHours(f),0),o=Math.round((n+i*.5)/Math.max(e,1)*100);return{total:e,critical:n,alert:i,ok:s,dueIn90:r,dueIn180:a,consumedTotal:l,remainingTotal:c,risk:o}},riskRingStyle(){const t=Math.round(this.metrics.risk/100*360);return{background:`conic-gradient(${this.riskLabel.color} 0 ${t}deg, var(--chart-track) ${t}deg 360deg)`}},riskLabel(){return this.metrics.risk>=70?{label:"Alto",color:"var(--danger)"}:this.metrics.risk>=40?{label:"Medio",color:"var(--warn)"}:{label:"Bajo",color:"var(--ok)"}},fleetRiskLabel(){return this.fleetAlertMetrics.risk>=70?{label:"Alto",color:"var(--danger)"}:this.fleetAlertMetrics.risk>=40?{label:"Medio",color:"var(--warn)"}:{label:"Bajo",color:"var(--ok)"}},riskAttentionText(){return`${this.metrics.critical+this.metrics.alert} de ${Math.max(this.metrics.total,1)} componentes requieren atención`},panelTotals(){return{assigned:this.currentRows.reduce((t,e)=>t+this.rowAssignedHours(e),0),consumed:this.currentRows.reduce((t,e)=>t+this.rowConsumedHours(e),0),remaining:this.currentRows.reduce((t,e)=>t+this.rowRemainingHours(e),0)}},dueRows(){return this.currentRows.map((t,e)=>({row:t,index:e,dueDate:sn(t.due)})).filter(t=>t.dueDate).sort((t,e)=>t.dueDate-e.dueDate)},aircraftSeries(){const t=this.currentRows.find(e=>String(e.series||"").trim());return t?String(t.series).trim():"--"},nextDueDate(){return this.dueRows.length>0?this.dueRows[0].row.due:"--"},aircraftState(){return this.currentRows.length===0?"SIN DATOS":this.metrics.critical>0?"CRITICO":this.metrics.alert>0?"ALERTA":"OPERATIVO"},consumedPct(){const t=this.panelTotals.assigned;return t<=0?0:Math.max(0,Math.min(100,this.panelTotals.consumed/t*100))},chartBars(){const t=this.currentRows.slice(0,6);if(t.length===0)return[];const e=Math.max(1,...t.map(n=>Math.max(this.rowConsumedHours(n)+Math.max(this.rowRemainingHours(n),0),1)));return t.map((n,i)=>{const s=this.rowConsumedHours(n),r=Math.max(this.rowRemainingHours(n),0),a=Math.max(s+r,1),l=this.getStatus(n);return{key:`${n.component}-${i}`,label:n.component||"Sin nombre",logo:this.componentLogo(n),categoryClass:this.categoryClass(n),consumed:s,remaining:r,percentage:Math.round(s/a*100),consumedWidth:Math.max(0,Math.min(100,s/e*100)),remainingWidth:Math.max(0,Math.min(100,r/e*100)),statusClass:l==="CRITICO"?"critical":l==="ALERTA"?"warn":"ok"}})},categoryChart(){const t=new Map;this.currentRows.forEach(n=>{const i=this.componentCategory(n),s=t.get(i.key)||{...i,value:0};s.value+=Math.max(this.rowConsumedHours(n),0),t.set(i.key,s)});const e=Math.max(this.metrics.consumedTotal,1);return Array.from(t.values()).sort((n,i)=>i.value-n.value).map(n=>({...n,percentage:Math.round(n.value/e*100)}))},categoryDonutStyle(){let t=0;const e=this.categoryChart.map(n=>{const i=t+n.percentage/100*360,s=`${n.color} ${t}deg ${i}deg`;return t=i,s});return{background:e.length?`conic-gradient(${e.join(", ")})`:"var(--chart-track)"}},statusChart(){const t=[{key:"ok",label:"Operativos",value:this.metrics.ok,color:"#16b86a"},{key:"alert",label:"Atención",value:this.metrics.alert,color:"#ffb100"},{key:"critical",label:"Overhaul",value:this.metrics.critical,color:"#ff4f4f"}],e=Math.max(this.metrics.total,1);return t.map(n=>({...n,percentage:Math.round(n.value/e*100)}))},statusDonutStyle(){let t=0;const e=this.statusChart.map(n=>{const i=t+n.percentage/100*360,s=`${n.color} ${t}deg ${i}deg`;return t=i,s});return{background:e.length?`conic-gradient(${e.join(", ")})`:"var(--chart-track)"}},trendChart(){const t=this.currentRows.slice(0,6),e=t.flatMap(s=>[this.rowConsumedHours(s),Math.max(this.rowRemainingHours(s),0)]),n=Math.max(1,...e),i=t.map((s,r)=>{const a=48+r*532/Math.max(t.length-1,1),l=150-this.rowConsumedHours(s)/n*120,c=150-Math.max(this.rowRemainingHours(s),0)/n*120;return{key:`${s.component}-${r}`,x:a,consumedY:l,remainingY:c,label:this.shortComponentLabel(s.component)}});return{max:n,points:i,consumedPoints:i.map(s=>`${s.x},${s.consumedY}`).join(" "),remainingPoints:i.map(s=>`${s.x},${s.remainingY}`).join(" "),gridLines:[30,70,110,150].map(s=>({y:s}))}},dueEvents(){return this.dueRows.length===0?[{key:"empty",component:"Sin vencimientos registrados",due:"--",className:"ok"}]:this.dueRows.slice(0,5).map(t=>{const e=this.getStatus(t.row);return{key:`${t.row.component}-${t.index}`,component:t.row.component,due:t.row.due,className:e==="CRITICO"?"danger":e==="ALERTA"?"warn":"ok"}})},alertRows(){const t=this.currentRows.map((e,n)=>{const i=this.getStatus(e);return{key:`${e.component}-${n}`,component:e.component||"Sin nombre",status:i,className:i==="CRITICO"?"danger":"warn"}}).filter(e=>e.status==="CRITICO"||e.status==="ALERTA");return t.length?t:[{key:"empty",component:"Sin alertas activas",status:"OK",className:"ok"}]},allAlertRows(){const t=this.fleet.aircrafts.flatMap(e=>(Array.isArray(e.rows)?e.rows:[]).map((n,i)=>{const s=this.getStatus(n);return{key:`${e.id}-${n.component}-${n.series}-${i}`,aircraftCode:e.code||"--",component:n.component||"Sin nombre",status:s,className:s==="CRITICO"?"danger":"warn"}}).filter(n=>n.status==="CRITICO"||n.status==="ALERTA"));return t.length?t:[{key:"empty",aircraftCode:"--",component:"Sin alertas activas",status:"OK",className:"ok"}]},fleetAlertMetrics(){const t=this.fleet.aircrafts.flatMap(l=>Array.isArray(l.rows)?l.rows:[]),e=t.length,n=t.filter(l=>this.getStatus(l)==="CRITICO").length,i=t.filter(l=>this.getStatus(l)==="ALERTA").length,s=t.filter(l=>{const c=sn(l.due);if(!c)return!1;const o=Math.floor((c-Kt)/864e5);return o>=0&&o<=90}).length,r=t.filter(l=>{const c=sn(l.due);if(!c)return!1;const o=Math.floor((c-Kt)/864e5);return o>=0&&o<=180}).length,a=Math.round((n+i*.5)/Math.max(e,1)*100);return{total:e,critical:n,alert:i,dueIn90:s,dueIn180:r,risk:a}},recentChanges(){return _c(this.fleet.changes)},historyRows(){return this.currentRows.map((t,e)=>{const n=this.getStatus(t);return{key:`${t.component}-${t.series}-${e}`,component:t.component||"Sin nombre",series:t.series||"--",manufactureDate:t.manufactureDate||"--",workshop:t.workshop||"--",overhaul:t.overhaul||"--",due:t.due||"--",status:n,statusClass:this.statusClass(t)}})},trashRows(){return ws(this.fleet.trash).map(t=>({...t,typeLabel:t.type==="aircraft"?"Aeronave":"Componente"}))},dashboardDetailTitle(){const t={total:"Total de Componentes",critical:"Críticos / Overhaul",alert:"Alertas Preventivas",ok:"En Condiciones",risk:"Riesgo Global",due:"Próximos Vencimientos"};return t[this.dashboardDetailType]||t.total},dashboardDetailRows(){const t=this.dashboardDetailType;return this.currentRows.map((e,n)=>{const i=this.getStatus(e),s=sn(e.due);return{key:`${e.component}-${e.series}-${n}`,row:e,dueDate:s,status:i,component:e.component||"Sin nombre",series:e.series||"--",workshop:e.workshop||"--",overhaul:e.overhaul||"--",due:e.due||"--",assigned:`${this.formatMetric(this.rowAssignedHours(e))} h`,consumed:`${this.formatMetric(this.rowConsumedHours(e))} h`,remaining:`${this.formatMetric(this.rowRemainingHours(e))} h`,statusClass:this.statusClass(e)}}).filter(e=>t==="critical"?e.status==="CRITICO":t==="alert"?e.status==="ALERTA":t==="ok"?e.status==="OK":t==="risk"?e.status==="CRITICO"||e.status==="ALERTA":t==="due"?!!e.dueDate:!0).sort((e,n)=>t!=="due"?0:e.dueDate-n.dueDate)}},watch:{isAuthenticated(t){if(t){this.destroyLoginThreeBackground();return}this.$nextTick(()=>this.initLoginThreeBackground())}},mounted(){this.initAuth(),this.$nextTick(()=>this.initLoginThreeBackground()),window.addEventListener("resize",this.handleResize)},beforeUnmount(){this.destroyLoginThreeBackground(),window.removeEventListener("resize",this.handleResize),this.firestoreUnsubscribe&&this.firestoreUnsubscribe()},methods:{toggleTheme(){this.theme=this.theme==="dark"?"light":"dark",df(this.theme,!0)},normalizeSearchTerm(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()},isSearchTargetRow(t){return this.currentAircraft&&this.searchTargetAircraftId===this.currentAircraft.id&&this.searchTargetRowIndex===t},submitComponentSearch(){if(!this.normalizedSearchQuery){this.searchFeedback="Ingresa un componente o numero de serie para buscar.";return}const[t]=this.searchResults;if(!t){this.searchFeedback="No se encontro ningun componente con esos datos.";return}this.openSearchResult(t)},async openSearchResult(t){!t||!t.aircraftId||(this.searchFeedback="",this.searchTargetAircraftId=t.aircraftId,this.searchTargetRowIndex=t.rowIndex,this.fleet.selectedId=t.aircraftId,await this.persistFleet(),this.navigate("base-datos","Base de datos"),this.$nextTick(()=>{const e=document.querySelector(`#base-datos tr[data-row-index="${t.rowIndex}"]`);e&&e.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})}))},showPassword(){this.authBusy||(this.passwordVisible=!0)},hidePassword(){this.passwordVisible=!1},openDashboardDetail(t){this.dashboardDetailType=t,this.dashboardDetailOpen=!0},closeDashboardDetail(){this.dashboardDetailOpen=!1},initLoginThreeBackground(){if(this.loginThreeCleanup||this.isAuthenticated||!this.$refs.threeBg)return;const t=this.$refs.threeBg,e=window.innerWidth<768,n=e?90:180,i=1.7,s=new xM({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const r=new J0,a=new Mn(60,1,.1,100);a.position.z=8;const l=[],c=new Gt;for(let ee=0;ee<n;ee+=1)l.push((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*8);c.setAttribute("position",new Lt(l,3));const o=new hc({color:3718648,size:e?.035:.045,transparent:!0,opacity:.8,blending:ci,depthWrite:!1}),d=new l_(c,o);r.add(d);const f=new Gt,h=new fc({color:2450411,transparent:!0,opacity:.18,blending:ci}),m=new o_(f,h);r.add(m),(()=>{const ee=c.attributes.position.array,ce=[];for(let Ae=0;Ae<n;Ae+=1){const ze=ee[Ae*3],me=ee[Ae*3+1],Oe=ee[Ae*3+2];for(let Xe=Ae+1;Xe<n;Xe+=1){const $=ee[Xe*3],oe=ee[Xe*3+1],Ee=ee[Xe*3+2],Ke=ze-$,Ue=me-oe,R=Oe-Ee;Math.sqrt(Ke*Ke+Ue*Ue+R*R)<i&&ce.push(ze,me,Oe,$,oe,Ee)}}m.geometry.setAttribute("position",new Lt(ce,3))})();const p=new d_([new k(-7,-2.3,-2),new k(-4,-.7,-2.5),new k(-1,.5,-3),new k(2,-.2,-3),new k(4.5,1.2,-2.5),new k(7,.4,-2)]),g=new Gt().setFromPoints(p.getPoints(150)),_=new fc({color:2282478,transparent:!0,opacity:.35,blending:ci}),M=new Xh(g,_);r.add(M);const D=new Ka(.07,16,16),S=new gr({color:6809849,transparent:!0,opacity:1,blending:ci}),E=new vn(D,S);r.add(E);const y=new Ka(.18,16,16),A=new gr({color:3718648,transparent:!0,opacity:.18,blending:ci,depthWrite:!1}),b=new vn(y,A);r.add(b);const C=new gr({color:5217535,wireframe:!0,transparent:!0,opacity:.16,blending:ci}),I=new vn(new Zc(2.25,.012,8,96),C);I.rotation.x=Math.PI/2.6,I.position.set(-2.2,-.4,-1.6),r.add(I);const U=new vn(new $c(.72,1),new hc({color:6809849,size:.018,transparent:!0,opacity:.34,blending:ci,depthWrite:!1}));U.position.set(2.6,.45,-.9),r.add(U);let z=0,K=0;const B=ee=>{z=ee.clientX/window.innerWidth-.5,K=ee.clientY/window.innerHeight-.5};document.addEventListener("mousemove",B);const X=()=>{const ee=window.innerWidth,ce=window.innerHeight;s.setSize(ee,ce,!1),a.aspect=ee/Math.max(ce,1),a.updateProjectionMatrix()};let ne=0,H=0;const ae=new b_,j=()=>{const ee=ae.getElapsedTime();d.rotation.y+=25e-5,d.rotation.x=Math.sin(ee*.08)*.03,m.rotation.y=d.rotation.y,m.rotation.x=d.rotation.x,h.opacity=.11+(Math.sin(ee*.7)+1)*.05,H+=9e-4,H>1&&(H=0);const ce=p.getPoint(H);E.position.copy(ce),b.position.copy(ce);const Ae=1+Math.sin(ee*4)*.35;b.scale.set(Ae,Ae,Ae),I.rotation.z=ee*.18,U.rotation.x=ee*.28,U.rotation.y=ee*.42,a.position.x+=(z*.15-a.position.x)*.015,a.position.y+=(-K*.12-a.position.y)*.015,a.position.z=8,s.render(r,a),ne=window.requestAnimationFrame(j)};X(),window.addEventListener("resize",X),j(),this.loginThreeCleanup=()=>{window.cancelAnimationFrame(ne),window.removeEventListener("resize",X),document.removeEventListener("mousemove",B),c.dispose(),f.dispose(),g.dispose(),D.dispose(),y.dispose(),I.geometry.dispose(),U.geometry.dispose(),o.dispose(),h.dispose(),_.dispose(),S.dispose(),A.dispose(),C.dispose(),U.material.dispose(),s.dispose(),this.loginThreeCleanup=null}},destroyLoginThreeBackground(){this.loginThreeCleanup&&this.loginThreeCleanup()},componentCategory(t){const e=`${t.component||""} ${t.series||""}`.toLowerCase();return/motor|tv3|ai-9|apu/.test(e)?{key:"motors",label:"Motores",color:"#176ee8",logo:"M"}:/vr-|reductor|reduct/.test(e)?{key:"reducers",label:"Reductores",color:"#12b96b",logo:"R"}:/bomba|hidraul/.test(e)?{key:"hydraulic",label:"Hidráulicos",color:"#f2a900",logo:"H"}:/generador|electr|ai-/.test(e)?{key:"systems",label:"Sistemas",color:"#8b62d9",logo:"S"}:{key:"other",label:"Otros",color:"#98a9c2",logo:"O"}},isApuRow(t){return/\bapu\b|tg-?16m|ai-9/i.test(`${t.component||""} ${t.series||""}`)},usageFieldLabels(t){return this.isApuRow(t)?{startsTsn:"Arranques TSN APU",gasTsn:"Gaso-horas TSN APU",startsTbo:"Arranques TBO APU",gasTbo:"Gaso-horas TBO APU"}:{startsTsn:"Arranques TSN de motores",gasTsn:"Gaso-horas TSN",startsTbo:"Arranque TBO de motores",gasTbo:"Gaso-horas TBO"}},usageFieldValues(t){return this.isApuRow(t)?{startsTsn:t.apuStartsTsn||"--",gasTsn:t.apuGasHoursTsn||"--",startsTbo:t.apuStartsTbo||"--",gasTbo:t.apuGasHoursTbo||"--"}:{startsTsn:t.motorStartsTsn||"--",gasTsn:t.gasHoursTsn||"--",startsTbo:t.motorStartsTbo||"--",gasTbo:t.gasHoursTbo||"--"}},componentLogo(t){return this.componentCategory(t).logo},categoryClass(t){return`category-${this.componentCategory(t).key}`},shortComponentLabel(t){const e=String(t||"Sin datos");return e.length>12?`${e.slice(0,11)}…`:e},async saveMaintenance({aircraftId:t,items:e,counters:n}){if(!this.isOwner)return;const i=this.fleet.aircrafts.find(s=>s.id===t);i&&(i.maintenance=e,i.maintenanceCounters=n,this.recordSystemChange("Mantenimiento actualizado",i.code,i.code),await this.persistFleet())},async saveFlights({aircraftId:t,flights:e}){if(!this.isOwner)return;const n=this.fleet.aircrafts.find(s=>s.id===t);if(!n)return;n.flights=e;const i=e[e.length-1];this.recordSystemChange("Vuelo registrado",`${n.code}: ${(i==null?void 0:i.departure)||""} → ${(i==null?void 0:i.arrival)||""}`,n.code),await this.persistFleet()},async saveAircraftDetails({aircraftId:t,...e}){if(!this.isOwner)return;const n=this.fleet.aircrafts.find(s=>s.id===t);if(!n)return;Object.assign(n,e);const i=Object.hasOwn(e,"knownIssues")?"Incidencias actualizadas":"Reservas actualizadas";this.recordSystemChange(i,n.code,n.code),await this.persistFleet()},async persistFleet(){const t=Date.now();return this.fleet.trash=ws(this.fleet.trash),localStorage.setItem(ar,JSON.stringify(this.fleet)),tr(t),this.lastLocalWriteAt=t,this.lastSyncAt=t,this.syncSource="local",this.isApplyingRemoteFleet?!0:this.saveFleetToFirestore()},getRemoteUpdatedAt(t){if(t&&Number.isFinite(Number(t.updatedEpoch))&&Number(t.updatedEpoch)>0)return Number(t.updatedEpoch);if(!t||!t.updatedAt)return 0;if(typeof t.updatedAt.toMillis=="function")return t.updatedAt.toMillis();if(t.updatedAt.seconds)return Number(t.updatedAt.seconds)*1e3;const e=new Date(t.updatedAt).getTime();return Number.isFinite(e)?e:0},recordSystemChange(t,e,n=""){const i=Date.now(),s=n||(this.currentAircraft?this.currentAircraft.code:""),r=this.currentUser&&this.currentUser.email?this.currentUser.email:"local",a=Array.isArray(this.fleet.changes)?this.fleet.changes:[];this.fleet.changes=[{id:`${i}-${Math.random().toString(36).slice(2,8)}`,timestamp:i,action:t,detail:e,aircraftCode:s,user:r},...a].slice(0,op)},addToTrash(t,e,n=null,i=""){const s=Date.now(),r=n||this.currentAircraft||{},a=Array.isArray(this.fleet.trash)?this.fleet.trash:[];this.fleet.trash=ws([{id:`${t}-${s}-${Math.random().toString(36).slice(2,8)}`,type:t,aircraftId:r.id||"",aircraftCode:r.code||"",aircraftName:r.name||"",name:i,deletedAt:s,expiresAt:s+lp,data:_r(e)},...a])},formatChangeDate(t){return t?new Intl.DateTimeFormat("es-PE",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date(t)):"--"},rowAssignedHours(t){return pn(t.assignedTboHours??t.assigned)},rowConsumedHours(t){return pn(t.consumedTboHours??t.consumed)},rowRemainingHours(t){return pn(t.remainingTboHours??t.remaining)},toggleOverhaulMenu(t){this.openOverhaulMenuIndex=this.openOverhaulMenuIndex===t?null:t},async applyNoOverhaul(t){t.overhaul="NO OVERHAUL",this.openOverhaulMenuIndex=null,await this.saveRowFieldChange(t,"Ultimo overhaul","all")},updateTboDerived(t){const e=or(),n=this.rowAssignedHours(t)-this.rowConsumedHours(t),i=vc(t.overhaul,t.assignedTboYears);t.consumedTboYears=e,t.consumedTsnYears=e,t.remainingTboHours=Rr(n),t.remainingTboYears=i||"",t.assigned=String(t.assignedTboHours??""),t.consumed=String(t.consumedTboHours??""),t.remaining=t.remainingTboHours,vr(t.overhaul)?t.due="":i&&(t.due=i)},updateTsnDerived(t){const e=or(),n=pn(t.assignedTsnHours)-pn(t.consumedTsnHours);if(t.consumedTsnYears=e,t.remainingTsnHours=Rr(n),$a(t.assignedTsnYears)){t.assignedTsnYears="ON CONDITION",t.remainingTsnYears="ON CONDITION";return}t.remainingTsnYears=xc(t.manufactureDate)||""},updateAllDerived(t){this.updateTboDerived(t),this.updateTsnDerived(t)},async saveRowFieldChange(t,e,n=""){n==="tbo"&&this.updateTboDerived(t),n==="tsn"&&this.updateTsnDerived(t),n==="all"&&this.updateAllDerived(t),this.recordSystemChange("Componente actualizado",`${e}: ${t.component||"Sin nombre"}`),await this.persistFleet()},async importComponentExcel(t){const e=t.target,n=e.files&&e.files[0];if(n)try{if(!this.isOwner||!this.currentAircraft)throw new Error("Solo el propietario puede importar componentes.");if(!/\.(xlsx|xls)$/i.test(n.name))throw new Error("Selecciona un archivo Excel .xlsx o .xls.");const{parseComponentExcel:i}=await Qg(async()=>{const{parseComponentExcel:c}=await import("./componentExcel-D2BkOOSd.js");return{parseComponentExcel:c}},[]),s=i(new Uint8Array(await n.arrayBuffer()));if(!s.length){window.alert("No se encontraron filas con datos para importar.");return}const r=s.map(c=>Fi({...this.getComponentTemplate(),...c,overhaul:"",assigned:"",consumed:"",remaining:"",assignedTboHours:"",assignedTboYears:"",consumedTboHours:"",assignedTsnHours:"",assignedTsnYears:"",consumedTsnHours:"",due:""}));this.currentAircraft.rows.push(...r),this.recordSystemChange("Componentes importados",`${this.currentAircraft.code}: ${r.length} componentes desde ${n.name}`);const a=await this.persistFleet(),l=`Se importaron ${r.length} componentes a ${this.currentAircraft.code}.`;window.alert(a?l:`${l} Quedaron guardados localmente, pero no se sincronizaron con Firebase.`)}catch(i){console.error("Error al importar componentes desde Excel:",i),window.alert(`No se pudo importar el archivo Excel. ${i instanceof Error?i.message:"Error inesperado."}`)}finally{e.value=""}},updateCloudStatus(t,e=!1,n=""){this.cloudStatus=t,this.cloudStatusError=e,this.cloudErrorMessage=n},getFirebaseErrorMessage(t){const e=t&&t.code?t.code:"firebase-error",n=t&&t.message?t.message:"Error desconocido de Firebase.";return`${e}: ${n}`},getFleetDocRef(){return!window.firebase||!window.firebase.firestore?null:window.firebase.firestore().collection(H1).doc(z1)},getValidFleet(t){return!t||!Array.isArray(t.aircrafts)||t.aircrafts.length===0?null:{selectedId:t.selectedId&&t.aircrafts.some(n=>n.id===t.selectedId)?t.selectedId:t.aircrafts[0].id,changes:_c(t.changes),trash:ws(t.trash),aircrafts:t.aircrafts.map(n=>({id:String(n.id||""),code:String(n.code||""),name:String(n.name||""),notes:String(n.notes||""),maintenance:Array.isArray(n.maintenance)?n.maintenance:[],maintenanceCounters:n.maintenanceCounters||{},flights:Array.isArray(n.flights)?n.flights:[],knownIssues:Array.isArray(n.knownIssues)?n.knownIssues:[],reservations:Array.isArray(n.reservations)?n.reservations:[],certificates:Array.isArray(n.certificates)?n.certificates:[],rows:Array.isArray(n.rows)?n.rows.map(Fi):[]})).filter(n=>n.id&&n.code)}},async loadFleetFromFirestore(){const t=this.getFleetDocRef();if(t)try{const e=await t.get({source:"server"});if(!e.exists){this.updateCloudStatus("Inicial"),this.isOwner&&await this.saveFleetToFirestore(!0);return}const n=e.data()||{},i=this.getValidFleet(n.fleet);if(!i){this.updateCloudStatus("Datos invalidos",!0);return}const s=this.getRemoteUpdatedAt(n)||Date.now();this.hasLoadedRemoteFleet=!0,this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(ar,JSON.stringify(i)),tr(s),this.lastSyncAt=s,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado")}catch(e){const n=this.getFirebaseErrorMessage(e);console.error("Firestore initial read error:",e),this.updateCloudStatus("Error lectura",!0,n),this.updateLoginHint(`No se pudo cargar la flota desde Firestore. ${n}`,!0)}},subscribeFleetFromFirestore(){const t=this.getFleetDocRef();t&&(this.firestoreUnsubscribe&&this.firestoreUnsubscribe(),this.hasLoadedRemoteFleet=!1,this.updateCloudStatus("Conectando"),this.firestoreUnsubscribe=t.onSnapshot(async e=>{if(e.metadata.hasPendingWrites)return;if(!e.exists){this.updateCloudStatus("Inicial"),this.isOwner&&await this.saveFleetToFirestore(!0);return}const n=e.data()||{},i=this.getValidFleet(n.fleet),s=this.getRemoteUpdatedAt(n),r=Number(af().updatedAt||0);if(!i){this.updateCloudStatus("Datos invalidos",!0);return}if(!this.hasLoadedRemoteFleet){this.hasLoadedRemoteFleet=!0,this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(ar,JSON.stringify(i));const l=s||Date.now();tr(l),this.lastSyncAt=l,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado");return}if(s<=r||this.lastLocalWriteAt&&s<this.lastLocalWriteAt){this.updateCloudStatus("Sincronizado local");return}this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(ar,JSON.stringify(i));const a=s||Date.now();tr(a),this.lastSyncAt=a,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado")},e=>{const n=this.getFirebaseErrorMessage(e);console.error("Firestore read error:",e),this.firestoreUnsubscribe=null,this.updateCloudStatus("Error lectura",!0,n),this.updateLoginHint(`No se pudo leer Firestore. ${n}`,!0)}))},async saveFleetToFirestore(t=!1){if(!this.dbReady)return this.updateCloudStatus("Sin Firebase",!0),this.updateLoginHint("Firestore aun no esta listo.",!0),!1;if(!this.currentUser||this.currentUser.isAnonymous)return this.updateCloudStatus("Requiere login",!0),this.updateLoginHint("Inicia sesion con el correo autorizado para guardar.",!0),!1;if(!this.isOwner&&!t)return this.updateLoginHint("Tu cuenta tiene permisos de solo lectura.",!0),!1;if(this.isApplyingRemoteFleet)return!1;const e=$d(localStorage);if(!t&&!e&&!this.isOwner)return!1;if(!t&&!e&&this.isOwner)try{const i=await this.getFleetDocRef().get();if(i.exists&&this.getValidFleet(i.data()&&i.data().fleet))return!1}catch(i){const s=this.getFirebaseErrorMessage(i);return this.updateCloudStatus("Error lectura",!0,s),this.updateLoginHint(`No se pudo comprobar Firestore. ${s}`,!0),!1}const n=this.getFleetDocRef();if(!n)return!1;try{this.isSavingToFirestore=!0,this.updateCloudStatus("Guardando");const i=Date.now();return await n.set({fleet:_r(this.fleet),updatedAt:window.firebase.firestore.FieldValue.serverTimestamp(),updatedBy:this.currentUser&&this.currentUser.email?this.currentUser.email:cp,updatedEpoch:i},{merge:!0}),tr(i),this.lastSyncAt=i,this.syncSource="local",this.updateCloudStatus("Guardado"),!0}catch(i){const s=this.getFirebaseErrorMessage(i);return console.error("Firestore write error:",i),this.updateCloudStatus("Error escritura",!0,s),this.updateLoginHint(`No se pudo guardar en Firestore. ${s}`,!0),!1}finally{this.isSavingToFirestore=!1}},updateLoginHint(t,e=!1){this.authHint=t,this.authHintError=e},formatMetric(t){return new Intl.NumberFormat("es-PE",{minimumFractionDigits:0,maximumFractionDigits:1}).format(t)},async shareAircraftWhatsApp(t){if(!t)return;const e=Array.isArray(t.rows)?t.rows:[],n=e.filter(p=>this.getStatus(p)==="CRITICO").length,i=e.filter(p=>this.getStatus(p)==="ALERTA").length,s=e.filter(p=>this.getStatus(p)==="OK").length,r=e.reduce((p,g)=>p+this.rowAssignedHours(g),0),a=e.reduce((p,g)=>p+this.rowConsumedHours(g),0),l=e.reduce((p,g)=>p+this.rowRemainingHours(g),0),c=e.map(p=>({row:p,dueDate:sn(p.due)})).filter(p=>p.dueDate).sort((p,g)=>p.dueDate-g.dueDate)[0],o=n>0?"CRITICO":i>0?"ALERTA":e.length?"OPERATIVO":"SIN DATOS",d=e.filter(p=>this.getStatus(p)==="CRITICO"||this.getStatus(p)==="ALERTA").slice(0,5).map(p=>`- ${p.component||"Sin nombre"} (${p.series||"S/S"}): ${this.getStatusLabel(p)}`),f=["DIVMAAER - Control de Calidad",`Aeronave: ${t.code||"--"} - ${t.name||"--"}`,`Estado general: ${o}`,`Componentes: ${e.length} | OK: ${s} | Alertas: ${i} | Criticos: ${n}`,`TBO asignado: ${this.formatMetric(r)} h`,`Consumido: ${this.formatMetric(a)} h`,`Remanente: ${this.formatMetric(l)} h`,`Proximo vencimiento: ${c?`${c.row.component||"Componente"} (${c.row.due})`:"--"}`,t.notes?`Notas: ${t.notes}`:"",d.length?"Componentes en atencion:":"",...d].filter(Boolean).join(`
`),h=this.createAircraftPdf(t),m=new Blob([h],{type:"application/pdf"}),x=`${Zi(t.code)}-${Zi(t.name)}.pdf`;if(navigator.share&&window.File){const p=new File([m],x,{type:"application/pdf"});if(!navigator.canShare||navigator.canShare({files:[p]}))try{await navigator.share({title:`Reporte ${t.code||"aeronave"}`,text:f,files:[p]});return}catch(g){if(g&&g.name==="AbortError")return}}this.downloadAircraftPdf(t),window.alert("Tu navegador no permite adjuntar el PDF automaticamente a WhatsApp. Se descargo el PDF para que lo adjuntes manualmente."),window.open(`https://wa.me/?text=${encodeURIComponent(f)}`,"_blank","noopener,noreferrer")},downloadAircraftExcel(t){if(!t)return;const e=this.createAircraftExcel(t),n=new Blob([e],{type:"application/vnd.ms-excel;charset=utf-8"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=`${Zi(t.code)}-${Zi(t.name)}.xls`,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)},downloadAircraftPdf(t){if(!t)return;const e=this.createAircraftPdf(t),n=new Blob([e],{type:"application/pdf"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=`${Zi(t.code)}-${Zi(t.name)}.pdf`,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)},createAircraftExcel(t){const e=Array.isArray(t.rows)?t.rows:[],n=e.filter(h=>this.getStatus(h)==="CRITICO").length,i=e.filter(h=>this.getStatus(h)==="ALERTA").length,s=e.filter(h=>this.getStatus(h)==="OK").length,r=e.reduce((h,m)=>h+this.rowAssignedHours(m),0),a=e.reduce((h,m)=>h+this.rowConsumedHours(m),0),l=e.reduce((h,m)=>h+this.rowRemainingHours(m),0),c=["Orden","Componente","N° DE PARTE","Serie","Fecha fabricacion","Taller","Ultimo Overhaul","Asignado TBO (hrs)","Asignado TBO (anos)","Consumido TBO hrs","Consumido TBO anos","Asignado TSN (hrs)","Asignado TCN (anos)","Consumido TSN hrs","Consumido TSN anos","Remanente TBO (hrs)","Remanente TBO (anos)","Remanente TSN (hrs)","Remanente TCN (anos)","Arranques TSN","Gaso-horas TSN","Arranques TBO","Gaso-horas TBO","Notas","Vencimiento TCN","Estado"],o=[7,24,16,16,16,20,18,16,16,16,16,16,16,16,16,17,17,17,17,22,16,22,16,30,16,14],d=h=>h==="CRITICO"?"background:#ffd7d7;color:#9b1c1c;font-weight:700;":h==="ALERTA"?"background:#fff0c2;color:#7a5200;font-weight:700;":"background:#d9f7e6;color:#136b3a;font-weight:700;",f=e.map((h,m)=>{const x=this.getStatus(h),p=this.usageFieldValues(h),g=[m+1,h.component||"--",h.partNumber||"--",h.series||"--",h.manufactureDate||"--",h.workshop||"--",h.overhaul||"--",h.assignedTboHours||h.assigned||"--",h.assignedTboYears||"--",h.consumedTboHours||h.consumed||"--",h.consumedTboYears||"--",h.assignedTsnHours||"--",h.assignedTsnYears||"--",h.consumedTsnHours||"--",h.consumedTsnYears||"--",h.remainingTboHours||h.remaining||"--",h.remainingTboYears||"--",h.remainingTsnHours||"--",h.remainingTsnYears||"--",p.startsTsn,p.gasTsn,p.startsTbo,p.gasTbo,h.notes||"--",this.tcnDue(h),x];return`<tr class="${m%2===0?"even-row":"odd-row"}">${g.map((_,M)=>{const D=M===g.length-1?d(x):"";return`<td style="border:1px solid #b8c7da;padding:7px;vertical-align:top;${M===0||M>=6&&M<=21?"text-align:right;":"text-align:left;"}${D}">${oi(_)}</td>`}).join("")}</tr>`}).join("");return`<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; color: #1d2b3a; }
    table { border-collapse: collapse; table-layout: fixed; width: 100%; }
    td, th { mso-number-format: "\\@"; }
    .even-row td { background: #ffffff; }
    .odd-row td { background: #f3f7fc; }
    .title { background: #0a3a78; color: #ffffff; font-size: 22px; font-weight: 700; }
    .subtitle { background: #dceaff; color: #0a3a78; font-weight: 700; }
    .summary-label { background: #edf4ff; font-weight: 700; }
    th { background: #176ee8; color: #ffffff; border: 1px solid #0a3a78; padding: 8px; font-weight: 700; text-align: center; white-space: normal; }
  </style>
</head>
<body>
  <table>
    <colgroup>${o.map(h=>`<col style="width:${h}ch">`).join("")}</colgroup>
    <tr><td class="title" colspan="${c.length}">DIVMAAER - Control de Calidad</td></tr>
    <tr><td class="subtitle" colspan="${c.length}">Reporte de Aeronave: ${oi(t.code)} - ${oi(t.name||"--")}</td></tr>
    <tr><td class="summary-label">Fecha reporte</td><td>${oi(Bi(new Date))}</td><td class="summary-label">Componentes</td><td>${e.length}</td><td class="summary-label">OK</td><td>${s}</td><td class="summary-label">Alertas</td><td>${i}</td><td class="summary-label">Criticos</td><td>${n}</td></tr>
    <tr><td class="summary-label">TBO asignado</td><td>${oi(this.formatMetric(r))}</td><td class="summary-label">Consumido</td><td>${oi(this.formatMetric(a))}</td><td class="summary-label">Remanente</td><td>${oi(this.formatMetric(l))}</td><td class="summary-label">Notas</td><td colspan="4">${oi(t.notes||"--")}</td></tr>
    <tr></tr>
    <tr>${c.map(h=>`<th>${oi(h)}</th>`).join("")}</tr>
    ${f||`<tr><td colspan="${c.length}" style="border:1px solid #b8c7da;padding:10px;">No hay componentes registrados.</td></tr>`}
  </table>
</body>
</html>`},createAircraftPdf(t){const r=[];let a=[],l=561;const c=()=>{a.length&&r.push(a.join(`
`)),a=[],l=561},o=me=>{l-me<34&&c()},d=(me,Oe,Xe,$,oe)=>{a.push(`${oe.join(" ")} rg ${me} ${Oe} ${Xe} ${$} re f`)},f=(me,Oe,Xe,$=9,oe="F1",Ee=[.11,.17,.23])=>{a.push(`${Ee.join(" ")} rg BT /${oe} ${$} Tf ${Oe} ${Xe} Td (${q1(me)}) Tj ET`)},h=(me,Oe,Xe,$)=>{a.push(`0.72 w 0.70 0.77 0.86 RG ${me} ${Oe} m ${Xe} ${$} l S`)},m=(me,Oe=34,Xe=9,$="F1",oe=13,Ee)=>{o(oe),f(me,Oe,l,Xe,$,Ee),l-=oe},x=(me,Oe,Xe,$,oe=9)=>{lf(`${me}: ${Oe||"--"}`,$).forEach(Ke=>m(Ke,Xe,oe))},p=Array.isArray(t.rows)?t.rows:[],g=p.filter(me=>this.getStatus(me)==="CRITICO").length,_=p.filter(me=>this.getStatus(me)==="ALERTA").length,M=p.filter(me=>this.getStatus(me)==="OK").length,D=p.reduce((me,Oe)=>me+this.rowAssignedHours(Oe),0),S=p.reduce((me,Oe)=>me+this.rowConsumedHours(Oe),0),E=p.reduce((me,Oe)=>me+this.rowRemainingHours(Oe),0),y=p.map(me=>({row:me,dueDate:sn(me.due)})).filter(me=>me.dueDate).sort((me,Oe)=>me.dueDate-Oe.dueDate)[0],A=g>0?"CRITICO":_>0?"ALERTA":p.length?"OPERATIVO":"SIN DATOS";d(34,l-7,774,30,[.04,.23,.47]),f("DIVMAAER - Control de Calidad",46,l+3,12,"F2",[1,1,1]),l-=40,d(34,l-8,774,27,[.86,.92,1]),f(`Reporte de Aeronave: ${t.code}`,46,l+2,13,"F2",[.04,.23,.47]),l-=34,m(t.name||"--",34,11,"F1",16,[.25,.31,.38]),h(34,l+3,808,l+3),l-=12,m("Resumen operativo",34,13,"F2",18,[.04,.23,.47]),m(`Fecha de reporte: ${Bi(new Date)}`,34,9,"F1",13);const b=A==="CRITICO"?[.61,.11,.11]:A==="ALERTA"?[.48,.32,0]:[.08,.42,.23];m(`Estado general: ${A}`,34,9,"F2",13,b),m(`Componentes registrados: ${p.length} | Operativos: ${M} | Alertas: ${_} | Criticos: ${g}`,34,9,"F1",13),m(`TBO asignado: ${this.formatMetric(D)} h | Consumido: ${this.formatMetric(S)} h | Remanente: ${this.formatMetric(E)} h`,34,9,"F1",13),m(`Proximo vencimiento: ${y?`${y.row.component||"Componente"} (${y.row.due})`:"--"}`,34,9,"F1",16),x("Notas",t.notes,34,110,9),l-=6,m("Componentes",34,13,"F2",18,[.04,.23,.47]),p.length===0&&m("No hay componentes registrados para esta aeronave.",34,9,"F1",13);const C=14.2,I=[{x:46,width:240},{x:300,width:240},{x:554,width:220}],U=12,z=me=>{const Oe=this.usageFieldLabels(me),Xe=this.usageFieldValues(me);return[["Componente",me.component||"--"],["Serie",me.series||"--"],["Fecha fabricacion",me.manufactureDate||"--"],["Taller",me.workshop||"--"],["Ultimo Overhaul",me.overhaul||"--"],["Vencimiento TCN",this.tcnDue(me)],["Asignado TBO hrs",me.assignedTboHours||me.assigned||"--"],["Asignado TBO anos",me.assignedTboYears||"--"],["Consumido TBO hrs",me.consumedTboHours||me.consumed||"--"],["Consumido TBO anos",me.consumedTboYears||"--"],["Remanente TBO hrs",me.remainingTboHours||me.remaining||"--"],["Remanente TBO anos",me.remainingTboYears||"--"],["Asignado TSN hrs",me.assignedTsnHours||"--"],["Asignado TCN anos",me.assignedTsnYears||"--"],["Consumido TSN hrs",me.consumedTsnHours||"--"],["Consumido TSN anos",me.consumedTsnYears||"--"],["Remanente TSN hrs",me.remainingTsnHours||"--"],["Remanente TCN anos",me.remainingTsnYears||"--"],[Oe.startsTsn,Xe.startsTsn],[Oe.gasTsn,Xe.gasTsn],[Oe.startsTbo,Xe.startsTbo],[Oe.gasTbo,Xe.gasTbo],["Estado",this.getStatus(me)],["Notas",me.notes||"--"]]};p.forEach((me,Oe)=>{const Xe=z(me),$=Xe.map(([he,pe],te)=>{const Me=I[te%I.length],P=Math.floor(te/I.length),De=Me.x+86,ye=Math.max(8,Math.floor((Me.width-92)/4.2)),w=lf(pe,ye);return{label:he,value:pe,fieldIndex:te,column:Me,rowNumber:P,valueX:De,lines:w}}),oe=Math.ceil(Xe.length/I.length),Ee=Array.from({length:oe},(he,pe)=>{const te=Math.max(1,...$.filter(Me=>Me.rowNumber===pe).map(Me=>Me.lines.length));return Math.max(U,te*8.4+3.6)}),Ke=Ee.reduce((he,pe,te)=>(he[te]=te===0?0:he[te-1]+Ee[te-1],he),[]),Ue=Ee.reduce((he,pe)=>he+pe,0),R=41+Ue+C;o(R);const L=this.getStatus(me),W=L==="CRITICO"?[.61,.11,.11]:L==="ALERTA"?[.8,.53,0]:[.08,.42,.23],le=L==="CRITICO"?[1,.92,.92]:L==="ALERTA"?[1,.97,.84]:[.95,.98,1],ie=l;d(34,ie-9,774,22,W),f(`Componente ${Oe+1}: ${me.component||"Sin nombre"}`,46,ie-1,9.2,"F2",[1,1,1]),f(L,740,ie-1,9.2,"F2",[1,1,1]);const J=ie-31,ge=Ue+10;d(34,J-ge+12,774,ge,le),h(34,ie+13,808,ie+13),h(34,J-ge+12,808,J-ge+12),$.forEach(({label:he,valueX:pe,column:te,rowNumber:Me,lines:P})=>{const De=J-Ke[Me],ye=he==="Estado",w=ye?L==="CRITICO"?[.61,.11,.11]:L==="ALERTA"?[.48,.32,0]:[.08,.42,.23]:[.11,.17,.23];f(`${he}:`,te.x,De,7.4,"F2",[.04,.23,.47]),P.forEach((v,N)=>{f(v,pe,De-N*8.4,7.4,ye?"F2":"F1",w)})}),l=J-ge+12-C-13}),r.push(a.join(`
`));const K=[],B=me=>(K.push(me),K.length),X=B("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),ne=B("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"),H=[],ae=r.map(me=>B(`<< /Length ${me.length} >>
stream
${me}
endstream`)),j=K.length+r.length+1;ae.forEach(me=>{const Oe=B(`<< /Type /Page /Parent ${j} 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 ${X} 0 R /F2 ${ne} 0 R >> >> /Contents ${me} 0 R >>`);H.push(Oe)}),B(`<< /Type /Pages /Kids [${H.map(me=>`${me} 0 R`).join(" ")}] /Count ${H.length} >>`);const ee=B(`<< /Type /Catalog /Pages ${j} 0 R >>`);let ce=`%PDF-1.4
`;const Ae=[0];K.forEach((me,Oe)=>{Ae.push(ce.length),ce+=`${Oe+1} 0 obj
${me}
endobj
`});const ze=ce.length;return ce+=`xref
0 ${K.length+1}
0000000000 65535 f 
`,Ae.slice(1).forEach(me=>{ce+=`${String(me).padStart(10,"0")} 00000 n 
`}),ce+=`trailer
<< /Size ${K.length+1} /Root ${ee} 0 R >>
startxref
${ze}
%%EOF`,ce},pct(t){const e=Math.max(this.metrics.total,1);return`${Math.round(t/e*100)}%`},isNegativeTboYears(t){const e=String(t.remainingTboYears||"").trim(),n=sn(e);return n?n<Kt:pn(e)<0},isNegativeTboHours(t){return this.rowRemainingHours(t)<0},tcnDue(t){return of(t.manufactureDate,t.assignedTsnYears)||"--"},isExpiredTcnDue(t){const e=sn(of(t.manufactureDate,t.assignedTsnYears));return!!(e&&e<Kt)},isOverAssignedTcnYears(t){if($a(t.assignedTsnYears))return!1;const e=pn(t.assignedTsnYears),n=pn(xc(t.manufactureDate));return e>0&&n>e},getStatus(t){if(vr(t.overhaul))return"CRITICO";const e=this.rowRemainingHours(t),n=sn(t.due);if(e<0||n&&n<Kt)return"CRITICO";const i=this.rowAssignedHours(t),s=n?Math.floor((n-Kt)/864e5):null;return s!==null&&s<=180||i>0&&e<=i*.15?"ALERTA":"OK"},getStatusReason(t){if(vr(t.overhaul))return"sin overhaul";if(this.rowRemainingHours(t)<0)return"TBO hrs vencido";const n=sn(t.due);return n&&n<Kt?"fecha vencida":""},getStatusLabel(t){const e=this.getStatus(t),n=e==="CRITICO"?this.getStatusReason(t):"";return n?`${e}: ${n}`:e},statusClass(t){const e=this.getStatus(t);return e==="CRITICO"?"critical":e==="ALERTA"?"warn":"ok"},navigate(t,e=""){var n;this.activeView=t,this.activeMenuLabel=e||((n=this.menuItems.find(i=>i.target===t))==null?void 0:n.label)||"Dashboard",this.setMobileMenuOpen(!1),this.$nextTick(()=>{const i=document.getElementById(t);i&&this.highlightAndScroll(i)})},highlightAndScroll(t){t.scrollIntoView({behavior:"smooth",block:"start"}),t.classList.add("jump-highlight"),window.setTimeout(()=>t.classList.remove("jump-highlight"),1200)},async openAircraft(t){t&&(this.fleet.selectedId=t,await this.persistFleet(),this.navigate("detalle-aeronave","Aeronaves"))},async changeAircraft(t){const e=t.target.value;this.fleet.aircrafts.some(n=>n.id===e)&&this.fleet.selectedId!==e&&(this.fleet.selectedId=e,await this.persistFleet())},startAircraftEdit(t){if(!this.isOwner){window.alert("Solo el propietario puede editar aeronaves.");return}this.editingAircraftId=t.id,this.editingAircraftDraft={code:t.code,name:t.name,notes:t.notes||""}},cancelAircraftEdit(){this.editingAircraftId="",this.editingAircraftDraft={code:"",name:"",notes:""}},async saveAircraftEdit(t){if(!this.isOwner){window.alert("Solo el propietario puede editar aeronaves.");return}const e=this.fleet.aircrafts.find(l=>l.id===t),n=this.editingAircraftDraft.code.trim().toUpperCase(),i=this.editingAircraftDraft.name.trim(),s=this.editingAircraftDraft.notes.trim();if(!e||!n||!i){window.alert("Ingresa n° cola y modelo para guardar la aeronave.");return}if(this.fleet.aircrafts.some(l=>l.id!==t&&l.code.toUpperCase()===n)){window.alert("Ese n° de cola ya existe.");return}e.code=n,e.name=i,e.notes=s,this.cancelAircraftEdit(),this.recordSystemChange("Aeronave actualizada",`${n} - ${i}`,n),await this.persistFleet()||window.alert("La aeronave se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},aircraftIndex(t){return this.fleet.aircrafts.findIndex(e=>e.id===t)},startAircraftDrag(t,e){if(!this.isOwner||this.editingAircraftId===e){t.preventDefault();return}this.draggingAircraftId=e,t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",e)},async dropAircraft(t,e){if(!this.isOwner)return;const n=t.dataTransfer.getData("text/plain")||this.draggingAircraftId,i=this.aircraftIndex(n),s=this.aircraftIndex(e);if(i<0||s<0||i===s){this.finishAircraftDrag();return}const r=[...this.fleet.aircrafts],[a]=r.splice(i,1);r.splice(s,0,a),this.fleet.aircrafts=r,this.finishAircraftDrag(),this.recordSystemChange("Aeronaves reordenadas",`${a.code} movida en la lista`,a.code),await this.persistFleet()||window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},finishAircraftDrag(){this.draggingAircraftId=""},async createAircraft(){if(!this.isOwner){window.alert("Solo el propietario puede crear aeronaves.");return}const t=this.newAircraft.code.trim().toUpperCase(),e=this.newAircraft.name.trim(),n=this.newAircraft.notes.trim();if(!t||!e){window.alert("Ingresa n° cola y modelo para crear la aeronave.");return}if(this.fleet.aircrafts.some(c=>c.code.toUpperCase()===t)){window.alert("Ese codigo ya existe.");return}const s=`${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${Date.now()}`,r=window.scrollX,a=window.scrollY;this.fleet.aircrafts.push({id:s,code:t,name:e,notes:n,rows:[],flights:[]}),this.fleet.selectedId=s,this.newAircraft.code="",this.newAircraft.name="",this.newAircraft.notes="",this.recordSystemChange("Aeronave creada",`${t} - ${e}`,t);const l=await this.persistFleet();this.$nextTick(()=>window.scrollTo(r,a)),l||window.alert("La aeronave se creo localmente, pero Firebase no la pudo sincronizar. Revisa reglas y login.")},canDeleteAircraft(t){return this.isOwner&&!!t},async deleteAircraft(t){if(!this.isOwner){window.alert("Solo el propietario puede eliminar aeronaves.");return}const e=this.fleet.aircrafts.find(s=>s.id===t);if(!this.canDeleteAircraft(e)){window.alert("No se puede eliminar esta aeronave.");return}if(!window.confirm(`Deseas eliminar la aeronave ${e.code}?`))return;this.addToTrash("aircraft",e,e,`${e.code} - ${e.name}`),this.fleet.aircrafts=this.fleet.aircrafts.filter(s=>s.id!==t),this.fleet.selectedId===t&&(this.fleet.selectedId=this.fleet.aircrafts[0]?this.fleet.aircrafts[0].id:""),this.recordSystemChange("Aeronave eliminada",`${e.code} - ${e.name}`,e.code),await this.persistFleet()||window.alert("La aeronave se elimino localmente, pero Firebase no pudo sincronizar el cambio.")},getComponentTemplate(t="generic"){const e={component:"Nuevo componente",partNumber:"",series:"",manufactureDate:"",workshop:"",overhaul:Bi(Kt),assigned:"0",consumed:"0",remaining:"0",assignedTboHours:"0",assignedTboYears:"1",consumedTboHours:"0",consumedTboYears:or(),assignedTsnHours:"0",assignedTsnYears:"1",consumedTsnHours:"0",consumedTsnYears:or(),remainingTboHours:"0",remainingTboYears:"0",remainingTsnHours:"0",remainingTsnYears:"",motorStartsTsn:"",gasHoursTsn:"",motorStartsTbo:"",gasHoursTbo:"",apuStartsTsn:"",apuGasHoursTsn:"",apuStartsTbo:"",apuGasHoursTbo:"",notes:"",due:vc(Bi(Kt),"1")};return t==="apu-tg-16m"?{...e,component:"APU TG-16M",assignedTboYears:"",assignedTsnYears:"",remainingTsnYears:"",due:""}:e},async addRow(t="generic"){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}if(!this.currentAircraft)return;this.componentAddMenuOpen=!1;const e=Fi(this.getComponentTemplate(t));this.currentAircraft.rows.push(e),this.recordSystemChange("Componente agregado",`${this.currentAircraft.code}: ${e.component||"Nuevo componente"}`),await this.persistFleet()},startRowDrag(t,e){if(!this.isOwner){t.preventDefault();return}this.draggingRowIndex=e,t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",String(e))},async dropRow(t){if(!this.isOwner||!this.currentAircraft||!Array.isArray(this.currentAircraft.rows)){this.finishRowDrag();return}if(this.draggingRowIndex===null)return;const e=Number(this.draggingRowIndex);if(!Number.isInteger(e)||e<0||t<0||t>=this.currentAircraft.rows.length||e===t){this.finishRowDrag();return}const n=[...this.currentAircraft.rows],[i]=n.splice(e,1);n.splice(t,0,i),this.currentAircraft.rows=n,this.finishRowDrag(),this.recordSystemChange("Componentes reordenados",`${i.component||"Sin nombre"} movido en ${this.currentAircraft.code}`),await this.persistFleet()||window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},finishRowDrag(){this.draggingRowIndex=null},async resetDb(){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}!window.confirm("Deseas restaurar la base de datos original?")||!this.currentAircraft||(this.currentAircraft.rows=this.currentAircraft.id==="pnp-501"?_r(dp).map(Fi):[],this.recordSystemChange("Base de datos restaurada",`${this.currentAircraft.code}: datos restaurados`),await this.persistFleet())},async deleteRow(t){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}if(!this.currentAircraft||!Array.isArray(this.currentAircraft.rows)||t<0||t>=this.currentAircraft.rows.length)return;const e=this.currentAircraft.rows[t],n=e&&e.component?e.component:"este componente";window.confirm(`Deseas eliminar ${n}?`)&&(this.addToTrash("component",e,this.currentAircraft,n),this.currentAircraft.rows.splice(t,1),this.recordSystemChange("Componente eliminado",`${this.currentAircraft.code}: ${n}`),await this.persistFleet())},async restoreTrashItem(t){if(!this.isOwner){window.alert("Solo el propietario puede restaurar elementos.");return}const e=ws(this.fleet.trash),n=e.find(s=>s.id===t);if(!n){window.alert("Este elemento ya no esta disponible en la papelera."),this.fleet.trash=e,await this.persistFleet();return}if(n.type==="aircraft"){const s={...n.data,id:n.data.id||`${Zi(n.aircraftCode||n.name)}-${Date.now()}`,rows:Array.isArray(n.data.rows)?n.data.rows.map(Fi):[]},r=this.fleet.aircrafts.some(a=>a.id===s.id);s.id=r?`${s.id}-${Date.now()}`:s.id,this.fleet.aircrafts.push(s),this.fleet.selectedId=s.id,this.recordSystemChange("Aeronave restaurada",`${s.code} - ${s.name}`,s.code)}else{const s=this.fleet.aircrafts.find(r=>r.id===n.aircraftId)||this.fleet.aircrafts.find(r=>r.code===n.aircraftCode)||this.currentAircraft;if(!s){window.alert("No hay aeronave disponible para restaurar el componente.");return}s.rows.push(Fi(n.data)),this.fleet.selectedId=s.id,this.recordSystemChange("Componente restaurado",`${s.code}: ${n.name}`)}this.fleet.trash=e.filter(s=>s.id!==t),await this.persistFleet()||window.alert("El elemento se restauro localmente, pero Firebase no pudo sincronizar el cambio.")},setMobileMenuOpen(t){this.mobileMenuOpen=t},handleResize(){window.innerWidth>760&&this.setMobileMenuOpen(!1)},getAuthErrorMessage(t){const e=t&&t.code?t.code:"";return e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Correo o contrasena incorrectos.":e==="auth/too-many-requests"?"Demasiados intentos. Espera un momento y vuelve a probar.":e==="auth/operation-not-allowed"?"Activa Email/Password en Firebase Authentication.":e==="auth/weak-password"?"La contrasena debe tener al menos 6 caracteres.":e==="auth/email-already-in-use"?"Ese correo ya existe. Usa Ingresar o restablece la contrasena.":e==="auth/invalid-email"?"Ingresa un correo valido.":"No se pudo iniciar sesion con correo."},async createEmailUser(){if(!this.authReady)return this.updateLoginHint("Firebase Auth no esta disponible.",!0),!1;if(!this.loginEmail||!this.loginPassword)return this.updateLoginHint("Ingresa correo y contrasena para crear la cuenta.",!0),!1;try{return this.authBusy=!0,await window.firebase.auth().createUserWithEmailAndPassword(this.loginEmail,this.loginPassword),this.loginPassword="",this.updateLoginHint("Cuenta creada e ingreso correcto."),!0}catch(t){return console.error("Email sign-up error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0),!1}finally{this.authBusy=!1}},async sendPasswordReset(){if(!this.authReady){this.updateLoginHint("Firebase Auth no esta disponible.",!0);return}if(!this.loginEmail){this.updateLoginHint("Escribe tu correo para enviar el restablecimiento.",!0);return}try{this.authBusy=!0,await window.firebase.auth().sendPasswordResetEmail(this.loginEmail),this.updateLoginHint("Te enviamos un correo para restablecer la contrasena.")}catch(t){console.error("Password reset error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0)}finally{this.authBusy=!1}},async signInWithEmail(){if(!this.authReady){this.updateLoginHint("Firebase Auth no esta disponible.",!0);return}if(!this.loginEmail||!this.loginPassword){this.updateLoginHint("Ingresa correo y contrasena.",!0);return}try{this.authBusy=!0,await window.firebase.auth().signInWithEmailAndPassword(this.loginEmail,this.loginPassword),this.loginPassword="",this.updateLoginHint("Ingreso correcto con correo.")}catch(t){console.error("Email sign-in error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0)}finally{this.authBusy=!1}},async signOut(){if(!this.authReady){this.currentUser=null,this.isOwner=!1;return}await window.firebase.auth().signOut()},async initAuth(){if(!Y1()){this.updateLoginHint("Configura Firebase Auth para iniciar sesion.",!0);return}try{await ml("https://www.gstatic.com/firebasejs/10.12.3/firebase-app-compat.js"),await ml("https://www.gstatic.com/firebasejs/10.12.3/firebase-auth-compat.js"),await ml("https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore-compat.js")}catch(t){console.error("Firebase SDK load error:",t),this.updateLoginHint("Firebase Auth no esta disponible.",!0),this.updateCloudStatus("Sin conexion",!0,this.getFirebaseErrorMessage(t));return}if(!window.firebase||!window.firebase.firestore){this.updateLoginHint("Firebase Auth no esta disponible.",!0),this.updateCloudStatus("Sin Firebase",!0);return}window.firebase.apps.length||window.firebase.initializeApp(up),this.authReady=!0,this.dbReady=!0,window.firebase.auth().onAuthStateChanged(async t=>{if(this.currentUser=t,this.isOwner=!1,!t||t.isAnonymous){this.firestoreUnsubscribe&&(this.firestoreUnsubscribe(),this.firestoreUnsubscribe=null),this.updateCloudStatus("Requiere login"),this.updateLoginHint("Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.");return}const e=(t.email||"").toLowerCase();let n="";try{n=(await t.getIdTokenResult()).claims.role||""}catch(i){console.warn("No se pudieron leer los claims de Auth:",i)}this.isOwner=n==="editor"||K1(e),t&&!this.isOwner&&this.updateLoginHint("Ingreso autenticado en modo solo lectura."),t&&this.isOwner&&this.updateLoginHint("Ingreso autenticado en modo editor."),await this.loadFleetFromFirestore(),this.subscribeFleetFromFirestore()})}}},Z1={key:0,class:"login-screen"},J1={id:"three-bg",ref:"threeBg","aria-hidden":"true"},Q1=["aria-label","aria-pressed"],j1=["disabled"],eT={class:"password-field"},tT=["type","disabled"],nT=["disabled"],iT=["src"],sT={class:"login-actions"},rT=["disabled"],aT=["src"],oT=["disabled"],lT=["src"],cT=["disabled"],uT={key:1,class:"layout"},dT={class:"brand"},fT={class:"brand-sub"},hT=["aria-label","title"],pT=["src"],mT={id:"sidebar-menu",class:"menu"},gT=["href","onClick"],_T={class:"menu-icon","aria-hidden":"true"},vT=["src"],xT={class:"menu-label"},ST={class:"content"},bT={class:"topbar"},MT={class:"topbar-left"},yT=["src"],TT={class:"title-wrap"},ET={class:"top-actions"},AT=["aria-label","aria-pressed"],wT=["title"],CT={class:"chip aircraft-chip"},RT=["value","disabled"],PT=["value"],DT={class:"chip date-chip"},IT=["src"],LT=["title"],UT=["src"],NT=["title"],FT=["title"],OT={class:"auth-status"},BT=["src"],kT=["src"],VT={id:"aeronaves",class:"view"},HT={class:"panel"},zT={class:"aircrafts-layout"},GT={class:"aircraft-list"},WT=["draggable","onDragstart","onDrop"],XT={key:0,class:"aircraft-notes"},qT={class:"aircraft-actions"},YT=["disabled","onClick"],KT=["src"],$T=["onClick"],ZT=["src"],JT=["disabled","onClick"],QT=["src"],jT=["onClick"],eE=["aria-label","title","onClick"],tE=["src"],nE=["onClick"],iE=["src"],sE={key:0,class:"empty-note"},rE=["disabled"],aE=["disabled"],oE=["disabled"],lE=["disabled"],cE=["src"],uE={key:3,id:"biblioteca",class:"panel view"},dE={class:"library-tabs","aria-label":"Bibliotecas por aeronave"},fE=["href","aria-label"],hE={key:0,id:"buscar",class:"panel search-panel view"},pE={class:"search-head"},mE={class:"search-total"},gE={class:"search-field"},_E=["src"],vE={class:"table-btn search-submit-btn",type:"submit"},xE=["src"],SE={key:0,class:"search-feedback"},bE={key:1,class:"search-results"},ME=["onClick"],yE={class:"search-result-main"},TE={key:2,class:"empty-note"},EE={key:1,id:"dashboard",ref:"dashboard",class:"grid-kpi view"},AE={class:"kpi-head"},wE={class:"kpi-icon","aria-hidden":"true"},CE=["src"],RE={class:"kpi-value"},PE={class:"kpi-head"},DE={class:"kpi-icon","aria-hidden":"true"},IE=["src"],LE={class:"kpi-value"},UE={class:"kpi-meta"},NE={class:"kpi-progress"},FE={class:"kpi-head"},OE={class:"kpi-icon","aria-hidden":"true"},BE=["src"],kE={class:"kpi-value"},VE={class:"kpi-meta"},HE={class:"kpi-progress"},zE={class:"kpi-head"},GE={class:"kpi-icon","aria-hidden":"true"},WE=["src"],XE={class:"kpi-value"},qE={class:"kpi-meta"},YE={class:"kpi-progress"},KE={class:"kpi-risk"},$E={class:"risk-copy"},ZE={key:2,id:"main-grid-view",class:"main-grid view"},JE={class:"panel-sub"},QE={class:"plane-title"},jE={class:"meta-list"},eA={class:"state-pill"},tA={class:"progress-title"},nA={class:"progress"},iA={class:"resource-chart"},sA={class:"resource-row-head"},rA={class:"resource-name"},aA=["aria-label"],oA={class:"resource-values"},lA={class:"icon-heading"},cA=["src"],uA={class:"events"},dA={key:3,id:"componentes",class:"analytics-grid view"},fA={class:"panel analytics-panel"},hA={class:"donut-layout"},pA={class:"donut-center"},mA={class:"chart-list"},gA={class:"panel analytics-panel trend-panel"},_A={class:"trend-chart"},vA={class:"trend-axis-label top"},xA={viewBox:"0 0 600 180",role:"img","aria-label":"Tendencia de consumo y remanente"},SA=["y1","y2"],bA=["points"],MA=["points"],yA=["cx","cy"],TA=["cx","cy"],EA=["x"],AA={class:"panel analytics-panel"},wA={class:"donut-layout status-layout"},CA={class:"donut-center"},RA={class:"chart-list"},PA={key:4,id:"base-datos",ref:"baseDatos",class:"panel table-panel view"},DA={class:"table-title"},IA={class:"table-tools"},LA=["disabled"],UA={class:"component-add-menu"},NA=["disabled"],FA=["src"],OA={key:0,class:"component-add-options"},BA=["disabled"],kA=["src"],VA={class:"table-wrap"},HA={class:"components-table"},zA=["data-row-index","onDrop"],GA={class:"row-drag-cell sticky-order-col"},WA=["disabled","onDragstart"],XA={class:"sticky-component-col"},qA={class:"table-component"},YA=["onUpdate:modelValue","disabled","onChange"],KA=["onUpdate:modelValue","disabled","onChange"],$A=["onUpdate:modelValue","disabled","onChange"],ZA=["onUpdate:modelValue","disabled","onChange"],JA=["onUpdate:modelValue","disabled","onChange"],QA=["onUpdate:modelValue","disabled","onInput","onChange"],jA=["disabled","onClick"],e2={key:0,class:"overhaul-menu"},t2=["onClick"],n2=["onUpdate:modelValue","disabled","onInput","onChange"],i2=["onUpdate:modelValue","disabled","onInput","onChange"],s2=["onUpdate:modelValue","disabled","onInput","onChange"],r2=["onUpdate:modelValue"],a2=["onUpdate:modelValue","disabled","onInput","onChange"],o2=["onUpdate:modelValue","disabled","onInput","onChange"],l2=["onUpdate:modelValue","disabled","onInput","onChange"],c2=["onUpdate:modelValue"],u2=["onUpdate:modelValue"],d2=["onUpdate:modelValue"],f2=["onUpdate:modelValue"],h2=["onUpdate:modelValue"],p2=["onUpdate:modelValue","disabled","onChange"],m2=["onUpdate:modelValue","disabled","onChange"],g2=["onUpdate:modelValue","disabled","onChange"],_2=["onUpdate:modelValue","disabled","onChange"],v2=["onUpdate:modelValue","disabled","onChange"],x2=["onUpdate:modelValue","disabled","onChange"],S2=["onUpdate:modelValue","disabled","onChange"],b2=["onUpdate:modelValue","disabled","onChange"],M2=["onUpdate:modelValue","disabled","onChange"],y2=["value"],T2=["disabled","onClick"],E2=["src"],A2={key:5,id:"alertas",class:"view"},w2={class:"stats-row"},C2={class:"mini"},R2={style:{color:"var(--danger)"}},P2={class:"mini"},D2={style:{color:"var(--warn)"}},I2={class:"mini"},L2={style:{color:"var(--warn)"}},U2={class:"mini"},N2={style:{color:"var(--warn)"}},F2={class:"mini"},O2={class:"panel"},B2={class:"events"},k2={class:"event-aircraft"},V2={key:6,id:"calendario",class:"panel view"},H2={class:"icon-heading"},z2=["src"],G2={class:"events"},W2={key:7,id:"historial",class:"panel table-panel view"},X2={class:"change-log"},q2={key:0,class:"change-aircraft"},Y2={key:0,class:"empty-note"},K2={class:"table-wrap"},$2={class:"history-table"},Z2={key:8,id:"papelera",class:"panel table-panel view"},J2={class:"table-wrap"},Q2={class:"trash-table"},j2=["disabled","onClick"],ew=["src"],tw={key:0},nw={class:"dashboard-detail-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dashboard-detail-title"},iw={class:"dashboard-detail-head"},sw={class:"panel-sub"},rw={id:"dashboard-detail-title"},aw={class:"dashboard-detail-summary"},ow={class:"dashboard-component-list"},lw={key:0,class:"dashboard-component-tags"},cw={key:1,class:"empty-note"},uw={class:"table-wrap detail-table-wrap"},dw={class:"dashboard-detail-table"},fw={key:0};function hw(t,e,n,i,s,r){const a=To("MaintenanceView"),l=To("FlightsView"),c=To("AircraftDetailView");return re(),ue("div",{class:ht(["app-shell",{"sidebar-collapsed":s.sidebarCollapsed,"text-large":s.textSizeLarge}])},[r.isAuthenticated?(re(),ue("div",uT,[u("aside",{class:ht(["sidebar",{open:s.mobileMenuOpen}])},[u("div",dT,[e[76]||(e[76]=u("h2",{class:"brand-title"},"DIVMAAER",-1)),u("p",fT,G(r.currentAircraft?r.currentAircraft.code:"CONTROL DE CALIDAD"),1)]),u("button",{class:"sidebar-collapse-btn",type:"button","aria-label":s.sidebarCollapsed?"Desplegar menu lateral":"Ocultar menu lateral",title:s.sidebarCollapsed?"Desplegar menu":"Ocultar menu",onClick:e[16]||(e[16]=o=>s.sidebarCollapsed=!s.sidebarCollapsed)},[u("img",{class:"btn-icon",src:s.sidebarCollapsed?s.icons.expand:s.icons.collapse,alt:"","aria-hidden":"true"},null,8,pT)],8,hT),u("nav",mT,[(re(!0),ue(tt,null,vt(s.menuItems,o=>(re(),ue("a",{key:o.label,class:ht(["menu-item",{active:s.activeMenuLabel===o.label}]),href:`#${o.target}`,onClick:ct(d=>r.navigate(o.target,o.label),["prevent"])},[u("span",_T,[u("img",{src:o.icon,alt:""},null,8,vT)]),u("span",xT,G(o.label),1)],10,gT))),128))]),e[77]||(e[77]=u("div",{class:"profile"},[u("b",null,"Marlon Chuquino"),ve(" Administrador ")],-1))],2),u("div",{class:ht(["mobile-menu-backdrop",{open:s.mobileMenuOpen}]),onClick:e[17]||(e[17]=o=>r.setMobileMenuOpen(!1))},null,2),u("main",ST,[u("header",bT,[u("div",MT,[u("button",{class:"mobile-menu-btn",type:"button","aria-label":"Abrir menu",onClick:e[18]||(e[18]=o=>r.setMobileMenuOpen(!s.mobileMenuOpen))},[u("img",{class:"btn-icon",src:s.icons.menu,alt:"","aria-hidden":"true"},null,8,yT)]),e[78]||(e[78]=u("div",{class:"topbar-brand"},[u("p",{class:"topbar-kicker"},"CONTROL DE CALIDAD"),u("h1",null,"Sistema de Gestión de Recursos Aeronáuticos")],-1))]),u("div",TT,[u("p",null,"Dashboard tecnico · "+G(r.currentAircraft?r.currentAircraft.code:"--"),1)]),u("div",ET,[u("button",{class:"chip theme-toggle",type:"button","aria-label":s.theme==="dark"?"Activar modo día":"Activar modo noche","aria-pressed":s.theme==="light",onClick:e[19]||(e[19]=(...o)=>r.toggleTheme&&r.toggleTheme(...o))},G(s.theme==="dark"?"☀ Modo día":"☾ Modo noche"),9,AT),u("button",{class:"chip text-size-btn",type:"button",title:s.textSizeLarge?"Achicar letras":"Agrandar letras",onClick:e[20]||(e[20]=o=>s.textSizeLarge=!s.textSizeLarge)},G(s.textSizeLarge?"A-":"A+"),9,wT),u("label",CT,[e[79]||(e[79]=u("span",{class:"sr-only"},"Seleccionar aeronave",-1)),u("select",{value:s.fleet.selectedId,disabled:!s.fleet.aircrafts.length,onChange:e[21]||(e[21]=(...o)=>r.changeAircraft&&r.changeAircraft(...o))},[(re(!0),ue(tt,null,vt(s.fleet.aircrafts,o=>(re(),ue("option",{key:o.id,value:o.id},G(o.code)+" — "+G(o.name),9,PT))),128))],40,RT)]),u("div",DT,[u("img",{class:"chip-icon",src:s.icons.calendar,alt:"","aria-hidden":"true"},null,8,IT),ve(" "+G(r.todayLabel),1)]),u("div",{class:ht(["chip firebase-chip",{"sync-error":s.cloudStatusError}]),title:s.cloudErrorMessage||s.cloudStatus},[u("img",{class:"chip-icon",src:s.icons.sync,alt:"","aria-hidden":"true"},null,8,UT),u("span",null,"Firebase "+G(r.cloudStatusText),1)],10,LT),u("div",{class:"chip sync-info-chip",title:`Fuente: ${r.syncSourceText}`},[u("span",{class:ht(["sync-source-dot",{remote:s.syncSource==="remote"}])},null,2),u("span",null,"Últ. sync: "+G(r.lastSyncLabel),1)],8,NT),u("div",{class:"auth-box",title:s.authHint},[u("span",OT,[u("img",{class:"btn-icon",src:s.icons.user,alt:"","aria-hidden":"true"},null,8,BT),ve(G(r.authStatus),1)]),u("button",{class:"auth-btn",type:"button",onClick:e[22]||(e[22]=(...o)=>r.signOut&&r.signOut(...o))},[u("img",{class:"btn-icon",src:s.icons.signOut,alt:"","aria-hidden":"true"},null,8,kT),e[80]||(e[80]=ve(" Cerrar sesion ",-1))])],8,FT)])]),Pe(u("section",VT,[u("section",HT,[e[86]||(e[86]=u("h2",null,"Gestion de Aeronaves",-1)),e[87]||(e[87]=u("p",{class:"panel-sub"},"Selecciona una aeronave operativa o crea una nueva con base de datos vacia.",-1)),u("div",zT,[u("div",null,[u("div",GT,[(re(!0),ue(tt,null,vt(s.fleet.aircrafts,o=>(re(),ue("article",{key:o.id,class:ht(["aircraft-card",{active:o.id===s.fleet.selectedId,dragging:s.draggingAircraftId===o.id}]),draggable:s.isOwner&&s.editingAircraftId!==o.id,onDragstart:d=>r.startAircraftDrag(d,o.id),onDragover:e[27]||(e[27]=ct(()=>{},["prevent"])),onDrop:ct(d=>r.dropAircraft(d,o.id),["prevent"]),onDragend:e[28]||(e[28]=(...d)=>r.finishAircraftDrag&&r.finishAircraftDrag(...d))},[s.editingAircraftId===o.id?(re(),ue(tt,{key:0},[Pe(u("input",{"onUpdate:modelValue":e[23]||(e[23]=d=>s.editingAircraftDraft.code=d),class:"aircraft-edit-input",type:"text",maxlength:"30","aria-label":"N° de cola de aeronave"},null,512),[[Ve,s.editingAircraftDraft.code,void 0,{trim:!0}]]),Pe(u("input",{"onUpdate:modelValue":e[24]||(e[24]=d=>s.editingAircraftDraft.name=d),class:"aircraft-edit-input",type:"text",maxlength:"80","aria-label":"Modelo de aeronave"},null,512),[[Ve,s.editingAircraftDraft.name,void 0,{trim:!0}]]),Pe(u("textarea",{"onUpdate:modelValue":e[25]||(e[25]=d=>s.editingAircraftDraft.notes=d),class:"aircraft-edit-input aircraft-notes-input",maxlength:"240","aria-label":"Notas de aeronave",placeholder:"Notas"},null,512),[[Ve,s.editingAircraftDraft.notes,void 0,{trim:!0}]]),u("p",null,"Componentes: "+G(o.rows.length),1)],64)):(re(),ue(tt,{key:1},[u("h3",null,G(o.code),1),u("p",null,G(o.name),1),o.notes?(re(),ue("p",XT,G(o.notes),1)):je("",!0),u("p",null,"Componentes: "+G(o.rows.length),1)],64)),u("div",qT,[s.editingAircraftId===o.id?(re(),ue(tt,{key:0},[u("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:d=>r.saveAircraftEdit(o.id)},[u("img",{class:"btn-icon",src:s.icons.save,alt:"","aria-hidden":"true"},null,8,KT),e[81]||(e[81]=ve("Guardar",-1))],8,YT),u("button",{class:"table-btn",type:"button",onClick:e[26]||(e[26]=(...d)=>r.cancelAircraftEdit&&r.cancelAircraftEdit(...d))},"Cancelar")],64)):(re(),ue(tt,{key:1},[u("button",{class:"table-btn",type:"button",onClick:d=>r.openAircraft(o.id)},[u("img",{class:"btn-icon",src:s.icons.open,alt:"","aria-hidden":"true"},null,8,ZT),e[82]||(e[82]=ve("Abrir",-1))],8,$T),u("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:d=>r.startAircraftEdit(o)},[u("img",{class:"btn-icon",src:s.icons.edit,alt:"","aria-hidden":"true"},null,8,QT),e[83]||(e[83]=ve("Editar",-1))],8,JT),u("button",{class:"table-btn whatsapp-btn",type:"button",onClick:d=>r.shareAircraftWhatsApp(o)},"WhatsApp",8,jT),u("button",{class:"table-btn aircraft-download-btn",type:"button","aria-label":`Descargar PDF de ${o.code}`,title:`Descargar PDF de ${o.code}`,onClick:d=>r.downloadAircraftPdf(o)},[u("img",{class:"btn-icon",src:s.icons.download,alt:"","aria-hidden":"true"},null,8,tE)],8,eE)],64)),r.canDeleteAircraft(o)?(re(),ue("button",{key:2,class:"table-btn danger-btn",type:"button",onClick:d=>r.deleteAircraft(o.id)},[u("img",{class:"btn-icon",src:s.icons.delete,alt:"","aria-hidden":"true"},null,8,iE),e[84]||(e[84]=ve(" Eliminar ",-1))],8,nE)):je("",!0)])],42,WT))),128))]),s.fleet.aircrafts.length===0?(re(),ue("p",sE,"No hay aeronaves registradas.")):je("",!0)]),u("form",{class:"aircraft-form",onSubmit:e[32]||(e[32]=ct((...o)=>r.createAircraft&&r.createAircraft(...o),["prevent"]))},[Pe(u("input",{"onUpdate:modelValue":e[29]||(e[29]=o=>s.newAircraft.code=o),type:"text",maxlength:"30",placeholder:"Codigo (ej. PNP-700)",disabled:!s.isOwner},null,8,rE),[[Ve,s.newAircraft.code,void 0,{trim:!0}]]),Pe(u("input",{"onUpdate:modelValue":e[30]||(e[30]=o=>s.newAircraft.name=o),type:"text",maxlength:"80",placeholder:"Nombre (ej. Mi-171Sh)",disabled:!s.isOwner},null,8,aE),[[Ve,s.newAircraft.name,void 0,{trim:!0}]]),Pe(u("textarea",{"onUpdate:modelValue":e[31]||(e[31]=o=>s.newAircraft.notes=o),maxlength:"240",placeholder:"Notas de la aeronave",disabled:!s.isOwner},null,8,oE),[[Ve,s.newAircraft.notes,void 0,{trim:!0}]]),u("button",{class:"table-btn",type:"submit",disabled:!s.isOwner},[u("img",{class:"btn-icon",src:s.icons.add,alt:"","aria-hidden":"true"},null,8,cE),e[85]||(e[85]=ve("Crear aeronave",-1))],8,lE),u("p",{class:ht(["readonly-note",{visible:!s.isOwner}])},"Solo el propietario puede crear aeronaves.",2)],32)])])],512),[[Mg,s.activeView==="aeronaves"]]),s.activeView==="mantenimiento"?(re(),ba(a,{key:0,aircrafts:s.fleet.aircrafts,"selected-id":s.fleet.selectedId,"can-edit":s.isOwner,"cloud-status":s.cloudStatus,"cloud-error":s.cloudStatusError,"cloud-error-message":s.cloudErrorMessage,onSave:r.saveMaintenance},null,8,["aircrafts","selected-id","can-edit","cloud-status","cloud-error","cloud-error-message","onSave"])):je("",!0),s.activeView==="vuelos"?(re(),ba(l,{key:s.fleet.selectedId,aircrafts:s.fleet.aircrafts,"selected-id":s.fleet.selectedId,"can-edit":s.isOwner,onSave:r.saveFlights},null,8,["aircrafts","selected-id","can-edit","onSave"])):je("",!0),s.activeView==="detalle-aeronave"&&r.currentAircraft?(re(),ba(c,{key:r.currentAircraft.id,aircraft:r.currentAircraft,"can-edit":s.isOwner,onBack:e[33]||(e[33]=o=>r.navigate("aeronaves","Aeronaves")),onOpenFlights:e[34]||(e[34]=o=>r.navigate("vuelos","Vuelos")),onSaveDetails:r.saveAircraftDetails},null,8,["aircraft","can-edit","onSaveDetails"])):je("",!0),s.activeView==="biblioteca"?(re(),ue("section",uE,[e[89]||(e[89]=u("h2",null,"Biblioteca",-1)),e[90]||(e[90]=u("p",{class:"panel-sub"},"Selecciona una aeronave para abrir su biblioteca en Google Drive. Los enlaces se abren en una pestaña nueva.",-1)),u("nav",dE,[(re(!0),ue(tt,null,vt(s.libraries,o=>(re(),ue("a",{key:o.name,class:"library-tab",href:o.url,target:"_blank",rel:"noopener noreferrer","aria-label":`${o.name}: abrir biblioteca en una pestaña nueva`},[u("span",null,G(o.name),1),e[88]||(e[88]=u("span",{"aria-hidden":"true"},"↗",-1))],8,fE))),128))])])):je("",!0),s.activeView!=="aeronaves"?(re(),ue(tt,{key:4},[s.activeView==="buscar"?(re(),ue("section",hE,[u("div",pE,[e[91]||(e[91]=u("div",null,[u("h2",null,"Buscar componente"),u("p",{class:"panel-sub"},"Escribe el nombre del componente o el numero de serie.")],-1)),u("span",mE,G(r.searchResults.length)+" resultado"+G(r.searchResults.length===1?"":"s"),1)]),u("form",{class:"search-form",onSubmit:e[37]||(e[37]=ct((...o)=>r.submitComponentSearch&&r.submitComponentSearch(...o),["prevent"]))},[u("div",gE,[u("img",{class:"search-field-icon",src:s.icons.search,alt:"","aria-hidden":"true"},null,8,_E),Pe(u("input",{"onUpdate:modelValue":e[35]||(e[35]=o=>s.searchQuery=o),type:"search",autocomplete:"off",placeholder:"Componente o numero de serie","aria-label":"Buscar por componente o numero de serie",onInput:e[36]||(e[36]=o=>s.searchFeedback="")},null,544),[[Ve,s.searchQuery,void 0,{trim:!0}]])]),u("button",vE,[u("img",{class:"btn-icon",src:s.icons.search,alt:"","aria-hidden":"true"},null,8,xE),e[92]||(e[92]=ve(" Buscar ",-1))])],32),s.searchFeedback?(re(),ue("p",SE,G(s.searchFeedback),1)):je("",!0),r.searchResults.length>0?(re(),ue("div",bE,[(re(!0),ue(tt,null,vt(r.searchResults,o=>(re(),ue("button",{key:o.key,class:"search-result",type:"button",onClick:d=>r.openSearchResult(o)},[u("span",{class:ht(["component-logo",o.categoryClass])},G(o.logo),3),u("span",yE,[u("strong",null,G(o.component),1),u("small",null,G(o.aircraftCode)+" · Serie "+G(o.series),1)]),u("span",{class:ht(["status",o.statusClass])},G(o.status),3)],8,ME))),128))])):r.normalizedSearchQuery?(re(),ue("p",TE,"No se encontraron componentes con ese nombre o serie.")):je("",!0)])):je("",!0),s.activeView==="dashboard"?(re(),ue("section",EE,[u("article",{class:"kpi kpi-info kpi-clickable",role:"button",tabindex:"0",onClick:e[38]||(e[38]=o=>r.openDashboardDetail("total")),onKeydown:[e[39]||(e[39]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[40]||(e[40]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[u("div",AE,[e[93]||(e[93]=u("p",{class:"kpi-title"},"Total Componentes",-1)),u("span",wE,[u("img",{src:s.icons.components,alt:""},null,8,CE)])]),u("p",RE,G(r.metrics.total),1),e[94]||(e[94]=u("p",{class:"kpi-meta"},[u("span",null,"Registrados"),u("strong",null,"100%")],-1)),e[95]||(e[95]=u("div",{class:"kpi-progress"},[u("span",{style:{width:"100%"}})],-1))],32),u("article",{class:"kpi kpi-danger kpi-clickable",role:"button",tabindex:"0",onClick:e[41]||(e[41]=o=>r.openDashboardDetail("critical")),onKeydown:[e[42]||(e[42]=Ft(ct(o=>r.openDashboardDetail("critical"),["prevent"]),["enter"])),e[43]||(e[43]=Ft(ct(o=>r.openDashboardDetail("critical"),["prevent"]),["space"]))]},[u("div",PE,[e[96]||(e[96]=u("p",{class:"kpi-title"},"Críticos / Overhaul",-1)),u("span",DE,[u("img",{src:s.icons.overhaul,alt:""},null,8,IE)])]),u("p",LE,G(r.metrics.critical),1),u("p",UE,[e[97]||(e[97]=u("span",null,"Requieren atención",-1)),u("strong",null,G(r.pct(r.metrics.critical)),1)]),u("div",NE,[u("span",{style:Yt({width:r.pct(r.metrics.critical)})},null,4)])],32),u("article",{class:"kpi kpi-warn kpi-clickable",role:"button",tabindex:"0",onClick:e[44]||(e[44]=o=>r.openDashboardDetail("alert")),onKeydown:[e[45]||(e[45]=Ft(ct(o=>r.openDashboardDetail("alert"),["prevent"]),["enter"])),e[46]||(e[46]=Ft(ct(o=>r.openDashboardDetail("alert"),["prevent"]),["space"]))]},[u("div",FE,[e[98]||(e[98]=u("p",{class:"kpi-title"},"Alertas Preventivas",-1)),u("span",OE,[u("img",{src:s.icons.alerts,alt:""},null,8,BE)])]),u("p",kE,G(r.metrics.alert),1),u("p",VE,[e[99]||(e[99]=u("span",null,"Seguimiento cercano",-1)),u("strong",null,G(r.pct(r.metrics.alert)),1)]),u("div",HE,[u("span",{style:Yt({width:r.pct(r.metrics.alert)})},null,4)])],32),u("article",{class:"kpi kpi-ok kpi-clickable",role:"button",tabindex:"0",onClick:e[47]||(e[47]=o=>r.openDashboardDetail("ok")),onKeydown:[e[48]||(e[48]=Ft(ct(o=>r.openDashboardDetail("ok"),["prevent"]),["enter"])),e[49]||(e[49]=Ft(ct(o=>r.openDashboardDetail("ok"),["prevent"]),["space"]))]},[u("div",zE,[e[100]||(e[100]=u("p",{class:"kpi-title"},"En Condiciones",-1)),u("span",GE,[u("img",{src:s.icons.serviceTime,alt:""},null,8,WE)])]),u("p",XE,G(r.metrics.ok),1),u("p",qE,[e[101]||(e[101]=u("span",null,"Operativos",-1)),u("strong",null,G(r.pct(r.metrics.ok)),1)]),u("div",YE,[u("span",{style:Yt({width:r.pct(r.metrics.ok)})},null,4)])],32),u("article",{class:"kpi risk-card kpi-clickable",role:"button",tabindex:"0",onClick:e[50]||(e[50]=o=>r.openDashboardDetail("risk")),onKeydown:[e[51]||(e[51]=Ft(ct(o=>r.openDashboardDetail("risk"),["prevent"]),["enter"])),e[52]||(e[52]=Ft(ct(o=>r.openDashboardDetail("risk"),["prevent"]),["space"]))]},[u("div",KE,[u("div",{class:"ring",style:Yt(r.riskRingStyle)},[u("span",null,G(r.metrics.risk)+"%",1)],4),u("div",$E,[e[102]||(e[102]=u("p",{class:"kpi-title"},"Riesgo Global",-1)),u("strong",{style:Yt({color:r.riskLabel.color})},G(r.metrics.risk)+"%",5),u("span",null,"Nivel: "+G(r.riskLabel.label),1),u("small",null,G(r.riskAttentionText),1)])])],32)],512)):je("",!0),s.activeView==="dashboard"?(re(),ue("section",ZE,[u("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[53]||(e[53]=o=>r.openDashboardDetail("total")),onKeydown:[e[54]||(e[54]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[55]||(e[55]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[e[113]||(e[113]=u("h2",null,"Aeronave Seleccionada",-1)),u("p",JE,"Serie "+G(r.aircraftSeries),1),u("p",QE,G(r.currentAircraft?r.currentAircraft.name:"--"),1),u("ul",jE,[u("li",null,[e[103]||(e[103]=u("span",null,"Codigo de aeronave:",-1)),e[104]||(e[104]=ve()),u("span",null,G(r.currentAircraft?r.currentAircraft.code:"--"),1)]),u("li",null,[e[105]||(e[105]=u("span",null,"Horas Totales (TSN):",-1)),e[106]||(e[106]=ve()),u("span",null,G(r.formatMetric(r.panelTotals.consumed))+" h",1)]),u("li",null,[e[107]||(e[107]=u("span",null,"Vida Total Asignada:",-1)),e[108]||(e[108]=ve()),u("span",null,G(r.formatMetric(r.panelTotals.assigned))+" h",1)]),u("li",null,[e[109]||(e[109]=u("span",null,"Horas Remanentes:",-1)),e[110]||(e[110]=ve()),u("span",null,G(r.formatMetric(r.panelTotals.remaining))+" h",1)]),u("li",null,[e[111]||(e[111]=u("span",null,"Vencimiento Calendario:",-1)),e[112]||(e[112]=ve()),u("span",null,G(r.nextDueDate),1)])]),u("div",eA,G(r.aircraftState),1),u("p",tA,"Vida util consumida: "+G(r.formatMetric(r.consumedPct))+"%",1),u("div",nA,[u("div",{style:Yt({width:`${r.consumedPct}%`})},null,4)])],32),u("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[56]||(e[56]=o=>r.openDashboardDetail("total")),onKeydown:[e[57]||(e[57]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[58]||(e[58]=Ft(ct(o=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[e[114]||(e[114]=u("h2",null,"Consumo de Recursos (TSO / Arranques)",-1)),e[115]||(e[115]=u("p",{class:"panel-sub"},"Comparación: consumido vs remanente por componente",-1)),e[116]||(e[116]=u("div",{class:"chart-legend","aria-label":"Leyenda de consumo"},[u("span",null,[u("i",{class:"legend-swatch consumed"}),ve("Consumido")]),u("span",null,[u("i",{class:"legend-swatch remaining"}),ve("Remanente")])],-1)),u("div",iA,[(re(!0),ue(tt,null,vt(r.chartBars,o=>(re(),ue("div",{key:o.key,class:"resource-row"},[u("div",sA,[u("div",rA,[u("span",{class:ht(["component-logo",o.categoryClass])},G(o.logo),3),u("span",null,G(o.label),1)]),u("strong",null,G(o.percentage)+"%",1)]),u("div",{class:"resource-track","aria-label":`${o.label}: ${o.consumed} consumido, ${o.remaining} remanente`},[u("span",{class:"resource-segment consumed",style:Yt({width:`${o.consumedWidth}%`})},null,4),u("span",{class:"resource-segment remaining",style:Yt({width:`${o.remainingWidth}%`})},null,4)],8,aA),u("div",oA,[u("span",null,G(r.formatMetric(o.consumed)),1),u("span",null,G(r.formatMetric(o.remaining)),1)])]))),128))])],32),u("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[59]||(e[59]=o=>r.openDashboardDetail("due")),onKeydown:[e[60]||(e[60]=Ft(ct(o=>r.openDashboardDetail("due"),["prevent"]),["enter"])),e[61]||(e[61]=Ft(ct(o=>r.openDashboardDetail("due"),["prevent"]),["space"]))]},[u("h2",lA,[u("img",{src:s.icons.due,alt:"","aria-hidden":"true"},null,8,cA),e[117]||(e[117]=ve("Proximos Vencimientos",-1))]),e[118]||(e[118]=u("p",{class:"panel-sub"},"Control calendario",-1)),u("ul",uA,[(re(!0),ue(tt,null,vt(r.dueEvents,o=>(re(),ue("li",{key:o.key},[u("span",null,G(o.component),1),u("span",{class:ht(["date",o.className])},G(o.due),3)]))),128))])],32)])):je("",!0),s.activeView==="componentes"?(re(),ue("section",dA,[u("article",fA,[e[121]||(e[121]=u("h2",null,"Consumo de Recursos por Categoría",-1)),e[122]||(e[122]=u("p",{class:"panel-sub"},"Distribución del consumo registrado",-1)),u("div",hA,[u("div",{class:"donut-chart",style:Yt(r.categoryDonutStyle)},[u("div",pA,[e[119]||(e[119]=u("span",null,"Total",-1)),u("strong",null,G(r.formatMetric(r.metrics.consumedTotal)),1),e[120]||(e[120]=u("small",null,"HRS / ARR",-1))])],4),u("div",mA,[(re(!0),ue(tt,null,vt(r.categoryChart,o=>(re(),ue("div",{key:o.key,class:"chart-list-row"},[u("span",null,[u("i",{class:"legend-swatch",style:Yt({background:o.color})},null,4),ve(G(o.label),1)]),u("strong",null,[ve(G(r.formatMetric(o.value))+" ",1),u("small",null,G(o.percentage)+"%",1)])]))),128))])])]),u("article",gA,[e[124]||(e[124]=u("h2",null,"Tendencia de Consumo (TSO)",-1)),e[125]||(e[125]=u("p",{class:"panel-sub"},"Comparación de consumo y remanente por componente",-1)),e[126]||(e[126]=u("div",{class:"chart-legend trend-legend"},[u("span",null,[u("i",{class:"legend-swatch consumed"}),ve("Consumido")]),u("span",null,[u("i",{class:"legend-swatch remaining"}),ve("Remanente")])],-1)),u("div",_A,[u("div",vA,G(r.formatMetric(r.trendChart.max)),1),e[123]||(e[123]=u("div",{class:"trend-axis-label bottom"},"0",-1)),(re(),ue("svg",xA,[(re(!0),ue(tt,null,vt(r.trendChart.gridLines,o=>(re(),ue("line",{key:o.y,x1:"38",y1:o.y,x2:"590",y2:o.y,class:"trend-grid-line"},null,8,SA))),128)),u("polyline",{points:r.trendChart.consumedPoints,class:"trend-line consumed-line"},null,8,bA),u("polyline",{points:r.trendChart.remainingPoints,class:"trend-line remaining-line"},null,8,MA),(re(!0),ue(tt,null,vt(r.trendChart.points,o=>(re(),ue("g",{key:o.key},[u("circle",{cx:o.x,cy:o.consumedY,r:"4",class:"trend-point consumed-point"},null,8,yA),u("circle",{cx:o.x,cy:o.remainingY,r:"4",class:"trend-point remaining-point"},null,8,TA),u("text",{x:o.x,y:"176","text-anchor":"middle",class:"trend-label"},G(o.label),9,EA)]))),128))]))])]),u("article",AA,[e[128]||(e[128]=u("h2",null,"Estado de Componentes",-1)),e[129]||(e[129]=u("p",{class:"panel-sub"},"Situación operativa actual",-1)),u("div",wA,[u("div",{class:"donut-chart status-donut",style:Yt(r.statusDonutStyle)},[u("div",CA,[u("strong",null,G(r.metrics.total),1),e[127]||(e[127]=u("span",null,"Total",-1))])],4),u("div",RA,[(re(!0),ue(tt,null,vt(r.statusChart,o=>(re(),ue("div",{key:o.key,class:"chart-list-row"},[u("span",null,[u("i",{class:"legend-swatch",style:Yt({background:o.color})},null,4),ve(G(o.label),1)]),u("strong",null,[ve(G(o.value)+" ",1),u("small",null,G(o.percentage)+"%",1)])]))),128))])])])])):je("",!0),s.activeView==="base-datos"?(re(),ue("section",PA,[u("div",DA,[e[132]||(e[132]=u("h2",null,"Base de Datos de Componentes",-1)),u("div",IA,[u("button",{class:"table-btn",type:"button",disabled:!s.isOwner||!r.currentAircraft,title:"Importa Descripción-componente, N° de serie y N° de parte desde Excel",onClick:e[62]||(e[62]=o=>t.$refs.componentExcelInput.click())},"Importar Excel",8,LA),u("input",{ref:"componentExcelInput",type:"file",accept:".xlsx,.xls",hidden:"",onChange:e[63]||(e[63]=(...o)=>r.importComponentExcel&&r.importComponentExcel(...o))},null,544),u("div",UA,[u("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:e[64]||(e[64]=o=>s.componentAddMenuOpen=!s.componentAddMenuOpen)},[u("img",{class:"btn-icon",src:s.icons.add,alt:"","aria-hidden":"true"},null,8,FA),e[130]||(e[130]=ve("Agregar componente",-1))],8,NA),s.componentAddMenuOpen&&s.isOwner?(re(),ue("div",OA,[u("button",{type:"button",onClick:e[65]||(e[65]=o=>r.addRow("generic"))},"Nuevo componente"),u("button",{type:"button",onClick:e[66]||(e[66]=o=>r.addRow("apu-tg-16m"))},"APU TG-16M")])):je("",!0)]),u("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:e[67]||(e[67]=(...o)=>r.resetDb&&r.resetDb(...o))},[u("img",{class:"btn-icon",src:s.icons.restore,alt:"","aria-hidden":"true"},null,8,kA),e[131]||(e[131]=ve("Restaurar datos",-1))],8,BA)])]),u("p",{class:ht(["readonly-note",{visible:!s.isOwner}]),style:{margin:"0 14px 10px"}}," Modo solo lectura: solo el propietario puede editar la base de datos. ",2),e[135]||(e[135]=u("p",{class:"panel-sub",style:{margin:"0 14px 10px"}},"Importa la primera hoja de archivos .xlsx o .xls con los encabezados Descripción-componente, N° de serie y N° de parte. Las filas se agregarán al final.",-1)),u("div",VA,[u("table",HA,[e[134]||(e[134]=u("thead",null,[u("tr",null,[u("th",{class:"sticky-order-col"},"Orden"),u("th",{class:"sticky-component-col"},"Componente"),u("th",null,"N° DE PARTE"),u("th",null,"Serie"),u("th",null,"Fecha fabricacion"),u("th",null,"Taller"),u("th",null,"Ultimo Overhaul"),u("th",null,"Asignado TBO (hrs)"),u("th",null,"Asignado TBO (años)"),u("th",null,"Consumido TBO hrs"),u("th",null,"Consumido TBO años"),u("th",null,"Asignado TSN (hrs)"),u("th",null,"Asignado TCN (años)"),u("th",null,"Consumido TSN hrs"),u("th",null,"Consumido TSN años"),u("th",null,"Remanente TBO (hrs)"),u("th",null,"Remanente TBO (años)"),u("th",null,"Remanente TSN (hrs)"),u("th",null,"Remanente TCN (años)"),u("th",null,"Arranques TSN"),u("th",null,"Gaso-horas TSN"),u("th",null,"Arranques TBO"),u("th",null,"Gaso-horas TBO"),u("th",null,"Notas"),u("th",null,"Vencimiento TCN"),u("th",null,"Estado"),u("th",null,"Accion")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(r.currentRows,(o,d)=>(re(),ue("tr",{key:`${r.currentAircraft.id}-${d}`,class:ht({"dragging-row":s.draggingRowIndex===d,"search-target-row":r.isSearchTargetRow(d)}),"data-row-index":d,onDragover:e[69]||(e[69]=ct(()=>{},["prevent"])),onDrop:ct(f=>r.dropRow(d),["prevent"])},[u("td",GA,[u("button",{class:"row-drag-handle",type:"button",draggable:"true","aria-label":"Arrastrar componente",disabled:!s.isOwner,onDragstart:f=>r.startRowDrag(f,d),onDragend:e[68]||(e[68]=(...f)=>r.finishRowDrag&&r.finishRowDrag(...f))}," ⋮⋮ ",40,WA)]),u("td",XA,[u("div",qA,[u("span",{class:ht(["component-logo",r.categoryClass(o)])},G(r.componentLogo(o)),3),Pe(u("input",{"onUpdate:modelValue":f=>o.component=f,class:"cell-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"Componente")},null,40,YA),[[Ve,o.component]])])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.partNumber=f,class:"cell-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"N° de parte")},null,40,KA),[[Ve,o.partNumber]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.series=f,class:"cell-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"Serie")},null,40,$A),[[Ve,o.series]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.manufactureDate=f,class:"cell-input",disabled:!s.isOwner,placeholder:"dd/mm/aaaa",onChange:f=>r.saveRowFieldChange(o,"Fecha fabricacion","tsn")},null,40,ZA),[[Ve,o.manufactureDate]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.workshop=f,class:"cell-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"Taller")},null,40,JA),[[Ve,o.workshop]])]),u("td",null,[u("div",{class:ht(["overhaul-combo",{open:s.openOverhaulMenuIndex===d}])},[Pe(u("input",{"onUpdate:modelValue":f=>o.overhaul=f,class:"cell-input overhaul-input",disabled:!s.isOwner,placeholder:"dd/mm/aaaa",onInput:f=>r.updateAllDerived(o),onChange:f=>r.saveRowFieldChange(o,"Ultimo overhaul","all")},null,40,QA),[[Ve,o.overhaul]]),u("button",{class:"overhaul-menu-btn",type:"button",disabled:!s.isOwner,title:"Opciones de overhaul",onClick:f=>r.toggleOverhaulMenu(d)}," ▼ ",8,jA),s.openOverhaulMenuIndex===d?(re(),ue("div",e2,[u("button",{type:"button",onClick:f=>r.applyNoOverhaul(o)},"NO OVERHAUL",8,t2)])):je("",!0)],2)]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.assignedTboHours=f,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:f=>r.updateTboDerived(o),onChange:f=>r.saveRowFieldChange(o,"Asignado TBO horas","tbo")},null,40,n2),[[Ve,o.assignedTboHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.assignedTboYears=f,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:f=>r.updateTboDerived(o),onChange:f=>r.saveRowFieldChange(o,"Asignado TBO años","tbo")},null,40,i2),[[Ve,o.assignedTboYears]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.consumedTboHours=f,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:f=>r.updateTboDerived(o),onChange:f=>r.saveRowFieldChange(o,"Consumido TBO horas","tbo")},null,40,s2),[[Ve,o.consumedTboHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.consumedTboYears=f,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,r2),[[Ve,o.consumedTboYears]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.assignedTsnHours=f,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:f=>r.updateTsnDerived(o),onChange:f=>r.saveRowFieldChange(o,"Asignado TSN horas","tsn")},null,40,a2),[[Ve,o.assignedTsnHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.assignedTsnYears=f,class:"cell-input numeric-input",list:"tsn-years-options",disabled:!s.isOwner,onInput:f=>r.updateTsnDerived(o),onChange:f=>r.saveRowFieldChange(o,"Asignado TCN años","tsn")},null,40,o2),[[Ve,o.assignedTsnYears]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.consumedTsnHours=f,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:f=>r.updateTsnDerived(o),onChange:f=>r.saveRowFieldChange(o,"Consumido TSN horas","tsn")},null,40,l2),[[Ve,o.consumedTsnHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.consumedTsnYears=f,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,c2),[[Ve,o.consumedTsnYears]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.remainingTboHours=f,class:ht(["cell-input numeric-input calculated-input",{"negative-input":r.isNegativeTboHours(o)}]),disabled:"",readonly:""},null,10,u2),[[Ve,o.remainingTboHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.remainingTboYears=f,class:ht(["cell-input numeric-input calculated-input",{"negative-input":r.isNegativeTboYears(o)}]),disabled:"",readonly:""},null,10,d2),[[Ve,o.remainingTboYears]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.remainingTsnHours=f,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,f2),[[Ve,o.remainingTsnHours]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.remainingTsnYears=f,class:ht(["cell-input numeric-input calculated-input",{"negative-input":r.isOverAssignedTcnYears(o)}]),disabled:"",readonly:""},null,10,h2),[[Ve,o.remainingTsnYears]])]),r.isApuRow(o)?(re(),ue(tt,{key:0},[u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.apuStartsTsn=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. APU TSN",onChange:f=>r.saveRowFieldChange(o,"Arranques TSN APU")},null,40,p2),[[Ve,o.apuStartsTsn]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.apuGasHoursTsn=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Gaso-horas APU TSN",onChange:f=>r.saveRowFieldChange(o,"Gaso-horas TSN APU")},null,40,m2),[[Ve,o.apuGasHoursTsn]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.apuStartsTbo=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. APU TBO",onChange:f=>r.saveRowFieldChange(o,"Arranques TBO APU")},null,40,g2),[[Ve,o.apuStartsTbo]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.apuGasHoursTbo=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Gaso-horas APU TBO",onChange:f=>r.saveRowFieldChange(o,"Gaso-horas TBO APU")},null,40,_2),[[Ve,o.apuGasHoursTbo]])])],64)):(re(),ue(tt,{key:1},[u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.motorStartsTsn=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. motor TSN",onChange:f=>r.saveRowFieldChange(o,"Arranques TSN de motores")},null,40,v2),[[Ve,o.motorStartsTsn]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.gasHoursTsn=f,class:"cell-input numeric-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"Gaso-horas TSN")},null,40,x2),[[Ve,o.gasHoursTsn]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.motorStartsTbo=f,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. motor TBO",onChange:f=>r.saveRowFieldChange(o,"Arranque TBO de motores")},null,40,S2),[[Ve,o.motorStartsTbo]])]),u("td",null,[Pe(u("input",{"onUpdate:modelValue":f=>o.gasHoursTbo=f,class:"cell-input numeric-input",disabled:!s.isOwner,onChange:f=>r.saveRowFieldChange(o,"Gaso-horas TBO")},null,40,b2),[[Ve,o.gasHoursTbo]])])],64)),u("td",null,[Pe(u("textarea",{"onUpdate:modelValue":f=>o.notes=f,class:"cell-input notes-input",disabled:!s.isOwner,maxlength:"360",placeholder:"Notas del componente",onChange:f=>r.saveRowFieldChange(o,"Notas")},null,40,M2),[[Ve,o.notes]])]),u("td",null,[u("input",{value:r.tcnDue(o),class:ht(["cell-input calculated-input",{"negative-input":r.isExpiredTcnDue(o)}]),disabled:"",readonly:""},null,10,y2)]),u("td",null,[u("span",{class:ht(["status",r.statusClass(o)])},G(r.getStatusLabel(o)),3)]),u("td",null,[u("button",{class:"table-btn danger-btn",type:"button",disabled:!s.isOwner,onClick:f=>r.deleteRow(d)},[u("img",{class:"btn-icon",src:s.icons.delete,alt:"","aria-hidden":"true"},null,8,E2),e[133]||(e[133]=ve("Eliminar",-1))],8,T2)])],42,zA))),128))])])])],512)):je("",!0),s.activeView==="alertas"?(re(),ue("section",A2,[u("div",w2,[u("article",C2,[e[136]||(e[136]=u("p",null,"Overhaul Requerido",-1)),u("b",R2,G(r.fleetAlertMetrics.critical),1)]),u("article",P2,[e[137]||(e[137]=u("p",null,"Alertas Preventivas",-1)),u("b",D2,G(r.fleetAlertMetrics.alert),1)]),u("article",I2,[e[138]||(e[138]=u("p",null,"Proximos 90 dias",-1)),u("b",L2,G(r.fleetAlertMetrics.dueIn90),1)]),u("article",U2,[e[139]||(e[139]=u("p",null,"Proximos 180 dias",-1)),u("b",N2,G(r.fleetAlertMetrics.dueIn180),1)]),u("article",F2,[e[140]||(e[140]=u("p",null,"Riesgo Global",-1)),u("b",{style:Yt({color:r.fleetRiskLabel.color})},G(r.fleetAlertMetrics.risk)+"%",5)])]),u("article",O2,[e[141]||(e[141]=u("h2",null,"Componentes en Alerta",-1)),e[142]||(e[142]=u("p",{class:"panel-sub"},"Alertas consolidadas de todas las aeronaves",-1)),u("ul",B2,[(re(!0),ue(tt,null,vt(r.allAlertRows,o=>(re(),ue("li",{key:o.key},[u("span",null,[u("strong",k2,G(o.aircraftCode),1),ve(G(o.component),1)]),u("span",{class:ht(["date",o.className])},G(o.status),3)]))),128))])])])):je("",!0),s.activeView==="calendario"?(re(),ue("section",V2,[u("h2",H2,[u("img",{src:s.icons.due,alt:"","aria-hidden":"true"},null,8,z2),e[143]||(e[143]=ve("Calendario de Vencimientos",-1))]),e[144]||(e[144]=u("p",{class:"panel-sub"},"Proximos controles por fecha",-1)),u("ul",G2,[(re(!0),ue(tt,null,vt(r.dueEvents,o=>(re(),ue("li",{key:o.key},[u("span",null,G(o.component),1),u("span",{class:ht(["date",o.className])},G(o.due),3)]))),128))])])):je("",!0),s.activeView==="historial"?(re(),ue("section",W2,[e[146]||(e[146]=u("div",{class:"table-title"},[u("div",null,[u("h2",null,"Historial"),u("p",{class:"panel-sub"},"Ultimos 20 cambios del sistema y registro de overhaul")])],-1)),u("div",X2,[(re(!0),ue(tt,null,vt(r.recentChanges,o=>(re(),ue("article",{key:o.id,class:"change-item"},[u("div",null,[u("strong",null,[ve(G(o.action)+" ",1),o.aircraftCode?(re(),ue("span",q2,G(o.aircraftCode),1)):je("",!0)]),u("p",null,G(o.detail),1)]),u("span",null,G(r.formatChangeDate(o.timestamp)),1)]))),128)),r.recentChanges.length===0?(re(),ue("p",Y2,"Aun no hay cambios registrados.")):je("",!0)]),e[147]||(e[147]=u("div",{class:"history-section-title"},"Historial de Overhaul",-1)),u("div",K2,[u("table",$2,[e[145]||(e[145]=u("thead",null,[u("tr",null,[u("th",null,"Componente"),u("th",null,"Serie"),u("th",null,"Fecha fabricacion"),u("th",null,"Taller"),u("th",null,"Ultimo Overhaul"),u("th",null,"Vencimiento"),u("th",null,"Estado")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(r.historyRows,o=>(re(),ue("tr",{key:o.key},[u("td",null,G(o.component),1),u("td",null,G(o.series),1),u("td",null,G(o.manufactureDate),1),u("td",null,G(o.workshop),1),u("td",null,G(o.overhaul),1),u("td",null,G(o.due),1),u("td",null,[u("span",{class:ht(["status",o.statusClass])},G(o.status),3)])]))),128))])])])])):je("",!0),s.activeView==="papelera"?(re(),ue("section",Z2,[e[151]||(e[151]=u("div",{class:"table-title"},[u("div",null,[u("h2",null,"Papelera"),u("p",{class:"panel-sub"},"Elementos eliminados, disponibles por 30 dias")])],-1)),u("div",J2,[u("table",Q2,[e[150]||(e[150]=u("thead",null,[u("tr",null,[u("th",null,"Tipo"),u("th",null,"Aeronave"),u("th",null,"Elemento"),u("th",null,"Eliminado"),u("th",null,"Expira"),u("th",null,"Accion")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(r.trashRows,o=>(re(),ue("tr",{key:o.id},[u("td",null,G(o.typeLabel),1),u("td",null,G(o.aircraftCode),1),u("td",null,G(o.name),1),u("td",null,G(r.formatChangeDate(o.deletedAt)),1),u("td",null,G(r.formatChangeDate(o.expiresAt)),1),u("td",null,[u("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:d=>r.restoreTrashItem(o.id)},[u("img",{class:"btn-icon",src:s.icons.restore,alt:"","aria-hidden":"true"},null,8,ew),e[148]||(e[148]=ve("Restaurar",-1))],8,j2)])]))),128)),r.trashRows.length===0?(re(),ue("tr",tw,[...e[149]||(e[149]=[u("td",{colspan:"6",class:"empty-cell"},"La papelera esta vacia.",-1)])])):je("",!0)])])])])):je("",!0)],64)):je("",!0),e[159]||(e[159]=u("datalist",{id:"tsn-years-options"},[u("option",{value:"ON CONDITION"})],-1)),s.dashboardDetailOpen?(re(),ue("div",{key:5,class:"dashboard-detail-overlay",onClick:e[71]||(e[71]=ct((...o)=>r.closeDashboardDetail&&r.closeDashboardDetail(...o),["self"]))},[u("section",nw,[u("div",iw,[u("div",null,[u("p",sw,G(r.currentAircraft?r.currentAircraft.code:"--"),1),u("h2",rw,G(r.dashboardDetailTitle),1)]),u("button",{class:"detail-close-btn",type:"button","aria-label":"Cerrar detalle",onClick:e[70]||(e[70]=(...o)=>r.closeDashboardDetail&&r.closeDashboardDetail(...o))},"×")]),u("div",aw,[u("span",null,[e[152]||(e[152]=ve("Componentes: ",-1)),u("strong",null,G(r.dashboardDetailRows.length),1)]),u("span",null,[e[153]||(e[153]=ve("Críticos: ",-1)),u("strong",null,G(r.metrics.critical),1)]),u("span",null,[e[154]||(e[154]=ve("Alertas: ",-1)),u("strong",null,G(r.metrics.alert),1)]),u("span",null,[e[155]||(e[155]=ve("Operativos: ",-1)),u("strong",null,G(r.metrics.ok),1)])]),u("div",ow,[e[156]||(e[156]=u("h3",null,"Componentes",-1)),r.dashboardDetailRows.length>0?(re(),ue("div",lw,[(re(!0),ue(tt,null,vt(r.dashboardDetailRows,o=>(re(),ue("span",{key:`name-${o.key}`,class:ht(["dashboard-component-tag",o.statusClass])},G(o.component),3))),128))])):(re(),ue("p",cw,"No hay componentes en esta caja."))]),u("div",uw,[u("table",dw,[e[158]||(e[158]=u("thead",null,[u("tr",null,[u("th",null,"Componente"),u("th",null,"Serie"),u("th",null,"Taller"),u("th",null,"Overhaul"),u("th",null,"Vencimiento"),u("th",null,"Asignado"),u("th",null,"Consumido"),u("th",null,"Remanente"),u("th",null,"Estado")])],-1)),u("tbody",null,[(re(!0),ue(tt,null,vt(r.dashboardDetailRows,o=>(re(),ue("tr",{key:o.key},[u("td",null,G(o.component),1),u("td",null,G(o.series),1),u("td",null,G(o.workshop),1),u("td",null,G(o.overhaul),1),u("td",null,G(o.due),1),u("td",null,G(o.assigned),1),u("td",null,G(o.consumed),1),u("td",null,G(o.remaining),1),u("td",null,[u("span",{class:ht(["status",o.statusClass])},G(o.status),3)])]))),128)),r.dashboardDetailRows.length===0?(re(),ue("tr",fw,[...e[157]||(e[157]=[u("td",{colspan:"9",class:"empty-cell"},"No hay datos para mostrar.",-1)])])):je("",!0)])])])])])):je("",!0),u("footer",null,G(new Date().getFullYear())+" Sistema de Gestion de Recursos Aeronauticos · "+G(r.currentAircraft?r.currentAircraft.code:"PNP-501")+" · Todos los derechos reservados ",1)])])):(re(),ue("section",Z1,[u("canvas",J1,null,512),u("form",{class:"login-card",onSubmit:e[15]||(e[15]=ct((...o)=>r.signInWithEmail&&r.signInWithEmail(...o),["prevent"]))},[u("button",{class:"chip theme-toggle",type:"button","aria-label":s.theme==="dark"?"Activar modo día":"Activar modo noche","aria-pressed":s.theme==="light",onClick:e[0]||(e[0]=(...o)=>r.toggleTheme&&r.toggleTheme(...o))},G(s.theme==="dark"?"☀ Modo día":"☾ Modo noche"),9,Q1),e[73]||(e[73]=u("div",{class:"login-brand"},[u("p",null,"DIVMAAER"),u("h1",null,"Control de Calidad")],-1)),e[74]||(e[74]=u("label",{for:"login-email"},"Correo",-1)),Pe(u("input",{id:"login-email","onUpdate:modelValue":e[1]||(e[1]=o=>s.loginEmail=o),class:"login-input",type:"email",autocomplete:"username",placeholder:"correo@ejemplo.com",disabled:s.authBusy},null,8,j1),[[Ve,s.loginEmail,void 0,{trim:!0}]]),e[75]||(e[75]=u("label",{for:"login-password"},"Contrasena",-1)),u("div",eT,[Pe(u("input",{id:"login-password","onUpdate:modelValue":e[2]||(e[2]=o=>s.loginPassword=o),class:"login-input",type:s.passwordVisible?"text":"password",autocomplete:"current-password",placeholder:"Contrasena",disabled:s.authBusy},null,8,tT),[[xh,s.loginPassword]]),u("button",{class:"password-eye-btn",type:"button","aria-label":"Ver contrasena mientras se presiona",title:"Ver contrasena",disabled:s.authBusy,onMousedown:e[3]||(e[3]=ct((...o)=>r.showPassword&&r.showPassword(...o),["prevent"])),onMouseup:e[4]||(e[4]=(...o)=>r.hidePassword&&r.hidePassword(...o)),onMouseleave:e[5]||(e[5]=(...o)=>r.hidePassword&&r.hidePassword(...o)),onTouchstart:e[6]||(e[6]=ct((...o)=>r.showPassword&&r.showPassword(...o),["prevent"])),onTouchend:e[7]||(e[7]=(...o)=>r.hidePassword&&r.hidePassword(...o)),onTouchcancel:e[8]||(e[8]=(...o)=>r.hidePassword&&r.hidePassword(...o)),onKeydown:[e[9]||(e[9]=Ft(ct((...o)=>r.showPassword&&r.showPassword(...o),["prevent"]),["space"])),e[11]||(e[11]=Ft(ct((...o)=>r.showPassword&&r.showPassword(...o),["prevent"]),["enter"]))],onKeyup:[e[10]||(e[10]=Ft((...o)=>r.hidePassword&&r.hidePassword(...o),["space"])),e[12]||(e[12]=Ft((...o)=>r.hidePassword&&r.hidePassword(...o),["enter"]))]},[u("img",{class:"btn-icon",src:s.icons.eye,alt:"","aria-hidden":"true"},null,8,iT)],40,nT)]),u("div",sT,[u("button",{class:"login-btn primary",type:"submit",disabled:s.authBusy||!s.authReady},[u("img",{class:"btn-icon",src:s.icons.login,alt:"","aria-hidden":"true"},null,8,aT),ve(" "+G(s.authBusy?"Procesando...":"Ingresar"),1)],8,rT),u("button",{class:"login-btn",type:"button",disabled:s.authBusy||!s.authReady,onClick:e[13]||(e[13]=(...o)=>r.createEmailUser&&r.createEmailUser(...o))},[u("img",{class:"btn-icon",src:s.icons.user,alt:"","aria-hidden":"true"},null,8,lT),e[72]||(e[72]=ve(" Crear cuenta ",-1))],8,oT)]),u("button",{class:"login-link-btn",type:"button",disabled:s.authBusy||!s.authReady,onClick:e[14]||(e[14]=(...o)=>r.sendPasswordReset&&r.sendPasswordReset(...o))}," Restablecer contrasena ",8,cT),u("p",{class:ht(["login-hint",{error:s.authHintError}])},G(s.authHint),3)],32)]))],2)}const pw=mo($1,[["render",hw]]);df(uf());Yg(pw).mount("#app");
