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
    const dict = languages[lang];
    const ns = dict[namespace];
    if (!ns)
        return key;
    let translation = ns[key];
    if (!translation) {
        const fallbackNs = languages[FALLBACK_LANG][namespace];
        translation = fallbackNs?.[key] ?? key;
    }
    if (params) {
        translation = translation.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`));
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

/** Maximum volume in Rotel units (0–96 scale). */
const VOLUME_MAX = 96;
/** Debounce before sending volume changes to HA (protects the single Rotel TCP connection). */
const VOLUME_DEBOUNCE_MS = 175;
/** Debounce for tone controls (bass/treble) before sending to HA. */
const TONE_DEBOUNCE_MS = 175;
/** Tone control range: -10 .. +10 */
const TONE_MIN = -10;
const TONE_MAX = 10;
/** Knob rotation range: -135° .. +135° (0 at 12 o'clock) */
const KNOB_MIN_ANGLE = -135;
const KNOB_MAX_ANGLE = 135;
const FIXED_VOLUME_ATTRIBUTES = [
    "fixed_volume",
    "fixedVolume",
    "pass_through",
    "passThrough",
    "is_fixed_volume",
];
function isFixedVolumeActive(attrs) {
    for (const key of FIXED_VOLUME_ATTRIBUTES) {
        const value = attrs[key];
        if (typeof value === "string")
            return value !== "off" && value !== "false" && value !== "0";
        if (typeof value === "boolean")
            return value;
        if (typeof value === "number")
            return value !== 0;
    }
    return false;
}
let RotelAmplifierCard = class RotelAmplifierCard extends i {
    constructor() {
        super(...arguments);
        /** Local volume preview (0–96) shown while the knob is being dragged. */
        this._volumePreview = null;
        /** Debounce timer for source selection to avoid spamming HA */
        this._sourceSelectTimer = null;
        /** Debounce timer for volume changes coming from the rotary knob. */
        this._volumeDebounceTimer = null;
        /** Debounce timers for tone controls (bass/treble). */
        this._toneDebounceTimers = new Map();
        /** Pointer drag tracking for the rotary knob. */
        this._knobPointerId = null;
        this._knobStartY = 0;
        this._knobStartVolume = 0;
        /** Debounce timers for settings sliders */
        this._settingsDebounceTimers = new Map();
        /** Debounce timers for switch toggles (speaker A/B, tone bypass) to prevent rapid duplicate commands. */
        this._toggleDebounceTimers = new Map();
        /** Cached auto-discovered entities (updated each render) to avoid repeated discovery calls. */
        this._cachedAutoEntities = {};
        /** Cached tone bypass state (updated each render). */
        this._cachedToneBypassOn = false;
        // Tone knob pointer tracking - per-pointer state to support multi-touch
        this._toneKnobPointerState = new Map();
    }
    /**
     * Resolve the effective theme preset.
     *
     * When `theme` is omitted or set to "auto", follow the Home Assistant
     * dark/light mode: dark mode → "black", light mode → "silver".
     * An explicit preset (silver/black/champagne/minimal) is used as-is.
     */
    _resolveTheme() {
        const theme = this._config?.theme;
        if (!theme || theme === "auto") {
            const themes = this.hass?.themes;
            return themes?.darkMode === true ? "black" : "silver";
        }
        return theme;
    }
    /** Apply the resolved theme preset as data-theme attribute on host */
    _applyThemePreset() {
        this.setAttribute("data-theme", this._resolveTheme());
    }
    setConfig(config) {
        if (!config.entity)
            throw new Error("entity is required");
        this._config = config;
        // Invalidate cached auto-discovery on config change
        this._cachedAutoEntitiesForSize = undefined;
        // Apply theme immediately on config change (before first render)
        this._applyThemePreset();
    }
    getCardSize() {
        // Base size + settings panel if enabled and entities configured
        const baseSize = 4;
        if (this._config?.show_settings) {
            const settings = this._config.settings_entities ?? {};
            const auto = this._cachedAutoEntitiesForSize ?? (this._cachedAutoEntitiesForSize = this._autoDiscoverEntities());
            // Resolve entities the same way render() does: top-level ?? settings_entities ?? auto-discovery
            const bassEntity = this._config.bass_entity ?? settings.bass ?? auto.bass_entity;
            const trebleEntity = this._config.treble_entity ?? settings.treble ?? auto.treble_entity;
            const balanceEntity = settings.balance ?? auto.balance_entity;
            const toneBypassEntity = this._config.tone_bypass_entity ?? settings.tone_bypass ?? auto.tone_bypass_entity;
            const dimmerEntity = settings.dimmer ?? auto.dimmer_entity;
            const speakerAEntity = this._config.speaker_a_entity ?? settings.speakers_a ?? auto.speaker_a_entity;
            const speakerBEntity = this._config.speaker_b_entity ?? settings.speakers_b ?? auto.speaker_b_entity;
            let rows = 0;
            // Tone knobs row (bass, treble, balance)
            const hasToneKnobs = bassEntity || trebleEntity || balanceEntity;
            if (hasToneKnobs)
                rows += 1;
            // Second row (tone bypass, dimmer)
            const hasRow2 = toneBypassEntity || dimmerEntity;
            if (hasRow2)
                rows += 1;
            // Speaker block row
            const hasSpeakers = speakerAEntity || speakerBEntity;
            if (hasSpeakers)
                rows += 1;
            if (rows > 0)
                return baseSize + rows + 1; // +1 for settings header
        }
        return baseSize;
    }
    static getConfigElement() {
        return document.createElement("rotel-card-editor");
    }
    /**
     * Maps config.custom_theme_vars to inline CSS custom properties on the
     * root <ha-card> element so users can theme the card via YAML without
     * touching the source code.
     */
    applyThemeVariables() {
        const card = this.shadowRoot?.querySelector("ha-card");
        if (!card)
            return;
        const variables = this._config?.custom_theme_vars;
        if (!variables || typeof variables !== "object")
            return;
        for (const [name, value] of Object.entries(variables)) {
            card.style.setProperty(name, String(value));
        }
    }
    static getStubConfig(hass) {
        const INTEGRATION_DOMAIN = "rotel_control";
        let entity = "";
        if (hass) {
            const entities = hass.entities;
            if (entities) {
                const rotelEntities = Object.values(entities).filter((e) => e?.entity_id?.startsWith("media_player.") && e?.platform === INTEGRATION_DOMAIN);
                if (rotelEntities.length > 0) {
                    entity = rotelEntities[0].entity_id;
                }
            }
            if (!entity && hass.states) {
                const states = Object.keys(hass.states);
                const rotelMediaPlayers = states.filter((id) => id.startsWith("media_player.") && id.includes("rotel"));
                if (rotelMediaPlayers.length > 0) {
                    entity = rotelMediaPlayers[0];
                }
            }
            if (!entity && hass.states) {
                const states = Object.keys(hass.states);
                const mediaPlayers = states.filter((id) => id.startsWith("media_player."));
                if (mediaPlayers.length > 0) {
                    entity = mediaPlayers[0];
                }
            }
        }
        const result = {
            entity,
            show_name: true,
            show_volume: true,
            show_inputs: true,
            theme: "auto",
            volume_control: "knob",
            show_settings: false,
            hide_volume: false,
        };
        if (entity && hass) {
            const discovered = discoverRelatedEntities(hass, entity);
            Object.assign(result, discovered);
        }
        return result;
    }
    shouldUpdate(changed) {
        if (!this._config)
            return false;
        // Re-render on hass/config changes and on the local knob preview so the
        // VFD display and knob indicator update instantly while dragging.
        return changed.has("hass") || changed.has("_config") || changed.has("_volumePreview");
    }
    updated(changed) {
        super.updated(changed);
        if (changed.has("_config")) {
            this._applyThemePreset();
            this.applyThemeVariables();
            // Clear pending debounced settings so they do not fire on stale entities after a config change
            for (const timer of this._settingsDebounceTimers.values())
                clearTimeout(timer);
            this._settingsDebounceTimers.clear();
            for (const timer of this._toneDebounceTimers.values())
                clearTimeout(timer);
            this._toneDebounceTimers.clear();
        }
        else if (changed.has("hass")) {
            // Re-resolve the theme when hass changes so "auto" follows HA dark mode.
            this._applyThemePreset();
        }
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        if (this._sourceSelectTimer) {
            clearTimeout(this._sourceSelectTimer);
            this._sourceSelectTimer = null;
        }
        if (this._volumeDebounceTimer) {
            clearTimeout(this._volumeDebounceTimer);
            this._volumeDebounceTimer = null;
        }
        for (const timer of this._toneDebounceTimers.values()) {
            clearTimeout(timer);
        }
        this._toneDebounceTimers.clear();
        for (const timer of this._settingsDebounceTimers.values()) {
            clearTimeout(timer);
        }
        this._settingsDebounceTimers.clear();
        for (const timer of this._toggleDebounceTimers.values()) {
            clearTimeout(timer);
        }
        this._toggleDebounceTimers.clear();
        this._toneKnobPointerState.clear();
    }
    get _entity() {
        return this.hass?.states?.[this._config.entity];
    }
    get _fixedVolume() {
        return this._isVolumeFixed(this._entity);
    }
    /** Determine whether the active source has a fixed (pass-through) volume level. */
    _isVolumeFixed(stateObj) {
        const attrs = (stateObj?.attributes ?? {});
        // Primary: explicit boolean attribute from ha-rotel-integration >= 0.6.0
        if (attrs.is_volume_fixed === true)
            return true;
        // Secondary: list/map of fixed-volume sources
        const fixedSources = attrs.fixed_volume_sources ?? attrs.fixedVolumeSources ?? attrs.fixed_volume_inputs;
        const currentSource = attrs.source;
        if (Array.isArray(fixedSources) && currentSource != null && fixedSources.includes(currentSource))
            return true;
        if (fixedSources && typeof fixedSources === "object" && !Array.isArray(fixedSources) && currentSource != null && fixedSources[String(currentSource)] === true)
            return true;
        // Backward compat: manual config list of fixed sources
        const configFixed = this._config?.fixed_volume_sources;
        if (Array.isArray(configFixed) && currentSource != null && configFixed.includes(String(currentSource)))
            return true;
        // Legacy attribute-based detection
        return isFixedVolumeActive(attrs);
    }
    /**
     * Auto-discover tone/speaker entities linked to the main media_player.
     *
     * Resolution priority per entity:
     *  1. Explicit config override (this._config.* / settings_entities.*) —
     *     resolved by the caller via `??`, so auto-discovery never overrides it.
     *  2. device_id of the main entity via this.hass.entities (entity registry).
     *     All entities sharing the device_id are matched by domain (number/switch)
     *     and keywords in translation_key or entity_id.
     *  3. Fallback: prefix-based entity_id search in this.hass.states when
     *     this.hass.entities is unavailable (old HA versions / simplified mocks).
     */
    _autoDiscoverEntities() {
        return discoverRelatedEntities(this.hass, this._config?.entity ?? "");
    }
    _call(service, data = {}) {
        try {
            this.hass.callService("media_player", service, { entity_id: this._config.entity, ...data });
        }
        catch (err) {
            console.error(`[rotel-card] Failed to call media_player.${service}:`, err);
        }
    }
    _togglePower() { this._call("toggle"); }
    _mute() {
        const muted = this._entity?.attributes?.is_volume_muted;
        this._call("volume_mute", { is_volume_muted: !muted });
    }
    _selectSource(source) {
        // Debounce: ignore rapid clicks within 300ms
        if (this._sourceSelectTimer) {
            clearTimeout(this._sourceSelectTimer);
        }
        this._sourceSelectTimer = setTimeout(() => {
            this._call("select_source", { source });
            this._sourceSelectTimer = null;
        }, 300);
    }
    _setVolume(e) {
        if (this._volumeDisabled)
            return;
        const v = parseFloat(e.target.value);
        this._call("volume_set", { volume_level: v / VOLUME_MAX });
    }
    /** Whether the amplifier is powered on (not off/standby/unavailable). */
    get _isOn() {
        const state = this._entity?.state ?? "unavailable";
        return state !== "off" && state !== "standby" && state !== "unavailable";
    }
    /** Whether the volume control (knob or slider) is currently interactive. */
    get _volumeDisabled() {
        return this._fixedVolume || !this._isOn;
    }
    /** Effective volume in Rotel units (0–96), preferring the live drag preview. */
    get _effectiveVolume() {
        const attrs = this._entity?.attributes ?? {};
        const level = attrs.volume_level ?? 0;
        const base = Math.round(level * VOLUME_MAX);
        if (this._volumePreview !== null)
            return this._volumePreview;
        return base;
    }
    /** Clamp a raw value into the 0–96 Rotel range. */
    _clampVolume(value) {
        if (Number.isNaN(value))
            return 0;
        return Math.min(VOLUME_MAX, Math.max(0, Math.round(value)));
    }
    /** Update the local preview and schedule a debounced volume_set call. */
    _previewVolume(value) {
        if (this._volumeDisabled)
            return;
        const clamped = this._clampVolume(value);
        this._volumePreview = clamped;
        this._scheduleVolumeSet(clamped);
    }
    /** Debounced dispatch of volume_set to protect the single Rotel TCP connection. */
    _scheduleVolumeSet(volume) {
        if (this._volumeDebounceTimer) {
            clearTimeout(this._volumeDebounceTimer);
        }
        this._volumeDebounceTimer = setTimeout(() => {
            this._volumeDebounceTimer = null;
            if (this._fixedVolume || !this._isOn) {
                this._volumePreview = null;
                return;
            }
            this._call("volume_set", { volume_level: volume / VOLUME_MAX });
            // Clear the preview once committed — but keep it during an active drag so
            // the knob does not flicker back to the (not yet updated) hass value.
            if (this._knobPointerId === null) {
                this._volumePreview = null;
            }
        }, VOLUME_DEBOUNCE_MS);
    }
    _onKnobPointerDown(e) {
        if (this._volumeDisabled)
            return;
        const target = e.currentTarget;
        this._knobPointerId = e.pointerId;
        this._knobStartY = e.clientY;
        this._knobStartVolume = this._effectiveVolume;
        if (target) {
            try {
                target.setPointerCapture(e.pointerId);
            }
            catch {
                /* ignore capture errors in non-browser environments */
            }
        }
        e.preventDefault();
    }
    _onKnobPointerMove(e) {
        if (this._volumeDisabled || this._knobPointerId !== e.pointerId)
            return;
        // Upward drag increases volume; downward decreases. ~1.2 units per pixel.
        const delta = (this._knobStartY - e.clientY) * 1.2;
        this._previewVolume(this._knobStartVolume + delta);
        e.preventDefault();
    }
    _onKnobPointerUp(e) {
        if (this._knobPointerId !== e.pointerId)
            return;
        const target = e.currentTarget;
        try {
            target.releasePointerCapture(e.pointerId);
        }
        catch {
            /* ignore */
        }
        this._knobPointerId = null;
        // Flush any pending debounced change immediately on release.
        this._flushVolume();
    }
    /** Immediately dispatch the pending preview value (used on pointer release). */
    _flushVolume() {
        const hadPending = this._volumeDebounceTimer !== null;
        if (this._volumeDebounceTimer) {
            clearTimeout(this._volumeDebounceTimer);
            this._volumeDebounceTimer = null;
        }
        // Only send if the debounced call has not already fired, to avoid a
        // duplicate volume_set on the single Rotel TCP connection.
        if (hadPending && this._volumePreview !== null && !this._fixedVolume && this._isOn) {
            this._call("volume_set", { volume_level: this._volumePreview / VOLUME_MAX });
        }
        this._volumePreview = null;
    }
    _onKnobWheel(e) {
        if (this._volumeDisabled)
            return;
        e.preventDefault();
        const direction = e.deltaY < 0 ? 1 : -1;
        // Update the preview instantly; the debounced volume_set is scheduled so a
        // single wheel burst does not flood the Rotel TCP connection.
        this._previewVolume(this._effectiveVolume + direction);
    }
    /** Keyboard support for accessibility (Arrow/Page/Home/End). */
    _onKnobKeyDown(e) {
        if (this._volumeDisabled)
            return;
        let delta = 0;
        switch (e.key) {
            case "ArrowUp":
            case "ArrowRight":
                delta = 1;
                break;
            case "ArrowDown":
            case "ArrowLeft":
                delta = -1;
                break;
            case "PageUp":
                delta = 10;
                break;
            case "PageDown":
                delta = -10;
                break;
            case "Home":
                this._previewVolume(0);
                e.preventDefault();
                this._flushVolume();
                return;
            case "End":
                this._previewVolume(VOLUME_MAX);
                e.preventDefault();
                this._flushVolume();
                return;
            default:
                return;
        }
        e.preventDefault();
        this._previewVolume(this._effectiveVolume + delta);
        this._flushVolume();
    }
    /** Debounce helper for settings changes */
    _debounceSetting(entityId, callback, delay = 300) {
        const existing = this._settingsDebounceTimers.get(entityId);
        if (existing)
            clearTimeout(existing);
        const timer = setTimeout(() => {
            callback();
            this._settingsDebounceTimers.delete(entityId);
        }, delay);
        this._settingsDebounceTimers.set(entityId, timer);
    }
    _callSettingsService(domain, service, entityId, data = {}) {
        try {
            this.hass.callService(domain, service, { entity_id: entityId, ...data });
        }
        catch (err) {
            console.error(`[rotel-card] Failed to call ${domain}.${service} for ${entityId}:`, err);
        }
    }
    /** Toggle a switch entity directly without requiring an Event object. */
    _toggleSwitch(entityId, turnOn) {
        // Debounce guard: ignore rapid toggles on the same entity (protects single TCP connection)
        const existingToggleTimer = this._toggleDebounceTimers.get(entityId);
        if (existingToggleTimer)
            return;
        this._toggleDebounceTimers.set(entityId, setTimeout(() => {
            this._toggleDebounceTimers.delete(entityId);
        }, 300));
        // Read current state to avoid sending redundant commands if state changed externally
        const currentState = this.hass?.states?.[entityId]?.state;
        const isOn = currentState === "on";
        if (turnOn === isOn)
            return; // No-op if already in desired state
        this._callSettingsService("switch", turnOn ? "turn_on" : "turn_off", entityId);
    }
    /** Debounced number.set_value for bass/treble with 150-200ms delay. */
    _handleToneChange(entityId, value) {
        const clamped = Math.max(TONE_MIN, Math.min(TONE_MAX, Math.round(value)));
        const existing = this._toneDebounceTimers.get(entityId);
        if (existing)
            clearTimeout(existing);
        const timer = setTimeout(() => {
            this._callSettingsService("number", "set_value", entityId, { value: clamped });
            this._toneDebounceTimers.delete(entityId);
        }, TONE_DEBOUNCE_MS);
        this._toneDebounceTimers.set(entityId, timer);
    }
    /** Convert tone value (-10..+10) to knob angle (-135..+135). */
    _toneToAngle(value) {
        const clamped = Math.max(TONE_MIN, Math.min(TONE_MAX, value));
        return KNOB_MIN_ANGLE + ((clamped - TONE_MIN) / (TONE_MAX - TONE_MIN)) * (KNOB_MAX_ANGLE - KNOB_MIN_ANGLE);
    }
    /** Convert knob angle (-135..+135) to tone value (-10..+10). */
    _angleToTone(angle) {
        const clamped = Math.max(KNOB_MIN_ANGLE, Math.min(KNOB_MAX_ANGLE, angle));
        return Math.round(TONE_MIN + ((clamped - KNOB_MIN_ANGLE) / (KNOB_MAX_ANGLE - KNOB_MIN_ANGLE)) * (TONE_MAX - TONE_MIN));
    }
    render() {
        if (!this._config || !this.hass)
            return b ``;
        const e = this._entity;
        const state = e?.state ?? "unavailable";
        const attrs = e?.attributes ?? {};
        const volume = attrs.volume_level ?? 0;
        const effectiveVolume = this._effectiveVolume;
        const source = attrs.source ?? "—";
        const sources = attrs.source_list ?? [];
        const muted = !!attrs.is_volume_muted;
        const on = state !== "off" && state !== "standby" && state !== "unavailable";
        const fixedVolume = this._fixedVolume;
        const model = this._config.model || attrs.model || attrs.device_model || attrs.friendly_name || "";
        const settingsEntities = this._config.settings_entities ?? {};
        const showSettings = this._config.show_settings === true;
        // Auto-discover entities if not explicitly configured
        const autoEntities = this._autoDiscoverEntities();
        this._cachedAutoEntities = autoEntities;
        const bassEntity = this._config.bass_entity ?? settingsEntities.bass ?? autoEntities.bass_entity;
        const trebleEntity = this._config.treble_entity ?? settingsEntities.treble ?? autoEntities.treble_entity;
        const toneBypassEntity = this._config.tone_bypass_entity ?? settingsEntities.tone_bypass ?? autoEntities.tone_bypass_entity;
        const speakerAEntity = this._config.speaker_a_entity ?? settingsEntities.speakers_a ?? autoEntities.speaker_a_entity;
        const speakerBEntity = this._config.speaker_b_entity ?? settingsEntities.speakers_b ?? autoEntities.speaker_b_entity;
        const balanceEntity = settingsEntities.balance ?? autoEntities.balance_entity;
        this._cachedBalanceEntity = balanceEntity;
        const dimmerEntity = settingsEntities.dimmer ?? autoEntities.dimmer_entity;
        // Fetch settings entity states
        const bassState = bassEntity ? this.hass.states[bassEntity] : null;
        const trebleState = trebleEntity ? this.hass.states[trebleEntity] : null;
        const balanceState = balanceEntity ? this.hass.states[balanceEntity] : null;
        const speakersAState = speakerAEntity ? this.hass.states[speakerAEntity] : null;
        const speakersBState = speakerBEntity ? this.hass.states[speakerBEntity] : null;
        const dimmerState = dimmerEntity ? this.hass.states[dimmerEntity] : null;
        const toneBypassState = toneBypassEntity ? this.hass.states[toneBypassEntity] : null;
        // Cache tone bypass state for this render to avoid repeated auto-discovery calls
        this._cachedToneBypassOn = toneBypassState?.state === "on";
        // Check if any settings entities are actually configured and available
        const configuredSettings = [
            bassState, trebleState, balanceState,
            toneBypassState, dimmerState,
            speakersAState, speakersBState
        ].filter(Boolean);
        const hasSettingsToShow = showSettings && configuredSettings.length > 0;
        // Limit to 12 sources (2 rows × 6 columns) as per the CSS grid
        const displaySources = sources.slice(0, 12);
        const hasMoreSources = sources.length > 12;
        const t = (ns, key, params) => localize(this.hass, ns, key, params);
        return b `
      <ha-card>
        <div class="wrap">
          <div class="header">
            <div class="brand-group">
              <span class="brand">ROTEL</span>
              ${model ? b `<span class="model">${model}</span>` : ""}
            </div>
            <div class="header-controls">
              <button
                class="rotel-btn mute ${muted ? "muted" : ""} ${(fixedVolume || !on) ? "disabled" : ""}"
                aria-label=${muted ? t("card", "unmute") : t("card", "mute")}
                ?disabled=${fixedVolume || !on}
                @click=${this._mute}
              >
                <ha-icon icon="mdi:volume-off" class="mute-icon"></ha-icon>
              </button>
              <button
                class="rotel-btn power ${on ? "on" : "off"}"
                aria-label=${on ? t("card", "power_off") : t("card", "power_on")}
                @click=${this._togglePower}
              >
                <ha-icon icon="mdi:power" class="power-icon"></ha-icon>
              </button>
            </div>
          </div>
            <div class="volume">
              <div class="vfd-display ${on ? "" : "off"}" aria-label=${`${source} ${this._volumeStatus(this.hass, volume, muted, fixedVolume)}`}>
                <div class="vfd-line1">
                  <span class="vfd-source">${source.toUpperCase()}</span>
                  <span class="vfd-volume">${this._volumeStatusFromValue(this.hass, effectiveVolume, muted, fixedVolume)}</span>
                </div>
                <div class="vfd-line2">${this._renderVfdLine2(this.hass, on, toneBypassState, bassState, trebleState)}</div>
              </div>
              ${this._renderVolumeControl(effectiveVolume, fixedVolume, on)}
            </div>
          <div class="rotel-panel">
            <div class="source-grid">
              ${displaySources.map((s) => b `
                  <div class="source-item ${s === source ? "active" : ""}">
                    <span class="source-label">${s}</span>
                    <div class="source-led" aria-hidden="true"></div>
                    <button
                      class="rotel-btn ${!on ? "disabled" : ""}"
                      aria-label=${t("card", "source_select", { source: s })}
                      ?disabled=${!on}
                      @click=${() => this._selectSource(s)}
                    ></button>
                  </div>
              `)}
            </div>
            ${hasMoreSources ? b `
              <div class="source-truncation" aria-live="polite">
                ${t("card", "more_sources", { count: sources.length - 12 })}
              </div>
            ` : ""}
            </div>
            ${showSettings && (speakerAEntity || speakerBEntity) ? this._renderSpeakersBlock(speakerAEntity, speakersAState, speakerBEntity, speakersBState, on, t) : ""}
            ${hasSettingsToShow ? b `
              <div class="settings-panel">
                <div class="settings-header">
                  <span class="settings-title">${t("card", "settings_title")}</span>
                </div>
                <div class="settings-grid">
                  ${this._renderToneKnob(t("settings", "bass"), bassState, bassEntity, true, this._cachedToneBypassOn)}
                  ${this._renderToneKnob(t("settings", "treble"), trebleState, trebleEntity, true, this._cachedToneBypassOn)}
                  ${this._renderToneKnob(t("settings", "balance"), balanceState, balanceEntity, false, this._cachedToneBypassOn)}
                </div>
                ${(toneBypassEntity || dimmerEntity) ? b `
                  <div class="settings-row2">
                    ${toneBypassState && toneBypassEntity
            ? this._renderToneBypassButton(toneBypassState, toneBypassEntity, on)
            : A}
                    ${this._renderDimmerSetting(t("settings", "dimmer"), dimmerState, dimmerEntity)}
                  </div>
                ` : A}
              </div>
            ` : ""}
        </div>
      </ha-card>
    `;
    }
    _volumeStatus(hass, volume, muted, fixedVolume) {
        return this._volumeStatusFromValue(hass, Math.round(volume * 96), muted, fixedVolume);
    }
    /** Volume status string from an already-computed 0–96 value. */
    _volumeStatusFromValue(hass, volume, muted, fixedVolume) {
        if (muted)
            return localize(hass, "card", "mute").toUpperCase();
        if (fixedVolume)
            return localize(hass, "card", "volume_fixed").toUpperCase();
        return `VOL ${Math.round(volume)}`;
    }
    /** Render either the rotary knob or the classic slider based on config. */
    _renderVolumeControl(effectiveVolume, fixedVolume, on) {
        // When "hide volume" is enabled, omit the control entirely in every mode
        // (knob/slider) so no empty gap is left in the layout.
        if (this._config?.hide_volume === true)
            return A;
        const disabled = fixedVolume || !on;
        const mode = this._config?.volume_control ?? "knob";
        if (mode === "slider") {
            return b `
        <input class="volume-slider" type="range" min="0" max=${VOLUME_MAX} step="1"
          .value=${String(effectiveVolume)}
          ?disabled=${disabled} @input=${this._setVolume} />
      `;
        }
        return this._renderKnob(effectiveVolume, disabled);
    }
    /** Render the Rotel RA-1572 style rotary volume knob (SVG + pointer/wheel). */
    _renderKnob(effectiveVolume, disabled) {
        const clamped = this._clampVolume(effectiveVolume);
        const fraction = clamped / VOLUME_MAX;
        // Rotation range: -135° (min) .. +135° (max)
        const angle = -135 + fraction * 270;
        const radius = 52;
        const circumference = 2 * Math.PI * radius;
        const arc = circumference * 0.75; // 270° of the 360° ring is the active track
        const dash = arc * fraction;
        return b `
      <div
        class="knob ${disabled ? "disabled" : ""}"
        role="slider"
        tabindex="0"
        aria-valuemin=${0}
        aria-valuemax=${VOLUME_MAX}
        aria-valuenow=${clamped}
        aria-disabled=${disabled ? "true" : "false"}
        @pointerdown=${this._onKnobPointerDown}
        @pointermove=${this._onKnobPointerMove}
        @pointerup=${this._onKnobPointerUp}
        @pointercancel=${this._onKnobPointerUp}
        @wheel=${this._onKnobWheel}
        @keydown=${this._onKnobKeyDown}
      >
        <svg class="knob-svg" viewBox="0 0 120 120" aria-hidden="true">
          <defs>
            <radialGradient id="knob-metal" cx="38%" cy="32%" r="75%">
              <stop offset="0%" stop-color="var(--knob-highlight, #f4f4f4)"></stop>
              <stop offset="55%" stop-color="var(--knob-mid, #c2c2c2)"></stop>
              <stop offset="100%" stop-color="var(--knob-low, #8a8a8a)"></stop>
            </radialGradient>
          </defs>
          <!-- Recessed blue halo ring track -->
          <circle class="knob-ring-track" cx="60" cy="60" r=${radius}
            fill="none" stroke-width="6"
            stroke-dasharray=${`${arc} ${circumference}`}></circle>
          <!-- Active progress arc -->
          <circle class="knob-ring-progress" cx="60" cy="60" r=${radius}
            fill="none" stroke-width="6"
            stroke-dasharray=${`${dash} ${circumference}`}></circle>
          <!-- Metal knob body -->
          <circle class="knob-body" cx="60" cy="60" r="44" fill="url(#knob-metal)"></circle>
          <!-- Indicator mark, rotated with the volume -->
          <g class="knob-indicator" transform=${`rotate(${angle} 60 60)`}>
            <rect class="knob-mark" x="58" y="20" width="4" height="14" rx="2"></rect>
          </g>
        </svg>
      </div>
    `;
    }
    _formatToneValue(value) {
        if (value > 0)
            return `+${value}`;
        if (value < 0)
            return String(value);
        return "0";
    }
    /** Resolve the tone-bypass entity from config (top-level or grouped settings) or auto-discovery. */
    _getToneBypassEntity() {
        return this._config?.tone_bypass_entity ?? this._config?.settings_entities?.tone_bypass ?? this._autoDiscoverEntities().tone_bypass_entity;
    }
    /** Whether tone bypass is currently engaged (disables the tone knobs). */
    _isToneBypassOn() {
        const entityId = this._getToneBypassEntity();
        if (!entityId)
            return false;
        const state = this.hass?.states?.[entityId];
        return state?.state === "on";
    }
    /** Render the SPEAKERS A/B block with compact metal buttons and blue LEDs. */
    _renderSpeakersBlock(speakerAEntity, speakerAState, speakerBEntity, speakerBState, on, t) {
        if (!speakerAEntity && !speakerBEntity)
            return b ``;
        const speakerAOn = speakerAState?.state === "on" && on;
        const speakerBOn = speakerBState?.state === "on" && on;
        const speakerAUnavailable = speakerAState?.state === "unavailable" || speakerAState?.state === "unknown";
        const speakerBUnavailable = speakerBState?.state === "unavailable" || speakerBState?.state === "unknown";
        const speakerADisabled = !on || speakerAUnavailable;
        const speakerBDisabled = !on || speakerBUnavailable;
        return b `
      <div class="speakers-block">
        <div class="speakers-label">${t("card", "speakers")}</div>
        <div class="speakers-buttons">
          ${speakerAEntity ? b `
            <div class="speaker-item ${speakerAOn ? "active" : ""}">
              <span class="source-label">A</span>
              <div class="source-led" aria-hidden="true"></div>
              <button
                class="rotel-btn speaker-btn ${speakerAOn ? "active" : ""} ${speakerADisabled ? "disabled" : ""}"
                aria-label=${t("card", "source_select", { source: "A" })}
                aria-pressed=${speakerAOn}
                ?disabled=${speakerADisabled}
                @click=${() => this._toggleSwitch(speakerAEntity, !speakerAOn)}
              ></button>
            </div>
          ` : ""}
          ${speakerBEntity ? b `
            <div class="speaker-item ${speakerBOn ? "active" : ""}">
              <span class="source-label">B</span>
              <div class="source-led" aria-hidden="true"></div>
              <button
                class="rotel-btn speaker-btn ${speakerBOn ? "active" : ""} ${speakerBDisabled ? "disabled" : ""}"
                aria-label=${t("card", "source_select", { source: "B" })}
                aria-pressed=${speakerBOn}
                ?disabled=${speakerBDisabled}
                @click=${() => this._toggleSwitch(speakerBEntity, !speakerBOn)}
              ></button>
            </div>
          ` : ""}
        </div>
      </div>
    `;
    }
    /** Render a compact metal tone knob (Bass/Treble/Balance) with bipolar SVG arc. */
    _renderToneKnob(label, stateObj, entityId, bypassAffected = true, toneBypassOn) {
        if (!stateObj || !entityId)
            return A;
        const bypassOn = toneBypassOn !== undefined ? toneBypassOn : this._isToneBypassOn();
        const toneBypassActive = bypassAffected && bypassOn;
        const on = this._isOn;
        const disabled = toneBypassActive || !on;
        const unavailable = stateObj.state === "unavailable" || stateObj.state === "unknown";
        const value = Number(stateObj.state);
        const isNaNValue = Number.isNaN(value);
        const angle = this._toneToAngle(isNaNValue ? 0 : value);
        // Knob dimensions
        const radius = 54;
        const strokeWidth = 6;
        const trackRadius = radius - strokeWidth / 2;
        const circumference = 2 * Math.PI * trackRadius;
        const sweepAngle = 270; // -135 to +135
        const arcLength = (sweepAngle / 360) * circumference;
        // Calculate arc for value (0 at 12 o'clock = -90° in SVG)
        // Value -10 = -135° (left), 0 = 0° (12 o'clock), +10 = +135° (right)
        let valueArc = 0;
        let valueArcOffset = 0;
        if (!isNaNValue && value !== 0) {
            const valueAngle = this._toneToAngle(value);
            const startAngle = KNOB_MIN_ANGLE; // -135°
            const endAngle = valueAngle;
            const sweep = endAngle - startAngle;
            valueArc = (Math.abs(sweep) / sweepAngle) * arcLength;
            // For negative values, offset so arc is drawn counter-clockwise from 12 o'clock
            if (value < 0) {
                valueArcOffset = valueArc - circumference;
            }
        }
        // Arc transform for value arc: rotate so 0° is at 12 o'clock (SVG -90°)
        const valueArcTransform = `rotate(-90 ${radius} ${radius})`;
        // Track transform: start at SVG 135° (our -135° = left), sweep 270° clockwise
        const trackTransform = `rotate(135 ${radius} ${radius})`;
        const displayValue = isNaNValue ? "—" : this._formatToneValue(value);
        const unavailLabel = localize(this.hass, "card", "unavailable");
        const trackRadiusPx = trackRadius;
        const trackDashArray = `${arcLength} ${circumference}`;
        const angleTransform = `rotate(${angle} ${radius} ${radius})`;
        // Render SVG separately to avoid parser issues
        const svg = this._renderToneKnobSvg(radius, trackRadiusPx, strokeWidth, valueArcTransform, trackTransform, trackDashArray, angleTransform, isNaNValue, value, valueArc, circumference, valueArcOffset, angle);
        return b `
      <div class="setting-item tone-knob-item ${unavailable ? "unavailable" : ""} ${disabled ? "disabled" : ""}">
        <div class="tone-knob-wrapper" ?data-disabled=${disabled}>
          <div
            class="tone-knob ${disabled ? "disabled" : ""}"
            role="slider"
            tabindex=${disabled ? "-1" : "0"}
            aria-valuemin=${TONE_MIN}
            aria-valuemax=${TONE_MAX}
            aria-valuenow=${isNaNValue ? 0 : value}
            aria-disabled=${disabled ? "true" : "false"}
            aria-label=${label}
            @pointerdown=${(e) => this._onToneKnobPointerDown(e, entityId, value)}
            @pointermove=${(e) => this._onToneKnobPointerMove(e)}
            @pointerup=${(e) => this._onToneKnobPointerUp(e)}
            @pointercancel=${(e) => this._onToneKnobPointerUp(e)}
            @wheel=${(e) => this._onToneKnobWheel(e, entityId, value)}
            @keydown=${(e) => this._onToneKnobKeyDown(e, entityId, value)}
          >
            ${svg}
          </div>
        </div>
        <div class="tone-knob-label">${label}</div>
        <div class="tone-knob-value">${unavailable ? unavailLabel : displayValue}</div>
      </div>
    `;
    }
    _renderToneBypassButton(toneBypassState, toneBypassEntity, on) {
        return b `
      <div class="tone-bypass-wrapper">
        <button
          class="tone-bypass-btn ${toneBypassState.state === "on" ? "active" : ""} ${!on ? "disabled" : ""}"
          aria-label=${localize(this.hass, "settings", "tone_bypass")}
          aria-pressed=${toneBypassState.state === "on"}
          ?disabled=${!on}
          @click=${() => this._toggleSwitch(toneBypassEntity, toneBypassState.state !== "on")}
        >
          <span class="tone-bypass-label">${localize(this.hass, "settings", "tone_bypass")}</span>
          <div class="tone-bypass-led" aria-hidden="true"></div>
        </button>
      </div>
    `;
    }
    _renderToneKnobSvg(radius, trackRadius, strokeWidth, valueArcTransform, trackTransform, trackDashArray, angleTransform, isNaNValue, value, valueArc, circumference, valueArcOffset, angle) {
        const valueArcHtml = !isNaNValue && value !== 0
            ? b `
          <circle class="tone-knob-value-arc ${value > 0 ? "positive" : "negative"}"
            cx=${radius} cy=${radius} r=${trackRadius}
            fill="none" stroke-width=${strokeWidth}
            stroke-dasharray=${`${valueArc} ${circumference}`}
            stroke-dashoffset=${valueArcOffset}
            transform=${valueArcTransform}></circle>
        `
            : A;
        return b `
      <svg class="tone-knob-svg" viewBox="0 0 ${radius * 2} ${radius * 2}" aria-hidden="true">
        <defs>
          <radialGradient id="tone-knob-metal" cx="38%" cy="32%" r="75%">
            <stop offset="0%" stop-color="var(--knob-highlight, #f4f4f4)"></stop>
            <stop offset="55%" stop-color="var(--knob-mid, #c2c2c2)"></stop>
            <stop offset="100%" stop-color="var(--knob-low, #8a8a8a)"></stop>
          </radialGradient>
        </defs>
        <!-- Track ring (recessed) -->
        <circle class="tone-knob-track" cx=${radius} cy=${radius} r=${trackRadius}
          fill="none" stroke-width=${strokeWidth}
          stroke-dasharray=${trackDashArray}
          transform=${trackTransform}></circle>
        <!-- Value arc (bipolar: left for negative, right for positive) -->
        ${valueArcHtml}
        <!-- Knob body -->
        <circle class="tone-knob-body" cx=${radius} cy=${radius} r="40" fill="url(#tone-knob-metal)"></circle>
        <!-- Indicator mark -->
        <g class="tone-knob-indicator" transform=${angleTransform}>
          <rect class="tone-knob-mark" x=${radius - 2} y="16" width="4" height="18" rx="2"></rect>
        </g>
      </svg>
    `;
    }
    _onToneKnobPointerDown(e, entityId, currentValue) {
        if (!entityId || !this._config)
            return;
        const on = this._isOn;
        const balanceEntity = this._cachedBalanceEntity;
        const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
        if (!on || toneBypassApplies)
            return;
        const target = e.currentTarget;
        this._toneKnobPointerState.set(e.pointerId, {
            entityId,
            startY: e.clientY,
            startValue: currentValue,
        });
        if (target) {
            try {
                target.setPointerCapture(e.pointerId);
            }
            catch { /* ignore */ }
        }
        e.preventDefault();
    }
    _onToneKnobPointerMove(e) {
        const state = this._toneKnobPointerState.get(e.pointerId);
        if (!state)
            return;
        // Guard: if startY is 0, pointerdown wasn't properly captured
        if (state.startY === 0)
            return;
        // Vertical drag: up increases, down decreases
        const deltaY = state.startY - e.clientY;
        // Map pixel delta to angle delta (approx 1.5 degrees per pixel)
        const angleDelta = deltaY * 1.5;
        const newAngle = Math.max(KNOB_MIN_ANGLE, Math.min(KNOB_MAX_ANGLE, this._toneToAngle(state.startValue) + angleDelta));
        const newValue = this._angleToTone(newAngle);
        this._handleToneChange(state.entityId, newValue);
        e.preventDefault();
    }
    _onToneKnobPointerUp(e) {
        this._toneKnobPointerState.delete(e.pointerId);
    }
    _onToneKnobWheel(e, entityId, currentValue) {
        if (!entityId || !this._config)
            return;
        const on = this._isOn;
        const balanceEntity = this._cachedBalanceEntity;
        const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
        if (!on || toneBypassApplies)
            return;
        e.preventDefault();
        // Read current value from HA state (fresh), not from render-time closure
        const stateObj = this.hass?.states?.[entityId];
        if (!stateObj)
            return;
        const currentValueFresh = Number(stateObj.state);
        const isNaNValue = Number.isNaN(currentValueFresh);
        const value = isNaNValue ? 0 : currentValueFresh;
        const step = stateObj.attributes?.step ?? 1;
        const direction = e.deltaY < 0 ? 1 : -1;
        const newValue = Math.max(TONE_MIN, Math.min(TONE_MAX, value + direction * step));
        this._handleToneChange(entityId, newValue);
    }
    _onToneKnobKeyDown(e, entityId, currentValue) {
        if (!entityId || !this._config)
            return;
        const on = this._isOn;
        const balanceEntity = this._cachedBalanceEntity;
        const toneBypassApplies = entityId !== balanceEntity && this._cachedToneBypassOn;
        if (!on || toneBypassApplies)
            return;
        // Read current value from HA state (fresh), not from render-time closure
        const stateObj = this.hass?.states?.[entityId];
        if (!stateObj)
            return;
        const currentValueFresh = Number(stateObj.state);
        const isNaNValue = Number.isNaN(currentValueFresh);
        const value = isNaNValue ? 0 : currentValueFresh;
        const step = stateObj.attributes?.step ?? 1;
        let delta = 0;
        switch (e.key) {
            case "ArrowUp":
            case "ArrowRight":
                delta = step;
                break;
            case "ArrowDown":
            case "ArrowLeft":
                delta = -step;
                break;
            case "PageUp":
                delta = 5 * step;
                break;
            case "PageDown":
                delta = -5 * step;
                break;
            case "Home":
                this._handleToneChange(entityId, 0);
                e.preventDefault();
                return;
            case "End":
                this._handleToneChange(entityId, TONE_MAX);
                e.preventDefault();
                return;
            default:
                return;
        }
        e.preventDefault();
        const newValue = Math.max(TONE_MIN, Math.min(TONE_MAX, value + delta));
        this._handleToneChange(entityId, newValue);
    }
    _renderVfdLine2(hass, on, toneBypassState, bassState, trebleState) {
        if (!on) {
            return b `<div class="vfd-line2"></div>`;
        }
        const toneBypassOn = toneBypassState?.state === "on";
        const bass = bassState ? Number(bassState.state) : NaN;
        const treble = trebleState ? Number(trebleState.state) : NaN;
        const bassOk = bassState &&
            bassState.state !== "unavailable" &&
            bassState.state !== "unknown" &&
            !Number.isNaN(bass);
        const trebleOk = trebleState &&
            trebleState.state !== "unavailable" &&
            trebleState.state !== "unknown" &&
            !Number.isNaN(treble);
        if (toneBypassOn) {
            return b `<div class="vfd-line2 vfd-line2--center"><span class="vfd-tone">${localize(hass, "settings", "tone_bypass")}</span></div>`;
        }
        if (bassOk && trebleOk) {
            return b `
        <div class="vfd-line2">
          <span class="vfd-bass">BASS ${this._formatToneValue(bass)}</span>
          <span class="vfd-treble">TREB ${this._formatToneValue(treble)}</span>
        </div>
      `;
        }
        return b `<div class="vfd-line2 vfd-line2--center"><span class="vfd-ready">READY</span></div>`;
    }
    /** Render a compact Hi-Fi dimmer stepper (− value +) replacing the HA select. */
    _renderDimmerSetting(label, stateObj, entityId) {
        if (!stateObj || !entityId)
            return b ``;
        const unavailable = stateObj.state === "unavailable" || stateObj.state === "unknown";
        const optionsRaw = stateObj.attributes?.options;
        const options = Array.isArray(optionsRaw) ? optionsRaw : [];
        const currentIndex = options.indexOf(stateObj.state);
        const unavailLabel = localize(this.hass, "card", "unavailable");
        const disabled = unavailable || !this._isOn || options.length === 0;
        // Allow navigation when current state is not in options (treat as unknown position)
        const canPrev = !disabled && (currentIndex > 0 || currentIndex === -1);
        const canNext = !disabled && (currentIndex >= 0 && currentIndex < options.length - 1 || currentIndex === -1);
        return b `
      <div class="setting-item dimmer-item ${unavailable ? "unavailable" : ""}">
        <div class="setting-label">${label}</div>
        <div class="dimmer-control" @keydown=${(e) => this._onDimmerKeyDown(e, entityId)}>
          <button
            class="dimmer-btn"
            aria-label=${`${label} −`}
            ?disabled=${!canPrev}
            @click=${() => this._selectDimmer(entityId, "prev")}
          >−</button>
          <span class="setting-value">${unavailable ? unavailLabel : stateObj.state}</span>
          <button
            class="dimmer-btn"
            aria-label=${`${label} +`}
            ?disabled=${!canNext}
            @click=${() => this._selectDimmer(entityId, "next")}
          >+</button>
        </div>
      </div>
    `;
    }
    /** Send a dimmer option change (debounced to protect the single TCP connection). */
    _selectDimmer(entityId, direction) {
        this._debounceSetting(entityId, () => {
            const stateObj = this.hass?.states?.[entityId];
            if (!stateObj)
                return;
            const optionsRaw = stateObj.attributes?.options;
            const options = Array.isArray(optionsRaw) ? optionsRaw : [];
            if (options.length === 0)
                return;
            const currentIndex = options.indexOf(stateObj.state);
            let targetIndex;
            if (currentIndex === -1) {
                targetIndex = direction === "prev" ? 0 : options.length - 1;
            }
            else {
                targetIndex = direction === "prev" ? currentIndex - 1 : currentIndex + 1;
            }
            if (targetIndex < 0 || targetIndex >= options.length)
                return;
            this._callSettingsService("select", "select_option", entityId, { option: options[targetIndex] });
        });
    }
    /** Handle keyboard navigation for dimmer stepper (ArrowLeft/Right). */
    _onDimmerKeyDown(e, entityId) {
        if (e.key === "ArrowRight") {
            e.preventDefault();
            this._selectDimmer(entityId, "next");
        }
        else if (e.key === "ArrowLeft") {
            e.preventDefault();
            this._selectDimmer(entityId, "prev");
        }
    }
    static get styles() {
        return i$3 `
      :host { display: block; }

      /* Theme presets via data-theme attribute */
      :host([data-theme="silver"]) {
        --rotel-bg: linear-gradient(145deg, #e8e8e8, #d0d0d0);
        --rotel-text: #1a1a1a;
        --rotel-text-muted: #555;
        --rotel-border: #bbb;
        --rotel-accent: #c9a227;
        --rotel-display-text: #c9a227;
        --rotel-button-color: #f0f0f0;
        --rotel-border-button: #ccc;
        --rotel-icon-color: #333;
        --rotel-display-bg: linear-gradient(135deg, #f5f5f5, #e0e0e0);
        --rotel-panel-bg: linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%);
        --rotel-panel-text: #333;
        --rotel-settings-bg: linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%);
        --rotel-settings-border: #bbb;
        --tone-knob-positive: #1e90ff;
        --tone-knob-positive-glow: rgba(30, 144, 255, 0.85);
        --tone-knob-negative: #ff4444;
        --tone-knob-negative-glow: rgba(255, 68, 68, 0.85);
      }
      :host([data-theme="black"]) {
        --rotel-bg: linear-gradient(145deg, #1a1a1a, #0d0d0d);
        --rotel-text: #e0e0e0;
        --rotel-text-muted: #888;
        --rotel-border: #333;
        --rotel-accent: #c9a227;
        --rotel-display-text: #c9a227;
        --rotel-button-color: #2a2a2a;
        --rotel-border-button: #444;
        --rotel-icon-color: #cfcfcf;
        --rotel-display-bg: transparent;
        --rotel-panel-bg: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
        --rotel-panel-text: #e0e0e0;
        --rotel-settings-bg: linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%);
        --rotel-settings-border: #333;
        --tone-knob-positive: #4da6ff;
        --tone-knob-positive-glow: rgba(77, 166, 255, 0.7);
        --tone-knob-negative: #ff6b6b;
        --tone-knob-negative-glow: rgba(255, 107, 107, 0.7);
      }
      :host([data-theme="champagne"]) {
        --rotel-bg: linear-gradient(145deg, #f5e6d3, #e8d4bc);
        --rotel-text: #2d2520;
        --rotel-text-muted: #6b5b4f;
        --rotel-border: #d4c4b0;
        --rotel-accent: #b8860b;
        --rotel-display-text: #b8860b;
        --rotel-button-color: #f0e0d0;
        --rotel-border-button: #d4c4b0;
        --rotel-icon-color: #4a3c30;
        --rotel-display-bg: linear-gradient(135deg, #faf0e6, #f0e0d0);
        --rotel-panel-bg: linear-gradient(135deg, #e8d4bc 0%, #dcc0a8 100%);
        --rotel-panel-text: #2d2520;
        --rotel-settings-bg: linear-gradient(135deg, #f5e6d3 0%, #e8d4bc 100%);
        --rotel-settings-border: #d4c4b0;
        --tone-knob-positive: #3a7bc8;
        --tone-knob-positive-glow: rgba(58, 123, 200, 0.8);
        --tone-knob-negative: #c0392b;
        --tone-knob-negative-glow: rgba(192, 57, 43, 0.8);
      }
      :host([data-theme="minimal"]) {
        --rotel-bg: var(--card-background-color, #ffffff);
        --rotel-text: var(--primary-text-color, #212121);
        --rotel-text-muted: var(--secondary-text-color, #757575);
        --rotel-border: var(--divider-color, #e0e0e0);
        --rotel-accent: var(--primary-color, #1976d2);
        --rotel-display-text: var(--primary-color, #1976d2);
        --rotel-button-color: var(--card-background-color, #ffffff);
        --rotel-border-button: var(--divider-color, #e0e0e0);
        --rotel-icon-color: var(--primary-text-color, #212121);
        --rotel-display-bg: transparent;
        --rotel-panel-bg: var(--card-background-color, #ffffff);
        --rotel-panel-text: var(--primary-text-color, #212121);
        --rotel-settings-bg: var(--card-background-color, #ffffff);
        --rotel-settings-border: var(--divider-color, #e0e0e0);
        --tone-knob-positive: var(--primary-color, #1976d2);
        --tone-knob-positive-glow: rgba(25, 118, 210, 0.6);
        --tone-knob-negative: var(--error-color, #d32f2f);
        --tone-knob-negative-glow: rgba(211, 47, 47, 0.6);
      }

      ha-card {
        background: var(--rotel-bg);
        color: var(--rotel-text);
        border: 1px solid var(--rotel-border);
        border-radius: 12px;
        padding: 16px;
        font-family: "Roboto", sans-serif;
      }
.wrap { display: flex; flex-direction: column; gap: 0.75rem; }
      .header { display: flex; justify-content: space-between; align-items: center; }
      .brand { font-size: 1.25rem; font-weight: 700; letter-spacing: 0.25rem; color: var(--rotel-accent, #c9a227); }
      .brand-group { display: flex; align-items: baseline; gap: 0.625rem; }
      .model { font-size: 0.75rem; letter-spacing: 1px; color: var(--rotel-text-muted, var(--secondary-text-color, #888)); }
      .header-controls {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .header .rotel-btn {
        width: 38px;
        height: 38px;
        min-width: 38px;
        min-height: 38px;
      }
      .header .rotel-btn ha-icon {
        width: 22px;
        height: 22px;
      }
      .header-controls .rotel-btn.power.on .power-icon { color: var(--success-color, green); filter: drop-shadow(0 0 6px rgba(0, 200, 0, 0.6)); }
      .header-controls .rotel-btn.power.off .power-icon { color: var(--error-color, red); filter: drop-shadow(0 0 6px rgba(200, 0, 0, 0.6)); }
      .header-controls .rotel-btn.mute.muted .mute-icon { color: #f5c518; filter: drop-shadow(0 0 6px rgba(255, 204, 0, 0.7)); }
      .header-controls .rotel-btn.mute:not(.muted) .mute-icon { color: var(--rotel-text-muted, #555); }
      .header-controls .rotel-btn[disabled] { opacity: 0.5; cursor: not-allowed; }
      .volume { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; }

      /* Two-line VFD display imitating Rotel amplifiers (e.g. RA-1572) */
      .vfd-display {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        width: 100%;
        max-width: 380px;
        margin: 0 auto;
        box-sizing: border-box;
        background: #070a0d;
        border: 1px solid #141b23;
        border-radius: 6px;
        box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.9);
        padding: 0.5rem 0.75rem;
        min-height: 80px;
        color: #4deeea;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        font-size: 21px;
        font-weight: 500;
        letter-spacing: 2.5px;
        text-transform: uppercase;
        line-height: 1.3;
        position: relative;
        overflow: hidden;
      }
      .vfd-display::after {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: 6px;
        pointer-events: none;
        z-index: 1;
        background-image: radial-gradient(circle, rgba(77, 238, 234, 0.10) 1px, transparent 1px);
        background-size: 8px 8px;
      }
      .vfd-line1,
      .vfd-line2 {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        width: 100%;
        gap: 16px;
        position: relative;
        z-index: 2;
      }
      .vfd-line2.vfd-line2--center {
        justify-content: center;
      }
      .vfd-source,
      .vfd-volume,
      .vfd-bass,
      .vfd-treble,
      .vfd-tone,
      .vfd-ready {
        text-shadow: 0 0 6px rgba(56, 217, 255, 0.65);
      }

      /* Display off / standby – fully extinguished dark glass, no text or glow */
      .vfd-display.off {
        background: #040709;
        border-color: #0c141c;
        color: #040709;
        text-shadow: none;
      }
      .vfd-display.off::after {
        background-image: none;
      }
      .vfd-display.off .vfd-line1,
      .vfd-display.off .vfd-line2 {
        visibility: hidden;
        opacity: 0;
        text-shadow: none;
      }

      /* Minimal theme – flat Home Assistant style without heavy shadows */
      :host([data-theme="minimal"]) .vfd-display {
        background: transparent;
        border: 1px solid var(--rotel-border, var(--divider-color, #e0e0e0));
        border-radius: 4px;
        box-shadow: none;
        background-image: none;
      }
      :host([data-theme="minimal"]) .vfd-display::after {
        background-image: none;
      }
      :host([data-theme="minimal"]) .vfd-display.off {
        background: transparent;
      }
      :host([data-theme="minimal"]) .vfd-source,
      :host([data-theme="minimal"]) .vfd-volume,
      :host([data-theme="minimal"]) .vfd-bass,
      :host([data-theme="minimal"]) .vfd-treble,
      :host([data-theme="minimal"]) .vfd-tone,
      :host([data-theme="minimal"]) .vfd-ready {
        color: var(--rotel-display-text, var(--primary-color, #1976d2));
        text-shadow: none;
      }
      input[type=range] { width: 100%; }
      input[type=range][disabled] { opacity: 0.4; cursor: not-allowed; }

      /* Rotary volume knob (Rotel RA-1572 style) */
      .knob {
        width: 108px;
        height: 108px;
        touch-action: none;
        cursor: ns-resize;
        user-select: none;
        -webkit-user-select: none;
        outline: none;
      }
      .knob:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 4px;
        border-radius: 50%;
      }
      .knob-svg { width: 100%; height: 100%; display: block; }
      .knob-ring-track {
        stroke: #0a1a2a;
        stroke-linecap: round;
        transform: rotate(135deg);
        transform-origin: 60px 60px;
      }
      .knob-ring-progress {
        stroke: #1e90ff;
        stroke-linecap: round;
        transform: rotate(135deg);
        transform-origin: 60px 60px;
        filter: drop-shadow(0 0 3px rgba(30, 144, 255, 0.85));
        transition: stroke-dasharray 0.08s linear;
      }
      .knob-body {
        stroke: var(--rotel-border, #999);
        stroke-width: 1;
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
      }
      .knob-mark { fill: var(--rotel-accent, #c9a227); }
      .knob.disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
      .knob.disabled .knob-ring-progress {
        stroke: #2a4a66;
        filter: none;
      }
      .knob.disabled .knob-mark { fill: var(--rotel-text-muted, #888); }

      /* Theme-specific knob metal gradients */
      :host([data-theme="black"]) {
        --knob-highlight: #4a4a4a;
        --knob-mid: #2a2a2a;
        --knob-low: #111111;
      }
      :host([data-theme="champagne"]) {
        --knob-highlight: #f7ead6;
        --knob-mid: #d8bd97;
        --knob-low: #a9895f;
      }
      :host([data-theme="minimal"]) {
        --knob-highlight: #ffffff;
        --knob-mid: #f0f0f0;
        --knob-low: #d0d0d0;
      }

      /* Rotel-style source selector panel */
      .rotel-panel {
        background: var(--rotel-panel-bg, linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%));
        padding: 1.5rem;
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.8),
                    inset 0 -1px 2px rgba(0, 0, 0, 0.2);
      }
      .source-grid {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        row-gap: 1.25rem;
        column-gap: 0.625rem;
        justify-items: center;
      }
      .source-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .source-label {
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        letter-spacing: 0.5px;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }
      .source-led {
        width: 0.375rem;
        height: 0.375rem;
        border-radius: 50%;
        background: var(--rotel-text-muted, #2a2a2a);
        box-shadow: inset 0 1px 2px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.4);
        transition: all 0.3s ease;
      }
      .source-item.active .source-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
      .rotel-btn {
        position: relative;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 50%;
        border: none;
        outline: none;
        cursor: pointer;
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 0.25rem 0.3125rem rgba(0,0,0,0.3), inset 0 0.125rem 0.1875rem rgba(255,255,255,0.9), inset 0 -0.125rem 0.1875rem rgba(0,0,0,0.2);
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .rotel-btn::before {
        content: '';
        position: absolute;
        top: -0.1875rem;
        left: -0.1875rem;
        right: -0.1875rem;
        bottom: -0.1875rem;
        border-radius: 50%;
        background: var(--rotel-border-button, linear-gradient(135deg, #999 0%, #e6e6e6 100%));
        z-index: -1;
        box-shadow: 0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.8);
      }
      .rotel-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 0.1875rem 0.3125rem rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .rotel-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .rotel-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }
      .source-truncation {
        margin-top: 1rem;
        text-align: center;
        font-size: 0.75rem;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
      }

      /* Settings panel */
      .settings-panel {
        background: var(--rotel-settings-bg, linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%));
        border: 1px solid var(--rotel-settings-border, var(--rotel-border, #333));
        border-radius: var(--ha-card-border-radius, 12px);
        padding: 1rem;
        margin-top: 0.5rem;
      }
      .settings-header {
        margin-bottom: 1rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--rotel-border, #333);
      }
      .settings-title {
        font-size: 0.6875rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: var(--rotel-accent, #c9a227);
        text-transform: uppercase;
      }
      .settings-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
        justify-items: center;
        gap: 16px;
      }
      .settings-row2 {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 1rem 1.5rem;
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--rotel-border, #333);
      }
      .setting-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .setting-label {
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
        text-transform: uppercase;
        text-align: center;
      }
      .setting-value {
        font-size: 1rem;
        font-weight: 300;
        color: var(--rotel-display-text, #c9a227);
        text-align: center;
      }
      .setting-item > * {
        width: 100%;
      }
      .setting-item.unavailable {
        opacity: 0.5;
        pointer-events: none;
      }
      .setting-item.unavailable .setting-value {
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
      }

      /* Dimmer stepper (Hi-Fi compact control) */
      .dimmer-control {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        width: auto;
      }
      .dimmer-control .setting-value {
        min-width: 3.5rem;
        text-align: center;
      }
      .dimmer-btn {
        width: 1.75rem;
        height: 1.75rem;
        min-width: 1.75rem;
        border-radius: 50%;
        border: none;
        outline: none;
        cursor: pointer;
        font-size: 0.875rem;
        line-height: 1;
        color: var(--rotel-icon-color, #333);
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 0.25rem 0.3125rem rgba(0,0,0,0.3), inset 0 0.125rem 0.1875rem rgba(255,255,255,0.9), inset 0 -0.125rem 0.1875rem rgba(0,0,0,0.2);
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .dimmer-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 0.1875rem 0.3125rem rgba(0,0,0,0.5), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .dimmer-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .dimmer-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }

      /* SPEAKERS A/B block – compact panel matching the source selector */
      .speakers-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
        padding: 1rem 1.5rem;
        background: var(--rotel-panel-bg, linear-gradient(135deg, #d4d4d4 0%, #b8b8b8 100%));
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.8),
                    inset 0 -1px 2px rgba(0, 0, 0, 0.2);
      }
      .speakers-label {
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.6);
      }
      .speakers-buttons {
        display: flex;
        gap: 1.5rem;
      }
      .speaker-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.375rem;
      }
      .speaker-item .source-label,
      .speaker-item .source-led {
        pointer-events: none;
      }
      .speaker-item.active .source-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
      .speaker-btn {
        flex-shrink: 0;
      }

      /* Tone knobs (Bass/Treble/Balance) */
      .tone-knob-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
      }
      .tone-knob-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
      }
      .tone-knob {
        width: 64px;
        height: 64px;
        touch-action: none;
        cursor: ns-resize;
        user-select: none;
        -webkit-user-select: none;
        outline: none;
      }
      .tone-knob:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 4px;
        border-radius: 50%;
      }
      .tone-knob.disabled {
        cursor: not-allowed;
        opacity: 0.55;
      }
      .tone-knob-svg { width: 100%; height: 100%; display: block; }
      .tone-knob-track {
        stroke: #0a1a2a;
        stroke-linecap: round;
      }
      .tone-knob-value-arc {
        stroke-linecap: round;
        filter: drop-shadow(0 0 3px var(--tone-knob-positive-glow, rgba(30, 144, 255, 0.85)));
        transition: stroke-dasharray 0.08s linear;
      }
      .tone-knob-value-arc.positive {
        stroke: var(--tone-knob-positive, #1e90ff); /* Blue for positive (boost) */
      }
      .tone-knob-value-arc.negative {
        stroke: var(--tone-knob-negative, #ff4444); /* Red for negative (cut) */
        filter: drop-shadow(0 0 3px var(--tone-knob-negative-glow, rgba(255, 68, 68, 0.85)));
      }
      .tone-knob-body {
        stroke: var(--rotel-border, #999);
        stroke-width: 1;
        filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.45));
      }
      .tone-knob-mark { fill: var(--rotel-accent, #c9a227); }
      .tone-knob.disabled .tone-knob-value-arc {
        filter: none;
        opacity: 0.5;
      }
      .tone-knob.disabled .tone-knob-mark { fill: var(--rotel-text-muted, #888); }
      .tone-knob-label {
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-text-muted, var(--secondary-text-color, #888));
        text-transform: uppercase;
        text-align: center;
      }
      .tone-knob-value {
        font-size: 1rem;
        font-weight: 500;
        color: var(--rotel-display-text, #c9a227);
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
        text-align: center;
      }

      /* Tone Bypass button */
      .tone-bypass-wrapper {
        display: flex;
        justify-content: center;
      }
      .tone-bypass-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        border: none;
        outline: none;
        cursor: pointer;
        background: var(--rotel-button-color, linear-gradient(135deg, #fdfdfd 0%, #c3c3c3 100%));
        box-shadow: 0 2px 4px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.9), inset 0 -1px 2px rgba(0,0,0,0.1);
        font-family: 'Arial', sans-serif;
        font-size: 0.625rem;
        font-weight: 700;
        letter-spacing: 1px;
        color: var(--rotel-panel-text, #333);
        text-transform: uppercase;
        transition: transform 0.05s ease, box-shadow 0.05s ease;
      }
      .tone-bypass-btn::before {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        border-radius: 6px;
        background: var(--rotel-border-button, linear-gradient(135deg, #999 0%, #e6e6e6 100%));
        z-index: -1;
        box-shadow: 0 1px 2px rgba(0,0,0,0.3), inset 0 1px 1px rgba(255,255,255,0.8);
      }
      .tone-bypass-btn:active {
        transform: translateY(0.125rem);
        box-shadow: 0 1px 1px rgba(0,0,0,0.2), inset 0 2px 4px rgba(0,0,0,0.3), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .tone-bypass-btn[disabled] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .tone-bypass-btn:focus-visible {
        outline: 2px solid var(--rotel-accent, #c9a227);
        outline-offset: 2px;
      }
      .tone-bypass-btn.active {
        background: linear-gradient(135deg, #e0e0e0 0%, #b0b0b0 100%);
        box-shadow: inset 0 2px 4px rgba(0,0,0,0.3), inset 0 -1px 2px rgba(255,255,255,0.4);
      }
      .tone-bypass-led {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--rotel-text-muted, #2a2a2a);
        box-shadow: inset 0 1px 2px rgba(0,0,0,0.8), 0 1px 0 rgba(255,255,255,0.4);
        transition: all 0.3s ease;
      }
      .tone-bypass-btn.active .tone-bypass-led {
        background: #0078ff;
        box-shadow: 0 0 0.25rem #0078ff, 0 0 0.5rem #0078ff, inset 0 1px 2px rgba(255,255,255,0.8);
      }
    `;
    }
};
__decorate([
    n({ attribute: false })
], RotelAmplifierCard.prototype, "hass", void 0);
__decorate([
    r$1()
], RotelAmplifierCard.prototype, "_config", void 0);
__decorate([
    r$1()
], RotelAmplifierCard.prototype, "_volumePreview", void 0);
RotelAmplifierCard = __decorate([
    t$1("rotel-amplifier-card")
], RotelAmplifierCard);
window.customCards = window.customCards || [];
window.customCards.push({
    type: "rotel-amplifier-card",
    name: "Rotel Amplifier Card",
    description: "Hi-Fi card for Rotel amplifier",
});

export { RotelAmplifierCard };
