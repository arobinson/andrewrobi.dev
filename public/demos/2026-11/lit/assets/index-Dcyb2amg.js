(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:ee,getOwnPropertyNames:te,getOwnPropertySymbols:ne,getPrototypeOf:re}=Object,d=globalThis,ie=d.trustedTypes,ae=ie?ie.emptyScript:``,oe=d.reactiveElementPolyfillSupport,f=(e,t)=>e,p={toAttribute(e,t){switch(t){case Boolean:e=e?ae:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},m=(e,t)=>!l(e,t),se={attribute:!0,type:String,converter:p,reflect:!1,useDefault:!1,hasChanged:m};Symbol.metadata??=Symbol(`metadata`),d.litPropertyMetadata??=new WeakMap;var h=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=se){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=ee(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??se}static _$Ei(){if(this.hasOwnProperty(f(`elementProperties`)))return;let e=re(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(f(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f(`properties`))){let e=this.properties,t=[...te(e),...ne(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?p:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?p:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??m)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};h.elementStyles=[],h.shadowRootOptions={mode:`open`},h[f(`elementProperties`)]=new Map,h[f(`finalized`)]=new Map,oe?.({ReactiveElement:h}),(d.reactiveElementVersions??=[]).push(`2.1.2`);var ce=globalThis,le=e=>e,g=ce.trustedTypes,ue=g?g.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,de=`$lit$`,_=`lit$${Math.random().toFixed(9).slice(2)}$`,fe=`?`+_,pe=`<${fe}>`,v=document,y=()=>v.createComment(``),b=e=>e===null||typeof e!=`object`&&typeof e!=`function`,me=Array.isArray,he=e=>me(e)||typeof e?.[Symbol.iterator]==`function`,ge=`[ 	
\f\r]`,x=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_e=/-->/g,ve=/>/g,S=RegExp(`>|${ge}(?:([^\\s"'>=/]+)(${ge}*=${ge}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),ye=/'/g,be=/"/g,xe=/^(?:script|style|textarea|title)$/i,C=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),w=Symbol.for(`lit-noChange`),T=Symbol.for(`lit-nothing`),Se=new WeakMap,E=v.createTreeWalker(v,129);function Ce(e,t){if(!me(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ue===void 0?t:ue.createHTML(t)}var we=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=x;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===x?c[1]===`!--`?o=_e:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=S):(xe.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=S):o=ve:o===S?c[0]===`>`?(o=i??x,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?S:c[3]===`"`?be:ye):o===be||o===ye?o=S:o===_e||o===ve?o=x:(o=S,i=void 0);let ee=o===S&&e[t+1].startsWith(`/>`)?` `:``;a+=o===x?n+pe:l>=0?(r.push(s),n.slice(0,l)+de+n.slice(l)+_+ee):n+_+(l===-2?t:ee)}return[Ce(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Te=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=we(t,n);if(this.el=e.createElement(l,r),E.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=E.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(de)){let t=u[o++],n=i.getAttribute(e).split(_),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Oe:r[1]===`?`?ke:r[1]===`@`?Ae:O}),i.removeAttribute(e)}else e.startsWith(_)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(xe.test(i.tagName)){let e=i.textContent.split(_),t=e.length-1;if(t>0){i.textContent=g?g.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],y()),E.nextNode(),c.push({type:2,index:++a});i.append(e[t],y())}}}else if(i.nodeType===8){if(i.data===fe)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(_,e+1))!==-1;)c.push({type:7,index:a}),e+=_.length-1}}a++}}static createElement(e,t){let n=v.createElement(`template`);return n.innerHTML=e,n}};function D(e,t,n=e,r){if(t===w)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=b(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=D(e,i._$AS(e,t.values),i,r)),t}var Ee=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??v).importNode(t,!0);E.currentNode=r;let i=E.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new De(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new je(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=E.nextNode(),a++)}return E.currentNode=v,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},De=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=T,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=D(this,e,t),b(e)?e===T||e==null||e===``?(this._$AH!==T&&this._$AR(),this._$AH=T):e!==this._$AH&&e!==w&&this._(e):e._$litType$===void 0?e.nodeType===void 0?he(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==T&&b(this._$AH)?this._$AA.nextSibling.data=e:this.T(v.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Te.createElement(Ce(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Ee(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Se.get(e.strings);return t===void 0&&Se.set(e.strings,t=new Te(e)),t}k(t){me(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(y()),this.O(y()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=le(e).nextSibling;le(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},O=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=T,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=T}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=D(this,e,t,0),a=!b(e)||e!==this._$AH&&e!==w,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=D(this,r[n+o],t,o),s===w&&(s=this._$AH[o]),a||=!b(s)||s!==this._$AH[o],s===T?e=T:e!==T&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===T?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Oe=class extends O{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===T?void 0:e}},ke=class extends O{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==T)}},Ae=class extends O{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=D(this,e,t,0)??T)===w)return;let n=this._$AH,r=e===T&&n!==T||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==T&&(n===T||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},je=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){D(this,e)}},Me=ce.litHtmlPolyfillSupport;Me?.(Te,De),(ce.litHtmlVersions??=[]).push(`3.3.3`);var Ne=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new De(t.insertBefore(y(),e),e,void 0,n??{})}return i._$AI(e),i},Pe=globalThis,k=class extends h{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ne(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return w}};k._$litElement$=!0,k.finalized=!0,Pe.litElementHydrateSupport?.({LitElement:k});var Fe=Pe.litElementPolyfillSupport;Fe?.({LitElement:k}),(Pe.litElementVersions??=[]).push(`4.2.2`);var A=e=>(t,n)=>{n===void 0?customElements.define(e,t):n.addInitializer(()=>{customElements.define(e,t)})},Ie={attribute:!0,type:String,converter:p,reflect:!1,hasChanged:m},Le=(e=Ie,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function j(e){return(t,n)=>typeof n==`object`?Le(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function M(e){return j({...e,state:!0,attribute:!1})}var N=[{key:`code`,label:`Code`,type:`product-link`,filterable:!1,sortable:!0},{key:`productName`,label:`Product Name`,type:`simple-text`,filterable:!0,sortable:!0},{key:`brand`,label:`Brand`,type:`simple-text`,filterable:!0,sortable:!0},{key:`description`,label:`Description`,type:`truncated-text`,filterable:!0,sortable:!1},{key:`category`,label:`Category`,type:`simple-text`,filterable:!0,sortable:!0},{key:`sku`,label:`SKU`,type:`simple-text`,filterable:!0,sortable:!0},{key:`modelNumber`,label:`Model Number`,type:`simple-text`,filterable:!0,sortable:!0},{key:`barcode`,label:`Barcode`,type:`simple-text`,filterable:!0,sortable:!0},{key:`firstName`,label:`First Name`,type:`simple-text`,filterable:!0,sortable:!0},{key:`lastName`,label:`Last Name`,type:`simple-text`,filterable:!0,sortable:!0},{key:`supplierEmail`,label:`Supplier Email`,type:`simple-text`,filterable:!0,sortable:!0},{key:`supplierPhone`,label:`Supplier Phone`,type:`simple-text`,filterable:!0,sortable:!0},{key:`price`,label:`Price`,type:`decimal-units`,filterable:!0,sortable:!0},{key:`cost`,label:`Cost`,type:`decimal-units`,filterable:!0,sortable:!0},{key:`wholesalePrice`,label:`Wholesale Price`,type:`decimal-units`,filterable:!0,sortable:!0},{key:`currencyCode`,label:`Currency`,type:`simple-text`,filterable:!0,sortable:!0},{key:`taxRate`,label:`Tax Rate`,type:`decimal-units`,unit:`%`,filterable:!0,sortable:!0},{key:`discountPercent`,label:`Discount %`,type:`decimal-units`,unit:`%`,filterable:!0,sortable:!0},{key:`stockQuantity`,label:`Stock`,type:`large-counter`,filterable:!0,sortable:!0},{key:`unitsSold`,label:`Units Sold`,type:`large-counter`,filterable:!0,sortable:!0},{key:`reorderLevel`,label:`Reorder Level`,type:`large-counter`,filterable:!0,sortable:!0},{key:`warehouseLocation`,label:`Warehouse`,type:`simple-text`,filterable:!0,sortable:!0},{key:`qualityScore`,label:`Quality Score`,type:`progress-bar`,filterable:!0,sortable:!0},{key:`customerRating`,label:`Rating`,type:`star-rating`,filterable:!0,sortable:!0},{key:`reviewCount`,label:`Reviews`,type:`large-counter`,filterable:!0,sortable:!0},{key:`grade`,label:`Grade`,type:`grade-badge`,filterable:!0,sortable:!0},{key:`safetyRating`,label:`Safety Rating`,type:`nova-dots`,filterable:!0,sortable:!0},{key:`ecoScore`,label:`Eco Score`,type:`progress-bar`,filterable:!0,sortable:!0},{key:`createdDate`,label:`Created`,type:`absolute-date`,filterable:!1,sortable:!0},{key:`lastUpdated`,label:`Last Updated`,type:`relative-date`,filterable:!1,sortable:!0},{key:`releaseDate`,label:`Release Date`,type:`absolute-date`,filterable:!1,sortable:!0},{key:`nextRestockDate`,label:`Next Restock`,type:`absolute-date`,filterable:!1,sortable:!0},{key:`inStock`,label:`In Stock`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`isFeatured`,label:`Featured`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`isBestSeller`,label:`Best Seller`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`requiresShipping`,label:`Requires Shipping`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`isDigital`,label:`Digital`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`hasWarranty`,label:`Has Warranty`,type:`boolean-yesno`,filterable:!0,sortable:!0},{key:`thumbnailUrl`,label:`Image`,type:`product-image`,filterable:!1,sortable:!1},{key:`color`,label:`Color`,type:`color-pill`,filterable:!0,sortable:!0},{key:`originCountry`,label:`Origin Country`,type:`simple-text`,filterable:!0,sortable:!0},{key:`manufacturerCountry`,label:`Manufacturer Country`,type:`simple-text`,filterable:!0,sortable:!0},{key:`productLanguage`,label:`Language`,type:`simple-text`,filterable:!0,sortable:!0},{key:`shippingZone`,label:`Shipping Zone`,type:`simple-text`,filterable:!0,sortable:!0},{key:`supplierTaxId`,label:`Tax ID`,type:`simple-text`,filterable:!0,sortable:!0},{key:`material`,label:`Material`,type:`simple-text`,filterable:!0,sortable:!0},{key:`size`,label:`Size`,type:`simple-text`,filterable:!0,sortable:!0},{key:`weightKg`,label:`Weight (kg)`,type:`decimal-units`,unit:`kg`,filterable:!0,sortable:!0},{key:`dimensionsCm`,label:`Dimensions (cm)`,type:`simple-text`,filterable:!0,sortable:!0},{key:`certification`,label:`Certification`,type:`simple-text`,filterable:!0,sortable:!0},{key:`warrantyMonths`,label:`Warranty (months)`,type:`large-counter`,filterable:!0,sortable:!0},{key:`shippingDepartureTime`,label:`Departure Time`,type:`time-format`,filterable:!1,sortable:!0},{key:`flightDurationHours`,label:`Flight Duration (hrs)`,type:`decimal-units`,unit:`hrs`,filterable:!0,sortable:!0}],Re=new Map(N.map(e=>[e.key,e]));function P(e){return Re.get(e)}function ze(e){return P(e)?.type??`simple-text`}function Be(e){let t={code:String(e.id),productName:e.product_name,category:e.category,createdDate:new Date(e.created_date),lastUpdated:new Date(e.last_updated)};return e.brand&&(t.brand=e.brand),e.description&&(t.description=e.description),e.sku&&(t.sku=e.sku),e.model_number&&(t.modelNumber=e.model_number),e.barcode&&(t.barcode=e.barcode),e.first_name&&(t.firstName=e.first_name),e.last_name&&(t.lastName=e.last_name),e.supplier_email&&(t.supplierEmail=e.supplier_email),e.supplier_phone&&(t.supplierPhone=e.supplier_phone),e.price&&(t.price=e.price),e.cost&&(t.cost=e.cost),e.wholesale_price&&(t.wholesalePrice=e.wholesale_price),e.currency_code&&(t.currencyCode=e.currency_code),e.tax_rate!==void 0&&(t.taxRate=e.tax_rate),e.discount_percent!==void 0&&(t.discountPercent=e.discount_percent),e.stock_quantity!==void 0&&(t.stockQuantity=e.stock_quantity),e.units_sold!==void 0&&(t.unitsSold=e.units_sold),e.reorder_level!==void 0&&(t.reorderLevel=e.reorder_level),e.warehouse_location&&(t.warehouseLocation=e.warehouse_location),e.quality_score!==void 0&&(t.qualityScore=e.quality_score),e.customer_rating!==void 0&&(t.customerRating=e.customer_rating),e.review_count!==void 0&&(t.reviewCount=e.review_count),e.grade&&(t.grade=e.grade),e.safety_rating!==void 0&&(t.safetyRating=e.safety_rating),e.eco_score!==void 0&&(t.ecoScore=e.eco_score),e.release_date&&(t.releaseDate=new Date(e.release_date)),e.next_restock_date&&(t.nextRestockDate=new Date(e.next_restock_date)),e.in_stock!==void 0&&(t.inStock=e.in_stock),e.is_featured!==void 0&&(t.isFeatured=e.is_featured),e.is_best_seller!==void 0&&(t.isBestSeller=e.is_best_seller),e.requires_shipping!==void 0&&(t.requiresShipping=e.requires_shipping),e.is_digital!==void 0&&(t.isDigital=e.is_digital),e.has_warranty!==void 0&&(t.hasWarranty=e.has_warranty),e.image_url&&(t.imageUrl=e.image_url),e.color&&(t.color=e.color),e.thumbnail_url&&(t.thumbnailUrl=e.thumbnail_url),e.origin_country&&(t.originCountry=e.origin_country),e.manufacturer_country&&(t.manufacturerCountry=e.manufacturer_country),e.product_language&&(t.productLanguage=e.product_language),e.shipping_zone&&(t.shippingZone=e.shipping_zone),e.supplier_tax_id&&(t.supplierTaxId=e.supplier_tax_id),e.material&&(t.material=e.material),e.size&&(t.size=e.size),e.weight_kg!==void 0&&(t.weightKg=e.weight_kg),e.dimensions_cm&&(t.dimensionsCm=e.dimensions_cm),e.certification&&(t.certification=e.certification),e.warranty_months!==void 0&&(t.warrantyMonths=e.warranty_months),e.shipping_departure_time&&(t.shippingDepartureTime=e.shipping_departure_time),e.flight_duration_hours!==void 0&&(t.flightDurationHours=e.flight_duration_hours),t}var F=e=>e===void 0||e===``?!0:Array.isArray(e)?e.length===0:typeof e==`object`&&e.min===void 0&&e.max===void 0;function Ve(e,t){return F(e)||F(t)?F(e)&&F(t):typeof e==`string`||typeof t==`string`?e===t:Array.isArray(e)||Array.isArray(t)?Array.isArray(e)&&Array.isArray(t)&&e.length===t.length&&e.every((e,n)=>e===t[n]):e.min===t.min&&e.max===t.max}function He(e){switch(e){case`progress-bar`:case`large-counter`:return`range`;case`grade-badge`:case`nova-dots`:case`boolean-yesno`:return`multi`;case`product-image`:return`none`;default:return`text`}}var Ue=new Map(N.map(e=>[e.key,He(e.type)])),We=e=>{if(e===``)return;let t=Number(e);return Number.isFinite(t)?t:void 0},Ge=e=>{let t=Number(e);return Number.isInteger(t)&&t>0?t:void 0};function Ke(e){let t=typeof e==`string`?new URLSearchParams(e):e,n={};for(let[e,r]of t){let t=Ue.get(e);if(t===`text`)n[e]=r;else if(t===`multi`)n[e]=r.split(`,`).filter(Boolean);else if(t===`range`){let[t=``,i=``]=r.split(`..`);n[e]={min:We(t),max:We(i)}}}return{page:(Ge(t.get(`page`))??1)-1,pageSize:Ge(t.get(`pageSize`))??50,filters:n}}var qe=e=>e===void 0?``:typeof e==`string`?e:Array.isArray(e)?e.join(`,`):e.min===void 0&&e.max===void 0?``:`${e.min??``}..${e.max??``}`;function I({page:e,pageSize:t,filters:n}){let r=new URLSearchParams;e>0&&r.set(`page`,String(e+1)),t!==50&&r.set(`pageSize`,String(t));for(let e of N){let t=qe(n[e.key]);t&&r.set(e.key,t)}let i=r.toString();return i?`?${i}`:``}function Je(){if(typeof navigation>`u`||!navigation.currentEntry)return!1;let e=location.pathname.replace(/\/detail\/[^/]*$/,`/list`),t=navigation.entries();for(let n=navigation.currentEntry.index-1;n>=0;n--){let r=t[n].url;if(r&&new URL(r).pathname===e)return navigation.traverseTo(t[n].key),!0}return!1}var Ye={search:``,codes:[]};function Xe(e){return Ye.search===e?Ye.codes:[]}function Ze(e,t){Ye={search:e,codes:t}}var L=`/demos/2026-11/api`;function Qe(e,t=1,n=50){let r=(t-1)*n;return`${L}/products?category=${encodeURIComponent(e)}&limit=${n}&skip=${r}`}function $e(e){return`${L}/products/${e}`}function et(e){return`${L}/products/${e}/adjacent`}var tt=[{id:`angular`,name:`Angular`,devPort:3005,color:`#dd0031`},{id:`react`,name:`React`,devPort:3002,color:`#61dafb`},{id:`svelte`,name:`Svelte`,devPort:3003,color:`#ff3e00`},{id:`solid`,name:`Solid`,devPort:3004,color:`#2c4f7c`},{id:`lit`,name:`Lit`,devPort:3006,color:`#325cff`},{id:`vue`,name:`Vue`,devPort:3007,color:`#42b883`},{id:`preact`,name:`Preact`,devPort:3008,color:`#673ab8`},{id:`vue-vapor`,name:`Vue Vapor`,devPort:3009,color:`#35495e`},{id:`solid-2`,name:`Solid 2 (RC)`,devPort:3010,color:`#4f88c6`}],nt=8888;function rt(e,t,n,r){let i=r===String(nt),a=tt.find(e=>e.id===t);if(!a)return n;if(i)return`/${t}${(n.match(/\/[^/]+(\/.*)/)||[null,`/list`])[1]||`/list`}`;{let e=n.split(`/`).filter(Boolean),t=e.length>0?`/${e.join(`/`)}`:`/list`;return`http://localhost:${a.devPort}${t}`}}function R(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a}var it=`lit`,at=tt.find(e=>e.id===it)?.name,ot=class extends k{constructor(...e){super(...e),this.links=tt.map(e=>({...e,url:rt(it,e.id,window.location.pathname,window.location.port)}))}static{this.styles=o`
    :host {
      display: block;
    }

    .framework-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.5rem 1rem;
      background: #1a1a2e;
      border-bottom: 1px solid #333;
    }

    .current-framework {
      font-size: 1.25rem;
      font-weight: 600;
      color: #fff;
    }

    .framework-nav {
      display: flex;
      gap: 0.5rem;
    }

    .framework-link {
      padding: 0.375rem 0.75rem;
      border-radius: 4px;
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      color: #ccc;
      background: transparent;
      border: 1px solid #444;
      transition: all 0.2s ease;
    }

    .framework-link:hover {
      color: #fff;
      border-color: var(--framework-color);
      background: color-mix(in srgb, var(--framework-color) 20%, transparent);
    }

    .framework-link.active {
      color: #fff;
      background: var(--framework-color);
      border-color: var(--framework-color);
      cursor: default;
      pointer-events: none;
    }
  `}render(){return C`
      <header class="framework-header">
        <span class="current-framework">${at}</span>
        <nav class="framework-nav">
          ${this.links.map(e=>C`
            <a
              href=${e.url}
              class="framework-link ${e.id===it?`active`:``}"
              style="--framework-color: ${e.color}"
            >
              ${e.name}
            </a>
          `)}
        </nav>
      </header>
    `}};ot=R([A(`framework-header`)],ot);var z={INITIAL:0,PENDING:1,COMPLETE:2,ERROR:3},st=Symbol(),ct=class{get taskComplete(){return this.t||=this.i===1?new Promise(((e,t)=>{this.o=e,this.h=t})):this.i===3?Promise.reject(this.l):Promise.resolve(this.u),this.t}constructor(e,t,n){this.p=0,this.i=0,(this._=e).addController(this);let r=typeof t==`object`?t:{task:t,args:n};this.v=r.task,this.j=r.args,this.m=r.argsEqual??lt,this.k=r.onComplete,this.A=r.onError,this.autoRun=r.autoRun??!0,`initialValue`in r&&(this.u=r.initialValue,this.i=2,this.O=this.T?.())}hostUpdate(){!0===this.autoRun&&this.S()}hostUpdated(){this.autoRun===`afterUpdate`&&this.S()}T(){if(this.j===void 0)return;let e=this.j();if(!Array.isArray(e))throw Error(`The args function must return an array`);return e}async S(){let e=this.T(),t=this.O;this.O=e,e===t||e===void 0||t!==void 0&&this.m(t,e)||await this.run(e)}async run(e){let t,n;e??=this.T(),this.O=e,this.i===1?this.q?.abort():(this.t=void 0,this.o=void 0,this.h=void 0),this.i=1,this.autoRun===`afterUpdate`?queueMicrotask((()=>this._.requestUpdate())):this._.requestUpdate();let r=++this.p;this.q=new AbortController;let i=!1;try{t=await this.v(e,{signal:this.q.signal})}catch(e){i=!0,n=e}if(this.p===r){if(t===st)this.i=0;else{if(!1===i){try{this.k?.(t)}catch{}this.i=2,this.o?.(t)}else{try{this.A?.(n)}catch{}this.i=3,this.h?.(n)}this.u=t,this.l=n}this._.requestUpdate()}}abort(e){this.i===1&&this.q?.abort(e)}get value(){return this.u}get error(){return this.l}get status(){return this.i}render(e){switch(this.i){case 0:return e.initial?.();case 1:return e.pending?.();case 2:return e.complete?.(this.value);case 3:return e.error?.(this.error);default:throw Error(`Unexpected status: `+this.i)}}},lt=(e,t)=>e===t||e.length===t.length&&e.every(((e,n)=>!m(e,t[n]))),ut={async getProductsByCategory(e,t,n){let r=Qe(e,t,n),i=await(await fetch(r)).json();return i?.products?{products:i.products.map(Be),total:i.total||0}:{products:[],total:0}},async getProduct(e){let t=$e(e),n=await fetch(t);return n.ok?Be(await n.json()):null},async getAdjacentProducts(e){let t=et(e),n=await fetch(t);return n.ok?n.json():null}},dt=class{constructor(){this.listeners=new Set,this.drafts={}}setDraft(e,t){this.drafts={...this.drafts,[e]:t},this.notify()}clear(){this.drafts={},this.notify()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}notify(){for(let e of this.listeners)e()}},ft=class{constructor(e,t){this.host=e,this.store=t,e.addController(this)}hostConnected(){this.unsubscribe=this.store.subscribe(()=>this.host.requestUpdate())}hostDisconnected(){this.unsubscribe?.(),this.unsubscribe=void 0}},pt=class extends k{constructor(...e){super(...e),this.value=``}static{this.styles=o`
    .grade-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 12px;
      font-weight: 600;
      font-size: 13px;
      text-align: center;
      min-width: 56px;
      color: white;
      line-height: 1;
    }

    .grade-a {
      background-color: #4caf50;
    }

    .grade-b {
      background-color: #2196f3;
    }

    .grade-c {
      background-color: #ff9800;
    }

    .grade-d {
      background-color: #f57c00;
    }

    .grade-f {
      background-color: #f44336;
    }

    .grade-unknown {
      background-color: #9e9e9e;
    }
  `}get gradeClass(){switch(this.value?.toUpperCase()){case`A`:return`grade-a`;case`B`:return`grade-b`;case`C`:return`grade-c`;case`D`:return`grade-d`;case`F`:return`grade-f`;default:return`grade-unknown`}}render(){return C`<span class="grade-badge ${this.gradeClass}">${this.value}</span>`}};R([j()],pt.prototype,`value`,void 0),pt=R([A(`grade-badge`)],pt);var mt=class extends k{constructor(...e){super(...e),this.value=0}static{this.styles=o`
    .progress-bar-container {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .progress-bar {
      flex: 1;
      height: 20px;
      background-color: #e0e0e0;
      border-radius: 10px;
      overflow: hidden;
      min-width: 60px;
    }

    .progress-fill {
      height: 100%;
      transition: width 0.3s ease, background-color 0.3s ease;
      border-radius: 10px;
    }

    .progress-bar.high .progress-fill {
      background-color: #4caf50;
    }

    .progress-bar.medium .progress-fill {
      background-color: #ff9800;
    }

    .progress-bar.low .progress-fill {
      background-color: #f44336;
    }

    .progress-text {
      font-size: 12px;
      font-weight: 500;
      min-width: 35px;
      text-align: right;
      color: #666;
    }
  `}get percentage(){return this.value<0?0:this.value>100?100:this.value}get colorClass(){let e=this.percentage;return e>=70?`high`:e>=40?`medium`:`low`}render(){return C`
      <div class="progress-bar-container">
        <div class="progress-bar ${this.colorClass}">
          <div class="progress-fill" style="width: ${this.percentage}%"></div>
        </div>
        <span class="progress-text">${this.percentage}%</span>
      </div>
    `}};R([j({type:Number})],mt.prototype,`value`,void 0),mt=R([A(`progress-bar`)],mt);var B=class extends k{constructor(...e){super(...e),this.value=``,this.size=`small`,this.loadedSrc=null,this.failedSrc=null}static{this.styles=o`
    .product-image {
      display: inline-block;
    }

    .product-image img {
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .product-image img.loaded {
      opacity: 1;
    }

    .product-image.small img {
      width: 40px;
      height: 40px;
      object-fit: cover;
      border-radius: 4px;
    }

    .product-image.large img {
      width: 200px;
      height: 200px;
      object-fit: cover;
      border-radius: 8px;
    }

    .image-placeholder {
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: #f5f5f5;
      color: #999;
      font-size: 12px;
    }

    .small .image-placeholder {
      width: 40px;
      height: 40px;
      border-radius: 4px;
    }

    .large .image-placeholder {
      width: 200px;
      height: 200px;
      border-radius: 8px;
    }
  `}handleLoad(){this.loadedSrc=this.value}handleError(){this.failedSrc=this.value}render(){return C`
      <div class="product-image ${this.size}">
        ${this.failedSrc===this.value?C`<div class="image-placeholder">No image</div>`:C`
              <img
                src="${this.value}"
                alt="Product image"
                class="${this.loadedSrc===this.value?`loaded`:``}"
                @load="${this.handleLoad}"
                @error="${this.handleError}"
              />
            `}
      </div>
    `}};R([j()],B.prototype,`value`,void 0),R([j()],B.prototype,`size`,void 0),R([M()],B.prototype,`loadedSrc`,void 0),R([M()],B.prototype,`failedSrc`,void 0),B=R([A(`product-image`)],B);var ht=`/demos/2026-11/lit/`.replace(/\/$/,``),gt=class extends k{constructor(...e){super(...e),this.value=``}static{this.styles=o`
    .product-link {
      color: var(--color-primary, #0066cc);
      text-decoration: none;
      font-weight: 500;
    }

    .product-link:hover {
      color: var(--color-primary-dark, #004499);
    }

    .product-link:visited {
      color: var(--color-primary-visited, #551a8b);
    }
  `}handleClick(e){e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||(e.preventDefault(),this.dispatchEvent(new CustomEvent(`navigate-to-detail`,{detail:this.value,bubbles:!0,composed:!0})))}render(){return C`<a class="product-link" href="${ht}/detail/${this.value}" @click="${this.handleClick}">${this.value}</a>`}};R([j()],gt.prototype,`value`,void 0),gt=R([A(`product-link`)],gt);var V=class extends k{constructor(...e){super(...e),this.disabled=!1,this.size=`md`,this.variant=`secondary`,this.extraClass=``}static{this.styles=o`
    /* The app's global reset (styles.css) does not reach into shadow roots. */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* The host generates no box: the inner <button> lays out as a direct child of the parent,
       as in the other apps (e.g. .select-toggle's width: 100%). */
    :host {
      display: contents;
    }

    .aff-button {
      border: 1px solid var(--border-color, #e0e0e0);
      border-radius: var(--border-radius, 4px);
      background: var(--surface-color, #fff);
      color: var(--text-primary, #333);
      cursor: pointer;
      font-family: inherit;
      font-weight: var(--font-weight-medium, 500);
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      line-height: 1;
    }

    .aff-button:focus {
      outline: 2px solid var(--focus-color, #007bff);
      outline-offset: 2px;
    }

    .aff-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }

    /* Variants */
    .variant-primary {
      background: var(--primary-color, #007bff);
      color: var(--primary-text, #fff);
      border-color: var(--primary-color, #007bff);
    }

    .variant-primary:hover:not(:disabled) {
      background: var(--primary-hover, #0056b3);
      border-color: var(--primary-hover, #0056b3);
    }

    .variant-secondary {
      background: var(--surface-color, #fff);
      color: var(--text-primary, #333);
      border-color: var(--border-color, #e0e0e0);
    }

    .variant-secondary:hover:not(:disabled) {
      background: var(--hover-color, #f8f9fa);
      border-color: var(--primary-color, #007bff);
    }

    .variant-tertiary {
      background: transparent;
      color: var(--primary-color, #007bff);
      border: none;
    }

    .variant-tertiary:hover:not(:disabled) {
      background: var(--hover-color, #f8f9fa);
    }

    /* Sizes */
    .size-sm {
      padding: var(--spacing-xs, 4px) var(--spacing-sm, 8px);
      font-size: var(--font-size-sm, 14px);
      min-height: 28px;
    }

    .size-md {
      padding: var(--spacing-sm, 8px) var(--spacing-md, 12px);
      font-size: var(--font-size-base, 16px);
      min-height: 36px;
    }

    .size-lg {
      padding: var(--spacing-md, 12px) var(--spacing-lg, 16px);
      font-size: var(--font-size-lg, 18px);
      min-height: 44px;
    }

    /* ProductList.css */
    .reset-button {
      padding: 8px 16px;
      background-color: var(--color-primary, #0066cc);
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
    }

    .reset-button:hover {
      background-color: var(--color-primary-dark, #004499);
    }

    .reset-button:active {
      transform: translateY(1px);
    }

    /* ProductDetail.css */
    .back-button {
      background: #007bff;
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      transition: background 0.2s;
    }

    .back-button:hover {
      background: #0056b3;
    }

    .nav-button {
      background: #007bff;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      transition: background 0.2s;
    }

    .nav-button:hover:not(:disabled) {
      background: #0056b3;
    }

    .nav-button:disabled {
      background: #cccccc;
      cursor: not-allowed;
    }

    /* TruncatedText.css */
    .toggle-button {
      background: none;
      border: none;
      color: var(--color-primary, #0066cc);
      cursor: pointer;
      font-size: 12px;
      padding: 2px 6px;
      text-decoration: underline;
      white-space: nowrap;
    }

    .toggle-button:hover {
      color: var(--color-primary-dark, #004499);
    }

    .toggle-button:focus {
      outline: 2px solid var(--color-primary, #0066cc);
      outline-offset: 2px;
    }

    /* MultiSelect.css */
    .select-toggle {
      width: 100%;
      padding: 4px 8px;
      border: 1px solid var(--color-border, #ddd);
      border-radius: 4px;
      background: white;
      font-size: 13px;
      text-align: left;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .select-toggle:hover {
      border-color: var(--color-primary, #0066cc);
    }
  `}popoverTargetElement(){return this.popovertarget?this.getRootNode().getElementById(this.popovertarget):null}handleClick(){this.dispatchEvent(new CustomEvent(`button-click`))}render(){return C`<button class="aff-button variant-${this.variant} size-${this.size}${this.extraClass?` ${this.extraClass}`:``}" type="button" ?disabled=${this.disabled} .popoverTargetElement=${this.popoverTargetElement()} @click=${this.handleClick}><slot></slot></button>`}};R([j({type:Boolean})],V.prototype,`disabled`,void 0),R([j()],V.prototype,`size`,void 0),R([j()],V.prototype,`variant`,void 0),R([j({attribute:`extra-class`})],V.prototype,`extraClass`,void 0),R([j()],V.prototype,`popovertarget`,void 0),V=R([A(`lit-button`)],V);var H=class extends k{constructor(...e){super(...e),this.value=``,this.maxLength=50,this.expanded=!1}static{this.styles=o`
    .truncated-text {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .text-content {
      flex: 1;
      word-break: break-word;
    }
  `}get shouldTruncate(){return(this.value?.length??0)>this.maxLength}get displayText(){let e=this.value||``;return this.shouldTruncate&&!this.expanded?e.substring(0,this.maxLength-3)+`...`:e}toggleExpanded(){this.dispatchEvent(new CustomEvent(`expanded-change`,{detail:!this.expanded,bubbles:!0}))}render(){return C`
      <div class="truncated-text">
        <span class="text-content">${this.displayText}</span>
        ${this.shouldTruncate?C`
              <lit-button variant="tertiary" size="sm" extra-class="toggle-button" @button-click=${this.toggleExpanded}>${this.expanded?`Show less`:`Show more`}</lit-button>
            `:``}
      </div>
    `}};R([j()],H.prototype,`value`,void 0),R([j({type:Number})],H.prototype,`maxLength`,void 0),R([j({type:Boolean})],H.prototype,`expanded`,void 0),H=R([A(`truncated-text`)],H);var _t=/^([£$€¥₹])?([0-9,.-]+)([£$€¥₹])?$/,vt={$:`USD`,"£":`GBP`,"€":`EUR`,"¥":`JPY`,"₹":`INR`},U=class extends k{constructor(...e){super(...e),this.value=``,this.unit=``,this.decimals=2,this.currencyCode=``}static{this.styles=o`
    .decimal-units {
      font-variant-numeric: tabular-nums;
    }

    .unit {
      margin-left: 0.25rem;
      color: #6b7280;
      font-size: 0.75rem;
    }
  `}get formattedValue(){let e=this.value;if(e==null||e===``)return``;let t,n;if(typeof e==`number`)t=e;else{let r=e.trim().match(_t);if(r){let e=r[1]||r[3];e&&(n=vt[e]);let i=r[2].replace(/,/g,``);t=parseFloat(i)}else{let n=e.replace(/[^0-9.-]/g,``);t=parseFloat(n)}}if(isNaN(t))return``;let r=this.currencyCode||n;return r?new Intl.NumberFormat(`en-US`,{style:`currency`,currency:r,currencyDisplay:`symbol`,minimumFractionDigits:this.decimals,maximumFractionDigits:this.decimals}).format(t):t.toFixed(this.decimals)}render(){return C`<span class="decimal-units">${this.formattedValue}${this.unit?C`<span class="unit">${this.unit}</span>`:``}</span>`}};R([j()],U.prototype,`value`,void 0),R([j()],U.prototype,`unit`,void 0),R([j({type:Number})],U.prototype,`decimals`,void 0),R([j()],U.prototype,`currencyCode`,void 0),U=R([A(`decimal-units`)],U);var yt=class extends k{constructor(...e){super(...e),this.value=``}get formattedTime(){if(!this.value)return``;let[e,t]=this.value.split(`:`).map(Number),n=new Date;return n.setHours(e,t,0,0),new Intl.DateTimeFormat(void 0,{hour:`numeric`,minute:`2-digit`}).format(n)}render(){return C`${this.formattedTime}`}};R([j()],yt.prototype,`value`,void 0),yt=R([A(`time-format`)],yt);var bt=class extends k{constructor(...e){super(...e),this.value=``}static{this.styles=o`
    .absolute-date {
      color: #333;
    }
  `}get formattedDate(){return this.value?new Date(this.value).toLocaleDateString(`en-US`,{year:`numeric`,month:`short`,day:`numeric`}):``}render(){return C`<span class="absolute-date">${this.formattedDate}</span>`}};R([j()],bt.prototype,`value`,void 0),bt=R([A(`absolute-date`)],bt);var xt=class extends k{constructor(...e){super(...e),this.value=``}static{this.styles=o`
    .relative-date {
      color: #333;
    }
  `}get relativeTime(){if(!this.value)return``;let e=new Date(this.value),t=new Date().getTime()-e.getTime(),n=Math.floor(t/6e4),r=Math.floor(t/36e5),i=Math.floor(t/864e5);return n<1?`just now`:n<60?`${n} min${n>1?`s`:``} ago`:r<24?`${r} hour${r>1?`s`:``} ago`:`${i} day${i>1?`s`:``} ago`}render(){return C`<span class="relative-date">${this.relativeTime}</span>`}};R([j()],xt.prototype,`value`,void 0),xt=R([A(`relative-date`)],xt);var St=class extends k{constructor(...e){super(...e),this.value=!1}static{this.styles=o`
    .boolean-yesno {
      font-weight: 500;
      padding: 2px 8px;
      border-radius: 4px;
    }

    .yes {
      color: #4caf50;
      background-color: #e8f5e9;
    }

    .no {
      color: #666;
      background-color: #f5f5f5;
    }
  `}render(){return this.value?C`<span class="boolean-yesno yes">Yes</span>`:C`<span class="boolean-yesno no">No</span>`}};R([j({type:Boolean})],St.prototype,`value`,void 0),St=R([A(`boolean-yesno`)],St);var Ct=class extends k{constructor(...e){super(...e),this.value=1}static{this.styles=o`
    .nova-dots {
      display: inline-flex;
      gap: 4px;
      align-items: center;
    }

    .dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      border: 2px solid #0066cc;
      background-color: transparent;
      transition: background-color 0.2s ease;
    }

    .dot.filled {
      background-color: #0066cc;
    }

    .dot:hover {
      transform: scale(1.1);
    }
  `}get rating(){return this.value<1?1:this.value>4?4:Math.floor(this.value)}get dots(){let e=this.rating,t=[];for(let n=1;n<=4;n++)t.push({filled:n<=e});return t}render(){return C`
      <div class="nova-dots">
        ${this.dots.map(e=>C`<span class="dot ${e.filled?`filled`:``}"></span>`)}
      </div>
    `}};R([j({type:Number})],Ct.prototype,`value`,void 0),Ct=R([A(`nova-dots`)],Ct);var wt=class extends k{constructor(...e){super(...e),this.value=``}static{this.styles=o`
    .color-pill {
      display: inline-block;
      width: 24px;
      height: 24px;
      border-radius: 12px;
      border: 1px solid #ddd;
      cursor: help;
    }
  `}render(){return C`
      <span
        class="color-pill"
        style="background-color: ${this.value}"
        title="${this.value}"
      ></span>
    `}};R([j()],wt.prototype,`value`,void 0),wt=R([A(`color-pill`)],wt);var Tt=class extends k{constructor(...e){super(...e),this.value=void 0}static{this.styles=o`
    .large-counter {
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: #333;
    }
  `}get formattedValue(){let e=this.value;return e==null?`0`:e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e3?e.toLocaleString(`en-US`):e.toString()}render(){return C`<span class="large-counter">${this.formattedValue}</span>`}};R([j({type:Number})],Tt.prototype,`value`,void 0),Tt=R([A(`large-counter`)],Tt);var W=class extends k{constructor(...e){super(...e),this.value=0,this.maxStars=5}static{this.styles=o`
    .star-rating {
      display: flex;
      align-items: center;
      gap: 0.125rem;
    }

    .star {
      font-size: 1.25rem;
      line-height: 1;
    }

    .star.full {
      color: #ffc107;
    }

    .star.half {
      color: #ffc107;
      position: relative;
    }

    .star.half::after {
      content: "☆";
      position: absolute;
      left: 0;
      color: #e0e0e0;
      clip-path: polygon(50% 0, 100% 0, 100% 100%, 50% 100%);
    }

    .star.empty {
      color: #e0e0e0;
    }

    .rating-value {
      margin-left: 0.5rem;
      font-size: 0.875rem;
      color: #6c757d;
      font-weight: 500;
    }
  `}get stars(){let e=Number(this.value)||0,t=Math.floor(e),n=e%1>=.5,r=this.maxStars-t-+!!n;return{full:Array(t).fill(0),half:n?[0]:[],empty:Array(Math.max(0,r)).fill(0)}}render(){let e=this.stars;return C`
      <div class="star-rating">
        ${e.full.map(()=>C`<span class="star full">★</span>`)}
        ${e.half.map(()=>C`<span class="star half">★</span>`)}
        ${e.empty.map(()=>C`<span class="star empty">☆</span>`)}
        <span class="rating-value">${this.value}</span>
      </div>
    `}};R([j({type:Number})],W.prototype,`value`,void 0),R([j({type:Number})],W.prototype,`maxStars`,void 0),W=R([A(`star-rating`)],W);var G=class extends k{constructor(...e){super(...e),this.value=null,this.dataType=`simple-text`,this.expanded=!1}createRenderRoot(){return this}render(){switch(this.dataType){case`product-link`:return C`<product-link .value=${this.value}></product-link>`;case`progress-bar`:return C`<progress-bar .value=${this.value}></progress-bar>`;case`grade-badge`:return C`<grade-badge .value=${this.value}></grade-badge>`;case`nova-dots`:return C`<nova-dots .value=${this.value}></nova-dots>`;case`boolean-yesno`:return C`<boolean-yesno .value=${this.value}></boolean-yesno>`;case`large-counter`:return C`<large-counter .value=${this.value}></large-counter>`;case`product-image`:return C`<product-image .value=${this.value}></product-image>`;case`decimal-units`:return C`<decimal-units .value=${this.value} .unit=${this.unit??``}></decimal-units>`;case`color-pill`:return C`<color-pill .value=${this.value}></color-pill>`;case`relative-date`:return C`<relative-date .value=${this.value}></relative-date>`;case`time-format`:return C`<time-format .value=${this.value}></time-format>`;case`absolute-date`:return C`<absolute-date .value=${this.value}></absolute-date>`;case`truncated-text`:return C`<truncated-text .value=${this.value} .expanded=${this.expanded}></truncated-text>`;case`star-rating`:return C`<star-rating .value=${this.value}></star-rating>`;default:return C`${this.value??``}`}}};R([j({attribute:!1})],G.prototype,`value`,void 0),R([j()],G.prototype,`dataType`,void 0),R([j()],G.prototype,`unit`,void 0),R([j({type:Boolean})],G.prototype,`expanded`,void 0),G=R([A(`cell-renderer`)],G);var K=class extends k{constructor(...e){super(...e),this.columns=[],this.value=[],this.totalPages=0,this.page=0,this.pageSize=50,this.pageSizes=[10,25,50],this.showFilterRow=!1,this.emptyText=`No data available`}static{this.styles=o`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .data-table-container {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow: hidden;
    }

    .table-wrapper {
      flex: 1;
      overflow: auto;
      min-height: 0;
    }

    .data-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 0.875rem;
    }

    .header-cell,
    .filter-cell,
    .data-cell {
      padding: 0.375rem 0.5rem;
      text-align: left;
      vertical-align: middle;
      border-right: 1px solid #e0e0e0;
      border-bottom: 1px solid #e0e0e0;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .header-cell:first-child,
    .filter-cell:first-child,
    .data-cell:first-child {
      border-left: 1px solid #e0e0e0;
    }

    .header-row {
      background: #f5f5f5;
    }

    .header-cell {
      position: sticky;
      top: 0;
      z-index: 12;
      background: #f5f5f5;
      font-weight: 600;
      color: #333;
      min-width: 80px;
      border-top: 1px solid #e0e0e0;
      height: 2.5rem;
      box-sizing: border-box;
      overflow: hidden;
    }

    .filter-row {
      background: #fafafa;
    }

    .filter-cell {
      position: sticky;
      top: 2.5rem;
      z-index: 11;
      background: #fafafa;
      padding: 0.25rem 0.5rem;
      min-width: 80px;
      overflow: visible;
    }

    .data-cell {
      background: #fff;
      overflow: hidden;
    }

    .data-row:hover .data-cell {
      background: #f8f9fa;
    }

    .table-paginator {
      flex-shrink: 0;
      background: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      border-top: 1px solid #e0e0e0;
      z-index: 10;
      margin-top: auto;
    }

    .page-size-selector {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .page-size-selector label {
      font-size: 14px;
      color: #666;
    }

    .page-size-selector select {
      padding: 4px 8px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      background: #fff;
    }

    .page-size-selector select.error {
      border-color: #dc3545;
      background-color: #fff5f5;
    }

    .error-message {
      color: #dc3545;
      font-size: 12px;
      margin-left: 8px;
    }

    .pagination-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .page-info {
      font-size: 14px;
      color: #666;
    }

    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: #666;
    }

    .empty-text {
      font-size: 16px;
      margin: 0;
    }
  `}get hasData(){return this.value.length>0}get isValidPageSize(){return this.pageSizes.includes(this.pageSize)}onFirstPage(){this.dispatchEvent(new CustomEvent(`page-change`,{detail:0}))}onPreviousPage(){this.page>0&&this.dispatchEvent(new CustomEvent(`page-change`,{detail:this.page-1}))}onNextPage(){this.page<this.totalPages-1&&this.dispatchEvent(new CustomEvent(`page-change`,{detail:this.page+1}))}onLastPage(){this.dispatchEvent(new CustomEvent(`page-change`,{detail:this.totalPages-1}))}handlePageSizeChange(e){let t=e.target;this.dispatchEvent(new CustomEvent(`page-size-change`,{detail:Number(t.value)}))}render(){return this.hasData?C`
      <div class="data-table-container">
        <div class="table-wrapper">
          <table class="data-table">
            <thead class="table-header">
              <tr class="header-row">
                ${this.columns.map(e=>C`
                  <th class="header-cell" scope="col">
                    ${this.renderHeader?this.renderHeader(e):e}
                  </th>
                `)}
              </tr>

              ${this.showFilterRow?C`
                <tr class="filter-row">
                  ${this.columns.map(e=>C`
                    <th class="filter-cell" scope="col">
                      ${this.renderFilter?.(e)}
                    </th>
                  `)}
                </tr>
              `:``}
            </thead>

            <tbody class="table-body">
              <!-- Rows are reused by position, not keyed: a page change replaces every record, so updating the existing rows is cheaper than unmounting and remounting all of them. -->
              ${this.value.map(e=>C`
                <tr class="data-row">
                  ${this.columns.map(t=>C`
                    <td class="data-cell">
                      ${this.renderCell?this.renderCell(e[t],t,e):e[t]}
                    </td>
                  `)}
                </tr>
              `)}
            </tbody>
          </table>
        </div>

        <div class="table-paginator">
          <div class="page-size-selector">
            <label for="pageSize">Items per page:</label>
            <select
              id="pageSize"
              .value=${String(this.pageSize)}
              class=${this.isValidPageSize?``:`error`}
              @change=${this.handlePageSizeChange}
            >
              ${this.pageSizes.map(e=>C`
                <option value=${e} ?selected=${e===this.pageSize}>${e}</option>
              `)}
            </select>
            ${this.isValidPageSize?``:C`
              <span class="error-message">Invalid page size: ${this.pageSize}</span>
            `}
          </div>

          <div class="pagination-controls">
            <lit-button ?disabled=${this.page===0} @button-click=${this.onFirstPage} size="sm">First</lit-button>

            <lit-button ?disabled=${this.page===0} @button-click=${this.onPreviousPage} size="sm">Previous</lit-button>

            <span class="page-info">
              Page ${this.page+1} of ${this.totalPages}
            </span>

            <lit-button ?disabled=${this.page>=this.totalPages-1} @button-click=${this.onNextPage} size="sm">Next</lit-button>

            <lit-button ?disabled=${this.page>=this.totalPages-1} @button-click=${this.onLastPage} size="sm">Last</lit-button>
          </div>
        </div>
      </div>
    `:C`
        <div class="data-table-container">
          <div class="empty-state">
            <p class="empty-text">${this.emptyText}</p>
          </div>
        </div>
      `}};R([j({attribute:!1})],K.prototype,`columns`,void 0),R([j({attribute:!1})],K.prototype,`value`,void 0),R([j({type:Number})],K.prototype,`totalPages`,void 0),R([j({type:Number})],K.prototype,`page`,void 0),R([j({type:Number})],K.prototype,`pageSize`,void 0),R([j({attribute:!1})],K.prototype,`pageSizes`,void 0),R([j({type:Boolean,attribute:`show-filter-row`})],K.prototype,`showFilterRow`,void 0),R([j()],K.prototype,`emptyText`,void 0),R([j({attribute:!1})],K.prototype,`renderHeader`,void 0),R([j({attribute:!1})],K.prototype,`renderFilter`,void 0),R([j({attribute:!1})],K.prototype,`renderCell`,void 0),K=R([A(`data-table`)],K);var q=class extends k{constructor(...e){super(...e),this.value=``,this.placeholder=`Search`}static{this.styles=o`
    /* The app's global reset (styles.css) does not reach into shadow roots. */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .text-search-input {
      width: 100%;
      padding: 0.25rem 0.375rem;
      border: 1px solid var(--color-border, #ddd);
      border-radius: 4px;
      font-size: 0.8125rem;
      font-family: inherit;
      box-sizing: border-box;
    }

    .text-search-input:focus {
      outline: none;
      border-color: var(--color-primary, #0066cc);
      box-shadow: 0 0 0 2px var(--color-primary-light, rgba(0, 102, 204, 0.1));
    }

    .text-search-input::placeholder {
      color: var(--color-text-secondary, #999);
    }
  `}handleInput(e){this.dispatchEvent(new CustomEvent(`value-change`,{detail:e.target.value}))}commit(){this.dispatchEvent(new CustomEvent(`commit`))}handleKeyUp(e){e.key===`Enter`&&this.commit()}render(){return C`
      <input
        type="text"
        class="text-search-input"
        placeholder=${this.placeholder}
        .value=${this.value}
        @input=${this.handleInput}
        @blur=${this.commit}
        @keyup=${this.handleKeyUp}
      />
    `}};R([j({attribute:!1})],q.prototype,`value`,void 0),R([j()],q.prototype,`placeholder`,void 0),q=R([A(`text-search`)],q);var Et={},Dt=e=>{let t=e.target.value;return t===``?void 0:Number(t)},Ot=(e,t)=>{let n={};return e!==void 0&&(n.min=e),t!==void 0&&(n.max=t),n},J=class extends k{constructor(...e){super(...e),this.value=Et,this.min=0,this.max=100}static{this.styles=o`
    /* The app's global reset (styles.css) does not reach into shadow roots. */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .range-slider {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .range-input {
      width: 60px;
      padding: 4px 6px;
      border: 1px solid var(--color-border, #ddd);
      border-radius: 4px;
      font-size: 13px;
      font-family: inherit;
    }

    .range-input:focus {
      outline: none;
      border-color: var(--color-primary, #0066cc);
    }

    .range-separator {
      color: var(--color-text-secondary, #999);
    }
  `}emit(e){this.dispatchEvent(new CustomEvent(`value-change`,{detail:e}))}handleMinChange(e){this.emit(Ot(Dt(e),this.value.max))}handleMaxChange(e){this.emit(Ot(this.value.min,Dt(e)))}commit(){this.dispatchEvent(new CustomEvent(`commit`))}render(){let{min:e,max:t}=this.value;return C`
      <div class="range-slider">
        <input
          type="number"
          class="range-input"
          min=${this.min}
          max=${this.max}
          .value=${String(e??``)}
          @input=${this.handleMinChange}
          @blur=${this.commit}
          placeholder="Min"
        />
        <span class="range-separator">-</span>
        <input
          type="number"
          class="range-input"
          min=${this.min}
          max=${this.max}
          .value=${String(t??``)}
          @input=${this.handleMaxChange}
          @blur=${this.commit}
          placeholder="Max"
        />
      </div>
    `}};R([j({attribute:!1})],J.prototype,`value`,void 0),R([j({type:Number})],J.prototype,`min`,void 0),R([j({type:Number})],J.prototype,`max`,void 0),J=R([A(`range-slider`)],J);var kt=[],At=0,Y=class extends k{constructor(...e){super(...e),this.options=[],this.value=kt,this.placeholder=`Select...`,this.isOpen=!1,this.dropdownId=`multi-select-${At++}`}static{this.styles=o`
    /* The app's global reset (styles.css) does not reach into shadow roots. */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    :host {
      display: block;
    }

    .arrow {
      font-size: 10px;
      color: var(--color-text-secondary, #999);
    }

    /* A popover (top layer, light dismiss), placed under the toggle that opens it: the toggle is
       the popover's implicit anchor. */
    .dropdown {
      inset: auto;
      position-area: bottom span-right;
      width: anchor-size(width);
      margin: 2px 0 0;
      padding: 0;
      max-height: 200px;
      overflow-y: auto;
      color: inherit;
      background: white;
      border: 1px solid var(--color-border, #ddd);
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .option {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 8px;
      cursor: pointer;
      font-size: 13px;
    }

    .option:hover {
      background-color: var(--color-bg-hover, #f5f5f5);
    }

    .option input[type="checkbox"] {
      cursor: pointer;
    }
  `}onBeforeToggle(e){this.isOpen=e.newState===`open`}toggleOption(e){let t=this.value,n=t.includes(e)?t.filter(t=>t!==e):[...t,e];this.dispatchEvent(new CustomEvent(`value-change`,{detail:n}))}displayText(e){return e.length===0?this.placeholder:e.length===1?e[0]:`${e.length} selected`}render(){let e=this.value;return C`
      <div class="multi-select">
        <lit-button size="sm" extra-class="select-toggle" popovertarget=${this.dropdownId}><span>${this.displayText(e)}</span><span class="arrow">▼</span></lit-button>

        <div id=${this.dropdownId} class="dropdown" popover="auto" @beforetoggle=${this.onBeforeToggle}>
          ${this.isOpen?this.options.map(t=>C`
                  <label class="option">
                    <input
                      type="checkbox"
                      .checked=${e.includes(t)}
                      @change=${()=>this.toggleOption(t)}
                    />
                    <span>${t}</span>
                  </label>
                `):``}
        </div>
      </div>
    `}};R([j({attribute:!1})],Y.prototype,`options`,void 0),R([j({attribute:!1})],Y.prototype,`value`,void 0),R([j()],Y.prototype,`placeholder`,void 0),R([M()],Y.prototype,`isOpen`,void 0),Y=R([A(`multi-select`)],Y);var jt={},Mt=[],Nt=[`A`,`B`,`C`,`D`,`F`],Pt=[`1`,`2`,`3`,`4`],Ft=[`Yes`,`No`],X=class extends k{static{this.styles=o`
    :host {
      display: block;
    }

    .product-list-container {
      padding: 1.25rem;
      height: calc(100vh - 41px); /* Account for framework header */
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-sizing: border-box;
    }

    .page-header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
      flex-shrink: 0;
    }

    .page-header-row h1 {
      color: #333;
      margin: 0;
    }

    .table-area {
      position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }

    .loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      border-radius: 8px;
    }

    .loading-indicator {
      padding: 0.5rem 1rem;
      background-color: #f0f8ff;
      border-left: 4px solid #0066cc;
      margin-bottom: 1rem;
      border-radius: 4px;
      font-size: 14px;
      color: #333;
    }

    data-table {
      flex: 1;
      min-height: 0;
    }
  `}get currentPage(){return this.query.page}get pageSize(){return this.query.pageSize}get applied(){return this.query.filters}constructor(){super(),this.search=``,this.query=Ke(``),this.filters=new dt,this.expandedCodes=[],this.productsTask=new ct(this,{task:([e,t])=>ut.getProductsByCategory(`all`,e+1,t),args:()=>[this.currentPage,this.pageSize],onComplete:e=>{this.lastLoaded=e}}),this.displayProducts=[],this.renderFilter=e=>this.renderFilterCell(e),this.renderCell=(e,t,n)=>this.renderCellFor(e,t,n),this.columnKeys=N.map(e=>e.key),this.renderHeader=e=>C`<strong>${this.getColumnTitle(e)}</strong>`,new ft(this,this.filters)}get loaded(){return this.productsTask.value??this.lastLoaded}get totalPages(){return Math.ceil((this.loaded?.total??0)/this.pageSize)}getColumnTitle(e){return P(e)?.label??e}getColumnUnit(e){return P(e)?.unit}willUpdate(e){e.has(`search`)&&(this.query=Ke(this.search),this.hasUpdated||(this.expandedCodes=Xe(this.search)));let t=this.loaded?.products??[],n=this.applied;(t!==this.displayBase||n!==this.displayFilters)&&(this.displayBase=t,this.displayFilters=n,this.displayProducts=this.applyFilters(t));let r=this.filters.drafts;(r!==this.renderFilterDrafts||this.query!==this.renderFilterQuery)&&(this.renderFilterDrafts=r,this.renderFilterQuery=this.query,this.renderFilter=e=>this.renderFilterCell(e)),this.expandedCodes!==this.renderCellExpanded&&(this.renderCellExpanded=this.expandedCodes,this.renderCell=(e,t,n)=>this.renderCellFor(e,t,n))}applyFilters(e){let t=this.applied;return Object.keys(t).length===0?e:e.filter(e=>{for(let[n,r]of Object.entries(t)){if(!r)continue;let t=e[n];if(typeof r==`string`){if(r.length>0&&!t?.toString().toLowerCase().includes(r.toLowerCase()))return!1}else if(typeof r==`object`&&r&&(`min`in r||`max`in r)){let e=r,n=Number(t);if(e.min!==void 0&&n<e.min||e.max!==void 0&&n>e.max)return!1}else if(Array.isArray(r)&&r.length>0){if(typeof t==`boolean`){if(!r.map(e=>e===`Yes`||e!==`No`&&e).includes(t))return!1}else if(!r.includes(t))return!1}}return!0})}showList(e){let t=I(e);t!==I(this.query)&&(this.expandedCodes=[],Ze(t,[]),this.dispatchEvent(new CustomEvent(`navigate`,{detail:`/list${t}`})))}applyFilter(e,t){Ve(t,this.applied[e])||this.showList({...this.query,page:0,filters:{...this.applied,[e]:t}})}resetFilters(){this.filters.clear(),this.showList({...this.query,page:0,filters:{}})}handlePageChange(e){this.showList({...this.query,page:e.detail})}handlePageSizeChange(e){this.showList({...this.query,page:0,pageSize:e.detail})}setExpanded(e,t){let n=this.expandedCodes.filter(t=>t!==e),r=t?[...n,e]:n;this.expandedCodes=r,Ze(I(this.query),r)}shown(e){return this.filters.drafts[e]??this.applied[e]}renderFilterCell(e){let t=ze(e),n=this.filters;if(t===`progress-bar`||t===`large-counter`){let r=this.shown(e)??jt,i=t=>n.setDraft(e,t.detail),a=()=>this.applyFilter(e,this.shown(e));return t===`progress-bar`?C`
            <range-slider
              min="0"
              max="100"
              .value=${r}
              @value-change=${i}
              @commit=${a}
            ></range-slider>
          `:C`
            <range-slider
              .value=${r}
              @value-change=${i}
              @commit=${a}
            ></range-slider>
          `}let r=t===`grade-badge`?Nt:t===`nova-dots`?Pt:t===`boolean-yesno`?Ft:void 0;return r?C`
        <multi-select
          .options=${r}
          .value=${this.shown(e)??Mt}
          @value-change=${t=>{n.setDraft(e,t.detail),this.applyFilter(e,t.detail)}}
        ></multi-select>
      `:t===`product-image`?null:C`
        <text-search
          .value=${this.shown(e)??``}
          @value-change=${t=>n.setDraft(e,t.detail)}
          @commit=${()=>this.applyFilter(e,this.shown(e))}
        ></text-search>
      `}renderCellFor(e,t,n){let r=ze(t),i=this.getColumnUnit(t),a=String(n.code);return C`<cell-renderer
      .value=${e}
      .dataType=${r}
      .unit=${i}
      .expanded=${this.expandedCodes.includes(a)}
      @expanded-change=${e=>this.setExpanded(a,e.detail)}
    ></cell-renderer>`}renderContent(){let e=this.productsTask.status;if(e===z.ERROR){let e=this.productsTask.error;return C`<p>Error loading products: ${e instanceof Error?e.message:`Failed to fetch products`}</p>`}let t=e===z.PENDING||e===z.INITIAL;return(this.loaded?.products.length??0)>0?C`
        <div class="table-area">
          ${t?C`
                <div class="loading-overlay">
                  <div class="loading-indicator">Loading...</div>
                </div>
              `:``}
          <data-table
            .columns=${this.columnKeys}
            .value=${this.displayProducts}
            .totalPages=${this.totalPages}
            .page=${this.currentPage}
            .pageSize=${this.pageSize}
            show-filter-row
            .renderHeader=${this.renderHeader}
            .renderFilter=${this.renderFilter}
            .renderCell=${this.renderCell}
            @page-change=${this.handlePageChange}
            @page-size-change=${this.handlePageSizeChange}
          ></data-table>
        </div>
      `:t?C`<div class="loading-indicator">Loading products...</div>`:C`<p>No products found.</p>`}render(){return C`
      <div class="product-list-container">
        <div class="page-header-row">
          <h1>Products</h1>
          <lit-button extra-class="reset-button" @button-click=${this.resetFilters}>Reset Filters</lit-button>
        </div>

        ${this.renderContent()}
      </div>
    `}};R([j({attribute:!1})],X.prototype,`search`,void 0),R([M()],X.prototype,`expandedCodes`,void 0),X=R([A(`product-list`)],X);function Z(e){if(!e)return``;try{let t=e instanceof Date?e:new Date(e);return isNaN(t.getTime())?``:t.toISOString()}catch{return``}}var Q=class extends k{constructor(...e){super(...e),this.code=``,this.productTask=new ct(this,{task:async([e])=>{if(!e)return st;let[t,n]=await Promise.all([ut.getProduct(e),ut.getAdjacentProducts(e)]);return{product:t,adjacent:n}},args:()=>[this.code],onComplete:({product:e,adjacent:t})=>{e&&(this.previousProduct=e),this.previousAdjacent=t}}),this.previousProduct=null,this.previousAdjacent=null,this.expandedCode=null}static{this.styles=o`
    :host {
      display: block;
    }

    .product-detail-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      overflow-y: auto;
      height: calc(100vh - 41px); /* Account for framework header */
      box-sizing: border-box;
    }

    .navigation-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .product-navigation {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .position-info {
      font-size: 0.875rem;
      color: #6c757d;
      min-width: 80px;
      text-align: center;
    }

    .detail-area {
      position: relative;
    }

    .loading-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(255, 255, 255, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
      border-radius: 8px;
    }

    .loading-indicator {
      padding: 0.75rem 1.5rem;
      background-color: #f0f8ff;
      border-left: 4px solid #0066cc;
      border-radius: 4px;
      font-size: 14px;
      color: #333;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .product-detail {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      padding-bottom: 8rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .header-section {
      margin-bottom: 2rem;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #e9ecef;
    }

    .header-section h1 {
      margin: 0 0 1rem 0;
      color: #212529;
      font-size: 2rem;
    }

    .header-meta {
      display: flex;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;
    }

    .product-code {
      color: #6c757d;
      font-size: 0.95rem;
      font-family: monospace;
    }

    .content-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
    }

    .image-gallery {
      grid-column: 1 / -1;
    }

    .image-gallery h2 {
      margin: 0 0 1rem 0;
      color: #495057;
      font-size: 1.5rem;
    }

    .main-image {
      margin-bottom: 1rem;
    }

    h2 {
      margin: 0 0 1rem 0;
      color: #495057;
      font-size: 1.25rem;
      border-bottom: 1px solid #e9ecef;
      padding-bottom: 0.5rem;
    }

    .info-list {
      display: grid;
      grid-template-columns: 150px 1fr;
      gap: 0.75rem 1rem;
      margin: 0;
    }

    dt {
      font-weight: 600;
      color: #495057;
      align-self: start;
    }

    dd {
      margin: 0;
      color: #212529;
      min-width: 0;
    }

    .truncate-ellipsis {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      cursor: help;
    }

    .score-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 1.5rem;
    }

    .score-item {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .score-label {
      font-weight: 600;
      color: #495057;
      font-size: 0.875rem;
    }

    .loading-state,
    .error-state,
    .not-found-state {
      padding: 3rem;
      text-align: center;
      color: #6c757d;
    }

    .error-state {
      color: #dc3545;
    }

    .loading-state p {
      font-size: 1.125rem;
    }

    @media (max-width: 768px) {
      .product-detail-container {
        padding: 1rem;
      }

      .product-detail {
        padding: 1rem;
      }

      .header-section h1 {
        font-size: 1.5rem;
      }

      .content-grid {
        grid-template-columns: 1fr;
      }

      .info-list {
        grid-template-columns: 120px 1fr;
        gap: 0.5rem 0.75rem;
      }
    }
  `}get displayProduct(){return this.productTask.value?.product??this.previousProduct}get adjacent(){return this.productTask.value?.adjacent??this.previousAdjacent}get loadingState(){switch(this.productTask.status){case z.COMPLETE:return this.productTask.value?.product?`loaded`:`error`;case z.ERROR:return`error`;default:return`loading`}}get errorMessage(){if(this.productTask.status===z.ERROR){let e=this.productTask.error;return e instanceof Error?e.message:`Failed to fetch product`}return`Product not found`}get hasPrevious(){return this.adjacent?.previousId!=null}get hasNext(){return this.adjacent?.nextId!=null}get positionInfo(){return this.adjacent?`${this.adjacent.currentIndex} of ${this.adjacent.total}`:``}navigateToList(){Je()||this.dispatchEvent(new CustomEvent(`navigate`,{detail:`/list`}))}navigateToPrevious(){this.adjacent?.previousId&&this.dispatchEvent(new CustomEvent(`navigate`,{detail:`/detail/${this.adjacent.previousId}`}))}navigateToNext(){this.adjacent?.nextId&&this.dispatchEvent(new CustomEvent(`navigate`,{detail:`/detail/${this.adjacent.nextId}`}))}get createdDateStr(){return Z(this.displayProduct?.createdDate)}get lastUpdatedStr(){return Z(this.displayProduct?.lastUpdated)}get releaseDateStr(){return Z(this.displayProduct?.releaseDate)}get nextRestockDateStr(){return Z(this.displayProduct?.nextRestockDate)}render(){return C`
      <div class="product-detail-container">
        <div class="navigation-bar">
          <lit-button extra-class="back-button" @button-click=${this.navigateToList}>← Back to List</lit-button>
          <div class="product-navigation">
            <lit-button extra-class="nav-button" ?disabled=${!this.hasPrevious} @button-click=${this.navigateToPrevious}>← Previous</lit-button>
            <span class="position-info">${this.positionInfo}</span>
            <lit-button extra-class="nav-button" ?disabled=${!this.hasNext} @button-click=${this.navigateToNext}>Next →</lit-button>
          </div>
        </div>

        <div class="detail-area">
          ${this.loadingState===`loading`?C`
            <div class="loading-overlay">
              <div class="loading-indicator">Loading...</div>
            </div>
          `:``}

          ${this.displayProduct?C`
            <div class="product-detail">
              <div class="header-section">
                <h1>${this.displayProduct.productName||`Unknown Product`}</h1>
                <div class="header-meta">
                  <span class="product-code">Code: ${this.displayProduct.code}</span>
                  ${this.displayProduct.qualityScore?C`
                    <progress-bar .value=${this.displayProduct.qualityScore}></progress-bar>
                  `:``}
                </div>
              </div>

              <div class="content-grid">
                ${this.displayProduct.imageUrl?C`
                  <div class="image-gallery">
                    <h2>Product Images</h2>
                    <div class="main-image">
                      <product-image .value=${this.displayProduct.imageUrl} size="large"></product-image>
                    </div>
                  </div>
                `:``}

              <div class="info-section">
                <h2>Basic Information</h2>
                <dl class="info-list">
                  <dt>Product Name</dt>
                  <dd>${this.displayProduct.productName||`N/A`}</dd>

                  <dt>Brand</dt>
                  <dd>${this.displayProduct.brand||`N/A`}</dd>

                  <dt>Category</dt>
                  <dd>${this.displayProduct.category||`N/A`}</dd>

                  ${this.displayProduct.description?C`
                    <dt>Description</dt>
                    <dd><truncated-text
                      .value=${this.displayProduct.description}
                      .expanded=${this.expandedCode===this.code}
                      @expanded-change=${e=>this.expandedCode=e.detail?this.code:null}
                    ></truncated-text></dd>
                  `:``}

                  ${this.displayProduct.sku?C`
                    <dt>SKU</dt>
                    <dd>${this.displayProduct.sku}</dd>
                  `:``}

                  ${this.displayProduct.modelNumber?C`
                    <dt>Model Number</dt>
                    <dd>${this.displayProduct.modelNumber}</dd>
                  `:``}

                  ${this.displayProduct.barcode?C`
                    <dt>Barcode</dt>
                    <dd>${this.displayProduct.barcode}</dd>
                  `:``}

                  ${this.displayProduct.color?C`
                    <dt>Color</dt>
                    <dd><color-pill .value=${this.displayProduct.color}></color-pill></dd>
                  `:``}

                  ${this.displayProduct.material?C`
                    <dt>Material</dt>
                    <dd>${this.displayProduct.material}</dd>
                  `:``}

                  ${this.displayProduct.size?C`
                    <dt>Size</dt>
                    <dd>${this.displayProduct.size}</dd>
                  `:``}

                  ${this.displayProduct.weightKg?C`
                    <dt>Weight</dt>
                    <dd><decimal-units .value=${this.displayProduct.weightKg} unit="kg"></decimal-units></dd>
                  `:``}

                  ${this.displayProduct.dimensionsCm?C`
                    <dt>Dimensions</dt>
                    <dd>${this.displayProduct.dimensionsCm}</dd>
                  `:``}

                  <dt>Created</dt>
                  <dd><absolute-date .value=${this.createdDateStr}></absolute-date></dd>

                  <dt>Last Updated</dt>
                  <dd><relative-date .value=${this.lastUpdatedStr}></relative-date></dd>

                  ${this.releaseDateStr?C`
                    <dt>Release Date</dt>
                    <dd><absolute-date .value=${this.releaseDateStr}></absolute-date></dd>
                  `:``}
                </dl>
              </div>

              ${this.displayProduct.grade||this.displayProduct.safetyRating||this.displayProduct.customerRating||this.displayProduct.ecoScore?C`
                <div class="health-section">
                  <h2>Quality & Ratings</h2>
                  <div class="score-grid">
                    ${this.displayProduct.grade?C`
                      <div class="score-item">
                        <span class="score-label">Grade</span>
                        <grade-badge .value=${this.displayProduct.grade}></grade-badge>
                      </div>
                    `:``}

                    ${this.displayProduct.safetyRating?C`
                      <div class="score-item">
                        <span class="score-label">Safety Rating</span>
                        <nova-dots .value=${this.displayProduct.safetyRating}></nova-dots>
                      </div>
                    `:``}

                    ${this.displayProduct.ecoScore?C`
                      <div class="score-item">
                        <span class="score-label">Eco Score</span>
                        <progress-bar .value=${this.displayProduct.ecoScore}></progress-bar>
                      </div>
                    `:``}
                  </div>
                </div>
              `:``}

              ${this.displayProduct.unitsSold||this.displayProduct.reviewCount?C`
                <div class="stats-section">
                  <h2>Statistics</h2>
                  <dl class="info-list">
                    ${this.displayProduct.unitsSold?C`
                      <dt>Units Sold</dt>
                      <dd><large-counter .value=${this.displayProduct.unitsSold}></large-counter></dd>
                    `:``}

                    ${this.displayProduct.reviewCount?C`
                      <dt>Review Count</dt>
                      <dd><large-counter .value=${this.displayProduct.reviewCount}></large-counter></dd>
                    `:``}

                    ${this.displayProduct.customerRating?C`
                      <dt>Customer Rating</dt>
                      <dd><star-rating .value=${this.displayProduct.customerRating}></star-rating></dd>
                    `:``}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.price||this.displayProduct.cost||this.displayProduct.wholesalePrice?C`
                <div class="pricing-section">
                  <h2>Pricing & Financial</h2>
                  <dl class="info-list">
                    ${this.displayProduct.price?C`
                      <dt>Price</dt>
                      <dd><decimal-units .value=${this.displayProduct.price} .unit=${this.displayProduct.currencyCode||``}></decimal-units></dd>
                    `:``}

                    ${this.displayProduct.cost?C`
                      <dt>Cost</dt>
                      <dd><decimal-units .value=${this.displayProduct.cost} .unit=${this.displayProduct.currencyCode||``}></decimal-units></dd>
                    `:``}

                    ${this.displayProduct.wholesalePrice?C`
                      <dt>Wholesale Price</dt>
                      <dd><decimal-units .value=${this.displayProduct.wholesalePrice} .unit=${this.displayProduct.currencyCode||``}></decimal-units></dd>
                    `:``}

                    ${this.displayProduct.taxRate===void 0?``:C`
                      <dt>Tax Rate</dt>
                      <dd><decimal-units .value=${this.displayProduct.taxRate} unit="%"></decimal-units></dd>
                    `}

                    ${this.displayProduct.discountPercent===void 0?``:C`
                      <dt>Discount</dt>
                      <dd><decimal-units .value=${this.displayProduct.discountPercent} unit="%"></decimal-units></dd>
                    `}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.stockQuantity!==void 0||this.displayProduct.warehouseLocation||this.displayProduct.reorderLevel!==void 0?C`
                <div class="inventory-section">
                  <h2>Inventory</h2>
                  <dl class="info-list">
                    ${this.displayProduct.stockQuantity===void 0?``:C`
                      <dt>Stock Quantity</dt>
                      <dd><decimal-units .value=${this.displayProduct.stockQuantity}></decimal-units></dd>
                    `}

                    ${this.displayProduct.reorderLevel===void 0?``:C`
                      <dt>Reorder Level</dt>
                      <dd><decimal-units .value=${this.displayProduct.reorderLevel}></decimal-units></dd>
                    `}

                    ${this.displayProduct.warehouseLocation?C`
                      <dt>Warehouse Location</dt>
                      <dd>${this.displayProduct.warehouseLocation}</dd>
                    `:``}

                    ${this.displayProduct.inStock===void 0?``:C`
                      <dt>In Stock</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.inStock}></boolean-yesno></dd>
                    `}

                    ${this.nextRestockDateStr?C`
                      <dt>Next Restock</dt>
                      <dd><absolute-date .value=${this.nextRestockDateStr}></absolute-date></dd>
                    `:``}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.originCountry||this.displayProduct.manufacturerCountry||this.displayProduct.shippingZone?C`
                <div class="geographic-section">
                  <h2>Geographic Information</h2>
                  <dl class="info-list">
                    ${this.displayProduct.originCountry?C`
                      <dt>Origin Country</dt>
                      <dd>${this.displayProduct.originCountry}</dd>
                    `:``}

                    ${this.displayProduct.manufacturerCountry?C`
                      <dt>Manufacturer Country</dt>
                      <dd>${this.displayProduct.manufacturerCountry}</dd>
                    `:``}

                    ${this.displayProduct.shippingZone?C`
                      <dt>Shipping Zone</dt>
                      <dd>${this.displayProduct.shippingZone}</dd>
                    `:``}

                    ${this.displayProduct.productLanguage?C`
                      <dt>Product Language</dt>
                      <dd>${this.displayProduct.productLanguage}</dd>
                    `:``}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.firstName||this.displayProduct.lastName||this.displayProduct.supplierEmail||this.displayProduct.supplierPhone?C`
                <div class="supplier-section">
                  <h2>Supplier Contact</h2>
                  <dl class="info-list">
                    ${this.displayProduct.firstName||this.displayProduct.lastName?C`
                      <dt>Contact Name</dt>
                      <dd>${this.displayProduct.firstName} ${this.displayProduct.lastName}</dd>
                    `:``}

                    ${this.displayProduct.supplierEmail?C`
                      <dt>Email</dt>
                      <dd><span class="truncate-ellipsis" title=${this.displayProduct.supplierEmail}>${this.displayProduct.supplierEmail}</span></dd>
                    `:``}

                    ${this.displayProduct.supplierPhone?C`
                      <dt>Phone</dt>
                      <dd>${this.displayProduct.supplierPhone}</dd>
                    `:``}

                    ${this.displayProduct.supplierTaxId?C`
                      <dt>Tax ID</dt>
                      <dd>${this.displayProduct.supplierTaxId}</dd>
                    `:``}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.isFeatured||this.displayProduct.isBestSeller||this.displayProduct.requiresShipping||this.displayProduct.isDigital||this.displayProduct.hasWarranty?C`
                <div class="features-section">
                  <h2>Product Features</h2>
                  <dl class="info-list">
                    ${this.displayProduct.isFeatured===void 0?``:C`
                      <dt>Featured</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.isFeatured}></boolean-yesno></dd>
                    `}

                    ${this.displayProduct.isBestSeller===void 0?``:C`
                      <dt>Best Seller</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.isBestSeller}></boolean-yesno></dd>
                    `}

                    ${this.displayProduct.requiresShipping===void 0?``:C`
                      <dt>Requires Shipping</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.requiresShipping}></boolean-yesno></dd>
                    `}

                    ${this.displayProduct.isDigital===void 0?``:C`
                      <dt>Digital Product</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.isDigital}></boolean-yesno></dd>
                    `}

                    ${this.displayProduct.hasWarranty===void 0?``:C`
                      <dt>Has Warranty</dt>
                      <dd><boolean-yesno .value=${this.displayProduct.hasWarranty}></boolean-yesno></dd>
                    `}

                    ${this.displayProduct.warrantyMonths===void 0?``:C`
                      <dt>Warranty Period</dt>
                      <dd><decimal-units .value=${this.displayProduct.warrantyMonths} unit="months"></decimal-units></dd>
                    `}

                    ${this.displayProduct.certification?C`
                      <dt>Certification</dt>
                      <dd>${this.displayProduct.certification}</dd>
                    `:``}
                  </dl>
                </div>
              `:``}

              ${this.displayProduct.shippingDepartureTime||this.displayProduct.flightDurationHours!==void 0?C`
                <div class="shipping-section">
                  <h2>Shipping Information</h2>
                  <dl class="info-list">
                    ${this.displayProduct.shippingDepartureTime?C`
                      <dt>Departure Time</dt>
                      <dd><time-format .value=${this.displayProduct.shippingDepartureTime}></time-format></dd>
                    `:``}

                    ${this.displayProduct.flightDurationHours===void 0?``:C`
                      <dt>Flight Duration</dt>
                      <dd><decimal-units .value=${this.displayProduct.flightDurationHours} unit="hours"></decimal-units></dd>
                    `}
                  </dl>
                </div>
              `:``}
            </div>
          </div>
        `:this.loadingState===`loading`?C`
          <div class="loading-state">
            <p>Loading product...</p>
          </div>
        `:this.loadingState===`error`?C`
          <div class="error-state">
            <p>Error loading product: ${this.errorMessage}</p>
          </div>
        `:C`
          <div class="not-found-state">
            <p>Product not found.</p>
          </div>
        `}
        </div>
      </div>
    `}};R([j()],Q.prototype,`code`,void 0),R([M()],Q.prototype,`expandedCode`,void 0),Q=R([A(`product-detail`)],Q);var $=`/demos/2026-11/lit/`.replace(/\/$/,``),It=class extends k{constructor(...e){super(...e),this.route={page:`list`,search:``},this.onPopState=()=>this.handleRoute()}static{this.styles=o`
    :host {
      display: block;
      height: 100vh;
      overflow: hidden;
    }
  `}connectedCallback(){super.connectedCallback(),this.handleRoute(),window.addEventListener(`popstate`,this.onPopState),this.addEventListener(`navigate-to-detail`,(e=>{this.navigate(`/detail/${e.detail}`)}))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`popstate`,this.onPopState)}handleRoute(){let e=window.location.pathname,t=$?e.replace($,``):e;this.route=t.startsWith(`/detail/`)?{page:`detail`,code:t.replace(`/detail/`,``)}:{page:`list`,search:window.location.search}}navigate(e,{replace:t=!1}={}){t?window.history.replaceState({},``,$+e):window.history.pushState({},``,$+e),this.handleRoute()}render(){return C`
      <framework-header></framework-header>
      ${this.route.page===`list`?C`<product-list
            .search=${this.route.search}
            @navigate=${e=>this.navigate(e.detail,{replace:!0})}
          ></product-list>`:C`<product-detail
            .code=${this.route.code}
            @navigate=${e=>this.navigate(e.detail)}
          ></product-detail>`}
    `}};R([M()],It.prototype,`route`,void 0),It=R([A(`lit-app`)],It);