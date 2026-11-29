(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const tf="divmaaer-theme";function nf(){var t;try{const e=localStorage.getItem(tf);if(e==="light"||e==="dark")return e}catch{}return(t=window.matchMedia)!=null&&t.call(window,"(prefers-color-scheme: light)").matches?"light":"dark"}function sf(t,e=!1){if(document.documentElement.dataset.theme=t,document.documentElement.style.colorScheme=t,e)try{localStorage.setItem(tf,t)}catch{}}/**
* @vue/shared v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function hc(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Tt={},As=[],qn=()=>{},rf=()=>!1,Xa=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Ya=t=>t.startsWith("onUpdate:"),jt=Object.assign,pc=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},pp=Object.prototype.hasOwnProperty,xt=(t,e)=>pp.call(t,e),Qe=Array.isArray,ws=t=>Cr(t)==="[object Map]",Os=t=>Cr(t)==="[object Set]",ou=t=>Cr(t)==="[object Date]",tt=t=>typeof t=="function",Dt=t=>typeof t=="string",Zn=t=>typeof t=="symbol",Mt=t=>t!==null&&typeof t=="object",af=t=>(Mt(t)||tt(t))&&tt(t.then)&&tt(t.catch),of=Object.prototype.toString,Cr=t=>of.call(t),mp=t=>Cr(t).slice(8,-1),lf=t=>Cr(t)==="[object Object]",mc=t=>Dt(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,or=hc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),qa=t=>{const e=Object.create(null);return n=>e[n]||(e[n]=t(n))},gp=/-\w/g,an=qa(t=>t.replace(gp,e=>e.slice(1).toUpperCase())),_p=/\B([A-Z])/g,Bi=qa(t=>t.replace(_p,"-$1").toLowerCase()),Ka=qa(t=>t.charAt(0).toUpperCase()+t.slice(1)),uo=qa(t=>t?`on${Ka(t)}`:""),Wn=(t,e)=>!Object.is(t,e),ma=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},cf=(t,e,n,i=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:i,value:n})},Za=t=>{const e=parseFloat(t);return isNaN(e)?t:e};let lu;const $a=()=>lu||(lu=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function qt(t){if(Qe(t)){const e={};for(let n=0;n<t.length;n++){const i=t[n],s=Dt(i)?bp(i):qt(i);if(s)for(const r in s)e[r]=s[r]}return e}else if(Dt(t)||Mt(t))return t}const vp=/;(?![^(]*\))/g,xp=/:([^]+)/,Sp=/\/\*[^]*?\*\//g;function bp(t){const e={};return t.replace(Sp,"").split(vp).forEach(n=>{if(n){const i=n.split(xp);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function ft(t){let e="";if(Dt(t))e=t;else if(Qe(t))for(let n=0;n<t.length;n++){const i=ft(t[n]);i&&(e+=i+" ")}else if(Mt(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Mp="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",yp=hc(Mp);function uf(t){return!!t||t===""}function Tp(t,e){if(t.length!==e.length)return!1;let n=!0;for(let i=0;n&&i<t.length;i++)n=Fi(t[i],e[i]);return n}function Fi(t,e){if(t===e)return!0;let n=ou(t),i=ou(e);if(n||i)return n&&i?t.getTime()===e.getTime():!1;if(n=Zn(t),i=Zn(e),n||i)return t===e;if(n=Qe(t),i=Qe(e),n||i)return n&&i?Tp(t,e):!1;if(n=Mt(t),i=Mt(e),n||i){if(!n||!i)return!1;const s=Object.keys(t).length,r=Object.keys(e).length;if(s!==r)return!1;for(const o in t){const a=t.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Fi(t[o],e[o]))return!1}}return String(t)===String(e)}function gc(t,e){return t.findIndex(n=>Fi(n,e))}const df=t=>!!(t&&t.__v_isRef===!0),se=t=>Dt(t)?t:t==null?"":Qe(t)||Mt(t)&&(t.toString===of||!tt(t.toString))?df(t)?se(t.value):JSON.stringify(t,ff,2):String(t),ff=(t,e)=>df(e)?ff(t,e.value):ws(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[i,s],r)=>(n[fo(i,r)+" =>"]=s,n),{})}:Os(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>fo(n))}:Zn(e)?fo(e):Mt(e)&&!Qe(e)&&!lf(e)?String(e):e,fo=(t,e="")=>{var n;return Zn(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Vt;class Ep{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Vt&&(Vt.active?(this.parent=Vt,this.index=(Vt.scopes||(Vt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}const i=this.effects.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}}run(e){if(this._active){const n=Vt;try{return Vt=this,e()}finally{Vt=n}}}on(){++this._on===1&&(this.prevScope=Vt,Vt=this)}off(){if(this._on>0&&--this._on===0){if(Vt===this)Vt=this.prevScope;else{let e=Vt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,i;for(n=0,i=this.effects.length;n<i;n++)this.effects[n].stop();for(this.effects.length=0,n=0,i=this.cleanups.length;n<i;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const s=this.scopes.slice();for(n=0,i=s.length;n<i;n++)s[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Ap(){return Vt}let wt;const ho=new WeakSet;class hf{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Vt&&(Vt.active?Vt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ho.has(this)&&(ho.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||mf(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,cu(this),gf(this);const e=wt,n=Dn;wt=this,Dn=!0;try{return this.fn()}finally{_f(this),wt=e,Dn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)xc(e);this.deps=this.depsTail=void 0,cu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ho.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ol(this)&&this.run()}get dirty(){return ol(this)}}let pf=0,lr,cr;function mf(t,e=!1){if(t.flags|=8,e){t.next=cr,cr=t;return}t.next=lr,lr=t}function _c(){pf++}function vc(){if(--pf>0)return;if(cr){let e=cr;for(cr=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;lr;){let e=lr;for(lr=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){t||(t=i)}e=n}}if(t)throw t}function gf(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function _f(t){let e,n=t.depsTail,i=n;for(;i;){const s=i.prevDep;i.version===-1?(i===n&&(n=s),xc(i),wp(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}t.deps=e,t.depsTail=n}function ol(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(vf(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function vf(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===_r)||(t.globalVersion=_r,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!ol(t))))return;t.flags|=2;const e=t.dep,n=wt,i=Dn;wt=t,Dn=!0;try{gf(t);const s=t.fn(t._value);(e.version===0||Wn(s,t._value))&&(t.flags|=128,t._value=s,e.version++)}catch(s){throw e.version++,s}finally{wt=n,Dn=i,_f(t),t.flags&=-3}}function xc(t,e=!1){const{dep:n,prevSub:i,nextSub:s}=t;if(i&&(i.nextSub=s,t.prevSub=void 0),s&&(s.prevSub=i,t.nextSub=void 0),n.subs===t&&(n.subs=i,!i&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)xc(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function wp(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Dn=!0;const xf=[];function vi(){xf.push(Dn),Dn=!1}function xi(){const t=xf.pop();Dn=t===void 0?!0:t}function cu(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=wt;wt=void 0;try{e()}finally{wt=n}}}let _r=0;class Cp{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Sc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!wt||!Dn||wt===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==wt)n=this.activeLink=new Cp(wt,this),wt.deps?(n.prevDep=wt.depsTail,wt.depsTail.nextDep=n,wt.depsTail=n):wt.deps=wt.depsTail=n,Sf(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const i=n.nextDep;i.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=i),n.prevDep=wt.depsTail,n.nextDep=void 0,wt.depsTail.nextDep=n,wt.depsTail=n,wt.deps===n&&(wt.deps=i)}return n}trigger(e){this.version++,_r++,this.notify(e)}notify(e){_c();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{vc()}}}function Sf(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Sf(i)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const ll=new WeakMap,Qi=Symbol(""),cl=Symbol(""),vr=Symbol("");function Zt(t,e,n){if(Dn&&wt){let i=ll.get(t);i||ll.set(t,i=new Map);let s=i.get(n);s||(i.set(n,s=new Sc),s.map=i,s.key=n),s.track()}}function ci(t,e,n,i,s,r){const o=ll.get(t);if(!o){_r++;return}const a=l=>{l&&l.trigger()};if(_c(),e==="clear")o.forEach(a);else{const l=Qe(t),c=l&&mc(n);if(l&&n==="length"){const u=Number(i);o.forEach((h,d)=>{(d==="length"||d===vr||!Zn(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(vr)),e){case"add":l?c&&a(o.get("length")):(a(o.get(Qi)),ws(t)&&a(o.get(cl)));break;case"delete":l||(a(o.get(Qi)),ws(t)&&a(o.get(cl)));break;case"set":ws(t)&&a(o.get(Qi));break}}vc()}function ls(t){const e=vt(t);return e===t?e:(Zt(e,"iterate",vr),Tn(t)?e:e.map(In))}function Ja(t){return Zt(t=vt(t),"iterate",vr),t}function Vn(t,e){return Si(t)?Ls(ji(t)?In(e):e):In(e)}const Rp={__proto__:null,[Symbol.iterator](){return po(this,Symbol.iterator,t=>Vn(this,t))},concat(...t){return ls(this).concat(...t.map(e=>Qe(e)?ls(e):e))},entries(){return po(this,"entries",t=>(t[1]=Vn(this,t[1]),t))},every(t,e){return jn(this,"every",t,e,void 0,arguments)},filter(t,e){return jn(this,"filter",t,e,n=>n.map(i=>Vn(this,i)),arguments)},find(t,e){return jn(this,"find",t,e,n=>Vn(this,n),arguments)},findIndex(t,e){return jn(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return jn(this,"findLast",t,e,n=>Vn(this,n),arguments)},findLastIndex(t,e){return jn(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return jn(this,"forEach",t,e,void 0,arguments)},includes(...t){return mo(this,"includes",t)},indexOf(...t){return mo(this,"indexOf",t)},join(t){return ls(this).join(t)},lastIndexOf(...t){return mo(this,"lastIndexOf",t)},map(t,e){return jn(this,"map",t,e,void 0,arguments)},pop(){return Vs(this,"pop")},push(...t){return Vs(this,"push",t)},reduce(t,...e){return uu(this,"reduce",t,e)},reduceRight(t,...e){return uu(this,"reduceRight",t,e)},shift(){return Vs(this,"shift")},some(t,e){return jn(this,"some",t,e,void 0,arguments)},splice(...t){return Vs(this,"splice",t)},toReversed(){return ls(this).toReversed()},toSorted(t){return ls(this).toSorted(t)},toSpliced(...t){return ls(this).toSpliced(...t)},unshift(...t){return Vs(this,"unshift",t)},values(){return po(this,"values",t=>Vn(this,t))}};function po(t,e,n){const i=Ja(t),s=i[e]();return i!==t&&!Tn(t)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=n(r.value)),r}),s}const Pp=Array.prototype;function jn(t,e,n,i,s,r){const o=Ja(t),a=o!==t&&!Tn(t),l=o[e];if(l!==Pp[e]){const h=l.apply(t,r);return a?In(h):h}let c=n;o!==t&&(a?c=function(h,d){return n.call(this,Vn(t,h),d,t)}:n.length>2&&(c=function(h,d){return n.call(this,h,d,t)}));const u=l.call(o,c,i);return a&&s?s(u):u}function uu(t,e,n,i){const s=Ja(t),r=s!==t&&!Tn(t);let o=n,a=!1;s!==t&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=Vn(t,c)),n.call(this,c,Vn(t,u),h,t)}):n.length>3&&(o=function(c,u,h){return n.call(this,c,u,h,t)}));const l=s[e](o,...i);return a?Vn(t,l):l}function mo(t,e,n){const i=vt(t);Zt(i,"iterate",vr);const s=i[e](...n);return(s===-1||s===!1)&&Tc(n[0])?(n[0]=vt(n[0]),i[e](...n)):s}function Vs(t,e,n=[]){vi(),_c();const i=vt(t)[e].apply(t,n);return vc(),xi(),i}const Dp=hc("__proto__,__v_isRef,__isVue"),bf=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Zn));function Lp(t){Zn(t)||(t=String(t));const e=vt(this);return Zt(e,"has",t),e.hasOwnProperty(t)}class Mf{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,i){if(n==="__v_skip")return e.__v_skip;const s=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!s;if(n==="__v_isReadonly")return s;if(n==="__v_isShallow")return r;if(n==="__v_raw")return i===(s?r?zp:Af:r?Ef:Tf).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=Qe(e);if(!s){let l;if(o&&(l=Rp[n]))return l;if(n==="hasOwnProperty")return Lp}const a=Reflect.get(e,n,Qt(e)?e:i);if((Zn(n)?bf.has(n):Dp(n))||(s||Zt(e,"get",n),r))return a;if(Qt(a)){const l=o&&mc(n)?a:a.value;return s&&Mt(l)?dl(l):l}return Mt(a)?s?dl(a):Mc(a):a}}class yf extends Mf{constructor(e=!1){super(!1,e)}set(e,n,i,s){let r=e[n];const o=Qe(e)&&mc(n);if(!this._isShallow){const c=Si(r);if(!Tn(i)&&!Si(i)&&(r=vt(r),i=vt(i)),!o&&Qt(r)&&!Qt(i))return c||(r.value=i),!0}const a=o?Number(n)<e.length:xt(e,n),l=Reflect.set(e,n,i,Qt(e)?e:s);return e===vt(s)&&l&&(a?Wn(i,r)&&ci(e,"set",n,i):ci(e,"add",n,i)),l}deleteProperty(e,n){const i=xt(e,n);e[n];const s=Reflect.deleteProperty(e,n);return s&&i&&ci(e,"delete",n,void 0),s}has(e,n){const i=Reflect.has(e,n);return(!Zn(n)||!bf.has(n))&&Zt(e,"has",n),i}ownKeys(e){return Zt(e,"iterate",Qe(e)?"length":Qi),Reflect.ownKeys(e)}}class Ip extends Mf{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Up=new yf,Np=new Ip,Fp=new yf(!0);const ul=t=>t,Or=t=>Reflect.getPrototypeOf(t);function Op(t,e,n){return function(...i){const s=this.__v_raw,r=vt(s),o=ws(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=s[t](...i),u=n?ul:e?Ls:In;return!e&&Zt(r,"iterate",l?cl:Qi),jt(Object.create(c),{next(){const{value:h,done:d}=c.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function Br(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Bp(t,e){const n={get(s){const r=this.__v_raw,o=vt(r),a=vt(s);t||(Wn(s,a)&&Zt(o,"get",s),Zt(o,"get",a));const{has:l}=Or(o),c=e?ul:t?Ls:In;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!t&&Zt(vt(s),"iterate",Qi),s.size},has(s){const r=this.__v_raw,o=vt(r),a=vt(s);return t||(Wn(s,a)&&Zt(o,"has",s),Zt(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=vt(a),c=e?ul:t?Ls:In;return!t&&Zt(l,"iterate",Qi),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return jt(n,t?{add:Br("add"),set:Br("set"),delete:Br("delete"),clear:Br("clear")}:{add(s){const r=vt(this),o=Or(r),a=vt(s),l=!e&&!Tn(s)&&!Si(s)?a:s;return o.has.call(r,l)||Wn(s,l)&&o.has.call(r,s)||Wn(a,l)&&o.has.call(r,a)||(r.add(l),ci(r,"add",l,l)),this},set(s,r){!e&&!Tn(r)&&!Si(r)&&(r=vt(r));const o=vt(this),{has:a,get:l}=Or(o);let c=a.call(o,s);c||(s=vt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?Wn(r,u)&&ci(o,"set",s,r):ci(o,"add",s,r),this},delete(s){const r=vt(this),{has:o,get:a}=Or(r);let l=o.call(r,s);l||(s=vt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&ci(r,"delete",s,void 0),c},clear(){const s=vt(this),r=s.size!==0,o=s.clear();return r&&ci(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Op(s,t,e)}),n}function bc(t,e){const n=Bp(t,e);return(i,s,r)=>s==="__v_isReactive"?!t:s==="__v_isReadonly"?t:s==="__v_raw"?i:Reflect.get(xt(n,s)&&s in i?n:i,s,r)}const kp={get:bc(!1,!1)},Hp={get:bc(!1,!0)},Vp={get:bc(!0,!1)};const Tf=new WeakMap,Ef=new WeakMap,Af=new WeakMap,zp=new WeakMap;function Gp(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Mc(t){return Si(t)?t:yc(t,!1,Up,kp,Tf)}function Wp(t){return yc(t,!1,Fp,Hp,Ef)}function dl(t){return yc(t,!0,Np,Vp,Af)}function yc(t,e,n,i,s){if(!Mt(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=s.get(t);if(r)return r;const o=Gp(mp(t));if(o===0)return t;const a=new Proxy(t,o===2?i:n);return s.set(t,a),a}function ji(t){return Si(t)?ji(t.__v_raw):!!(t&&t.__v_isReactive)}function Si(t){return!!(t&&t.__v_isReadonly)}function Tn(t){return!!(t&&t.__v_isShallow)}function Tc(t){return t?!!t.__v_raw:!1}function vt(t){const e=t&&t.__v_raw;return e?vt(e):t}function Xp(t){return!xt(t,"__v_skip")&&Object.isExtensible(t)&&cf(t,"__v_skip",!0),t}const In=t=>Mt(t)?Mc(t):t,Ls=t=>Mt(t)?dl(t):t;function Qt(t){return t?t.__v_isRef===!0:!1}function zs(t){return Yp(t,!1)}function Yp(t,e){return Qt(t)?t:new qp(t,e)}class qp{constructor(e,n){this.dep=new Sc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:vt(e),this._value=n?e:In(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,i=this.__v_isShallow||Tn(e)||Si(e);e=i?e:vt(e),Wn(e,n)&&(this._rawValue=e,this._value=i?e:In(e),this.dep.trigger())}}function fl(t){return Qt(t)?t.value:t}const Kp={get:(t,e,n)=>e==="__v_raw"?t:fl(Reflect.get(t,e,n)),set:(t,e,n,i)=>{const s=t[e];return Qt(s)&&!Qt(n)?(s.value=n,!0):Reflect.set(t,e,n,i)}};function wf(t){return ji(t)?t:new Proxy(t,Kp)}class Zp{constructor(e,n,i){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Sc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=_r-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&wt!==this)return mf(this,!0),!0}get value(){const e=this.dep.track();return vf(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function $p(t,e,n=!1){let i,s;return tt(t)?i=t:(i=t.get,s=t.set),new Zp(i,s,n)}const kr={},Aa=new WeakMap;let Ki;function Jp(t,e=!1,n=Ki){if(n){let i=Aa.get(n);i||Aa.set(n,i=[]),i.push(t)}}function Qp(t,e,n=Tt){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=n,c=M=>s?M:Tn(M)||s===!1||s===0?ui(M,1):ui(M);let u,h,d,p,v=!1,S=!1;if(Qt(t)?(h=()=>t.value,v=Tn(t)):ji(t)?(h=()=>c(t),v=!0):Qe(t)?(S=!0,v=t.some(M=>ji(M)||Tn(M)),h=()=>t.map(M=>{if(Qt(M))return M.value;if(ji(M))return c(M);if(tt(M))return l?l(M,2):M()})):tt(t)?e?h=l?()=>l(t,2):t:h=()=>{if(d){vi();try{d()}finally{xi()}}const M=Ki;Ki=u;try{return l?l(t,3,[p]):t(p)}finally{Ki=M}}:h=qn,e&&s){const M=h,T=s===!0?1/0:s;h=()=>ui(M(),T)}const g=Ap(),m=()=>{u.stop(),g&&g.active&&pc(g.effects,u)};if(r&&e){const M=e;e=(...T)=>{const b=M(...T);return m(),b}}let E=S?new Array(t.length).fill(kr):kr;const D=M=>{if(!(!(u.flags&1)||!u.dirty&&!M))if(e){const T=u.run();if(M||s||v||(S?T.some((b,A)=>Wn(b,E[A])):Wn(T,E))){d&&d();const b=Ki;Ki=u;try{const A=[T,E===kr?void 0:S&&E[0]===kr?[]:E,p];E=T,l?l(e,3,A):e(...A)}finally{Ki=b}}}else u.run()};return a&&a(D),u=new hf(h),u.scheduler=o?()=>o(D,!1):D,p=M=>Jp(M,!1,u),d=u.onStop=()=>{const M=Aa.get(u);if(M){if(l)l(M,4);else for(const T of M)T();Aa.delete(u)}},e?i?D(!0):E=u.run():o?o(D.bind(null,!0),!0):u.run(),m.pause=u.pause.bind(u),m.resume=u.resume.bind(u),m.stop=m,m}function ui(t,e=1/0,n){if(e<=0||!Mt(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Qt(t))ui(t.value,e,n);else if(Qe(t))for(let i=0;i<t.length;i++)ui(t[i],e,n);else if(Os(t)||ws(t))t.forEach(i=>{ui(i,e,n)});else if(lf(t)){for(const i in t)ui(t[i],e,n);for(const i of Object.getOwnPropertySymbols(t))Object.prototype.propertyIsEnumerable.call(t,i)&&ui(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Rr(t,e,n,i){try{return i?t(...i):t()}catch(s){Qa(s,e,n)}}function Un(t,e,n,i){if(tt(t)){const s=Rr(t,e,n,i);return s&&af(s)&&s.catch(r=>{Qa(r,e,n)}),s}if(Qe(t)){const s=[];for(let r=0;r<t.length;r++)s.push(Un(t[r],e,n,i));return s}}function Qa(t,e,n,i=!0){const s=e?e.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||Tt;if(e){let a=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${n}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](t,l,c)===!1)return}a=a.parent}if(r){vi(),Rr(r,null,10,[t,l,c]),xi();return}}jp(t,n,s,i,o)}function jp(t,e,n,i=!0,s=!1){if(s)throw t;console.error(t)}const rn=[];let Hn=-1;const Cs=[];let Li=null,Ms=0;const Cf=Promise.resolve();let wa=null;function Rf(t){const e=wa||Cf;return t?e.then(this?t.bind(this):t):e}function em(t){let e=Hn+1,n=rn.length;for(;e<n;){const i=e+n>>>1,s=rn[i],r=xr(s);r<t||r===t&&s.flags&2?e=i+1:n=i}return e}function Ec(t){if(!(t.flags&1)){const e=xr(t),n=rn[rn.length-1];!n||!(t.flags&2)&&e>=xr(n)?rn.push(t):rn.splice(em(e),0,t),t.flags|=1,Pf()}}function Pf(){wa||(wa=Cf.then(Lf))}function tm(t){if(!Qe(t))Li&&t.id===-1?Li.splice(Ms+1,0,t):t.flags&1||(Cs.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Cs.push(t[e]);Pf()}function du(t,e,n=Hn+1){for(;n<rn.length;n++){const i=rn[n];if(i&&i.flags&2){if(t&&i.id!==t.uid)continue;rn.splice(n,1),n--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Df(t){if(Cs.length){const e=[...new Set(Cs)].sort((n,i)=>xr(n)-xr(i));if(Cs.length=0,Li){for(let n=0;n<e.length;n++)Li.push(e[n]);return}for(Li=e,Ms=0;Ms<Li.length;Ms++){const n=Li[Ms];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Li=null,Ms=0}}const xr=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Lf(t){try{for(Hn=0;Hn<rn.length;Hn++){const e=rn[Hn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Rr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Hn<rn.length;Hn++){const e=rn[Hn];e&&(e.flags&=-2)}Hn=-1,rn.length=0,Df(),wa=null,(rn.length||Cs.length)&&Lf()}}let mn=null,If=null;function Ca(t){const e=mn;return mn=t,If=t&&t.type.__scopeId||null,e}function nm(t,e=mn,n){if(!e||t._n)return t;const i=(...s)=>{i._d&&yu(-1);const r=Ca(e),o=es.length;let a;try{a=t(...s)}finally{for(let l=es.length;l>o;l--)ih();Ca(r),i._d&&yu(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function $e(t,e){if(mn===null)return t;const n=io(mn),i=t.dirs||(t.dirs=[]);for(let s=0;s<e.length;s++){let[r,o,a,l=Tt]=e[s];r&&(tt(r)&&(r={mounted:r,updated:r}),r.deep&&ui(o),i.push({dir:r,instance:n,value:o,oldValue:void 0,arg:a,modifiers:l}))}return t}function Hi(t,e,n,i){const s=t.dirs,r=e&&e.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(vi(),Un(l,n,8,[t.el,a,t,e]),xi())}}function im(t,e){if($t){let n=$t.provides;const i=$t.parent&&$t.parent.provides;i===n&&(n=$t.provides=Object.create(i)),n[t]=e}}function ga(t,e,n=!1){const i=ig();if(i||Rs){let s=Rs?Rs._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&t in s)return s[t];if(arguments.length>1)return n&&tt(e)?e.call(i&&i.proxy):e}}const sm=Symbol.for("v-scx"),rm=()=>ga(sm);function _a(t,e,n){return Uf(t,e,n)}function Uf(t,e,n=Tt){const{immediate:i,deep:s,flush:r,once:o}=n,a=jt({},n),l=e&&i||!e&&r!=="post";let c;if(Mr){if(r==="sync"){const p=rm();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=qn,p.resume=qn,p.pause=qn,p}}const u=$t;a.call=(p,v,S)=>Un(p,u,v,S);let h=!1;r==="post"?a.scheduler=p=>{un(p,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(p,v)=>{v?p():Ec(p)}),a.augmentJob=p=>{e&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const d=Qp(t,e,a);return Mr&&(c?c.push(d):l&&d()),d}function am(t,e,n){const i=this.proxy,s=Dt(t)?t.includes(".")?Nf(i,t):()=>i[t]:t.bind(i,i);let r;tt(e)?r=e:(r=e.handler,n=e);const o=Pr(this),a=Uf(s,r.bind(i),n);return o(),a}function Nf(t,e){const n=e.split(".");return()=>{let i=t;for(let s=0;s<n.length&&i;s++)i=i[n[s]];return i}}const om=Symbol("_vte"),ja=t=>t.__isTeleport,go=Symbol("_leaveCb");function lm(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==bi){e=n;break}}return e}function Ff(t){if(!wc(t))return ja(t.type)&&t.children?lm(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&tt(n.default))return n.default()}}function Ac(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;Ac(ja(n.type)&&Ff(n)||n,e)}else t.shapeFlag&128?(t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)):t.transition=e}function Of(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function fu(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Ra=new WeakMap;function ur(t,e,n,i,s=!1){if(Qe(t)){t.forEach((S,g)=>ur(S,e&&(Qe(e)?e[g]:e),n,i,s));return}if(dr(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&ur(t,e,n,i.component.subTree);return}const r=i.shapeFlag&4?io(i.component):i.el,o=s?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===Tt?a.refs={}:a.refs,h=a.setupState,d=vt(h),p=h===Tt?rf:S=>fu(u,S)?!1:xt(d,S),v=(S,g)=>!(g&&fu(u,g));if(c!=null&&c!==l){if(hu(e),Dt(c))u[c]=null,p(c)&&(h[c]=null);else if(Qt(c)){const S=e;v(c,S.k)&&(c.value=null),S.k&&(u[S.k]=null)}}if(tt(l))Rr(l,a,12,[o,u]);else{const S=Dt(l),g=Qt(l);if(S||g){const m=()=>{if(t.f){const E=S?p(l)?h[l]:u[l]:v()||!t.k?l.value:u[t.k];if(s)Qe(E)&&pc(E,r);else if(Qe(E))E.includes(r)||E.push(r);else if(S)u[l]=[r],p(l)&&(h[l]=u[l]);else{const D=[r];v(l,t.k)&&(l.value=D),t.k&&(u[t.k]=D)}}else S?(u[l]=o,p(l)&&(h[l]=o)):g&&(v(l,t.k)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){const E=()=>{m(),Ra.delete(t)};E.id=-1,Ra.set(t,E),un(E,n)}else hu(t),m()}}}function hu(t){const e=Ra.get(t);e&&(e.flags|=8,Ra.delete(t))}$a().requestIdleCallback;$a().cancelIdleCallback;const dr=t=>!!t.type.__asyncLoader,wc=t=>t.type.__isKeepAlive;function cm(t,e){Bf(t,"a",e)}function um(t,e){Bf(t,"da",e)}function Bf(t,e,n=$t){const i=t.__wdc||(t.__wdc=()=>{let s=n;for(;s;){if(s.isDeactivated)return;s=s.parent}return t()});if(eo(e,i,n),n){let s=n.parent;for(;s&&s.parent;)wc(s.parent.vnode)&&dm(i,e,n,s),s=s.parent}}function dm(t,e,n,i){const s=eo(e,t,i,!0);kf(()=>{pc(i[e],s)},n)}function eo(t,e,n=$t,i=!1){if(n){const s=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{vi();const a=Pr(n),l=Un(e,n,t,o);return a(),xi(),l});return i?s.unshift(r):s.push(r),r}}const yi=t=>(e,n=$t)=>{(!Mr||t==="sp")&&eo(t,(...i)=>e(...i),n)},fm=yi("bm"),hm=yi("m"),pm=yi("bu"),mm=yi("u"),gm=yi("bum"),kf=yi("um"),_m=yi("sp"),vm=yi("rtg"),xm=yi("rtc");function Sm(t,e=$t){eo("ec",t,e)}const bm="components";function Mm(t,e){return Tm(bm,t,!0,e)||t}const ym=Symbol.for("v-ndc");function Tm(t,e,n=!0,i=!1){const s=mn||$t;if(s){const r=s.type;{const a=lg(r,!1);if(a&&(a===e||a===an(e)||a===Ka(an(e))))return r}const o=pu(s[t]||r[t],e)||pu(s.appContext[t],e);return!o&&i?r:o}}function pu(t,e){return t&&(t[e]||t[an(e)]||t[Ka(an(e))])}function Ut(t,e,n,i){let s;const r=n,o=Qe(t);if(o||Dt(t)){const a=o&&ji(t);let l=!1,c=!1;a&&(l=!Tn(t),c=Si(t),t=Ja(t)),s=new Array(t.length);for(let u=0,h=t.length;u<h;u++)s[u]=e(l?c?Ls(In(t[u])):In(t[u]):t[u],u,void 0,r)}else if(typeof t=="number"){s=new Array(t);for(let a=0;a<t;a++)s[a]=e(a+1,a,void 0,r)}else if(Mt(t))if(t[Symbol.iterator])s=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=e(t[u],u,l,r)}}else s=[];return s}const hl=t=>t?lh(t)?io(t):hl(t.parent):null,fr=jt(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>hl(t.parent),$root:t=>hl(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Vf(t),$forceUpdate:t=>t.f||(t.f=()=>{Ec(t.update)}),$nextTick:t=>t.n||(t.n=Rf.bind(t.proxy)),$watch:t=>am.bind(t)}),_o=(t,e)=>t!==Tt&&!t.__isScriptSetup&&xt(t,e),Em={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return s[e];case 4:return n[e];case 3:return r[e]}else{if(_o(i,e))return o[e]=1,i[e];if(s!==Tt&&xt(s,e))return o[e]=2,s[e];if(xt(r,e))return o[e]=3,r[e];if(n!==Tt&&xt(n,e))return o[e]=4,n[e];pl&&(o[e]=0)}}const c=fr[e];let u,h;if(c)return e==="$attrs"&&Zt(t.attrs,"get",""),c(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==Tt&&xt(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,xt(h,e))return h[e]},set({_:t},e,n){const{data:i,setupState:s,ctx:r}=t;return _o(s,e)?(s[e]=n,!0):i!==Tt&&xt(i,e)?(i[e]=n,!0):xt(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(n[a]||t!==Tt&&a[0]!=="$"&&xt(t,a)||_o(e,a)||xt(r,a)||xt(i,a)||xt(fr,a)||xt(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:xt(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function mu(t){return Qe(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let pl=!0;function Am(t){const e=Vf(t),n=t.proxy,i=t.ctx;pl=!1,e.beforeCreate&&gu(e.beforeCreate,t,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:d,beforeUpdate:p,updated:v,activated:S,deactivated:g,beforeDestroy:m,beforeUnmount:E,destroyed:D,unmounted:M,render:T,renderTracked:b,renderTriggered:A,errorCaptured:x,serverPrefetch:C,expose:L,inheritAttrs:U,components:z,directives:q,filters:B}=e;if(c&&wm(c,i,null),o)for(const V in o){const re=o[V];tt(re)&&(i[V]=re.bind(n))}if(s){const V=s.call(n,n);Mt(V)&&(t.data=Mc(V))}if(pl=!0,r)for(const V in r){const re=r[V],Q=tt(re)?re.bind(n,n):tt(re.get)?re.get.bind(n,n):qn,j=!tt(re)&&tt(re.set)?re.set.bind(n):qn,le=_l({get:Q,set:j});Object.defineProperty(i,V,{enumerable:!0,configurable:!0,get:()=>le.value,set:Ee=>le.value=Ee})}if(a)for(const V in a)Hf(a[V],i,n,V);if(l){const V=tt(l)?l.call(n):l;Reflect.ownKeys(V).forEach(re=>{im(re,V[re])})}u&&gu(u,t,"c");function te(V,re){Qe(re)?re.forEach(Q=>V(Q.bind(n))):re&&V(re.bind(n))}if(te(fm,h),te(hm,d),te(pm,p),te(mm,v),te(cm,S),te(um,g),te(Sm,x),te(xm,b),te(vm,A),te(gm,E),te(kf,M),te(_m,C),Qe(L))if(L.length){const V=t.exposed||(t.exposed={});L.forEach(re=>{Object.defineProperty(V,re,{get:()=>n[re],set:Q=>n[re]=Q,enumerable:!0})})}else t.exposed||(t.exposed={});T&&t.render===qn&&(t.render=T),U!=null&&(t.inheritAttrs=U),z&&(t.components=z),q&&(t.directives=q),C&&Of(t)}function wm(t,e,n=qn){Qe(t)&&(t=ml(t));for(const i in t){const s=t[i];let r;Mt(s)?"default"in s?r=ga(s.from||i,s.default,!0):r=ga(s.from||i):r=ga(s),Qt(r)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[i]=r}}function gu(t,e,n){Un(Qe(t)?t.map(i=>i.bind(e.proxy)):t.bind(e.proxy),e,n)}function Hf(t,e,n,i){let s=i.includes(".")?Nf(n,i):()=>n[i];if(Dt(t)){const r=e[t];tt(r)&&_a(s,r)}else if(tt(t))_a(s,t.bind(n));else if(Mt(t))if(Qe(t))t.forEach(r=>Hf(r,e,n,i));else{const r=tt(t.handler)?t.handler.bind(n):e[t.handler];tt(r)&&_a(s,r,t)}}function Vf(t){const e=t.type,{mixins:n,extends:i}=e,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!s.length&&!n&&!i?l=e:(l={},s.length&&s.forEach(c=>Pa(l,c,o,!0)),Pa(l,e,o)),Mt(e)&&r.set(e,l),l}function Pa(t,e,n,i=!1){const{mixins:s,extends:r}=e;r&&Pa(t,r,n,!0),s&&s.forEach(o=>Pa(t,o,n,!0));for(const o in e)if(!(i&&o==="expose")){const a=Cm[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Cm={data:_u,props:vu,emits:vu,methods:er,computed:er,beforeCreate:tn,created:tn,beforeMount:tn,mounted:tn,beforeUpdate:tn,updated:tn,beforeDestroy:tn,beforeUnmount:tn,destroyed:tn,unmounted:tn,activated:tn,deactivated:tn,errorCaptured:tn,serverPrefetch:tn,components:er,directives:er,watch:Pm,provide:_u,inject:Rm};function _u(t,e){return e?t?function(){return jt(tt(t)?t.call(this,this):t,tt(e)?e.call(this,this):e)}:e:t}function Rm(t,e){return er(ml(t),ml(e))}function ml(t){if(Qe(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function tn(t,e){return t?[...new Set([].concat(t,e))]:e}function er(t,e){return t?jt(Object.create(null),t,e):e}function vu(t,e){return t?Qe(t)&&Qe(e)?[...new Set([...t,...e])]:jt(Object.create(null),mu(t),mu(e??{})):e}function Pm(t,e){if(!t)return e;if(!e)return t;const n=jt(Object.create(null),t);for(const i in e)n[i]=tn(t[i],e[i]);return n}function zf(){return{app:null,config:{isNativeTag:rf,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Dm=0;function Lm(t,e){return function(i,s=null){tt(i)||(i=jt({},i)),s!=null&&!Mt(s)&&(s=null);const r=zf(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:Dm++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:ug,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&tt(u.install)?(o.add(u),u.install(c,...h)):tt(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,d){if(!l){const p=c._ceVNode||pi(i,s);return p.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),t(p,u,d),l=!0,c._container=u,u.__vue_app__=c,io(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Un(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=Rs;Rs=c;try{return u()}finally{Rs=h}}};return c}}let Rs=null;const Im=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${an(e)}Modifiers`]||t[`${Bi(e)}Modifiers`];function Um(t,e,...n){if(t.isUnmounted)return;const i=t.vnode.props||Tt;let s=n;const r=e.startsWith("update:"),o=r&&Im(i,e.slice(7));o&&(o.trim&&(s=n.map(u=>Dt(u)?u.trim():u)),o.number&&(s=n.map(Za)));let a,l=i[a=uo(e)]||i[a=uo(an(e))];!l&&r&&(l=i[a=uo(Bi(e))]),l&&Un(l,t,6,s);const c=i[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Un(c,t,6,s)}}const Nm=new WeakMap;function Gf(t,e,n=!1){const i=n?Nm:e.emitsCache,s=i.get(t);if(s!==void 0)return s;const r=t.emits;let o={},a=!1;if(!tt(t)){const l=c=>{const u=Gf(c,e,!0);u&&(a=!0,jt(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Mt(t)&&i.set(t,null),null):(Qe(r)?r.forEach(l=>o[l]=null):jt(o,r),Mt(t)&&i.set(t,o),o)}function to(t,e){return!t||!Xa(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),xt(t,e[0].toLowerCase()+e.slice(1))||xt(t,Bi(e))||xt(t,e))}function xu(t){const{type:e,vnode:n,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:d,setupState:p,ctx:v,inheritAttrs:S}=t,g=Ca(t);let m,E;try{if(n.shapeFlag&4){const M=s||i,T=M;m=zn(c.call(T,M,u,h,p,d,v)),E=a}else{const M=e;m=zn(M.length>1?M(h,{attrs:a,slots:o,emit:l}):M(h,null)),E=e.props?a:Fm(a)}}catch(M){es.length=0,Qa(M,t,1),m=pi(bi)}let D=m;if(E&&S!==!1){const M=Object.keys(E),{shapeFlag:T}=D;M.length&&T&7&&(r&&M.some(Ya)&&(E=Om(E,r)),D=Is(D,E,!1,!0))}if(n.dirs&&(D=Is(D,null,!1,!0),D.dirs=D.dirs?D.dirs.concat(n.dirs):n.dirs),n.transition){const M=ja(D.type)&&Ff(D)||D;Ac(M,n.transition)}return m=D,Ca(g),m}const Fm=t=>{let e;for(const n in t)(n==="class"||n==="style"||Xa(n))&&((e||(e={}))[n]=t[n]);return e},Om=(t,e)=>{const n={};for(const i in t)(!Ya(i)||!(i.slice(9)in e))&&(n[i]=t[i]);return n};function Bm(t,e,n){const{props:i,children:s,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return i?Su(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const d=u[h];if(Wf(o,i,d)&&!to(c,d))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?Su(i,o,c):!0:!!o;return!1}function Su(t,e,n){const i=Object.keys(e);if(i.length!==Object.keys(t).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(Wf(e,t,r)&&!to(n,r))return!0}return!1}function Wf(t,e,n){const i=t[n],s=e[n];return n==="style"&&Mt(i)&&Mt(s)?!Fi(i,s):i!==s}function km({vnode:t,parent:e,suspense:n},i){for(;e;){const s=e.subTree;if(s.suspense&&s.suspense.activeBranch===t&&(s.suspense.vnode.el=s.el=i,t=s),s===t)(t=e.vnode).el=i,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=i)}const Xf={},Yf=()=>Object.create(Xf),qf=t=>Object.getPrototypeOf(t)===Xf;function Hm(t,e,n,i=!1){const s={},r=Yf();t.propsDefaults=Object.create(null),Kf(t,e,s,r);for(const o in t.propsOptions[0])o in s||(s[o]=void 0);n?t.props=i?s:Wp(s):t.type.props?t.props=s:t.props=r,t.attrs=r}function Vm(t,e,n,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=t,a=vt(s),[l]=t.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let d=u[h];if(to(t.emitsOptions,d))continue;const p=e[d];if(l)if(xt(r,d))p!==r[d]&&(r[d]=p,c=!0);else{const v=an(d);s[v]=gl(l,a,v,p,t,!1)}else p!==r[d]&&(r[d]=p,c=!0)}}}else{Kf(t,e,s,r)&&(c=!0);let u;for(const h in a)(!e||!xt(e,h)&&((u=Bi(h))===h||!xt(e,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(s[h]=gl(l,a,h,void 0,t,!0)):delete s[h]);if(r!==a)for(const h in r)(!e||!xt(e,h))&&(delete r[h],c=!0)}c&&ci(t.attrs,"set","")}function Kf(t,e,n,i){const[s,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(or(l))continue;const c=e[l];let u;s&&xt(s,u=an(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:to(t.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=vt(n),c=a||Tt;for(let u=0;u<r.length;u++){const h=r[u];n[h]=gl(s,l,h,c[h],t,!xt(c,h))}}return o}function gl(t,e,n,i,s,r){const o=t[n];if(o!=null){const a=xt(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&tt(l)){const{propsDefaults:c}=s;if(n in c)i=c[n];else{const u=Pr(s);i=c[n]=l.call(null,e),u()}}else i=l;s.ce&&s.ce._setProp(n,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Bi(n))&&(i=!0))}return i}const zm=new WeakMap;function Zf(t,e,n=!1){const i=n?zm:e.propsCache,s=i.get(t);if(s)return s;const r=t.props,o={},a=[];let l=!1;if(!tt(t)){const u=h=>{l=!0;const[d,p]=Zf(h,e,!0);jt(o,d),p&&a.push(...p)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return Mt(t)&&i.set(t,As),As;if(Qe(r))for(let u=0;u<r.length;u++){const h=an(r[u]);bu(h)&&(o[h]=Tt)}else if(r)for(const u in r){const h=an(u);if(bu(h)){const d=r[u],p=o[h]=Qe(d)||tt(d)?{type:d}:jt({},d),v=p.type;let S=!1,g=!0;if(Qe(v))for(let m=0;m<v.length;++m){const E=v[m],D=tt(E)&&E.name;if(D==="Boolean"){S=!0;break}else D==="String"&&(g=!1)}else S=tt(v)&&v.name==="Boolean";p[0]=S,p[1]=g,(S||xt(p,"default"))&&a.push(h)}}const c=[o,a];return Mt(t)&&i.set(t,c),c}function bu(t){return t[0]!=="$"&&!or(t)}const Cc=t=>t==="_"||t==="_ctx"||t==="$stable",Rc=t=>Qe(t)?t.map(zn):[zn(t)],Gm=(t,e,n)=>{if(e._n)return e;const i=nm((...s)=>Rc(e(...s)),n);return i._c=!1,i},$f=(t,e,n)=>{const i=t._ctx;for(const s in t){if(Cc(s))continue;const r=t[s];if(tt(r))e[s]=Gm(s,r,i);else if(r!=null){const o=Rc(r);e[s]=()=>o}}},Jf=(t,e)=>{const n=Rc(e);t.slots.default=()=>n},Qf=(t,e,n)=>{for(const i in e)(n||!Cc(i))&&(t[i]=e[i])},Wm=(t,e,n)=>{const i=t.slots=Yf();if(t.vnode.shapeFlag&32){const s=e._;s?(Qf(i,e,n),n&&cf(i,"_",s,!0)):$f(e,i)}else e&&Jf(t,e)},Xm=(t,e,n)=>{const{vnode:i,slots:s}=t;let r=!0,o=Tt;if(i.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:Qf(s,e,n):(r=!e.$stable,$f(e,s)),o=e}else e&&(Jf(t,e),o={default:1});if(r)for(const a in s)!Cc(a)&&o[a]==null&&delete s[a]},un=$m;function Ym(t){return qm(t)}function qm(t,e){const n=$a();n.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:d,setScopeId:p=qn,insertStaticContent:v}=t,S=(R,I,G,oe=null,ne=null,$=null,pe=void 0,de=null,fe=!!I.dynamicChildren)=>{if(R===I)return;R&&!Gs(R,I)&&(oe=K(R),Ee(R,ne,$,!0),R=null),I.patchFlag===-2&&(fe=!1,I.dynamicChildren=null);const{type:ee,ref:be,shapeFlag:P}=I;switch(ee){case no:g(R,I,G,oe);break;case bi:m(R,I,G,oe);break;case xo:R==null&&E(I,G,oe,pe);break;case at:z(R,I,G,oe,ne,$,pe,de,fe);break;default:P&1?T(R,I,G,oe,ne,$,pe,de,fe):P&6?q(R,I,G,oe,ne,$,pe,de,fe):(P&64||P&128)&&ee.process(R,I,G,oe,ne,$,pe,de,fe,Xe)}be!=null&&ne?ur(be,R&&R.ref,$,I||R,!I):be==null&&R&&R.ref!=null&&ur(R.ref,null,$,R,!0)},g=(R,I,G,oe)=>{if(R==null)i(I.el=a(I.children),G,oe);else{const ne=I.el=R.el;I.children!==R.children&&c(ne,I.children)}},m=(R,I,G,oe)=>{R==null?i(I.el=l(I.children||""),G,oe):I.el=R.el},E=(R,I,G,oe)=>{[R.el,R.anchor]=v(R.children,I,G,oe,R.el,R.anchor)},D=({el:R,anchor:I},G,oe)=>{let ne;for(;R&&R!==I;)ne=d(R),i(R,G,oe),R=ne;i(I,G,oe)},M=({el:R,anchor:I})=>{let G;for(;R&&R!==I;)G=d(R),s(R),R=G;s(I)},T=(R,I,G,oe,ne,$,pe,de,fe)=>{if(I.type==="svg"?pe="svg":I.type==="math"&&(pe="mathml"),R==null)b(I,G,oe,ne,$,pe,de,fe);else{const ee=R.el&&R.el._isVueCE?R.el:null;try{ee&&ee._beginPatch(),C(R,I,ne,$,pe,de,fe)}finally{ee&&ee._endPatch()}}},b=(R,I,G,oe,ne,$,pe,de)=>{let fe,ee;const{props:be,shapeFlag:P,transition:Re,dirs:Me}=R;if(fe=R.el=o(R.type,$,be&&be.is,be),P&8?u(fe,R.children):P&16&&x(R.children,fe,null,oe,ne,vo(R,$),pe,de),Me&&Hi(R,null,oe,"created"),A(fe,R,R.scopeId,pe,oe),be){for(const _ in be)_!=="value"&&!or(_)&&r(fe,_,null,be[_],$,oe);"value"in be&&r(fe,"value",null,be.value,$),(ee=be.onVnodeBeforeMount)&&On(ee,oe,R)}Me&&Hi(R,null,oe,"beforeMount");const w=Km(ne,Re);w&&Re.beforeEnter(fe),i(fe,I,G),((ee=be&&be.onVnodeMounted)||w||Me)&&un(()=>{try{ee&&On(ee,oe,R),w&&Re.enter(fe),Me&&Hi(R,null,oe,"mounted")}finally{}},ne)},A=(R,I,G,oe,ne)=>{if(G&&p(R,G),oe)for(let $=0;$<oe.length;$++)p(R,oe[$]);if(ne){let $=ne.subTree;if(I===$||nh($.type)&&($.ssContent===I||$.ssFallback===I)){const pe=ne.vnode;A(R,pe,pe.scopeId,pe.slotScopeIds,ne.parent)}}},x=(R,I,G,oe,ne,$,pe,de,fe=0)=>{for(let ee=fe;ee<R.length;ee++){const be=R[ee]=de?li(R[ee]):zn(R[ee]);S(null,be,I,G,oe,ne,$,pe,de)}},C=(R,I,G,oe,ne,$,pe)=>{const de=I.el=R.el;let{patchFlag:fe,dynamicChildren:ee,dirs:be}=I;fe|=R.patchFlag&16;const P=R.props||Tt,Re=I.props||Tt;let Me;if(G&&Vi(G,!1),(Me=Re.onVnodeBeforeUpdate)&&On(Me,G,I,R),be&&Hi(I,R,G,"beforeUpdate"),G&&Vi(G,!0),ee&&(!R.dynamicChildren||R.dynamicChildren.length!==ee.length)&&(fe=0,pe=!1,ee=null),(P.innerHTML&&Re.innerHTML==null||P.textContent&&Re.textContent==null)&&u(de,""),ee?L(R.dynamicChildren,ee,de,G,oe,vo(I,ne),$):pe||re(R,I,de,null,G,oe,vo(I,ne),$,!1),fe>0){if(fe&16)U(de,P,Re,G,ne);else if(fe&2&&P.class!==Re.class&&r(de,"class",null,Re.class,ne),fe&4&&r(de,"style",P.style,Re.style,ne),fe&8){const w=I.dynamicProps;for(let _=0;_<w.length;_++){const N=w[_],H=P[N],Z=Re[N];(Z!==H||N==="value")&&r(de,N,H,Z,ne,G)}}fe&1&&R.children!==I.children&&u(de,I.children)}else!pe&&ee==null&&U(de,P,Re,G,ne);((Me=Re.onVnodeUpdated)||be)&&un(()=>{Me&&On(Me,G,I,R),be&&Hi(I,R,G,"updated")},oe)},L=(R,I,G,oe,ne,$,pe)=>{for(let de=0;de<I.length;de++){const fe=R[de],ee=I[de],be=fe.el&&(fe.type===at||!Gs(fe,ee)||fe.shapeFlag&198)?h(fe.el):G;S(fe,ee,be,null,oe,ne,$,pe,!0)}},U=(R,I,G,oe,ne)=>{if(I!==G){if(I!==Tt)for(const $ in I)!or($)&&!($ in G)&&r(R,$,I[$],null,ne,oe);for(const $ in G){if(or($))continue;const pe=G[$],de=I[$];pe!==de&&$!=="value"&&r(R,$,de,pe,ne,oe)}"value"in G&&r(R,"value",I.value,G.value,ne)}},z=(R,I,G,oe,ne,$,pe,de,fe)=>{const ee=I.el=R?R.el:a(""),be=I.anchor=R?R.anchor:a("");let{patchFlag:P,dynamicChildren:Re,slotScopeIds:Me}=I;Me&&(de=de?de.concat(Me):Me),R==null?(i(ee,G,oe),i(be,G,oe),x(I.children||[],G,be,ne,$,pe,de,fe)):P>0&&P&64&&Re&&R.dynamicChildren&&R.dynamicChildren.length===Re.length?(L(R.dynamicChildren,Re,G,ne,$,pe,de),(I.key!=null||ne&&I===ne.subTree)&&jf(R,I,!0)):re(R,I,G,be,ne,$,pe,de,fe)},q=(R,I,G,oe,ne,$,pe,de,fe)=>{I.slotScopeIds=de,R==null?I.shapeFlag&512?ne.ctx.activate(I,G,oe,pe,fe):B(I,G,oe,ne,$,pe,fe):W(R,I,fe)},B=(R,I,G,oe,ne,$,pe)=>{const de=R.component=ng(R,oe,ne);if(wc(R)&&(de.ctx.renderer=Xe),sg(de,!1,pe),de.asyncDep){if(ne&&ne.registerDep(de,te,pe),!R.el){const fe=de.subTree=pi(bi);m(null,fe,I,G),R.placeholder=fe.el}}else te(de,R,I,G,ne,$,pe)},W=(R,I,G)=>{const oe=I.component=R.component;if(Bm(R,I,G))if(oe.asyncDep&&!oe.asyncResolved){V(oe,I,G);return}else oe.next=I,oe.update();else I.el=R.el,oe.vnode=I},te=(R,I,G,oe,ne,$,pe)=>{const de=()=>{if(R.isMounted){let{next:P,bu:Re,u:Me,parent:w,vnode:_}=R;{const Se=eh(R);if(Se){P&&(P.el=_.el,V(R,P,pe)),Se.asyncDep.then(()=>{un(()=>{R.isUnmounted||ee()},ne)});return}}let N=P,H;Vi(R,!1),P?(P.el=_.el,V(R,P,pe)):P=_,Re&&ma(Re),(H=P.props&&P.props.onVnodeBeforeUpdate)&&On(H,w,P,_),Vi(R,!0);const Z=xu(R),ge=R.subTree;R.subTree=Z,S(ge,Z,h(ge.el),K(ge),R,ne,$),P.el=Z.el,N===null&&km(R,Z.el),Me&&un(Me,ne),(H=P.props&&P.props.onVnodeUpdated)&&un(()=>On(H,w,P,_),ne)}else{let P;const{el:Re,props:Me}=I,{bm:w,m:_,parent:N,root:H,type:Z}=R,ge=dr(I);Vi(R,!1),w&&ma(w),!ge&&(P=Me&&Me.onVnodeBeforeMount)&&On(P,N,I),Vi(R,!0);{H.ce&&H.ce._hasShadowRoot()&&H.ce._injectChildStyle(Z,R.parent?R.parent.type:void 0);const Se=R.subTree=xu(R);S(null,Se,G,oe,R,ne,$),I.el=Se.el}if(_&&un(_,ne),!ge&&(P=Me&&Me.onVnodeMounted)){const Se=I;un(()=>On(P,N,Se),ne)}(I.shapeFlag&256||N&&dr(N.vnode)&&N.vnode.shapeFlag&256)&&R.a&&un(R.a,ne),R.isMounted=!0,I=G=oe=null}};R.scope.on();const fe=R.effect=new hf(de);R.scope.off();const ee=R.update=fe.run.bind(fe),be=R.job=fe.runIfDirty.bind(fe);be.i=R,be.id=R.uid,fe.scheduler=()=>Ec(be),Vi(R,!0),ee()},V=(R,I,G)=>{I.component=R;const oe=R.vnode.props;R.vnode=I,R.next=null,Vm(R,I.props,oe,G),Xm(R,I.children,G),vi(),du(R),xi()},re=(R,I,G,oe,ne,$,pe,de,fe=!1)=>{const ee=R&&R.children,be=R?R.shapeFlag:0,P=I.children,{patchFlag:Re,shapeFlag:Me}=I;if(Re>0){if(Re&128){j(ee,P,G,oe,ne,$,pe,de,fe);return}else if(Re&256){Q(ee,P,G,oe,ne,$,pe,de,fe);return}}Me&8?(be&16&&ze(ee,ne,$),P!==ee&&u(G,P)):be&16?Me&16?j(ee,P,G,oe,ne,$,pe,de,fe):ze(ee,ne,$,!0):(be&8&&u(G,""),Me&16&&x(P,G,oe,ne,$,pe,de,fe))},Q=(R,I,G,oe,ne,$,pe,de,fe)=>{R=R||As,I=I||As;const ee=R.length,be=I.length,P=Math.min(ee,be);let Re;for(Re=0;Re<P;Re++){const Me=I[Re]=fe?li(I[Re]):zn(I[Re]);S(R[Re],Me,G,null,ne,$,pe,de,fe)}ee>be?ze(R,ne,$,!0,!1,P):x(I,G,oe,ne,$,pe,de,fe,P)},j=(R,I,G,oe,ne,$,pe,de,fe)=>{let ee=0;const be=I.length;let P=R.length-1,Re=be-1;for(;ee<=P&&ee<=Re;){const Me=R[ee],w=I[ee]=fe?li(I[ee]):zn(I[ee]);if(Gs(Me,w))S(Me,w,G,null,ne,$,pe,de,fe);else break;ee++}for(;ee<=P&&ee<=Re;){const Me=R[P],w=I[Re]=fe?li(I[Re]):zn(I[Re]);if(Gs(Me,w))S(Me,w,G,null,ne,$,pe,de,fe);else break;P--,Re--}if(ee>P){if(ee<=Re){const Me=Re+1,w=Me<be?I[Me].el:oe;for(;ee<=Re;)S(null,I[ee]=fe?li(I[ee]):zn(I[ee]),G,w,ne,$,pe,de,fe),ee++}}else if(ee>Re)for(;ee<=P;)Ee(R[ee],ne,$,!0),ee++;else{const Me=ee,w=ee,_=new Map;for(ee=w;ee<=Re;ee++){const ve=I[ee]=fe?li(I[ee]):zn(I[ee]);ve.key!=null&&_.set(ve.key,ee)}let N,H=0;const Z=Re-w+1;let ge=!1,Se=0;const ie=new Array(Z);for(ee=0;ee<Z;ee++)ie[ee]=0;for(ee=Me;ee<=P;ee++){const ve=R[ee];if(H>=Z){Ee(ve,ne,$,!0);continue}let Fe;if(ve.key!=null)Fe=_.get(ve.key);else for(N=w;N<=Re;N++)if(ie[N-w]===0&&Gs(ve,I[N])){Fe=N;break}Fe===void 0?Ee(ve,ne,$,!0):(ie[Fe-w]=ee+1,Fe>=Se?Se=Fe:ge=!0,S(ve,I[Fe],G,null,ne,$,pe,de,fe),H++)}const ce=ge?Zm(ie):As;for(N=ce.length-1,ee=Z-1;ee>=0;ee--){const ve=w+ee,Fe=I[ve],Ae=I[ve+1],ye=ve+1<be?Ae.el||th(Ae):oe;ie[ee]===0?S(null,Fe,G,ye,ne,$,pe,de,fe):ge&&(N<0||ee!==ce[N]?le(Fe,G,ye,2):N--)}}},le=(R,I,G,oe,ne=null)=>{const{el:$,type:pe,transition:de,children:fe,shapeFlag:ee}=R;if(ee&6){le(R.component.subTree,I,G,oe);return}if(ee&128){R.suspense.move(I,G,oe);return}if(ee&64){pe.move(R,I,G,Xe);return}if(pe===at){i($,I,G);for(let P=0;P<fe.length;P++)le(fe[P],I,G,oe);i(R.anchor,I,G);return}if(pe===xo){D(R,I,G);return}if(oe!==2&&ee&1&&de)if(oe===0)de.persisted&&!$[go]?i($,I,G):(de.beforeEnter($),i($,I,G),un(()=>de.enter($),ne));else{const{leave:P,delayLeave:Re,afterLeave:Me}=de,w=()=>{R.ctx.isUnmounted?s($):i($,I,G)},_=()=>{const N=$._isLeaving||!!$[go];$._isLeaving&&$[go](!0),de.persisted&&!N?w():P($,()=>{w(),Me&&Me()})};Re?Re($,w,_):_()}else i($,I,G)},Ee=(R,I,G,oe=!1,ne=!1)=>{const{type:$,props:pe,ref:de,children:fe,dynamicChildren:ee,shapeFlag:be,patchFlag:P,dirs:Re,cacheIndex:Me,memo:w}=R;if(P===-2&&(ne=!1),de!=null&&(vi(),ur(de,null,G,R,!0),xi()),Me!=null&&(I.renderCache[Me]=void 0),be&256){I.ctx.deactivate(R);return}const _=be&1&&Re,N=!dr(R);let H;if(N&&(H=pe&&pe.onVnodeBeforeUnmount)&&On(H,I,R),be&6)Ne(R.component,G,oe);else{if(be&128){R.suspense.unmount(G,oe);return}_&&Hi(R,null,I,"beforeUnmount"),be&64?R.type.remove(R,I,G,Xe,oe):ee&&!ee.hasOnce&&($!==at||P>0&&P&64)?ze(ee,I,G,!1,!0):($===at&&P&384||!ne&&be&16)&&ze(fe,I,G),oe&&ke(R)}const Z=w!=null&&Me==null;(N&&(H=pe&&pe.onVnodeUnmounted)||_||Z)&&un(()=>{H&&On(H,I,R),_&&Hi(R,null,I,"unmounted"),Z&&(R.el=null)},G)},ke=R=>{const{type:I,el:G,anchor:oe,transition:ne}=R;if(I===at){he(G,oe);return}if(I===xo){M(R);return}const $=()=>{s(G),ne&&!ne.persisted&&ne.afterLeave&&ne.afterLeave()};if(R.shapeFlag&1&&ne&&!ne.persisted){const{leave:pe,delayLeave:de}=ne,fe=()=>pe(G,$);de?de(R.el,$,fe):fe()}else $()},he=(R,I)=>{let G;for(;R!==I;)G=d(R),s(R),R=G;s(I)},Ne=(R,I,G)=>{const{bum:oe,scope:ne,job:$,subTree:pe,um:de,m:fe,a:ee}=R;Mu(fe),Mu(ee),oe&&ma(oe),ne.stop(),$&&($.flags|=8,Ee(pe,R,I,G)),de&&un(de,I),un(()=>{R.isUnmounted=!0},I)},ze=(R,I,G,oe=!1,ne=!1,$=0)=>{for(let pe=$;pe<R.length;pe++)Ee(R[pe],I,G,oe,ne)},K=R=>{if(R.shapeFlag&6)return K(R.component.subTree);if(R.shapeFlag&128)return R.suspense.next();const I=d(R.anchor||R.el),G=I&&I[om];return G?d(G):I};let ae=!1;const Te=(R,I,G)=>{let oe;R==null?I._vnode&&(Ee(I._vnode,null,null,!0),oe=I._vnode.component):S(I._vnode||null,R,I,null,null,null,G),I._vnode=R,ae||(ae=!0,du(oe),Df(),ae=!1)},Xe={p:S,um:Ee,m:le,r:ke,mt:B,mc:x,pc:re,pbc:L,n:K,o:t};return{render:Te,hydrate:void 0,createApp:Lm(Te)}}function vo({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Vi({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function Km(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function jf(t,e,n=!1){const i=t.children,s=e.children;if(Qe(i)&&Qe(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=li(s[r]),a.el=o.el),!n&&a.patchFlag!==-2&&jf(o,a)),a.type===no&&(a.patchFlag===-1&&(a=s[r]=li(a)),a.el=o.el),a.type===bi&&!a.el&&(a.el=o.el)}}function Zm(t){const e=t.slice(),n=[0];let i,s,r,o,a;const l=t.length;for(i=0;i<l;i++){const c=t[i];if(c!==0){if(s=n[n.length-1],t[s]<c){e[i]=s,n.push(i);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[i]=n[r-1]),n[r]=i)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function eh(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:eh(e)}function Mu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function th(t){if(t.placeholder)return t.placeholder;const e=t.component;return e?th(e.subTree):null}const nh=t=>t.__isSuspense;function $m(t,e){e&&e.pendingBranch?Qe(t)?e.effects.push(...t):e.effects.push(t):tm(t)}const at=Symbol.for("v-fgt"),no=Symbol.for("v-txt"),bi=Symbol.for("v-cmt"),xo=Symbol.for("v-stc"),es=[];let gn=null;function _e(t=!1){es.push(gn=t?null:[])}function ih(){es.pop(),gn=es[es.length-1]||null}let Sr=1;function yu(t,e=!1){Sr+=t,t<0&&gn&&e&&(gn.hasOnce=!0)}function sh(t){return t.dynamicChildren=Sr>0?gn||As:null,ih(),Sr>0&&gn&&gn.push(t),t}function xe(t,e,n,i,s,r){return sh(f(t,e,n,i,s,r,!0))}function rh(t,e,n,i,s){return sh(pi(t,e,n,i,s,!0))}function ah(t){return t?t.__v_isVNode===!0:!1}function Gs(t,e){return t.type===e.type&&t.key===e.key}const oh=({key:t})=>t??null,va=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Dt(t)||Qt(t)||tt(t)?{i:mn,r:t,k:e,f:!!n}:t:null);function f(t,e=null,n=null,i=0,s=null,r=t===at?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&oh(e),ref:e&&va(e),scopeId:If,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:mn};return a?(Da(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=Dt(n)?8:16),Sr>0&&!o&&gn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&gn.push(l),l}const pi=Jm;function Jm(t,e=null,n=null,i=0,s=null,r=!1){if((!t||t===ym)&&(t=bi),ah(t)){const a=Is(t,e,!0);return n&&Da(a,n),Sr>0&&!r&&gn&&(a.shapeFlag&6?gn[gn.indexOf(t)]=a:gn.push(a)),a.patchFlag=-2,a}if(cg(t)&&(t=t.__vccOpts),e){e=Qm(e);let{class:a,style:l}=e;a&&!Dt(a)&&(e.class=ft(a)),Mt(l)&&(Tc(l)&&!Qe(l)&&(l=jt({},l)),e.style=qt(l))}const o=Dt(t)?1:nh(t)?128:ja(t)?64:Mt(t)?4:tt(t)?2:0;return f(t,e,n,i,s,o,r,!0)}function Qm(t){return t?Tc(t)||qf(t)?jt({},t):t:null}function Is(t,e,n=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?jm(s||{},e):s,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&oh(c),ref:e&&e.ref?n&&r?Qe(r)?r.concat(va(e)):[r,va(e)]:va(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==at?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Is(t.ssContent),ssFallback:t.ssFallback&&Is(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce};return l&&i&&Ac(u,l.clone(u)),u}function Ke(t=" ",e=0){return pi(no,null,t,e)}function ht(t="",e=!1){return e?(_e(),rh(bi,null,t)):pi(bi,null,t)}function zn(t){return t==null||typeof t=="boolean"?pi(bi):Qe(t)?pi(at,null,t.slice()):ah(t)?li(t):pi(no,null,String(t))}function li(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Is(t)}function Da(t,e){let n=0;const{shapeFlag:i}=t;if(e==null)e=null;else if(Qe(e))n=16;else if(typeof e=="object")if(i&65){const s=e.default;s&&(s._c&&(s._d=!1),Da(t,s()),s._c&&(s._d=!0));return}else{n=32;const s=e._;!s&&!qf(e)?e._ctx=mn:s===3&&mn&&(mn.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(tt(e)){if(i&65){Da(t,{default:e});return}e={default:e,_ctx:mn},n=32}else e=String(e),i&64?(n=16,e=[Ke(e)]):n=8;t.children=e,t.shapeFlag|=n}function jm(...t){const e={};for(let n=0;n<t.length;n++){const i=t[n];for(const s in i)if(s==="class")e.class!==i.class&&(e.class=ft([e.class,i.class]));else if(s==="style")e.style=qt([e.style,i.style]);else if(Xa(s)){const r=e[s],o=i[s];o&&r!==o&&!(Qe(r)&&r.includes(o))?e[s]=r?[].concat(r,o):o:o==null&&r==null&&!Ya(s)&&(e[s]=o)}else s!==""&&(e[s]=i[s])}return e}function On(t,e,n,i=null){Un(t,e,7,[n,i])}const eg=zf();let tg=0;function ng(t,e,n){const i=t.type,s=(e?e.appContext:t.appContext)||eg,r={uid:tg++,vnode:t,type:i,parent:e,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Ep(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(s.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Zf(i,s),emitsOptions:Gf(i,s),emit:null,emitted:null,propsDefaults:Tt,inheritAttrs:i.inheritAttrs,ctx:Tt,data:Tt,props:Tt,attrs:Tt,slots:Tt,refs:Tt,setupState:Tt,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=Um.bind(null,r),t.ce&&t.ce(r),r}let $t=null;const ig=()=>$t||mn;let La,br;{const t=$a(),e=(n,i)=>{let s;return(s=t[n])||(s=t[n]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};La=e("__VUE_INSTANCE_SETTERS__",n=>$t=n),br=e("__VUE_SSR_SETTERS__",n=>Mr=n)}const Pr=t=>{const e=$t;return La(t),t.scope.on(),()=>{t.scope.off(),La(e)}},Tu=()=>{$t&&$t.scope.off(),La(null)};function lh(t){return t.vnode.shapeFlag&4}let Mr=!1;function sg(t,e=!1,n=!1){e&&br(e);const{props:i,children:s}=t.vnode,r=lh(t);Hm(t,i,r,e),Wm(t,s,n||e);const o=r?rg(t,e):void 0;return e&&br(!1),o}function rg(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Em);const{setup:i}=n;if(i){vi();const s=t.setupContext=i.length>1?og(t):null,r=Pr(t),o=Rr(i,t,0,[t.props,s]),a=af(o);if(xi(),r(),(a||t.sp)&&!dr(t)&&Of(t),a){if(o.then(Tu,Tu),e)return o.then(l=>{br(!0);try{Eu(t,l,e)}finally{br(!1)}}).catch(l=>{Qa(l,t,0)});t.asyncDep=o}else Eu(t,o)}else ch(t)}function Eu(t,e,n){tt(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Mt(e)&&(t.setupState=wf(e)),ch(t)}function ch(t,e,n){const i=t.type;t.render||(t.render=i.render||qn);{const s=Pr(t);vi();try{Am(t)}finally{xi(),s()}}}const ag={get(t,e){return Zt(t,"get",""),t[e]}};function og(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,ag),slots:t.slots,emit:t.emit,expose:e}}function io(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(wf(Xp(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in fr)return fr[n](t)},has(e,n){return n in e||n in fr}})):t.proxy}function lg(t,e=!0){return tt(t)?t.displayName||t.name:t.name||e&&t.__name}function cg(t){return tt(t)&&"__vccOpts"in t}const _l=(t,e)=>$p(t,e,Mr),ug="3.5.41";/**
* @vue/runtime-dom v3.5.41
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let vl;const Au=typeof window<"u"&&window.trustedTypes;if(Au)try{vl=Au.createPolicy("vue",{createHTML:t=>t})}catch{}const uh=vl?t=>vl.createHTML(t):t=>t,dg="http://www.w3.org/2000/svg",fg="http://www.w3.org/1998/Math/MathML",ai=typeof document<"u"?document:null,wu=ai&&ai.createElement("template"),hg={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,i)=>{const s=e==="svg"?ai.createElementNS(dg,t):e==="mathml"?ai.createElementNS(fg,t):n?ai.createElement(t,{is:n}):ai.createElement(t);return t==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:t=>ai.createTextNode(t),createComment:t=>ai.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>ai.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,i,s,r){const o=n?n.previousSibling:e.lastChild;if(s&&(s===r||s.nextSibling))for(;e.insertBefore(s.cloneNode(!0),n),!(s===r||!(s=s.nextSibling)););else{wu.innerHTML=uh(i==="svg"?`<svg>${t}</svg>`:i==="mathml"?`<math>${t}</math>`:t);const a=wu.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},pg=Symbol("_vtc");function mg(t,e,n){const i=t[pg];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const Ia=Symbol("_vod"),dh=Symbol("_vsh"),gg={name:"show",beforeMount(t,{value:e},{transition:n}){t[Ia]=t.style.display==="none"?"":t.style.display,n&&e?n.beforeEnter(t):Ws(t,e)},mounted(t,{value:e},{transition:n}){n&&e&&n.enter(t)},updated(t,{value:e,oldValue:n},{transition:i}){!e!=!n&&(i?e?(i.beforeEnter(t),Ws(t,!0),i.enter(t)):i.leave(t,()=>{Ws(t,!1)}):Ws(t,e))},beforeUnmount(t,{value:e}){Ws(t,e)}};function Ws(t,e){t.style.display=e?t[Ia]:"none",t[dh]=!e}const _g=Symbol(""),vg=/(?:^|;)\s*display\s*:/;function xg(t,e,n){const i=t.style,s=Dt(n);let r=!1;if(n&&!s){if(e)if(Dt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&tr(i,a,"")}else for(const o in e)n[o]==null&&tr(i,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?bg(t,o,!Dt(e)&&e?e[o]:void 0,a)||tr(i,o,a):tr(i,o,"")}}else if(s){if(e!==n){const o=i[_g];o&&(n+=";"+o),i.cssText=n,r=vg.test(n)}}else e&&t.removeAttribute("style");Ia in t&&(t[Ia]=r?i.display:"",t[dh]&&(i.display="none"))}const Cu=/\s*!important$/;function tr(t,e,n){if(Qe(n))n.forEach(i=>tr(t,e,i));else if(n==null&&(n=""),e.startsWith("--"))t.setProperty(e,n);else{const i=Sg(t,e);Cu.test(n)?t.setProperty(Bi(i),n.replace(Cu,""),"important"):t[i]=n}}const Ru=["Webkit","Moz","ms"],So={};function Sg(t,e){const n=So[e];if(n)return n;let i=an(e);if(i!=="filter"&&i in t)return So[e]=i;i=Ka(i);for(let s=0;s<Ru.length;s++){const r=Ru[s]+i;if(r in t)return So[e]=r}return e}function bg(t,e,n,i){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Dt(i)&&n===i}const Pu="http://www.w3.org/1999/xlink";function Du(t,e,n,i,s,r=yp(e)){i&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Pu,e.slice(6,e.length)):t.setAttributeNS(Pu,e,n):n==null||r&&!uf(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Zn(n)?String(n):n)}function Lu(t,e,n,i,s){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?uh(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=uf(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(s||e)}function di(t,e,n,i){t.addEventListener(e,n,i)}function Mg(t,e,n,i){t.removeEventListener(e,n,i)}const Iu=Symbol("_vei");function yg(t,e,n,i,s=null){const r=t[Iu]||(t[Iu]={}),o=r[e];if(i&&o)o.value=i;else{const[a,l]=Ag(e);if(i){const c=r[e]=Rg(i,s);di(t,a,c,l)}else o&&(Mg(t,a,o,l),r[e]=void 0)}}const Tg=/(Once|Passive|Capture)$/,Eg=/^on:?(?:Once|Passive|Capture)$/;function Ag(t){let e,n;for(;(n=t.match(Tg))&&!Eg.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Bi(t.slice(2)),e]}let bo=0;const wg=Promise.resolve(),Cg=()=>bo||(wg.then(()=>bo=0),bo=Date.now());function Rg(t,e){const n=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=n.attached)return;const s=n.value;if(Qe(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&Un(c,e,5,a)}}else Un(s,e,5,[i])};return n.value=t,n.attached=Cg(),n}const Uu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,Pg=(t,e,n,i,s,r)=>{const o=s==="svg";e==="class"?mg(t,i,o):e==="style"?xg(t,n,i):Xa(e)?Ya(e)||yg(t,e,n,i,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Dg(t,e,i,o))?(Lu(t,e,i),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Du(t,e,i,o,r,e!=="value")):t._isVueCE&&(Lg(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Dt(i)))?Lu(t,an(e),i,r,e):(e==="true-value"?t._trueValue=i:e==="false-value"&&(t._falseValue=i),Du(t,e,i,o))};function Dg(t,e,n,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in t&&Uu(e)&&tt(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const s=t.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return Uu(e)&&Dt(n)?!1:e in t}function Lg(t,e){const n=t._def.props;if(!n)return!1;const i=an(e);return Array.isArray(n)?n.some(s=>an(s)===i):Object.keys(n).some(s=>an(s)===i)}const Oi=t=>{const e=t.props["onUpdate:modelValue"]||!1;return Qe(e)?n=>ma(e,n):e};function Ig(t){t.target.composing=!0}function Nu(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const _n=Symbol("_assign"),Hr=Symbol("_initialValue");function Mo(t,e,n){return e&&(t=t.trim()),n&&(t=Za(t)),t}const je={created(t,{modifiers:{lazy:e,trim:n,number:i}},s){t.parentNode&&(t.type==="text"?t[Hr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Hr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[_n]=Oi(s);const r=i||s.props&&s.props.type==="number";di(t,e?"change":"input",o=>{o.target.composing||t[_n](Mo(t.value,n,r))}),(n||r)&&di(t,"change",()=>{t.value=Mo(t.value,n,r)}),e||(di(t,"compositionstart",Ig),di(t,"compositionend",Nu),di(t,"change",Nu))},mounted(t,{value:e,modifiers:{trim:n,number:i}}){const s=e??"",r=t[Hr];delete t[Hr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[_n](Mo(t.value,n,i)):t.value=s},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:i,trim:s,number:r}},o){if(t[_n]=Oi(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Za(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(i&&e===n||s&&t.value.trim()===l)||(t.value=l)}},Ug={deep:!0,created(t,e,n){t[_n]=Oi(n),di(t,"change",()=>{const i=t._modelValue,s=Us(t),r=t.checked,o=t[_n];if(Qe(i)){const a=gc(i,s),l=a!==-1;if(r&&!l)o(i.concat(s));else if(!r&&l){const c=[...i];c.splice(a,1),o(c)}}else if(Os(i)){const a=new Set(i);r?a.add(s):a.delete(s),o(a)}else o(fh(t,r))})},mounted:Fu,beforeUpdate(t,e,n){t[_n]=Oi(n),Fu(t,e,n)}};function Fu(t,{value:e,oldValue:n},i){t._modelValue=e;let s;if(Qe(e))s=gc(e,i.props.value)>-1;else if(Os(e))s=e.has(i.props.value);else{if(e===n)return;s=Fi(e,fh(t,!0))}t.checked!==s&&(t.checked=s)}const Ng={created(t,{value:e},n){t.checked=Fi(e,n.props.value),t[_n]=Oi(n),di(t,"change",()=>{t[_n](Us(t))})},beforeUpdate(t,{value:e,oldValue:n},i){t[_n]=Oi(i),e!==n&&(t.checked=Fi(e,i.props.value))}},nr={deep:!0,created(t,{value:e,modifiers:{number:n}},i){t._modelValue=e,di(t,"change",()=>{const s=Array.prototype.filter.call(t.options,r=>r.selected).map(r=>n?Za(Us(r)):Us(r));t[_n](t.multiple?Os(t._modelValue)?new Set(s):s:s[0]),t._assigning=!0,Rf(()=>{t._assigning=!1})}),t[_n]=Oi(i)},mounted(t,{value:e}){Ou(t,e)},beforeUpdate(t,{value:e},n){t._modelValue=e,t[_n]=Oi(n)},updated(t,{value:e}){t._assigning||Ou(t,e)}};function Ou(t,e){const n=t.multiple,i=Qe(e);if(!(n&&!i&&!Os(e))){for(let s=0,r=t.options.length;s<r;s++){const o=t.options[s],a=Us(o);if(n)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=e.some(c=>String(c)===String(a)):o.selected=gc(e,a)>-1}else o.selected=e.has(a);else if(Fi(Us(o),e)){t.selectedIndex!==s&&(t.selectedIndex=s);return}}!n&&t.selectedIndex!==-1&&(t.selectedIndex=-1)}}function Us(t){return"_value"in t?t._value:t.value}function fh(t,e){const n=e?"_trueValue":"_falseValue";return n in t?t[n]:e}const hh={created(t,e,n){Vr(t,e,n,null,"created")},mounted(t,e,n){Vr(t,e,n,null,"mounted")},beforeUpdate(t,e,n,i){Vr(t,e,n,i,"beforeUpdate")},updated(t,e,n,i){Vr(t,e,n,i,"updated")}};function Fg(t,e){switch(t){case"SELECT":return nr;case"TEXTAREA":return je;default:switch(e){case"checkbox":return Ug;case"radio":return Ng;default:return je}}}function Vr(t,e,n,i,s){const o=Fg(t.tagName,n.props&&n.props.type)[s];o&&o(t,e,n,i)}const Og=["ctrl","shift","alt","meta"],Bg={stop:t=>t.stopPropagation(),prevent:t=>t.preventDefault(),self:t=>t.target!==t.currentTarget,ctrl:t=>!t.ctrlKey,shift:t=>!t.shiftKey,alt:t=>!t.altKey,meta:t=>!t.metaKey,left:t=>"button"in t&&t.button!==0,middle:t=>"button"in t&&t.button!==1,right:t=>"button"in t&&t.button!==2,exact:(t,e)=>Og.some(n=>t[`${n}Key`]&&!e.includes(n))},dt=(t,e)=>{if(!t)return t;const n=t._withMods||(t._withMods={}),i=e.join(".");return n[i]||(n[i]=(s,...r)=>{for(let o=0;o<e.length;o++){const a=Bg[e[o]];if(a&&a(s,e))return}return t(s,...r)})},kg={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ft=(t,e)=>{const n=t._withKeys||(t._withKeys={}),i=e.join(".");return n[i]||(n[i]=s=>{if(!("key"in s))return;const r=Bi(s.key);if(e.some(o=>o===r||kg[o]===r))return t(s)})},Hg=jt({patchProp:Pg},hg);let Bu;function Vg(){return Bu||(Bu=Ym(Hg))}const zg=(...t)=>{const e=Vg().createApp(...t),{mount:n}=e;return e.mount=i=>{const s=Wg(i);if(!s)return;const r=e._component;!tt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=n(s,!1,Gg(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},e};function Gg(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Wg(t){return Dt(t)?document.querySelector(t):t}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="186",Xg=0,ku=1,Yg=2,xa=1,qg=2,ir=3,ts=0,dn=1,fi=2,mi=0,hr=1,oi=2,Hu=3,Vu=4,Kg=5,ys=100,Zg=101,$g=102,Jg=103,Qg=104,jg=200,e0=201,t0=202,n0=203,ph=204,mh=205,i0=206,s0=207,r0=208,a0=209,o0=210,l0=211,c0=212,u0=213,d0=214,xl=0,Sl=1,bl=2,yr=3,Ml=4,yl=5,Tl=6,El=7,gh=0,f0=1,h0=2,Kn=0,_h=1,vh=2,xh=3,Sh=4,bh=5,Mh=6,yh=7,Th=300,ns=301,Ns=302,yo=303,To=304,so=306,Al=1e3,hi=1001,wl=1002,zt=1003,p0=1004,zr=1005,Jt=1006,Eo=1007,$i=1008,yn=1009,Eh=1010,Ah=1011,Tr=1012,Dc=1013,$n=1014,Xn=1015,Jn=1016,Lc=1017,Ic=1018,Er=1020,wh=35902,Ch=35899,Rh=1021,Ph=1022,Pn=1023,Mi=1026,Ji=1027,Dh=1028,Uc=1029,is=1030,Nc=1031,Fc=1033,Sa=33776,ba=33777,Ma=33778,ya=33779,Cl=35840,Rl=35841,Pl=35842,Dl=35843,Ll=36196,Il=37492,Ul=37496,Nl=37488,Fl=37489,Ua=37490,Ol=37491,Bl=37808,kl=37809,Hl=37810,Vl=37811,zl=37812,Gl=37813,Wl=37814,Xl=37815,Yl=37816,ql=37817,Kl=37818,Zl=37819,$l=37820,Jl=37821,Ql=36492,jl=36494,ec=36495,tc=36283,nc=36284,Na=36285,ic=36286,m0=3200,zu=0,g0=1,Ui="",bn="srgb",Fa="srgb-linear",Oa="linear",St="srgb",Ao=7680,_0=519,v0=512,x0=513,S0=514,Oc=515,b0=516,M0=517,Bc=518,y0=519,T0=35044,Gu="300 es",Yn=2e3,Ba=2001;function E0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ka(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function A0(){const t=ka("canvas");return t.style.display="block",t}const Wu={};function Xu(...t){const e="THREE."+t.shift();console.log(e,...t)}function Lh(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=Lh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=Lh(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ps(...t){const e=t.join(" ");e in Wu||(Wu[e]=!0,Je(...t))}function w0(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const C0={[xl]:Sl,[bl]:Tl,[Ml]:El,[yr]:yl,[Sl]:xl,[Tl]:bl,[El]:Ml,[yl]:yr};class rs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=Math.PI/180,sc=180/Math.PI;function Dr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xt[t&255]+Xt[t>>8&255]+Xt[t>>16&255]+Xt[t>>24&255]+"-"+Xt[e&255]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[n&63|128]+Xt[n>>8&255]+"-"+Xt[n>>16&255]+Xt[n>>24&255]+Xt[i&255]+Xt[i>>8&255]+Xt[i>>16&255]+Xt[i>>24&255]).toLowerCase()}function ot(t,e,n){return Math.max(e,Math.min(n,t))}function R0(t,e){return(t%e+e)%e}function Co(t,e,n){return(1-n)*t+n*e}function Xs(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function cn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Yc=class Yc{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;let ct=Yc;class Bs{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],v=r[o+2],S=r[o+3];if(h!==S||l!==d||c!==p||u!==v){let g=l*d+c*p+u*v+h*S;g<0&&(d=-d,p=-p,v=-v,S=-S,g=-g);let m=1-a;if(g<.9995){const E=Math.acos(g),D=Math.sin(E);m=Math.sin(m*E)/D,a=Math.sin(a*E)/D,l=l*m+d*a,c=c*m+p*a,u=u*m+v*a,h=h*m+S*a}else{l=l*m+d*a,c=c*m+p*a,u=u*m+v*a,h=h*m+S*a;const E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return e[n]=a*v+u*h+l*p-c*d,e[n+1]=l*v+u*d+c*h-a*p,e[n+2]=c*v+u*p+a*d-l*h,e[n+3]=u*v-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"YXZ":this._x=d*u*h+c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"ZXY":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h-d*p*v;break;case"ZYX":this._x=d*u*h-c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h+d*p*v;break;case"YZX":this._x=d*u*h+c*p*v,this._y=c*p*h+d*u*v,this._z=c*u*v-d*p*h,this._w=c*u*h-d*p*v;break;case"XZY":this._x=d*u*h-c*p*v,this._y=c*p*h-d*u*v,this._z=c*u*v+d*p*h,this._w=c*u*h+d*p*v;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,o=e._w,a=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const qc=class qc{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Yu.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,o=n.x,a=n.y,l=n.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ro.copy(this).projectOnVector(e),this.sub(Ro)}reflect(e){return this.sub(Ro.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qc.prototype.isVector3=!0;let k=qc;const Ro=new k,Yu=new Bs,Kc=class Kc{constructor(e,n,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c)}set(e,n,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=n,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],v=i[8],S=s[0],g=s[3],m=s[6],E=s[1],D=s[4],M=s[7],T=s[2],b=s[5],A=s[8];return r[0]=o*S+a*E+l*T,r[3]=o*g+a*D+l*b,r[6]=o*m+a*M+l*A,r[1]=c*S+u*E+h*T,r[4]=c*g+u*D+h*b,r[7]=c*m+u*M+h*A,r[2]=d*S+p*E+v*T,r[5]=d*g+p*D+v*b,r[8]=d*m+p*M+v*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return n*o*u-n*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,v=n*h+i*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/v;return e[0]=h*S,e[1]=(s*c-u*i)*S,e[2]=(a*i-s*o)*S,e[3]=d*S,e[4]=(u*n-s*l)*S,e[5]=(s*r-a*n)*S,e[6]=p*S,e[7]=(i*l-c*n)*S,e[8]=(o*n-i*r)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(e,n)),this}rotate(e){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-e)),this}translate(e,n){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;let et=Kc;const Po=new et,qu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P0(){const t={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===St&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ps("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ps("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Fa]:{primaries:e,whitePoint:i,transfer:Oa,toXYZ:qu,fromXYZ:Ku,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:qu,fromXYZ:Ku,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),t}const lt=P0();function gi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ds(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let cs;class D0{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cs===void 0&&(cs=ka("canvas")),cs.width=e.width,cs.height=e.height;const s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=ka("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gi(n[i]/255)*255):n[i]=gi(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let L0=0;class kc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Do(s[o].image)):r.push(Do(s[o]))}else r=Do(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Do(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?D0.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let I0=0;const Lo=new k;class on extends rs{constructor(e=on.DEFAULT_IMAGE,n=on.DEFAULT_MAPPING,i=hi,s=hi,r=Jt,o=$i,a=Pn,l=yn,c=on.DEFAULT_ANISOTROPY,u=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Dr(),this.name="",this.source=new kc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Al:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case wl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Al:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case wl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Th;on.DEFAULT_ANISOTROPY=1;const Zc=class Zc{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],v=l[9],S=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+S)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(c+1)/2,M=(p+1)/2,T=(m+1)/2,b=(u+d)/4,A=(h+S)/4,x=(v+g)/4;return D>M&&D>T?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=b/i,r=A/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=x/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=A/r,s=x/r),this.set(i,s,r,n),this}let E=Math.sqrt((g-v)*(g-v)+(h-S)*(h-S)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-v)/E,this.y=(h-S)/E,this.z=(d-u)/E,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ot(this.x,e.x,n.x),this.y=ot(this.y,e.y,n.y),this.z=ot(this.z,e.z,n.z),this.w=ot(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ot(this.x,e,n),this.y=ot(this.y,e,n),this.z=ot(this.z,e,n),this.w=ot(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;let Pt=Zc;class U0 extends rs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Pt(0,0,e,n),this.scissorTest=!1,this.viewport=new Pt(0,0,e,n),this.textures=[];const s={width:e,height:n,depth:i.depth},r=new on(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new kc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends U0{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Ih extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class N0 extends on{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Wa=class Wa{constructor(e,n,i,s,r,o,a,l,c,u,h,d,p,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,o,a,l,c,u,h,d,p,v,S,g)}set(e,n,i,s,r,o,a,l,c,u,h,d,p,v,S,g){const m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=v,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wa().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,p=o*h,v=a*u,S=a*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+v*c,n[5]=d-S*c,n[9]=-a*l,n[2]=S-d*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,v=c*u,S=c*h;n[0]=d+S*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=p*a-v,n[6]=S+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,v=c*u,S=c*h;n[0]=d-S*a,n[4]=-o*h,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*u,n[9]=S-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,v=a*u,S=a*h;n[0]=l*u,n[4]=v*c-p,n[8]=d*c+S,n[1]=l*h,n[5]=S*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*u,n[4]=S-d*h,n[8]=v*h+p,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-c*u,n[6]=p*h+v,n[10]=d-S*h}else if(e.order==="XZY"){const d=o*l,p=o*c,v=a*l,S=a*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+S,n[5]=o*u,n[9]=p*h-v,n[2]=v*h-p,n[6]=a*u,n[10]=S*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(F0,e,O0)}lookAt(e,n,i){const s=this.elements;return fn.subVectors(e,n),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),wi.crossVectors(i,fn),wi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),wi.crossVectors(i,fn)),wi.normalize(),Gr.crossVectors(fn,wi),s[0]=wi.x,s[4]=Gr.x,s[8]=fn.x,s[1]=wi.y,s[5]=Gr.y,s[9]=fn.y,s[2]=wi.z,s[6]=Gr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],v=i[2],S=i[6],g=i[10],m=i[14],E=i[3],D=i[7],M=i[11],T=i[15],b=s[0],A=s[4],x=s[8],C=s[12],L=s[1],U=s[5],z=s[9],q=s[13],B=s[2],W=s[6],te=s[10],V=s[14],re=s[3],Q=s[7],j=s[11],le=s[15];return r[0]=o*b+a*L+l*B+c*re,r[4]=o*A+a*U+l*W+c*Q,r[8]=o*x+a*z+l*te+c*j,r[12]=o*C+a*q+l*V+c*le,r[1]=u*b+h*L+d*B+p*re,r[5]=u*A+h*U+d*W+p*Q,r[9]=u*x+h*z+d*te+p*j,r[13]=u*C+h*q+d*V+p*le,r[2]=v*b+S*L+g*B+m*re,r[6]=v*A+S*U+g*W+m*Q,r[10]=v*x+S*z+g*te+m*j,r[14]=v*C+S*q+g*V+m*le,r[3]=E*b+D*L+M*B+T*re,r[7]=E*A+D*U+M*W+T*Q,r[11]=E*x+D*z+M*te+T*j,r[15]=E*C+D*q+M*V+T*le,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],v=e[3],S=e[7],g=e[11],m=e[15],E=l*p-c*d,D=a*p-c*h,M=a*d-l*h,T=o*p-c*u,b=o*d-l*u,A=o*h-a*u;return n*(S*E-g*D+m*M)-i*(v*E-g*T+m*b)+s*(v*D-S*T+m*A)-r*(v*M-S*b+g*A)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return n*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],v=e[12],S=e[13],g=e[14],m=e[15],E=n*a-i*o,D=n*l-s*o,M=n*c-r*o,T=i*l-s*a,b=i*c-r*a,A=s*c-r*l,x=u*S-h*v,C=u*g-d*v,L=u*m-p*v,U=h*g-d*S,z=h*m-p*S,q=d*m-p*g,B=E*q-D*z+M*U+T*L-b*C+A*x;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/B;return e[0]=(a*q-l*z+c*U)*W,e[1]=(s*z-i*q-r*U)*W,e[2]=(S*A-g*b+m*T)*W,e[3]=(d*b-h*A-p*T)*W,e[4]=(l*L-o*q-c*C)*W,e[5]=(n*q-s*L+r*C)*W,e[6]=(g*M-v*A-m*D)*W,e[7]=(u*A-d*M+p*D)*W,e[8]=(o*z-a*L+c*x)*W,e[9]=(i*L-n*z-r*x)*W,e[10]=(v*b-S*M+m*E)*W,e[11]=(h*M-u*b-p*E)*W,e[12]=(a*C-o*U-l*x)*W,e[13]=(n*U-i*C+s*x)*W,e[14]=(S*D-v*T-g*E)*W,e[15]=(u*T-h*D+d*E)*W,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,o=n._y,a=n._z,l=n._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,v=r*h,S=o*u,g=o*h,m=a*h,E=l*c,D=l*u,M=l*h,T=i.x,b=i.y,A=i.z;return s[0]=(1-(S+m))*T,s[1]=(p+M)*T,s[2]=(v-D)*T,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(d+m))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(v+D)*A,s[9]=(g-E)*A,s[10]=(1-(d+S))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=us.set(s[0],s[1],s[2]).length();const a=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),An.copy(this);const c=1/o,u=1/a,h=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,n.setFromRotationMatrix(An),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,s,r,o,a=Yn,l=!1){const c=this.elements,u=2*r/(n-e),h=2*r/(i-s),d=(n+e)/(n-e),p=(i+s)/(i-s);let v,S;if(l)v=r/(o-r),S=o*r/(o-r);else if(a===Yn)v=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(a===Ba)v=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,o,a=Yn,l=!1){const c=this.elements,u=2/(n-e),h=2/(i-s),d=-(n+e)/(n-e),p=-(i+s)/(i-s);let v,S;if(l)v=1/(o-r),S=o/(o-r);else if(a===Yn)v=-2/(o-r),S=-(o+r)/(o-r);else if(a===Ba)v=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Wa.prototype.isMatrix4=!0;let Rt=Wa;const us=new k,An=new Rt,F0=new k(0,0,0),O0=new k(1,1,1),wi=new k,Gr=new k,fn=new k,Zu=new Rt,$u=new Bs;class ss{constructor(e=0,n=0,i=0,s=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let B0=0;const Ju=new k,ds=new Bs,ei=new Rt,Wr=new k,Ys=new k,k0=new k,H0=new Bs,Qu=new k(1,0,0),ju=new k(0,1,0),ed=new k(0,0,1),td={type:"added"},V0={type:"removed"},fs={type:"childadded",child:null},Io={type:"childremoved",child:null};class ln extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new k,n=new ss,i=new Bs,s=new k(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new et}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ds.setFromAxisAngle(e,n),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,n){return ds.setFromAxisAngle(e,n),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(ed,e)}translateOnAxis(e,n){return Ju.copy(e).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Wr.copy(e):Wr.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Ys,Wr,this.up):ei.lookAt(Wr,Ys,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ei),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(td),fs.child=e,this.dispatchEvent(fs),fs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(V0),Io.child=e,this.dispatchEvent(Io),Io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(td),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,H0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new k(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xr extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z0={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const g=n.getJointPose(S,i),m=this._getHandJoint(c,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Xr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function No(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class mt{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=lt.workingColorSpace){return this.r=e,this.g=n,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=lt.workingColorSpace){if(e=R0(e,1),n=ot(n,0,1),i=ot(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=No(o,r,e+1/3),this.g=No(o,r,e),this.b=No(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,n=bn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=bn){const i=Nh[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return lt.workingToColorSpace(Yt.copy(this),e),Math.round(ot(Yt.r*255,0,255))*65536+Math.round(ot(Yt.g*255,0,255))*256+Math.round(ot(Yt.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=lt.workingColorSpace){lt.workingToColorSpace(Yt.copy(this),n);const i=Yt.r,s=Yt.g,r=Yt.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=lt.workingColorSpace){return lt.workingToColorSpace(Yt.copy(this),n),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=bn){lt.workingToColorSpace(Yt.copy(this),e);const n=Yt.r,i=Yt.g,s=Yt.b;return e!==bn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+n,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Ci),e.getHSL(Yr);const i=Co(Ci.h,Yr.h,n),s=Co(Ci.s,Yr.s,n),r=Co(Ci.l,Yr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new mt;mt.NAMES=Nh;class G0 extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const wn=new k,ti=new k,Fo=new k,ni=new k,hs=new k,ps=new k,nd=new k,Oo=new k,Bo=new k,ko=new k,Ho=new Pt,Vo=new Pt,zo=new Pt;class Rn{constructor(e=new k,n=new k,i=new k){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),wn.subVectors(e,n),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){wn.subVectors(s,n),ti.subVectors(i,n),Fo.subVectors(e,n);const o=wn.dot(wn),a=wn.dot(ti),l=wn.dot(Fo),c=ti.dot(ti),u=ti.dot(Fo),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return r.set(1-p-v,v,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,n,i,s,r,o,a,l){return this.getBarycoord(e,n,i,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(o,ni.y),l.addScaledVector(a,ni.z),l)}static getInterpolatedAttribute(e,n,i,s,r,o){return Ho.setScalar(0),Vo.setScalar(0),zo.setScalar(0),Ho.fromBufferAttribute(e,n),Vo.fromBufferAttribute(e,i),zo.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ho,r.x),o.addScaledVector(Vo,r.y),o.addScaledVector(zo,r.z),o}static isFrontFacing(e,n,i,s){return wn.subVectors(i,n),ti.subVectors(e,n),wn.cross(ti).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),wn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Rn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let o,a;hs.subVectors(s,i),ps.subVectors(r,i),Oo.subVectors(e,i);const l=hs.dot(Oo),c=ps.dot(Oo);if(l<=0&&c<=0)return n.copy(i);Bo.subVectors(e,s);const u=hs.dot(Bo),h=ps.dot(Bo);if(u>=0&&h<=u)return n.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),n.copy(i).addScaledVector(hs,o);ko.subVectors(e,r);const p=hs.dot(ko),v=ps.dot(ko);if(v>=0&&p<=v)return n.copy(r);const S=p*c-l*v;if(S<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(ps,a);const g=u*v-p*h;if(g<=0&&h-u>=0&&p-v>=0)return nd.subVectors(r,s),a=(h-u)/(h-u+(p-v)),n.copy(s).addScaledVector(nd,a);const m=1/(g+S+d);return o=S*m,a=d*m,n.copy(i).addScaledVector(hs,o).addScaledVector(ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Lr{constructor(e=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Cn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Cn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Cn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Kr.subVectors(this.max,qs),ms.subVectors(e.a,qs),gs.subVectors(e.b,qs),_s.subVectors(e.c,qs),Ri.subVectors(gs,ms),Pi.subVectors(_s,gs),zi.subVectors(ms,_s);let n=[0,-Ri.z,Ri.y,0,-Pi.z,Pi.y,0,-zi.z,zi.y,Ri.z,0,-Ri.x,Pi.z,0,-Pi.x,zi.z,0,-zi.x,-Ri.y,Ri.x,0,-Pi.y,Pi.x,0,-zi.y,zi.x,0];return!Go(n,ms,gs,_s,Kr)||(n=[1,0,0,0,1,0,0,0,1],!Go(n,ms,gs,_s,Kr))?!1:(Zr.crossVectors(Ri,Pi),n=[Zr.x,Zr.y,Zr.z],Go(n,ms,gs,_s,Kr))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ii=[new k,new k,new k,new k,new k,new k,new k,new k],Cn=new k,qr=new Lr,ms=new k,gs=new k,_s=new k,Ri=new k,Pi=new k,zi=new k,qs=new k,Kr=new k,Zr=new k,Gi=new k;function Go(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Gi.fromArray(t,r);const a=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=n.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ot=new k,$r=new ct;let W0=0;class _i extends rs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=T0,this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)$r.fromBufferAttribute(this,n),$r.applyMatrix3(e),this.setXY(n,$r.x,$r.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xs(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xs(n,this.array)),n}setX(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xs(n,this.array)),n}setY(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xs(n,this.array)),n}setZ(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xs(n,this.array)),n}setW(e,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=cn(n,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Fh extends _i{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Oh extends _i{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Lt extends _i{constructor(e,n,i){super(new Float32Array(e),n,i)}}const X0=new Lr,Ks=new k,Wo=new k;class Ir{constructor(e=new k,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):X0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);const n=Ks.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Wo)),this.expandByPoint(Ks.copy(e.center).sub(Wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Y0=0;const Sn=new Rt,Xo=new ln,vs=new k,hn=new Lr,Zs=new Lr,Ht=new k;class Gt extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E0(e)?Oh:Fh)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,n,i){return Sn.makeTranslation(e,n,i),this.applyMatrix4(Sn),this}scale(e,n,i){return Sn.makeScale(e,n,i),this.applyMatrix4(Sn),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Lt(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const a=n[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(hn.min,Zs.min),hn.expandByPoint(Ht),Ht.addVectors(hn.max,Zs.max),hn.expandByPoint(Ht)):(hn.expandByPoint(Zs.min),hn.expandByPoint(Zs.max))}hn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(n)for(let r=0,o=n.length;r<o;r++){const a=n[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(e,c),Ht.add(vs)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new _i(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[];for(let x=0;x<i.count;x++)a[x]=new k,l[x]=new k;const c=new k,u=new k,h=new k,d=new ct,p=new ct,v=new ct,S=new k,g=new k;function m(x,C,L){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,L),d.fromBufferAttribute(r,x),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(c),h.sub(c),p.sub(d),v.sub(d);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(S.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(U),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(U),a[x].add(S),a[C].add(S),a[L].add(S),l[x].add(g),l[C].add(g),l[L].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let x=0,C=E.length;x<C;++x){const L=E[x],U=L.start,z=L.count;for(let q=U,B=U+z;q<B;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const D=new k,M=new k,T=new k,b=new k;function A(x){T.fromBufferAttribute(s,x),b.copy(T);const C=a[x];D.copy(C),D.sub(T.multiplyScalar(T.dot(C))).normalize(),M.crossVectors(b,C);const U=M.dot(l[x])<0?-1:1;o.setXYZW(x,D.x,D.y,D.z,U)}for(let x=0,C=E.length;x<C;++x){const L=E[x],U=L.start,z=L.count;for(let q=U,B=U+z;q<B;q+=3)A(e.getX(q+0)),A(e.getX(q+1)),A(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new _i(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){const v=e.getX(d+0),S=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,S),o.fromBufferAttribute(n,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Ht.fromBufferAttribute(e,n),Ht.normalize(),e.setXYZ(n,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,v=0;for(let S=0,g=l.length;S<g;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let m=0;m<u;m++)d[v++]=c[p++]}return new _i(d,u,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Gt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);n.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(n))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yo=new k,q0=new k,K0=new et;class Ii{constructor(e=new k(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=Yo.subVectors(i,n).cross(q0.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(Yo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||K0.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Z0=0;class ks extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=hr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(n){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ct().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const si=new k,qo=new k,Jr=new k,Qr=new k;class Hc{constructor(e=new k,n=new k(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,n),si.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){qo.copy(e).add(n).multiplyScalar(.5),Jr.copy(n).sub(e).normalize(),Qr.copy(this.origin).sub(qo);const r=e.distanceTo(n)*.5,o=-this.direction.dot(Jr),a=Qr.dot(this.direction),l=-Qr.dot(Jr),c=Qr.lengthSq(),u=Math.abs(1-o*o);let h,d,p,v;if(u>0)if(h=o*l-a,d=o*a-l,v=r*u,h>=0)if(d>=-v)if(d<=v){const S=1/u;h*=S,d*=S,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-v?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=v?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qo).addScaledVector(Jr,d),p}intersectSphere(e,n){if(e.radius<0)return null;si.subVectors(e.center,this.origin);const i=si.dot(this.direction),s=si.dot(si)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,n,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,v=n.x-o.x,S=n.y-o.y,g=n.z-o.z,m=i.x-o.x,E=i.y-o.y,D=i.z-o.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(u);let A,x,C,L,U,z,q,B,W,te,V,re;if(M>=T&&M>=b?(C=l,z=h,W=v,re=m,l>=0?(A=c,x=u,L=d,U=p,q=S,B=g,te=E,V=D):(A=u,x=c,L=p,U=d,q=g,B=S,te=D,V=E)):T>=b?(C=c,z=d,W=S,re=E,c>=0?(A=u,x=l,L=p,U=h,q=g,B=v,te=D,V=m):(A=l,x=u,L=h,U=p,q=v,B=g,te=m,V=D)):(C=u,z=p,W=g,re=D,u>=0?(A=l,x=c,L=h,U=d,q=v,B=S,te=m,V=E):(A=c,x=l,L=d,U=h,q=S,B=v,te=E,V=m)),C===0)return null;const Q=A/C,j=x/C,le=1/C,Ee=L-Q*z,ke=U-j*z,he=q-Q*W,Ne=B-j*W,ze=te-Q*re,K=V-j*re,ae=ze*Ne-K*he,Te=Ee*K-ke*ze,Xe=he*ke-Ne*Ee;if(s){if(ae<0||Te<0||Xe<0)return null}else if((ae<0||Te<0||Xe<0)&&(ae>0||Te>0||Xe>0))return null;const Le=ae+Te+Xe;if(Le===0)return null;const R=le*(ae*z+Te*W+Xe*re);return(Le>0?R<0:R>0)?null:this.at(R/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pr extends ks{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const id=new Rt,Wi=new Hc,jr=new Ir,sd=new k,ea=new k,ta=new k,na=new k,Ko=new k,ia=new k,rd=new k,sa=new k;class vn extends ln{constructor(e=new Gt,n=new pr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Ko.fromBufferAttribute(h,e),o?ia.addScaledVector(Ko,u):ia.addScaledVector(Ko.sub(n),u))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jr.copy(i.boundingSphere),jr.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(jr.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(jr,sd)===null||Wi.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(id),!(i.boundingBox!==null&&Wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Wi)))}_computeIntersections(e,n,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,S=d.length;v<S;v++){const g=d[v],m=o[g.materialIndex],E=Math.max(g.start,p.start),D=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=D;M<T;M+=3){const b=a.getX(M),A=a.getX(M+1),x=a.getX(M+2);s=ra(this,m,e,i,c,u,h,b,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const v=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let g=v,m=S;g<m;g+=3){const E=a.getX(g),D=a.getX(g+1),M=a.getX(g+2);s=ra(this,o,e,i,c,u,h,E,D,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,S=d.length;v<S;v++){const g=d[v],m=o[g.materialIndex],E=Math.max(g.start,p.start),D=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=D;M<T;M+=3){const b=M,A=M+1,x=M+2;s=ra(this,m,e,i,c,u,h,b,A,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=v,m=S;g<m;g+=3){const E=g,D=g+1,M=g+2;s=ra(this,o,e,i,c,u,h,E,D,M),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function $0(t,e,n,i,s,r,o,a){let l;if(e.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ts,a),l===null)return null;sa.copy(a),sa.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(sa);return c<n.near||c>n.far?null:{distance:c,point:sa.clone(),object:t}}function ra(t,e,n,i,s,r,o,a,l,c){t.getVertexPosition(a,ea),t.getVertexPosition(l,ta),t.getVertexPosition(c,na);const u=$0(t,e,n,i,ea,ta,na,rd);if(u){const h=new k;Rn.getBarycoord(rd,ea,ta,na,h),s&&(u.uv=Rn.getInterpolatedAttribute(s,a,l,c,h,new ct)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,a,l,c,h,new ct)),o&&(u.normal=Rn.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new k,materialIndex:0};Rn.getNormal(ea,ta,na,d.normal),u.face=d,u.barycoord=h}return u}class J0 extends on{constructor(e=null,n=1,i=1,s,r,o,a,l,c=zt,u=zt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xi=new Ir,Q0=new ct(.5,.5),aa=new k;class Bh{constructor(e=new Ii,n=new Ii,i=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[e,n,i,s,r,o]}set(e,n,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Yn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],v=r[8],S=r[9],g=r[10],m=r[11],E=r[12],D=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-o,p-u,m-v,T-E).normalize(),s[1].setComponents(c+o,p+u,m+v,T+E).normalize(),s[2].setComponents(c+a,p+h,m+S,T+D).normalize(),s[3].setComponents(c-a,p-h,m-S,T-D).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,p-d,m-g,T-M).normalize();else if(s[4].setComponents(c-l,p-d,m-g,T-M).normalize(),n===Yn)s[5].setComponents(c+l,p+d,m+g,T+M).normalize();else if(n===Ba)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);const n=Q0.distanceTo(e.center);return Xi.radius=.7071067811865476+n,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rc extends ks{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ha=new k,Va=new k,ad=new Rt,$s=new Hc,oa=new Ir,Zo=new k,od=new k;class kh extends ln{constructor(e=new Gt,n=new rc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)Ha.fromBufferAttribute(n,s-1),Va.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=Ha.distanceTo(Va);e.setAttribute("lineDistance",new Lt(i,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;ad.copy(s).invert(),$s.copy(e.ray).applyMatrix4(ad);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let S=p,g=v-1;S<g;S+=c){const m=u.getX(S),E=u.getX(S+1),D=la(this,e,$s,l,m,E,S);D&&n.push(D)}if(this.isLineLoop){const S=u.getX(v-1),g=u.getX(p),m=la(this,e,$s,l,S,g,v-1);m&&n.push(m)}}else{const p=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let S=p,g=v-1;S<g;S+=c){const m=la(this,e,$s,l,S,S+1,S);m&&n.push(m)}if(this.isLineLoop){const S=la(this,e,$s,l,v-1,p,v-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function la(t,e,n,i,s,r,o){const a=t.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Va.fromBufferAttribute(a,r),n.distanceSqToSegment(Ha,Va,Zo,od)>i)return;Zo.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(Zo);if(!(c<e.near||c>e.far))return{distance:c,point:od.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const ld=new k,cd=new k;class j0 extends kh{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)ld.fromBufferAttribute(n,s),cd.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ld.distanceTo(cd);e.setAttribute("lineDistance",new Lt(i,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ac extends ks{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ud=new Rt,oc=new Hc,ca=new Ir,ua=new k;class e_ extends ln{constructor(e=new Gt,n=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;ud.copy(s).invert(),oc.copy(e.ray).applyMatrix4(ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,S=p;v<S;v++){const g=c.getX(v);ua.fromBufferAttribute(h,g),dd(ua,g,l,s,e,n,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,S=p;v<S;v++)ua.fromBufferAttribute(h,v),dd(ua,v,l,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function dd(t,e,n,i,s,r,o){const a=oc.distanceSqToPoint(t);if(a<n){const l=new k;oc.closestPointToPoint(t,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hh extends on{constructor(e=[],n=ns,i,s,r,o,a,l,c,u){super(e,n,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ar extends on{constructor(e,n,i=$n,s,r,o,a=zt,l=zt,c,u=Mi,h=1){if(u!==Mi&&u!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class t_ extends Ar{constructor(e,n=$n,i=ns,s,r,o=zt,a=zt,l,c=Mi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,n,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vh extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ur extends Gt{constructor(e=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;v("z","y","x",-1,-1,i,n,e,o,r,0),v("z","y","x",1,-1,i,n,-e,o,r,1),v("x","z","y",1,1,e,i,n,s,o,2),v("x","z","y",1,-1,e,i,-n,s,o,3),v("x","y","z",1,-1,e,n,i,s,r,4),v("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2));function v(S,g,m,E,D,M,T,b,A,x,C){const L=M/A,U=T/x,z=M/2,q=T/2,B=b/2,W=A+1,te=x+1;let V=0,re=0;const Q=new k;for(let j=0;j<te;j++){const le=j*U-q;for(let Ee=0;Ee<W;Ee++){const ke=Ee*L-z;Q[S]=ke*E,Q[g]=le*D,Q[m]=B,c.push(Q.x,Q.y,Q.z),Q[S]=0,Q[g]=0,Q[m]=b>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ee/A),h.push(1-j/x),V+=1}}for(let j=0;j<x;j++)for(let le=0;le<A;le++){const Ee=d+le+W*j,ke=d+le+W*(j+1),he=d+(le+1)+W*(j+1),Ne=d+(le+1)+W*j;l.push(Ee,ke,Ne),l.push(ke,he,Ne),re+=6}a.addGroup(p,re,C),p+=re,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Vc extends Gt{constructor(e=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const D=new k,M=new k,T=new k;for(let b=0;b<n.length;b+=3)p(n[b+0],D),p(n[b+1],M),p(n[b+2],T),l(D,M,T,E)}function l(E,D,M,T){const b=T+1,A=[];for(let x=0;x<=b;x++){A[x]=[];const C=E.clone().lerp(M,x/b),L=D.clone().lerp(M,x/b),U=b-x;for(let z=0;z<=U;z++)z===0&&x===b?A[x][z]=C:A[x][z]=C.clone().lerp(L,z/U)}for(let x=0;x<b;x++)for(let C=0;C<2*(b-x)-1;C++){const L=Math.floor(C/2);C%2===0?(d(A[x][L+1]),d(A[x+1][L]),d(A[x][L])):(d(A[x][L+1]),d(A[x+1][L+1]),d(A[x+1][L]))}}function c(E){const D=new k;for(let M=0;M<r.length;M+=3)D.x=r[M+0],D.y=r[M+1],D.z=r[M+2],D.normalize().multiplyScalar(E),r[M+0]=D.x,r[M+1]=D.y,r[M+2]=D.z}function u(){const E=new k;for(let D=0;D<r.length;D+=3){E.x=r[D+0],E.y=r[D+1],E.z=r[D+2];const M=g(E)/2/Math.PI+.5,T=m(E)/Math.PI+.5;o.push(M,1-T)}v(),h()}function h(){for(let E=0;E<o.length;E+=6){const D=o[E+0],M=o[E+2],T=o[E+4],b=Math.max(D,M,T),A=Math.min(D,M,T);b>.9&&A<.1&&(D<.2&&(o[E+0]+=1),M<.2&&(o[E+2]+=1),T<.2&&(o[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function p(E,D){const M=E*3;D.x=e[M+0],D.y=e[M+1],D.z=e[M+2]}function v(){const E=new k,D=new k,M=new k,T=new k,b=new ct,A=new ct,x=new ct;for(let C=0,L=0;C<r.length;C+=9,L+=6){E.set(r[C+0],r[C+1],r[C+2]),D.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(o[L+0],o[L+1]),A.set(o[L+2],o[L+3]),x.set(o[L+4],o[L+5]),T.copy(E).add(D).add(M).divideScalar(3);const U=g(T);S(b,L+0,E,U),S(A,L+2,D,U),S(x,L+4,M,U)}}function S(E,D,M,T){T<0&&E.x===1&&(o[D]=E.x-1),M.x===0&&M.z===0&&(o[D]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function m(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.vertices,e.indices,e.radius,e.detail)}}class n_{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let s=0;const r=i.length;let o;n?o=n:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,n){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=n||(o.isVector2?new ct:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new k,s=[],r=[],o=[],a=new k,l=new Rt;for(let p=0;p<=e;p++){const v=p/e;s[p]=this.getTangentAt(v,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(s[p],r[p])}if(n===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],p*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}function zc(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return t+e*r+n*o+i*a}}}const fd=new k,hd=new k,$o=new zc,Jo=new zc,Qo=new zc;class i_ extends n_{constructor(e=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=s}getPoint(e,n=new k){const i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(hd.subVectors(s[0],s[1]).add(s[0]),c=hd);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(fd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=fd),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),p),S=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),$o.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,v,S,g),Jo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,v,S,g),Qo.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,v,S,g)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Jo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Qo.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set($o.calc(l),Jo.calc(l),Qo.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const s=this.points[n];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const s=e.points[n];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Gc extends Vc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Gc(e.radius,e.detail)}}class ro extends Gt{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,o=n/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=n/l,p=[],v=[],S=[],g=[];for(let m=0;m<u;m++){const E=m*d-o;for(let D=0;D<c;D++){const M=D*h-r;v.push(M,-E,0),S.push(0,0,1),g.push(D/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){const D=E+c*m,M=E+c*(m+1),T=E+1+c*(m+1),b=E+1+c*m;p.push(D,M,b),p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(S,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.width,e.height,e.widthSegments,e.heightSegments)}}class za extends Gt{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new k,d=new k,p=[],v=[],S=[],g=[];for(let m=0;m<=i;m++){const E=[],D=m/i,M=o+D*a,T=e*Math.cos(M),b=Math.sqrt(e*e-T*T);let A=0;m===0&&o===0?A=.5/n:m===i&&l===Math.PI&&(A=-.5/n);for(let x=0;x<=n;x++){const C=x/n,L=s+C*r;h.x=-b*Math.cos(L),h.y=T,h.z=b*Math.sin(L),v.push(h.x,h.y,h.z),d.copy(h).normalize(),S.push(d.x,d.y,d.z),g.push(C+A,1-D),E.push(c++)}u.push(E)}for(let m=0;m<i;m++)for(let E=0;E<n;E++){const D=u[m][E+1],M=u[m][E],T=u[m+1][E],b=u[m+1][E+1];(m!==0||o>0)&&p.push(D,M,b),(m!==i-1||l<Math.PI)&&p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(S,3)),this.setAttribute("uv",new Lt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wc extends Gt{constructor(e=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],d=new k,p=new k,v=new k;for(let S=0;S<=i;S++){const g=o+S/i*a;for(let m=0;m<=s;m++){const E=m/s*r;p.x=(e+n*Math.cos(g))*Math.cos(E),p.y=(e+n*Math.cos(g))*Math.sin(E),p.z=n*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(E),d.y=e*Math.sin(E),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),h.push(m/s),h.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){const m=(s+1)*S+g-1,E=(s+1)*(S-1)+g-1,D=(s+1)*(S-1)+g,M=(s+1)*S+g;l.push(m,E,M),l.push(E,D,M)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Fs(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(pd(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(pd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function nn(t){const e={};for(let n=0;n<t.length;n++){const i=Fs(t[n]);for(const s in i)e[s]=i[s]}return e}function pd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function s_(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function zh(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const r_={clone:Fs,merge:nn};var a_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ks{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=s_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class l_ extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class c_ extends ks{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class u_ extends ks{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const da=new k,fa=new Bs,Bn=new k;class Gh extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(da,fa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(da,fa,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Di=new k,md=new ct,gd=new ct;class Mn extends Gh{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,n){return this.getViewBounds(e,md,gd),n.subVectors(gd,md)}setViewOffset(e,n,i,s,r,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,n-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Wh extends Gh{constructor(e=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const xs=-90,Ss=1;class d_ extends ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(xs,Ss,e,n);s.layers=this.layers,this.add(s);const r=new Mn(xs,Ss,e,n);r.layers=this.layers,this.add(r);const o=new Mn(xs,Ss,e,n);o.layers=this.layers,this.add(o);const a=new Mn(xs,Ss,e,n);a.layers=this.layers,this.add(a);const l=new Mn(xs,Ss,e,n);l.layers=this.layers,this.add(l);const c=new Mn(xs,Ss,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,l]=n;for(const c of n)this.remove(c);if(e===Yn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),e.setRenderTarget(h,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class f_ extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class h_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=performance.now();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}}const $c=class $c{constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){const r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};$c.prototype.isMatrix2=!0;let _d=$c;function vd(t,e,n,i){const s=p_(i);switch(n){case Rh:return t*e;case Dh:return t*e/s.components*s.byteLength;case Uc:return t*e/s.components*s.byteLength;case is:return t*e*2/s.components*s.byteLength;case Nc:return t*e*2/s.components*s.byteLength;case Ph:return t*e*3/s.components*s.byteLength;case Pn:return t*e*4/s.components*s.byteLength;case Fc:return t*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ya:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Dl:return Math.max(t,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(t,8)*Math.max(e,8)/2;case Ll:case Il:case Nl:case Fl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ul:case Ua:case Ol:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Ql:case jl:case ec:return Math.ceil(t/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Na:case ic:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function p_(t){switch(t){case yn:case Eh:return{byteLength:1,components:1};case Tr:case Ah:case Jn:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case $n:case Dc:case Xn:return{byteLength:4,components:1};case wh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Xh(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function m_(t){const e=new WeakMap;function n(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(t.bindBuffer(c,a),h.length===0)t.bufferSubData(c,0,u);else{h.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<h.length;p++){const v=h[d],S=h[p];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++d,h[d]=S)}h.length=d+1;for(let p=0,v=h.length;p<v;p++){const S=h[p];t.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var g_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,__=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,C_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,P_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k_=`#define PI 3.141592653589793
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
} // validated`,H_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V_=`vec3 transformedNormal = objectNormal;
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
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,W_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",q_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ev=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hv=`PhysicalMaterial material;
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
#endif`,pv=`uniform sampler2D dfgLUT;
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
}`,mv=`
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
#endif`,gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,wv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tx=`float getShadowMask() {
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
}`,nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ix=`#ifdef USE_SKINNING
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
#endif`,sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rx=`#ifdef USE_SKINNING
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
#endif`,ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
#endif`,dx=`#ifdef USE_TRANSMISSION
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
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,Tx=`#define DISTANCE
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
}`,Ex=`#define DISTANCE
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Lx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Ux=`#define MATCAP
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
}`,Nx=`#define MATCAP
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
}`,Fx=`#define NORMAL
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
}`,Ox=`#define NORMAL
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
}`,Bx=`#define PHONG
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
}`,kx=`#define PHONG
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Gx=`#define TOON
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
}`,Wx=`uniform float size;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,qx=`uniform vec3 color;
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
}`,Kx=`uniform float rotation;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:g_,alphahash_pars_fragment:__,alphamap_fragment:v_,alphamap_pars_fragment:x_,alphatest_fragment:S_,alphatest_pars_fragment:b_,aomap_fragment:M_,aomap_pars_fragment:y_,batching_pars_vertex:T_,batching_vertex:E_,begin_vertex:A_,beginnormal_vertex:w_,bsdfs:C_,iridescence_fragment:R_,bumpmap_pars_fragment:P_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:L_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:U_,color_fragment:N_,color_pars_fragment:F_,color_pars_vertex:O_,color_vertex:B_,common:k_,cube_uv_reflection_fragment:H_,defaultnormal_vertex:V_,displacementmap_pars_vertex:z_,displacementmap_vertex:G_,emissivemap_fragment:W_,emissivemap_pars_fragment:X_,colorspace_fragment:Y_,colorspace_pars_fragment:q_,envmap_fragment:K_,envmap_common_pars_fragment:Z_,envmap_pars_fragment:$_,envmap_pars_vertex:J_,envmap_physical_pars_fragment:lv,envmap_vertex:Q_,fog_vertex:j_,fog_pars_vertex:ev,fog_fragment:tv,fog_pars_fragment:nv,gradientmap_pars_fragment:iv,lightmap_pars_fragment:sv,lights_lambert_fragment:rv,lights_lambert_pars_fragment:av,lights_pars_begin:ov,lights_toon_fragment:cv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:hv,lights_physical_pars_fragment:pv,lights_fragment_begin:mv,lights_fragment_maps:gv,lights_fragment_end:_v,lightprobes_pars_fragment:vv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Mv,map_fragment:yv,map_pars_fragment:Tv,map_particle_fragment:Ev,map_particle_pars_fragment:Av,metalnessmap_fragment:wv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Rv,morphcolor_vertex:Pv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Iv,normal_fragment_begin:Uv,normal_fragment_maps:Nv,normal_pars_fragment:Fv,normal_pars_vertex:Ov,normal_vertex:Bv,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:Vv,clearcoat_pars_fragment:zv,iridescence_pars_fragment:Gv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:Yv,project_vertex:qv,dithering_fragment:Kv,dithering_pars_fragment:Zv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:jv,shadowmap_vertex:ex,shadowmask_pars_fragment:tx,skinbase_vertex:nx,skinning_pars_vertex:ix,skinning_vertex:sx,skinnormal_vertex:rx,specularmap_fragment:ax,specularmap_pars_fragment:ox,tonemapping_fragment:lx,tonemapping_pars_fragment:cx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:hx,uv_vertex:px,worldpos_vertex:mx,background_vert:gx,background_frag:_x,backgroundCube_vert:vx,backgroundCube_frag:xx,cube_vert:Sx,cube_frag:bx,depth_vert:Mx,depth_frag:yx,distance_vert:Tx,distance_frag:Ex,equirect_vert:Ax,equirect_frag:wx,linedashed_vert:Cx,linedashed_frag:Rx,meshbasic_vert:Px,meshbasic_frag:Dx,meshlambert_vert:Lx,meshlambert_frag:Ix,meshmatcap_vert:Ux,meshmatcap_frag:Nx,meshnormal_vert:Fx,meshnormal_frag:Ox,meshphong_vert:Bx,meshphong_frag:kx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:zx,meshtoon_frag:Gx,points_vert:Wx,points_frag:Xx,shadow_vert:Yx,shadow_frag:qx,sprite_vert:Kx,sprite_frag:Zx},Pe={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new mt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:nn([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:nn([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:nn([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:nn([Pe.lights,Pe.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const ha={r:0,b:0,g:0},$x=new Rt,Yh=new et;Yh.set(-1,0,0,0,1,0,0,0,1);function Jx(t,e,n,i,s,r){const o=new mt(0);let a=s===!0?0:1,l,c,u=null,h=0,d=null;function p(E){let D=E.isScene===!0?E.background:null;if(D&&D.isTexture){const M=E.backgroundBlurriness>0;D=e.get(D,M)}return D}function v(E){let D=!1;const M=p(E);M===null?g(o,a):M&&M.isColor&&(g(M,1),D=!0);const T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||D)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(E,D){const M=p(D);M&&(M.isCubeTexture||M.mapping===so)?(c===void 0&&(c=new vn(new Ur(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Fs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($x.makeRotationFromEuler(D.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yh),c.material.toneMapped=lt.getTransfer(M.colorSpace)!==St,(u!==M||h!==M.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=t.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vn(new ro(2,2),new Qn({name:"BackgroundMaterial",uniforms:Fs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=lt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=t.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,D){E.getRGB(ha,zh(t)),n.buffers.color.setClear(ha.r,ha.g,ha.b,D,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,D=1){o.set(E),a=D,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,g(o,a)},render:v,addToRenderList:S,dispose:m}}function Qx(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(U,z,q,B,W){let te=!1;const V=h(U,B,q,z);r!==V&&(r=V,c(r.object)),te=p(U,B,q,W),te&&v(U,B,q,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,M(U,z,q,B),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(U){return t.bindVertexArray(U)}function u(U){return t.deleteVertexArray(U)}function h(U,z,q,B){const W=B.wireframe===!0;let te=i[z.id];te===void 0&&(te={},i[z.id]=te);const V=U.isInstancedMesh===!0?U.id:0;let re=te[V];re===void 0&&(re={},te[V]=re);let Q=re[q.id];Q===void 0&&(Q={},re[q.id]=Q);let j=Q[W];return j===void 0&&(j=d(l()),Q[W]=j),j}function d(U){const z=[],q=[],B=[];for(let W=0;W<n;W++)z[W]=0,q[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:B,object:U,attributes:{},index:null}}function p(U,z,q,B){const W=r.attributes,te=z.attributes;let V=0;const re=q.getAttributes();for(const Q in re)if(re[Q].location>=0){const le=W[Q];let Ee=te[Q];if(Ee===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(Ee=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(Ee=U.instanceColor)),le===void 0||le.attribute!==Ee||Ee&&le.data!==Ee.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function v(U,z,q,B){const W={},te=z.attributes;let V=0;const re=q.getAttributes();for(const Q in re)if(re[Q].location>=0){let le=te[Q];le===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(le=U.instanceColor));const Ee={};Ee.attribute=le,le&&le.data&&(Ee.data=le.data),W[Q]=Ee,V++}r.attributes=W,r.attributesNum=V,r.index=B}function S(){const U=r.newAttributes;for(let z=0,q=U.length;z<q;z++)U[z]=0}function g(U){m(U,0)}function m(U,z){const q=r.newAttributes,B=r.enabledAttributes,W=r.attributeDivisors;q[U]=1,B[U]===0&&(t.enableVertexAttribArray(U),B[U]=1),W[U]!==z&&(t.vertexAttribDivisor(U,z),W[U]=z)}function E(){const U=r.newAttributes,z=r.enabledAttributes;for(let q=0,B=z.length;q<B;q++)z[q]!==U[q]&&(t.disableVertexAttribArray(q),z[q]=0)}function D(U,z,q,B,W,te,V){V===!0?t.vertexAttribIPointer(U,z,q,W,te):t.vertexAttribPointer(U,z,q,B,W,te)}function M(U,z,q,B){S();const W=B.attributes,te=q.getAttributes(),V=z.defaultAttributeValues;for(const re in te){const Q=te[re];if(Q.location>=0){let j=W[re];if(j===void 0&&(re==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),re==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const le=j.normalized,Ee=j.itemSize,ke=e.get(j);if(ke===void 0)continue;const he=ke.buffer,Ne=ke.type,ze=ke.bytesPerElement,K=Ne===t.INT||Ne===t.UNSIGNED_INT||j.gpuType===Dc;if(j.isInterleavedBufferAttribute){const ae=j.data,Te=ae.stride,Xe=j.offset;if(ae.isInstancedInterleavedBuffer){for(let Le=0;Le<Q.locationSize;Le++)m(Q.location+Le,ae.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<Q.locationSize;Le++)g(Q.location+Le);t.bindBuffer(t.ARRAY_BUFFER,he);for(let Le=0;Le<Q.locationSize;Le++)D(Q.location+Le,Ee/Q.locationSize,Ne,le,Te*ze,(Xe+Ee/Q.locationSize*Le)*ze,K)}else{if(j.isInstancedBufferAttribute){for(let ae=0;ae<Q.locationSize;ae++)m(Q.location+ae,j.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ae=0;ae<Q.locationSize;ae++)g(Q.location+ae);t.bindBuffer(t.ARRAY_BUFFER,he);for(let ae=0;ae<Q.locationSize;ae++)D(Q.location+ae,Ee/Q.locationSize,Ne,le,Ee*ze,Ee/Q.locationSize*ae*ze,K)}}else if(V!==void 0){const le=V[re];if(le!==void 0)switch(le.length){case 2:t.vertexAttrib2fv(Q.location,le);break;case 3:t.vertexAttrib3fv(Q.location,le);break;case 4:t.vertexAttrib4fv(Q.location,le);break;default:t.vertexAttrib1fv(Q.location,le)}}}}E()}function T(){C();for(const U in i){const z=i[U];for(const q in z){const B=z[q];for(const W in B){const te=B[W];for(const V in te)u(te[V].object),delete te[V];delete B[W]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;const z=i[U.id];for(const q in z){const B=z[q];for(const W in B){const te=B[W];for(const V in te)u(te[V].object),delete te[V];delete B[W]}}delete i[U.id]}function A(U){for(const z in i){const q=i[z];for(const B in q){const W=q[B];if(W[U.id]===void 0)continue;const te=W[U.id];for(const V in te)u(te[V].object),delete te[V];delete W[U.id]}}}function x(U){for(const z in i){const q=i[z],B=U.isInstancedMesh===!0?U.id:0,W=q[B];if(W!==void 0){for(const te in W){const V=W[te];for(const re in V)u(V[re].object),delete V[re];delete W[te]}delete q[B],Object.keys(q).length===0&&delete i[z]}}}function C(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:g,disableUnusedAttributes:E}}function jx(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,u){u!==0&&(t.drawArraysInstanced(i,l,c,u),n.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eS(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Pn&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const x=A===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==yn&&A!==Xn&&!x&&i.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const u=l(c);u!==c&&(Je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),E=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),D=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:E,maxVaryings:D,maxFragmentUniforms:M,maxSamples:T,samples:b}}function tS(t){const e=this;let n=null,i=0,s=!1,r=!1;const o=new Ii,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){n=u(h,d,0)},this.setState=function(h,d,p){const v=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,m=t.get(h);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{const E=r?0:i,D=E*4;let M=m.clippingState||null;l.value=M,M=u(v,d,D,p);for(let T=0;T!==D;++T)M[T]=n[T];m.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,v){const S=h!==null?h.length:0;let g=null;if(S!==0){if(g=l.value,v!==!0||g===null){const m=p+S*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<m)&&(g=new Float32Array(m));for(let D=0,M=p;D!==S;++D,M+=4)o.copy(h[D]).applyMatrix4(E,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}const Es=4,nS=6,iS=20,sS=256,Js=new Wh,xd=new mt;let jo=null,el=0,tl=0,nl=!1;const rS=new k,Yi=new k;class Sd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:o=256,position:a=rS}=r;jo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(jo,el,tl),this._renderer.xr.enabled=nl,e.scissorTest=!1,bs(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ns||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Jn,format:Pn,colorSpace:Fa,depthBuffer:!1},s=bd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,n,i);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=aS(r)),this._blurMaterial=lS(r,e,n),this._ggxMaterial=oS(r,e,n)}return s}_compileMaterial(e){const n=new vn(new Gt,e);this._renderer.compile(n,Js)}_sceneToCubeUV(e,n,i,s,r){const l=new Mn(90,1,n,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(xd),h.toneMapping=Kn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new vn(new Ur,new pr({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));const S=this._backgroundBox,g=S.material;let m=!1;const E=e.background;E?E.isColor&&(g.color.copy(E),e.background=null,m=!0):(g.color.copy(xd),m=!0);for(let D=0;D<6;D++){const M=D%3;M===0?(l.up.set(0,c[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[D],r.y,r.z)):M===1?(l.up.set(0,0,c[D]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[D],r.z)):(l.up.set(0,c[D],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[D]));const T=this._cubeSize;bs(s,M*T,D>2?T:0,T,T),h.setRenderTarget(s),m&&h.render(S,l),h.render(e,l)}h.toneMapping=p,h.autoClear=d,e.background=E}_textureToCubeUV(e,n){const i=this._renderer,s=e.mapping===ns||e.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;bs(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Js)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);n.autoClear=i}_applyGGXFilter(e,n,i){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;const l=o.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=c*1.25,p=h*d,{_lodMax:v}=this,S=this._sizeLods[i],g=3*S*(i>v-Es?i-v+Es:0),m=4*(this._cubeSize-S);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=v-n,bs(r,g,m,3*S,2*S),s.setRenderTarget(r),s.render(a,Js),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=v-i,bs(e,g,m,3*S,2*S),s.setRenderTarget(e),s.render(a,Js)}_blur(e,n,i,s){const r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,n,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,n,i,s,r){const o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;const c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;const u=this._sizeLods[s],h=3*u*(s>this._lodMax-Es?s-this._lodMax+Es:0),d=4*(this._cubeSize-u);bs(n,h,d,3*u,2*u),o.setRenderTarget(n),o.render(l,Js)}}function aS(t){const e=[],n=[];let i=t;const s=t-Es+1+nS;for(let r=0;r<s;r++){const o=Math.pow(2,i);e.push(o);const a=1/(o-2),l=-a,c=1+a,u=[l,l,c,l,c,c,l,l,c,c,l,c],h=6,d=6,p=3,v=new Float32Array(p*d*h),S=new Float32Array(p*d*h);for(let m=0;m<h;m++){const E=m%3*2/3-1,D=m>2?0:-1,M=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];v.set(M,p*d*m);for(let T=0;T<d;T++){const b=u[T*2]*2-1,A=u[T*2+1]*2-1;m===0?Yi.set(1,A,b):m===1?Yi.set(-b,1,-A):m===2?Yi.set(-b,A,1):m===3?Yi.set(-1,A,-b):m===4?Yi.set(-b,-1,A):Yi.set(b,A,-1),Yi.toArray(S,(m*d+T)*p)}}const g=new Gt;g.setAttribute("position",new _i(v,p)),g.setAttribute("outputDirection",new _i(S,p)),n.push(new vn(g,null)),i>Es&&i--}return{lodMeshes:n,sizeLods:e}}function bd(t,e,n){const i=new Ln(t,e,n);return i.texture.mapping=so,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bs(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function oS(t,e,n){return new Qn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:sS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function lS(t,e,n){return new Qn({name:"SphericalGaussianBlur",defines:{SAMPLES:iS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ao(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Md(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ao(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function yd(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ao(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class qh extends Ln{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Hh(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:mi});r.uniforms.tEquirect.value=n;const o=new vn(s,r),a=n.minFilter;return n.minFilter===$i&&(n.minFilter=Jt),new d_(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,s);e.setRenderTarget(r)}}function cS(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===yo||p===To)if(e.has(d)){const v=e.get(d).texture;return a(v,d.mapping)}else{const v=d.image;if(v&&v.height>0){const S=new qh(v.height);return S.fromEquirectangularTexture(t,d),e.set(d,S),d.addEventListener("dispose",c),a(S.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){const p=d.mapping,v=p===yo||p===To,S=p===ns||p===Ns;if(v||S){let g=n.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Sd(t)),g=v?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{const E=d.image;return v&&E&&E.height>0||S&&E&&l(E)?(i===null&&(i=new Sd(t)),g=v?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,p){return p===yo?d.mapping=ns:p===To&&(d.mapping=Ns),d}function l(d){let p=0;const v=6;for(let S=0;S<v;S++)d[S]!==void 0&&p++;return p===v}function c(d){const p=d.target;p.removeEventListener("dispose",c);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const v=n.get(p);v!==void 0&&(n.delete(p),v.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function uS(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Ps("WebGLRenderer: "+i+" extension not supported."),s}}}function dS(t,e,n,i){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,n.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],t.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,v=h.attributes.position;let S=0;if(v===void 0)return;if(p!==null){const E=p.array;S=p.version;for(let D=0,M=E.length;D<M;D+=3){const T=E[D+0],b=E[D+1],A=E[D+2];d.push(T,b,b,A,A,T)}}else{const E=v.array;S=v.version;for(let D=0,M=E.length/3-1;D<M;D+=3){const T=D+0,b=D+1,A=D+2;d.push(T,b,b,A,A,T)}}const g=new(v.count>=65535?Oh:Fh)(d,1);g.version=S;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function fS(t,e,n){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){t.drawElements(i,d,r,h*o),n.update(d,i,1)}function c(h,d,p){p!==0&&(t.drawElementsInstanced(i,d,r,h*o,p),n.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,p);let S=0;for(let g=0;g<p;g++)S+=d[g];n.update(S,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hS(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function pS(t,e,n){const i=new WeakMap,s=new Pt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==h){let L=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",L)};var p=L;d!==void 0&&d.texture.dispose();const v=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],D=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),S===!0&&(M=2),g===!0&&(M=3);let T=a.attributes.position.count*M,b=1;T>e.maxTextureSize&&(b=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*b*4*h),x=new Ih(A,T,b,h);x.type=Xn,x.needsUpdate=!0;const C=M*4;for(let U=0;U<h;U++){const z=m[U],q=E[U],B=D[U],W=T*b*4*U;for(let te=0;te<z.count;te++){const V=te*C;v===!0&&(s.fromBufferAttribute(z,te),A[W+V+0]=s.x,A[W+V+1]=s.y,A[W+V+2]=s.z,A[W+V+3]=0),S===!0&&(s.fromBufferAttribute(q,te),A[W+V+4]=s.x,A[W+V+5]=s.y,A[W+V+6]=s.z,A[W+V+7]=0),g===!0&&(s.fromBufferAttribute(B,te),A[W+V+8]=s.x,A[W+V+9]=s.y,A[W+V+10]=s.z,A[W+V+11]=B.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new ct(T,b)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const S=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",S),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function mS(t,e,n,i,s){let r=new WeakMap;function o(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:o,dispose:a}}const gS={[_h]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[xh]:"CINEON_TONE_MAPPING",[Sh]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function _S(t,e,n,i,s,r){const o=new Ln(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null;const c=new Gt;c.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Lt([0,2,0,0,2,0],2));const u=new l_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vn(c,u),d=new Wh(-1,1,1,-1,0,1);let p=null,v=null,S=!1,g,m=null,E=[],D=!1;this.setSize=function(M,T){o.setSize(M,T),a!==null&&a.setSize(M,T),l!==null&&l.setSize(M,T);for(let b=0;b<E.length;b++){const A=E[b];A.setSize&&A.setSize(M,T)}},this.setEffects=function(M){E=M,D=E.length>0&&E[0].isRenderPass===!0;const T=o.width,b=o.height;E.length>0&&a===null&&(a=new Ln(T,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(T,b,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<E.length;A++){const x=E[A];x.setSize&&x.setSize(T,b)}},this.begin=function(M,T){if(S||M.toneMapping===Kn&&E.length===0)return!1;if(m=T,T!==null){const b=T.width,A=T.height;(o.width!==b||o.height!==A)&&this.setSize(b,A)}return D===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Kn,!0},this.hasRenderPass=function(){return D},this.end=function(M,T){M.toneMapping=g,S=!0;let b=o,A=a;for(let x=0;x<E.length;x++){const C=E[x];C.enabled!==!1&&(C.render(M,A,b,T),C.needsSwap!==!1&&(b=A,A=A===a?l:a))}if(p!==M.outputColorSpace||v!==M.toneMapping){p=M.outputColorSpace,v=M.toneMapping,u.defines={},lt.getTransfer(p)===St&&(u.defines.SRGB_TRANSFER="");const x=gS[v];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=b.texture,M.setRenderTarget(m),M.render(h,d),m=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}const Kh=new on,lc=new Ar(1,1),Zh=new Ih,$h=new N0,Jh=new Hh,Td=[],Ed=[],Ad=new Float32Array(16),wd=new Float32Array(9),Cd=new Float32Array(4);function Hs(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=Td[s];if(r===void 0&&(r=new Float32Array(s),Td[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Bt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function oo(t,e){let n=Ed[e];n===void 0&&(n=new Int32Array(e),Ed[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function xS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2fv(this.addr,e),kt(n,e)}}function SS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Bt(n,e))return;t.uniform3fv(this.addr,e),kt(n,e)}}function bS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4fv(this.addr,e),kt(n,e)}}function MS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;Cd.set(i),t.uniformMatrix2fv(this.addr,!1,Cd),kt(n,i)}}function yS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;wd.set(i),t.uniformMatrix3fv(this.addr,!1,wd),kt(n,i)}}function TS(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Bt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),kt(n,e)}else{if(Bt(n,i))return;Ad.set(i),t.uniformMatrix4fv(this.addr,!1,Ad),kt(n,i)}}function ES(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function AS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2iv(this.addr,e),kt(n,e)}}function wS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3iv(this.addr,e),kt(n,e)}}function CS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4iv(this.addr,e),kt(n,e)}}function RS(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function PS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Bt(n,e))return;t.uniform2uiv(this.addr,e),kt(n,e)}}function DS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Bt(n,e))return;t.uniform3uiv(this.addr,e),kt(n,e)}}function LS(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Bt(n,e))return;t.uniform4uiv(this.addr,e),kt(n,e)}}function IS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(lc.compareFunction=n.isReversedDepthBuffer()?Bc:Oc,r=lc):r=Kh,n.setTexture2D(e||r,s)}function US(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||$h,s)}function NS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||Jh,s)}function FS(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Zh,s)}function OS(t){switch(t){case 5126:return vS;case 35664:return xS;case 35665:return SS;case 35666:return bS;case 35674:return MS;case 35675:return yS;case 35676:return TS;case 5124:case 35670:return ES;case 35667:case 35671:return AS;case 35668:case 35672:return wS;case 35669:case 35673:return CS;case 5125:return RS;case 36294:return PS;case 36295:return DS;case 36296:return LS;case 35678:case 36198:case 36298:case 36306:case 35682:return IS;case 35679:case 36299:case 36307:return US;case 35680:case 36300:case 36308:case 36293:return NS;case 36289:case 36303:case 36311:case 36292:return FS}}function BS(t,e){t.uniform1fv(this.addr,e)}function kS(t,e){const n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function HS(t,e){const n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function VS(t,e){const n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function zS(t,e){const n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function GS(t,e){const n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function WS(t,e){const n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function XS(t,e){t.uniform1iv(this.addr,e)}function YS(t,e){t.uniform2iv(this.addr,e)}function qS(t,e){t.uniform3iv(this.addr,e)}function KS(t,e){t.uniform4iv(this.addr,e)}function ZS(t,e){t.uniform1uiv(this.addr,e)}function $S(t,e){t.uniform2uiv(this.addr,e)}function JS(t,e){t.uniform3uiv(this.addr,e)}function QS(t,e){t.uniform4uiv(this.addr,e)}function jS(t,e,n){const i=this.cache,s=e.length,r=oo(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));let o;this.type===t.SAMPLER_2D_SHADOW?o=lc:o=Kh;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function eb(t,e,n){const i=this.cache,s=e.length,r=oo(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTexture3D(e[o]||$h,r[o])}function tb(t,e,n){const i=this.cache,s=e.length,r=oo(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTextureCube(e[o]||Jh,r[o])}function nb(t,e,n){const i=this.cache,s=e.length,r=oo(n,s);Bt(i,r)||(t.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Zh,r[o])}function ib(t){switch(t){case 5126:return BS;case 35664:return kS;case 35665:return HS;case 35666:return VS;case 35674:return zS;case 35675:return GS;case 35676:return WS;case 5124:case 35670:return XS;case 35667:case 35671:return YS;case 35668:case 35672:return qS;case 35669:case 35673:return KS;case 5125:return ZS;case 36294:return $S;case 36295:return JS;case 36296:return QS;case 35678:case 36198:case 36298:case 36306:case 35682:return jS;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return nb}}class sb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=OS(n.type)}}class rb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ib(n.type)}}class ab{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,n[a.id],i)}}}const il=/(\w+)(\])?(\[|\.)?/g;function Rd(t,e){t.seq.push(e),t.map[e.id]=e}function ob(t,e,n){const i=t.name,s=i.length;for(il.lastIndex=0;;){const r=il.exec(i),o=il.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Rd(n,c===void 0?new sb(a,t,e):new rb(a,t,e));break}else{let h=n.map[a];h===void 0&&(h=new ab(a),Rd(n,h)),n=h}}}class Ta{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);ob(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,o=n.length;r!==o;++r){const a=n[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in n&&i.push(o)}return i}}function Pd(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const lb=37297;let cb=0;function ub(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Dd=new et;function db(t){lt._getMatrix(Dd,lt.workingColorSpace,t);const e=`mat3( ${Dd.elements.map(n=>n.toFixed(4))} )`;switch(lt.getTransfer(t)){case Oa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ld(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+ub(t.getShaderSource(e),a)}else return r}function fb(t,e){const n=db(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const hb={[_h]:"Linear",[vh]:"Reinhard",[xh]:"Cineon",[Sh]:"ACESFilmic",[Mh]:"AgX",[yh]:"Neutral",[bh]:"Custom"};function pb(t,e){const n=hb[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const pa=new k;function mb(){lt.getLuminanceCoefficients(pa);const t=pa.x.toFixed(4),e=pa.y.toFixed(4),n=pa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function _b(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function vb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),o=r.name;let a=1;r.type===t.FLOAT_MAT2&&(a=2),r.type===t.FLOAT_MAT3&&(a=3),r.type===t.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function sr(t){return t!==""}function Id(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(t){return t.replace(xb,bb)}const Sb=new Map;function bb(t,e){let n=st[e];if(n===void 0){const i=Sb.get(e);if(i!==void 0)n=st[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return cc(n)}const Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(t){return t.replace(Mb,yb)}function yb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const Tb={[xa]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function Eb(t){return Tb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ab={[ns]:"ENVMAP_TYPE_CUBE",[Ns]:"ENVMAP_TYPE_CUBE",[so]:"ENVMAP_TYPE_CUBE_UV"};function wb(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":Ab[t.envMapMode]||"ENVMAP_TYPE_CUBE"}const Cb={[Ns]:"ENVMAP_MODE_REFRACTION"};function Rb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pb={[gh]:"ENVMAP_BLENDING_MULTIPLY",[f0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function Db(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Pb[t.combine]||"ENVMAP_BLENDING_NONE"}function Lb(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Ib(t,e,n,i){const s=t.getContext(),r=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=Eb(n),c=wb(n),u=Rb(n),h=Db(n),d=Lb(n),p=gb(n),v=_b(r),S=s.createProgram();let g,m,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(sr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(g=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Kn?"#define TONE_MAPPING":"",n.toneMapping!==Kn?st.tonemapping_pars_fragment:"",n.toneMapping!==Kn?pb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,fb("linearToOutputTexel",n.outputColorSpace),mb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(sr).join(`
`)),o=cc(o),o=Id(o,n),o=Ud(o,n),a=cc(a),a=Id(a,n),a=Ud(a,n),o=Nd(o),a=Nd(a),n.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const D=E+g+o,M=E+m+a,T=Pd(s,s.VERTEX_SHADER,D),b=Pd(s,s.FRAGMENT_SHADER,M);s.attachShader(S,T),s.attachShader(S,b),n.index0AttributeName!==void 0?s.bindAttribLocation(S,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function A(U){if(t.debug.checkShaderErrors){const z=s.getProgramInfoLog(S)||"",q=s.getShaderInfoLog(T)||"",B=s.getShaderInfoLog(b)||"",W=z.trim(),te=q.trim(),V=B.trim();let re=!0,Q=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(re=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,S,T,b);else{const j=Ld(s,T,"vertex"),le=Ld(s,b,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+W+`
`+j+`
`+le)}else W!==""?Je("WebGLProgram: Program Info Log:",W):(te===""||V==="")&&(Q=!1);Q&&(U.diagnostics={runnable:re,programLog:W,vertexShader:{log:te,prefix:g},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(b),x=new Ta(s,S),C=vb(s,S)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(S,lb)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cb++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=T,this.fragmentShader=b,this}let Ub=0;class Nb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Fb(e),n.set(e,i)),i}}class Fb{constructor(e){this.id=Ub++,this.code=e,this.usedTimes=0}}function Ob(t){return t===is||t===Ua||t===Na}function Bb(t,e,n,i,s,r){const o=new Uh,a=new Nb,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function S(x,C,L,U,z,q){const B=U.fog,W=z.geometry,te=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||te,V),Q=re&&re.mapping===so?re.image.height:null,j=p[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const le=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=le!==void 0?le.length:0;let ke=0;W.morphAttributes.position!==void 0&&(ke=1),W.morphAttributes.normal!==void 0&&(ke=2),W.morphAttributes.color!==void 0&&(ke=3);let he,Ne,ze,K;if(j){const Et=Gn[j];he=Et.vertexShader,Ne=Et.fragmentShader}else{he=x.vertexShader,Ne=x.fragmentShader;const Et=a.getVertexShaderStage(x),gt=a.getFragmentShaderStage(x);a.update(x,Et,gt),ze=Et.id,K=gt.id}const ae=t.getRenderTarget(),Te=t.state.buffers.depth.getReversed(),Xe=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,R=!!x.map,I=!!x.matcap,G=!!re,oe=!!x.aoMap,ne=!!x.lightMap,$=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,de=!!x.displacementMap,fe=!!x.emissiveMap,ee=!!x.metalnessMap,be=!!x.roughnessMap,P=x.anisotropy>0,Re=x.clearcoat>0,Me=x.dispersion>0,w=x.retroreflectivity>0,_=x.iridescence>0,N=x.sheen>0,H=x.transmission>0,Z=P&&!!x.anisotropyMap,ge=Re&&!!x.clearcoatMap,Se=Re&&!!x.clearcoatNormalMap,ie=Re&&!!x.clearcoatRoughnessMap,ce=_&&!!x.iridescenceMap,ve=_&&!!x.iridescenceThicknessMap,Fe=N&&!!x.sheenColorMap,Ae=N&&!!x.sheenRoughnessMap,ye=!!x.specularMap,Ye=!!x.specularColorMap,Ze=!!x.specularIntensityMap,nt=H&&!!x.transmissionMap,O=H&&!!x.thicknessMap,we=!!x.gradientMap,ue=!!x.alphaMap,Ce=x.alphaTest>0,Ue=!!x.alphaHash,me=!!x.extensions;let qe=Kn;x.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(qe=t.toneMapping);const Ge={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:Ne,defines:x.defines,customVertexShaderID:ze,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&z.instanceColor!==null,instancingMorph:Xe&&z.morphTexture!==null,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:R,matcap:I,envMap:G,envMapMode:G&&re.mapping,envMapCubeUVHeight:Q,aoMap:oe,lightMap:ne,bumpMap:$,normalMap:pe,displacementMap:de,emissiveMap:fe,normalMapObjectSpace:pe&&x.normalMapType===g0,normalMapTangentSpace:pe&&x.normalMapType===zu,packedNormalMap:pe&&x.normalMapType===zu&&Ob(x.normalMap.format),metalnessMap:ee,roughnessMap:be,anisotropy:P,anisotropyMap:Z,clearcoat:Re,clearcoatMap:ge,clearcoatNormalMap:Se,clearcoatRoughnessMap:ie,dispersion:Me,retroreflection:w,iridescence:_,iridescenceMap:ce,iridescenceThicknessMap:ve,sheen:N,sheenColorMap:Fe,sheenRoughnessMap:Ae,specularMap:ye,specularColorMap:Ye,specularIntensityMap:Ze,transmission:H,transmissionMap:nt,thicknessMap:O,gradientMap:we,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ce,alphaHash:Ue,combine:x.combine,mapUv:R&&v(x.map.channel),aoMapUv:oe&&v(x.aoMap.channel),lightMapUv:ne&&v(x.lightMap.channel),bumpMapUv:$&&v(x.bumpMap.channel),normalMapUv:pe&&v(x.normalMap.channel),displacementMapUv:de&&v(x.displacementMap.channel),emissiveMapUv:fe&&v(x.emissiveMap.channel),metalnessMapUv:ee&&v(x.metalnessMap.channel),roughnessMapUv:be&&v(x.roughnessMap.channel),anisotropyMapUv:Z&&v(x.anisotropyMap.channel),clearcoatMapUv:ge&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Se&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(x.sheenRoughnessMap.channel),specularMapUv:ye&&v(x.specularMap.channel),specularColorMapUv:Ye&&v(x.specularColorMap.channel),specularIntensityMapUv:Ze&&v(x.specularIntensityMap.channel),transmissionMapUv:nt&&v(x.transmissionMap.channel),thicknessMapUv:O&&v(x.thicknessMap.channel),alphaMapUv:ue&&v(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(pe||P),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(R||ue),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Te,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:ke,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:qe,decodeVideoTexture:R&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fi,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function g(x){const C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)C.push(L),C.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(C,x),E(C,x),C.push(t.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function m(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapCubeUVHeight),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.morphAttributeCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function E(x,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function D(x){const C=p[x.type];let L;if(C){const U=Gn[C];L=r_.clone(U.uniforms)}else L=x.uniforms;return L}function M(x,C){let L=u.get(C);return L!==void 0?++L.usedTimes:(L=new Ib(t,C,x,s),c.push(L),u.set(C,L)),L}function T(x){if(--x.usedTimes===0){const C=c.indexOf(x);c[C]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function A(){a.dispose()}return{getParameters:S,getProgramCacheKey:g,getUniforms:D,acquireProgram:M,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:A}}function kb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Hb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Od(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Bd(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,v,S,g,m){let E=t[e];return E===void 0?(E={id:d.id,object:d,geometry:p,material:v,materialVariant:o(d),groupOrder:S,renderOrder:d.renderOrder,z:g,group:m},t[e]=E):(E.id=d.id,E.object=d,E.geometry=p,E.material=v,E.materialVariant=o(d),E.groupOrder=S,E.renderOrder=d.renderOrder,E.z=g,E.group=m),e++,E}function l(d,p,v,S,g,m,E){E.reversedDepth===!0&&(g=-g);const D=a(d,p,v,S,g,m);v.transmission>0?i.push(D):v.transparent===!0?s.push(D):n.push(D)}function c(d,p,v,S,g,m){const E=a(d,p,v,S,g,m);v.transmission>0?i.unshift(E):v.transparent===!0?s.unshift(E):n.unshift(E)}function u(d,p){n.length>1&&n.sort(d||Hb),i.length>1&&i.sort(p||Od),s.length>1&&s.sort(p||Od)}function h(){for(let d=e,p=t.length;d<p;d++){const v=t[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Vb(){let t=new WeakMap;function e(i,s){const r=t.get(i);let o;return r===void 0?(o=new Bd,t.set(i,[o])):s>=r.length?(o=new Bd,r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function zb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new mt};break;case"SpotLight":n={position:new k,direction:new k,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new mt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":n={color:new mt,position:new k,halfWidth:new k,halfHeight:new k};break}return t[e.id]=n,n}}}function Gb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Wb=0;function Xb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Yb(t){const e=new zb,n=Gb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const s=new k,r=new Rt,o=new Rt;function a(c){let u=0,h=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let p=0,v=0,S=0,g=0,m=0,E=0,D=0,M=0,T=0,b=0,A=0,x=0,C=0,L=0;c.sort(Xb);for(let z=0,q=c.length;z<q;z++){const B=c[z],W=B.color,te=B.intensity,V=B.distance;let re=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===is?re=B.shadow.map.texture:re=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=W.r*te,h+=W.g*te,d+=W.b*te;else if(B.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(B.sh.coefficients[Q],te);L++}else if(B.isSunLight){const Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const j=B.shadow,le=n.get(B);le.shadowIntensity=j.intensity,le.shadowBias=j.bias,le.shadowNormalBias=j.normalBias,le.shadowRadius=j.radius,le.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[v]=le,i.sunShadowMap[v]=re;const Ee=j.getViewportCount();for(let ke=0;ke<Ee;ke++)i.sunShadowMatrix[S+ke]=j.getMatrix(ke),i.sunShadowCascade[S+ke]=j._cascadeData[ke];S+=Ee,v++}i.sun[p]=Q,p++}else if(B.isDirectionalLight){const Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const j=B.shadow,le=n.get(B);le.shadowIntensity=j.intensity,le.shadowBias=j.bias,le.shadowNormalBias=j.normalBias,le.shadowRadius=j.radius,le.shadowMapSize=j.mapSize,i.directionalShadow[g]=le,i.directionalShadowMap[g]=re,i.directionalShadowMatrix[g]=B.shadow.matrix,T++}i.directional[g]=Q,g++}else if(B.isSpotLight){const Q=e.get(B);Q.position.setFromMatrixPosition(B.matrixWorld),Q.color.copy(W).multiplyScalar(te),Q.distance=V,Q.coneCos=Math.cos(B.angle),Q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Q.decay=B.decay,i.spot[E]=Q;const j=B.shadow;if(B.map&&(i.spotLightMap[x]=B.map,x++,j.updateMatrices(B),B.castShadow&&C++),i.spotLightMatrix[E]=j.matrix,B.castShadow){const le=n.get(B);le.shadowIntensity=j.intensity,le.shadowBias=j.bias,le.shadowNormalBias=j.normalBias,le.shadowRadius=j.radius,le.shadowMapSize=j.mapSize,i.spotShadow[E]=le,i.spotShadowMap[E]=re,A++}E++}else if(B.isRectAreaLight){const Q=e.get(B);Q.color.copy(W).multiplyScalar(te),Q.halfWidth.set(B.width*.5,0,0),Q.halfHeight.set(0,B.height*.5,0),i.rectArea[D]=Q,D++}else if(B.isPointLight){const Q=e.get(B);if(Q.color.copy(B.color).multiplyScalar(B.intensity),Q.distance=B.distance,Q.decay=B.decay,B.castShadow){const j=B.shadow,le=n.get(B);le.shadowIntensity=j.intensity,le.shadowBias=j.bias,le.shadowNormalBias=j.normalBias,le.shadowRadius=j.radius,le.shadowMapSize=j.mapSize,le.shadowCameraNear=j.camera.near,le.shadowCameraFar=j.camera.far,i.pointShadow[m]=le,i.pointShadowMap[m]=re,i.pointShadowMatrix[m]=B.shadow.matrix,b++}i.point[m]=Q,m++}else if(B.isHemisphereLight){const Q=e.get(B);Q.skyColor.copy(B.color).multiplyScalar(te),Q.groundColor.copy(B.groundColor).multiplyScalar(te),i.hemi[M]=Q,M++}}D>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;const U=i.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==m||U.spotLength!==E||U.rectAreaLength!==D||U.hemiLength!==M||U.numSunShadows!==v||U.numDirectionalShadows!==T||U.numPointShadows!==b||U.numSpotShadows!==A||U.numSpotMaps!==x||U.numLightProbes!==L)&&(i.sun.length=p,i.directional.length=g,i.spot.length=E,i.rectArea.length=D,i.point.length=m,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+x-C,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,U.sunLength=p,U.directionalLength=g,U.pointLength=m,U.spotLength=E,U.rectAreaLength=D,U.hemiLength=M,U.numSunShadows=v,U.numDirectionalShadows=T,U.numPointShadows=b,U.numSpotShadows=A,U.numSpotMaps=x,U.numLightProbes=L,i.version=Wb++)}function l(c,u){let h=0,d=0,p=0,v=0,S=0,g=0;const m=u.matrixWorldInverse;for(let E=0,D=c.length;E<D;E++){const M=c[E];if(M.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const T=i.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){const T=i.spot[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),v++}else if(M.isRectAreaLight){const T=i.rectArea[S];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const T=i.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function kd(t){const e=new Yb(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function l(d){s.push(d)}function c(){e.setup(n)}function u(d){e.setupView(n,d)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function qb(t){let e=new WeakMap;function n(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new kd(t),e.set(s,[a])):r>=o.length?(a=new kd(t),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`,$b=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Jb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Hd=new Rt,Qs=new k,sl=new k;function Qb(t,e,n){let i=new Bh;const s=new ct,r=new ct,o=new Pt,a=new c_,l=new u_,c={},u=n.maxTextureSize,h={[ts]:dn,[dn]:ts,[fi]:fi},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Kb,fragmentShader:Zb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const v=new Gt;v.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new vn(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let m=this.type;this.render=function(b,A,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===qg&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);const C=t.getRenderTarget(),L=t.getActiveCubeFace(),U=t.getActiveMipmapLevel(),z=t.state;z.setBlending(mi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const q=m!==this.type;q&&A.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=b.length;B<W;B++){const te=b[B],V=te.shadow;if(V===void 0){Je("WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const re=V.getFrameExtents();s.multiply(re),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/re.x),s.x=r.x*re.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/re.y),s.y=r.y*re.y,V.mapSize.y=r.y));const Q=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=Q,V.map===null||q===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ir){if(te.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Ln(s.x,s.y,{format:is,type:Jn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),V.map.texture.name=te.name+".shadowMap",V.map.depthTexture=new Ar(s.x,s.y,Xn),V.map.depthTexture.name=te.name+".shadowMapDepth",V.map.depthTexture.format=Mi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt}else te.isPointLight?(V.map=new qh(s.x),V.map.depthTexture=new t_(s.x,$n)):(V.map=new Ln(s.x,s.y),V.map.depthTexture=new Ar(s.x,s.y,$n)),V.map.depthTexture.name=te.name+".shadowMap",V.map.depthTexture.format=Mi,this.type===xa?(V.map.depthTexture.compareFunction=Q?Bc:Oc,V.map.depthTexture.minFilter=Jt,V.map.depthTexture.magFilter=Jt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=zt,V.map.depthTexture.magFilter=zt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();te.isPointLight!==!0&&V.updateMatrices(te,x);for(let le=0;le<j;le++){const Ee=V.getCamera(le);if(te.isPointLight){const ke=V.camera,he=V.matrix,Ne=te.distance||ke.far;Ne!==ke.far&&(ke.far=Ne,ke.updateProjectionMatrix()),Qs.setFromMatrixPosition(te.matrixWorld),ke.position.copy(Qs),sl.copy(ke.position),sl.add($b[le]),ke.up.copy(Jb[le]),ke.lookAt(sl),ke.updateMatrixWorld(),he.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Hd.multiplyMatrices(ke.projectionMatrix,ke.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Hd,ke.coordinateSystem,ke.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,le),t.clear();else{le===0&&(t.setRenderTarget(V.map),t.clear());const ke=V.getViewport(le);o.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),z.viewport(o)}i=V.getFrustum(le),M(A,x,Ee,te,this.type)}V.isPointLightShadow!==!0&&this.type===ir&&E(V,x),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(C,L,U)};function E(b,A){const x=e.update(S);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ln(s.x,s.y,{format:is,type:Jn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(A,null,x,d,S,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(A,null,x,p,S,null)}function D(b,A,x,C){let L=null;const U=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)L=U;else if(L=x.isPointLight===!0?l:a,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const z=L.uuid,q=A.uuid;let B=c[z];B===void 0&&(B={},c[z]=B);let W=B[q];W===void 0&&(W=L.clone(),B[q]=W,A.addEventListener("dispose",T)),L=W}if(L.visible=A.visible,L.wireframe=A.wireframe,C===ir?L.side=A.shadowSide!==null?A.shadowSide:A.side:L.side=A.shadowSide!==null?A.shadowSide:h[A.side],L.alphaMap=A.alphaMap,L.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,L.map=A.map,L.clipShadows=A.clipShadows,L.clippingPlanes=A.clippingPlanes,L.clipIntersection=A.clipIntersection,L.displacementMap=A.displacementMap,L.displacementScale=A.displacementScale,L.displacementBias=A.displacementBias,L.wireframeLinewidth=A.wireframeLinewidth,L.linewidth=A.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=t.properties.get(L);z.light=x}return L}function M(b,A,x,C,L){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ir)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const q=e.update(b),B=b.material;if(Array.isArray(B)){const W=q.groups;for(let te=0,V=W.length;te<V;te++){const re=W[te],Q=B[re.materialIndex];if(Q&&Q.visible){const j=D(b,Q,C,L);b.onBeforeShadow(t,b,A,x,q,j,re),t.renderBufferDirect(x,null,q,j,b,re),b.onAfterShadow(t,b,A,x,q,j,re)}}}else if(B.visible){const W=D(b,B,C,L);b.onBeforeShadow(t,b,A,x,q,W,null),t.renderBufferDirect(x,null,q,W,b,null),b.onAfterShadow(t,b,A,x,q,W,null)}}const z=b.children;for(let q=0,B=z.length;q<B;q++)M(z[q],A,x,C,L)}function T(b){b.target.removeEventListener("dispose",T);for(const x in c){const C=c[x],L=b.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}}function jb(t,e){function n(){let O=!1;const we=new Pt;let ue=null;const Ce=new Pt(0,0,0,0);return{setMask:function(Ue){ue!==Ue&&!O&&(t.colorMask(Ue,Ue,Ue,Ue),ue=Ue)},setLocked:function(Ue){O=Ue},setClear:function(Ue,me,qe,Ge,Et){Et===!0&&(Ue*=Ge,me*=Ge,qe*=Ge),we.set(Ue,me,qe,Ge),Ce.equals(we)===!1&&(t.clearColor(Ue,me,qe,Ge),Ce.copy(we))},reset:function(){O=!1,ue=null,Ce.set(-1,0,0,0)}}}function i(){let O=!1,we=!1,ue=null,Ce=null,Ue=null;return{setReversed:function(me){if(we!==me){const qe=e.get("EXT_clip_control");me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),we=me;const Ge=Ue;Ue=null,this.setClear(Ge)}},getReversed:function(){return we},setTest:function(me){me?ae(t.DEPTH_TEST):Te(t.DEPTH_TEST)},setMask:function(me){ue!==me&&!O&&(t.depthMask(me),ue=me)},setFunc:function(me){if(we&&(me=C0[me]),Ce!==me){switch(me){case xl:t.depthFunc(t.NEVER);break;case Sl:t.depthFunc(t.ALWAYS);break;case bl:t.depthFunc(t.LESS);break;case yr:t.depthFunc(t.LEQUAL);break;case Ml:t.depthFunc(t.EQUAL);break;case yl:t.depthFunc(t.GEQUAL);break;case Tl:t.depthFunc(t.GREATER);break;case El:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ce=me}},setLocked:function(me){O=me},setClear:function(me){Ue!==me&&(Ue=me,we&&(me=1-me),t.clearDepth(me))},reset:function(){O=!1,ue=null,Ce=null,Ue=null,we=!1}}}function s(){let O=!1,we=null,ue=null,Ce=null,Ue=null,me=null,qe=null,Ge=null,Et=null;return{setTest:function(gt){O||(gt?ae(t.STENCIL_TEST):Te(t.STENCIL_TEST))},setMask:function(gt){we!==gt&&!O&&(t.stencilMask(gt),we=gt)},setFunc:function(gt,En,Nn){(ue!==gt||Ce!==En||Ue!==Nn)&&(t.stencilFunc(gt,En,Nn),ue=gt,Ce=En,Ue=Nn)},setOp:function(gt,En,Nn){(me!==gt||qe!==En||Ge!==Nn)&&(t.stencilOp(gt,En,Nn),me=gt,qe=En,Ge=Nn)},setLocked:function(gt){O=gt},setClear:function(gt){Et!==gt&&(t.clearStencil(gt),Et=gt)},reset:function(){O=!1,we=null,ue=null,Ce=null,Ue=null,me=null,qe=null,Ge=null,Et=null}}}const r=new n,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d={},p=new WeakMap,v=[],S=null,g=!1,m=null,E=null,D=null,M=null,T=null,b=null,A=null,x=new mt(0,0,0),C=0,L=!1,U=null,z=null,q=null,B=null,W=null;const te=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,re=0;const Q=t.getParameter(t.VERSION);Q.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Q)[1]),V=re>=1):Q.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),V=re>=2);let j=null,le={};const Ee=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),he=new Pt().fromArray(Ee),Ne=new Pt().fromArray(ke);function ze(O,we,ue,Ce){const Ue=new Uint8Array(4),me=t.createTexture();t.bindTexture(O,me),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let qe=0;qe<ue;qe++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(we,0,t.RGBA,1,1,Ce,0,t.RGBA,t.UNSIGNED_BYTE,Ue):t.texImage2D(we+qe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Ue);return me}const K={};K[t.TEXTURE_2D]=ze(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=ze(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=ze(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=ze(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(t.DEPTH_TEST),o.setFunc(yr),$(!1),pe(ku),ae(t.CULL_FACE),oe(mi);function ae(O){u[O]!==!0&&(t.enable(O),u[O]=!0)}function Te(O){u[O]!==!1&&(t.disable(O),u[O]=!1)}function Xe(O,we){return d[O]!==we?(t.bindFramebuffer(O,we),d[O]=we,O===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=we),O===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=we),!0):!1}function Le(O,we){let ue=v,Ce=!1;if(O){ue=p.get(we),ue===void 0&&(ue=[],p.set(we,ue));const Ue=O.textures;if(ue.length!==Ue.length||ue[0]!==t.COLOR_ATTACHMENT0){for(let me=0,qe=Ue.length;me<qe;me++)ue[me]=t.COLOR_ATTACHMENT0+me;ue.length=Ue.length,Ce=!0}}else ue[0]!==t.BACK&&(ue[0]=t.BACK,Ce=!0);Ce&&t.drawBuffers(ue)}function R(O){return S!==O?(t.useProgram(O),S=O,!0):!1}const I={[ys]:t.FUNC_ADD,[Zg]:t.FUNC_SUBTRACT,[$g]:t.FUNC_REVERSE_SUBTRACT};I[Jg]=t.MIN,I[Qg]=t.MAX;const G={[jg]:t.ZERO,[e0]:t.ONE,[t0]:t.SRC_COLOR,[ph]:t.SRC_ALPHA,[o0]:t.SRC_ALPHA_SATURATE,[r0]:t.DST_COLOR,[i0]:t.DST_ALPHA,[n0]:t.ONE_MINUS_SRC_COLOR,[mh]:t.ONE_MINUS_SRC_ALPHA,[a0]:t.ONE_MINUS_DST_COLOR,[s0]:t.ONE_MINUS_DST_ALPHA,[l0]:t.CONSTANT_COLOR,[c0]:t.ONE_MINUS_CONSTANT_COLOR,[u0]:t.CONSTANT_ALPHA,[d0]:t.ONE_MINUS_CONSTANT_ALPHA};function oe(O,we,ue,Ce,Ue,me,qe,Ge,Et,gt){if(O===mi){g===!0&&(Te(t.BLEND),g=!1);return}if(g===!1&&(ae(t.BLEND),g=!0),O!==Kg){if(O!==m||gt!==L){if((E!==ys||T!==ys)&&(t.blendEquation(t.FUNC_ADD),E=ys,T=ys),gt)switch(O){case hr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case oi:t.blendFunc(t.ONE,t.ONE);break;case Hu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Vu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case hr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case oi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Hu:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}D=null,M=null,b=null,A=null,x.set(0,0,0),C=0,m=O,L=gt}return}Ue=Ue||we,me=me||ue,qe=qe||Ce,(we!==E||Ue!==T)&&(t.blendEquationSeparate(I[we],I[Ue]),E=we,T=Ue),(ue!==D||Ce!==M||me!==b||qe!==A)&&(t.blendFuncSeparate(G[ue],G[Ce],G[me],G[qe]),D=ue,M=Ce,b=me,A=qe),(Ge.equals(x)===!1||Et!==C)&&(t.blendColor(Ge.r,Ge.g,Ge.b,Et),x.copy(Ge),C=Et),m=O,L=!1}function ne(O,we){O.side===fi?Te(t.CULL_FACE):ae(t.CULL_FACE);let ue=O.side===dn;we&&(ue=!ue),$(ue),O.blending===hr&&O.transparent===!1?oe(mi):oe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Ce=O.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ae(t.SAMPLE_ALPHA_TO_COVERAGE):Te(t.SAMPLE_ALPHA_TO_COVERAGE)}function $(O){U!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),U=O)}function pe(O){O!==Xg?(ae(t.CULL_FACE),O!==z&&(O===ku?t.cullFace(t.BACK):O===Yg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Te(t.CULL_FACE),z=O}function de(O){O!==q&&(V&&t.lineWidth(O),q=O)}function fe(O,we,ue){O?(ae(t.POLYGON_OFFSET_FILL),(B!==we||W!==ue)&&(B=we,W=ue,o.getReversed()&&(we=-we),t.polygonOffset(we,ue))):Te(t.POLYGON_OFFSET_FILL)}function ee(O){O?ae(t.SCISSOR_TEST):Te(t.SCISSOR_TEST)}function be(O){O===void 0&&(O=t.TEXTURE0+te-1),j!==O&&(t.activeTexture(O),j=O)}function P(O,we,ue){ue===void 0&&(j===null?ue=t.TEXTURE0+te-1:ue=j);let Ce=le[ue];Ce===void 0&&(Ce={type:void 0,texture:void 0},le[ue]=Ce),(Ce.type!==O||Ce.texture!==we)&&(j!==ue&&(t.activeTexture(ue),j=ue),t.bindTexture(O,we||K[O]),Ce.type=O,Ce.texture=we)}function Re(){const O=le[j];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Me(){try{t.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function w(){try{t.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function _(){try{t.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function N(){try{t.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function H(){try{t.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Z(){try{t.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ge(){try{t.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Se(){try{t.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ie(){try{t.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function ce(){try{t.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ve(O){return h[O]!==void 0?h[O]:t.getParameter(O)}function Fe(O,we){h[O]!==we&&(t.pixelStorei(O,we),h[O]=we)}function Ae(O){he.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function ye(O){Ne.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Ne.copy(O))}function Ye(O,we){let ue=c.get(we);ue===void 0&&(ue=new WeakMap,c.set(we,ue));let Ce=ue.get(O);Ce===void 0&&(Ce=t.getUniformBlockIndex(we,O.name),ue.set(O,Ce))}function Ze(O,we){const Ce=c.get(we).get(O);l.get(we)!==Ce&&(t.uniformBlockBinding(we,Ce,O.__bindingPointIndex),l.set(we,Ce))}function nt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,le={},d={},p=new WeakMap,v=[],S=null,g=!1,m=null,E=null,D=null,M=null,T=null,b=null,A=null,x=new mt(0,0,0),C=0,L=!1,U=null,z=null,q=null,B=null,W=null,he.set(0,0,t.canvas.width,t.canvas.height),Ne.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Te,bindFramebuffer:Xe,drawBuffers:Le,useProgram:R,setBlending:oe,setMaterial:ne,setFlipSided:$,setCullFace:pe,setLineWidth:de,setPolygonOffset:fe,setScissorTest:ee,activeTexture:be,bindTexture:P,unbindTexture:Re,compressedTexImage2D:Me,compressedTexImage3D:w,texImage2D:ie,texImage3D:ce,pixelStorei:Fe,getParameter:ve,updateUBOMapping:Ye,uniformBlockBinding:Ze,texStorage2D:ge,texStorage3D:Se,texSubImage2D:_,texSubImage3D:N,compressedTexSubImage2D:H,compressedTexSubImage3D:Z,scissor:Ae,viewport:ye,reset:nt}}function eM(t,e,n,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,u=new WeakMap,h=new Set;let d;const p=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(w,_){return v?new OffscreenCanvas(w,_):ka("canvas")}function g(w,_,N){let H=1;const Z=Me(w);if((Z.width>N||Z.height>N)&&(H=N/Math.max(Z.width,Z.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ge=Math.floor(H*Z.width),Se=Math.floor(H*Z.height);d===void 0&&(d=S(ge,Se));const ie=_?S(ge,Se):d;return ie.width=ge,ie.height=Se,ie.getContext("2d").drawImage(w,0,0,ge,Se),Je("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ge+"x"+Se+")."),ie}else return"data"in w&&Je("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function m(w){return w.generateMipmaps}function E(w){t.generateMipmap(w)}function D(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(w,_,N,H,Z,ge=!1){if(w!==null){if(t[w]!==void 0)return t[w];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Se;H&&(Se=e.get("EXT_texture_norm16"),Se||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=_;if(_===t.RED&&(N===t.FLOAT&&(ie=t.R32F),N===t.HALF_FLOAT&&(ie=t.R16F),N===t.UNSIGNED_BYTE&&(ie=t.R8),N===t.UNSIGNED_SHORT&&Se&&(ie=Se.R16_EXT),N===t.SHORT&&Se&&(ie=Se.R16_SNORM_EXT)),_===t.RED_INTEGER&&(N===t.UNSIGNED_BYTE&&(ie=t.R8UI),N===t.UNSIGNED_SHORT&&(ie=t.R16UI),N===t.UNSIGNED_INT&&(ie=t.R32UI),N===t.BYTE&&(ie=t.R8I),N===t.SHORT&&(ie=t.R16I),N===t.INT&&(ie=t.R32I)),_===t.RG&&(N===t.FLOAT&&(ie=t.RG32F),N===t.HALF_FLOAT&&(ie=t.RG16F),N===t.UNSIGNED_BYTE&&(ie=t.RG8),N===t.UNSIGNED_SHORT&&Se&&(ie=Se.RG16_EXT),N===t.SHORT&&Se&&(ie=Se.RG16_SNORM_EXT)),_===t.RG_INTEGER&&(N===t.UNSIGNED_BYTE&&(ie=t.RG8UI),N===t.UNSIGNED_SHORT&&(ie=t.RG16UI),N===t.UNSIGNED_INT&&(ie=t.RG32UI),N===t.BYTE&&(ie=t.RG8I),N===t.SHORT&&(ie=t.RG16I),N===t.INT&&(ie=t.RG32I)),_===t.RGB_INTEGER&&(N===t.UNSIGNED_BYTE&&(ie=t.RGB8UI),N===t.UNSIGNED_SHORT&&(ie=t.RGB16UI),N===t.UNSIGNED_INT&&(ie=t.RGB32UI),N===t.BYTE&&(ie=t.RGB8I),N===t.SHORT&&(ie=t.RGB16I),N===t.INT&&(ie=t.RGB32I)),_===t.RGBA_INTEGER&&(N===t.UNSIGNED_BYTE&&(ie=t.RGBA8UI),N===t.UNSIGNED_SHORT&&(ie=t.RGBA16UI),N===t.UNSIGNED_INT&&(ie=t.RGBA32UI),N===t.BYTE&&(ie=t.RGBA8I),N===t.SHORT&&(ie=t.RGBA16I),N===t.INT&&(ie=t.RGBA32I)),_===t.RGB&&(N===t.UNSIGNED_SHORT&&Se&&(ie=Se.RGB16_EXT),N===t.SHORT&&Se&&(ie=Se.RGB16_SNORM_EXT),N===t.UNSIGNED_INT_5_9_9_9_REV&&(ie=t.RGB9_E5),N===t.UNSIGNED_INT_10F_11F_11F_REV&&(ie=t.R11F_G11F_B10F)),_===t.RGBA){const ce=ge?Oa:lt.getTransfer(Z);N===t.FLOAT&&(ie=t.RGBA32F),N===t.HALF_FLOAT&&(ie=t.RGBA16F),N===t.UNSIGNED_BYTE&&(ie=ce===St?t.SRGB8_ALPHA8:t.RGBA8),N===t.UNSIGNED_SHORT&&Se&&(ie=Se.RGBA16_EXT),N===t.SHORT&&Se&&(ie=Se.RGBA16_SNORM_EXT),N===t.UNSIGNED_SHORT_4_4_4_4&&(ie=t.RGBA4),N===t.UNSIGNED_SHORT_5_5_5_1&&(ie=t.RGB5_A1)}return(ie===t.R16F||ie===t.R32F||ie===t.RG16F||ie===t.RG32F||ie===t.RGBA16F||ie===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function T(w,_){let N;return w?_===null||_===$n||_===Er?N=t.DEPTH24_STENCIL8:_===Xn?N=t.DEPTH32F_STENCIL8:_===Tr&&(N=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$n||_===Er?N=t.DEPTH_COMPONENT24:_===Xn?N=t.DEPTH_COMPONENT32F:_===Tr&&(N=t.DEPTH_COMPONENT16),N}function b(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==Jt?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function A(w){const _=w.target;_.removeEventListener("dispose",A),C(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&h.delete(_)}function x(w){const _=w.target;_.removeEventListener("dispose",x),U(_)}function C(w){const _=i.get(w);if(_.__webglInit===void 0)return;const N=w.source,H=p.get(N);if(H){const Z=H[_.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&L(w),Object.keys(H).length===0&&p.delete(N)}i.remove(w)}function L(w){const _=i.get(w);t.deleteTexture(_.__webglTexture);const N=w.source,H=p.get(N);delete H[_.__cacheKey],o.memory.textures--}function U(w){const _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(_.__webglFramebuffer[H]))for(let Z=0;Z<_.__webglFramebuffer[H].length;Z++)t.deleteFramebuffer(_.__webglFramebuffer[H][Z]);else t.deleteFramebuffer(_.__webglFramebuffer[H]);_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer[H])}else{if(Array.isArray(_.__webglFramebuffer))for(let H=0;H<_.__webglFramebuffer.length;H++)t.deleteFramebuffer(_.__webglFramebuffer[H]);else t.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&t.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&t.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let H=0;H<_.__webglColorRenderbuffer.length;H++)_.__webglColorRenderbuffer[H]&&t.deleteRenderbuffer(_.__webglColorRenderbuffer[H]);_.__webglDepthRenderbuffer&&t.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const N=w.textures;for(let H=0,Z=N.length;H<Z;H++){const ge=i.get(N[H]);ge.__webglTexture&&(t.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(N[H])}i.remove(w)}let z=0;function q(){z=0}function B(){return z}function W(w){z=w}function te(){const w=z;return w>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function V(w){const _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function re(w,_){const N=i.get(w);if(w.isVideoTexture&&P(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){const H=w.image;if(H===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(N,w,_);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,N.__webglTexture,t.TEXTURE0+_)}function Q(w,_){const N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Te(N,w,_);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,N.__webglTexture,t.TEXTURE0+_)}function j(w,_){const N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){Te(N,w,_);return}n.bindTexture(t.TEXTURE_3D,N.__webglTexture,t.TEXTURE0+_)}function le(w,_){const N=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&N.__version!==w.version){Xe(N,w,_);return}n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+_)}const Ee={[Al]:t.REPEAT,[hi]:t.CLAMP_TO_EDGE,[wl]:t.MIRRORED_REPEAT},ke={[zt]:t.NEAREST,[p0]:t.NEAREST_MIPMAP_NEAREST,[zr]:t.NEAREST_MIPMAP_LINEAR,[Jt]:t.LINEAR,[Eo]:t.LINEAR_MIPMAP_NEAREST,[$i]:t.LINEAR_MIPMAP_LINEAR},he={[v0]:t.NEVER,[y0]:t.ALWAYS,[x0]:t.LESS,[Oc]:t.LEQUAL,[S0]:t.EQUAL,[Bc]:t.GEQUAL,[b0]:t.GREATER,[M0]:t.NOTEQUAL};function Ne(w,_){if(_.type===Xn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Jt||_.magFilter===Eo||_.magFilter===zr||_.magFilter===$i||_.minFilter===Jt||_.minFilter===Eo||_.minFilter===zr||_.minFilter===$i)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,Ee[_.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Ee[_.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Ee[_.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,ke[_.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,ke[_.minFilter]),_.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===zt||_.minFilter!==zr&&_.minFilter!==$i||_.type===Xn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ze(w,_){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",A));const H=_.source;let Z=p.get(H);Z===void 0&&(Z={},p.set(H,Z));const ge=V(_);if(ge!==w.__cacheKey){Z[ge]===void 0&&(Z[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Z[ge].usedTimes++;const Se=Z[w.__cacheKey];Se!==void 0&&(Z[w.__cacheKey].usedTimes--,Se.usedTimes===0&&L(_)),w.__cacheKey=ge,w.__webglTexture=Z[ge].texture}return N}function K(w,_,N){return Math.floor(Math.floor(w/N)/_)}function ae(w,_,N,H){const ge=w.updateRanges;if(ge.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,_.width,_.height,N,H,_.data);else{ge.sort((Fe,Ae)=>Fe.start-Ae.start);let Se=0;for(let Fe=1;Fe<ge.length;Fe++){const Ae=ge[Se],ye=ge[Fe],Ye=Ae.start+Ae.count,Ze=K(ye.start,_.width,4),nt=K(Ae.start,_.width,4);ye.start<=Ye+1&&Ze===nt&&K(ye.start+ye.count-1,_.width,4)===Ze?Ae.count=Math.max(Ae.count,ye.start+ye.count-Ae.start):(++Se,ge[Se]=ye)}ge.length=Se+1;const ie=n.getParameter(t.UNPACK_ROW_LENGTH),ce=n.getParameter(t.UNPACK_SKIP_PIXELS),ve=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,_.width);for(let Fe=0,Ae=ge.length;Fe<Ae;Fe++){const ye=ge[Fe],Ye=Math.floor(ye.start/4),Ze=Math.ceil(ye.count/4),nt=Ye%_.width,O=Math.floor(Ye/_.width),we=Ze,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,O),n.texSubImage2D(t.TEXTURE_2D,0,nt,O,we,ue,N,H,_.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ie),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function Te(w,_,N){let H=t.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(H=t.TEXTURE_2D_ARRAY),_.isData3DTexture&&(H=t.TEXTURE_3D);const Z=ze(w,_),ge=_.source;n.bindTexture(H,w.__webglTexture,t.TEXTURE0+N);const Se=i.get(ge);if(ge.version!==Se.__version||Z===!0){if(n.activeTexture(t.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const ue=lt.getPrimaries(lt.workingColorSpace),Ce=_.colorSpace===Ui?null:lt.getPrimaries(_.colorSpace),Ue=_.colorSpace===Ui||ue===Ce?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}n.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment);let ce=g(_.image,!1,s.maxTextureSize);ce=Re(_,ce);const ve=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type);let Ae=M(_.internalFormat,ve,Fe,_.normalized,_.colorSpace,_.isVideoTexture);Ne(H,_);let ye;const Ye=_.mipmaps,Ze=_.isVideoTexture!==!0,nt=Se.__version===void 0||Z===!0,O=ge.dataReady,we=b(_,ce);if(_.isDepthTexture)Ae=T(_.format===Ji,_.type),nt&&(Ze?n.texStorage2D(t.TEXTURE_2D,1,Ae,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,Ae,ce.width,ce.height,0,ve,Fe,null));else if(_.isDataTexture)if(Ye.length>0){Ze&&nt&&n.texStorage2D(t.TEXTURE_2D,we,Ae,Ye[0].width,Ye[0].height);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)ye=Ye[ue],Ze?O&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ye.width,ye.height,ve,Fe,ye.data):n.texImage2D(t.TEXTURE_2D,ue,Ae,ye.width,ye.height,0,ve,Fe,ye.data);_.generateMipmaps=!1}else Ze?(nt&&n.texStorage2D(t.TEXTURE_2D,we,Ae,ce.width,ce.height),O&&ae(_,ce,ve,Fe)):n.texImage2D(t.TEXTURE_2D,0,Ae,ce.width,ce.height,0,ve,Fe,ce.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ze&&nt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,we,Ae,Ye[0].width,Ye[0].height,ce.depth);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)if(ye=Ye[ue],_.format!==Pn)if(ve!==null)if(Ze){if(O)if(_.layerUpdates.size>0){const Ue=vd(ye.width,ye.height,_.format,_.type);for(const me of _.layerUpdates){const qe=ye.data.subarray(me*Ue/ye.data.BYTES_PER_ELEMENT,(me+1)*Ue/ye.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,me,ye.width,ye.height,1,ve,qe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,ce.depth,ve,ye.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,Ae,ye.width,ye.height,ce.depth,0,ye.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?O&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ye.width,ye.height,ce.depth,ve,Fe,ye.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,Ae,ye.width,ye.height,ce.depth,0,ve,Fe,ye.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ze&&nt&&n.texStorage2D(t.TEXTURE_2D,we,Ae,Ye[0].width,Ye[0].height);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)ye=Ye[ue],_.format!==Pn?ve!==null?Ze?O&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,ye.width,ye.height,ve,ye.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,Ae,ye.width,ye.height,0,ye.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?O&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ye.width,ye.height,ve,Fe,ye.data):n.texImage2D(t.TEXTURE_2D,ue,Ae,ye.width,ye.height,0,ve,Fe,ye.data)}else if(_.isDataArrayTexture)if(Ze){if(nt&&n.texStorage3D(t.TEXTURE_2D_ARRAY,we,Ae,ce.width,ce.height,ce.depth),O)if(_.layerUpdates.size>0){const ue=vd(ce.width,ce.height,_.format,_.type);for(const Ce of _.layerUpdates){const Ue=ce.data.subarray(Ce*ue/ce.data.BYTES_PER_ELEMENT,(Ce+1)*ue/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ce,ce.width,ce.height,1,ve,Fe,Ue)}_.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,Fe,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ae,ce.width,ce.height,ce.depth,0,ve,Fe,ce.data);else if(_.isData3DTexture)Ze?(nt&&n.texStorage3D(t.TEXTURE_3D,we,Ae,ce.width,ce.height,ce.depth),O&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,Fe,ce.data)):n.texImage3D(t.TEXTURE_3D,0,Ae,ce.width,ce.height,ce.depth,0,ve,Fe,ce.data);else if(_.isFramebufferTexture){if(nt)if(Ze)n.texStorage2D(t.TEXTURE_2D,we,Ae,ce.width,ce.height);else{let ue=ce.width,Ce=ce.height;for(let Ue=0;Ue<we;Ue++)n.texImage2D(t.TEXTURE_2D,Ue,Ae,ue,Ce,0,ve,Fe,null),ue>>=1,Ce>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in t){const ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ce.parentNode!==ue){ue.appendChild(ce),h.add(_),ue.onpaint=Ce=>{const Ue=Ce.changedElements;for(const me of h)Ue.includes(me.image)&&(me.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ce);else{const Ue=t.RGBA,me=t.RGBA,qe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ue,me,qe,ce)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ye.length>0){if(Ze&&nt){const ue=Me(Ye[0]);n.texStorage2D(t.TEXTURE_2D,we,Ae,ue.width,ue.height)}for(let ue=0,Ce=Ye.length;ue<Ce;ue++)ye=Ye[ue],Ze?O&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ve,Fe,ye):n.texImage2D(t.TEXTURE_2D,ue,Ae,ve,Fe,ye);_.generateMipmaps=!1}else if(Ze){if(nt){const ue=Me(ce);n.texStorage2D(t.TEXTURE_2D,we,Ae,ue.width,ue.height)}O&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Fe,ce)}else n.texImage2D(t.TEXTURE_2D,0,Ae,ve,Fe,ce);m(_)&&E(H),Se.__version=ge.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Xe(w,_,N){if(_.image.length!==6)return;const H=ze(w,_),Z=_.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+N);const ge=i.get(Z);if(Z.version!==ge.__version||H===!0){n.activeTexture(t.TEXTURE0+N);const Se=lt.getPrimaries(lt.workingColorSpace),ie=_.colorSpace===Ui?null:lt.getPrimaries(_.colorSpace),ce=_.colorSpace===Ui||Se===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const ve=_.isCompressedTexture||_.image[0].isCompressedTexture,Fe=_.image[0]&&_.image[0].isDataTexture,Ae=[];for(let me=0;me<6;me++)!ve&&!Fe?Ae[me]=g(_.image[me],!0,s.maxCubemapSize):Ae[me]=Fe?_.image[me].image:_.image[me],Ae[me]=Re(_,Ae[me]);const ye=Ae[0],Ye=r.convert(_.format,_.colorSpace),Ze=r.convert(_.type),nt=M(_.internalFormat,Ye,Ze,_.normalized,_.colorSpace),O=_.isVideoTexture!==!0,we=ge.__version===void 0||H===!0,ue=Z.dataReady;let Ce=b(_,ye);Ne(t.TEXTURE_CUBE_MAP,_);let Ue;if(ve){O&&we&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,nt,ye.width,ye.height);for(let me=0;me<6;me++){Ue=Ae[me].mipmaps;for(let qe=0;qe<Ue.length;qe++){const Ge=Ue[qe];_.format!==Pn?Ye!==null?O?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,Ge.width,Ge.height,Ye,Ge.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,nt,Ge.width,Ge.height,0,Ge.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,0,0,Ge.width,Ge.height,Ye,Ze,Ge.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe,nt,Ge.width,Ge.height,0,Ye,Ze,Ge.data)}}}else{if(Ue=_.mipmaps,O&&we){Ue.length>0&&Ce++;const me=Me(Ae[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ce,nt,me.width,me.height)}for(let me=0;me<6;me++)if(Fe){O?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ae[me].width,Ae[me].height,Ye,Ze,Ae[me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,nt,Ae[me].width,Ae[me].height,0,Ye,Ze,Ae[me].data);for(let qe=0;qe<Ue.length;qe++){const Et=Ue[qe].image[me].image;O?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,Et.width,Et.height,Ye,Ze,Et.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,nt,Et.width,Et.height,0,Ye,Ze,Et.data)}}else{O?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ye,Ze,Ae[me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,nt,Ye,Ze,Ae[me]);for(let qe=0;qe<Ue.length;qe++){const Ge=Ue[qe];O?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,0,0,Ye,Ze,Ge.image[me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,qe+1,nt,Ye,Ze,Ge.image[me])}}}m(_)&&E(t.TEXTURE_CUBE_MAP),ge.__version=Z.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function Le(w,_,N,H,Z,ge){const Se=r.convert(N.format,N.colorSpace),ie=r.convert(N.type),ce=M(N.internalFormat,Se,ie,N.normalized,N.colorSpace),ve=i.get(_),Fe=i.get(N);if(Fe.__renderTarget=_,!ve.__hasExternalTextures){const Ae=Math.max(1,_.width>>ge),ye=Math.max(1,_.height>>ge);Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?n.texImage3D(Z,ge,ce,Ae,ye,_.depth,0,Se,ie,null):n.texImage2D(Z,ge,ce,Ae,ye,0,Se,ie,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),be(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,H,Z,Fe.__webglTexture,0,ee(_)):(Z===t.TEXTURE_2D||Z>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,H,Z,Fe.__webglTexture,ge),n.bindFramebuffer(t.FRAMEBUFFER,null)}function R(w,_,N){if(t.bindRenderbuffer(t.RENDERBUFFER,w),_.depthBuffer){const H=_.depthTexture,Z=H&&H.isDepthTexture?H.type:null,ge=T(_.stencilBuffer,Z),Se=_.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;be(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ee(_),ge,_.width,_.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,ee(_),ge,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,ge,_.width,_.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,w)}else{const H=_.textures;for(let Z=0;Z<H.length;Z++){const ge=H[Z],Se=r.convert(ge.format,ge.colorSpace),ie=r.convert(ge.type),ce=M(ge.internalFormat,Se,ie,ge.normalized,ge.colorSpace);be(_)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ee(_),ce,_.width,_.height):N?t.renderbufferStorageMultisample(t.RENDERBUFFER,ee(_),ce,_.width,_.height):t.renderbufferStorage(t.RENDERBUFFER,ce,_.width,_.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function I(w,_,N){const H=_.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=i.get(_.depthTexture);if(Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),H){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,_.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=t.createTexture(),n.bindTexture(t.TEXTURE_CUBE_MAP,Z.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,_.depthTexture);const ve=r.convert(_.depthTexture.format),Fe=r.convert(_.depthTexture.type);let Ae;_.depthTexture.format===Mi?Ae=t.DEPTH_COMPONENT24:_.depthTexture.format===Ji&&(Ae=t.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ae,_.width,_.height,0,ve,Fe,null)}}else re(_.depthTexture,0);const ge=Z.__webglTexture,Se=ee(_),ie=H?t.TEXTURE_CUBE_MAP_POSITIVE_X+N:t.TEXTURE_2D,ce=_.depthTexture.format===Ji?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(_.depthTexture.format===Mi)be(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,ie,ge,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,ce,ie,ge,0);else if(_.depthTexture.format===Ji)be(_)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ce,ie,ge,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,ce,ie,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function G(w){const _=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){const H=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),H){const Z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,H.removeEventListener("dispose",Z)};H.addEventListener("dispose",Z),_.__depthDisposeCallback=Z}_.__boundDepthTexture=H}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let H=0;H<6;H++)I(_.__webglFramebuffer[H],w,H);else{const H=w.texture.mipmaps;H&&H.length>0?I(_.__webglFramebuffer[0],w,0):I(_.__webglFramebuffer,w,0)}else if(N){_.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[H]),_.__webglDepthbuffer[H]===void 0)_.__webglDepthbuffer[H]=t.createRenderbuffer(),R(_.__webglDepthbuffer[H],w,!1);else{const Z=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer[H];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,ge)}}else{const H=w.texture.mipmaps;if(H&&H.length>0?n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=t.createRenderbuffer(),R(_.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=_.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,Z,t.RENDERBUFFER,ge)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function oe(w,_,N){const H=i.get(w);_!==void 0&&Le(H.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),N!==void 0&&G(w)}function ne(w){const _=w.texture,N=i.get(w),H=i.get(_);w.addEventListener("dispose",x);const Z=w.textures,ge=w.isWebGLCubeRenderTarget===!0,Se=Z.length>1;if(Se||(H.__webglTexture===void 0&&(H.__webglTexture=t.createTexture()),H.__version=_.version,o.memory.textures++),ge){N.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[ie]=[];for(let ce=0;ce<_.mipmaps.length;ce++)N.__webglFramebuffer[ie][ce]=t.createFramebuffer()}else N.__webglFramebuffer[ie]=t.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let ie=0;ie<_.mipmaps.length;ie++)N.__webglFramebuffer[ie]=t.createFramebuffer()}else N.__webglFramebuffer=t.createFramebuffer();if(Se)for(let ie=0,ce=Z.length;ie<ce;ie++){const ve=i.get(Z[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),o.memory.textures++)}if(w.samples>0&&be(w)===!1){N.__webglMultisampledFramebuffer=t.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ie=0;ie<Z.length;ie++){const ce=Z[ie];N.__webglColorRenderbuffer[ie]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,N.__webglColorRenderbuffer[ie]);const ve=r.convert(ce.format,ce.colorSpace),Fe=r.convert(ce.type),Ae=M(ce.internalFormat,ve,Fe,ce.normalized,ce.colorSpace,w.isXRRenderTarget===!0),ye=ee(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,ye,Ae,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,N.__webglColorRenderbuffer[ie])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=t.createRenderbuffer(),R(N.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture),Ne(t.TEXTURE_CUBE_MAP,_);for(let ie=0;ie<6;ie++)if(_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)Le(N.__webglFramebuffer[ie][ce],w,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ce);else Le(N.__webglFramebuffer[ie],w,_,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(_)&&E(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Se){for(let ie=0,ce=Z.length;ie<ce;ie++){const ve=Z[ie],Fe=i.get(ve);let Ae=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Ae=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Ae,Fe.__webglTexture),Ne(Ae,ve),Le(N.__webglFramebuffer,w,ve,t.COLOR_ATTACHMENT0+ie,Ae,0),m(ve)&&E(Ae)}n.unbindTexture()}else{let ie=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ie=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ie,H.__webglTexture),Ne(ie,_),_.mipmaps&&_.mipmaps.length>0)for(let ce=0;ce<_.mipmaps.length;ce++)Le(N.__webglFramebuffer[ce],w,_,t.COLOR_ATTACHMENT0,ie,ce);else Le(N.__webglFramebuffer,w,_,t.COLOR_ATTACHMENT0,ie,0);m(_)&&E(ie),n.unbindTexture()}w.depthBuffer&&G(w)}function $(w){const _=w.textures;for(let N=0,H=_.length;N<H;N++){const Z=_[N];if(m(Z)){const ge=D(w),Se=i.get(Z).__webglTexture;n.bindTexture(ge,Se),E(ge),n.unbindTexture()}}}const pe=[],de=[];function fe(w){if(w.samples>0){if(be(w)===!1){const _=w.textures,N=w.width,H=w.height;let Z=t.COLOR_BUFFER_BIT;const ge=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(w),ie=_.length>1;if(ie)for(let ve=0;ve<_.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);const ce=w.texture.mipmaps;ce&&ce.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ve=0;ve<_.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=t.STENCIL_BUFFER_BIT)),ie){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);const Fe=i.get(_[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Fe,0)}t.blitFramebuffer(0,0,N,H,0,0,N,H,Z,t.NEAREST),l===!0&&(pe.length=0,de.length=0,pe.push(t.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&(pe.push(ge),de.push(ge),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,de)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<_.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ve]);const Fe=i.get(_[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,Fe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const _=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[_])}}}function ee(w){return Math.min(s.maxSamples,w.samples)}function be(w){const _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function P(w){const _=o.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function Re(w,_){const N=w.colorSpace,H=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Fa&&N!==Ui&&(lt.getTransfer(N)===St?(H!==Pn||Z!==yn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",N)),_}function Me(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=q,this.getTextureUnits=B,this.setTextureUnits=W,this.setTexture2D=re,this.setTexture2DArray=Q,this.setTexture3D=j,this.setTextureCube=le,this.rebindTextures=oe,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function tM(t,e){function n(i,s=Ui){let r;const o=lt.getTransfer(s);if(i===yn)return t.UNSIGNED_BYTE;if(i===Lc)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return t.UNSIGNED_SHORT_5_5_5_1;if(i===wh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Ch)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return t.BYTE;if(i===Ah)return t.SHORT;if(i===Tr)return t.UNSIGNED_SHORT;if(i===Dc)return t.INT;if(i===$n)return t.UNSIGNED_INT;if(i===Xn)return t.FLOAT;if(i===Jn)return t.HALF_FLOAT;if(i===Rh)return t.ALPHA;if(i===Ph)return t.RGB;if(i===Pn)return t.RGBA;if(i===Mi)return t.DEPTH_COMPONENT;if(i===Ji)return t.DEPTH_STENCIL;if(i===Dh)return t.RED;if(i===Uc)return t.RED_INTEGER;if(i===is)return t.RG;if(i===Nc)return t.RG_INTEGER;if(i===Fc)return t.RGBA_INTEGER;if(i===Sa||i===ba||i===Ma||i===ya)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Pl||i===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Il||i===Ul||i===Nl||i===Fl||i===Ua||i===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ll||i===Il)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ul)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Nl)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return r.COMPRESSED_RG11_EAC;if(i===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bl||i===kl||i===Hl||i===Vl||i===zl||i===Gl||i===Wl||i===Xl||i===Yl||i===ql||i===Kl||i===Zl||i===$l||i===Jl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$l)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ql||i===jl||i===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ql)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===Na||i===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Er?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const nM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iM=`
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

}`;class sM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Vh(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Qn({vertexShader:nM,fragmentShader:iM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new vn(new ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rM extends rs{constructor(e,n){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,v=null;const S=typeof XRWebGLBinding<"u",g=new sM,m={},E=n.getContextAttributes();let D=null,M=null;const T=[],b=[],A=new ct;let x=null,C=null;const L=new Mn;L.viewport=new Pt;const U=new Mn;U.viewport=new Pt;const z=[L,U],q=new f_;let B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ae=T[K];return ae===void 0&&(ae=new Uo,T[K]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(K){let ae=T[K];return ae===void 0&&(ae=new Uo,T[K]=ae),ae.getGripSpace()},this.getHand=function(K){let ae=T[K];return ae===void 0&&(ae=new Uo,T[K]=ae),ae.getHandSpace()};function te(K){const ae=b.indexOf(K.inputSource);if(ae===-1)return;const Te=T[ae];Te!==void 0&&(Te.update(K.inputSource,K.frame,c||o),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",re);for(let K=0;K<T.length;K++){const ae=b[K];ae!==null&&(b[K]=null,T[K].disconnect(ae))}B=null,W=null,g.reset();for(const K in m)delete m[K];if(e.setRenderTarget(D),p=null,d=null,h=null,s=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(A.width,A.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",V),s.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(A),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Xe=null,Le=null;E.depth&&(Le=E.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Te=E.stencil?Ji:Mi,Xe=E.stencil?Er:$n);const R={colorFormat:n.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(R),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ln(d.textureWidth,d.textureHeight,{format:Pn,type:yn,depthTexture:new Ar(d.textureWidth,d.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,Te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ln(p.framebufferWidth,p.framebufferHeight,{format:Pn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ze.setContext(s),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(K){for(let ae=0;ae<K.removed.length;ae++){const Te=K.removed[ae],Xe=b.indexOf(Te);Xe>=0&&(b[Xe]=null,T[Xe].disconnect(Te))}for(let ae=0;ae<K.added.length;ae++){const Te=K.added[ae];let Xe=b.indexOf(Te);if(Xe===-1){for(let R=0;R<T.length;R++)if(R>=b.length){b.push(Te),Xe=R;break}else if(b[R]===null){b[R]=Te,Xe=R;break}if(Xe===-1)break}const Le=T[Xe];Le&&Le.connect(Te)}}const Q=new k,j=new k;function le(K,ae,Te){Q.setFromMatrixPosition(ae.matrixWorld),j.setFromMatrixPosition(Te.matrixWorld);const Xe=Q.distanceTo(j),Le=ae.projectionMatrix.elements,R=Te.projectionMatrix.elements,I=Le[14]/(Le[10]-1),G=Le[14]/(Le[10]+1),oe=(Le[9]+1)/Le[5],ne=(Le[9]-1)/Le[5],$=(Le[8]-1)/Le[0],pe=(R[8]+1)/R[0],de=I*$,fe=I*pe,ee=Xe/(-$+pe),be=ee*-$;if(ae.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(ee),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Le[10]===-1)K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const P=I+ee,Re=G+ee,Me=de-be,w=fe+(Xe-be),_=oe*G/Re*P,N=ne*G/Re*P;K.projectionMatrix.makePerspective(Me,w,_,N,P,Re),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ee(K,ae){ae===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ae.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ae=K.near,Te=K.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),q.near=U.near=L.near=ae,q.far=U.far=L.far=Te,(B!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),B=q.near,W=q.far),q.layers.mask=K.layers.mask|6,L.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;const Xe=K.parent,Le=q.cameras;Ee(q,Xe);for(let R=0;R<Le.length;R++)Ee(Le[R],Xe);Le.length===2?le(q,L,U):q.projectionMatrix.copy(L.projectionMatrix),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),ke(K,q,Xe)};function ke(K,ae,Te){Te===null?K.matrix.copy(ae.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(ae.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ae.projectionMatrix),K.projectionMatrixInverse.copy(ae.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(K){return m[K]};let he=null;function Ne(K,ae){if(u=ae.getViewerPose(c||o),v=ae,u!==null){const Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Xe=!1;Te.length!==q.cameras.length&&(q.cameras.length=0,Xe=!0);for(let G=0;G<Te.length;G++){const oe=Te[G];let ne=null;if(p!==null)ne=p.getViewport(oe);else{const pe=h.getViewSubImage(d,oe);ne=pe.viewport,G===0&&(e.setRenderTargetTextures(M,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(M))}let $=z[G];$===void 0&&($=new Mn,$.layers.enable(G),$.viewport=new Pt,z[G]=$),$.matrix.fromArray(oe.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(oe.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(ne.x,ne.y,ne.width,ne.height),G===0&&(q.matrix.copy($.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Xe===!0&&q.cameras.push($)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const G=h.getDepthInformation(Te[0]);G&&G.isValid&&G.texture&&g.init(G,s.renderState)}if(Le&&Le.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let G=0;G<Te.length;G++){const oe=Te[G].camera;if(oe){let ne=m[oe];ne||(ne=new Vh,m[oe]=ne);const $=h.getCameraImage(oe);ne.sourceTexture=$}}}}for(let Te=0;Te<T.length;Te++){const Xe=b[Te],Le=T[Te];Xe!==null&&Le!==void 0&&Le.update(Xe,ae,c||o)}he&&he(K,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const ze=new Xh;ze.setAnimationLoop(Ne),this.setAnimationLoop=function(K){he=K},this.dispose=function(){}}}const aM=new Rt,Qh=new et;Qh.set(-1,0,0,0,1,0,0,0,1);function oM(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,zh(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,E,D,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),S(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,E,D):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const E=e.get(m),D=E.envMap,M=E.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(M)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Qh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,E,D){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*E,g.scale.value=D*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,E){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){const E=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lM(t,e,n,i){let s={},r={},o=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){const b=T.program;i.uniformBlockBinding(M,b)}function c(M,T){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",E));const A=T.program;i.updateUBOMapping(M,A);const x=e.render.frame;r[M.id]!==x&&(d(M),r[M.id]=x)}function u(M){const T=h();M.__bindingPointIndex=T;const b=t.createBuffer(),A=M.__size,x=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,A,x),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,T,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const T=s[M.id],b=M.uniforms,A=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let x=0,C=b.length;x<C;x++){const L=b[x];if(Array.isArray(L))for(let U=0,z=L.length;U<z;U++)p(L[U],x,U,A);else p(L,x,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(M,T,b,A){if(S(M,T,b,A)===!0){const x=M.__offset,C=M.value;if(Array.isArray(C)){let L=0;for(let U=0;U<C.length;U++){const z=C[U],q=m(z);v(z,M.__data,L),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(C,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,x,M.__data)}}function v(M,T,b){typeof M=="number"||typeof M=="boolean"?T[0]=M:M.isMatrix3?(T[0]=M.elements[0],T[1]=M.elements[1],T[2]=M.elements[2],T[3]=0,T[4]=M.elements[3],T[5]=M.elements[4],T[6]=M.elements[5],T[7]=0,T[8]=M.elements[6],T[9]=M.elements[7],T[10]=M.elements[8],T[11]=0):ArrayBuffer.isView(M)?T.set(new M.constructor(M.buffer,M.byteOffset,T.length)):M.toArray(T,b)}function S(M,T,b,A){const x=M.value,C=T+"_"+b;if(A[C]===void 0)return typeof x=="number"||typeof x=="boolean"?A[C]=x:ArrayBuffer.isView(x)?A[C]=x.slice():A[C]=x.clone(),!0;{const L=A[C];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return A[C]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function g(M){const T=M.uniforms;let b=0;const A=16;for(let C=0,L=T.length;C<L;C++){const U=Array.isArray(T[C])?T[C]:[T[C]];for(let z=0,q=U.length;z<q;z++){const B=U[z],W=Array.isArray(B.value)?B.value:[B.value];for(let te=0,V=W.length;te<V;te++){const re=W[te],Q=m(re),j=b%A,le=j%Q.boundary,Ee=j+le;b+=le,Ee!==0&&A-Ee<Q.storage&&(b+=A-Ee),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=Q.storage}}}const x=b%A;return x>0&&(b+=A-x),M.__size=b,M.__cache={},this}function m(M){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",M),T}function E(M){const T=M.target;T.removeEventListener("dispose",E);const b=o.indexOf(T.__bindingPointIndex);o.splice(b,1),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function D(){for(const M in s)t.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:D}}const cM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function uM(){return kn===null&&(kn=new J0(cM,16,16,is,Jn),kn.name="DFG_LUT",kn.minFilter=Jt,kn.magFilter=Jt,kn.wrapS=hi,kn.wrapT=hi,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class dM{constructor(e={}){const{canvas:n=A0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=yn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const S=p,g=new Set([Fc,Nc,Uc]),m=new Set([yn,$n,Tr,Er,Lc,Ic]),E=new Uint32Array(4),D=new Int32Array(4),M=new k;let T=null,b=null;const A=[],x=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,z=null,q=null,B=null,W=null;this._outputColorSpace=bn;let te=0,V=0,re=null,Q=-1,j=null;const le=new Pt,Ee=new Pt;let ke=null;const he=new mt(0);let Ne=0,ze=n.width,K=n.height,ae=1,Te=null,Xe=null;const Le=new Pt(0,0,ze,K),R=new Pt(0,0,ze,K);let I=!1;const G=new Bh;let oe=!1,ne=!1;const $=new Rt,pe=new k,de=new Pt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ee=!1;function be(){return re===null?ae:1}let P=i;function Re(y,F){return n.getContext(y,F)}let Me,w,_,N,H,Z,ge,Se,ie,ce,ve,Fe,Ae,ye,Ye,Ze,nt,O,we,ue,Ce,Ue,me;try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Pc}`),n.addEventListener("webglcontextlost",Et,!1),n.addEventListener("webglcontextrestored",gt,!1),n.addEventListener("webglcontextcreationerror",En,!1),P===null){const F="webgl2";if(P=Re(F,y),P===null)throw Re(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw n.removeEventListener("webglcontextlost",Et,!1),n.removeEventListener("webglcontextrestored",gt,!1),n.removeEventListener("webglcontextcreationerror",En,!1),pt("WebGLRenderer: "+y.message),y}function qe(){Me=new uS(P),Me.init(),Ce=new tM(P,Me),w=new eS(P,Me,e,Ce),_=new jb(P,Me),w.reversedDepthBuffer&&d&&_.buffers.depth.setReversed(!0),q=P.createFramebuffer(),B=P.createFramebuffer(),W=P.createFramebuffer(),N=new hS(P),H=new kb,Z=new eM(P,Me,_,H,w,Ce,N),ge=new cS(L),Se=new m_(P),Ue=new Qx(P,Se),ie=new dS(P,Se,N,Ue),ce=new mS(P,ie,Se,Ue,N),O=new pS(P,w,Z),Ye=new tS(H),ve=new Bb(L,ge,Me,w,Ue,Ye),Fe=new oM(L,H),Ae=new Vb,ye=new qb(Me),nt=new Jx(L,ge,_,ce,v,l),Ze=new Qb(L,ce,w),me=new lM(P,N,w,_),we=new jx(P,Me,N),ue=new fS(P,Me,N),N.programs=ve.programs,L.capabilities=w,L.extensions=Me,L.properties=H,L.renderLists=Ae,L.shadowMap=Ze,L.state=_,L.info=N}S!==yn&&(C=new _S(S,n.width,n.height,a,s,r));const Ge=new rM(L,P);this.xr=Ge,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const y=Me.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Me.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(ze,K,!1))},this.getSize=function(y){return y.set(ze,K)},this.setSize=function(y,F,J=!0){if(Ge.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=y,K=F,n.width=Math.floor(y*ae),n.height=Math.floor(F*ae),J===!0&&(n.style.width=y+"px",n.style.height=F+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(ze*ae,K*ae).floor()},this.setDrawingBufferSize=function(y,F,J){ze=y,K=F,ae=J,n.width=Math.floor(y*J),n.height=Math.floor(F*J),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(S===yn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(le)},this.getViewport=function(y){return y.copy(Le)},this.setViewport=function(y,F,J,X){y.isVector4?Le.set(y.x,y.y,y.z,y.w):Le.set(y,F,J,X),_.viewport(le.copy(Le).multiplyScalar(ae).round())},this.getScissor=function(y){return y.copy(R)},this.setScissor=function(y,F,J,X){y.isVector4?R.set(y.x,y.y,y.z,y.w):R.set(y,F,J,X),_.scissor(Ee.copy(R).multiplyScalar(ae).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(y){_.setScissorTest(I=y)},this.setOpaqueSort=function(y){Te=y},this.setTransparentSort=function(y){Xe=y},this.getClearColor=function(y){return y.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,J=!0){let X=0;if(y){let Y=!1;if(re!==null){const Ie=re.texture.format;Y=g.has(Ie)}if(Y){const Ie=re.texture.type,Be=m.has(Ie),De=nt.getClearColor(),He=nt.getClearAlpha(),We=De.r,it=De.g,rt=De.b;Be?(E[0]=We,E[1]=it,E[2]=rt,E[3]=He,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=We,D[1]=it,D[2]=rt,D[3]=He,P.clearBufferiv(P.COLOR,0,D))}else X|=P.COLOR_BUFFER_BIT}F&&(X|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&P.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){n.removeEventListener("webglcontextlost",Et,!1),n.removeEventListener("webglcontextrestored",gt,!1),n.removeEventListener("webglcontextcreationerror",En,!1),nt.dispose(),Ae.dispose(),ye.dispose(),H.dispose(),ge.dispose(),ce.dispose(),Ue.dispose(),me.dispose(),ve.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",Qc),Ge.removeEventListener("sessionend",jc),ki.stop()};function Et(y){y.preventDefault(),Xu("WebGLRenderer: Context Lost."),U=!0}function gt(){Xu("WebGLRenderer: Context Restored."),U=!1;const y=N.autoReset,F=Ze.enabled,J=Ze.autoUpdate,X=Ze.needsUpdate,Y=Ze.type;qe(),N.autoReset=y,Ze.enabled=F,Ze.autoUpdate=J,Ze.needsUpdate=X,Ze.type=Y}function En(y){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Nn(y){const F=y.target;F.removeEventListener("dispose",Nn),op(F)}function op(y){lp(y),H.remove(y)}function lp(y){const F=H.get(y).programs;F!==void 0&&(F.forEach(function(J){ve.releaseProgram(J)}),y.isShaderMaterial&&ve.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,J,X,Y,Ie){F===null&&(F=fe);const Be=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,De=dp(y,F,J,X,Y);_.setMaterial(X,Be);let He=J.index,We=1;if(X.wireframe===!0){if(He=ie.getWireframeAttribute(J),He===void 0)return;We=2}const it=J.drawRange,rt=J.attributes.position;let Ve=it.start*We,_t=(it.start+it.count)*We;Ie!==null&&(Ve=Math.max(Ve,Ie.start*We),_t=Math.min(_t,(Ie.start+Ie.count)*We)),He!==null?(Ve=Math.max(Ve,0),_t=Math.min(_t,He.count)):rt!=null&&(Ve=Math.max(Ve,0),_t=Math.min(_t,rt.count));const Nt=_t-Ve;if(Nt<0||Nt===1/0)return;Ue.setup(Y,X,De,J,He);let Ct,yt=we;if(He!==null&&(Ct=Se.get(He),yt=ue,yt.setIndex(Ct)),Y.isMesh)X.wireframe===!0?(_.setLineWidth(X.wireframeLinewidth*be()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(Y.isLine){let Wt=X.linewidth;Wt===void 0&&(Wt=1),_.setLineWidth(Wt*be()),Y.isLineSegments?yt.setMode(P.LINES):Y.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else Y.isPoints?yt.setMode(P.POINTS):Y.isSprite&&yt.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Wt=Y._multiDrawStarts,Oe=Y._multiDrawCounts,en=Y._multiDrawCount,ut=He?Se.get(He).bytesPerElement:1,xn=H.get(X).currentProgram.getUniforms();for(let Fn=0;Fn<en;Fn++)xn.setValue(P,"_gl_DrawID",Fn),yt.render(Wt[Fn]/ut,Oe[Fn])}else if(Y.isInstancedMesh)yt.renderInstances(Ve,Nt,Y.count);else if(J.isInstancedBufferGeometry){const Wt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Oe=Math.min(J.instanceCount,Wt);yt.renderInstances(Ve,Nt,Oe)}else yt.render(Ve,Nt)};function Jc(y,F,J,X){z!==null&&y.isNodeMaterial&&z.setObject(X,y),oe===!0&&Ye.setState(y,J,!1),y.transparent===!0&&y.side===fi&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,Fr(y,F,X),y.side=ts,y.needsUpdate=!0,Fr(y,F,X),y.side=fi):Fr(y,F,X)}this.compile=function(y,F,J=null){J===null&&(J=y),z!==null&&z.renderStart(y,F,J),b=ye.get(J),b.init(F),x.push(b),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),y!==J&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(F.layers)&&(b.pushLight(Y),Y.castShadow&&b.pushShadow(Y))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),ne=this.localClippingEnabled,oe=Ye.init(this.clippingPlanes,ne),oe===!0&&Ye.setGlobalState(this.clippingPlanes,F),z!==null&&Ze.render(b.state.shadowsArray,J,F);const X=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ie=Y.material;if(Ie)if(Array.isArray(Ie))for(let Be=0;Be<Ie.length;Be++){const De=Ie[Be];Jc(De,J,F,Y),X.add(De)}else Jc(Ie,J,F,Y),X.add(Ie)}),b=x.pop(),z!==null&&z.renderEnd(),X},this.compileAsync=function(y,F,J=null){const X=this.compile(y,F,J);return new Promise(Y=>{function Ie(){if(X.forEach(function(Be){const He=H.get(Be).currentProgram;(He===void 0||He.isReady())&&X.delete(Be)}),X.size===0){Y(y);return}setTimeout(Ie,10)}Me.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let lo=null;function cp(y){lo&&lo(y)}function Qc(){ki.stop()}function jc(){ki.start()}const ki=new Xh;ki.setAnimationLoop(cp),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(y){lo=y,Ge.setAnimationLoop(y),y===null?ki.stop():ki.start()},Ge.addEventListener("sessionstart",Qc),Ge.addEventListener("sessionend",jc),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(y,F);const J=Ge.enabled===!0&&Ge.isPresenting===!0,X=C!==null&&(re===null||J)&&C.begin(L,re);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(F),F=Ge.getCamera()),y.isScene===!0&&y.onBeforeRender(L,y,F,re),b=ye.get(y,x.length),b.init(F),b.state.textureUnits=Z.getTextureUnits(),x.push(b),$.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G.setFromProjectionMatrix($,Yn,F.reversedDepth),ne=this.localClippingEnabled,oe=Ye.init(this.clippingPlanes,ne),T=Ae.get(y,A.length),T.init(),A.push(T),Ge.enabled===!0&&Ge.isPresenting===!0){const Be=L.xr.getDepthSensingMesh();Be!==null&&co(Be,F,-1/0,L.sortObjects)}co(y,F,0,L.sortObjects),T.finish(),z!==null&&z.updateLights(b.state.lightsArray),L.sortObjects===!0&&T.sort(Te,Xe),ee=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,ee&&nt.addToRenderList(T,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Ye.beginShadows();const Y=b.state.shadowsArray;if(Ze.render(Y,y,F),oe===!0&&Ye.endShadows(),(X&&C.hasRenderPass())===!1){const Be=T.opaque,De=T.transmissive;if(b.setupLights(),F.isArrayCamera){const He=F.cameras;if(De.length>0)for(let We=0,it=He.length;We<it;We++){const rt=He[We];tu(Be,De,y,rt)}ee&&nt.render(y);for(let We=0,it=He.length;We<it;We++){const rt=He[We];eu(T,y,rt,rt.viewport)}}else De.length>0&&tu(Be,De,y,F),ee&&nt.render(y),eu(T,y,F)}re!==null&&V===0&&(Z.updateMultisampleRenderTarget(re),Z.updateRenderTargetMipmap(re)),X&&C.end(L),y.isScene===!0&&y.onAfterRender(L,y,F),Ue.resetDefaultState(),Q=-1,j=null,x.pop(),x.length>0?(b=x[x.length-1],Z.setTextureUnits(b.state.textureUnits),oe===!0&&Ye.setGlobalState(L.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?T=A[A.length-1]:T=null,z!==null&&z.renderEnd()};function co(y,F,J,X){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)J=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLightProbeGrid)b.pushLightProbeGrid(y);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||y.intersectsFrustum(G)){X&&de.setFromMatrixPosition(y.matrixWorld).applyMatrix4($);const Be=ce.update(y),De=y.material;De.visible&&T.push(y,Be,De,J,de.z,null,F)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||y.intersectsFrustum(G))){const Be=ce.update(y),De=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),de.copy(y.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),de.copy(Be.boundingSphere.center)),de.applyMatrix4(y.matrixWorld).applyMatrix4($)),Array.isArray(De)){const He=Be.groups;for(let We=0,it=He.length;We<it;We++){const rt=He[We],Ve=De[rt.materialIndex];Ve&&Ve.visible&&T.push(y,Be,Ve,J,de.z,rt,F)}}else De.visible&&T.push(y,Be,De,J,de.z,null,F)}}const Ie=y.children;for(let Be=0,De=Ie.length;Be<De;Be++)co(Ie[Be],F,J,X)}function eu(y,F,J,X){const{opaque:Y,transmissive:Ie,transparent:Be}=y;b.setupLightsView(J),oe===!0&&Ye.setGlobalState(L.clippingPlanes,J),X&&_.viewport(le.copy(X)),Y.length>0&&Nr(Y,F,J),Ie.length>0&&Nr(Ie,F,J),Be.length>0&&Nr(Be,F,J),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function tu(y,F,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[X.id]===void 0){const Ve=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[X.id]=new Ln(1,1,{generateMipmaps:!0,type:Ve?Jn:yn,minFilter:$i,samples:Math.max(4,w.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}const Ie=b.state.transmissionRenderTarget[X.id],Be=X.viewport||le;Ie.setSize(Be.z*L.transmissionResolutionScale,Be.w*L.transmissionResolutionScale);const De=L.getRenderTarget(),He=L.getActiveCubeFace(),We=L.getActiveMipmapLevel();L.setRenderTarget(Ie),L.getClearColor(he),Ne=L.getClearAlpha(),Ne<1&&L.setClearColor(16777215,.5),L.clear(),ee&&nt.render(J);const it=L.toneMapping;L.toneMapping=Kn;const rt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),b.setupLightsView(X),oe===!0&&Ye.setGlobalState(L.clippingPlanes,X),Nr(y,J,X),Z.updateMultisampleRenderTarget(Ie),Z.updateRenderTargetMipmap(Ie),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,Nt=F.length;_t<Nt;_t++){const Ct=F[_t],{object:yt,geometry:Wt,material:Oe,group:en}=Ct;if(Oe.side===fi&&yt.layers.test(X.layers)){const ut=Oe.side;Oe.side=dn,Oe.needsUpdate=!0,nu(yt,J,X,Wt,Oe,en),Oe.side=ut,Oe.needsUpdate=!0,Ve=!0}}Ve===!0&&(Z.updateMultisampleRenderTarget(Ie),Z.updateRenderTargetMipmap(Ie))}L.setRenderTarget(De,He,We),L.setClearColor(he,Ne),rt!==void 0&&(X.viewport=rt),L.toneMapping=it}function Nr(y,F,J){const X=F.isScene===!0?F.overrideMaterial:null;for(let Y=0,Ie=y.length;Y<Ie;Y++){const Be=y[Y],{object:De,geometry:He,group:We}=Be;let it=Be.material;it.allowOverride===!0&&X!==null&&(it=X),De.layers.test(J.layers)&&nu(De,F,J,He,it,We)}}function nu(y,F,J,X,Y,Ie){z!==null&&Y.isNodeMaterial&&z.setObject(y,Y),y.onBeforeRender(L,F,J,X,Y,Ie),y.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(L,F,J,X,y,Ie),Y.transparent===!0&&Y.side===fi&&Y.forceSinglePass===!1?(Y.side=dn,Y.needsUpdate=!0,L.renderBufferDirect(J,F,X,Y,y,Ie),Y.side=ts,Y.needsUpdate=!0,L.renderBufferDirect(J,F,X,Y,y,Ie),Y.side=fi):L.renderBufferDirect(J,F,X,Y,y,Ie),y.onAfterRender(L,F,J,X,Y,Ie)}function Fr(y,F,J){F.isScene!==!0&&(F=fe);const X=H.get(y),Y=b.state.lights,Ie=b.state.shadowsArray,Be=Y.state.version,De=ve.getParameters(y,Y.state,Ie,F,J,b.state.lightProbeGridArray),He=ve.getProgramCacheKey(De);let We=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,X.fog=F.fog;const it=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=ge.get(y.envMap||X.environment,it),X.envMapRotation=X.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,We===void 0&&(y.addEventListener("dispose",Nn),We=new Map,X.programs=We);let rt=We.get(He);if(rt!==void 0){if(X.currentProgram===rt&&X.lightsStateVersion===Be)return su(y,De),rt}else De.uniforms=ve.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,J,De),y.onBeforeCompile(De,L),rt=ve.acquireProgram(De,He),We.set(He,rt),X.uniforms=De.uniforms;const Ve=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ve.clippingPlanes=Ye.uniform),su(y,De),X.needsLights=hp(y),X.lightsStateVersion=Be,X.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.lightProbe.value=Y.state.probe,Ve.sunLights.value=Y.state.sun,Ve.sunLightShadows.value=Y.state.sunShadow,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ve.sunShadowCascade.value=Y.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.lightProbeGrid=b.state.lightProbeGridArray.length>0,X.currentProgram=rt,X.uniformsList=null,rt}function iu(y){if(y.uniformsList===null){const F=y.currentProgram.getUniforms();y.uniformsList=Ta.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function su(y,F){const J=H.get(y);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function up(y,F){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;M.setFromMatrixPosition(F.matrixWorld);for(let J=0,X=y.length;J<X;J++){const Y=y[J];if(Y.texture!==null&&Y.boundingBox.containsPoint(M))return Y}return null}function dp(y,F,J,X,Y){F.isScene!==!0&&(F=fe),Z.resetTextureUnits();const Ie=F.fog,Be=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?F.environment:null,De=re===null?L.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:lt.workingColorSpace,He=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=ge.get(X.envMap||Be,He),it=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,rt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ve=!!J.morphAttributes.position,_t=!!J.morphAttributes.normal,Nt=!!J.morphAttributes.color;let Ct=Kn;X.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=L.toneMapping);const yt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Wt=yt!==void 0?yt.length:0,Oe=H.get(X),en=b.state.lights;if(oe===!0&&(ne===!0||y!==j)){const At=y===j&&X.id===Q;Ye.setState(X,y,At)}let ut=!1;X.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==en.state.version||Oe.outputColorSpace!==De||Y.isBatchedMesh&&Oe.batching===!1||!Y.isBatchedMesh&&Oe.batching===!0||Y.isBatchedMesh&&Oe.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Oe.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Oe.instancing===!1||!Y.isInstancedMesh&&Oe.instancing===!0||Y.isSkinnedMesh&&Oe.skinning===!1||!Y.isSkinnedMesh&&Oe.skinning===!0||Y.isInstancedMesh&&Oe.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Oe.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Oe.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Oe.instancingMorph===!1&&Y.morphTexture!==null||Oe.envMap!==We||X.fog===!0&&Oe.fog!==Ie||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Ye.numPlanes||Oe.numIntersection!==Ye.numIntersection)||Oe.vertexAlphas!==it||Oe.vertexTangents!==rt||Oe.morphTargets!==Ve||Oe.morphNormals!==_t||Oe.morphColors!==Nt||Oe.toneMapping!==Ct||Oe.morphTargetsCount!==Wt||!!Oe.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ut=!0):(ut=!0,Oe.__version=X.version);let xn=Oe.currentProgram;ut===!0&&(xn=Fr(X,F,Y),z&&X.isNodeMaterial&&z.onUpdateProgram(X,xn,Oe));let Fn=!1,Ti=!1,as=!1;const bt=xn.getUniforms(),It=Oe.uniforms;if(_.useProgram(xn.program)&&(Fn=!0,Ti=!0,as=!0),X.id!==Q&&(Q=X.id,Ti=!0),Oe.needsLights){const At=up(b.state.lightProbeGridArray,Y);Oe.lightProbeGrid!==At&&(Oe.lightProbeGrid=At,Ti=!0)}if(Fn||j!==y){_.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),bt.setValue(P,"projectionMatrix",y.projectionMatrix),bt.setValue(P,"viewMatrix",y.matrixWorldInverse);const Ai=bt.map.cameraPosition;Ai!==void 0&&Ai.setValue(P,pe.setFromMatrixPosition(y.matrixWorld)),w.logarithmicDepthBuffer&&bt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&bt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,Ti=!0,as=!0)}if(Oe.needsLights&&(en.state.sunShadowMap.length>0&&bt.setValue(P,"sunShadowMap",en.state.sunShadowMap,Z),en.state.directionalShadowMap.length>0&&bt.setValue(P,"directionalShadowMap",en.state.directionalShadowMap,Z),en.state.spotShadowMap.length>0&&bt.setValue(P,"spotShadowMap",en.state.spotShadowMap,Z),en.state.pointShadowMap.length>0&&bt.setValue(P,"pointShadowMap",en.state.pointShadowMap,Z)),Y.isSkinnedMesh){bt.setOptional(P,Y,"bindMatrix"),bt.setOptional(P,Y,"bindMatrixInverse");const At=Y.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),bt.setValue(P,"boneTexture",At.boneTexture,Z))}Y.isBatchedMesh&&(bt.setOptional(P,Y,"batchingTexture"),bt.setValue(P,"batchingTexture",Y._matricesTexture,Z),bt.setOptional(P,Y,"batchingIdTexture"),bt.setValue(P,"batchingIdTexture",Y._indirectTexture,Z),bt.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&bt.setValue(P,"batchingColorTexture",Y._colorsTexture,Z));const Ei=J.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&O.update(Y,J,xn),(Ti||Oe.receiveShadow!==Y.receiveShadow)&&(Oe.receiveShadow=Y.receiveShadow,bt.setValue(P,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&F.environment!==null&&(It.envMapIntensity.value=F.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=uM()),Ti){if(bt.setValue(P,"toneMappingExposure",L.toneMappingExposure),Oe.needsLights&&fp(It,as),Ie&&X.fog===!0&&Fe.refreshFogUniforms(It,Ie),Fe.refreshMaterialUniforms(It,X,ae,K,b.state.transmissionRenderTarget[y.id]),Oe.needsLights&&Oe.lightProbeGrid){const At=Oe.lightProbeGrid;It.probesSH.value=At.texture,It.probesMin.value.copy(At.boundingBox.min),It.probesMax.value.copy(At.boundingBox.max),It.probesResolution.value.copy(At.resolution)}Ta.upload(P,iu(Oe),It,Z)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ta.upload(P,iu(Oe),It,Z),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&bt.setValue(P,"center",Y.center),bt.setValue(P,"modelViewMatrix",Y.modelViewMatrix),bt.setValue(P,"normalMatrix",Y.normalMatrix),bt.setValue(P,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const At=X.uniformsGroups;for(let Ai=0,os=At.length;Ai<os;Ai++){const au=At[Ai];me.update(au,xn),me.bind(au,xn)}}return xn}function fp(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function hp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(y,F,J){const X=H.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),H.get(y.texture).__webglTexture=F,H.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){const J=H.get(y);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,J=0){re=y,te=F,V=J;let X=null,Y=!1,Ie=!1;if(y){const De=H.get(y);if(De.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(P.FRAMEBUFFER,De.__webglFramebuffer),le.copy(y.viewport),Ee.copy(y.scissor),ke=y.scissorTest,_.viewport(le),_.scissor(Ee),_.setScissorTest(ke),Q=-1;return}else if(De.__webglFramebuffer===void 0)Z.setupRenderTarget(y);else if(De.__hasExternalTextures)Z.rebindTextures(y,H.get(y.texture).__webglTexture,H.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const it=y.depthTexture;if(De.__boundDepthTexture!==it){if(it!==null&&H.has(it)&&(y.width!==it.image.width||y.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(y)}}const He=y.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ie=!0);const We=H.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(We[F])?X=We[F][J]:X=We[F],Y=!0):y.samples>0&&Z.useMultisampledRTT(y)===!1?X=H.get(y).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[J]:X=We,le.copy(y.viewport),Ee.copy(y.scissor),ke=y.scissorTest}else le.copy(Le).multiplyScalar(ae).floor(),Ee.copy(R).multiplyScalar(ae).floor(),ke=I;if(J!==0&&(X=q),_.bindFramebuffer(P.FRAMEBUFFER,X)&&_.drawBuffers(y,X),_.viewport(le),_.scissor(Ee),_.setScissorTest(ke),Y){const De=H.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,De.__webglTexture,J)}else if(Ie){const De=F;for(let He=0;He<y.textures.length;He++){const We=H.get(y.textures[He]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+He,We.__webglTexture,J,De)}}else if(y!==null&&J!==0){const De=H.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,J)}Q=-1};function ru(y){const F=H.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=w.textureFormatReadable(y.format),F.__typeReadable=w.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,J,X,Y,Ie,Be,De=0){if(!(y&&y.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He){_.bindFramebuffer(P.FRAMEBUFFER,He);try{const We=y.textures[De],it=We.format,rt=We.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+De);const Ve=ru(We);if(Ve.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-X&&J>=0&&J<=y.height-Y&&P.readPixels(F,J,X,Y,Ce.convert(it),Ce.convert(rt),Ie)}finally{const We=re!==null?H.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(y,F,J,X,Y,Ie,Be,De=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=H.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Be!==void 0&&(He=He[Be]),He)if(F>=0&&F<=y.width-X&&J>=0&&J<=y.height-Y){_.bindFramebuffer(P.FRAMEBUFFER,He);const We=y.textures[De],it=We.format,rt=We.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+De);const Ve=ru(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.bufferData(P.PIXEL_PACK_BUFFER,Ie.byteLength,P.STREAM_READ),P.readPixels(F,J,X,Y,Ce.convert(it),Ce.convert(rt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Nt=re!==null?H.get(re).__webglFramebuffer:null;_.bindFramebuffer(P.FRAMEBUFFER,Nt);const Ct=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await w0(P,Ct,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,_t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ie),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(_t),P.deleteSync(Ct),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,J=0){const X=Math.pow(2,-J),Y=Math.floor(y.image.width*X),Ie=Math.floor(y.image.height*X),Be=F!==null?F.x:0,De=F!==null?F.y:0;Z.setTexture2D(y,0),P.copyTexSubImage2D(P.TEXTURE_2D,J,0,0,Be,De,Y,Ie),_.unbindTexture()},this.copyTextureToTexture=function(y,F,J=null,X=null,Y=0,Ie=0){let Be,De,He,We,it,rt,Ve,_t,Nt;const Ct=y.isCompressedTexture?y.mipmaps[Ie]:y.image;if(J!==null)Be=J.max.x-J.min.x,De=J.max.y-J.min.y,He=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,it=J.min.y,rt=J.isBox3?J.min.z:0;else{const It=Math.pow(2,-Y);Be=Math.floor(Ct.width*It),De=Math.floor(Ct.height*It),y.isDataArrayTexture?He=Ct.depth:y.isData3DTexture?He=Math.floor(Ct.depth*It):He=1,We=0,it=0,rt=0}X!==null?(Ve=X.x,_t=X.y,Nt=X.z):(Ve=0,_t=0,Nt=0);const yt=Ce.convert(F.format),Wt=Ce.convert(F.type);let Oe;F.isData3DTexture?(Z.setTexture3D(F,0),Oe=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),Oe=P.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),Oe=P.TEXTURE_2D),_.activeTexture(P.TEXTURE0),_.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),_.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const en=_.getParameter(P.UNPACK_ROW_LENGTH),ut=_.getParameter(P.UNPACK_IMAGE_HEIGHT),xn=_.getParameter(P.UNPACK_SKIP_PIXELS),Fn=_.getParameter(P.UNPACK_SKIP_ROWS),Ti=_.getParameter(P.UNPACK_SKIP_IMAGES);_.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),_.pixelStorei(P.UNPACK_SKIP_PIXELS,We),_.pixelStorei(P.UNPACK_SKIP_ROWS,it),_.pixelStorei(P.UNPACK_SKIP_IMAGES,rt);const as=y.isDataArrayTexture||y.isData3DTexture,bt=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){const It=H.get(y),Ei=H.get(F),At=H.get(It.__renderTarget),Ai=H.get(Ei.__renderTarget);_.bindFramebuffer(P.READ_FRAMEBUFFER,At.__webglFramebuffer),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ai.__webglFramebuffer);for(let os=0;os<He;os++)as&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(y).__webglTexture,Y,rt+os),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,H.get(F).__webglTexture,Ie,Nt+os)),P.blitFramebuffer(We,it,Be,De,Ve,_t,Be,De,P.DEPTH_BUFFER_BIT,P.NEAREST);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||H.has(y)){const It=H.get(y),Ei=H.get(F);_.bindFramebuffer(P.READ_FRAMEBUFFER,B),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let At=0;At<He;At++)as?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,It.__webglTexture,Y,rt+At):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,It.__webglTexture,Y),bt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ei.__webglTexture,Ie,Nt+At):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ei.__webglTexture,Ie),Y!==0?P.blitFramebuffer(We,it,Be,De,Ve,_t,Be,De,P.COLOR_BUFFER_BIT,P.NEAREST):bt?P.copyTexSubImage3D(Oe,Ie,Ve,_t,Nt+At,We,it,Be,De):P.copyTexSubImage2D(Oe,Ie,Ve,_t,We,it,Be,De);_.bindFramebuffer(P.READ_FRAMEBUFFER,null),_.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else bt?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Oe,Ie,Ve,_t,Nt,Be,De,He,yt,Wt,Ct.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Oe,Ie,Ve,_t,Nt,Be,De,He,yt,Ct.data):P.texSubImage3D(Oe,Ie,Ve,_t,Nt,Be,De,He,yt,Wt,Ct):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ie,Ve,_t,Be,De,yt,Wt,Ct.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ie,Ve,_t,Ct.width,Ct.height,yt,Ct.data):P.texSubImage2D(P.TEXTURE_2D,Ie,Ve,_t,Be,De,yt,Wt,Ct);_.pixelStorei(P.UNPACK_ROW_LENGTH,en),_.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ut),_.pixelStorei(P.UNPACK_SKIP_PIXELS,xn),_.pixelStorei(P.UNPACK_SKIP_ROWS,Fn),_.pixelStorei(P.UNPACK_SKIP_IMAGES,Ti),Ie===0&&F.generateMipmaps&&P.generateMipmap(Oe),_.unbindTexture()},this.initRenderTarget=function(y){H.get(y).__webglFramebuffer===void 0&&Z.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Z.setTextureCube(y,0):y.isData3DTexture?Z.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Z.setTexture2DArray(y,0):Z.setTexture2D(y,0),_.unbindTexture()},this.resetState=function(){te=0,V=0,re=null,_.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),n.unpackColorSpace=lt._getUnpackColorSpace()}}function Ea(){const t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function fM(t,e={},n=Ea()){if(t.completed)return{label:"Realizado",tone:"ok"};const i=e[t.type==="landings"?"landings":t.basis];if(t.type!=="calendar"&&(i===""||i==null))return{label:"Sin lectura actual",tone:"muted"};const s=t.type==="calendar"?(Date.parse(t.due)-Date.parse(n))/864e5:Number(t.due)-Number(i);return Number.isFinite(s)?s<=0?{label:"Vencido",tone:"danger"}:s<=Number(t.warning??10)?{label:"Próximo",tone:"warn"}:{label:"OK",tone:"ok"}:{label:"Sin datos",tone:"muted"}}function hM(t,e,n){const i={...t,lastService:e};if(Number(t.interval)>0){if(t.type==="calendar"){const s=new Date(`${e}T00:00:00Z`);s.setUTCDate(s.getUTCDate()+Number(t.interval)),i.due=s.toISOString().slice(0,10)}else i.due=Number(n)+Number(t.interval);i.completed=!1}else i.completed=!0;return i}const jh=(t,e)=>{const n=t.__vccOpts||t;for(const[i,s]of e)n[i]=s;return n},pM={id:"mantenimiento",class:"panel maintenance-view"},mM={class:"maintenance-heading"},gM=["disabled"],_M={key:0},vM={key:1},xM={key:2},SM={key:3},bM={class:"maintenance-filter"},MM=["value"],yM=["disabled"],TM=["disabled"],EM=["disabled"],AM=["disabled"],wM={key:1,class:"panel-sub"},CM={role:"status",class:"panel-sub"},RM=["disabled"],PM={class:"maintenance-fields"},DM=["disabled"],LM=["value"],IM={key:0},UM=["type","step"],NM=["min","step"],FM=["step"],OM=["max"],BM={class:"maintenance-actions"},kM={class:"maintenance-fields"},HM=["max"],VM={key:0},zM=["step"],GM={class:"maintenance-actions"},WM=["disabled"],XM={class:"maintenance-table-wrap"},YM={class:"maintenance-table"},qM=["onClick"],KM={key:0},ZM={class:"maintenance-actions"},$M=["disabled","onClick"],JM=["disabled","onClick"],QM=["disabled","onClick"],jM={key:0},ey={__name:"MaintenanceView",props:{aircrafts:{type:Array,required:!0},selectedId:String,canEdit:Boolean,cloudStatus:{type:String,default:"Conectando"},cloudError:Boolean,cloudErrorMessage:String},emits:["save"],setup(t,{emit:e}){const n=t,i=e,s=zs(""),r=zs(null),o=zs(null),a=zs(""),l=zs({}),c={calendar:"Calendario",hours:"Horas",landings:"Aterrizajes"},u=_l(()=>n.aircrafts.find(T=>T.id===s.value));_a(()=>{var T;return(T=u.value)==null?void 0:T.maintenanceCounters},T=>{l.value={engine:"",flight:"",landings:"",...T}},{immediate:!0,deep:!0});const h=_l(()=>n.aircrafts.filter(T=>!s.value||T.id===s.value).flatMap(T=>(T.maintenance||[]).map(b=>({aircraft:T,item:b})))),d=T=>T.type==="calendar"?"fecha":T.type==="landings"?"aterrizajes":"h",p=T=>fM(T.item,T.aircraft.maintenanceCounters);function v(T,b,A=T.maintenanceCounters||{}){n.canEdit&&(i("save",{aircraftId:T.id,items:b,counters:{...A}}),a.value="Cambios registrados. Consulta el estado de Firebase en esta pestaña.")}function S(T){var b;o.value=null,r.value=T?{...T.item,aircraftId:T.aircraft.id}:{aircraftId:s.value||n.selectedId||((b=n.aircrafts[0])==null?void 0:b.id),name:"",type:"calendar",component:"",basis:"engine",due:"",interval:"",warning:10,lastService:""}}function g(){if(!n.canEdit||!r.value.name.trim())return;const{aircraftId:T,...b}=r.value,A=n.aircrafts.find(L=>L.id===T);if(!A)return;const x=[...A.maintenance||[]],C=x.findIndex(L=>L.id===b.id);b.id||(b.id=crypto.randomUUID()),b.completed=!1,C<0?x.push(b):x[C]=b,v(A,x),r.value=null}function m(){v(u.value,u.value.maintenance||[],l.value)}function E(T){var b,A;!n.canEdit||!window.confirm(`¿Eliminar el mantenimiento «${T.item.name}» de ${T.aircraft.code}?`)||(v(T.aircraft,T.aircraft.maintenance.filter(x=>x.id!==T.item.id)),((b=r.value)==null?void 0:b.id)===T.item.id&&(r.value=null),((A=o.value)==null?void 0:A.item.id)===T.item.id&&(o.value=null))}function D(T){var b;r.value=null,o.value={...T,date:Ea(),reading:((b=T.aircraft.maintenanceCounters)==null?void 0:b[T.item.type==="landings"?"landings":T.item.basis])??""}}function M(){var L;if(!n.canEdit)return;const{aircraft:T,item:b,date:A,reading:x}=o.value,C=n.aircrafts.find(U=>U.id===T.id);if(!((L=C==null?void 0:C.maintenance)!=null&&L.some(U=>U.id===b.id))){o.value=null;return}v(C,C.maintenance.map(U=>U.id===b.id?hM(U,A,x):U)),o.value=null}return(T,b)=>(_e(),xe("section",pM,[f("div",mM,[b[19]||(b[19]=f("div",null,[f("h2",null,"Mantenimiento"),f("p",{class:"panel-sub"},"Programa inspecciones y controla los vencimientos de tus aeronaves.")],-1)),f("button",{class:"table-btn",disabled:!t.canEdit||!t.aircrafts.length,onClick:b[0]||(b[0]=A=>S())},"+ Añadir mantenimiento",8,gM)]),f("div",{class:ft(["maintenance-sync",{"has-error":t.cloudError}]),role:"status","aria-live":"polite"},[f("strong",null,"Firebase · "+se(t.cloudStatus),1),t.cloudError?(_e(),xe("span",_M,"No se pudo confirmar la sincronización. "+se(t.cloudErrorMessage),1)):t.cloudStatus==="Guardando"?(_e(),xe("span",vM,"Guardando los cambios en Firebase…")):t.cloudStatus==="Guardado"||t.cloudStatus==="Sincronizado"?(_e(),xe("span",xM,"Datos sincronizados con Firebase.")):(_e(),xe("span",SM,"El estado de conexión se actualiza automáticamente."))],2),f("label",bM,[b[21]||(b[21]=Ke("Aeronave ",-1)),$e(f("select",{"onUpdate:modelValue":b[1]||(b[1]=A=>s.value=A)},[b[20]||(b[20]=f("option",{value:""},"Todas las aeronaves",-1)),(_e(!0),xe(at,null,Ut(t.aircrafts,A=>(_e(),xe("option",{key:A.id,value:A.id},se(A.code)+" — "+se(A.name),9,MM))),128))],512),[[nr,s.value]])]),u.value?(_e(),xe("form",{key:0,class:"maintenance-counters",onSubmit:dt(m,["prevent"])},[f("label",null,[b[22]||(b[22]=Ke("Horas de motor actuales",-1)),$e(f("input",{"onUpdate:modelValue":b[2]||(b[2]=A=>l.value.engine=A),type:"number",min:"0",step:"0.1",disabled:!t.canEdit},null,8,yM),[[je,l.value.engine,void 0,{number:!0}]])]),f("label",null,[b[23]||(b[23]=Ke("Horas de vuelo actuales",-1)),$e(f("input",{"onUpdate:modelValue":b[3]||(b[3]=A=>l.value.flight=A),type:"number",min:"0",step:"0.1",disabled:!t.canEdit},null,8,TM),[[je,l.value.flight,void 0,{number:!0}]])]),f("label",null,[b[24]||(b[24]=Ke("Aterrizajes actuales",-1)),$e(f("input",{"onUpdate:modelValue":b[4]||(b[4]=A=>l.value.landings=A),type:"number",min:"0",step:"1",disabled:!t.canEdit},null,8,EM),[[je,l.value.landings,void 0,{number:!0}]])]),f("button",{class:"table-btn",disabled:!t.canEdit},"Guardar lecturas",8,AM)],32)):ht("",!0),t.canEdit?ht("",!0):(_e(),xe("p",wM,"Solo lectura. Los editores pueden gestionar mantenimientos.")),f("p",CM,se(a.value),1),r.value?(_e(),xe("form",{key:2,class:"maintenance-form",onSubmit:dt(g,["prevent"])},[f("h3",null,se(r.value.id?"Editar mantenimiento":"Nuevo mantenimiento"),1),f("fieldset",{disabled:!t.canEdit},[f("div",PM,[f("label",null,[b[25]||(b[25]=Ke("Aeronave *",-1)),$e(f("select",{"onUpdate:modelValue":b[5]||(b[5]=A=>r.value.aircraftId=A),required:"",disabled:!!r.value.id},[(_e(!0),xe(at,null,Ut(t.aircrafts,A=>(_e(),xe("option",{key:A.id,value:A.id},se(A.code),9,LM))),128))],8,DM),[[nr,r.value.aircraftId]])]),f("label",null,[b[26]||(b[26]=Ke("Nombre *",-1)),$e(f("input",{"onUpdate:modelValue":b[6]||(b[6]=A=>r.value.name=A),required:"",maxlength:"160",placeholder:"Ej. Cambio de aceite y filtro de 50 h"},null,512),[[je,r.value.name,void 0,{trim:!0}]])]),f("label",null,[b[28]||(b[28]=Ke("Tipo *",-1)),$e(f("select",{"onUpdate:modelValue":b[7]||(b[7]=A=>r.value.type=A),onChange:b[8]||(b[8]=A=>{r.value.due="",r.value.interval="",r.value.warning=10})},[...b[27]||(b[27]=[f("option",{value:"calendar"},"Calendario (por fecha)",-1),f("option",{value:"hours"},"Horas",-1),f("option",{value:"landings"},"Aterrizajes",-1)])],544),[[nr,r.value.type]])]),f("label",null,[b[29]||(b[29]=Ke("Componente (opcional)",-1)),$e(f("input",{"onUpdate:modelValue":b[9]||(b[9]=A=>r.value.component=A),maxlength:"120",list:"maintenance-components",placeholder:"Célula / general"},null,512),[[je,r.value.component,void 0,{trim:!0}]]),b[30]||(b[30]=f("datalist",{id:"maintenance-components"},[f("option",null,"Célula / general"),f("option",null,"Motor izquierdo"),f("option",null,"Motor derecho"),f("option",null,"Hélice izquierda"),f("option",null,"Hélice derecha")],-1))]),r.value.type==="hours"?(_e(),xe("label",IM,[b[32]||(b[32]=Ke("Medido respecto a",-1)),$e(f("select",{"onUpdate:modelValue":b[10]||(b[10]=A=>r.value.basis=A)},[...b[31]||(b[31]=[f("option",{value:"engine"},"Horas de motor",-1),f("option",{value:"flight"},"Horas de vuelo",-1)])],512),[[nr,r.value.basis]])])):ht("",!0),f("label",null,[Ke("Vencimiento ("+se(d(r.value))+") *",1),$e(f("input",{"onUpdate:modelValue":b[11]||(b[11]=A=>r.value.due=A),required:"",type:r.value.type==="calendar"?"date":"number",min:"0",step:r.value.type==="landings"?1:.1},null,8,UM),[[hh,r.value.due]])]),f("label",null,[Ke("Repetir cada ("+se(r.value.type==="calendar"?"días":d(r.value))+", opcional)",1),$e(f("input",{"onUpdate:modelValue":b[12]||(b[12]=A=>r.value.interval=A),type:"number",min:r.value.type==="hours"?.1:1,step:r.value.type==="hours"?.1:1},null,8,NM),[[je,r.value.interval,void 0,{number:!0}]])]),f("label",null,[Ke("Avisar antes ("+se(r.value.type==="calendar"?"días":d(r.value))+")",1),$e(f("input",{"onUpdate:modelValue":b[13]||(b[13]=A=>r.value.warning=A),required:"",type:"number",min:"0",step:r.value.type==="hours"?.1:1},null,8,FM),[[je,r.value.warning,void 0,{number:!0}]])]),f("label",null,[b[33]||(b[33]=Ke("Último servicio",-1)),$e(f("input",{"onUpdate:modelValue":b[14]||(b[14]=A=>r.value.lastService=A),type:"date",max:fl(Ea)()},null,8,OM),[[je,r.value.lastService]])])]),f("div",BM,[b[34]||(b[34]=f("button",{class:"table-btn",type:"submit"},"Guardar mantenimiento",-1)),f("button",{class:"table-btn",type:"button",onClick:b[15]||(b[15]=A=>r.value=null)},"Cancelar")])],8,RM)],32)):ht("",!0),o.value?(_e(),xe("form",{key:3,class:"maintenance-form",onSubmit:dt(M,["prevent"])},[f("h3",null,"Registrar servicio: "+se(o.value.item.name),1),f("div",kM,[f("label",null,[b[35]||(b[35]=Ke("Fecha del servicio *",-1)),$e(f("input",{"onUpdate:modelValue":b[16]||(b[16]=A=>o.value.date=A),type:"date",required:"",max:fl(Ea)()},null,8,HM),[[je,o.value.date]])]),o.value.item.type!=="calendar"?(_e(),xe("label",VM,[Ke("Lectura al realizar el servicio ("+se(d(o.value.item))+") *",1),$e(f("input",{"onUpdate:modelValue":b[17]||(b[17]=A=>o.value.reading=A),type:"number",min:"0",step:o.value.item.type==="landings"?1:.1,required:""},null,8,zM),[[je,o.value.reading,void 0,{number:!0}]])])):ht("",!0)]),b[36]||(b[36]=f("p",{class:"panel-sub"},"Si hay un intervalo, el próximo vencimiento se calcula desde este servicio.",-1)),f("div",GM,[f("button",{class:"table-btn",disabled:!t.canEdit},"Confirmar servicio",8,WM),f("button",{type:"button",class:"table-btn",onClick:b[18]||(b[18]=A=>o.value=null)},"Cancelar")])],32)):ht("",!0),f("div",XM,[f("table",YM,[b[38]||(b[38]=f("thead",null,[f("tr",null,[f("th",null,"Aeronave"),f("th",null,"Ítem / componente"),f("th",null,"Tipo"),f("th",null,"Vencimiento"),f("th",null,"Intervalo"),f("th",null,"Último servicio"),f("th",null,"Estado"),f("th",null,"Acciones")])],-1)),f("tbody",null,[(_e(!0),xe(at,null,Ut(h.value,A=>(_e(),xe("tr",{key:`${A.aircraft.id}-${A.item.id}`},[f("td",null,[f("button",{class:"table-btn",onClick:x=>s.value=A.aircraft.id},se(A.aircraft.code),9,qM)]),f("td",null,[f("strong",null,se(A.item.name),1),f("small",null,se(A.item.component||"Célula / general"),1)]),f("td",null,[Ke(se(c[A.item.type]),1),A.item.type==="hours"?(_e(),xe("small",KM,se(A.item.basis==="flight"?"Horas de vuelo":"Horas de motor"),1)):ht("",!0)]),f("td",null,se(A.item.due)+" "+se(A.item.type==="calendar"?"":d(A.item)),1),f("td",null,se(A.item.interval?`${A.item.interval} ${A.item.type==="calendar"?"días":d(A.item)}`:"Sin repetición"),1),f("td",null,se(A.item.lastService||"—"),1),f("td",null,[f("span",{class:ft(["maintenance-status",p(A).tone])},se(p(A).label),3)]),f("td",null,[f("div",ZM,[f("button",{class:"table-btn",disabled:!t.canEdit||A.item.completed,onClick:x=>D(A)},"Realizado",8,$M),f("button",{class:"table-btn",disabled:!t.canEdit,onClick:x=>S(A)},"Editar",8,JM),f("button",{class:"table-btn",disabled:!t.canEdit,onClick:x=>E(A)},"Eliminar",8,QM)])])]))),128)),h.value.length?ht("",!0):(_e(),xe("tr",jM,[...b[37]||(b[37]=[f("td",{colspan:"8",class:"maintenance-empty"},"No hay mantenimientos registrados. Añade el primero para programar su seguimiento.",-1)])]))])])])]))}},ty=jh(ey,[["__scopeId","data-v-b77ade6a"]]);function Vd(t=globalThis.localStorage){try{const e=t&&t.getItem?t.getItem("sr_aero_fleet_v1"):null;if(!e)return!1;const n=JSON.parse(e);return!!(n&&Array.isArray(n.aircrafts)&&n.aircrafts.length>0)}catch{return!1}}const ny="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='12'%20r='9'/%3e%3cpath%20d='M12%208v8M8%2012h8'/%3e%3c/svg%3e",iy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%206%20A2%202%200%200%201%205%204%20H9%20L11%206%20H19%20A2%202%200%200%201%2021%208%20V10'%3e%3c/path%3e%3cpath%20d='M3%2010%20H21%20A1.5%201.5%200%200%201%2022.4%2012%20L19.5%2019%20A2%202%200%200%201%2017.7%2020%20H5%20A2%202%200%200%201%203%2018%20Z'%3e%3c/path%3e%3c/svg%3e",zd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%202%20C11.3%202%2011%203.2%2011%204%20V9%20L3%2013%20V15%20L11%2013%20V18%20L8%2020%20V22%20L12%2021%20L16%2022%20V20%20L13%2018%20V13%20L21%2015%20V13%20L13%209%20V4%20C13%203.2%2012.7%202%2012%202Z'%3e%3c/path%3e%3c/svg%3e",Gd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M10.3%203.6%201.8%2018a2%202%200%200%200%201.7%203h17a2%202%200%200%200%201.7-3L13.7%203.6a2%202%200%200%200-3.4%200Z'/%3e%3cpath%20d='M12%209v4m0%204h.01'/%3e%3c/svg%3e",Wd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='5'%20width='18'%20height='16'%20rx='2'/%3e%3cpath%20d='M16%203v4M8%203v4M3%2010h18M8%2014h.01M12%2014h.01M16%2014h.01M8%2018h.01M12%2018h.01'/%3e%3c/svg%3e",sy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='m15%2018-6-6%206-6'/%3e%3c/svg%3e",Xd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M14.7%206.3a4%204%200%200%200-5-5L7%204l3%203-3%203-3-3-2.7%202.7a4%204%200%200%200%205%205L14%2022l3-3-7.7-7.7'/%3e%3c/svg%3e",Yd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='3'%20width='7'%20height='9'%20rx='1'/%3e%3crect%20x='14'%20y='3'%20width='7'%20height='5'%20rx='1'/%3e%3crect%20x='14'%20y='12'%20width='7'%20height='9'%20rx='1'/%3e%3crect%20x='3'%20y='16'%20width='7'%20height='5'%20rx='1'/%3e%3c/svg%3e",qd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cellipse%20cx='12'%20cy='5'%20rx='9'%20ry='3'/%3e%3cpath%20d='M3%205v7c0%201.7%204%203%209%203s9-1.3%209-3V5M3%2012v7c0%201.7%204%203%209%203s9-1.3%209-3v-7'/%3e%3c/svg%3e",ry="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%2399b4d7'%20stroke-width='1.8'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%205v16M3%203h5a4%204%200%200%201%204%202%204%204%200%200%201%204-2h5v16h-5a4%204%200%200%200-4%202%204%204%200%200%200-4-2H3z'/%3e%3c/svg%3e",Kd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%206h18M8%206V4h8v2m3%200-1%2015H6L5%206M10%2011v6m4-6v6'/%3e%3c/svg%3e",ay="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%203v12m-5-5%205%205%205-5M5%2021h14'/%3e%3c/svg%3e",oy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%2020h9M16.5%203.5a2.1%202.1%200%200%201%203%203L8%2018l-4%201%201-4Z'/%3e%3c/svg%3e",ly="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='m9%2018%206-6-6-6'/%3e%3c/svg%3e",Zd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%2012a9%209%200%201%200%203-6.7L3%208'/%3e%3cpath%20d='M3%203v5h5M12%207v5l3%202'/%3e%3c/svg%3e",cy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M2%2012s3.5-7%2010-7%2010%207%2010%207-3.5%207-10%207-10-7-10-7z'/%3e%3ccircle%20cx='12'%20cy='12'%20r='3'/%3e%3c/svg%3e",uy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M15%203h4a2%202%200%200%201%202%202v14a2%202%200%200%201-2%202h-4M10%2017l5-5-5-5M15%2012H3'/%3e%3c/svg%3e",dy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M4%206h16'/%3e%3cpath%20d='M4%2012h16'/%3e%3cpath%20d='M4%2018h16'/%3e%3c/svg%3e",$d="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M12%203%204%206v6c0%205%203%208%208%2010%205-2%208-5%208-10V6z'/%3e%3cpath%20d='m8%2012%203%203%205-6'/%3e%3c/svg%3e",fy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M3%2012a9%209%200%201%200%203-6.7'/%3e%3cpath%20d='M3%204v6h6'/%3e%3cpath%20d='M12%208v5l3%202'/%3e%3c/svg%3e",hy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M19%2021H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2h11l5%205v11a2%202%200%200%201-2%202Z'/%3e%3cpath%20d='M17%2021v-8H7v8M7%203v5h8'/%3e%3c/svg%3e",Jd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='11'%20cy='11'%20r='7'/%3e%3cpath%20d='m20%2020-4-4'/%3e%3c/svg%3e",py="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='13'%20r='8'/%3e%3cpath%20d='M12%209v4l3%202M9%202h6'/%3e%3c/svg%3e",my="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M9%2021H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2h4M16%2017l5-5-5-5M21%2012H9'/%3e%3c/svg%3e",gy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M17%2018a5%205%200%200%200%200-10%207%207%200%200%200-13%203%204%204%200%200%200%201%208h5'/%3e%3cpath%20d='m8%2016%203%203-3%203m8-12-3-3%203-3'/%3e%3c/svg%3e",_y="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3ccircle%20cx='12'%20cy='8'%20r='4'/%3e%3cpath%20d='M4%2021a8%208%200%200%201%2016%200'/%3e%3c/svg%3e",vy="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='%230b5f8a'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3crect%20x='3'%20y='5'%20width='18'%20height='16'%20rx='2'/%3e%3cpath%20d='M16%203v4M8%203v4M3%2010h18M12%2014v3m0%201h.01'/%3e%3c/svg%3e",rr="sr_aero_fleet_v1",ep="sr_aero_fleet_meta_v1",xy="dashboards",Sy="main",tp=20,by=30,np=by*864e5,Kt=new Date;Kt.setHours(0,0,0,0);const ip="calidad@divmaaer.com",My=[ip,"marlonchca3@gmail.com","gato0247@gmail.com","tatianamhl250197@gmail.com"],sp={apiKey:"AIzaSyDRAZZ4VafNNIi3G9_USyARksFqgKYE5Fo",authDomain:"calidadddddd.firebaseapp.com",projectId:"calidadddddd",storageBucket:"calidadddddd.firebasestorage.app",messagingSenderId:"532433890487",appId:"1:532433890487:web:d7011a757f953c03363132",measurementId:"G-60JGPFZ5TL"},rp=[{component:"Mi-17 MTV-1",series:"96019",workshop:"Helicentro",overhaul:"20/03/2020",assigned:"2,000 h",consumed:"860 h",remaining:"1,140 h",due:"20/03/2028"},{component:"Motor 1 TV3-117BM",series:"7087882200433",workshop:"URAL",overhaul:"12/04/2016",assigned:"1,500 h",consumed:"828.5 h",remaining:"671.5 h",due:"12/04/2026"},{component:"Motor 2 TV3-117BM",series:"7087884000357",workshop:"BORYSFEN",overhaul:"21/04/2016",assigned:"1,500 h",consumed:"828.5 h",remaining:"671.5 h",due:"21/04/2026"},{component:"AI-9B",series:"7080924200355",workshop:"OOO ARP Motor",overhaul:"16/07/2020",assigned:"600 arr",consumed:"694 arr",remaining:"-94 arr",due:"16/07/2028"},{component:"VR-14",series:"L0701003MP2",workshop:"AO REDUCTOR PM",overhaul:"19/09/2017",assigned:"2,000 h",consumed:"828 h",remaining:"1,172 h",due:"19/09/2027"}];function mr(t){return JSON.parse(JSON.stringify(t))}function Qd(){try{return JSON.parse(localStorage.getItem(ep)||"{}")||{}}catch{return{}}}function js(t){try{localStorage.setItem(ep,JSON.stringify({updatedAt:t}))}catch{}}function rl(){return{selectedId:"pnp-501",changes:[],trash:[],aircrafts:[{id:"pnp-501",code:"PNP-501",name:"Mi-17 MTV-1",rows:mr(rp).map(Zi)},{id:"pnp-506",code:"PNP-506",name:"Mi-171",rows:[]}]}}function pn(t){const e=parseFloat(String(t).replace(/[^0-9.-]/g,""));return Number.isFinite(e)?e:0}function wr(t){const e=Number(t);return Number.isFinite(e)?Number.isInteger(e)?String(e):String(Number(e.toFixed(2))):"0"}function gr(t){return String(t||"").trim().toUpperCase()==="NO OVERHAUL"}function Ga(t){return String(t||"").trim().toUpperCase()==="ON CONDITION"}function ar(){return Ni(Kt)}function Zi(t){const e=gr(t.overhaul),n=String(t.assignedTboHours??t.assigned??""),i=String(t.assignedTboYears??""),s=String(t.consumedTboHours??t.consumed??""),r=ar(),o=String(t.assignedTsnHours??""),a=String(t.assignedTsnYears??""),l=String(t.consumedTsnHours??""),c=wr(pn(o)-pn(l)),u=fc(t.manufactureDate||t.fabricationDate||t.fechaFabricacion),h=Ga(a)?"ON CONDITION":u||String(t.remainingTsnYears||""),d=wr(pn(n)-pn(s)),p=e?"":dc(t.overhaul,i)||String(t.due||""),v=p;return{component:String(t.component||""),series:String(t.series||""),manufactureDate:String(t.manufactureDate||t.fabricationDate||t.fechaFabricacion||""),workshop:String(t.workshop||""),overhaul:String(t.overhaul||""),assigned:n,consumed:s,remaining:d,assignedTboHours:n,assignedTboYears:i,consumedTboHours:s,consumedTboYears:r,assignedTsnHours:o,assignedTsnYears:a,consumedTsnHours:l,consumedTsnYears:r,remainingTboHours:d,remainingTboYears:v,remainingTsnHours:c,remainingTsnYears:h,motorStartsTsn:String(t.motorStartsTsn||""),gasHoursTsn:String(t.gasHoursTsn||""),motorStartsTbo:String(t.motorStartsTbo||""),gasHoursTbo:String(t.gasHoursTbo||""),apuStartsTsn:String(t.apuStartsTsn||""),apuGasHoursTsn:String(t.apuGasHoursTsn||""),apuStartsTbo:String(t.apuStartsTbo||""),apuGasHoursTbo:String(t.apuGasHoursTbo||""),notes:String(t.notes||""),due:p}}function Ts(t){if(!Array.isArray(t))return[];const e=Date.now();return t.map((n,i)=>{const s=Number(n.deletedAt||0),r=Number(n.expiresAt||(s?s+np:0));return{id:String(n.id||`${s||e}-${i}`),type:n.type==="aircraft"?"aircraft":"component",aircraftId:String(n.aircraftId||""),aircraftCode:String(n.aircraftCode||""),aircraftName:String(n.aircraftName||""),name:String(n.name||""),deletedAt:s,expiresAt:r,data:n.data&&typeof n.data=="object"?mr(n.data):null}}).filter(n=>n.deletedAt>0&&n.expiresAt>e&&n.data).sort((n,i)=>i.deletedAt-n.deletedAt)}function uc(t){return Array.isArray(t)?t.map((e,n)=>({id:String(e.id||`${e.timestamp||Date.now()}-${n}`),timestamp:Number(e.timestamp||0),action:String(e.action||"Cambio registrado"),detail:String(e.detail||""),aircraftCode:String(e.aircraftCode||""),user:String(e.user||"")})).filter(e=>e.timestamp>0).sort((e,n)=>n.timestamp-e.timestamp).slice(0,tp):[]}function yy(){const t=localStorage.getItem(rr);if(!t)return rl();try{const e=JSON.parse(t);return!Array.isArray(e.aircrafts)||e.aircrafts.length===0?rl():((!e.selectedId||!e.aircrafts.find(n=>n.id===e.selectedId))&&(e.selectedId=e.aircrafts[0].id),e.changes=uc(e.changes),e.trash=Ts(e.trash),e.aircrafts=e.aircrafts.map(n=>({...n,rows:Array.isArray(n.rows)?n.rows.map(Zi):[]})),e)}catch{return rl()}}function sn(t){const e=String(t).trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!e)return null;const n=Number(e[1]),i=Number(e[2]),s=Number(e[3]),r=new Date(s,i-1,n);return r.getFullYear()!==s||r.getMonth()!==i-1||r.getDate()!==n?null:r}function Ni(t){const e=String(t.getDate()).padStart(2,"0"),n=String(t.getMonth()+1).padStart(2,"0");return`${e}/${n}/${t.getFullYear()}`}function ap(t,e){const n=pn(e);if(n<=0)return null;const i=new Date(t),s=Math.round(n*12),r=i.getDate();i.setDate(1),i.setMonth(i.getMonth()+s);const o=new Date(i.getFullYear(),i.getMonth()+1,0).getDate();return i.setDate(Math.min(r,o)),i}function dc(t,e){if(gr(t))return"";const n=sn(t),i=n?ap(n,e):null;return i?Ni(i):""}function fc(t){const e=sn(t);if(!e||e>Kt)return"";const n=Kt.getTime()-e.getTime();return wr(n/(365.25*864e5))}function jd(t,e){if(Ga(e))return"ON CONDITION";const n=sn(t),i=n?ap(n,e):null;return i?Ni(i):""}function Xc(t){return String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\x20-\x7E]/g," ").replace(/\s+/g," ").trim()}function Ty(t){return Xc(t).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")}function qi(t){return Xc(t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"aeronave"}function ri(t){return String(t??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;")}function ef(t,e){const n=Xc(t).split(" ").filter(Boolean),i=[];let s="";return n.forEach(r=>{const o=s?`${s} ${r}`:r;if(o.length>e&&s){i.push(s),s=r;return}s=o}),s&&i.push(s),i.length?i:["--"]}function Ey(){return Object.values(sp).every(t=>t&&!String(t).startsWith("REEMPLAZAR_"))}function Ay(t){return My.includes(String(t||"").toLowerCase())}function al(t){return new Promise((e,n)=>{if(document.querySelector(`script[src="${t}"]`)){e();return}const i=document.createElement("script");i.src=t,i.onload=e,i.onerror=n,document.head.appendChild(i)})}const wy={name:"App",components:{MaintenanceView:ty},data(){return{activeView:"dashboard",activeMenuLabel:"Dashboard",authBusy:!1,authHint:"Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.",authHintError:!1,authReady:!1,cloudErrorMessage:"",cloudStatus:"Local",cloudStatusError:!1,currentUser:null,dbReady:!1,fleet:yy(),firestoreUnsubscribe:null,hasLoadedRemoteFleet:!1,isOwner:!1,isApplyingRemoteFleet:!1,isSavingToFirestore:!1,lastLocalWriteAt:0,lastSyncAt:Vd(localStorage)?Number(Qd().updatedAt||0):0,loginEmail:"",loginPassword:"",componentAddMenuOpen:!1,searchQuery:"",searchFeedback:"",searchTargetAircraftId:"",searchTargetRowIndex:null,dashboardDetailOpen:!1,dashboardDetailType:"total",openOverhaulMenuIndex:null,passwordVisible:!1,loginThreeCleanup:null,syncSource:"local",mobileMenuOpen:!1,sidebarCollapsed:!1,textSizeLarge:!1,theme:nf(),icons:{add:ny,open:iy,aircrafts:zd,alerts:Gd,calendar:Wd,collapse:sy,components:Xd,dashboard:Yd,database:qd,delete:Kd,download:ay,due:vy,edit:oy,expand:ly,eye:cy,history:Zd,login:uy,menu:dy,overhaul:$d,restore:fy,save:hy,search:Jd,serviceTime:py,signOut:my,sync:gy,user:_y},newAircraft:{code:"",name:"",notes:""},editingAircraftId:"",editingAircraftDraft:{code:"",name:"",notes:""},draggingAircraftId:"",draggingRowIndex:null,libraries:[{name:"MI-17",url:"https://drive.google.com/drive/folders/1FAvHNVqNPrDSDbB3pBei97i04xMdDT_u"},{name:"AN-32B",url:"https://drive.google.com/drive/folders/183xlhi3jih3fhf6rAqKT8H1W5P-A4-cw"},{name:"EC-145",url:"https://drive.google.com/drive/folders/10usjPlLVowQVQKqXmGyPQyQn0V2885hn"}],menuItems:[{label:"Dashboard",target:"dashboard",icon:Yd},{label:"Aeronaves",target:"aeronaves",icon:zd},{label:"Buscar",target:"buscar",icon:Jd},{label:"Componentes",target:"componentes",icon:Xd},{label:"Mantenimiento",target:"mantenimiento",icon:$d},{label:"Biblioteca",target:"biblioteca",icon:ry},{label:"Base de datos",target:"base-datos",icon:qd},{label:"Alertas",target:"alertas",icon:Gd},{label:"Calendario",target:"calendario",icon:Wd},{label:"Historial",target:"historial",icon:Zd},{label:"Papelera",target:"papelera",icon:Kd}]}},computed:{activeUser(){return this.currentUser},isAuthenticated(){return!!(this.currentUser&&!this.currentUser.isAnonymous)},todayLabel(){return Ni(Kt)},authStatus(){return this.isAuthenticated?this.isOwner?"Editor":"Solo lectura":"No autenticado"},currentAircraft(){return this.fleet.aircrafts.find(t=>t.id===this.fleet.selectedId)||null},currentRows(){return this.currentAircraft?this.currentAircraft.rows:[]},normalizedSearchQuery(){return this.normalizeSearchTerm(this.searchQuery)},searchResults(){const t=this.normalizedSearchQuery;return t?this.fleet.aircrafts.flatMap(e=>(Array.isArray(e.rows)?e.rows:[]).map((n,i)=>{const s=String(n.component||""),r=String(n.series||""),o=this.normalizeSearchTerm(s),a=this.normalizeSearchTerm(r);if(!o.includes(t)&&!a.includes(t))return null;const l=this.getStatus(n);return{key:`${e.id}-${i}-${s}-${r}`,aircraftId:e.id,aircraftCode:e.code||"--",rowIndex:i,component:s||"Sin nombre",series:r||"--",logo:this.componentLogo(n),categoryClass:this.categoryClass(n),status:l,statusClass:this.statusClass(n),exact:o===t||a===t}}).filter(Boolean)).sort((e,n)=>Number(n.exact)-Number(e.exact)||e.aircraftCode.localeCompare(n.aircraftCode)):[]},aircraftChip(){return this.currentAircraft?`${this.currentAircraft.code} (${this.currentAircraft.name})`:"--"},cloudStatusText(){return this.cloudStatus.toLowerCase()},syncSourceText(){return this.syncSource==="remote"?"Remoto":"Local"},lastSyncLabel(){return this.lastSyncAt?new Intl.DateTimeFormat("es-PE",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date(this.lastSyncAt)):"Sin datos"},metrics(){const t=this.currentRows,e=t.length,n=t.filter(u=>this.getStatus(u)==="CRITICO").length,i=t.filter(u=>this.getStatus(u)==="ALERTA").length,s=t.filter(u=>this.getStatus(u)==="OK").length,r=t.filter(u=>{const h=sn(u.due);if(!h)return!1;const d=Math.floor((h-Kt)/864e5);return d>=0&&d<=90}).length,o=t.filter(u=>{const h=sn(u.due);if(!h)return!1;const d=Math.floor((h-Kt)/864e5);return d>=0&&d<=180}).length,a=t.reduce((u,h)=>u+this.rowConsumedHours(h),0),l=t.reduce((u,h)=>u+this.rowRemainingHours(h),0),c=Math.round((n+i*.5)/Math.max(e,1)*100);return{total:e,critical:n,alert:i,ok:s,dueIn90:r,dueIn180:o,consumedTotal:a,remainingTotal:l,risk:c}},riskRingStyle(){const t=Math.round(this.metrics.risk/100*360);return{background:`conic-gradient(${this.riskLabel.color} 0 ${t}deg, var(--chart-track) ${t}deg 360deg)`}},riskLabel(){return this.metrics.risk>=70?{label:"Alto",color:"var(--danger)"}:this.metrics.risk>=40?{label:"Medio",color:"var(--warn)"}:{label:"Bajo",color:"var(--ok)"}},fleetRiskLabel(){return this.fleetAlertMetrics.risk>=70?{label:"Alto",color:"var(--danger)"}:this.fleetAlertMetrics.risk>=40?{label:"Medio",color:"var(--warn)"}:{label:"Bajo",color:"var(--ok)"}},riskAttentionText(){return`${this.metrics.critical+this.metrics.alert} de ${Math.max(this.metrics.total,1)} componentes requieren atención`},panelTotals(){return{assigned:this.currentRows.reduce((t,e)=>t+this.rowAssignedHours(e),0),consumed:this.currentRows.reduce((t,e)=>t+this.rowConsumedHours(e),0),remaining:this.currentRows.reduce((t,e)=>t+this.rowRemainingHours(e),0)}},dueRows(){return this.currentRows.map((t,e)=>({row:t,index:e,dueDate:sn(t.due)})).filter(t=>t.dueDate).sort((t,e)=>t.dueDate-e.dueDate)},aircraftSeries(){const t=this.currentRows.find(e=>String(e.series||"").trim());return t?String(t.series).trim():"--"},nextDueDate(){return this.dueRows.length>0?this.dueRows[0].row.due:"--"},aircraftState(){return this.currentRows.length===0?"SIN DATOS":this.metrics.critical>0?"CRITICO":this.metrics.alert>0?"ALERTA":"OPERATIVO"},consumedPct(){const t=this.panelTotals.assigned;return t<=0?0:Math.max(0,Math.min(100,this.panelTotals.consumed/t*100))},chartBars(){const t=this.currentRows.slice(0,6);if(t.length===0)return[];const e=Math.max(1,...t.map(n=>Math.max(this.rowConsumedHours(n)+Math.max(this.rowRemainingHours(n),0),1)));return t.map((n,i)=>{const s=this.rowConsumedHours(n),r=Math.max(this.rowRemainingHours(n),0),o=Math.max(s+r,1),a=this.getStatus(n);return{key:`${n.component}-${i}`,label:n.component||"Sin nombre",logo:this.componentLogo(n),categoryClass:this.categoryClass(n),consumed:s,remaining:r,percentage:Math.round(s/o*100),consumedWidth:Math.max(0,Math.min(100,s/e*100)),remainingWidth:Math.max(0,Math.min(100,r/e*100)),statusClass:a==="CRITICO"?"critical":a==="ALERTA"?"warn":"ok"}})},categoryChart(){const t=new Map;this.currentRows.forEach(n=>{const i=this.componentCategory(n),s=t.get(i.key)||{...i,value:0};s.value+=Math.max(this.rowConsumedHours(n),0),t.set(i.key,s)});const e=Math.max(this.metrics.consumedTotal,1);return Array.from(t.values()).sort((n,i)=>i.value-n.value).map(n=>({...n,percentage:Math.round(n.value/e*100)}))},categoryDonutStyle(){let t=0;const e=this.categoryChart.map(n=>{const i=t+n.percentage/100*360,s=`${n.color} ${t}deg ${i}deg`;return t=i,s});return{background:e.length?`conic-gradient(${e.join(", ")})`:"var(--chart-track)"}},statusChart(){const t=[{key:"ok",label:"Operativos",value:this.metrics.ok,color:"#16b86a"},{key:"alert",label:"Atención",value:this.metrics.alert,color:"#ffb100"},{key:"critical",label:"Overhaul",value:this.metrics.critical,color:"#ff4f4f"}],e=Math.max(this.metrics.total,1);return t.map(n=>({...n,percentage:Math.round(n.value/e*100)}))},statusDonutStyle(){let t=0;const e=this.statusChart.map(n=>{const i=t+n.percentage/100*360,s=`${n.color} ${t}deg ${i}deg`;return t=i,s});return{background:e.length?`conic-gradient(${e.join(", ")})`:"var(--chart-track)"}},trendChart(){const t=this.currentRows.slice(0,6),e=t.flatMap(s=>[this.rowConsumedHours(s),Math.max(this.rowRemainingHours(s),0)]),n=Math.max(1,...e),i=t.map((s,r)=>{const o=48+r*532/Math.max(t.length-1,1),a=150-this.rowConsumedHours(s)/n*120,l=150-Math.max(this.rowRemainingHours(s),0)/n*120;return{key:`${s.component}-${r}`,x:o,consumedY:a,remainingY:l,label:this.shortComponentLabel(s.component)}});return{max:n,points:i,consumedPoints:i.map(s=>`${s.x},${s.consumedY}`).join(" "),remainingPoints:i.map(s=>`${s.x},${s.remainingY}`).join(" "),gridLines:[30,70,110,150].map(s=>({y:s}))}},dueEvents(){return this.dueRows.length===0?[{key:"empty",component:"Sin vencimientos registrados",due:"--",className:"ok"}]:this.dueRows.slice(0,5).map(t=>{const e=this.getStatus(t.row);return{key:`${t.row.component}-${t.index}`,component:t.row.component,due:t.row.due,className:e==="CRITICO"?"danger":e==="ALERTA"?"warn":"ok"}})},alertRows(){const t=this.currentRows.map((e,n)=>{const i=this.getStatus(e);return{key:`${e.component}-${n}`,component:e.component||"Sin nombre",status:i,className:i==="CRITICO"?"danger":"warn"}}).filter(e=>e.status==="CRITICO"||e.status==="ALERTA");return t.length?t:[{key:"empty",component:"Sin alertas activas",status:"OK",className:"ok"}]},allAlertRows(){const t=this.fleet.aircrafts.flatMap(e=>(Array.isArray(e.rows)?e.rows:[]).map((n,i)=>{const s=this.getStatus(n);return{key:`${e.id}-${n.component}-${n.series}-${i}`,aircraftCode:e.code||"--",component:n.component||"Sin nombre",status:s,className:s==="CRITICO"?"danger":"warn"}}).filter(n=>n.status==="CRITICO"||n.status==="ALERTA"));return t.length?t:[{key:"empty",aircraftCode:"--",component:"Sin alertas activas",status:"OK",className:"ok"}]},fleetAlertMetrics(){const t=this.fleet.aircrafts.flatMap(a=>Array.isArray(a.rows)?a.rows:[]),e=t.length,n=t.filter(a=>this.getStatus(a)==="CRITICO").length,i=t.filter(a=>this.getStatus(a)==="ALERTA").length,s=t.filter(a=>{const l=sn(a.due);if(!l)return!1;const c=Math.floor((l-Kt)/864e5);return c>=0&&c<=90}).length,r=t.filter(a=>{const l=sn(a.due);if(!l)return!1;const c=Math.floor((l-Kt)/864e5);return c>=0&&c<=180}).length,o=Math.round((n+i*.5)/Math.max(e,1)*100);return{total:e,critical:n,alert:i,dueIn90:s,dueIn180:r,risk:o}},recentChanges(){return uc(this.fleet.changes)},historyRows(){return this.currentRows.map((t,e)=>{const n=this.getStatus(t);return{key:`${t.component}-${t.series}-${e}`,component:t.component||"Sin nombre",series:t.series||"--",manufactureDate:t.manufactureDate||"--",workshop:t.workshop||"--",overhaul:t.overhaul||"--",due:t.due||"--",status:n,statusClass:this.statusClass(t)}})},trashRows(){return Ts(this.fleet.trash).map(t=>({...t,typeLabel:t.type==="aircraft"?"Aeronave":"Componente"}))},dashboardDetailTitle(){const t={total:"Total de Componentes",critical:"Críticos / Overhaul",alert:"Alertas Preventivas",ok:"En Condiciones",risk:"Riesgo Global",due:"Próximos Vencimientos"};return t[this.dashboardDetailType]||t.total},dashboardDetailRows(){const t=this.dashboardDetailType;return this.currentRows.map((e,n)=>{const i=this.getStatus(e),s=sn(e.due);return{key:`${e.component}-${e.series}-${n}`,row:e,dueDate:s,status:i,component:e.component||"Sin nombre",series:e.series||"--",workshop:e.workshop||"--",overhaul:e.overhaul||"--",due:e.due||"--",assigned:`${this.formatMetric(this.rowAssignedHours(e))} h`,consumed:`${this.formatMetric(this.rowConsumedHours(e))} h`,remaining:`${this.formatMetric(this.rowRemainingHours(e))} h`,statusClass:this.statusClass(e)}}).filter(e=>t==="critical"?e.status==="CRITICO":t==="alert"?e.status==="ALERTA":t==="ok"?e.status==="OK":t==="risk"?e.status==="CRITICO"||e.status==="ALERTA":t==="due"?!!e.dueDate:!0).sort((e,n)=>t!=="due"?0:e.dueDate-n.dueDate)}},watch:{isAuthenticated(t){if(t){this.destroyLoginThreeBackground();return}this.$nextTick(()=>this.initLoginThreeBackground())}},mounted(){this.initAuth(),this.$nextTick(()=>this.initLoginThreeBackground()),window.addEventListener("resize",this.handleResize)},beforeUnmount(){this.destroyLoginThreeBackground(),window.removeEventListener("resize",this.handleResize),this.firestoreUnsubscribe&&this.firestoreUnsubscribe()},methods:{toggleTheme(){this.theme=this.theme==="dark"?"light":"dark",sf(this.theme,!0)},normalizeSearchTerm(t){return String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()},isSearchTargetRow(t){return this.currentAircraft&&this.searchTargetAircraftId===this.currentAircraft.id&&this.searchTargetRowIndex===t},submitComponentSearch(){if(!this.normalizedSearchQuery){this.searchFeedback="Ingresa un componente o numero de serie para buscar.";return}const[t]=this.searchResults;if(!t){this.searchFeedback="No se encontro ningun componente con esos datos.";return}this.openSearchResult(t)},async openSearchResult(t){!t||!t.aircraftId||(this.searchFeedback="",this.searchTargetAircraftId=t.aircraftId,this.searchTargetRowIndex=t.rowIndex,this.fleet.selectedId=t.aircraftId,await this.persistFleet(),this.navigate("base-datos","Base de datos"),this.$nextTick(()=>{const e=document.querySelector(`#base-datos tr[data-row-index="${t.rowIndex}"]`);e&&e.scrollIntoView({behavior:"smooth",block:"center",inline:"center"})}))},showPassword(){this.authBusy||(this.passwordVisible=!0)},hidePassword(){this.passwordVisible=!1},openDashboardDetail(t){this.dashboardDetailType=t,this.dashboardDetailOpen=!0},closeDashboardDetail(){this.dashboardDetailOpen=!1},initLoginThreeBackground(){if(this.loginThreeCleanup||this.isAuthenticated||!this.$refs.threeBg)return;const t=this.$refs.threeBg,e=window.innerWidth<768,n=e?90:180,i=1.7,s=new dM({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance"});s.setClearColor(0,0),s.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const r=new G0,o=new Mn(60,1,.1,100);o.position.z=8;const a=[],l=new Gt;for(let j=0;j<n;j+=1)a.push((Math.random()-.5)*14,(Math.random()-.5)*10,(Math.random()-.5)*8);l.setAttribute("position",new Lt(a,3));const c=new ac({color:3718648,size:e?.035:.045,transparent:!0,opacity:.8,blending:oi,depthWrite:!1}),u=new e_(l,c);r.add(u);const h=new Gt,d=new rc({color:2450411,transparent:!0,opacity:.18,blending:oi}),p=new j0(h,d);r.add(p),(()=>{const j=l.attributes.position.array,le=[];for(let Ee=0;Ee<n;Ee+=1){const ke=j[Ee*3],he=j[Ee*3+1],Ne=j[Ee*3+2];for(let ze=Ee+1;ze<n;ze+=1){const K=j[ze*3],ae=j[ze*3+1],Te=j[ze*3+2],Xe=ke-K,Le=he-ae,R=Ne-Te;Math.sqrt(Xe*Xe+Le*Le+R*R)<i&&le.push(ke,he,Ne,K,ae,Te)}}p.geometry.setAttribute("position",new Lt(le,3))})();const S=new i_([new k(-7,-2.3,-2),new k(-4,-.7,-2.5),new k(-1,.5,-3),new k(2,-.2,-3),new k(4.5,1.2,-2.5),new k(7,.4,-2)]),g=new Gt().setFromPoints(S.getPoints(150)),m=new rc({color:2282478,transparent:!0,opacity:.35,blending:oi}),E=new kh(g,m);r.add(E);const D=new za(.07,16,16),M=new pr({color:6809849,transparent:!0,opacity:1,blending:oi}),T=new vn(D,M);r.add(T);const b=new za(.18,16,16),A=new pr({color:3718648,transparent:!0,opacity:.18,blending:oi,depthWrite:!1}),x=new vn(b,A);r.add(x);const C=new pr({color:5217535,wireframe:!0,transparent:!0,opacity:.16,blending:oi}),L=new vn(new Wc(2.25,.012,8,96),C);L.rotation.x=Math.PI/2.6,L.position.set(-2.2,-.4,-1.6),r.add(L);const U=new vn(new Gc(.72,1),new ac({color:6809849,size:.018,transparent:!0,opacity:.34,blending:oi,depthWrite:!1}));U.position.set(2.6,.45,-.9),r.add(U);let z=0,q=0;const B=j=>{z=j.clientX/window.innerWidth-.5,q=j.clientY/window.innerHeight-.5};document.addEventListener("mousemove",B);const W=()=>{const j=window.innerWidth,le=window.innerHeight;s.setSize(j,le,!1),o.aspect=j/Math.max(le,1),o.updateProjectionMatrix()};let te=0,V=0;const re=new h_,Q=()=>{const j=re.getElapsedTime();u.rotation.y+=25e-5,u.rotation.x=Math.sin(j*.08)*.03,p.rotation.y=u.rotation.y,p.rotation.x=u.rotation.x,d.opacity=.11+(Math.sin(j*.7)+1)*.05,V+=9e-4,V>1&&(V=0);const le=S.getPoint(V);T.position.copy(le),x.position.copy(le);const Ee=1+Math.sin(j*4)*.35;x.scale.set(Ee,Ee,Ee),L.rotation.z=j*.18,U.rotation.x=j*.28,U.rotation.y=j*.42,o.position.x+=(z*.15-o.position.x)*.015,o.position.y+=(-q*.12-o.position.y)*.015,o.position.z=8,s.render(r,o),te=window.requestAnimationFrame(Q)};W(),window.addEventListener("resize",W),Q(),this.loginThreeCleanup=()=>{window.cancelAnimationFrame(te),window.removeEventListener("resize",W),document.removeEventListener("mousemove",B),l.dispose(),h.dispose(),g.dispose(),D.dispose(),b.dispose(),L.geometry.dispose(),U.geometry.dispose(),c.dispose(),d.dispose(),m.dispose(),M.dispose(),A.dispose(),C.dispose(),U.material.dispose(),s.dispose(),this.loginThreeCleanup=null}},destroyLoginThreeBackground(){this.loginThreeCleanup&&this.loginThreeCleanup()},componentCategory(t){const e=`${t.component||""} ${t.series||""}`.toLowerCase();return/motor|tv3|ai-9|apu/.test(e)?{key:"motors",label:"Motores",color:"#176ee8",logo:"M"}:/vr-|reductor|reduct/.test(e)?{key:"reducers",label:"Reductores",color:"#12b96b",logo:"R"}:/bomba|hidraul/.test(e)?{key:"hydraulic",label:"Hidráulicos",color:"#f2a900",logo:"H"}:/generador|electr|ai-/.test(e)?{key:"systems",label:"Sistemas",color:"#8b62d9",logo:"S"}:{key:"other",label:"Otros",color:"#98a9c2",logo:"O"}},isApuRow(t){return/\bapu\b|tg-?16m|ai-9/i.test(`${t.component||""} ${t.series||""}`)},usageFieldLabels(t){return this.isApuRow(t)?{startsTsn:"Arranques TSN APU",gasTsn:"Gaso-horas TSN APU",startsTbo:"Arranques TBO APU",gasTbo:"Gaso-horas TBO APU"}:{startsTsn:"Arranques TSN de motores",gasTsn:"Gaso-horas TSN",startsTbo:"Arranque TBO de motores",gasTbo:"Gaso-horas TBO"}},usageFieldValues(t){return this.isApuRow(t)?{startsTsn:t.apuStartsTsn||"--",gasTsn:t.apuGasHoursTsn||"--",startsTbo:t.apuStartsTbo||"--",gasTbo:t.apuGasHoursTbo||"--"}:{startsTsn:t.motorStartsTsn||"--",gasTsn:t.gasHoursTsn||"--",startsTbo:t.motorStartsTbo||"--",gasTbo:t.gasHoursTbo||"--"}},componentLogo(t){return this.componentCategory(t).logo},categoryClass(t){return`category-${this.componentCategory(t).key}`},shortComponentLabel(t){const e=String(t||"Sin datos");return e.length>12?`${e.slice(0,11)}…`:e},async saveMaintenance({aircraftId:t,items:e,counters:n}){if(!this.isOwner)return;const i=this.fleet.aircrafts.find(s=>s.id===t);i&&(i.maintenance=e,i.maintenanceCounters=n,this.recordSystemChange("Mantenimiento actualizado",i.code,i.code),await this.persistFleet())},async persistFleet(){const t=Date.now();return this.fleet.trash=Ts(this.fleet.trash),localStorage.setItem(rr,JSON.stringify(this.fleet)),js(t),this.lastLocalWriteAt=t,this.lastSyncAt=t,this.syncSource="local",this.isApplyingRemoteFleet?!0:this.saveFleetToFirestore()},getRemoteUpdatedAt(t){if(t&&Number.isFinite(Number(t.updatedEpoch))&&Number(t.updatedEpoch)>0)return Number(t.updatedEpoch);if(!t||!t.updatedAt)return 0;if(typeof t.updatedAt.toMillis=="function")return t.updatedAt.toMillis();if(t.updatedAt.seconds)return Number(t.updatedAt.seconds)*1e3;const e=new Date(t.updatedAt).getTime();return Number.isFinite(e)?e:0},recordSystemChange(t,e,n=""){const i=Date.now(),s=n||(this.currentAircraft?this.currentAircraft.code:""),r=this.currentUser&&this.currentUser.email?this.currentUser.email:"local",o=Array.isArray(this.fleet.changes)?this.fleet.changes:[];this.fleet.changes=[{id:`${i}-${Math.random().toString(36).slice(2,8)}`,timestamp:i,action:t,detail:e,aircraftCode:s,user:r},...o].slice(0,tp)},addToTrash(t,e,n=null,i=""){const s=Date.now(),r=n||this.currentAircraft||{},o=Array.isArray(this.fleet.trash)?this.fleet.trash:[];this.fleet.trash=Ts([{id:`${t}-${s}-${Math.random().toString(36).slice(2,8)}`,type:t,aircraftId:r.id||"",aircraftCode:r.code||"",aircraftName:r.name||"",name:i,deletedAt:s,expiresAt:s+np,data:mr(e)},...o])},formatChangeDate(t){return t?new Intl.DateTimeFormat("es-PE",{day:"2-digit",month:"2-digit",year:"2-digit",hour:"2-digit",minute:"2-digit"}).format(new Date(t)):"--"},rowAssignedHours(t){return pn(t.assignedTboHours??t.assigned)},rowConsumedHours(t){return pn(t.consumedTboHours??t.consumed)},rowRemainingHours(t){return pn(t.remainingTboHours??t.remaining)},toggleOverhaulMenu(t){this.openOverhaulMenuIndex=this.openOverhaulMenuIndex===t?null:t},async applyNoOverhaul(t){t.overhaul="NO OVERHAUL",this.openOverhaulMenuIndex=null,await this.saveRowFieldChange(t,"Ultimo overhaul","all")},updateTboDerived(t){const e=ar(),n=this.rowAssignedHours(t)-this.rowConsumedHours(t),i=dc(t.overhaul,t.assignedTboYears);t.consumedTboYears=e,t.consumedTsnYears=e,t.remainingTboHours=wr(n),t.remainingTboYears=i||"",t.assigned=String(t.assignedTboHours??""),t.consumed=String(t.consumedTboHours??""),t.remaining=t.remainingTboHours,gr(t.overhaul)?t.due="":i&&(t.due=i)},updateTsnDerived(t){const e=ar(),n=pn(t.assignedTsnHours)-pn(t.consumedTsnHours);if(t.consumedTsnYears=e,t.remainingTsnHours=wr(n),Ga(t.assignedTsnYears)){t.assignedTsnYears="ON CONDITION",t.remainingTsnYears="ON CONDITION";return}t.remainingTsnYears=fc(t.manufactureDate)||""},updateAllDerived(t){this.updateTboDerived(t),this.updateTsnDerived(t)},async saveRowFieldChange(t,e,n=""){n==="tbo"&&this.updateTboDerived(t),n==="tsn"&&this.updateTsnDerived(t),n==="all"&&this.updateAllDerived(t),this.recordSystemChange("Componente actualizado",`${e}: ${t.component||"Sin nombre"}`),await this.persistFleet()},updateCloudStatus(t,e=!1,n=""){this.cloudStatus=t,this.cloudStatusError=e,this.cloudErrorMessage=n},getFirebaseErrorMessage(t){const e=t&&t.code?t.code:"firebase-error",n=t&&t.message?t.message:"Error desconocido de Firebase.";return`${e}: ${n}`},getFleetDocRef(){return!window.firebase||!window.firebase.firestore?null:window.firebase.firestore().collection(xy).doc(Sy)},getValidFleet(t){return!t||!Array.isArray(t.aircrafts)||t.aircrafts.length===0?null:{selectedId:t.selectedId&&t.aircrafts.some(n=>n.id===t.selectedId)?t.selectedId:t.aircrafts[0].id,changes:uc(t.changes),trash:Ts(t.trash),aircrafts:t.aircrafts.map(n=>({id:String(n.id||""),code:String(n.code||""),name:String(n.name||""),notes:String(n.notes||""),maintenance:Array.isArray(n.maintenance)?n.maintenance:[],maintenanceCounters:n.maintenanceCounters||{},rows:Array.isArray(n.rows)?n.rows.map(Zi):[]})).filter(n=>n.id&&n.code)}},async loadFleetFromFirestore(){const t=this.getFleetDocRef();if(t)try{const e=await t.get({source:"server"});if(!e.exists){this.updateCloudStatus("Inicial"),this.isOwner&&await this.saveFleetToFirestore(!0);return}const n=e.data()||{},i=this.getValidFleet(n.fleet);if(!i){this.updateCloudStatus("Datos invalidos",!0);return}const s=this.getRemoteUpdatedAt(n)||Date.now();this.hasLoadedRemoteFleet=!0,this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(rr,JSON.stringify(i)),js(s),this.lastSyncAt=s,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado")}catch(e){const n=this.getFirebaseErrorMessage(e);console.error("Firestore initial read error:",e),this.updateCloudStatus("Error lectura",!0,n),this.updateLoginHint(`No se pudo cargar la flota desde Firestore. ${n}`,!0)}},subscribeFleetFromFirestore(){const t=this.getFleetDocRef();t&&(this.firestoreUnsubscribe&&this.firestoreUnsubscribe(),this.hasLoadedRemoteFleet=!1,this.updateCloudStatus("Conectando"),this.firestoreUnsubscribe=t.onSnapshot(async e=>{if(e.metadata.hasPendingWrites)return;if(!e.exists){this.updateCloudStatus("Inicial"),this.isOwner&&await this.saveFleetToFirestore(!0);return}const n=e.data()||{},i=this.getValidFleet(n.fleet),s=this.getRemoteUpdatedAt(n),r=Number(Qd().updatedAt||0);if(!i){this.updateCloudStatus("Datos invalidos",!0);return}if(!this.hasLoadedRemoteFleet){this.hasLoadedRemoteFleet=!0,this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(rr,JSON.stringify(i));const a=s||Date.now();js(a),this.lastSyncAt=a,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado");return}if(s<=r||this.lastLocalWriteAt&&s<this.lastLocalWriteAt){this.updateCloudStatus("Sincronizado local");return}this.isApplyingRemoteFleet=!0,this.fleet=i,localStorage.setItem(rr,JSON.stringify(i));const o=s||Date.now();js(o),this.lastSyncAt=o,this.syncSource="remote",this.$nextTick(()=>{this.isApplyingRemoteFleet=!1}),this.updateCloudStatus("Sincronizado")},e=>{const n=this.getFirebaseErrorMessage(e);console.error("Firestore read error:",e),this.firestoreUnsubscribe=null,this.updateCloudStatus("Error lectura",!0,n),this.updateLoginHint(`No se pudo leer Firestore. ${n}`,!0)}))},async saveFleetToFirestore(t=!1){if(!this.dbReady)return this.updateCloudStatus("Sin Firebase",!0),this.updateLoginHint("Firestore aun no esta listo.",!0),!1;if(!this.currentUser||this.currentUser.isAnonymous)return this.updateCloudStatus("Requiere login",!0),this.updateLoginHint("Inicia sesion con el correo autorizado para guardar.",!0),!1;if(!this.isOwner&&!t)return this.updateLoginHint("Tu cuenta tiene permisos de solo lectura.",!0),!1;if(this.isApplyingRemoteFleet)return!1;const e=Vd(localStorage);if(!t&&!e&&!this.isOwner)return!1;if(!t&&!e&&this.isOwner)try{const i=await this.getFleetDocRef().get();if(i.exists&&this.getValidFleet(i.data()&&i.data().fleet))return!1}catch(i){const s=this.getFirebaseErrorMessage(i);return this.updateCloudStatus("Error lectura",!0,s),this.updateLoginHint(`No se pudo comprobar Firestore. ${s}`,!0),!1}const n=this.getFleetDocRef();if(!n)return!1;try{this.isSavingToFirestore=!0,this.updateCloudStatus("Guardando");const i=Date.now();return await n.set({fleet:mr(this.fleet),updatedAt:window.firebase.firestore.FieldValue.serverTimestamp(),updatedBy:this.currentUser&&this.currentUser.email?this.currentUser.email:ip,updatedEpoch:i},{merge:!0}),js(i),this.lastSyncAt=i,this.syncSource="local",this.updateCloudStatus("Guardado"),!0}catch(i){const s=this.getFirebaseErrorMessage(i);return console.error("Firestore write error:",i),this.updateCloudStatus("Error escritura",!0,s),this.updateLoginHint(`No se pudo guardar en Firestore. ${s}`,!0),!1}finally{this.isSavingToFirestore=!1}},updateLoginHint(t,e=!1){this.authHint=t,this.authHintError=e},formatMetric(t){return new Intl.NumberFormat("es-PE",{minimumFractionDigits:0,maximumFractionDigits:1}).format(t)},async shareAircraftWhatsApp(t){if(!t)return;const e=Array.isArray(t.rows)?t.rows:[],n=e.filter(S=>this.getStatus(S)==="CRITICO").length,i=e.filter(S=>this.getStatus(S)==="ALERTA").length,s=e.filter(S=>this.getStatus(S)==="OK").length,r=e.reduce((S,g)=>S+this.rowAssignedHours(g),0),o=e.reduce((S,g)=>S+this.rowConsumedHours(g),0),a=e.reduce((S,g)=>S+this.rowRemainingHours(g),0),l=e.map(S=>({row:S,dueDate:sn(S.due)})).filter(S=>S.dueDate).sort((S,g)=>S.dueDate-g.dueDate)[0],c=n>0?"CRITICO":i>0?"ALERTA":e.length?"OPERATIVO":"SIN DATOS",u=e.filter(S=>this.getStatus(S)==="CRITICO"||this.getStatus(S)==="ALERTA").slice(0,5).map(S=>`- ${S.component||"Sin nombre"} (${S.series||"S/S"}): ${this.getStatusLabel(S)}`),h=["DIVMAAER - Control de Calidad",`Aeronave: ${t.code||"--"} - ${t.name||"--"}`,`Estado general: ${c}`,`Componentes: ${e.length} | OK: ${s} | Alertas: ${i} | Criticos: ${n}`,`TBO asignado: ${this.formatMetric(r)} h`,`Consumido: ${this.formatMetric(o)} h`,`Remanente: ${this.formatMetric(a)} h`,`Proximo vencimiento: ${l?`${l.row.component||"Componente"} (${l.row.due})`:"--"}`,t.notes?`Notas: ${t.notes}`:"",u.length?"Componentes en atencion:":"",...u].filter(Boolean).join(`
`),d=this.createAircraftPdf(t),p=new Blob([d],{type:"application/pdf"}),v=`${qi(t.code)}-${qi(t.name)}.pdf`;if(navigator.share&&window.File){const S=new File([p],v,{type:"application/pdf"});if(!navigator.canShare||navigator.canShare({files:[S]}))try{await navigator.share({title:`Reporte ${t.code||"aeronave"}`,text:h,files:[S]});return}catch(g){if(g&&g.name==="AbortError")return}}this.downloadAircraftPdf(t),window.alert("Tu navegador no permite adjuntar el PDF automaticamente a WhatsApp. Se descargo el PDF para que lo adjuntes manualmente."),window.open(`https://wa.me/?text=${encodeURIComponent(h)}`,"_blank","noopener,noreferrer")},downloadAircraftExcel(t){if(!t)return;const e=this.createAircraftExcel(t),n=new Blob([e],{type:"application/vnd.ms-excel;charset=utf-8"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=`${qi(t.code)}-${qi(t.name)}.xls`,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)},downloadAircraftPdf(t){if(!t)return;const e=this.createAircraftPdf(t),n=new Blob([e],{type:"application/pdf"}),i=URL.createObjectURL(n),s=document.createElement("a");s.href=i,s.download=`${qi(t.code)}-${qi(t.name)}.pdf`,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)},createAircraftExcel(t){const e=Array.isArray(t.rows)?t.rows:[],n=e.filter(d=>this.getStatus(d)==="CRITICO").length,i=e.filter(d=>this.getStatus(d)==="ALERTA").length,s=e.filter(d=>this.getStatus(d)==="OK").length,r=e.reduce((d,p)=>d+this.rowAssignedHours(p),0),o=e.reduce((d,p)=>d+this.rowConsumedHours(p),0),a=e.reduce((d,p)=>d+this.rowRemainingHours(p),0),l=["Orden","Componente","Serie","Fecha fabricacion","Taller","Ultimo Overhaul","Asignado TBO (hrs)","Asignado TBO (anos)","Consumido TBO hrs","Consumido TBO anos","Asignado TSN (hrs)","Asignado TCN (anos)","Consumido TSN hrs","Consumido TSN anos","Remanente TBO (hrs)","Remanente TBO (anos)","Remanente TSN (hrs)","Remanente TCN (anos)","Arranques TSN","Gaso-horas TSN","Arranques TBO","Gaso-horas TBO","Notas","Vencimiento TCN","Estado"],c=[7,24,16,16,20,18,16,16,16,16,16,16,16,16,17,17,17,17,22,16,22,16,30,16,14],u=d=>d==="CRITICO"?"background:#ffd7d7;color:#9b1c1c;font-weight:700;":d==="ALERTA"?"background:#fff0c2;color:#7a5200;font-weight:700;":"background:#d9f7e6;color:#136b3a;font-weight:700;",h=e.map((d,p)=>{const v=this.getStatus(d),S=this.usageFieldValues(d),g=[p+1,d.component||"--",d.series||"--",d.manufactureDate||"--",d.workshop||"--",d.overhaul||"--",d.assignedTboHours||d.assigned||"--",d.assignedTboYears||"--",d.consumedTboHours||d.consumed||"--",d.consumedTboYears||"--",d.assignedTsnHours||"--",d.assignedTsnYears||"--",d.consumedTsnHours||"--",d.consumedTsnYears||"--",d.remainingTboHours||d.remaining||"--",d.remainingTboYears||"--",d.remainingTsnHours||"--",d.remainingTsnYears||"--",S.startsTsn,S.gasTsn,S.startsTbo,S.gasTbo,d.notes||"--",this.tcnDue(d),v];return`<tr class="${p%2===0?"even-row":"odd-row"}">${g.map((m,E)=>{const D=E===g.length-1?u(v):"";return`<td style="border:1px solid #b8c7da;padding:7px;vertical-align:top;${E===0||E>=6&&E<=21?"text-align:right;":"text-align:left;"}${D}">${ri(m)}</td>`}).join("")}</tr>`}).join("");return`<!doctype html>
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
    <colgroup>${c.map(d=>`<col style="width:${d}ch">`).join("")}</colgroup>
    <tr><td class="title" colspan="${l.length}">DIVMAAER - Control de Calidad</td></tr>
    <tr><td class="subtitle" colspan="${l.length}">Reporte de Aeronave: ${ri(t.code)} - ${ri(t.name||"--")}</td></tr>
    <tr><td class="summary-label">Fecha reporte</td><td>${ri(Ni(new Date))}</td><td class="summary-label">Componentes</td><td>${e.length}</td><td class="summary-label">OK</td><td>${s}</td><td class="summary-label">Alertas</td><td>${i}</td><td class="summary-label">Criticos</td><td>${n}</td></tr>
    <tr><td class="summary-label">TBO asignado</td><td>${ri(this.formatMetric(r))}</td><td class="summary-label">Consumido</td><td>${ri(this.formatMetric(o))}</td><td class="summary-label">Remanente</td><td>${ri(this.formatMetric(a))}</td><td class="summary-label">Notas</td><td colspan="4">${ri(t.notes||"--")}</td></tr>
    <tr></tr>
    <tr>${l.map(d=>`<th>${ri(d)}</th>`).join("")}</tr>
    ${h||`<tr><td colspan="${l.length}" style="border:1px solid #b8c7da;padding:10px;">No hay componentes registrados.</td></tr>`}
  </table>
</body>
</html>`},createAircraftPdf(t){const r=[];let o=[],a=561;const l=()=>{o.length&&r.push(o.join(`
`)),o=[],a=561},c=he=>{a-he<34&&l()},u=(he,Ne,ze,K,ae)=>{o.push(`${ae.join(" ")} rg ${he} ${Ne} ${ze} ${K} re f`)},h=(he,Ne,ze,K=9,ae="F1",Te=[.11,.17,.23])=>{o.push(`${Te.join(" ")} rg BT /${ae} ${K} Tf ${Ne} ${ze} Td (${Ty(he)}) Tj ET`)},d=(he,Ne,ze,K)=>{o.push(`0.72 w 0.70 0.77 0.86 RG ${he} ${Ne} m ${ze} ${K} l S`)},p=(he,Ne=34,ze=9,K="F1",ae=13,Te)=>{c(ae),h(he,Ne,a,ze,K,Te),a-=ae},v=(he,Ne,ze,K,ae=9)=>{ef(`${he}: ${Ne||"--"}`,K).forEach(Xe=>p(Xe,ze,ae))},S=Array.isArray(t.rows)?t.rows:[],g=S.filter(he=>this.getStatus(he)==="CRITICO").length,m=S.filter(he=>this.getStatus(he)==="ALERTA").length,E=S.filter(he=>this.getStatus(he)==="OK").length,D=S.reduce((he,Ne)=>he+this.rowAssignedHours(Ne),0),M=S.reduce((he,Ne)=>he+this.rowConsumedHours(Ne),0),T=S.reduce((he,Ne)=>he+this.rowRemainingHours(Ne),0),b=S.map(he=>({row:he,dueDate:sn(he.due)})).filter(he=>he.dueDate).sort((he,Ne)=>he.dueDate-Ne.dueDate)[0],A=g>0?"CRITICO":m>0?"ALERTA":S.length?"OPERATIVO":"SIN DATOS";u(34,a-7,774,30,[.04,.23,.47]),h("DIVMAAER - Control de Calidad",46,a+3,12,"F2",[1,1,1]),a-=40,u(34,a-8,774,27,[.86,.92,1]),h(`Reporte de Aeronave: ${t.code}`,46,a+2,13,"F2",[.04,.23,.47]),a-=34,p(t.name||"--",34,11,"F1",16,[.25,.31,.38]),d(34,a+3,808,a+3),a-=12,p("Resumen operativo",34,13,"F2",18,[.04,.23,.47]),p(`Fecha de reporte: ${Ni(new Date)}`,34,9,"F1",13);const x=A==="CRITICO"?[.61,.11,.11]:A==="ALERTA"?[.48,.32,0]:[.08,.42,.23];p(`Estado general: ${A}`,34,9,"F2",13,x),p(`Componentes registrados: ${S.length} | Operativos: ${E} | Alertas: ${m} | Criticos: ${g}`,34,9,"F1",13),p(`TBO asignado: ${this.formatMetric(D)} h | Consumido: ${this.formatMetric(M)} h | Remanente: ${this.formatMetric(T)} h`,34,9,"F1",13),p(`Proximo vencimiento: ${b?`${b.row.component||"Componente"} (${b.row.due})`:"--"}`,34,9,"F1",16),v("Notas",t.notes,34,110,9),a-=6,p("Componentes",34,13,"F2",18,[.04,.23,.47]),S.length===0&&p("No hay componentes registrados para esta aeronave.",34,9,"F1",13);const C=14.2,L=[{x:46,width:240},{x:300,width:240},{x:554,width:220}],U=12,z=he=>{const Ne=this.usageFieldLabels(he),ze=this.usageFieldValues(he);return[["Componente",he.component||"--"],["Serie",he.series||"--"],["Fecha fabricacion",he.manufactureDate||"--"],["Taller",he.workshop||"--"],["Ultimo Overhaul",he.overhaul||"--"],["Vencimiento TCN",this.tcnDue(he)],["Asignado TBO hrs",he.assignedTboHours||he.assigned||"--"],["Asignado TBO anos",he.assignedTboYears||"--"],["Consumido TBO hrs",he.consumedTboHours||he.consumed||"--"],["Consumido TBO anos",he.consumedTboYears||"--"],["Remanente TBO hrs",he.remainingTboHours||he.remaining||"--"],["Remanente TBO anos",he.remainingTboYears||"--"],["Asignado TSN hrs",he.assignedTsnHours||"--"],["Asignado TCN anos",he.assignedTsnYears||"--"],["Consumido TSN hrs",he.consumedTsnHours||"--"],["Consumido TSN anos",he.consumedTsnYears||"--"],["Remanente TSN hrs",he.remainingTsnHours||"--"],["Remanente TCN anos",he.remainingTsnYears||"--"],[Ne.startsTsn,ze.startsTsn],[Ne.gasTsn,ze.gasTsn],[Ne.startsTbo,ze.startsTbo],[Ne.gasTbo,ze.gasTbo],["Estado",this.getStatus(he)],["Notas",he.notes||"--"]]};S.forEach((he,Ne)=>{const ze=z(he),K=ze.map(([de,fe],ee)=>{const be=L[ee%L.length],P=Math.floor(ee/L.length),Re=be.x+86,Me=Math.max(8,Math.floor((be.width-92)/4.2)),w=ef(fe,Me);return{label:de,value:fe,fieldIndex:ee,column:be,rowNumber:P,valueX:Re,lines:w}}),ae=Math.ceil(ze.length/L.length),Te=Array.from({length:ae},(de,fe)=>{const ee=Math.max(1,...K.filter(be=>be.rowNumber===fe).map(be=>be.lines.length));return Math.max(U,ee*8.4+3.6)}),Xe=Te.reduce((de,fe,ee)=>(de[ee]=ee===0?0:de[ee-1]+Te[ee-1],de),[]),Le=Te.reduce((de,fe)=>de+fe,0),R=41+Le+C;c(R);const I=this.getStatus(he),G=I==="CRITICO"?[.61,.11,.11]:I==="ALERTA"?[.8,.53,0]:[.08,.42,.23],oe=I==="CRITICO"?[1,.92,.92]:I==="ALERTA"?[1,.97,.84]:[.95,.98,1],ne=a;u(34,ne-9,774,22,G),h(`Componente ${Ne+1}: ${he.component||"Sin nombre"}`,46,ne-1,9.2,"F2",[1,1,1]),h(I,740,ne-1,9.2,"F2",[1,1,1]);const $=ne-31,pe=Le+10;u(34,$-pe+12,774,pe,oe),d(34,ne+13,808,ne+13),d(34,$-pe+12,808,$-pe+12),K.forEach(({label:de,valueX:fe,column:ee,rowNumber:be,lines:P})=>{const Re=$-Xe[be],Me=de==="Estado",w=Me?I==="CRITICO"?[.61,.11,.11]:I==="ALERTA"?[.48,.32,0]:[.08,.42,.23]:[.11,.17,.23];h(`${de}:`,ee.x,Re,7.4,"F2",[.04,.23,.47]),P.forEach((_,N)=>{h(_,fe,Re-N*8.4,7.4,Me?"F2":"F1",w)})}),a=$-pe+12-C-13}),r.push(o.join(`
`));const q=[],B=he=>(q.push(he),q.length),W=B("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),te=B("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"),V=[],re=r.map(he=>B(`<< /Length ${he.length} >>
stream
${he}
endstream`)),Q=q.length+r.length+1;re.forEach(he=>{const Ne=B(`<< /Type /Page /Parent ${Q} 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 ${W} 0 R /F2 ${te} 0 R >> >> /Contents ${he} 0 R >>`);V.push(Ne)}),B(`<< /Type /Pages /Kids [${V.map(he=>`${he} 0 R`).join(" ")}] /Count ${V.length} >>`);const j=B(`<< /Type /Catalog /Pages ${Q} 0 R >>`);let le=`%PDF-1.4
`;const Ee=[0];q.forEach((he,Ne)=>{Ee.push(le.length),le+=`${Ne+1} 0 obj
${he}
endobj
`});const ke=le.length;return le+=`xref
0 ${q.length+1}
0000000000 65535 f 
`,Ee.slice(1).forEach(he=>{le+=`${String(he).padStart(10,"0")} 00000 n 
`}),le+=`trailer
<< /Size ${q.length+1} /Root ${j} 0 R >>
startxref
${ke}
%%EOF`,le},pct(t){const e=Math.max(this.metrics.total,1);return`${Math.round(t/e*100)}%`},isNegativeTboYears(t){const e=String(t.remainingTboYears||"").trim(),n=sn(e);return n?n<Kt:pn(e)<0},isNegativeTboHours(t){return this.rowRemainingHours(t)<0},tcnDue(t){return jd(t.manufactureDate,t.assignedTsnYears)||"--"},isExpiredTcnDue(t){const e=sn(jd(t.manufactureDate,t.assignedTsnYears));return!!(e&&e<Kt)},isOverAssignedTcnYears(t){if(Ga(t.assignedTsnYears))return!1;const e=pn(t.assignedTsnYears),n=pn(fc(t.manufactureDate));return e>0&&n>e},getStatus(t){if(gr(t.overhaul))return"CRITICO";const e=this.rowRemainingHours(t),n=sn(t.due);if(e<0||n&&n<Kt)return"CRITICO";const i=this.rowAssignedHours(t),s=n?Math.floor((n-Kt)/864e5):null;return s!==null&&s<=180||i>0&&e<=i*.15?"ALERTA":"OK"},getStatusReason(t){if(gr(t.overhaul))return"sin overhaul";if(this.rowRemainingHours(t)<0)return"TBO hrs vencido";const n=sn(t.due);return n&&n<Kt?"fecha vencida":""},getStatusLabel(t){const e=this.getStatus(t),n=e==="CRITICO"?this.getStatusReason(t):"";return n?`${e}: ${n}`:e},statusClass(t){const e=this.getStatus(t);return e==="CRITICO"?"critical":e==="ALERTA"?"warn":"ok"},navigate(t,e=""){var n;this.activeView=t,this.activeMenuLabel=e||((n=this.menuItems.find(i=>i.target===t))==null?void 0:n.label)||"Dashboard",this.setMobileMenuOpen(!1),this.$nextTick(()=>{const i=document.getElementById(t);i&&this.highlightAndScroll(i)})},highlightAndScroll(t){t.scrollIntoView({behavior:"smooth",block:"start"}),t.classList.add("jump-highlight"),window.setTimeout(()=>t.classList.remove("jump-highlight"),1200)},async openAircraft(t){t&&(this.fleet.selectedId=t,await this.persistFleet(),this.navigate("base-datos","Base de datos"))},startAircraftEdit(t){if(!this.isOwner){window.alert("Solo el propietario puede editar aeronaves.");return}this.editingAircraftId=t.id,this.editingAircraftDraft={code:t.code,name:t.name,notes:t.notes||""}},cancelAircraftEdit(){this.editingAircraftId="",this.editingAircraftDraft={code:"",name:"",notes:""}},async saveAircraftEdit(t){if(!this.isOwner){window.alert("Solo el propietario puede editar aeronaves.");return}const e=this.fleet.aircrafts.find(a=>a.id===t),n=this.editingAircraftDraft.code.trim().toUpperCase(),i=this.editingAircraftDraft.name.trim(),s=this.editingAircraftDraft.notes.trim();if(!e||!n||!i){window.alert("Ingresa n° cola y modelo para guardar la aeronave.");return}if(this.fleet.aircrafts.some(a=>a.id!==t&&a.code.toUpperCase()===n)){window.alert("Ese n° de cola ya existe.");return}e.code=n,e.name=i,e.notes=s,this.cancelAircraftEdit(),this.recordSystemChange("Aeronave actualizada",`${n} - ${i}`,n),await this.persistFleet()||window.alert("La aeronave se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},aircraftIndex(t){return this.fleet.aircrafts.findIndex(e=>e.id===t)},startAircraftDrag(t,e){if(!this.isOwner||this.editingAircraftId===e){t.preventDefault();return}this.draggingAircraftId=e,t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",e)},async dropAircraft(t,e){if(!this.isOwner)return;const n=t.dataTransfer.getData("text/plain")||this.draggingAircraftId,i=this.aircraftIndex(n),s=this.aircraftIndex(e);if(i<0||s<0||i===s){this.finishAircraftDrag();return}const r=[...this.fleet.aircrafts],[o]=r.splice(i,1);r.splice(s,0,o),this.fleet.aircrafts=r,this.finishAircraftDrag(),this.recordSystemChange("Aeronaves reordenadas",`${o.code} movida en la lista`,o.code),await this.persistFleet()||window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},finishAircraftDrag(){this.draggingAircraftId=""},async createAircraft(){if(!this.isOwner){window.alert("Solo el propietario puede crear aeronaves.");return}const t=this.newAircraft.code.trim().toUpperCase(),e=this.newAircraft.name.trim(),n=this.newAircraft.notes.trim();if(!t||!e){window.alert("Ingresa n° cola y modelo para crear la aeronave.");return}if(this.fleet.aircrafts.some(l=>l.code.toUpperCase()===t)){window.alert("Ese codigo ya existe.");return}const s=`${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}-${Date.now()}`,r=window.scrollX,o=window.scrollY;this.fleet.aircrafts.push({id:s,code:t,name:e,notes:n,rows:[]}),this.fleet.selectedId=s,this.newAircraft.code="",this.newAircraft.name="",this.newAircraft.notes="",this.recordSystemChange("Aeronave creada",`${t} - ${e}`,t);const a=await this.persistFleet();this.$nextTick(()=>window.scrollTo(r,o)),a||window.alert("La aeronave se creo localmente, pero Firebase no la pudo sincronizar. Revisa reglas y login.")},canDeleteAircraft(t){return this.isOwner&&!!t},async deleteAircraft(t){if(!this.isOwner){window.alert("Solo el propietario puede eliminar aeronaves.");return}const e=this.fleet.aircrafts.find(s=>s.id===t);if(!this.canDeleteAircraft(e)){window.alert("No se puede eliminar esta aeronave.");return}if(!window.confirm(`Deseas eliminar la aeronave ${e.code}?`))return;this.addToTrash("aircraft",e,e,`${e.code} - ${e.name}`),this.fleet.aircrafts=this.fleet.aircrafts.filter(s=>s.id!==t),this.fleet.selectedId===t&&(this.fleet.selectedId=this.fleet.aircrafts[0]?this.fleet.aircrafts[0].id:""),this.recordSystemChange("Aeronave eliminada",`${e.code} - ${e.name}`,e.code),await this.persistFleet()||window.alert("La aeronave se elimino localmente, pero Firebase no pudo sincronizar el cambio.")},getComponentTemplate(t="generic"){const e={component:"Nuevo componente",series:"",manufactureDate:"",workshop:"",overhaul:Ni(Kt),assigned:"0",consumed:"0",remaining:"0",assignedTboHours:"0",assignedTboYears:"1",consumedTboHours:"0",consumedTboYears:ar(),assignedTsnHours:"0",assignedTsnYears:"1",consumedTsnHours:"0",consumedTsnYears:ar(),remainingTboHours:"0",remainingTboYears:"0",remainingTsnHours:"0",remainingTsnYears:"",motorStartsTsn:"",gasHoursTsn:"",motorStartsTbo:"",gasHoursTbo:"",apuStartsTsn:"",apuGasHoursTsn:"",apuStartsTbo:"",apuGasHoursTbo:"",notes:"",due:dc(Ni(Kt),"1")};return t==="apu-tg-16m"?{...e,component:"APU TG-16M",assignedTboYears:"",assignedTsnYears:"",remainingTsnYears:"",due:""}:e},async addRow(t="generic"){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}if(!this.currentAircraft)return;this.componentAddMenuOpen=!1;const e=Zi(this.getComponentTemplate(t));this.currentAircraft.rows.push(e),this.recordSystemChange("Componente agregado",`${this.currentAircraft.code}: ${e.component||"Nuevo componente"}`),await this.persistFleet()},startRowDrag(t,e){if(!this.isOwner){t.preventDefault();return}this.draggingRowIndex=e,t.dataTransfer.effectAllowed="move",t.dataTransfer.setData("text/plain",String(e))},async dropRow(t){if(!this.isOwner||!this.currentAircraft||!Array.isArray(this.currentAircraft.rows)){this.finishRowDrag();return}if(this.draggingRowIndex===null)return;const e=Number(this.draggingRowIndex);if(!Number.isInteger(e)||e<0||t<0||t>=this.currentAircraft.rows.length||e===t){this.finishRowDrag();return}const n=[...this.currentAircraft.rows],[i]=n.splice(e,1);n.splice(t,0,i),this.currentAircraft.rows=n,this.finishRowDrag(),this.recordSystemChange("Componentes reordenados",`${i.component||"Sin nombre"} movido en ${this.currentAircraft.code}`),await this.persistFleet()||window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.")},finishRowDrag(){this.draggingRowIndex=null},async resetDb(){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}!window.confirm("Deseas restaurar la base de datos original?")||!this.currentAircraft||(this.currentAircraft.rows=this.currentAircraft.id==="pnp-501"?mr(rp).map(Zi):[],this.recordSystemChange("Base de datos restaurada",`${this.currentAircraft.code}: datos restaurados`),await this.persistFleet())},async deleteRow(t){if(!this.isOwner){window.alert("Solo el propietario puede editar.");return}if(!this.currentAircraft||!Array.isArray(this.currentAircraft.rows)||t<0||t>=this.currentAircraft.rows.length)return;const e=this.currentAircraft.rows[t],n=e&&e.component?e.component:"este componente";window.confirm(`Deseas eliminar ${n}?`)&&(this.addToTrash("component",e,this.currentAircraft,n),this.currentAircraft.rows.splice(t,1),this.recordSystemChange("Componente eliminado",`${this.currentAircraft.code}: ${n}`),await this.persistFleet())},async restoreTrashItem(t){if(!this.isOwner){window.alert("Solo el propietario puede restaurar elementos.");return}const e=Ts(this.fleet.trash),n=e.find(s=>s.id===t);if(!n){window.alert("Este elemento ya no esta disponible en la papelera."),this.fleet.trash=e,await this.persistFleet();return}if(n.type==="aircraft"){const s={...n.data,id:n.data.id||`${qi(n.aircraftCode||n.name)}-${Date.now()}`,rows:Array.isArray(n.data.rows)?n.data.rows.map(Zi):[]},r=this.fleet.aircrafts.some(o=>o.id===s.id);s.id=r?`${s.id}-${Date.now()}`:s.id,this.fleet.aircrafts.push(s),this.fleet.selectedId=s.id,this.recordSystemChange("Aeronave restaurada",`${s.code} - ${s.name}`,s.code)}else{const s=this.fleet.aircrafts.find(r=>r.id===n.aircraftId)||this.fleet.aircrafts.find(r=>r.code===n.aircraftCode)||this.currentAircraft;if(!s){window.alert("No hay aeronave disponible para restaurar el componente.");return}s.rows.push(Zi(n.data)),this.fleet.selectedId=s.id,this.recordSystemChange("Componente restaurado",`${s.code}: ${n.name}`)}this.fleet.trash=e.filter(s=>s.id!==t),await this.persistFleet()||window.alert("El elemento se restauro localmente, pero Firebase no pudo sincronizar el cambio.")},setMobileMenuOpen(t){this.mobileMenuOpen=t},handleResize(){window.innerWidth>760&&this.setMobileMenuOpen(!1)},getAuthErrorMessage(t){const e=t&&t.code?t.code:"";return e==="auth/invalid-credential"||e==="auth/wrong-password"||e==="auth/user-not-found"?"Correo o contrasena incorrectos.":e==="auth/too-many-requests"?"Demasiados intentos. Espera un momento y vuelve a probar.":e==="auth/operation-not-allowed"?"Activa Email/Password en Firebase Authentication.":e==="auth/weak-password"?"La contrasena debe tener al menos 6 caracteres.":e==="auth/email-already-in-use"?"Ese correo ya existe. Usa Ingresar o restablece la contrasena.":e==="auth/invalid-email"?"Ingresa un correo valido.":"No se pudo iniciar sesion con correo."},async createEmailUser(){if(!this.authReady)return this.updateLoginHint("Firebase Auth no esta disponible.",!0),!1;if(!this.loginEmail||!this.loginPassword)return this.updateLoginHint("Ingresa correo y contrasena para crear la cuenta.",!0),!1;try{return this.authBusy=!0,await window.firebase.auth().createUserWithEmailAndPassword(this.loginEmail,this.loginPassword),this.loginPassword="",this.updateLoginHint("Cuenta creada e ingreso correcto."),!0}catch(t){return console.error("Email sign-up error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0),!1}finally{this.authBusy=!1}},async sendPasswordReset(){if(!this.authReady){this.updateLoginHint("Firebase Auth no esta disponible.",!0);return}if(!this.loginEmail){this.updateLoginHint("Escribe tu correo para enviar el restablecimiento.",!0);return}try{this.authBusy=!0,await window.firebase.auth().sendPasswordResetEmail(this.loginEmail),this.updateLoginHint("Te enviamos un correo para restablecer la contrasena.")}catch(t){console.error("Password reset error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0)}finally{this.authBusy=!1}},async signInWithEmail(){if(!this.authReady){this.updateLoginHint("Firebase Auth no esta disponible.",!0);return}if(!this.loginEmail||!this.loginPassword){this.updateLoginHint("Ingresa correo y contrasena.",!0);return}try{this.authBusy=!0,await window.firebase.auth().signInWithEmailAndPassword(this.loginEmail,this.loginPassword),this.loginPassword="",this.updateLoginHint("Ingreso correcto con correo.")}catch(t){console.error("Email sign-in error:",t),this.updateLoginHint(this.getAuthErrorMessage(t),!0)}finally{this.authBusy=!1}},async signOut(){if(!this.authReady){this.currentUser=null,this.isOwner=!1;return}await window.firebase.auth().signOut()},async initAuth(){if(!Ey()){this.updateLoginHint("Configura Firebase Auth para iniciar sesion.",!0);return}try{await al("https://www.gstatic.com/firebasejs/10.12.3/firebase-app-compat.js"),await al("https://www.gstatic.com/firebasejs/10.12.3/firebase-auth-compat.js"),await al("https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore-compat.js")}catch(t){console.error("Firebase SDK load error:",t),this.updateLoginHint("Firebase Auth no esta disponible.",!0),this.updateCloudStatus("Sin conexion",!0,this.getFirebaseErrorMessage(t));return}if(!window.firebase||!window.firebase.firestore){this.updateLoginHint("Firebase Auth no esta disponible.",!0),this.updateCloudStatus("Sin Firebase",!0);return}window.firebase.apps.length||window.firebase.initializeApp(sp),this.authReady=!0,this.dbReady=!0,window.firebase.auth().onAuthStateChanged(async t=>{if(this.currentUser=t,this.isOwner=!1,!t||t.isAnonymous){this.firestoreUnsubscribe&&(this.firestoreUnsubscribe(),this.firestoreUnsubscribe=null),this.updateCloudStatus("Requiere login"),this.updateLoginHint("Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.");return}const e=(t.email||"").toLowerCase();let n="";try{n=(await t.getIdTokenResult()).claims.role||""}catch(i){console.warn("No se pudieron leer los claims de Auth:",i)}this.isOwner=n==="editor"||Ay(e),t&&!this.isOwner&&this.updateLoginHint("Ingreso autenticado en modo solo lectura."),t&&this.isOwner&&this.updateLoginHint("Ingreso autenticado en modo editor."),await this.loadFleetFromFirestore(),this.subscribeFleetFromFirestore()})}}},Cy={key:0,class:"login-screen"},Ry={id:"three-bg",ref:"threeBg","aria-hidden":"true"},Py=["aria-label","aria-pressed"],Dy=["disabled"],Ly={class:"password-field"},Iy=["type","disabled"],Uy=["disabled"],Ny=["src"],Fy={class:"login-actions"},Oy=["disabled"],By=["src"],ky=["disabled"],Hy=["src"],Vy=["disabled"],zy={key:1,class:"layout"},Gy={class:"brand"},Wy={class:"brand-sub"},Xy=["aria-label","title"],Yy=["src"],qy={id:"sidebar-menu",class:"menu"},Ky=["href","onClick"],Zy={class:"menu-icon","aria-hidden":"true"},$y=["src"],Jy={class:"menu-label"},Qy={class:"content"},jy={class:"topbar"},eT={class:"topbar-left"},tT=["src"],nT={class:"title-wrap"},iT={class:"top-actions"},sT=["aria-label","aria-pressed"],rT=["title"],aT={class:"chip aircraft-chip"},oT={class:"chip date-chip"},lT=["src"],cT=["title"],uT=["src"],dT=["title"],fT=["title"],hT={class:"auth-status"},pT=["src"],mT=["src"],gT={id:"aeronaves",class:"view"},_T={class:"panel"},vT={class:"aircrafts-layout"},xT={class:"aircraft-list"},ST=["draggable","onDragstart","onDrop"],bT={key:0,class:"aircraft-notes"},MT={class:"aircraft-actions"},yT=["disabled","onClick"],TT=["src"],ET=["onClick"],AT=["src"],wT=["disabled","onClick"],CT=["src"],RT=["onClick"],PT=["aria-label","title","onClick"],DT=["src"],LT=["onClick"],IT=["src"],UT={key:0,class:"empty-note"},NT=["disabled"],FT=["disabled"],OT=["disabled"],BT=["disabled"],kT=["src"],HT={key:1,id:"biblioteca",class:"panel view"},VT={class:"library-tabs","aria-label":"Bibliotecas por aeronave"},zT=["href","aria-label"],GT={key:0,id:"buscar",class:"panel search-panel view"},WT={class:"search-head"},XT={class:"search-total"},YT={class:"search-field"},qT=["src"],KT={class:"table-btn search-submit-btn",type:"submit"},ZT=["src"],$T={key:0,class:"search-feedback"},JT={key:1,class:"search-results"},QT=["onClick"],jT={class:"search-result-main"},eE={key:2,class:"empty-note"},tE={key:1,id:"dashboard",ref:"dashboard",class:"grid-kpi view"},nE={class:"kpi-head"},iE={class:"kpi-icon","aria-hidden":"true"},sE=["src"],rE={class:"kpi-value"},aE={class:"kpi-head"},oE={class:"kpi-icon","aria-hidden":"true"},lE=["src"],cE={class:"kpi-value"},uE={class:"kpi-meta"},dE={class:"kpi-progress"},fE={class:"kpi-head"},hE={class:"kpi-icon","aria-hidden":"true"},pE=["src"],mE={class:"kpi-value"},gE={class:"kpi-meta"},_E={class:"kpi-progress"},vE={class:"kpi-head"},xE={class:"kpi-icon","aria-hidden":"true"},SE=["src"],bE={class:"kpi-value"},ME={class:"kpi-meta"},yE={class:"kpi-progress"},TE={class:"kpi-risk"},EE={class:"risk-copy"},AE={key:2,id:"main-grid-view",class:"main-grid view"},wE={class:"panel-sub"},CE={class:"plane-title"},RE={class:"meta-list"},PE={class:"state-pill"},DE={class:"progress-title"},LE={class:"progress"},IE={class:"resource-chart"},UE={class:"resource-row-head"},NE={class:"resource-name"},FE=["aria-label"],OE={class:"resource-values"},BE={class:"icon-heading"},kE=["src"],HE={class:"events"},VE={key:3,id:"componentes",class:"analytics-grid view"},zE={class:"panel analytics-panel"},GE={class:"donut-layout"},WE={class:"donut-center"},XE={class:"chart-list"},YE={class:"panel analytics-panel trend-panel"},qE={class:"trend-chart"},KE={class:"trend-axis-label top"},ZE={viewBox:"0 0 600 180",role:"img","aria-label":"Tendencia de consumo y remanente"},$E=["y1","y2"],JE=["points"],QE=["points"],jE=["cx","cy"],e1=["cx","cy"],t1=["x"],n1={class:"panel analytics-panel"},i1={class:"donut-layout status-layout"},s1={class:"donut-center"},r1={class:"chart-list"},a1={key:4,id:"base-datos",ref:"baseDatos",class:"panel table-panel view"},o1={class:"table-title"},l1={class:"table-tools"},c1={class:"component-add-menu"},u1=["disabled"],d1=["src"],f1={key:0,class:"component-add-options"},h1=["disabled"],p1=["src"],m1={class:"table-wrap"},g1={class:"components-table"},_1=["data-row-index","onDrop"],v1={class:"row-drag-cell sticky-order-col"},x1=["disabled","onDragstart"],S1={class:"sticky-component-col"},b1={class:"table-component"},M1=["onUpdate:modelValue","disabled","onChange"],y1=["onUpdate:modelValue","disabled","onChange"],T1=["onUpdate:modelValue","disabled","onChange"],E1=["onUpdate:modelValue","disabled","onChange"],A1=["onUpdate:modelValue","disabled","onInput","onChange"],w1=["disabled","onClick"],C1={key:0,class:"overhaul-menu"},R1=["onClick"],P1=["onUpdate:modelValue","disabled","onInput","onChange"],D1=["onUpdate:modelValue","disabled","onInput","onChange"],L1=["onUpdate:modelValue","disabled","onInput","onChange"],I1=["onUpdate:modelValue"],U1=["onUpdate:modelValue","disabled","onInput","onChange"],N1=["onUpdate:modelValue","disabled","onInput","onChange"],F1=["onUpdate:modelValue","disabled","onInput","onChange"],O1=["onUpdate:modelValue"],B1=["onUpdate:modelValue"],k1=["onUpdate:modelValue"],H1=["onUpdate:modelValue"],V1=["onUpdate:modelValue"],z1=["onUpdate:modelValue","disabled","onChange"],G1=["onUpdate:modelValue","disabled","onChange"],W1=["onUpdate:modelValue","disabled","onChange"],X1=["onUpdate:modelValue","disabled","onChange"],Y1=["onUpdate:modelValue","disabled","onChange"],q1=["onUpdate:modelValue","disabled","onChange"],K1=["onUpdate:modelValue","disabled","onChange"],Z1=["onUpdate:modelValue","disabled","onChange"],$1=["onUpdate:modelValue","disabled","onChange"],J1=["value"],Q1=["disabled","onClick"],j1=["src"],eA={key:5,id:"alertas",class:"view"},tA={class:"stats-row"},nA={class:"mini"},iA={style:{color:"var(--danger)"}},sA={class:"mini"},rA={style:{color:"var(--warn)"}},aA={class:"mini"},oA={style:{color:"var(--warn)"}},lA={class:"mini"},cA={style:{color:"var(--warn)"}},uA={class:"mini"},dA={class:"panel"},fA={class:"events"},hA={class:"event-aircraft"},pA={key:6,id:"calendario",class:"panel view"},mA={class:"icon-heading"},gA=["src"],_A={class:"events"},vA={key:7,id:"historial",class:"panel table-panel view"},xA={class:"change-log"},SA={key:0,class:"change-aircraft"},bA={key:0,class:"empty-note"},MA={class:"table-wrap"},yA={class:"history-table"},TA={key:8,id:"papelera",class:"panel table-panel view"},EA={class:"table-wrap"},AA={class:"trash-table"},wA=["disabled","onClick"],CA=["src"],RA={key:0},PA={class:"dashboard-detail-modal",role:"dialog","aria-modal":"true","aria-labelledby":"dashboard-detail-title"},DA={class:"dashboard-detail-head"},LA={class:"panel-sub"},IA={id:"dashboard-detail-title"},UA={class:"dashboard-detail-summary"},NA={class:"dashboard-component-list"},FA={key:0,class:"dashboard-component-tags"},OA={key:1,class:"empty-note"},BA={class:"table-wrap detail-table-wrap"},kA={class:"dashboard-detail-table"},HA={key:0};function VA(t,e,n,i,s,r){const o=Mm("MaintenanceView");return _e(),xe("div",{class:ft(["app-shell",{"sidebar-collapsed":s.sidebarCollapsed,"text-large":s.textSizeLarge}])},[r.isAuthenticated?(_e(),xe("div",zy,[f("aside",{class:ft(["sidebar",{open:s.mobileMenuOpen}])},[f("div",Gy,[e[71]||(e[71]=f("h2",{class:"brand-title"},"DIVMAAER",-1)),f("p",Wy,se(r.currentAircraft?r.currentAircraft.code:"CONTROL DE CALIDAD"),1)]),f("button",{class:"sidebar-collapse-btn",type:"button","aria-label":s.sidebarCollapsed?"Desplegar menu lateral":"Ocultar menu lateral",title:s.sidebarCollapsed?"Desplegar menu":"Ocultar menu",onClick:e[16]||(e[16]=a=>s.sidebarCollapsed=!s.sidebarCollapsed)},[f("img",{class:"btn-icon",src:s.sidebarCollapsed?s.icons.expand:s.icons.collapse,alt:"","aria-hidden":"true"},null,8,Yy)],8,Xy),f("nav",qy,[(_e(!0),xe(at,null,Ut(s.menuItems,a=>(_e(),xe("a",{key:a.label,class:ft(["menu-item",{active:s.activeMenuLabel===a.label}]),href:`#${a.target}`,onClick:dt(l=>r.navigate(a.target,a.label),["prevent"])},[f("span",Zy,[f("img",{src:a.icon,alt:""},null,8,$y)]),f("span",Jy,se(a.label),1)],10,Ky))),128))]),e[72]||(e[72]=f("div",{class:"profile"},[f("b",null,"Marlon Chuquino"),Ke(" Administrador ")],-1))],2),f("div",{class:ft(["mobile-menu-backdrop",{open:s.mobileMenuOpen}]),onClick:e[17]||(e[17]=a=>r.setMobileMenuOpen(!1))},null,2),f("main",Qy,[f("header",jy,[f("div",eT,[f("button",{class:"mobile-menu-btn",type:"button","aria-label":"Abrir menu",onClick:e[18]||(e[18]=a=>r.setMobileMenuOpen(!s.mobileMenuOpen))},[f("img",{class:"btn-icon",src:s.icons.menu,alt:"","aria-hidden":"true"},null,8,tT)]),e[73]||(e[73]=f("div",{class:"topbar-brand"},[f("p",{class:"topbar-kicker"},"CONTROL DE CALIDAD"),f("h1",null,"Sistema de Gestión de Recursos Aeronáuticos")],-1))]),f("div",nT,[f("p",null,"Dashboard tecnico · "+se(r.currentAircraft?r.currentAircraft.code:"--"),1)]),f("div",iT,[f("button",{class:"chip theme-toggle",type:"button","aria-label":s.theme==="dark"?"Activar modo día":"Activar modo noche","aria-pressed":s.theme==="light",onClick:e[19]||(e[19]=(...a)=>r.toggleTheme&&r.toggleTheme(...a))},se(s.theme==="dark"?"☀ Modo día":"☾ Modo noche"),9,sT),f("button",{class:"chip text-size-btn",type:"button",title:s.textSizeLarge?"Achicar letras":"Agrandar letras",onClick:e[20]||(e[20]=a=>s.textSizeLarge=!s.textSizeLarge)},se(s.textSizeLarge?"A-":"A+"),9,rT),f("div",aT,[f("span",null,se(r.aircraftChip),1),e[74]||(e[74]=Ke()),e[75]||(e[75]=f("span",null,"▼",-1))]),f("div",oT,[f("img",{class:"chip-icon",src:s.icons.calendar,alt:"","aria-hidden":"true"},null,8,lT),Ke(" "+se(r.todayLabel),1)]),f("div",{class:ft(["chip firebase-chip",{"sync-error":s.cloudStatusError}]),title:s.cloudErrorMessage||s.cloudStatus},[f("img",{class:"chip-icon",src:s.icons.sync,alt:"","aria-hidden":"true"},null,8,uT),f("span",null,"Firebase "+se(r.cloudStatusText),1)],10,cT),f("div",{class:"chip sync-info-chip",title:`Fuente: ${r.syncSourceText}`},[f("span",{class:ft(["sync-source-dot",{remote:s.syncSource==="remote"}])},null,2),f("span",null,"Últ. sync: "+se(r.lastSyncLabel),1)],8,dT),f("div",{class:"auth-box",title:s.authHint},[f("span",hT,[f("img",{class:"btn-icon",src:s.icons.user,alt:"","aria-hidden":"true"},null,8,pT),Ke(se(r.authStatus),1)]),f("button",{class:"auth-btn",type:"button",onClick:e[21]||(e[21]=(...a)=>r.signOut&&r.signOut(...a))},[f("img",{class:"btn-icon",src:s.icons.signOut,alt:"","aria-hidden":"true"},null,8,mT),e[76]||(e[76]=Ke(" Cerrar sesion ",-1))])],8,fT)])]),$e(f("section",gT,[f("section",_T,[e[82]||(e[82]=f("h2",null,"Gestion de Aeronaves",-1)),e[83]||(e[83]=f("p",{class:"panel-sub"},"Selecciona una aeronave operativa o crea una nueva con base de datos vacia.",-1)),f("div",vT,[f("div",null,[f("div",xT,[(_e(!0),xe(at,null,Ut(s.fleet.aircrafts,a=>(_e(),xe("article",{key:a.id,class:ft(["aircraft-card",{active:a.id===s.fleet.selectedId,dragging:s.draggingAircraftId===a.id}]),draggable:s.isOwner&&s.editingAircraftId!==a.id,onDragstart:l=>r.startAircraftDrag(l,a.id),onDragover:e[26]||(e[26]=dt(()=>{},["prevent"])),onDrop:dt(l=>r.dropAircraft(l,a.id),["prevent"]),onDragend:e[27]||(e[27]=(...l)=>r.finishAircraftDrag&&r.finishAircraftDrag(...l))},[s.editingAircraftId===a.id?(_e(),xe(at,{key:0},[$e(f("input",{"onUpdate:modelValue":e[22]||(e[22]=l=>s.editingAircraftDraft.code=l),class:"aircraft-edit-input",type:"text",maxlength:"30","aria-label":"N° de cola de aeronave"},null,512),[[je,s.editingAircraftDraft.code,void 0,{trim:!0}]]),$e(f("input",{"onUpdate:modelValue":e[23]||(e[23]=l=>s.editingAircraftDraft.name=l),class:"aircraft-edit-input",type:"text",maxlength:"80","aria-label":"Modelo de aeronave"},null,512),[[je,s.editingAircraftDraft.name,void 0,{trim:!0}]]),$e(f("textarea",{"onUpdate:modelValue":e[24]||(e[24]=l=>s.editingAircraftDraft.notes=l),class:"aircraft-edit-input aircraft-notes-input",maxlength:"240","aria-label":"Notas de aeronave",placeholder:"Notas"},null,512),[[je,s.editingAircraftDraft.notes,void 0,{trim:!0}]]),f("p",null,"Componentes: "+se(a.rows.length),1)],64)):(_e(),xe(at,{key:1},[f("h3",null,se(a.code),1),f("p",null,se(a.name),1),a.notes?(_e(),xe("p",bT,se(a.notes),1)):ht("",!0),f("p",null,"Componentes: "+se(a.rows.length),1)],64)),f("div",MT,[s.editingAircraftId===a.id?(_e(),xe(at,{key:0},[f("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:l=>r.saveAircraftEdit(a.id)},[f("img",{class:"btn-icon",src:s.icons.save,alt:"","aria-hidden":"true"},null,8,TT),e[77]||(e[77]=Ke("Guardar",-1))],8,yT),f("button",{class:"table-btn",type:"button",onClick:e[25]||(e[25]=(...l)=>r.cancelAircraftEdit&&r.cancelAircraftEdit(...l))},"Cancelar")],64)):(_e(),xe(at,{key:1},[f("button",{class:"table-btn",type:"button",onClick:l=>r.openAircraft(a.id)},[f("img",{class:"btn-icon",src:s.icons.open,alt:"","aria-hidden":"true"},null,8,AT),e[78]||(e[78]=Ke("Abrir",-1))],8,ET),f("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:l=>r.startAircraftEdit(a)},[f("img",{class:"btn-icon",src:s.icons.edit,alt:"","aria-hidden":"true"},null,8,CT),e[79]||(e[79]=Ke("Editar",-1))],8,wT),f("button",{class:"table-btn whatsapp-btn",type:"button",onClick:l=>r.shareAircraftWhatsApp(a)},"WhatsApp",8,RT),f("button",{class:"table-btn aircraft-download-btn",type:"button","aria-label":`Descargar PDF de ${a.code}`,title:`Descargar PDF de ${a.code}`,onClick:l=>r.downloadAircraftPdf(a)},[f("img",{class:"btn-icon",src:s.icons.download,alt:"","aria-hidden":"true"},null,8,DT)],8,PT)],64)),r.canDeleteAircraft(a)?(_e(),xe("button",{key:2,class:"table-btn danger-btn",type:"button",onClick:l=>r.deleteAircraft(a.id)},[f("img",{class:"btn-icon",src:s.icons.delete,alt:"","aria-hidden":"true"},null,8,IT),e[80]||(e[80]=Ke(" Eliminar ",-1))],8,LT)):ht("",!0)])],42,ST))),128))]),s.fleet.aircrafts.length===0?(_e(),xe("p",UT,"No hay aeronaves registradas.")):ht("",!0)]),f("form",{class:"aircraft-form",onSubmit:e[31]||(e[31]=dt((...a)=>r.createAircraft&&r.createAircraft(...a),["prevent"]))},[$e(f("input",{"onUpdate:modelValue":e[28]||(e[28]=a=>s.newAircraft.code=a),type:"text",maxlength:"30",placeholder:"Codigo (ej. PNP-700)",disabled:!s.isOwner},null,8,NT),[[je,s.newAircraft.code,void 0,{trim:!0}]]),$e(f("input",{"onUpdate:modelValue":e[29]||(e[29]=a=>s.newAircraft.name=a),type:"text",maxlength:"80",placeholder:"Nombre (ej. Mi-171Sh)",disabled:!s.isOwner},null,8,FT),[[je,s.newAircraft.name,void 0,{trim:!0}]]),$e(f("textarea",{"onUpdate:modelValue":e[30]||(e[30]=a=>s.newAircraft.notes=a),maxlength:"240",placeholder:"Notas de la aeronave",disabled:!s.isOwner},null,8,OT),[[je,s.newAircraft.notes,void 0,{trim:!0}]]),f("button",{class:"table-btn",type:"submit",disabled:!s.isOwner},[f("img",{class:"btn-icon",src:s.icons.add,alt:"","aria-hidden":"true"},null,8,kT),e[81]||(e[81]=Ke("Crear aeronave",-1))],8,BT),f("p",{class:ft(["readonly-note",{visible:!s.isOwner}])},"Solo el propietario puede crear aeronaves.",2)],32)])])],512),[[gg,s.activeView==="aeronaves"]]),s.activeView==="mantenimiento"?(_e(),rh(o,{key:0,aircrafts:s.fleet.aircrafts,"selected-id":s.fleet.selectedId,"can-edit":s.isOwner,"cloud-status":s.cloudStatus,"cloud-error":s.cloudStatusError,"cloud-error-message":s.cloudErrorMessage,onSave:r.saveMaintenance},null,8,["aircrafts","selected-id","can-edit","cloud-status","cloud-error","cloud-error-message","onSave"])):ht("",!0),s.activeView==="biblioteca"?(_e(),xe("section",HT,[e[85]||(e[85]=f("h2",null,"Biblioteca",-1)),e[86]||(e[86]=f("p",{class:"panel-sub"},"Selecciona una aeronave para abrir su biblioteca en Google Drive. Los enlaces se abren en una pestaña nueva.",-1)),f("nav",VT,[(_e(!0),xe(at,null,Ut(s.libraries,a=>(_e(),xe("a",{key:a.name,class:"library-tab",href:a.url,target:"_blank",rel:"noopener noreferrer","aria-label":`${a.name}: abrir biblioteca en una pestaña nueva`},[f("span",null,se(a.name),1),e[84]||(e[84]=f("span",{"aria-hidden":"true"},"↗",-1))],8,zT))),128))])])):ht("",!0),s.activeView!=="aeronaves"?(_e(),xe(at,{key:2},[s.activeView==="buscar"?(_e(),xe("section",GT,[f("div",WT,[e[87]||(e[87]=f("div",null,[f("h2",null,"Buscar componente"),f("p",{class:"panel-sub"},"Escribe el nombre del componente o el numero de serie.")],-1)),f("span",XT,se(r.searchResults.length)+" resultado"+se(r.searchResults.length===1?"":"s"),1)]),f("form",{class:"search-form",onSubmit:e[34]||(e[34]=dt((...a)=>r.submitComponentSearch&&r.submitComponentSearch(...a),["prevent"]))},[f("div",YT,[f("img",{class:"search-field-icon",src:s.icons.search,alt:"","aria-hidden":"true"},null,8,qT),$e(f("input",{"onUpdate:modelValue":e[32]||(e[32]=a=>s.searchQuery=a),type:"search",autocomplete:"off",placeholder:"Componente o numero de serie","aria-label":"Buscar por componente o numero de serie",onInput:e[33]||(e[33]=a=>s.searchFeedback="")},null,544),[[je,s.searchQuery,void 0,{trim:!0}]])]),f("button",KT,[f("img",{class:"btn-icon",src:s.icons.search,alt:"","aria-hidden":"true"},null,8,ZT),e[88]||(e[88]=Ke(" Buscar ",-1))])],32),s.searchFeedback?(_e(),xe("p",$T,se(s.searchFeedback),1)):ht("",!0),r.searchResults.length>0?(_e(),xe("div",JT,[(_e(!0),xe(at,null,Ut(r.searchResults,a=>(_e(),xe("button",{key:a.key,class:"search-result",type:"button",onClick:l=>r.openSearchResult(a)},[f("span",{class:ft(["component-logo",a.categoryClass])},se(a.logo),3),f("span",jT,[f("strong",null,se(a.component),1),f("small",null,se(a.aircraftCode)+" · Serie "+se(a.series),1)]),f("span",{class:ft(["status",a.statusClass])},se(a.status),3)],8,QT))),128))])):r.normalizedSearchQuery?(_e(),xe("p",eE,"No se encontraron componentes con ese nombre o serie.")):ht("",!0)])):ht("",!0),s.activeView==="dashboard"?(_e(),xe("section",tE,[f("article",{class:"kpi kpi-info kpi-clickable",role:"button",tabindex:"0",onClick:e[35]||(e[35]=a=>r.openDashboardDetail("total")),onKeydown:[e[36]||(e[36]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[37]||(e[37]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[f("div",nE,[e[89]||(e[89]=f("p",{class:"kpi-title"},"Total Componentes",-1)),f("span",iE,[f("img",{src:s.icons.components,alt:""},null,8,sE)])]),f("p",rE,se(r.metrics.total),1),e[90]||(e[90]=f("p",{class:"kpi-meta"},[f("span",null,"Registrados"),f("strong",null,"100%")],-1)),e[91]||(e[91]=f("div",{class:"kpi-progress"},[f("span",{style:{width:"100%"}})],-1))],32),f("article",{class:"kpi kpi-danger kpi-clickable",role:"button",tabindex:"0",onClick:e[38]||(e[38]=a=>r.openDashboardDetail("critical")),onKeydown:[e[39]||(e[39]=Ft(dt(a=>r.openDashboardDetail("critical"),["prevent"]),["enter"])),e[40]||(e[40]=Ft(dt(a=>r.openDashboardDetail("critical"),["prevent"]),["space"]))]},[f("div",aE,[e[92]||(e[92]=f("p",{class:"kpi-title"},"Críticos / Overhaul",-1)),f("span",oE,[f("img",{src:s.icons.overhaul,alt:""},null,8,lE)])]),f("p",cE,se(r.metrics.critical),1),f("p",uE,[e[93]||(e[93]=f("span",null,"Requieren atención",-1)),f("strong",null,se(r.pct(r.metrics.critical)),1)]),f("div",dE,[f("span",{style:qt({width:r.pct(r.metrics.critical)})},null,4)])],32),f("article",{class:"kpi kpi-warn kpi-clickable",role:"button",tabindex:"0",onClick:e[41]||(e[41]=a=>r.openDashboardDetail("alert")),onKeydown:[e[42]||(e[42]=Ft(dt(a=>r.openDashboardDetail("alert"),["prevent"]),["enter"])),e[43]||(e[43]=Ft(dt(a=>r.openDashboardDetail("alert"),["prevent"]),["space"]))]},[f("div",fE,[e[94]||(e[94]=f("p",{class:"kpi-title"},"Alertas Preventivas",-1)),f("span",hE,[f("img",{src:s.icons.alerts,alt:""},null,8,pE)])]),f("p",mE,se(r.metrics.alert),1),f("p",gE,[e[95]||(e[95]=f("span",null,"Seguimiento cercano",-1)),f("strong",null,se(r.pct(r.metrics.alert)),1)]),f("div",_E,[f("span",{style:qt({width:r.pct(r.metrics.alert)})},null,4)])],32),f("article",{class:"kpi kpi-ok kpi-clickable",role:"button",tabindex:"0",onClick:e[44]||(e[44]=a=>r.openDashboardDetail("ok")),onKeydown:[e[45]||(e[45]=Ft(dt(a=>r.openDashboardDetail("ok"),["prevent"]),["enter"])),e[46]||(e[46]=Ft(dt(a=>r.openDashboardDetail("ok"),["prevent"]),["space"]))]},[f("div",vE,[e[96]||(e[96]=f("p",{class:"kpi-title"},"En Condiciones",-1)),f("span",xE,[f("img",{src:s.icons.serviceTime,alt:""},null,8,SE)])]),f("p",bE,se(r.metrics.ok),1),f("p",ME,[e[97]||(e[97]=f("span",null,"Operativos",-1)),f("strong",null,se(r.pct(r.metrics.ok)),1)]),f("div",yE,[f("span",{style:qt({width:r.pct(r.metrics.ok)})},null,4)])],32),f("article",{class:"kpi risk-card kpi-clickable",role:"button",tabindex:"0",onClick:e[47]||(e[47]=a=>r.openDashboardDetail("risk")),onKeydown:[e[48]||(e[48]=Ft(dt(a=>r.openDashboardDetail("risk"),["prevent"]),["enter"])),e[49]||(e[49]=Ft(dt(a=>r.openDashboardDetail("risk"),["prevent"]),["space"]))]},[f("div",TE,[f("div",{class:"ring",style:qt(r.riskRingStyle)},[f("span",null,se(r.metrics.risk)+"%",1)],4),f("div",EE,[e[98]||(e[98]=f("p",{class:"kpi-title"},"Riesgo Global",-1)),f("strong",{style:qt({color:r.riskLabel.color})},se(r.metrics.risk)+"%",5),f("span",null,"Nivel: "+se(r.riskLabel.label),1),f("small",null,se(r.riskAttentionText),1)])])],32)],512)):ht("",!0),s.activeView==="dashboard"?(_e(),xe("section",AE,[f("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[50]||(e[50]=a=>r.openDashboardDetail("total")),onKeydown:[e[51]||(e[51]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[52]||(e[52]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[e[109]||(e[109]=f("h2",null,"Aeronave Seleccionada",-1)),f("p",wE,"Serie "+se(r.aircraftSeries),1),f("p",CE,se(r.currentAircraft?r.currentAircraft.name:"--"),1),f("ul",RE,[f("li",null,[e[99]||(e[99]=f("span",null,"Codigo de aeronave:",-1)),e[100]||(e[100]=Ke()),f("span",null,se(r.currentAircraft?r.currentAircraft.code:"--"),1)]),f("li",null,[e[101]||(e[101]=f("span",null,"Horas Totales (TSN):",-1)),e[102]||(e[102]=Ke()),f("span",null,se(r.formatMetric(r.panelTotals.consumed))+" h",1)]),f("li",null,[e[103]||(e[103]=f("span",null,"Vida Total Asignada:",-1)),e[104]||(e[104]=Ke()),f("span",null,se(r.formatMetric(r.panelTotals.assigned))+" h",1)]),f("li",null,[e[105]||(e[105]=f("span",null,"Horas Remanentes:",-1)),e[106]||(e[106]=Ke()),f("span",null,se(r.formatMetric(r.panelTotals.remaining))+" h",1)]),f("li",null,[e[107]||(e[107]=f("span",null,"Vencimiento Calendario:",-1)),e[108]||(e[108]=Ke()),f("span",null,se(r.nextDueDate),1)])]),f("div",PE,se(r.aircraftState),1),f("p",DE,"Vida util consumida: "+se(r.formatMetric(r.consumedPct))+"%",1),f("div",LE,[f("div",{style:qt({width:`${r.consumedPct}%`})},null,4)])],32),f("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[53]||(e[53]=a=>r.openDashboardDetail("total")),onKeydown:[e[54]||(e[54]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["enter"])),e[55]||(e[55]=Ft(dt(a=>r.openDashboardDetail("total"),["prevent"]),["space"]))]},[e[110]||(e[110]=f("h2",null,"Consumo de Recursos (TSO / Arranques)",-1)),e[111]||(e[111]=f("p",{class:"panel-sub"},"Comparación: consumido vs remanente por componente",-1)),e[112]||(e[112]=f("div",{class:"chart-legend","aria-label":"Leyenda de consumo"},[f("span",null,[f("i",{class:"legend-swatch consumed"}),Ke("Consumido")]),f("span",null,[f("i",{class:"legend-swatch remaining"}),Ke("Remanente")])],-1)),f("div",IE,[(_e(!0),xe(at,null,Ut(r.chartBars,a=>(_e(),xe("div",{key:a.key,class:"resource-row"},[f("div",UE,[f("div",NE,[f("span",{class:ft(["component-logo",a.categoryClass])},se(a.logo),3),f("span",null,se(a.label),1)]),f("strong",null,se(a.percentage)+"%",1)]),f("div",{class:"resource-track","aria-label":`${a.label}: ${a.consumed} consumido, ${a.remaining} remanente`},[f("span",{class:"resource-segment consumed",style:qt({width:`${a.consumedWidth}%`})},null,4),f("span",{class:"resource-segment remaining",style:qt({width:`${a.remainingWidth}%`})},null,4)],8,FE),f("div",OE,[f("span",null,se(r.formatMetric(a.consumed)),1),f("span",null,se(r.formatMetric(a.remaining)),1)])]))),128))])],32),f("article",{class:"panel panel-clickable",role:"button",tabindex:"0",onClick:e[56]||(e[56]=a=>r.openDashboardDetail("due")),onKeydown:[e[57]||(e[57]=Ft(dt(a=>r.openDashboardDetail("due"),["prevent"]),["enter"])),e[58]||(e[58]=Ft(dt(a=>r.openDashboardDetail("due"),["prevent"]),["space"]))]},[f("h2",BE,[f("img",{src:s.icons.due,alt:"","aria-hidden":"true"},null,8,kE),e[113]||(e[113]=Ke("Proximos Vencimientos",-1))]),e[114]||(e[114]=f("p",{class:"panel-sub"},"Control calendario",-1)),f("ul",HE,[(_e(!0),xe(at,null,Ut(r.dueEvents,a=>(_e(),xe("li",{key:a.key},[f("span",null,se(a.component),1),f("span",{class:ft(["date",a.className])},se(a.due),3)]))),128))])],32)])):ht("",!0),s.activeView==="componentes"?(_e(),xe("section",VE,[f("article",zE,[e[117]||(e[117]=f("h2",null,"Consumo de Recursos por Categoría",-1)),e[118]||(e[118]=f("p",{class:"panel-sub"},"Distribución del consumo registrado",-1)),f("div",GE,[f("div",{class:"donut-chart",style:qt(r.categoryDonutStyle)},[f("div",WE,[e[115]||(e[115]=f("span",null,"Total",-1)),f("strong",null,se(r.formatMetric(r.metrics.consumedTotal)),1),e[116]||(e[116]=f("small",null,"HRS / ARR",-1))])],4),f("div",XE,[(_e(!0),xe(at,null,Ut(r.categoryChart,a=>(_e(),xe("div",{key:a.key,class:"chart-list-row"},[f("span",null,[f("i",{class:"legend-swatch",style:qt({background:a.color})},null,4),Ke(se(a.label),1)]),f("strong",null,[Ke(se(r.formatMetric(a.value))+" ",1),f("small",null,se(a.percentage)+"%",1)])]))),128))])])]),f("article",YE,[e[120]||(e[120]=f("h2",null,"Tendencia de Consumo (TSO)",-1)),e[121]||(e[121]=f("p",{class:"panel-sub"},"Comparación de consumo y remanente por componente",-1)),e[122]||(e[122]=f("div",{class:"chart-legend trend-legend"},[f("span",null,[f("i",{class:"legend-swatch consumed"}),Ke("Consumido")]),f("span",null,[f("i",{class:"legend-swatch remaining"}),Ke("Remanente")])],-1)),f("div",qE,[f("div",KE,se(r.formatMetric(r.trendChart.max)),1),e[119]||(e[119]=f("div",{class:"trend-axis-label bottom"},"0",-1)),(_e(),xe("svg",ZE,[(_e(!0),xe(at,null,Ut(r.trendChart.gridLines,a=>(_e(),xe("line",{key:a.y,x1:"38",y1:a.y,x2:"590",y2:a.y,class:"trend-grid-line"},null,8,$E))),128)),f("polyline",{points:r.trendChart.consumedPoints,class:"trend-line consumed-line"},null,8,JE),f("polyline",{points:r.trendChart.remainingPoints,class:"trend-line remaining-line"},null,8,QE),(_e(!0),xe(at,null,Ut(r.trendChart.points,a=>(_e(),xe("g",{key:a.key},[f("circle",{cx:a.x,cy:a.consumedY,r:"4",class:"trend-point consumed-point"},null,8,jE),f("circle",{cx:a.x,cy:a.remainingY,r:"4",class:"trend-point remaining-point"},null,8,e1),f("text",{x:a.x,y:"176","text-anchor":"middle",class:"trend-label"},se(a.label),9,t1)]))),128))]))])]),f("article",n1,[e[124]||(e[124]=f("h2",null,"Estado de Componentes",-1)),e[125]||(e[125]=f("p",{class:"panel-sub"},"Situación operativa actual",-1)),f("div",i1,[f("div",{class:"donut-chart status-donut",style:qt(r.statusDonutStyle)},[f("div",s1,[f("strong",null,se(r.metrics.total),1),e[123]||(e[123]=f("span",null,"Total",-1))])],4),f("div",r1,[(_e(!0),xe(at,null,Ut(r.statusChart,a=>(_e(),xe("div",{key:a.key,class:"chart-list-row"},[f("span",null,[f("i",{class:"legend-swatch",style:qt({background:a.color})},null,4),Ke(se(a.label),1)]),f("strong",null,[Ke(se(a.value)+" ",1),f("small",null,se(a.percentage)+"%",1)])]))),128))])])])])):ht("",!0),s.activeView==="base-datos"?(_e(),xe("section",a1,[f("div",o1,[e[128]||(e[128]=f("h2",null,"Base de Datos de Componentes",-1)),f("div",l1,[f("div",c1,[f("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:e[59]||(e[59]=a=>s.componentAddMenuOpen=!s.componentAddMenuOpen)},[f("img",{class:"btn-icon",src:s.icons.add,alt:"","aria-hidden":"true"},null,8,d1),e[126]||(e[126]=Ke("Agregar componente",-1))],8,u1),s.componentAddMenuOpen&&s.isOwner?(_e(),xe("div",f1,[f("button",{type:"button",onClick:e[60]||(e[60]=a=>r.addRow("generic"))},"Nuevo componente"),f("button",{type:"button",onClick:e[61]||(e[61]=a=>r.addRow("apu-tg-16m"))},"APU TG-16M")])):ht("",!0)]),f("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:e[62]||(e[62]=(...a)=>r.resetDb&&r.resetDb(...a))},[f("img",{class:"btn-icon",src:s.icons.restore,alt:"","aria-hidden":"true"},null,8,p1),e[127]||(e[127]=Ke("Restaurar datos",-1))],8,h1)])]),f("p",{class:ft(["readonly-note",{visible:!s.isOwner}]),style:{margin:"0 14px 10px"}}," Modo solo lectura: solo el propietario puede editar la base de datos. ",2),f("div",m1,[f("table",g1,[e[130]||(e[130]=f("thead",null,[f("tr",null,[f("th",{class:"sticky-order-col"},"Orden"),f("th",{class:"sticky-component-col"},"Componente"),f("th",null,"Serie"),f("th",null,"Fecha fabricacion"),f("th",null,"Taller"),f("th",null,"Ultimo Overhaul"),f("th",null,"Asignado TBO (hrs)"),f("th",null,"Asignado TBO (años)"),f("th",null,"Consumido TBO hrs"),f("th",null,"Consumido TBO años"),f("th",null,"Asignado TSN (hrs)"),f("th",null,"Asignado TCN (años)"),f("th",null,"Consumido TSN hrs"),f("th",null,"Consumido TSN años"),f("th",null,"Remanente TBO (hrs)"),f("th",null,"Remanente TBO (años)"),f("th",null,"Remanente TSN (hrs)"),f("th",null,"Remanente TCN (años)"),f("th",null,"Arranques TSN"),f("th",null,"Gaso-horas TSN"),f("th",null,"Arranques TBO"),f("th",null,"Gaso-horas TBO"),f("th",null,"Notas"),f("th",null,"Vencimiento TCN"),f("th",null,"Estado"),f("th",null,"Accion")])],-1)),f("tbody",null,[(_e(!0),xe(at,null,Ut(r.currentRows,(a,l)=>(_e(),xe("tr",{key:`${r.currentAircraft.id}-${l}`,class:ft({"dragging-row":s.draggingRowIndex===l,"search-target-row":r.isSearchTargetRow(l)}),"data-row-index":l,onDragover:e[64]||(e[64]=dt(()=>{},["prevent"])),onDrop:dt(c=>r.dropRow(l),["prevent"])},[f("td",v1,[f("button",{class:"row-drag-handle",type:"button",draggable:"true","aria-label":"Arrastrar componente",disabled:!s.isOwner,onDragstart:c=>r.startRowDrag(c,l),onDragend:e[63]||(e[63]=(...c)=>r.finishRowDrag&&r.finishRowDrag(...c))}," ⋮⋮ ",40,x1)]),f("td",S1,[f("div",b1,[f("span",{class:ft(["component-logo",r.categoryClass(a)])},se(r.componentLogo(a)),3),$e(f("input",{"onUpdate:modelValue":c=>a.component=c,class:"cell-input",disabled:!s.isOwner,onChange:c=>r.saveRowFieldChange(a,"Componente")},null,40,M1),[[je,a.component]])])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.series=c,class:"cell-input",disabled:!s.isOwner,onChange:c=>r.saveRowFieldChange(a,"Serie")},null,40,y1),[[je,a.series]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.manufactureDate=c,class:"cell-input",disabled:!s.isOwner,placeholder:"dd/mm/aaaa",onChange:c=>r.saveRowFieldChange(a,"Fecha fabricacion","tsn")},null,40,T1),[[je,a.manufactureDate]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.workshop=c,class:"cell-input",disabled:!s.isOwner,onChange:c=>r.saveRowFieldChange(a,"Taller")},null,40,E1),[[je,a.workshop]])]),f("td",null,[f("div",{class:ft(["overhaul-combo",{open:s.openOverhaulMenuIndex===l}])},[$e(f("input",{"onUpdate:modelValue":c=>a.overhaul=c,class:"cell-input overhaul-input",disabled:!s.isOwner,placeholder:"dd/mm/aaaa",onInput:c=>r.updateAllDerived(a),onChange:c=>r.saveRowFieldChange(a,"Ultimo overhaul","all")},null,40,A1),[[je,a.overhaul]]),f("button",{class:"overhaul-menu-btn",type:"button",disabled:!s.isOwner,title:"Opciones de overhaul",onClick:c=>r.toggleOverhaulMenu(l)}," ▼ ",8,w1),s.openOverhaulMenuIndex===l?(_e(),xe("div",C1,[f("button",{type:"button",onClick:c=>r.applyNoOverhaul(a)},"NO OVERHAUL",8,R1)])):ht("",!0)],2)]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.assignedTboHours=c,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:c=>r.updateTboDerived(a),onChange:c=>r.saveRowFieldChange(a,"Asignado TBO horas","tbo")},null,40,P1),[[je,a.assignedTboHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.assignedTboYears=c,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:c=>r.updateTboDerived(a),onChange:c=>r.saveRowFieldChange(a,"Asignado TBO años","tbo")},null,40,D1),[[je,a.assignedTboYears]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.consumedTboHours=c,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:c=>r.updateTboDerived(a),onChange:c=>r.saveRowFieldChange(a,"Consumido TBO horas","tbo")},null,40,L1),[[je,a.consumedTboHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.consumedTboYears=c,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,I1),[[je,a.consumedTboYears]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.assignedTsnHours=c,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:c=>r.updateTsnDerived(a),onChange:c=>r.saveRowFieldChange(a,"Asignado TSN horas","tsn")},null,40,U1),[[je,a.assignedTsnHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.assignedTsnYears=c,class:"cell-input numeric-input",list:"tsn-years-options",disabled:!s.isOwner,onInput:c=>r.updateTsnDerived(a),onChange:c=>r.saveRowFieldChange(a,"Asignado TCN años","tsn")},null,40,N1),[[je,a.assignedTsnYears]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.consumedTsnHours=c,class:"cell-input numeric-input",disabled:!s.isOwner,onInput:c=>r.updateTsnDerived(a),onChange:c=>r.saveRowFieldChange(a,"Consumido TSN horas","tsn")},null,40,F1),[[je,a.consumedTsnHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.consumedTsnYears=c,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,O1),[[je,a.consumedTsnYears]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.remainingTboHours=c,class:ft(["cell-input numeric-input calculated-input",{"negative-input":r.isNegativeTboHours(a)}]),disabled:"",readonly:""},null,10,B1),[[je,a.remainingTboHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.remainingTboYears=c,class:ft(["cell-input numeric-input calculated-input",{"negative-input":r.isNegativeTboYears(a)}]),disabled:"",readonly:""},null,10,k1),[[je,a.remainingTboYears]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.remainingTsnHours=c,class:"cell-input numeric-input calculated-input",disabled:"",readonly:""},null,8,H1),[[je,a.remainingTsnHours]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.remainingTsnYears=c,class:ft(["cell-input numeric-input calculated-input",{"negative-input":r.isOverAssignedTcnYears(a)}]),disabled:"",readonly:""},null,10,V1),[[je,a.remainingTsnYears]])]),r.isApuRow(a)?(_e(),xe(at,{key:0},[f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.apuStartsTsn=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. APU TSN",onChange:c=>r.saveRowFieldChange(a,"Arranques TSN APU")},null,40,z1),[[je,a.apuStartsTsn]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.apuGasHoursTsn=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Gaso-horas APU TSN",onChange:c=>r.saveRowFieldChange(a,"Gaso-horas TSN APU")},null,40,G1),[[je,a.apuGasHoursTsn]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.apuStartsTbo=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. APU TBO",onChange:c=>r.saveRowFieldChange(a,"Arranques TBO APU")},null,40,W1),[[je,a.apuStartsTbo]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.apuGasHoursTbo=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Gaso-horas APU TBO",onChange:c=>r.saveRowFieldChange(a,"Gaso-horas TBO APU")},null,40,X1),[[je,a.apuGasHoursTbo]])])],64)):(_e(),xe(at,{key:1},[f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.motorStartsTsn=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. motor TSN",onChange:c=>r.saveRowFieldChange(a,"Arranques TSN de motores")},null,40,Y1),[[je,a.motorStartsTsn]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.gasHoursTsn=c,class:"cell-input numeric-input",disabled:!s.isOwner,onChange:c=>r.saveRowFieldChange(a,"Gaso-horas TSN")},null,40,q1),[[je,a.gasHoursTsn]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.motorStartsTbo=c,class:"cell-input numeric-input",disabled:!s.isOwner,placeholder:"Arr. motor TBO",onChange:c=>r.saveRowFieldChange(a,"Arranque TBO de motores")},null,40,K1),[[je,a.motorStartsTbo]])]),f("td",null,[$e(f("input",{"onUpdate:modelValue":c=>a.gasHoursTbo=c,class:"cell-input numeric-input",disabled:!s.isOwner,onChange:c=>r.saveRowFieldChange(a,"Gaso-horas TBO")},null,40,Z1),[[je,a.gasHoursTbo]])])],64)),f("td",null,[$e(f("textarea",{"onUpdate:modelValue":c=>a.notes=c,class:"cell-input notes-input",disabled:!s.isOwner,maxlength:"360",placeholder:"Notas del componente",onChange:c=>r.saveRowFieldChange(a,"Notas")},null,40,$1),[[je,a.notes]])]),f("td",null,[f("input",{value:r.tcnDue(a),class:ft(["cell-input calculated-input",{"negative-input":r.isExpiredTcnDue(a)}]),disabled:"",readonly:""},null,10,J1)]),f("td",null,[f("span",{class:ft(["status",r.statusClass(a)])},se(r.getStatusLabel(a)),3)]),f("td",null,[f("button",{class:"table-btn danger-btn",type:"button",disabled:!s.isOwner,onClick:c=>r.deleteRow(l)},[f("img",{class:"btn-icon",src:s.icons.delete,alt:"","aria-hidden":"true"},null,8,j1),e[129]||(e[129]=Ke("Eliminar",-1))],8,Q1)])],42,_1))),128))])])])],512)):ht("",!0),s.activeView==="alertas"?(_e(),xe("section",eA,[f("div",tA,[f("article",nA,[e[131]||(e[131]=f("p",null,"Overhaul Requerido",-1)),f("b",iA,se(r.fleetAlertMetrics.critical),1)]),f("article",sA,[e[132]||(e[132]=f("p",null,"Alertas Preventivas",-1)),f("b",rA,se(r.fleetAlertMetrics.alert),1)]),f("article",aA,[e[133]||(e[133]=f("p",null,"Proximos 90 dias",-1)),f("b",oA,se(r.fleetAlertMetrics.dueIn90),1)]),f("article",lA,[e[134]||(e[134]=f("p",null,"Proximos 180 dias",-1)),f("b",cA,se(r.fleetAlertMetrics.dueIn180),1)]),f("article",uA,[e[135]||(e[135]=f("p",null,"Riesgo Global",-1)),f("b",{style:qt({color:r.fleetRiskLabel.color})},se(r.fleetAlertMetrics.risk)+"%",5)])]),f("article",dA,[e[136]||(e[136]=f("h2",null,"Componentes en Alerta",-1)),e[137]||(e[137]=f("p",{class:"panel-sub"},"Alertas consolidadas de todas las aeronaves",-1)),f("ul",fA,[(_e(!0),xe(at,null,Ut(r.allAlertRows,a=>(_e(),xe("li",{key:a.key},[f("span",null,[f("strong",hA,se(a.aircraftCode),1),Ke(se(a.component),1)]),f("span",{class:ft(["date",a.className])},se(a.status),3)]))),128))])])])):ht("",!0),s.activeView==="calendario"?(_e(),xe("section",pA,[f("h2",mA,[f("img",{src:s.icons.due,alt:"","aria-hidden":"true"},null,8,gA),e[138]||(e[138]=Ke("Calendario de Vencimientos",-1))]),e[139]||(e[139]=f("p",{class:"panel-sub"},"Proximos controles por fecha",-1)),f("ul",_A,[(_e(!0),xe(at,null,Ut(r.dueEvents,a=>(_e(),xe("li",{key:a.key},[f("span",null,se(a.component),1),f("span",{class:ft(["date",a.className])},se(a.due),3)]))),128))])])):ht("",!0),s.activeView==="historial"?(_e(),xe("section",vA,[e[141]||(e[141]=f("div",{class:"table-title"},[f("div",null,[f("h2",null,"Historial"),f("p",{class:"panel-sub"},"Ultimos 20 cambios del sistema y registro de overhaul")])],-1)),f("div",xA,[(_e(!0),xe(at,null,Ut(r.recentChanges,a=>(_e(),xe("article",{key:a.id,class:"change-item"},[f("div",null,[f("strong",null,[Ke(se(a.action)+" ",1),a.aircraftCode?(_e(),xe("span",SA,se(a.aircraftCode),1)):ht("",!0)]),f("p",null,se(a.detail),1)]),f("span",null,se(r.formatChangeDate(a.timestamp)),1)]))),128)),r.recentChanges.length===0?(_e(),xe("p",bA,"Aun no hay cambios registrados.")):ht("",!0)]),e[142]||(e[142]=f("div",{class:"history-section-title"},"Historial de Overhaul",-1)),f("div",MA,[f("table",yA,[e[140]||(e[140]=f("thead",null,[f("tr",null,[f("th",null,"Componente"),f("th",null,"Serie"),f("th",null,"Fecha fabricacion"),f("th",null,"Taller"),f("th",null,"Ultimo Overhaul"),f("th",null,"Vencimiento"),f("th",null,"Estado")])],-1)),f("tbody",null,[(_e(!0),xe(at,null,Ut(r.historyRows,a=>(_e(),xe("tr",{key:a.key},[f("td",null,se(a.component),1),f("td",null,se(a.series),1),f("td",null,se(a.manufactureDate),1),f("td",null,se(a.workshop),1),f("td",null,se(a.overhaul),1),f("td",null,se(a.due),1),f("td",null,[f("span",{class:ft(["status",a.statusClass])},se(a.status),3)])]))),128))])])])])):ht("",!0),s.activeView==="papelera"?(_e(),xe("section",TA,[e[146]||(e[146]=f("div",{class:"table-title"},[f("div",null,[f("h2",null,"Papelera"),f("p",{class:"panel-sub"},"Elementos eliminados, disponibles por 30 dias")])],-1)),f("div",EA,[f("table",AA,[e[145]||(e[145]=f("thead",null,[f("tr",null,[f("th",null,"Tipo"),f("th",null,"Aeronave"),f("th",null,"Elemento"),f("th",null,"Eliminado"),f("th",null,"Expira"),f("th",null,"Accion")])],-1)),f("tbody",null,[(_e(!0),xe(at,null,Ut(r.trashRows,a=>(_e(),xe("tr",{key:a.id},[f("td",null,se(a.typeLabel),1),f("td",null,se(a.aircraftCode),1),f("td",null,se(a.name),1),f("td",null,se(r.formatChangeDate(a.deletedAt)),1),f("td",null,se(r.formatChangeDate(a.expiresAt)),1),f("td",null,[f("button",{class:"table-btn",type:"button",disabled:!s.isOwner,onClick:l=>r.restoreTrashItem(a.id)},[f("img",{class:"btn-icon",src:s.icons.restore,alt:"","aria-hidden":"true"},null,8,CA),e[143]||(e[143]=Ke("Restaurar",-1))],8,wA)])]))),128)),r.trashRows.length===0?(_e(),xe("tr",RA,[...e[144]||(e[144]=[f("td",{colspan:"6",class:"empty-cell"},"La papelera esta vacia.",-1)])])):ht("",!0)])])])])):ht("",!0)],64)):ht("",!0),e[154]||(e[154]=f("datalist",{id:"tsn-years-options"},[f("option",{value:"ON CONDITION"})],-1)),s.dashboardDetailOpen?(_e(),xe("div",{key:3,class:"dashboard-detail-overlay",onClick:e[66]||(e[66]=dt((...a)=>r.closeDashboardDetail&&r.closeDashboardDetail(...a),["self"]))},[f("section",PA,[f("div",DA,[f("div",null,[f("p",LA,se(r.currentAircraft?r.currentAircraft.code:"--"),1),f("h2",IA,se(r.dashboardDetailTitle),1)]),f("button",{class:"detail-close-btn",type:"button","aria-label":"Cerrar detalle",onClick:e[65]||(e[65]=(...a)=>r.closeDashboardDetail&&r.closeDashboardDetail(...a))},"×")]),f("div",UA,[f("span",null,[e[147]||(e[147]=Ke("Componentes: ",-1)),f("strong",null,se(r.dashboardDetailRows.length),1)]),f("span",null,[e[148]||(e[148]=Ke("Críticos: ",-1)),f("strong",null,se(r.metrics.critical),1)]),f("span",null,[e[149]||(e[149]=Ke("Alertas: ",-1)),f("strong",null,se(r.metrics.alert),1)]),f("span",null,[e[150]||(e[150]=Ke("Operativos: ",-1)),f("strong",null,se(r.metrics.ok),1)])]),f("div",NA,[e[151]||(e[151]=f("h3",null,"Componentes",-1)),r.dashboardDetailRows.length>0?(_e(),xe("div",FA,[(_e(!0),xe(at,null,Ut(r.dashboardDetailRows,a=>(_e(),xe("span",{key:`name-${a.key}`,class:ft(["dashboard-component-tag",a.statusClass])},se(a.component),3))),128))])):(_e(),xe("p",OA,"No hay componentes en esta caja."))]),f("div",BA,[f("table",kA,[e[153]||(e[153]=f("thead",null,[f("tr",null,[f("th",null,"Componente"),f("th",null,"Serie"),f("th",null,"Taller"),f("th",null,"Overhaul"),f("th",null,"Vencimiento"),f("th",null,"Asignado"),f("th",null,"Consumido"),f("th",null,"Remanente"),f("th",null,"Estado")])],-1)),f("tbody",null,[(_e(!0),xe(at,null,Ut(r.dashboardDetailRows,a=>(_e(),xe("tr",{key:a.key},[f("td",null,se(a.component),1),f("td",null,se(a.series),1),f("td",null,se(a.workshop),1),f("td",null,se(a.overhaul),1),f("td",null,se(a.due),1),f("td",null,se(a.assigned),1),f("td",null,se(a.consumed),1),f("td",null,se(a.remaining),1),f("td",null,[f("span",{class:ft(["status",a.statusClass])},se(a.status),3)])]))),128)),r.dashboardDetailRows.length===0?(_e(),xe("tr",HA,[...e[152]||(e[152]=[f("td",{colspan:"9",class:"empty-cell"},"No hay datos para mostrar.",-1)])])):ht("",!0)])])])])])):ht("",!0),f("footer",null,se(new Date().getFullYear())+" Sistema de Gestion de Recursos Aeronauticos · "+se(r.currentAircraft?r.currentAircraft.code:"PNP-501")+" · Todos los derechos reservados ",1)])])):(_e(),xe("section",Cy,[f("canvas",Ry,null,512),f("form",{class:"login-card",onSubmit:e[15]||(e[15]=dt((...a)=>r.signInWithEmail&&r.signInWithEmail(...a),["prevent"]))},[f("button",{class:"chip theme-toggle",type:"button","aria-label":s.theme==="dark"?"Activar modo día":"Activar modo noche","aria-pressed":s.theme==="light",onClick:e[0]||(e[0]=(...a)=>r.toggleTheme&&r.toggleTheme(...a))},se(s.theme==="dark"?"☀ Modo día":"☾ Modo noche"),9,Py),e[68]||(e[68]=f("div",{class:"login-brand"},[f("p",null,"DIVMAAER"),f("h1",null,"Control de Calidad")],-1)),e[69]||(e[69]=f("label",{for:"login-email"},"Correo",-1)),$e(f("input",{id:"login-email","onUpdate:modelValue":e[1]||(e[1]=a=>s.loginEmail=a),class:"login-input",type:"email",autocomplete:"username",placeholder:"correo@ejemplo.com",disabled:s.authBusy},null,8,Dy),[[je,s.loginEmail,void 0,{trim:!0}]]),e[70]||(e[70]=f("label",{for:"login-password"},"Contrasena",-1)),f("div",Ly,[$e(f("input",{id:"login-password","onUpdate:modelValue":e[2]||(e[2]=a=>s.loginPassword=a),class:"login-input",type:s.passwordVisible?"text":"password",autocomplete:"current-password",placeholder:"Contrasena",disabled:s.authBusy},null,8,Iy),[[hh,s.loginPassword]]),f("button",{class:"password-eye-btn",type:"button","aria-label":"Ver contrasena mientras se presiona",title:"Ver contrasena",disabled:s.authBusy,onMousedown:e[3]||(e[3]=dt((...a)=>r.showPassword&&r.showPassword(...a),["prevent"])),onMouseup:e[4]||(e[4]=(...a)=>r.hidePassword&&r.hidePassword(...a)),onMouseleave:e[5]||(e[5]=(...a)=>r.hidePassword&&r.hidePassword(...a)),onTouchstart:e[6]||(e[6]=dt((...a)=>r.showPassword&&r.showPassword(...a),["prevent"])),onTouchend:e[7]||(e[7]=(...a)=>r.hidePassword&&r.hidePassword(...a)),onTouchcancel:e[8]||(e[8]=(...a)=>r.hidePassword&&r.hidePassword(...a)),onKeydown:[e[9]||(e[9]=Ft(dt((...a)=>r.showPassword&&r.showPassword(...a),["prevent"]),["space"])),e[11]||(e[11]=Ft(dt((...a)=>r.showPassword&&r.showPassword(...a),["prevent"]),["enter"]))],onKeyup:[e[10]||(e[10]=Ft((...a)=>r.hidePassword&&r.hidePassword(...a),["space"])),e[12]||(e[12]=Ft((...a)=>r.hidePassword&&r.hidePassword(...a),["enter"]))]},[f("img",{class:"btn-icon",src:s.icons.eye,alt:"","aria-hidden":"true"},null,8,Ny)],40,Uy)]),f("div",Fy,[f("button",{class:"login-btn primary",type:"submit",disabled:s.authBusy||!s.authReady},[f("img",{class:"btn-icon",src:s.icons.login,alt:"","aria-hidden":"true"},null,8,By),Ke(" "+se(s.authBusy?"Procesando...":"Ingresar"),1)],8,Oy),f("button",{class:"login-btn",type:"button",disabled:s.authBusy||!s.authReady,onClick:e[13]||(e[13]=(...a)=>r.createEmailUser&&r.createEmailUser(...a))},[f("img",{class:"btn-icon",src:s.icons.user,alt:"","aria-hidden":"true"},null,8,Hy),e[67]||(e[67]=Ke(" Crear cuenta ",-1))],8,ky)]),f("button",{class:"login-link-btn",type:"button",disabled:s.authBusy||!s.authReady,onClick:e[14]||(e[14]=(...a)=>r.sendPasswordReset&&r.sendPasswordReset(...a))}," Restablecer contrasena ",8,Vy),f("p",{class:ft(["login-hint",{error:s.authHintError}])},se(s.authHint),3)],32)]))],2)}const zA=jh(wy,[["render",VA]]);sf(nf());zg(zA).mount("#app");
