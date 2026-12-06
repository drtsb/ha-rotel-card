/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$3=globalThis,e$2=t$3.ShadowRoot&&(void 0===t$3.ShadyCSS||t$3.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$5=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$3.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$5(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$4,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$4(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,i$1=t=>t,s$1=t$2.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$2=`lit$${Math.random().toFixed(9).slice(2)}$`,n$1="?"+o$2,r$3=`<${n$1}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r$3:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$2+x):s+o$2+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$2),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$2)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$2),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n$1)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$2,t+1));)d.push({type:7,index:l}),t+=o$2.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t$2.litHtmlPolyfillSupport;B?.(S,k),(t$2.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=t=>(e,o)=>{ void 0!==o?o.addInitializer(()=>{customElements.define(t,e);}):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$2=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t,true,r);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t,true,r);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$2(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r$1(r){return n({...r,state:true,attribute:false})}

var t,r;!function(e){e.language="language",e.system="system",e.comma_decimal="comma_decimal",e.decimal_comma="decimal_comma",e.space_comma="space_comma",e.none="none";}(t||(t={})),function(e){e.language="language",e.system="system",e.am_pm="12",e.twenty_four="24";}(r||(r={}));var ne=function(e,t,r,n){n=n||{},r=null==r?{}:r;var i=new Event(t,{bubbles:void 0===n.bubbles||n.bubbles,cancelable:Boolean(n.cancelable),composed:void 0===n.composed||n.composed});return i.detail=r,e.dispatchEvent(i),i};

var card$9 = {
	power_off: "Power off",
	power_on: "Power on",
	volume_down: "Volume down",
	volume_up: "Volume up",
	mute: "Mute",
	unmute: "Unmute",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUME",
	settings_title: "SETTINGS",
	source_select: "Select source",
	more_sources: "+{count} more",
	unavailable: "—",
	speakers: "SPEAKERS"
};
var settings$9 = {
	bass: "BASS",
	treble: "TREBLE",
	balance: "BALANCE",
	speakers_a: "SPEAKERS A",
	speakers_b: "SPEAKERS B",
	tone_bypass: "TONE BYPASS",
	dimmer: "DIMMER"
};
var editor$9 = {
	entity: "Entity",
	model: "Model",
	model_helper: "Model of the amplifier",
	theme: "Theme",
	volume_control: "Volume control",
	volume_control_knob: "Rotary knob",
	volume_control_slider: "Slider",
	show_settings: "Show settings panel",
	hide_volume: "Hide volume controls",
	theme_auto: "Auto (HA theme)",
	theme_silver: "Silver",
	theme_black: "Black",
	theme_champagne: "Champagne",
	theme_minimal: "Minimal",
	settings_entities: "Settings entities",
	bass_entity: "Bass entity",
	treble_entity: "Treble entity",
	balance_entity: "Balance entity",
	speakers_a_entity: "Speakers A entity",
	speakers_b_entity: "Speakers B entity",
	dimmer_entity: "Dimmer entity",
	tone_bypass_entity: "Tone Bypass entity",
	advanced_entities: "Advanced entities"
};
var state$9 = {
	on: "On",
	off: "Off",
	standby: "Standby",
	unavailable: "Unavailable"
};
var en = {
	card: card$9,
	settings: settings$9,
	editor: editor$9,
	state: state$9
};

var card$8 = {
	power_off: "Ausschalten",
	power_on: "Einschalten",
	volume_down: "Leiser",
	volume_up: "Lauter",
	mute: "Stummschalten",
	unmute: "Ton einschalten",
	volume_fixed: "VOL FIX",
	volume_label: "LAUTSTÄRKE",
	settings_title: "EINSTELLUNGEN",
	source_select: "Quelle wählen",
	more_sources: "+{count} weitere",
	unavailable: "—",
	speakers: "LAUTSPRECHER"
};
var settings$8 = {
	bass: "BASS",
	treble: "HÖHEN",
	balance: "BALANCE",
	speakers_a: "LAUTSPRECHER A",
	speakers_b: "LAUTSPRECHER B",
	tone_bypass: "TON BYPASS",
	dimmer: "DIMMER"
};
var editor$8 = {
	entity: "Entität",
	model: "Modell",
	model_helper: "Modell des Verstärkers",
	theme: "Design",
	volume_control: "Lautstärkeregelung",
	volume_control_knob: "Drehregler",
	volume_control_slider: "Schieberegler",
	show_settings: "Einstellungsbereich anzeigen",
	hide_volume: "Lautstärkeregelung ausblenden",
	theme_auto: "Automatisch (HA-Design)",
	theme_silver: "Silber",
	theme_black: "Schwarz",
	theme_champagne: "Champagner",
	theme_minimal: "Minimal",
	settings_entities: "Einstellungs-Entitäten",
	bass_entity: "Bass-Entität",
	treble_entity: "Höhen-Entität",
	balance_entity: "Balance-Entität",
	speakers_a_entity: "Lautsprecher A Entität",
	speakers_b_entity: "Lautsprecher B Entität",
	dimmer_entity: "Dimmer-Entität",
	tone_bypass_entity: "Tone Bypass Entität",
	advanced_entities: "Erweiterte Entitäten"
};
var state$8 = {
	on: "Ein",
	off: "Aus",
	standby: "Standby",
	unavailable: "Nicht verfügbar"
};
var de = {
	card: card$8,
	settings: settings$8,
	editor: editor$8,
	state: state$8
};

var card$7 = {
	power_off: "Éteindre",
	power_on: "Allumer",
	volume_down: "Baisser le volume",
	volume_up: "Augmenter le volume",
	mute: "Muet",
	unmute: "Réactiver le son",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUME",
	settings_title: "RÉGLAGES",
	source_select: "Sélectionner la source",
	more_sources: "+{count} de plus",
	unavailable: "—",
	speakers: "HAUT-PARLEURS"
};
var settings$7 = {
	bass: "BASS",
	treble: "AIGUS",
	balance: "BALANCE",
	speakers_a: "HAUT-PARLEURS A",
	speakers_b: "HAUT-PARLEURS B",
	tone_bypass: "BYPASS TONAL",
	dimmer: "VARIATEUR"
};
var editor$7 = {
	entity: "Entité",
	model: "Modèle",
	model_helper: "Modèle de l'amplificateur",
	theme: "Thème",
	volume_control: "Réglage du volume",
	volume_control_knob: "Bouton rotatif",
	volume_control_slider: "Curseur",
	show_settings: "Afficher le panneau de réglages",
	hide_volume: "Masquer les contrôles de volume",
	theme_auto: "Automatique (thème HA)",
	theme_silver: "Argent",
	theme_black: "Noir",
	theme_champagne: "Champagne",
	theme_minimal: "Minimal",
	settings_entities: "Entités de réglages",
	bass_entity: "Entité Bass",
	treble_entity: "Entité Aigus",
	balance_entity: "Entité Balance",
	speakers_a_entity: "Entité Haut-parleurs A",
	speakers_b_entity: "Entité Haut-parleurs B",
	dimmer_entity: "Entité Variateur",
	tone_bypass_entity: "Entité Bypass Tonal",
	advanced_entities: "Entités avancées"
};
var state$7 = {
	on: "Allumé",
	off: "Éteint",
	standby: "Veille",
	unavailable: "Indisponible"
};
var fr = {
	card: card$7,
	settings: settings$7,
	editor: editor$7,
	state: state$7
};

var card$6 = {
	power_off: "Apagar",
	power_on: "Encender",
	volume_down: "Bajar volumen",
	volume_up: "Subir volumen",
	mute: "Silenciar",
	unmute: "Activar sonido",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUMEN",
	settings_title: "AJUSTES",
	source_select: "Seleccionar fuente",
	more_sources: "+{count} más",
	unavailable: "—",
	speakers: "ALTAVOCES"
};
var settings$6 = {
	bass: "GRAVES",
	treble: "AGUDOS",
	balance: "BALANCE",
	speakers_a: "ALTAVOCES A",
	speakers_b: "ALTAVOCES B",
	tone_bypass: "BYPASS TONAL",
	dimmer: "DIMMER"
};
var editor$6 = {
	entity: "Entidad",
	model: "Modelo",
	model_helper: "Modelo del amplificador",
	theme: "Tema",
	volume_control: "Control de volumen",
	volume_control_knob: "Perilla giratoria",
	volume_control_slider: "Deslizador",
	show_settings: "Mostrar panel de ajustes",
	hide_volume: "Ocultar controles de volumen",
	theme_auto: "Automático (tema HA)",
	theme_silver: "Plata",
	theme_black: "Negro",
	theme_champagne: "Champán",
	theme_minimal: "Mínimo",
	settings_entities: "Entidades de ajustes",
	bass_entity: "Entidad Graves",
	treble_entity: "Entidad Agudos",
	balance_entity: "Entidad Balance",
	speakers_a_entity: "Entidad Altavoces A",
	speakers_b_entity: "Entidad Altavoces B",
	dimmer_entity: "Entidad Dimmer",
	tone_bypass_entity: "Entidad Bypass Tonal",
	advanced_entities: "Entidades avanzadas"
};
var state$6 = {
	on: "Encendido",
	off: "Apagado",
	standby: "En espera",
	unavailable: "No disponible"
};
var es = {
	card: card$6,
	settings: settings$6,
	editor: editor$6,
	state: state$6
};

var card$5 = {
	power_off: "Spegni",
	power_on: "Accendi",
	volume_down: "Abbassa volume",
	volume_up: "Alza volume",
	mute: "Muto",
	unmute: "Riattiva audio",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUME",
	settings_title: "IMPOSTAZIONI",
	source_select: "Seleziona sorgente",
	more_sources: "+{count} altro",
	unavailable: "—",
	speakers: "DIFFUSORI"
};
var settings$5 = {
	bass: "BASSI",
	treble: "ACUTI",
	balance: "BILANCIAMENTO",
	speakers_a: "DIFFUSORI A",
	speakers_b: "DIFFUSORI B",
	tone_bypass: "BYPASS TONALE",
	dimmer: "DIMMER"
};
var editor$5 = {
	entity: "Entità",
	model: "Modello",
	model_helper: "Modello dell'amplificatore",
	theme: "Tema",
	volume_control: "Controllo volume",
	volume_control_knob: "Manopola rotativa",
	volume_control_slider: "Cursore",
	show_settings: "Mostra pannello impostazioni",
	hide_volume: "Nascondi controlli volume",
	theme_auto: "Automatico (tema HA)",
	theme_silver: "Argento",
	theme_black: "Nero",
	theme_champagne: "Champagne",
	theme_minimal: "Minimale",
	settings_entities: "Entità impostazioni",
	bass_entity: "Entità Bassi",
	treble_entity: "Entità Acuti",
	balance_entity: "Entità Bilanciamento",
	speakers_a_entity: "Entità Diffusori A",
	speakers_b_entity: "Entità Diffusori B",
	dimmer_entity: "Entità Dimmer",
	tone_bypass_entity: "Entità Bypass Tonale",
	advanced_entities: "Entità avanzate"
};
var state$5 = {
	on: "Acceso",
	off: "Spento",
	standby: "Standby",
	unavailable: "Non disponibile"
};
var it = {
	card: card$5,
	settings: settings$5,
	editor: editor$5,
	state: state$5
};

var card$4 = {
	power_off: "Uitschakelen",
	power_on: "Insakelen",
	volume_down: "Volume verlagen",
	volume_up: "Volume verhogen",
	mute: "Dempen",
	unmute: "Geluid activeren",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUME",
	settings_title: "INSTELLINGEN",
	source_select: "Bron selecteren",
	more_sources: "+{count} meer",
	unavailable: "—",
	speakers: "LUIDSPREKERS"
};
var settings$4 = {
	bass: "BASS",
	treble: "HOOGTE",
	balance: "BALANS",
	speakers_a: "LUIDSPREKERS A",
	speakers_b: "LUIDSPREKERS B",
	tone_bypass: "TOON BYPASS",
	dimmer: "DIMMER"
};
var editor$4 = {
	entity: "Entiteit",
	model: "Model",
	model_helper: "Model van de versterker",
	theme: "Thema",
	volume_control: "Volumebediening",
	volume_control_knob: "Draaiknop",
	volume_control_slider: "Schuifregelaar",
	show_settings: "Instellingenpaneel tonen",
	hide_volume: "Volumebediening verbergen",
	theme_auto: "Automatisch (HA-thema)",
	theme_silver: "Zilver",
	theme_black: "Zwart",
	theme_champagne: "Champagne",
	theme_minimal: "Minimaal",
	settings_entities: "Instelling entiteiten",
	bass_entity: "Bas entiteit",
	treble_entity: "Hoogte entiteit",
	balance_entity: "Balans entiteit",
	speakers_a_entity: "Luidsprekers A entiteit",
	speakers_b_entity: "Luidsprekers B entiteit",
	dimmer_entity: "Dimmer entiteit",
	tone_bypass_entity: "Toon Bypass entiteit",
	advanced_entities: "Geavanceerde entiteiten"
};
var state$4 = {
	on: "Aan",
	off: "Uit",
	standby: "Standby",
	unavailable: "Niet beschikbaar"
};
var nl = {
	card: card$4,
	settings: settings$4,
	editor: editor$4,
	state: state$4
};

var card$3 = {
	power_off: "Wyłącz",
	power_on: "Włącz",
	volume_down: "Ciszej",
	volume_up: "Głośniej",
	mute: "Wycisz",
	unmute: "Przywróć dźwięk",
	volume_fixed: "VOL FIX",
	volume_label: "GŁOŚNOŚĆ",
	settings_title: "USTAWIENIA",
	source_select: "Wybierz źródło",
	more_sources: "+{count} więcej",
	unavailable: "—",
	speakers: "GŁOŚNIKI"
};
var settings$3 = {
	bass: "BASY",
	treble: "SOPRANY",
	balance: "BALANS",
	speakers_a: "GŁOŚNIKI A",
	speakers_b: "GŁOŚNIKI B",
	tone_bypass: "POMIJANIE TONU",
	dimmer: "DIMMER"
};
var editor$3 = {
	entity: "Encja",
	model: "Model",
	model_helper: "Model wzniacza",
	theme: "Motyw",
	volume_control: "Regulacja głośności",
	volume_control_knob: "Pokrętło",
	volume_control_slider: "Suwak",
	show_settings: "Pokaż panel ustawień",
	hide_volume: "Ukryj sterowanie głośnością",
	theme_auto: "Automatyczny (motyw HA)",
	theme_silver: "Srebrny",
	theme_black: "Czarny",
	theme_champagne: "Szampański",
	theme_minimal: "Minimalny",
	settings_entities: "Encje ustawień",
	bass_entity: "Encja basów",
	treble_entity: "Encja sopranów",
	balance_entity: "Encja balansu",
	speakers_a_entity: "Encja głośników A",
	speakers_b_entity: "Encja głośników B",
	dimmer_entity: "Encja dimmera",
	tone_bypass_entity: "Encja pomijania tonu",
	advanced_entities: "Zaawansowane encje"
};
var state$3 = {
	on: "Włączony",
	off: "Wyłączony",
	standby: "Tryb czuwania",
	unavailable: "Niedostępny"
};
var pl = {
	card: card$3,
	settings: settings$3,
	editor: editor$3,
	state: state$3
};

var card$2 = {
	power_off: "Desligar",
	power_on: "Ligar",
	volume_down: "Baixar volume",
	volume_up: "Aumentar volume",
	mute: "Silenciar",
	unmute: "Ativar som",
	volume_fixed: "VOL FIX",
	volume_label: "VOLUME",
	settings_title: "CONFIGURAÇÕES",
	source_select: "Selecionar fonte",
	more_sources: "+{count} mais",
	unavailable: "—",
	speakers: "ALTO-FALANTES"
};
var settings$2 = {
	bass: "GRAVES",
	treble: "AGUDOS",
	balance: "BALANÇO",
	speakers_a: "ALTO-FALANTES A",
	speakers_b: "ALTO-FALANTES B",
	tone_bypass: "BYPASS TONAL",
	dimmer: "DIMMER"
};
var editor$2 = {
	entity: "Entidade",
	model: "Modelo",
	model_helper: "Modelo do amplificador",
	theme: "Tema",
	volume_control: "Controle de volume",
	volume_control_knob: "Botão rotativo",
	volume_control_slider: "Deslizador",
	show_settings: "Mostrar painel de configurações",
	hide_volume: "Ocultar controles de volume",
	theme_auto: "Automático (tema HA)",
	theme_silver: "Prata",
	theme_black: "Preto",
	theme_champagne: "Champanhe",
	theme_minimal: "Mínimo",
	settings_entities: "Entidades de configurações",
	bass_entity: "Entidade Graves",
	treble_entity: "Entidade Agudos",
	balance_entity: "Entidade Balanço",
	speakers_a_entity: "Entidade Alto-falantes A",
	speakers_b_entity: "Entidade Alto-falantes B",
	dimmer_entity: "Entidade Dimmer",
	tone_bypass_entity: "Entidade Bypass Tonal",
	advanced_entities: "Entidades avançadas"
};
var state$2 = {
	on: "Ligado",
	off: "Desligado",
	standby: "Espera",
	unavailable: "Indisponível"
};
var pt = {
	card: card$2,
	settings: settings$2,
	editor: editor$2,
	state: state$2
};

var card$1 = {
	power_off: "关闭电源",
	power_on: "开启电源",
	volume_down: "降低音量",
	volume_up: "增加音量",
	mute: "静音",
	unmute: "取消静音",
	volume_fixed: "VOL FIX",
	volume_label: "音量",
	settings_title: "设置",
	source_select: "选择输入源",
	more_sources: "更多 {count} 个",
	unavailable: "—",
	speakers: "音箱"
};
var settings$1 = {
	bass: "低音",
	treble: "高音",
	balance: "声道平衡",
	speakers_a: "音箱 A",
	speakers_b: "音箱 B",
	tone_bypass: "音调直通",
	dimmer: "显示调光"
};
var editor$1 = {
	entity: "实体",
	model: "型号",
	model_helper: "放大器型号",
	theme: "主题",
	volume_control: "音量控制",
	volume_control_knob: "旋钮",
	volume_control_slider: "滑块",
	show_settings: "显示设置面板",
	hide_volume: "隐藏音量控制",
	theme_auto: "自动（HA 主题）",
	theme_silver: "银色",
	theme_black: "黑色",
	theme_champagne: "香槟金",
	theme_minimal: "极简",
	settings_entities: "设置实体",
	bass_entity: "低音实体",
	treble_entity: "高音实体",
	balance_entity: "平衡实体",
	speakers_a_entity: "音箱 A 实体",
	speakers_b_entity: "音箱 B 实体",
	dimmer_entity: "调光实体",
	tone_bypass_entity: "音调直通实体",
	advanced_entities: "高级实体"
};
var state$1 = {
	on: "开启",
	off: "关闭",
	standby: "待机",
	unavailable: "不可用"
};
var zhHans = {
	card: card$1,
	settings: settings$1,
	editor: editor$1,
	state: state$1
};

var card = {
	power_off: "Выключить",
	power_on: "Включить",
	volume_down: "Уменьшить громкость",
	volume_up: "Увеличить громкость",
	mute: "Без звука",
	unmute: "Включить звук",
	volume_fixed: "VOL FIX",
	volume_label: "ГРОМКОСТЬ",
	settings_title: "НАСТРОЙКИ",
	source_select: "Выбрать источник",
	more_sources: "+{count} ещё",
	unavailable: "—",
	speakers: "ДИНАМИКИ"
};
var settings = {
	bass: "БАСС",
	treble: "ВЫСОКИЕ",
	balance: "БАЛАНС",
	speakers_a: "ДИНАМИКИ A",
	speakers_b: "ДИНАМИКИ B",
	tone_bypass: "ОБХОД ТОНА",
	dimmer: "ДИММЕР"
};
var editor = {
	entity: "Сущность",
	model: "Модель",
	model_helper: "Модель усилителя",
	theme: "Тема",
	volume_control: "Регулятор громкости",
	volume_control_knob: "Круглая ручка",
	volume_control_slider: "Ползунок",
	show_settings: "Показать панель настроек",
	hide_volume: "Скрыть управление громкостью",
	theme_auto: "Авто (тема HA)",
	theme_silver: "Серебро",
	theme_black: "Чёрный",
	theme_champagne: "Шампань",
	theme_minimal: "Минимальный",
	settings_entities: "Сущности настроек",
	bass_entity: "Сущность басса",
	treble_entity: "Сущность высоких",
	balance_entity: "Сущность баланса",
	speakers_a_entity: "Сущность динамиков A",
	speakers_b_entity: "Сущность динамиков B",
	dimmer_entity: "Сущность диммера",
	tone_bypass_entity: "Сущность обхода тона",
	advanced_entities: "Расширенные сущности"
};
var state = {
	on: "Вкл",
	off: "Выкл",
	standby: "Ожидание",
	unavailable: "Недоступно"
};
var ru = {
	card: card,
	settings: settings,
	editor: editor,
	state: state
};

const languages = {
    en,
    de,
    fr,
    es,
    it,
    nl,
    pl,
    pt,
    "zh-Hans": zhHans,
    ru,
};
const FALLBACK_LANG = "en";
function normalizeLanguageCode(lang) {
    if (!lang)
        return FALLBACK_LANG;
    const exactMatch = lang;
    if (exactMatch in languages)
        return exactMatch;
    const lowerLang = lang.toLowerCase();
    const lowerExactMatch = lowerLang;
    if (lowerExactMatch in languages)
        return lowerExactMatch;
    const baseLang = lowerLang.split("-")[0];
    if (baseLang === "zh") {
        return "zh-Hans";
    }
    if (baseLang in languages)
        return baseLang;
    return FALLBACK_LANG;
}
function getLanguage(hass) {
    const lang = hass.locale?.language ?? hass.language ?? "en";
    return normalizeLanguageCode(lang);
}
function localize(hass, namespace, key, params) {
    const lang = getLanguage(hass);
    const dict = languages[lang] ?? languages[FALLBACK_LANG];
    const ns = dict[namespace];
    if (!ns)
        return key;
    let translation = ns[key];
    if (!translation) {
        const fallbackNs = languages[FALLBACK_LANG][namespace];
        translation = fallbackNs?.[key] ?? key;
    }
    return translation;
}

const AUTO_DISCOVER_KEYWORDS = {
    bass_entity: ["bass"],
    treble_entity: ["treble"],
    balance_entity: ["balance"],
    dimmer_entity: ["dimmer"],
    tone_bypass_entity: ["bypass", "tone_bypass"],
    speaker_a_entity: ["speaker_a", "speakers_a"],
    speaker_b_entity: ["speaker_b", "speakers_b"],
};
function discoverRelatedEntities(hass, mainEntityId) {
    if (!mainEntityId || !hass)
        return {};
    const entities = hass.entities;
    if (entities) {
        const mainEntry = entities[mainEntityId];
        const deviceId = mainEntry && typeof mainEntry === "object"
            ? mainEntry.device_id
            : undefined;
        if (deviceId) {
            const found = {};
            for (const [entityId, entry] of Object.entries(entities)) {
                if (!entry || typeof entry !== "object")
                    continue;
                const regEntry = entry;
                if (regEntry.device_id !== deviceId)
                    continue;
                const domain = String(entityId).split(".")[0];
                if (domain !== "number" && domain !== "switch" && domain !== "select")
                    continue;
                const translationKey = (regEntry.translation_key ?? "").toLowerCase();
                const originalName = (regEntry.original_name ?? "").toLowerCase();
                const entityIdLower = entityId.toLowerCase();
                for (const [rawKey, keywords] of Object.entries(AUTO_DISCOVER_KEYWORDS)) {
                    const key = rawKey;
                    if (found[key])
                        continue;
                    // All fields use case-insensitive substring match for consistency
                    const match = keywords.some((kw) => {
                        const kwLower = kw.toLowerCase();
                        return translationKey.includes(kwLower) ||
                            originalName.includes(kwLower) ||
                            entityIdLower.includes(kwLower);
                    });
                    if (match) {
                        found[key] = entityId;
                        break;
                    }
                }
            }
            return found;
        }
    }
    if (!hass?.states)
        return {};
    const prefix = mainEntityId.replace(/^media_player\./, "");
    const candidates = {
        bass_entity: [`number.${prefix}_bass`],
        treble_entity: [`number.${prefix}_treble`],
        balance_entity: [`number.${prefix}_balance`],
        dimmer_entity: [`select.${prefix}_dimmer`],
        tone_bypass_entity: [`switch.${prefix}_tone_bypass`],
        speaker_a_entity: [`switch.${prefix}_speaker_a`, `switch.${prefix}_speakers_a`],
        speaker_b_entity: [`switch.${prefix}_speaker_b`, `switch.${prefix}_speakers_b`],
    };
    const found = {};
    for (const [key, entityIds] of Object.entries(candidates)) {
        for (const entityId of entityIds) {
            const state = hass.states[entityId];
            if (state && state.state !== "unavailable" && state.state !== "unknown") {
                found[key] = entityId;
                break;
            }
        }
    }
    return found;
}

const INTEGRATION_DOMAIN = "rotel_control";
let RotelCardEditor = class RotelCardEditor extends i {
    constructor() {
        super(...arguments);
        this._discoveredEntities = {};
        this.computeLabel = (schema) => {
            if (!this.hass)
                return schema.name;
            const t = (key) => localize(this.hass, "editor", key);
            const name = schema.name;
            if (name.startsWith("settings_entities.")) {
                const entityKey = name.split(".")[1];
                return t(`${entityKey}_entity`);
            }
            return t(name);
        };
        this.computeHelper = (schema) => {
            if (!this.hass)
                return undefined;
            const t = (key) => localize(this.hass, "editor", key);
            const helperKey = `${schema.name}_helper`;
            const translation = t(helperKey);
            return translation !== helperKey ? translation : undefined;
        };
    }
    setConfig(config) {
        // Sync top-level entity fields into settings_entities for UI display
        // (card reads top-level first, but editor only shows settings_entities)
        const syncedConfig = { ...config };
        if (config.bass_entity !== undefined && !syncedConfig.settings_entities?.bass) {
            syncedConfig.settings_entities = { ...syncedConfig.settings_entities, bass: config.bass_entity };
        }
        if (config.treble_entity !== undefined && !syncedConfig.settings_entities?.treble) {
            syncedConfig.settings_entities = { ...syncedConfig.settings_entities, treble: config.treble_entity };
        }
        if (config.tone_bypass_entity !== undefined && !syncedConfig.settings_entities?.tone_bypass) {
            syncedConfig.settings_entities = { ...syncedConfig.settings_entities, tone_bypass: config.tone_bypass_entity };
        }
        if (config.speaker_a_entity !== undefined && !syncedConfig.settings_entities?.speakers_a) {
            syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_a: config.speaker_a_entity };
        }
        if (config.speaker_b_entity !== undefined && !syncedConfig.settings_entities?.speakers_b) {
            syncedConfig.settings_entities = { ...syncedConfig.settings_entities, speakers_b: config.speaker_b_entity };
        }
        this._config = syncedConfig;
        this._updateDiscoveredEntities();
    }
    _updateDiscoveredEntities() {
        const entity = this._config?.entity;
        if (entity && this.hass) {
            this._discoveredEntities = discoverRelatedEntities(this.hass, entity);
        }
        else {
            this._discoveredEntities = {};
        }
    }
    willUpdate(changedProperties) {
        if (changedProperties.has("_config")) {
            const oldConfig = changedProperties.get("_config");
            if (oldConfig?.entity !== this._config?.entity) {
                this._updateDiscoveredEntities();
            }
        }
        if (changedProperties.has("hass")) {
            // The entity registry can populate after the editor is first opened, so
            // refresh auto-discovered entities whenever hass.entities identity changes.
            const oldHass = changedProperties.get("hass");
            const newHass = this.hass;
            if (oldHass?.entities !== newHass?.entities) {
                this._updateDiscoveredEntities();
            }
        }
    }
    /**
     * Apply auto-discovered entities to a config object.
     * Only fills in top-level fields and settings_entities that are currently undefined.
     */
    _applyDiscoveredToConfig(config, discovered) {
        const result = { ...config };
        const childKeys = [
            "bass_entity", "treble_entity", "balance_entity",
            "dimmer_entity", "tone_bypass_entity",
            "speaker_a_entity", "speaker_b_entity",
        ];
        // Auto-fill top-level fields that are undefined
        for (const key of childKeys) {
            if (result[key] === undefined && discovered[key]) {
                result[key] = discovered[key];
            }
        }
        // Sync to settings_entities (only for fields that were auto-filled or already set)
        const synced = { ...(result.settings_entities ?? {}) };
        const mapping = {
            bass_entity: "bass", treble_entity: "treble", balance_entity: "balance",
            dimmer_entity: "dimmer", tone_bypass_entity: "tone_bypass",
            speaker_a_entity: "speakers_a", speaker_b_entity: "speakers_b",
        };
        for (const [topKey, nestedKey] of Object.entries(mapping)) {
            if (synced[nestedKey] === undefined && discovered[topKey]) {
                synced[nestedKey] = discovered[topKey];
            }
        }
        result.settings_entities = synced;
        return result;
    }
    /**
     * Remove values that were auto-discovered for the PREVIOUS main entity so a
     * fresh discovery can replace them. User-customized values (which differ from
     * the old auto-discovered ones) are preserved.
     */
    _clearAutoDiscovered(config, old) {
        const nestedToTop = {
            bass: "bass_entity",
            treble: "treble_entity",
            balance: "balance_entity",
            dimmer: "dimmer_entity",
            tone_bypass: "tone_bypass_entity",
            speakers_a: "speaker_a_entity",
            speakers_b: "speaker_b_entity",
        };
        if (config.settings_entities) {
            const cloned = { ...config.settings_entities };
            for (const [nestedKey, topKey] of Object.entries(nestedToTop)) {
                const oldVal = old[topKey];
                if (oldVal && cloned[nestedKey] === oldVal) {
                    delete cloned[nestedKey];
                }
            }
            config.settings_entities = cloned;
        }
        for (const topKey of Object.values(nestedToTop)) {
            const oldVal = old[topKey];
            if (oldVal && config[topKey] === oldVal) {
                config[topKey] = undefined;
            }
        }
    }
    valueChanged(ev) {
        if (!this._config)
            return;
        const value = ev.detail?.value;
        if (!value)
            return;
        // Deep merge: preserve settings_entities and other nested objects
        const newConfig = { ...this._config, ...value };
        if (this._config.settings_entities || value.settings_entities) {
            newConfig.settings_entities = { ...(this._config.settings_entities ?? {}), ...(value.settings_entities ?? {}) };
        }
        // Auto-fill related entities when main entity changes
        const entityChanged = !!newConfig.entity && newConfig.entity !== this._config?.entity;
        if (entityChanged) {
            const discovered = discoverRelatedEntities(this.hass, newConfig.entity);
            // Drop values auto-filled for the previous entity so the new discovery wins,
            // while keeping user-customized overrides intact.
            this._clearAutoDiscovered(newConfig, this._discoveredEntities);
            Object.assign(newConfig, this._applyDiscoveredToConfig(newConfig, discovered));
            // Keep _discoveredEntities in sync so the next entity change clears the right values
            // even if setConfig is not called immediately.
            this._discoveredEntities = discovered;
        }
        // Sync nested settings_entities back to top-level fields for backward compatibility
        // Normalize empty/whitespace strings to undefined so card's nullish coalescing works correctly
        if (newConfig.settings_entities) {
            const normalize = (val) => val == null || String(val).trim() === "" ? undefined : val;
            if (newConfig.settings_entities.bass !== undefined)
                newConfig.bass_entity = normalize(newConfig.settings_entities.bass);
            if (newConfig.settings_entities.treble !== undefined)
                newConfig.treble_entity = normalize(newConfig.settings_entities.treble);
            if (newConfig.settings_entities.tone_bypass !== undefined)
                newConfig.tone_bypass_entity = normalize(newConfig.settings_entities.tone_bypass);
            if (newConfig.settings_entities.speakers_a !== undefined)
                newConfig.speaker_a_entity = normalize(newConfig.settings_entities.speakers_a);
            if (newConfig.settings_entities.speakers_b !== undefined)
                newConfig.speaker_b_entity = normalize(newConfig.settings_entities.speakers_b);
        }
        ne(this, "config-changed", { config: newConfig });
    }
    _detectPlatform() {
        const entities = this.hass?.entities;
        const main = this._config?.entity;
        if (entities && main && entities[main]?.platform)
            return entities[main].platform;
        if (entities) {
            const found = Object.values(entities).find((e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN);
            if (found?.platform)
                return found.platform;
        }
        return undefined;
    }
    _hasDomainForPlatform(domain, platform) {
        const entities = this.hass?.entities;
        if (!entities || !platform)
            return false;
        const prefix = domain === "number" ? "number." : domain === "switch" ? "switch." : domain === "select" ? "select." : null;
        if (!prefix)
            return false;
        return Object.values(entities).some((e) => e?.platform === platform && (e?.entity_id ?? "").startsWith(prefix));
    }
    _childEntitySelector(domain, platform) {
        if (platform && this._hasDomainForPlatform(domain, platform)) {
            return { entity: { domain, integration: platform } };
        }
        return { entity: { domain } };
    }
    _getEntitySelector() {
        const entities = this.hass?.entities;
        if (entities === this._entitiesRef && this._entitySelectorCache) {
            return this._entitySelectorCache;
        }
        this._entitiesRef = entities;
        const hasRotelEntities = entities
            ? Object.values(entities).some((e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN)
            : false;
        this._entitySelectorCache = hasRotelEntities
            ? { entity: { domain: "media_player", integration: INTEGRATION_DOMAIN } }
            : { entity: { domain: "media_player" } };
        return this._entitySelectorCache;
    }
    render() {
        if (!this._config || !this.hass)
            return b ``;
        const showSettings = this._config.show_settings === true;
        const t = (key) => localize(this.hass, "editor", key);
        const themeOptions = [
            { value: "auto", label: t("theme_auto") },
            { value: "silver", label: t("theme_silver") },
            { value: "black", label: t("theme_black") },
            { value: "champagne", label: t("theme_champagne") },
            { value: "minimal", label: t("theme_minimal") },
        ];
        const volumeControlOptions = [
            { value: "knob", label: t("volume_control_knob") },
            { value: "slider", label: t("volume_control_slider") },
        ];
        const entitySelector = this._getEntitySelector();
        const schema = [
            { name: "entity", selector: entitySelector },
            {
                name: "theme",
                selector: {
                    select: {
                        options: themeOptions,
                        mode: "dropdown",
                    },
                },
            },
            {
                name: "volume_control",
                selector: {
                    select: {
                        options: volumeControlOptions,
                        mode: "dropdown",
                    },
                },
            },
            { name: "show_settings", selector: { boolean: {} } },
            { name: "hide_volume", selector: { boolean: {} } },
        ];
        const detectedPlatform = this._detectPlatform();
        const numberSelector = this._childEntitySelector("number", detectedPlatform);
        const switchSelector = this._childEntitySelector("switch", detectedPlatform);
        const selectSelector = this._childEntitySelector("select", detectedPlatform);
        if (showSettings) {
            schema.push({
                type: "expandable",
                name: "advanced_entities",
                title: t("advanced_entities"),
                schema: [
                    { name: "settings_entities.bass", selector: numberSelector },
                    { name: "settings_entities.treble", selector: numberSelector },
                    { name: "settings_entities.balance", selector: numberSelector },
                    { name: "settings_entities.speakers_a", selector: switchSelector },
                    { name: "settings_entities.speakers_b", selector: switchSelector },
                    { name: "settings_entities.dimmer", selector: selectSelector },
                    { name: "settings_entities.tone_bypass", selector: switchSelector },
                ],
            });
        }
        // Normalize the config before handing it to <ha-form> so that fields which
        // are undefined in a freshly-added card still show their real default value
        // in selects/toggles instead of appearing empty.
        const data = this._applyDiscoveredToConfig({
            ...this._config,
            theme: this._config.theme ?? "auto",
            volume_control: this._config.volume_control ?? "knob",
            show_settings: this._config.show_settings ?? false,
            hide_volume: this._config.hide_volume ?? false,
        }, this._discoveredEntities);
        return b `
      <ha-form
        .hass=${this.hass}
        .data=${data}
        .schema=${schema}
        .computeLabel=${this.computeLabel}
        .computeHelper=${this.computeHelper}
        @value-changed=${this.valueChanged}
      ></ha-form>
    `;
    }
    static get styles() {
        return i$3 `
      ha-form {
        display: block;
        padding: 16px;
      }
    `;
    }
};
__decorate([
    n({ attribute: false })
], RotelCardEditor.prototype, "hass", void 0);
__decorate([
    r$1()
], RotelCardEditor.prototype, "_config", void 0);
__decorate([
    r$1()
], RotelCardEditor.prototype, "_discoveredEntities", void 0);
RotelCardEditor = __decorate([
    t$1("rotel-card-editor")
], RotelCardEditor);
window.customCardEditors = window.customCardEditors || {};
window.customCardEditors["rotel-amplifier-card"] = "rotel-card-editor";

export { RotelCardEditor };
