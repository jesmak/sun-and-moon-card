/*! sun-and-moon-card 1.0.1 | MIT License */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __decorateClass = (decorators, target, key, kind) => {
  var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
  for (var i5 = decorators.length - 1, decorator; i5 >= 0; i5--)
    if (decorator = decorators[i5])
      result = (kind ? decorator(target, key, result) : decorator(result)) || result;
  if (kind && result) __defProp(target, key, result);
  return result;
};

// node_modules/@lit/reactive-element/css-tag.js
var t = globalThis;
var e = t.ShadowRoot && (void 0 === t.ShadyCSS || t.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype;
var s = /* @__PURE__ */ Symbol();
var o = /* @__PURE__ */ new WeakMap();
var n = class {
  constructor(t4, e5, o6) {
    if (this._$cssResult$ = true, o6 !== s) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t4, this.t = e5;
  }
  get styleSheet() {
    let t4 = this.o;
    const s4 = this.t;
    if (e && void 0 === t4) {
      const e5 = void 0 !== s4 && 1 === s4.length;
      e5 && (t4 = o.get(s4)), void 0 === t4 && ((this.o = t4 = new CSSStyleSheet()).replaceSync(this.cssText), e5 && o.set(s4, t4));
    }
    return t4;
  }
  toString() {
    return this.cssText;
  }
};
var r = (t4) => new n("string" == typeof t4 ? t4 : t4 + "", void 0, s);
var i = (t4, ...e5) => {
  const o6 = 1 === t4.length ? t4[0] : e5.reduce((e6, s4, o7) => e6 + ((t5) => {
    if (true === t5._$cssResult$) return t5.cssText;
    if ("number" == typeof t5) return t5;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t5 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s4) + t4[o7 + 1], t4[0]);
  return new n(o6, t4, s);
};
var S = (s4, o6) => {
  if (e) s4.adoptedStyleSheets = o6.map((t4) => t4 instanceof CSSStyleSheet ? t4 : t4.styleSheet);
  else for (const e5 of o6) {
    const o7 = document.createElement("style"), n5 = t.litNonce;
    void 0 !== n5 && o7.setAttribute("nonce", n5), o7.textContent = e5.cssText, s4.appendChild(o7);
  }
};
var c = e ? (t4) => t4 : (t4) => t4 instanceof CSSStyleSheet ? ((t5) => {
  let e5 = "";
  for (const s4 of t5.cssRules) e5 += s4.cssText;
  return r(e5);
})(t4) : t4;

// node_modules/@lit/reactive-element/reactive-element.js
var { is: i2, defineProperty: e2, getOwnPropertyDescriptor: h, getOwnPropertyNames: r2, getOwnPropertySymbols: o2, getPrototypeOf: n2 } = Object;
var a = globalThis;
var c2 = a.trustedTypes;
var l = c2 ? c2.emptyScript : "";
var p = a.reactiveElementPolyfillSupport;
var d = (t4, s4) => t4;
var u = { toAttribute(t4, s4) {
  switch (s4) {
    case Boolean:
      t4 = t4 ? l : null;
      break;
    case Object:
    case Array:
      t4 = null == t4 ? t4 : JSON.stringify(t4);
  }
  return t4;
}, fromAttribute(t4, s4) {
  let i5 = t4;
  switch (s4) {
    case Boolean:
      i5 = null !== t4;
      break;
    case Number:
      i5 = null === t4 ? null : Number(t4);
      break;
    case Object:
    case Array:
      try {
        i5 = JSON.parse(t4);
      } catch (t5) {
        i5 = null;
      }
  }
  return i5;
} };
var f = (t4, s4) => !i2(t4, s4);
var b = { attribute: true, type: String, converter: u, reflect: false, useDefault: false, hasChanged: f };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), a.litPropertyMetadata ?? (a.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
var y = class extends HTMLElement {
  static addInitializer(t4) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t4);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t4, s4 = b) {
    if (s4.state && (s4.attribute = false), this._$Ei(), this.prototype.hasOwnProperty(t4) && ((s4 = Object.create(s4)).wrapped = true), this.elementProperties.set(t4, s4), !s4.noAccessor) {
      const i5 = /* @__PURE__ */ Symbol(), h3 = this.getPropertyDescriptor(t4, i5, s4);
      void 0 !== h3 && e2(this.prototype, t4, h3);
    }
  }
  static getPropertyDescriptor(t4, s4, i5) {
    const { get: e5, set: r6 } = h(this.prototype, t4) ?? { get() {
      return this[s4];
    }, set(t5) {
      this[s4] = t5;
    } };
    return { get: e5, set(s5) {
      const h3 = e5?.call(this);
      r6?.call(this, s5), this.requestUpdate(t4, h3, i5);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t4) {
    return this.elementProperties.get(t4) ?? b;
  }
  static _$Ei() {
    if (this.hasOwnProperty(d("elementProperties"))) return;
    const t4 = n2(this);
    t4.finalize(), void 0 !== t4.l && (this.l = [...t4.l]), this.elementProperties = new Map(t4.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(d("finalized"))) return;
    if (this.finalized = true, this._$Ei(), this.hasOwnProperty(d("properties"))) {
      const t5 = this.properties, s4 = [...r2(t5), ...o2(t5)];
      for (const i5 of s4) this.createProperty(i5, t5[i5]);
    }
    const t4 = this[Symbol.metadata];
    if (null !== t4) {
      const s4 = litPropertyMetadata.get(t4);
      if (void 0 !== s4) for (const [t5, i5] of s4) this.elementProperties.set(t5, i5);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t5, s4] of this.elementProperties) {
      const i5 = this._$Eu(t5, s4);
      void 0 !== i5 && this._$Eh.set(i5, t5);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(s4) {
    const i5 = [];
    if (Array.isArray(s4)) {
      const e5 = new Set(s4.flat(1 / 0).reverse());
      for (const s5 of e5) i5.unshift(c(s5));
    } else void 0 !== s4 && i5.push(c(s4));
    return i5;
  }
  static _$Eu(t4, s4) {
    const i5 = s4.attribute;
    return false === i5 ? void 0 : "string" == typeof i5 ? i5 : "string" == typeof t4 ? t4.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = false, this.hasUpdated = false, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t4) => this.enableUpdating = t4), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t4) => t4(this));
  }
  addController(t4) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t4), void 0 !== this.renderRoot && this.isConnected && t4.hostConnected?.();
  }
  removeController(t4) {
    this._$EO?.delete(t4);
  }
  _$E_() {
    const t4 = /* @__PURE__ */ new Map(), s4 = this.constructor.elementProperties;
    for (const i5 of s4.keys()) this.hasOwnProperty(i5) && (t4.set(i5, this[i5]), delete this[i5]);
    t4.size > 0 && (this._$Ep = t4);
  }
  createRenderRoot() {
    const t4 = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return S(t4, this.constructor.elementStyles), t4;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), this._$EO?.forEach((t4) => t4.hostConnected?.());
  }
  enableUpdating(t4) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t4) => t4.hostDisconnected?.());
  }
  attributeChangedCallback(t4, s4, i5) {
    this._$AK(t4, i5);
  }
  _$ET(t4, s4) {
    const i5 = this.constructor.elementProperties.get(t4), e5 = this.constructor._$Eu(t4, i5);
    if (void 0 !== e5 && true === i5.reflect) {
      const h3 = (void 0 !== i5.converter?.toAttribute ? i5.converter : u).toAttribute(s4, i5.type);
      this._$Em = t4, null == h3 ? this.removeAttribute(e5) : this.setAttribute(e5, h3), this._$Em = null;
    }
  }
  _$AK(t4, s4) {
    const i5 = this.constructor, e5 = i5._$Eh.get(t4);
    if (void 0 !== e5 && this._$Em !== e5) {
      const t5 = i5.getPropertyOptions(e5), h3 = "function" == typeof t5.converter ? { fromAttribute: t5.converter } : void 0 !== t5.converter?.fromAttribute ? t5.converter : u;
      this._$Em = e5;
      const r6 = h3.fromAttribute(s4, t5.type);
      this[e5] = r6 ?? this._$Ej?.get(e5) ?? r6, this._$Em = null;
    }
  }
  requestUpdate(t4, s4, i5, e5 = false, h3) {
    if (void 0 !== t4) {
      const r6 = this.constructor;
      if (false === e5 && (h3 = this[t4]), i5 ?? (i5 = r6.getPropertyOptions(t4)), !((i5.hasChanged ?? f)(h3, s4) || i5.useDefault && i5.reflect && h3 === this._$Ej?.get(t4) && !this.hasAttribute(r6._$Eu(t4, i5)))) return;
      this.C(t4, s4, i5);
    }
    false === this.isUpdatePending && (this._$ES = this._$EP());
  }
  C(t4, s4, { useDefault: i5, reflect: e5, wrapped: h3 }, r6) {
    i5 && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t4) && (this._$Ej.set(t4, r6 ?? s4 ?? this[t4]), true !== h3 || void 0 !== r6) || (this._$AL.has(t4) || (this.hasUpdated || i5 || (s4 = void 0), this._$AL.set(t4, s4)), true === e5 && this._$Em !== t4 && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t4));
  }
  async _$EP() {
    this.isUpdatePending = true;
    try {
      await this._$ES;
    } catch (t5) {
      Promise.reject(t5);
    }
    const t4 = this.scheduleUpdate();
    return null != t4 && await t4, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [t6, s5] of this._$Ep) this[t6] = s5;
        this._$Ep = void 0;
      }
      const t5 = this.constructor.elementProperties;
      if (t5.size > 0) for (const [s5, i5] of t5) {
        const { wrapped: t6 } = i5, e5 = this[s5];
        true !== t6 || this._$AL.has(s5) || void 0 === e5 || this.C(s5, void 0, i5, e5);
      }
    }
    let t4 = false;
    const s4 = this._$AL;
    try {
      t4 = this.shouldUpdate(s4), t4 ? (this.willUpdate(s4), this._$EO?.forEach((t5) => t5.hostUpdate?.()), this.update(s4)) : this._$EM();
    } catch (s5) {
      throw t4 = false, this._$EM(), s5;
    }
    t4 && this._$AE(s4);
  }
  willUpdate(t4) {
  }
  _$AE(t4) {
    this._$EO?.forEach((t5) => t5.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t4)), this.updated(t4);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t4) {
    return true;
  }
  update(t4) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t5) => this._$ET(t5, this[t5]))), this._$EM();
  }
  updated(t4) {
  }
  firstUpdated(t4) {
  }
};
y.elementStyles = [], y.shadowRootOptions = { mode: "open" }, y[d("elementProperties")] = /* @__PURE__ */ new Map(), y[d("finalized")] = /* @__PURE__ */ new Map(), p?.({ ReactiveElement: y }), (a.reactiveElementVersions ?? (a.reactiveElementVersions = [])).push("2.1.2");

// node_modules/lit-html/lit-html.js
var t2 = globalThis;
var i3 = (t4) => t4;
var s2 = t2.trustedTypes;
var e3 = s2 ? s2.createPolicy("lit-html", { createHTML: (t4) => t4 }) : void 0;
var h2 = "$lit$";
var o3 = `lit$${Math.random().toFixed(9).slice(2)}$`;
var n3 = "?" + o3;
var r3 = `<${n3}>`;
var l2 = document;
var c3 = () => l2.createComment("");
var a2 = (t4) => null === t4 || "object" != typeof t4 && "function" != typeof t4;
var u2 = Array.isArray;
var d2 = (t4) => u2(t4) || "function" == typeof t4?.[Symbol.iterator];
var f2 = "[ 	\n\f\r]";
var v = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g;
var _ = /-->/g;
var m = />/g;
var p2 = RegExp(`>|${f2}(?:([^\\s"'>=/]+)(${f2}*=${f2}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g");
var g = /'/g;
var $ = /"/g;
var y2 = /^(?:script|style|textarea|title)$/i;
var x = (t4) => (i5, ...s4) => ({ _$litType$: t4, strings: i5, values: s4 });
var b2 = x(1);
var w = x(2);
var T = x(3);
var E = /* @__PURE__ */ Symbol.for("lit-noChange");
var A = /* @__PURE__ */ Symbol.for("lit-nothing");
var C = /* @__PURE__ */ new WeakMap();
var P = l2.createTreeWalker(l2, 129);
function V(t4, i5) {
  if (!u2(t4) || !t4.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return void 0 !== e3 ? e3.createHTML(i5) : i5;
}
var N = (t4, i5) => {
  const s4 = t4.length - 1, e5 = [];
  let n5, l3 = 2 === i5 ? "<svg>" : 3 === i5 ? "<math>" : "", c4 = v;
  for (let i6 = 0; i6 < s4; i6++) {
    const s5 = t4[i6];
    let a3, u3, d3 = -1, f3 = 0;
    for (; f3 < s5.length && (c4.lastIndex = f3, u3 = c4.exec(s5), null !== u3); ) f3 = c4.lastIndex, c4 === v ? "!--" === u3[1] ? c4 = _ : void 0 !== u3[1] ? c4 = m : void 0 !== u3[2] ? (y2.test(u3[2]) && (n5 = RegExp("</" + u3[2], "g")), c4 = p2) : void 0 !== u3[3] && (c4 = p2) : c4 === p2 ? ">" === u3[0] ? (c4 = n5 ?? v, d3 = -1) : void 0 === u3[1] ? d3 = -2 : (d3 = c4.lastIndex - u3[2].length, a3 = u3[1], c4 = void 0 === u3[3] ? p2 : '"' === u3[3] ? $ : g) : c4 === $ || c4 === g ? c4 = p2 : c4 === _ || c4 === m ? c4 = v : (c4 = p2, n5 = void 0);
    const x2 = c4 === p2 && t4[i6 + 1].startsWith("/>") ? " " : "";
    l3 += c4 === v ? s5 + r3 : d3 >= 0 ? (e5.push(a3), s5.slice(0, d3) + h2 + s5.slice(d3) + o3 + x2) : s5 + o3 + (-2 === d3 ? i6 : x2);
  }
  return [V(t4, l3 + (t4[s4] || "<?>") + (2 === i5 ? "</svg>" : 3 === i5 ? "</math>" : "")), e5];
};
var S2 = class _S {
  constructor({ strings: t4, _$litType$: i5 }, e5) {
    let r6;
    this.parts = [];
    let l3 = 0, a3 = 0;
    const u3 = t4.length - 1, d3 = this.parts, [f3, v2] = N(t4, i5);
    if (this.el = _S.createElement(f3, e5), P.currentNode = this.el.content, 2 === i5 || 3 === i5) {
      const t5 = this.el.content.firstChild;
      t5.replaceWith(...t5.childNodes);
    }
    for (; null !== (r6 = P.nextNode()) && d3.length < u3; ) {
      if (1 === r6.nodeType) {
        if (r6.hasAttributes()) for (const t5 of r6.getAttributeNames()) if (t5.endsWith(h2)) {
          const i6 = v2[a3++], s4 = r6.getAttribute(t5).split(o3), e6 = /([.?@])?(.*)/.exec(i6);
          d3.push({ type: 1, index: l3, name: e6[2], strings: s4, ctor: "." === e6[1] ? I : "?" === e6[1] ? L : "@" === e6[1] ? z : H }), r6.removeAttribute(t5);
        } else t5.startsWith(o3) && (d3.push({ type: 6, index: l3 }), r6.removeAttribute(t5));
        if (y2.test(r6.tagName)) {
          const t5 = r6.textContent.split(o3), i6 = t5.length - 1;
          if (i6 > 0) {
            r6.textContent = s2 ? s2.emptyScript : "";
            for (let s4 = 0; s4 < i6; s4++) r6.append(t5[s4], c3()), P.nextNode(), d3.push({ type: 2, index: ++l3 });
            r6.append(t5[i6], c3());
          }
        }
      } else if (8 === r6.nodeType) if (r6.data === n3) d3.push({ type: 2, index: l3 });
      else {
        let t5 = -1;
        for (; -1 !== (t5 = r6.data.indexOf(o3, t5 + 1)); ) d3.push({ type: 7, index: l3 }), t5 += o3.length - 1;
      }
      l3++;
    }
  }
  static createElement(t4, i5) {
    const s4 = l2.createElement("template");
    return s4.innerHTML = t4, s4;
  }
};
function M(t4, i5, s4 = t4, e5) {
  if (i5 === E) return i5;
  let h3 = void 0 !== e5 ? s4._$Co?.[e5] : s4._$Cl;
  const o6 = a2(i5) ? void 0 : i5._$litDirective$;
  return h3?.constructor !== o6 && (h3?._$AO?.(false), void 0 === o6 ? h3 = void 0 : (h3 = new o6(t4), h3._$AT(t4, s4, e5)), void 0 !== e5 ? (s4._$Co ?? (s4._$Co = []))[e5] = h3 : s4._$Cl = h3), void 0 !== h3 && (i5 = M(t4, h3._$AS(t4, i5.values), h3, e5)), i5;
}
var R = class {
  constructor(t4, i5) {
    this._$AV = [], this._$AN = void 0, this._$AD = t4, this._$AM = i5;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t4) {
    const { el: { content: i5 }, parts: s4 } = this._$AD, e5 = (t4?.creationScope ?? l2).importNode(i5, true);
    P.currentNode = e5;
    let h3 = P.nextNode(), o6 = 0, n5 = 0, r6 = s4[0];
    for (; void 0 !== r6; ) {
      if (o6 === r6.index) {
        let i6;
        2 === r6.type ? i6 = new k(h3, h3.nextSibling, this, t4) : 1 === r6.type ? i6 = new r6.ctor(h3, r6.name, r6.strings, this, t4) : 6 === r6.type && (i6 = new Z(h3, this, t4)), this._$AV.push(i6), r6 = s4[++n5];
      }
      o6 !== r6?.index && (h3 = P.nextNode(), o6++);
    }
    return P.currentNode = l2, e5;
  }
  p(t4) {
    let i5 = 0;
    for (const s4 of this._$AV) void 0 !== s4 && (void 0 !== s4.strings ? (s4._$AI(t4, s4, i5), i5 += s4.strings.length - 2) : s4._$AI(t4[i5])), i5++;
  }
};
var k = class _k {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t4, i5, s4, e5) {
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t4, this._$AB = i5, this._$AM = s4, this.options = e5, this._$Cv = e5?.isConnected ?? true;
  }
  get parentNode() {
    let t4 = this._$AA.parentNode;
    const i5 = this._$AM;
    return void 0 !== i5 && 11 === t4?.nodeType && (t4 = i5.parentNode), t4;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t4, i5 = this) {
    t4 = M(this, t4, i5), a2(t4) ? t4 === A || null == t4 || "" === t4 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t4 !== this._$AH && t4 !== E && this._(t4) : void 0 !== t4._$litType$ ? this.$(t4) : void 0 !== t4.nodeType ? this.T(t4) : d2(t4) ? this.k(t4) : this._(t4);
  }
  O(t4) {
    return this._$AA.parentNode.insertBefore(t4, this._$AB);
  }
  T(t4) {
    this._$AH !== t4 && (this._$AR(), this._$AH = this.O(t4));
  }
  _(t4) {
    this._$AH !== A && a2(this._$AH) ? this._$AA.nextSibling.data = t4 : this.T(l2.createTextNode(t4)), this._$AH = t4;
  }
  $(t4) {
    const { values: i5, _$litType$: s4 } = t4, e5 = "number" == typeof s4 ? this._$AC(t4) : (void 0 === s4.el && (s4.el = S2.createElement(V(s4.h, s4.h[0]), this.options)), s4);
    if (this._$AH?._$AD === e5) this._$AH.p(i5);
    else {
      const t5 = new R(e5, this), s5 = t5.u(this.options);
      t5.p(i5), this.T(s5), this._$AH = t5;
    }
  }
  _$AC(t4) {
    let i5 = C.get(t4.strings);
    return void 0 === i5 && C.set(t4.strings, i5 = new S2(t4)), i5;
  }
  k(t4) {
    u2(this._$AH) || (this._$AH = [], this._$AR());
    const i5 = this._$AH;
    let s4, e5 = 0;
    for (const h3 of t4) e5 === i5.length ? i5.push(s4 = new _k(this.O(c3()), this.O(c3()), this, this.options)) : s4 = i5[e5], s4._$AI(h3), e5++;
    e5 < i5.length && (this._$AR(s4 && s4._$AB.nextSibling, e5), i5.length = e5);
  }
  _$AR(t4 = this._$AA.nextSibling, s4) {
    for (this._$AP?.(false, true, s4); t4 !== this._$AB; ) {
      const s5 = i3(t4).nextSibling;
      i3(t4).remove(), t4 = s5;
    }
  }
  setConnected(t4) {
    void 0 === this._$AM && (this._$Cv = t4, this._$AP?.(t4));
  }
};
var H = class {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t4, i5, s4, e5, h3) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t4, this.name = i5, this._$AM = e5, this.options = h3, s4.length > 2 || "" !== s4[0] || "" !== s4[1] ? (this._$AH = Array(s4.length - 1).fill(new String()), this.strings = s4) : this._$AH = A;
  }
  _$AI(t4, i5 = this, s4, e5) {
    const h3 = this.strings;
    let o6 = false;
    if (void 0 === h3) t4 = M(this, t4, i5, 0), o6 = !a2(t4) || t4 !== this._$AH && t4 !== E, o6 && (this._$AH = t4);
    else {
      const e6 = t4;
      let n5, r6;
      for (t4 = h3[0], n5 = 0; n5 < h3.length - 1; n5++) r6 = M(this, e6[s4 + n5], i5, n5), r6 === E && (r6 = this._$AH[n5]), o6 || (o6 = !a2(r6) || r6 !== this._$AH[n5]), r6 === A ? t4 = A : t4 !== A && (t4 += (r6 ?? "") + h3[n5 + 1]), this._$AH[n5] = r6;
    }
    o6 && !e5 && this.j(t4);
  }
  j(t4) {
    t4 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t4 ?? "");
  }
};
var I = class extends H {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t4) {
    this.element[this.name] = t4 === A ? void 0 : t4;
  }
};
var L = class extends H {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t4) {
    this.element.toggleAttribute(this.name, !!t4 && t4 !== A);
  }
};
var z = class extends H {
  constructor(t4, i5, s4, e5, h3) {
    super(t4, i5, s4, e5, h3), this.type = 5;
  }
  _$AI(t4, i5 = this) {
    if ((t4 = M(this, t4, i5, 0) ?? A) === E) return;
    const s4 = this._$AH, e5 = t4 === A && s4 !== A || t4.capture !== s4.capture || t4.once !== s4.once || t4.passive !== s4.passive, h3 = t4 !== A && (s4 === A || e5);
    e5 && this.element.removeEventListener(this.name, this, s4), h3 && this.element.addEventListener(this.name, this, t4), this._$AH = t4;
  }
  handleEvent(t4) {
    "function" == typeof this._$AH ? this._$AH.call(this.options?.host ?? this.element, t4) : this._$AH.handleEvent(t4);
  }
};
var Z = class {
  constructor(t4, i5, s4) {
    this.element = t4, this.type = 6, this._$AN = void 0, this._$AM = i5, this.options = s4;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t4) {
    M(this, t4);
  }
};
var B = t2.litHtmlPolyfillSupport;
B?.(S2, k), (t2.litHtmlVersions ?? (t2.litHtmlVersions = [])).push("3.3.3");
var D = (t4, i5, s4) => {
  const e5 = s4?.renderBefore ?? i5;
  let h3 = e5._$litPart$;
  if (void 0 === h3) {
    const t5 = s4?.renderBefore ?? null;
    e5._$litPart$ = h3 = new k(i5.insertBefore(c3(), t5), t5, void 0, s4 ?? {});
  }
  return h3._$AI(t4), h3;
};

// node_modules/lit-element/lit-element.js
var s3 = globalThis;
var i4 = class extends y {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var _a;
    const t4 = super.createRenderRoot();
    return (_a = this.renderOptions).renderBefore ?? (_a.renderBefore = t4.firstChild), t4;
  }
  update(t4) {
    const r6 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t4), this._$Do = D(r6, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(true);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(false);
  }
  render() {
    return E;
  }
};
i4._$litElement$ = true, i4["finalized"] = true, s3.litElementHydrateSupport?.({ LitElement: i4 });
var o4 = s3.litElementPolyfillSupport;
o4?.({ LitElement: i4 });
(s3.litElementVersions ?? (s3.litElementVersions = [])).push("4.2.2");

// node_modules/@lit/reactive-element/decorators/custom-element.js
var t3 = (t4) => (e5, o6) => {
  void 0 !== o6 ? o6.addInitializer(() => {
    customElements.define(t4, e5);
  }) : customElements.define(t4, e5);
};

// node_modules/@lit/reactive-element/decorators/property.js
var o5 = { attribute: true, type: String, converter: u, reflect: false, hasChanged: f };
var r4 = (t4 = o5, e5, r6) => {
  const { kind: n5, metadata: i5 } = r6;
  let s4 = globalThis.litPropertyMetadata.get(i5);
  if (void 0 === s4 && globalThis.litPropertyMetadata.set(i5, s4 = /* @__PURE__ */ new Map()), "setter" === n5 && ((t4 = Object.create(t4)).wrapped = true), s4.set(r6.name, t4), "accessor" === n5) {
    const { name: o6 } = r6;
    return { set(r7) {
      const n6 = e5.get.call(this);
      e5.set.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    }, init(e6) {
      return void 0 !== e6 && this.C(o6, void 0, t4, e6), e6;
    } };
  }
  if ("setter" === n5) {
    const { name: o6 } = r6;
    return function(r7) {
      const n6 = this[o6];
      e5.call(this, r7), this.requestUpdate(o6, n6, t4, true, r7);
    };
  }
  throw Error("Unsupported decorator location: " + n5);
};
function n4(t4) {
  return (e5, o6) => "object" == typeof o6 ? r4(t4, e5, o6) : ((t5, e6, o7) => {
    const r6 = e6.hasOwnProperty(o7);
    return e6.constructor.createProperty(o7, t5), r6 ? Object.getOwnPropertyDescriptor(e6, o7) : void 0;
  })(t4, e5, o6);
}

// node_modules/@lit/reactive-element/decorators/state.js
function r5(r6) {
  return n4({ ...r6, state: true, attribute: false });
}

// src/const.ts
var CARD_VERSION = "1.0.1";
var TICK_MS = 6e4;

// src/astronomy.ts
var RAD = Math.PI / 180;
var HOUR = 36e5;
var EARTH_RADIUS_KM = 6378.14;
var sin = (angle) => Math.sin(angle * RAD);
var cos = (angle) => Math.cos(angle * RAD);
var tan = (angle) => Math.tan(angle * RAD);
var asin = (value) => Math.asin(value) / RAD;
var atan2 = (y3, x2) => Math.atan2(y3, x2) / RAD;
var turn = (angle) => (angle % 360 + 360) % 360;
var LONGITUDE_TERMS = [
  [0, 0, 1, 0, 6288774, -20905355],
  [2, 0, -1, 0, 1274027, -3699111],
  [2, 0, 0, 0, 658314, -2955968],
  [0, 0, 2, 0, 213618, -569925],
  [0, 1, 0, 0, -185116, 48888],
  [0, 0, 0, 2, -114332, -3149],
  [2, 0, -2, 0, 58793, 246158],
  [2, -1, -1, 0, 57066, -152138],
  [2, 0, 1, 0, 53322, -170733],
  [2, -1, 0, 0, 45758, -204586],
  [0, 1, -1, 0, -40923, -129620],
  [1, 0, 0, 0, -34720, 108743],
  [0, 1, 1, 0, -30383, 104755],
  [2, 0, 0, -2, 15327, 10321],
  [0, 0, 1, 2, -12528, 0],
  [0, 0, 1, -2, 10980, 79661],
  [4, 0, -1, 0, 10675, -34782],
  [0, 0, 3, 0, 10034, -23210],
  [4, 0, -2, 0, 8548, -21636],
  [2, 1, -1, 0, -7888, 24208],
  [2, 1, 0, 0, -6766, 30824],
  [1, 0, -1, 0, -5163, -8379],
  [1, 1, 0, 0, 4987, -16675],
  [2, -1, 1, 0, 4036, -12831],
  [2, 0, 2, 0, 3994, -10445],
  [4, 0, 0, 0, 3861, -11650],
  [2, 0, -3, 0, 3665, 14403]
];
var LATITUDE_TERMS = [
  [0, 0, 0, 1, 5128122],
  [0, 0, 1, 1, 280602],
  [0, 0, 1, -1, 277693],
  [2, 0, 0, -1, 173237],
  [2, 0, -1, 1, 55413],
  [2, 0, -1, -1, 46271],
  [2, 0, 0, 1, 32573],
  [0, 0, 2, 1, 17198],
  [2, 0, 1, -1, 9266],
  [0, 0, 2, -1, 8822],
  [2, -1, 0, -1, 8216],
  [2, 0, -2, -1, 4324],
  [2, 0, 1, 1, 4200]
];
var days = (time) => time / (24 * HOUR) - 10957.5;
var centuries = (time) => (days(time) + 69.2 / 86400) / 36525;
var swing = (T2) => 125.04 - 1934.136 * T2;
function sun(time) {
  const T2 = centuries(time);
  const anomaly = 357.52911 + 35999.05029 * T2;
  const eccentricity = 0.016708634 - 42037e-9 * T2;
  const centre = (1.914602 - 4817e-6 * T2) * sin(anomaly) + (0.019993 - 101e-6 * T2) * sin(2 * anomaly) + 289e-6 * sin(3 * anomaly);
  return {
    longitude: turn(280.46646 + 36000.76983 * T2 + centre - 569e-5 - 478e-5 * sin(swing(T2))),
    latitude: 0,
    distance: 1495980229e-1 * (1 - eccentricity ** 2) / (1 + eccentricity * cos(anomaly + centre))
  };
}
function moon(time) {
  const T2 = centuries(time);
  const mean = 218.3164477 + 481267.88123421 * T2;
  const elongation = 297.8501921 + 445267.1114034 * T2;
  const sunAnomaly = 357.5291092 + 35999.0502909 * T2;
  const anomaly = 134.9633964 + 477198.8675055 * T2;
  const node = 93.272095 + 483202.0175233 * T2;
  const fading = 1 - 2516e-6 * T2;
  const venus = 119.75 + 131.849 * T2;
  let longitude = 3958 * sin(venus) + 1962 * sin(mean - node) + 318 * sin(53.09 + 479264.29 * T2);
  let latitude = -2235 * sin(mean) + 382 * sin(313.45 + 481266.484 * T2) + 175 * (sin(venus - node) + sin(venus + node)) + 127 * sin(mean - anomaly) - 115 * sin(mean + anomaly);
  let distance = 0;
  for (const [d3, m2, n5, f3, sine, cosine] of LONGITUDE_TERMS) {
    const angle = d3 * elongation + m2 * sunAnomaly + n5 * anomaly + f3 * node;
    const weight = m2 ? fading : 1;
    longitude += sine * weight * sin(angle);
    distance += cosine * weight * cos(angle);
  }
  for (const [d3, m2, n5, f3, sine] of LATITUDE_TERMS) {
    latitude += sine * (m2 ? fading : 1) * sin(d3 * elongation + m2 * sunAnomaly + n5 * anomaly + f3 * node);
  }
  return {
    longitude: turn(mean + longitude / 1e6 - 478e-5 * sin(swing(T2))),
    latitude: latitude / 1e6,
    distance: 385000.56 + distance / 1e3
  };
}
function refraction(height) {
  if (height >= 85) return 0;
  const slope = tan(height);
  if (height > 5) return (58.1 / slope - 0.07 / slope ** 3 + 86e-6 / slope ** 5) / 3600;
  if (height > -0.575) return (1735 + height * (-518.2 + height * (103.4 + height * (-12.79 + height * 0.711)))) / 3600;
  return -20.774 / slope / 3600;
}
function seen(body, time, place) {
  const { longitude, latitude, distance } = body(time);
  const T2 = centuries(time);
  const axis = 23.439291 - 0.0130042 * T2 + 256e-5 * cos(swing(T2));
  const rightAscension = turn(atan2(sin(longitude) * cos(axis) - tan(latitude) * sin(axis), cos(longitude)));
  const declination = asin(sin(latitude) * cos(axis) + cos(latitude) * sin(axis) * sin(longitude));
  const hour = 280.46061837 + 360.98564736629 * days(time) + place.longitude - rightAscension;
  const fromCentre = asin(sin(place.latitude) * sin(declination) + cos(place.latitude) * cos(declination) * cos(hour));
  const parallax = asin(EARTH_RADIUS_KM / distance);
  const trueHeight = fromCentre - parallax * cos(fromCentre);
  return {
    height: trueHeight + refraction(trueHeight),
    trueHeight,
    direction: turn(180 + atan2(sin(hour), cos(hour) * sin(place.latitude) - tan(declination) * cos(place.latitude))),
    rightAscension,
    declination,
    parallax,
    tilt: atan2(sin(hour), tan(place.latitude) * cos(declination) - sin(declination) * cos(hour))
  };
}
function age(time) {
  return turn(moon(time).longitude - sun(time).longitude);
}
function moonFace(time, place) {
  const sunAt = sun(time);
  const moonAt2 = moon(time);
  const sunSeen = seen(sun, time, place);
  const moonSeen = seen(moon, time, place);
  const apart = Math.acos(cos(moonAt2.latitude) * cos(moonAt2.longitude - sunAt.longitude)) / RAD;
  const phase = atan2(sunAt.distance * sin(apart), moonAt2.distance - sunAt.distance * cos(apart));
  const ahead = sunSeen.rightAscension - moonSeen.rightAscension;
  const limb = atan2(
    cos(sunSeen.declination) * sin(ahead),
    sin(sunSeen.declination) * cos(moonSeen.declination) - cos(sunSeen.declination) * sin(moonSeen.declination) * cos(ahead)
  );
  return { lit: (1 + cos(phase)) / 2, limb: limb - moonSeen.tilt, north: -moonSeen.tilt };
}
var SUN_RADIUS = 32 / 60 / 2;
var TWILIGHT = 6;
function dip(elevation) {
  return elevation > 0 ? Math.acos(6356900 / (6356900 + elevation)) / RAD : 0;
}
function sunLine(depth, elevation) {
  const lowered = depth + dip(elevation);
  return -lowered - refraction(-lowered);
}
var sunHeight = (place) => {
  const line = sunLine(SUN_RADIUS, place.elevation);
  return (time) => seen(sun, time, place).trueHeight - line;
};
var twilightHeight = (place) => {
  const line = sunLine(TWILIGHT, place.elevation);
  return (time) => seen(sun, time, place).trueHeight - line;
};
var moonHeight = (place) => (time) => {
  const { trueHeight, parallax } = seen(moon, time, place);
  return trueHeight + 0.5667 + 0.2725 * parallax;
};
function crossings(height, from, to, step = HOUR / 6) {
  const found = [];
  let before = from;
  let last = height(from);
  while (before < to) {
    const after = Math.min(before + step, to);
    const next = height(after);
    if (last < 0 !== next < 0) {
      let [low, high] = [before, after];
      while (high - low > 1e3) {
        const middle = (low + high) / 2;
        if (height(middle) < 0 === last < 0) low = middle;
        else high = middle;
      }
      found.push({ time: high, up: last < 0 });
    }
    before = after;
    last = next;
  }
  return found;
}
function nextPhases(time) {
  return [0, 1, 2, 3].flatMap((quarter) => {
    const past = (at) => (age(at) - quarter * 90 + 540) % 360 - 180;
    const next = crossings(past, time, time + 31 * 24 * HOUR, 6 * HOUR).find(({ up }) => up);
    return next ? [{ quarter, time: next.time }] : [];
  }).sort((a3, b3) => a3.time - b3.time);
}

// src/zone.ts
var HOUR2 = 36e5;
var DAY = 24 * HOUR2;
var Zone = class {
  constructor(name) {
    this.name = name;
    if (name) {
      this.format = new Intl.DateTimeFormat("en", {
        timeZone: name,
        hourCycle: "h23",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        second: "numeric"
      });
    }
  }
  /** How far the zone's clock is ahead of UTC at a moment. */
  offset(time) {
    if (!this.format) return -new Date(time).getTimezoneOffset() * 6e4;
    const parts = this.format.formatToParts(time);
    const part = (type) => Number(parts.find((entry) => entry.type === type)?.value);
    const clock = Date.UTC(part("year"), part("month") - 1, part("day"), part("hour"), part("minute"), part("second"));
    return clock - Math.floor(time / 1e3) * 1e3;
  }
  /** The calendar day a moment is on, as a number that grows by one a day. */
  day(time) {
    return Math.floor((time + this.offset(time)) / DAY);
  }
  /** The moment the zone's clock shows an hour of a calendar day, so a day starts at its hour 0 and ends at 24. */
  at(day, hour = 0) {
    const clock = day * DAY + hour * HOUR2;
    const first = clock - this.offset(clock);
    const second = clock - this.offset(first);
    return this.offset(second) === this.offset(first) ? second : Math.max(first, second);
  }
  year(time) {
    return new Date(this.day(time) * DAY).getUTCFullYear();
  }
};
var dayNumber = (year, month, day) => Date.UTC(year, month, day) / DAY;

// src/sky.ts
var PHASES = [
  "new_moon",
  "waxing_crescent",
  "first_quarter",
  "waxing_gibbous",
  "full_moon",
  "waning_gibbous",
  "last_quarter",
  "waning_crescent"
];
function upSpans(turns, upFirst, start, end) {
  const spans = [];
  let from = upFirst ? start : void 0;
  for (const { time, up } of turns) {
    if (up) from = time;
    else if (from !== void 0) {
      spans.push([from, time]);
      from = void 0;
    }
  }
  return from === void 0 ? spans : [...spans, [from, end]];
}
var POINTS = 144;
var YEAR_STEP = 3;
var AHEAD = { sun: 200, moon: 30 };
var KEPT = 400;
var Sky = class {
  constructor(place, zone) {
    this.place = place;
    this.zone = zone;
    this.kept = /* @__PURE__ */ new Map();
    this.nexts = /* @__PURE__ */ new Map();
    this.heights = { sun: sunHeight(place), twilight: twilightHeight(place), moon: moonHeight(place) };
  }
  once(key, make) {
    if (!this.kept.has(key)) {
      if (this.kept.size >= KEPT) this.kept.clear();
      this.kept.set(key, make());
    }
    return this.kept.get(key);
  }
  seen(body, time) {
    return seen(body === "sun" ? sun : moon, time, this.place);
  }
  isUp(body, time) {
    return this.heights[body](time) >= 0;
  }
  light(time) {
    return this.isUp("sun", time) ? "day" : this.heights.twilight(time) >= 0 ? "twilight" : "night";
  }
  face(time) {
    return moonFace(time, this.place);
  }
  /** When a body next rises, or sets. */
  next(body, up, time) {
    const key = `${body} ${up}`;
    const last = this.nexts.get(key);
    if (last && last.from <= time && (last.time === void 0 ? time - last.from < DAY : last.time > time)) return last.time;
    let found;
    for (let day = 0; day < AHEAD[body] && found === void 0; day++) {
      const from = time + day * DAY;
      found = crossings(this.heights[body], from, from + DAY).find((crossing) => crossing.up === up)?.time;
    }
    this.nexts.set(key, { from: time, time: found });
    return found;
  }
  turns(day) {
    return this.once(`turns ${day}`, () => {
      const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
      const of = (name) => crossings(this.heights[name], start, end);
      return { sun: of("sun"), twilight: of("twilight"), moon: of("moon") };
    });
  }
  sunDay(day) {
    return this.once(`sun ${day}`, () => {
      const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
      let noon = start;
      let top = -90;
      for (let time = start; time < end; time += HOUR2 / 15) {
        const { height } = this.seen("sun", time);
        if (height > top) [noon, top] = [time, height];
      }
      const around = (name) => {
        const height = this.heights[name];
        return {
          from: crossings(height, noon - DAY / 2, noon).filter(({ up }) => up).at(-1)?.time,
          to: crossings(height, noon, noon + DAY / 2).find(({ up }) => !up)?.time,
          day: height(noon) >= 0
        };
      };
      const [light, twilight] = [around("sun"), around("twilight")];
      const lasts = light.day ? (light.to ?? noon + DAY / 2) - (light.from ?? noon - DAY / 2) : 0;
      return {
        dawn: twilight.from,
        rise: light.from,
        set: light.to,
        dusk: twilight.to,
        top,
        length: lasts,
        nightless: light.day && light.from === void 0 && light.to === void 0,
        twilit: twilight.day && twilight.from === void 0 && twilight.to === void 0
      };
    });
  }
  /** Both bodies through a calendar day, from its midnight to the next. */
  points(day) {
    return this.once(`points ${day}`, () => {
      const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
      return Array.from({ length: POINTS + 1 }, (_2, index) => {
        const time = start + (end - start) * index / POINTS;
        return { time, sun: this.seen("sun", time), moon: this.seen("moon", time) };
      });
    });
  }
  /** The sun's way over the horizon on the year's longest and shortest day. */
  solstices(year) {
    return [this.points(dayNumber(year, 5, 21)), this.points(dayNumber(year, 11, 21))];
  }
  /** The next four main phases, one of each. */
  phases(time) {
    if (!this.ahead || this.ahead.from > time || (this.ahead.phases[0]?.time ?? 0) <= time) {
      this.ahead = { from: time, phases: nextPhases(time) };
    }
    return this.ahead.phases;
  }
  /**
   * The phase by its name. One of the four main phases names the calendar day it falls on and the 12 hours on both sides
   * of it, and what is between them has the other four.
   */
  phase(time) {
    const day = this.zone.day(time);
    const from = Math.min(this.zone.at(day), time - DAY / 2);
    const to = Math.max(this.zone.at(day + 1), time + DAY / 2);
    const main = this.once(`main ${Math.floor(from / HOUR2)}`, () => nextPhases(Math.floor(from / HOUR2) * HOUR2)).find(
      (phase) => phase.time >= from && phase.time < to
    );
    return PHASES[main ? main.quarter * 2 : Math.floor(age(time) / 90) * 2 + 1];
  }
  /** The days of a year, every third of them. */
  year(year) {
    return this.once(`year ${year}`, () => {
      const days2 = [];
      for (let day = dayNumber(year, 0, 1); day < dayNumber(year + 1, 0, 1); day += YEAR_STEP) {
        const [start, end] = [this.zone.at(day), this.zone.at(day + 1)];
        const spans = (name) => {
          const height = this.heights[name];
          const up = upSpans(crossings(height, start, end, HOUR2 / 2), height(start) >= 0, start, end);
          return up.map((span) => span.map((time) => (time - start) / (end - start)));
        };
        days2.push({ day, light: spans("sun"), twilight: spans("twilight") });
      }
      return days2;
    });
  }
};

// src/draw.ts
var SUN = "#ffc65c";
var MOON = "#d5deef";
var GROUND = "#16213a";
var NIGHT = "#0b1122";
var FAINT = "#a9b7cf";
var RAD2 = Math.PI / 180;
var round = (value) => Math.round(value * 10) / 10;
var PLAINS = [
  [-0.32, -0.42, 0.3, 0.24],
  [0.16, -0.36, 0.2, 0.17],
  [0.36, -0.12, 0.23, 0.17],
  [0.7, -0.26, 0.1, 0.13],
  [-0.55, 0.02, 0.26, 0.4],
  [-0.18, 0.34, 0.22, 0.16],
  [0.55, 0.12, 0.13, 0.18]
];
function moonDisc(radius, face, id) {
  const bulge = round(radius * Math.abs(1 - 2 * face.lit));
  const lit = `M0,${-radius}A${radius},${radius} 0 0 1 0,${radius}A${bulge},${radius} 0 0 ${face.lit < 0.5 ? 0 : 1} 0,${-radius}`;
  const turned = round(-90 - face.limb);
  return w`<circle r=${radius} fill="#2b3857"></circle>
        <clipPath id=${id}><path d=${lit} transform="rotate(${turned})"></path></clipPath>
        <g clip-path="url(#${id})">
            <circle r=${radius} fill="#efe9d6"></circle>
            <g transform="rotate(${round(-face.north)})" fill="#b9b3a4" opacity="0.55">${PLAINS.map(
    ([x2, y3, width, height]) => w`<ellipse cx=${x2 * radius} cy=${y3 * radius} rx=${width * radius} ry=${height * radius}></ellipse>`
  )}</g>
        </g>
        <circle r=${radius} fill="none" stroke="#8fa0bd" stroke-opacity="0.35"></circle>`;
}
function moonAt(x2, y3, face, id, opacity) {
  return w`<g transform="translate(${x2},${y3})">
        <circle r=${DISC} fill=${GROUND}></circle>
        <g opacity=${opacity}>${moonDisc(DISC, face, id)}</g>
    </g>`;
}
function moonPicture(size, face, id) {
  return w`<svg class="moon" width=${size} height=${size} viewBox="${-size / 2} ${-size / 2} ${size} ${size}" aria-hidden="true">
        ${moonDisc(size / 2 - 0.5, face, id)}
    </svg>`;
}
function phaseFace(quarter, south) {
  const right = quarter === 3 === south;
  return { lit: [0, 0.5, 1, 0.5][quarter], limb: right ? 270 : 90, north: south ? 180 : 0 };
}
var SKY = [
  [-18, [9, 14, 28]],
  [-12, [15, 24, 50]],
  [-6, [31, 45, 92]],
  [-0.5, [92, 84, 130]],
  [2, [70, 118, 176]],
  [12, [66, 134, 204]],
  [50, [84, 156, 226]]
];
function skyColour(height) {
  const after = SKY.findIndex(([limit]) => height <= limit);
  if (after <= 0) return `rgb(${(after === 0 ? SKY[0] : SKY[SKY.length - 1])[1].join()})`;
  const [[low, from], [high, to]] = [SKY[after - 1], SKY[after]];
  const share = (height - low) / (high - low);
  return `rgb(${from.map((value, index) => Math.round(value + (to[index] - value) * share)).join()})`;
}
function skyGradient(points, id) {
  const last = points.length - 1;
  return w`<linearGradient id=${id}>${points.filter((_2, index) => index % 2 === 0).map(
    (point, index) => w`<stop offset=${round(index * 2 * 1e3 / last) / 1e3} stop-color=${skyColour(point.sun.height)}></stop>`
  )}</linearGradient>`;
}
var PLATE = 15;
var DISC = 8;
var plateWidth = (text) => Math.round(text.length * 5.3 + 6);
function plate(x2, y3, text, colour) {
  const width = plateWidth(text);
  return w`<g transform="translate(${round(x2)},${round(y3)})">
        <rect x=${-width / 2} y=${-PLATE / 2} width=${width} height=${PLATE} rx="3" fill=${GROUND} fill-opacity="0.85"></rect>
        <text text-anchor="middle" y="3.8" fill=${colour}>${text}</text>
    </g>`;
}
function spread(places, widths, width) {
  const inside = (place, own) => Math.min(Math.max(place, own / 2 + 1), width - own / 2 - 1);
  const at = places.map((place, index) => inside(place, widths[index]));
  for (let index = 1; index < at.length; index++) {
    const apart = (widths[index - 1] + widths[index]) / 2 + 2;
    const over = apart - (at[index] - at[index - 1]);
    if (over <= 0) continue;
    at[index - 1] = inside(at[index - 1] - over / 2, widths[index - 1]);
    at[index] = inside(at[index - 1] + apart, widths[index]);
    at[index - 1] = at[index] - apart;
  }
  return at;
}
function clear(places, widths, width, disc, radius) {
  if (!places.some((place, index) => Math.abs(place - disc) < widths[index] / 2 + radius)) return places;
  let best = { places, moved: Infinity };
  for (let left = 0; left <= places.length; left++) {
    const at = [...places];
    let edge = disc - radius;
    for (let index = left - 1; index >= 0; index--) {
      at[index] = Math.min(places[index], edge - widths[index] / 2);
      edge = at[index] - widths[index] / 2 - 2;
    }
    const first = edge;
    edge = disc + radius;
    for (let index = left; index < places.length; index++) {
      at[index] = Math.max(places[index], edge + widths[index] / 2);
      edge = at[index] + widths[index] / 2 + 2;
    }
    const moved = at.reduce((sum, place, index) => sum + Math.abs(place - places[index]), 0);
    const fits = (left === 0 || first >= -2) && (left === places.length || edge <= width + 2);
    if (fits && moved < best.moved) best = { places: at, moved };
  }
  return best.places;
}
var UNDER = 18;
var UNDER_PX = 21;
function dayChart({ points, now, times, bodies, pointed }, width, height) {
  const [start, end] = [points[0].time, points[points.length - 1].time];
  const highest = points.reduce(
    (top2, point) => Math.max(top2, bodies.sun ? point.sun.height : 0, bodies.moon ? point.moon.height : 0),
    20
  );
  const top = highest * 1.18;
  const low = -Math.max(UNDER, top * UNDER_PX / (height - UNDER_PX));
  const x2 = (time) => (time - start) / (end - start) * width;
  const y3 = (degrees) => (top - degrees) / (top - low) * height;
  const horizon = round(y3(0));
  const path = (body) => points.map((point, index) => `${index ? "L" : "M"}${round(x2(point.time))},${round(y3(Math.max(point[body].height, low - 20)))}`).join("");
  const paths = { sun: path("sun"), moon: path("moon") };
  const arc = (body, under) => bodies[body] ? w`<path class=${under ? "arc under" : "arc"} d=${paths[body]} stroke=${body === "sun" ? SUN : MOON}></path>` : A;
  const nowAt = round(x2(now.time));
  const labels = (body, at, colour) => {
    const texts = bodies[body] ? times[body] : [];
    const widths = texts.map(({ text }) => plateWidth(text));
    const wanted = spread(
      texts.map(({ time }) => x2(time)),
      widths,
      width
    );
    const covering = ["sun", "moon"].some(
      (other) => bodies[other] && now[other] > low && Math.abs(y3(now[other]) - at) < PLATE / 2 + DISC
    );
    const places = covering ? clear(wanted, widths, width, nowAt, DISC + 1) : wanted;
    return texts.map(({ text }, index) => plate(places[index], at, text, colour));
  };
  return w`<svg viewBox="0 0 ${width} ${height}" width=${width} height=${height} aria-hidden="true">
        <defs>
            ${skyGradient(points, "sky")}
            <clipPath id="above"><rect width=${width} height=${horizon}></rect></clipPath>
            <clipPath id="below"><rect y=${horizon} width=${width} height=${height - horizon}></rect></clipPath>
        </defs>
        <rect width=${width} height=${height} fill=${GROUND}></rect>
        <rect width=${width} height=${height} fill="url(#sky)" opacity="0.62"></rect>
        <rect y=${horizon} width=${width} height=${height - horizon} fill="#0c1424" opacity="0.5"></rect>
        <g clip-path="url(#above)">
            ${bodies.sun ? w`<path d="${paths.sun}L${width},${horizon}L0,${horizon}Z" fill=${SUN} opacity="0.22"></path>` : A}
            ${arc("moon", false)}${arc("sun", false)}
        </g>
        <g clip-path="url(#below)" opacity="0.45">${arc("moon", true)}${arc("sun", true)}</g>
        <line x2=${width} y1=${horizon} y2=${horizon} stroke="#8fa0bd" stroke-opacity="0.55"></line>
        <line x1=${nowAt} x2=${nowAt} y2=${height} stroke="#e8eef8" stroke-opacity="0.5" stroke-dasharray="3 3"></line>
        ${[30, 60].filter((degrees) => degrees < top - 6 && horizon - y3(degrees) > 18).map(
    (degrees) => w`<line x2=${width} y1=${y3(degrees)} y2=${y3(degrees)} stroke="#fff" stroke-opacity="0.1"></line>${plate(15, y3(degrees), `${degrees}\xB0`, FAINT)}`
  )}
        ${labels("moon", horizon - 12, MOON)}${labels("sun", horizon + 12, SUN)}
        ${bodies.moon && now.moon > low ? moonAt(nowAt, round(y3(now.moon)), now.face, "chart-moon", now.moon < 0 ? 0.5 : 1) : A}
        ${bodies.sun && now.sun > low ? w`<g transform="translate(${nowAt},${round(y3(now.sun))})">
                      <circle r="7" fill=${GROUND}></circle>
                      <circle class=${now.sun < 0 ? "" : "shining"} r="7" fill=${SUN} opacity=${now.sun < 0 ? 0.5 : 1}></circle>
                  </g>` : A}
        ${pointed === void 0 ? A : cursor(x2(pointed), height)}
    </svg>`;
}
var cursor = (x2, height) => w`<line x1=${round(x2)} x2=${round(x2)} y2=${height} stroke="#fff" stroke-opacity="0.8"></line>`;
function yearChart(days2, now, hours, width, height, pointed) {
  const [first, length] = [days2[0].day, days2.length * YEAR_STEP];
  const x2 = (day) => (day - first) / length * width;
  const column = width / days2.length + 0.6;
  const spans = (of, colour) => w`<path fill=${colour} d=${days2.flatMap(
    (day) => of(day).map(
      ([from, to]) => `M${round(x2(day.day))},${round(from * height)}h${round(column)}v${round((to - from) * height)}h${-round(column)}z`
    )
  ).join("")}></path>`;
  const at = round(x2(now.day + 0.5));
  return w`<svg viewBox="0 0 ${width} ${height}" width=${width} height=${height} aria-hidden="true">
        <g shape-rendering="crispEdges">
            <rect width=${width} height=${height} fill=${NIGHT}></rect>
            ${spans((day) => day.twilight, "#39447a")}${spans((day) => day.light, "#4a83bd")}
        </g>
        ${[6, 12, 18].map((hour, index) => {
    const y3 = hour / 24 * height;
    const own = plateWidth(hours[index]);
    const place = at < own + 12 ? width - 4 - own / 2 : 4 + own / 2;
    return w`<line x2=${width} y1=${y3} y2=${y3} stroke="#fff" stroke-opacity="0.13"></line>${plate(place, y3, hours[index], FAINT)}`;
  })}
        <line x1=${at} x2=${at} y2=${height} stroke="#e8eef8" stroke-opacity="0.6" stroke-dasharray="3 3"></line>
        <circle cx=${at} cy=${round(now.hour / 24 * height)} r="5" fill=${SUN} stroke=${GROUND}></circle>
        ${pointed === void 0 ? A : cursor(x2(pointed + 0.5), height)}
    </svg>`;
}
var BAR = 20;
function dayBar(body, points, up, times, now, width, pointed) {
  const [start, end] = [points[0].time, points[points.length - 1].time];
  const x2 = (time) => round((time - start) / (end - start) * width);
  const main = times.filter(({ minor: minor2 }) => !minor2);
  const places = spread(
    main.map(({ time }) => x2(time)),
    main.map(({ text }) => plateWidth(text)),
    width
  );
  const inside = (time, text) => Math.min(Math.max(x2(time), plateWidth(text) / 2), width - plateWidth(text) / 2);
  const minor = times.filter((entry) => entry.minor).map((entry) => ({ ...entry, at: inside(entry.time, entry.text) })).filter(({ at, text }) => places.every((place) => Math.abs(place - at) > plateWidth(text)));
  return w`<svg class="bar" viewBox="0 0 ${width} ${BAR + 16}" width=${width} height=${BAR + 16} aria-hidden="true">
        <defs>
            ${body === "sun" ? skyGradient(points, "bar-sky") : A}
            <clipPath id="bar-${body}"><rect width=${width} height=${BAR} rx="7"></rect></clipPath>
        </defs>
        <g clip-path="url(#bar-${body})">
            <rect width=${width} height=${BAR} fill=${body === "sun" ? "url(#bar-sky)" : NIGHT}></rect>
            ${body === "moon" ? up.map(
    ([from, to]) => w`<rect x=${x2(from)} width=${round(x2(to) - x2(from))} height=${BAR} fill=${MOON} opacity="0.42"></rect>`
  ) : A}
            ${main.map(({ time }) => w`<line x1=${x2(time)} x2=${x2(time)} y2=${BAR} stroke=${GROUND} stroke-width="1.5"></line>`)}
        </g>
        <rect x="0.5" y="0.5" width=${width - 1} height=${BAR - 1} rx="7" fill="none" stroke="#8fa0bd" stroke-opacity="0.35"></rect>
        <line x1=${x2(now)} x2=${x2(now)} y1="-3" y2=${BAR + 3} class="now"></line>
        <line x1=${x2(now)} x2=${x2(now)} y1="1" y2=${BAR - 1} stroke="#fff" stroke-width="2"></line>
        ${pointed === void 0 ? A : cursor(x2(pointed), BAR)}
        ${main.map(({ text }, index) => w`<text class="time" x=${places[index]} y=${BAR + 13} text-anchor="middle">${text}</text>`)}
        ${minor.map(({ text, at }) => w`<text class="time minor" x=${at} y=${BAR + 13} text-anchor="middle">${text}</text>`)}
    </svg>`;
}
function compass({ points, solstices, now, bodies, letters }, size) {
  const radius = size / 2 - 15;
  const place = ({ height, direction }) => {
    const out = (90 - Math.max(height, 0)) / 90 * radius;
    return [round(out * Math.sin(direction * RAD2)), round(-out * Math.cos(direction * RAD2))];
  };
  const path = (way, body) => {
    let drawn = "";
    let on = false;
    for (const point of way) {
      const up = point[body].height >= 0;
      if (up) drawn += `${on ? "L" : "M"}${place(point[body]).join()}`;
      on = up;
    }
    return drawn;
  };
  const [sunX, sunY] = place(now.sun);
  const [moonX, moonY] = place(now.moon);
  return w`<svg width=${size} height=${size} viewBox="${-size / 2} ${-size / 2} ${size} ${size}" aria-hidden="true">
        <circle r=${radius} fill=${GROUND}></circle>
        <circle r=${radius} fill=${skyColour(now.sun.height)} fill-opacity="0.5" stroke="#8fa0bd" stroke-opacity="0.5"></circle>
        ${[30, 60].map((height) => w`<circle r=${(90 - height) / 90 * radius} fill="none" stroke="#fff" stroke-opacity="0.12"></circle>`)}
        <path d="M${-radius},0H${radius}M0,${-radius}V${radius}" stroke="#fff" stroke-opacity="0.1"></path>
        ${bodies.sun ? solstices.map((way) => w`<path class="arc solstice" d=${path(way, "sun")} stroke=${SUN}></path>`) : A}
        ${bodies.moon ? w`<path class="arc" d=${path(points, "moon")} stroke=${MOON} stroke-opacity="0.75"></path>` : A}
        ${bodies.sun ? w`<path class="arc" d=${path(points, "sun")} stroke=${SUN}></path>` : A}
        ${[
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ].map(
    ([x2, y3], index) => w`<text class="letter" x=${x2 * (radius + 9)} y=${y3 * (radius + 9) + 3.8} text-anchor="middle">${letters[index]}</text>`
  )}
        ${bodies.moon ? moonAt(moonX, moonY, now.face, "compass-moon", now.moon.height < 0 ? 0.4 : 1) : A}
        ${bodies.sun ? w`<circle cx=${sunX} cy=${sunY} r="7" fill=${now.sun.height < 0 ? GROUND : SUN} stroke=${SUN} stroke-width="1.5"></circle>` : A}
    </svg>`;
}

// src/editor-parts.ts
function helperOf(text, name, title = "") {
  const key = `editor.${name}_helper`;
  const helper = text(key);
  return helper === key ? void 0 : helper.replace("{title}", () => title);
}
function dropdown(name, values, text) {
  return {
    name,
    required: true,
    selector: { select: { mode: "dropdown", options: values.map((value) => ({ value, label: text(`editor.${name}_${value}`) })) } }
  };
}
function layoutField(layouts, text) {
  return dropdown("layout", layouts, text);
}
function shownField(offered, label) {
  return {
    name: "shown",
    selector: { select: { multiple: true, mode: "list", options: offered.map((value) => ({ value, label: label(value) })) } }
  };
}

// src/localize/languages/en.json
var en_default = {
  common: {
    name: "Sun and moon",
    description: "The sun's and the moon's paths across the sky, rise and set times, the day's length and the moon's phases",
    nothing_shown: "Choose details in the card's settings",
    no_place: "The home's location is not set in Home Assistant"
  },
  error: {
    configuration: "The card's configuration is not valid",
    option: "Invalid {option}. It must be {values}."
  },
  title: {
    both: "Sun and moon",
    sun: "Sun",
    moon: "Moon"
  },
  light: {
    day: "Day",
    twilight: "Twilight",
    night: "Night"
  },
  moon: {
    up: "Up",
    down: "Not up",
    lit: "{percent} lit"
  },
  event: {
    sun_rises: "Sun rises {when}",
    sun_sets: "Sun sets {when}",
    moon_rises: "Moon rises {when}",
    moon_sets: "Moon sets {when}",
    soon: "{event}, in {span}",
    rises: "Rises {when}",
    sets: "Sets {when}"
  },
  when: {
    today: "at {time}",
    day: "{day} at {time}",
    date: "on {date}"
  },
  sun: {
    midnight_sun: "Midnight sun",
    polar_night: "Polar night",
    never_sets: "Doesn't set",
    never_rises: "Doesn't rise",
    longer: "+{minutes} min vs yesterday",
    shorter: "\u2212{minutes} min vs yesterday",
    same: "same as yesterday",
    highest: "Highest at {height}\xB0",
    twilight: "Light {from}\u2013{to}",
    twilight_from: "Light from {from}",
    twilight_to: "Light until {to}",
    twilight_all_night: "Twilight all night",
    no_twilight: "No twilight"
  },
  duration: {
    minutes: "{minutes} min",
    hours: "{hours} h",
    both: "{hours} h {minutes} min"
  },
  place: {
    at: "{height}\xB0 in the {direction}",
    now: "{at}",
    now_down: "Below the horizon",
    sun: "Sun {at}",
    sun_down: "Sun below the horizon",
    moon: "Moon {at}",
    moon_down: "Moon below the horizon"
  },
  direction: {
    n: "north",
    ne: "northeast",
    e: "east",
    se: "southeast",
    s: "south",
    sw: "southwest",
    w: "west",
    nw: "northwest",
    letters: "N E S W"
  },
  phase: {
    new_moon: "New moon",
    waxing_crescent: "Waxing crescent",
    first_quarter: "First quarter",
    waxing_gibbous: "Waxing gibbous",
    full_moon: "Full moon",
    waning_gibbous: "Waning gibbous",
    last_quarter: "Last quarter",
    waning_crescent: "Waning crescent"
  },
  chart: {
    day: "Day",
    year: "Year",
    day_label: "The course of the day",
    year_label: "The day's length through the year",
    compass_label: "The sky seen from above"
  },
  editor: {
    layout: "Layout",
    layout_full: "Full",
    layout_line: "Line",
    bodies: "The card tells of",
    bodies_both: "The sun and the moon",
    bodies_sun: "The sun",
    bodies_moon: "The moon",
    show_header: "Header",
    title: "Title",
    title_helper: "Left empty, the title shown is {title}. If a space is set as its content, the title is hidden and the next rising or setting is shown in its place.",
    icon_mode: "Icon",
    icon_mode_auto: "Automatic",
    icon_mode_custom: "Custom",
    icon: "Custom icon",
    icon_helper: "Left empty, no icon is shown",
    icon_color: "Colour the icon by state",
    shown: "Details shown",
    show_day: "The course of the day",
    show_compass: "The sky seen from above",
    show_sun: "The sun's details",
    show_moon: "The moon's details",
    show_phases: "The moon's next phases",
    day_style: "How the day is shown",
    day_style_chart: "Chart",
    day_style_bar: "Bar",
    chart_rows: "The chart's height in rows",
    show_year: "Button that shows the year",
    moon_size: "The moon's picture",
    moon_size_large: "Large",
    moon_size_small: "Small"
  }
};

// src/localize/languages/fi.json
var fi_default = {
  common: {
    name: "Aurinko ja kuu",
    description: "Auringon ja kuun kulku taivaalla, nousut ja laskut, p\xE4iv\xE4n pituus ja kuun vaiheet",
    nothing_shown: "Valitse n\xE4ytett\xE4v\xE4t tiedot kortin asetuksista",
    no_place: "Kodin sijaintia ei ole asetettu Home Assistantiin"
  },
  error: {
    configuration: "Kortin asetukset eiv\xE4t kelpaa",
    option: "Virheellinen {option}. Sen on oltava {values}."
  },
  title: {
    both: "Aurinko ja kuu",
    sun: "Aurinko",
    moon: "Kuu"
  },
  light: {
    day: "P\xE4iv\xE4",
    twilight: "H\xE4m\xE4r\xE4",
    night: "Y\xF6"
  },
  moon: {
    up: "N\xE4kyviss\xE4",
    down: "Ei n\xE4y",
    lit: "{percent} valaistu"
  },
  event: {
    sun_rises: "Aurinko nousee {when}",
    sun_sets: "Aurinko laskee {when}",
    moon_rises: "Kuu nousee {when}",
    moon_sets: "Kuu laskee {when}",
    soon: "{event}, {span} p\xE4\xE4st\xE4",
    rises: "Nousee {when}",
    sets: "Laskee {when}"
  },
  when: {
    today: "klo {time}",
    day: "{day} klo {time}",
    date: "{date}"
  },
  sun: {
    midnight_sun: "Y\xF6t\xF6n y\xF6",
    polar_night: "Kaamos",
    never_sets: "Ei laske",
    never_rises: "Ei nouse",
    longer: "+{minutes} min eilisest\xE4",
    shorter: "\u2212{minutes} min eilisest\xE4",
    same: "sama kuin eilen",
    highest: "Korkeimmillaan {height}\xB0",
    twilight: "H\xE4m\xE4r\xE4 {from}\u2013{to}",
    twilight_from: "H\xE4m\xE4r\xE4 {from} alkaen",
    twilight_to: "H\xE4m\xE4r\xE4 {to} asti",
    twilight_all_night: "H\xE4m\xE4r\xE4 koko y\xF6n",
    no_twilight: "Ei h\xE4m\xE4r\xE4\xE4"
  },
  duration: {
    minutes: "{minutes} min",
    hours: "{hours} t",
    both: "{hours} t {minutes} min"
  },
  place: {
    at: "{height}\xB0 {direction}",
    now: "Nyt {at}",
    now_down: "Nyt horisontin alla",
    sun: "Aurinko {at}",
    sun_down: "Aurinko horisontin alla",
    moon: "Kuu {at}",
    moon_down: "Kuu horisontin alla"
  },
  direction: {
    n: "pohjoisessa",
    ne: "koillisessa",
    e: "id\xE4ss\xE4",
    se: "kaakossa",
    s: "etel\xE4ss\xE4",
    sw: "lounaassa",
    w: "l\xE4nness\xE4",
    nw: "luoteessa",
    letters: "P I E L"
  },
  phase: {
    new_moon: "Uusikuu",
    waxing_crescent: "Kasvava sirppi",
    first_quarter: "Puolikuu",
    waxing_gibbous: "Kasvava kuu",
    full_moon: "T\xE4ysikuu",
    waning_gibbous: "V\xE4henev\xE4 kuu",
    last_quarter: "Puolikuu",
    waning_crescent: "V\xE4henev\xE4 sirppi"
  },
  chart: {
    day: "P\xE4iv\xE4",
    year: "Vuosi",
    day_label: "Vuorokauden kulku",
    year_label: "P\xE4iv\xE4n pituus vuoden aikana",
    compass_label: "Taivas ylh\xE4\xE4lt\xE4 katsottuna"
  },
  editor: {
    layout: "Asettelu",
    layout_full: "T\xE4ysi",
    layout_line: "Rivi",
    bodies: "Kortti kertoo",
    bodies_both: "Auringosta ja kuusta",
    bodies_sun: "Auringosta",
    bodies_moon: "Kuusta",
    show_header: "Otsikkorivi",
    title: "Otsikko",
    title_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 otsikkona n\xE4ytet\xE4\xE4n {title}. Jos sis\xE4ll\xF6ksi asetetaan v\xE4lily\xF6nti, otsikko piilotetaan ja sen paikalla n\xE4ytet\xE4\xE4n seuraava nousu tai lasku.",
    icon_mode: "Kuvake",
    icon_mode_auto: "Automaattinen",
    icon_mode_custom: "Oma",
    icon: "Oma kuvake",
    icon_helper: "Tyhj\xE4ksi j\xE4tettyn\xE4 kuvaketta ei n\xE4ytet\xE4",
    icon_color: "V\xE4rit\xE4 kuvake tilan mukaan",
    shown: "N\xE4ytett\xE4v\xE4t tiedot",
    show_day: "Vuorokauden kulku",
    show_compass: "Taivas ylh\xE4\xE4lt\xE4 katsottuna",
    show_sun: "Auringon tiedot",
    show_moon: "Kuun tiedot",
    show_phases: "Seuraavat kuun vaiheet",
    day_style: "Vuorokauden kulun esitystapa",
    day_style_chart: "Kaavio",
    day_style_bar: "Palkki",
    chart_rows: "Kaavion korkeus rivein\xE4",
    show_year: "Vuoden n\xE4ytt\xE4v\xE4 painike",
    moon_size: "Kuun kuva",
    moon_size_large: "Suuri",
    moon_size_small: "Pieni"
  }
};

// src/localize/localize.ts
var FILES = { "./languages/en.json": en_default, "./languages/fi.json": fi_default };
var LANGUAGES = Object.fromEntries(
  Object.entries(FILES).map(([path, table]) => [path.replace(/^.*\/|\.json$/g, "").toLowerCase(), table])
);
var LANGUAGE_CODES = Object.keys(LANGUAGES).sort();
function translate(language, key) {
  return translateOwn(language, key) ?? read(LANGUAGES.en, key) ?? key;
}
function translateOwn(language, key) {
  for (const code of languageCodes(language)) {
    const text = read(LANGUAGES[code], key);
    if (text !== void 0) {
      return text;
    }
  }
  return void 0;
}
function languageCodes(language) {
  const tag = (language ?? "en").trim().toLowerCase().replace(/_/g, "-");
  const base = tag.split("-")[0];
  return tag === base ? [base] : [tag, base];
}
function read(table, key) {
  let value = table;
  for (const part of key.split(".")) {
    if (value === null || typeof value !== "object") {
      return void 0;
    }
    value = value[part];
  }
  return typeof value === "string" ? value : void 0;
}
function browserLanguage() {
  return document.documentElement.lang || navigator.language || "en";
}

// src/types.ts
var LAYOUTS = ["full", "line"];
var BODIES = ["both", "sun", "moon"];
var ICON_MODES = ["auto", "custom"];
var DAY_STYLES = ["chart", "bar"];
var MOON_SIZES = ["large", "small"];
var CHART_ROWS = [1, 2, 3];
var PARTS = ["show_day", "show_compass", "show_sun", "show_moon", "show_phases"];
var DEFAULTS = {
  layout: "full",
  bodies: "both",
  show_header: true,
  icon_color: true,
  show_day: true,
  show_compass: false,
  show_sun: true,
  show_moon: true,
  show_phases: true,
  day_style: "chart",
  chart_rows: 3,
  show_year: true,
  moon_size: "large"
};
function optionsOf(config) {
  const given = Object.fromEntries(Object.entries(config).filter(([, value]) => value !== void 0 && value !== null));
  return { type: config.type, ...DEFAULTS, ...given };
}
function iconModeOf(config) {
  return config.icon_mode ?? (config.icon ? "custom" : "auto");
}
function has(options, body) {
  return options.bodies === "both" || options.bodies === body;
}
function partsFor(bodies) {
  return PARTS.filter(
    (part) => bodies === "sun" ? part !== "show_moon" && part !== "show_phases" : bodies !== "moon" || part !== "show_sun"
  );
}
var CHOICES = [
  ["layout", LAYOUTS],
  ["bodies", BODIES],
  ["icon_mode", ICON_MODES],
  ["day_style", DAY_STYLES],
  ["chart_rows", CHART_ROWS],
  ["moon_size", MOON_SIZES],
  ...["show_header", "icon_color", ...PARTS, "show_year"].map((name) => [name, [true, false]])
];
function checkOptions(config) {
  const language = browserLanguage();
  if (!config || typeof config !== "object") throw new Error(translate(language, "error.configuration"));
  for (const [name, values] of CHOICES) {
    const value = config[name];
    if (value !== void 0 && value !== null && !values.includes(value)) {
      const allowed = new Intl.ListFormat(language, { type: "disjunction" }).format(values.map(String));
      throw new Error(translate(language, "error.option").replace("{option}", name).replace("{values}", allowed));
    }
  }
}

// src/editor.ts
var toggle = (name) => ({ name, selector: { boolean: {} } });
function schema(data, text) {
  const shown = data.shown;
  const custom = data.icon_mode === "custom";
  const chart = shown.includes("show_day") && data.day_style === "chart";
  const icon = data.layout === "line" || data.show_header;
  return [
    layoutField(LAYOUTS, text),
    toggle("show_header"),
    ...data.show_header ? [{ name: "title", selector: { text: {} } }] : [],
    ...icon ? [dropdown("icon_mode", ICON_MODES, text)] : [],
    ...icon && custom ? [{ name: "icon", selector: { icon: {} } }] : [],
    ...icon && (!custom || data.icon) ? [toggle("icon_color")] : [],
    dropdown("bodies", BODIES, text),
    shownField(partsFor(data.bodies), (part) => text(`editor.${part}`)),
    ...shown.includes("show_day") ? [dropdown("day_style", DAY_STYLES, text)] : [],
    ...chart ? [
      {
        name: "chart_rows",
        required: true,
        selector: {
          select: { mode: "dropdown", options: CHART_ROWS.map((rows) => ({ value: String(rows), label: String(rows) })) }
        }
      }
    ] : [],
    ...chart && data.bodies !== "moon" ? [toggle("show_year")] : [],
    ...shown.includes("show_moon") ? [dropdown("moon_size", MOON_SIZES, text)] : []
  ];
}
function formData(config) {
  const options = optionsOf(config);
  return {
    ...options,
    icon_mode: iconModeOf(config),
    chart_rows: String(options.chart_rows),
    shown: partsFor(options.bodies).filter((part) => options[part])
  };
}
function configOf(data, bodies) {
  const { shown, ...rest } = data;
  const config = { ...rest, chart_rows: Number(data.chart_rows) };
  const offered = partsFor(bodies);
  for (const part of PARTS) {
    if (offered.includes(part)) config[part] = shown.includes(part);
  }
  if (!config.title) delete config.title;
  if (config.icon_mode === "auto") {
    delete config.icon_mode;
    delete config.icon;
  } else if (config.icon) {
    delete config.icon_mode;
  } else {
    delete config.icon;
  }
  for (const [name, value] of Object.entries(DEFAULTS)) {
    if (config[name] === value) delete config[name];
  }
  return config;
}
var SunAndMoonCardEditor = class extends i4 {
  constructor() {
    super(...arguments);
    this.config = { type: "custom:sun-and-moon-card" };
  }
  /** An option the form can't show sends Home Assistant to the YAML editor instead. */
  setConfig(config) {
    checkOptions(config);
    this.config = { ...config };
  }
  render() {
    if (!this.hass) return A;
    const text = (key) => translate(this.hass?.locale?.language ?? this.hass?.language ?? browserLanguage(), key);
    const data = formData(this.config);
    return b2`<ha-form
            .hass=${this.hass}
            .data=${data}
            .schema=${schema(data, text)}
            .computeLabel=${({ name }) => text(`editor.${name}`)}
            .computeHelper=${({ name }) => helperOf(text, name, text(`title.${optionsOf(this.config).bodies}`))}
            @value-changed=${this.changed}
        ></ha-form>`;
  }
  changed(event) {
    this.config = configOf(event.detail.value, optionsOf(this.config).bodies);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this.config }, bubbles: true, composed: true }));
  }
};
__decorateClass([
  n4({ attribute: false })
], SunAndMoonCardEditor.prototype, "hass", 2);
__decorateClass([
  r5()
], SunAndMoonCardEditor.prototype, "config", 2);
SunAndMoonCardEditor = __decorateClass([
  t3("sun-and-moon-card-editor")
], SunAndMoonCardEditor);

// src/format.ts
var formats = /* @__PURE__ */ new Map();
function kept(key, make) {
  let format = formats.get(key);
  if (!format) {
    format = make();
    formats.set(key, format);
  }
  return format;
}
var Viewer = class {
  constructor(language, hass) {
    this.language = language;
    this.zone = new Zone(hass.locale?.time_zone === "server" ? hass.config?.time_zone : void 0);
    const choice = hass.locale?.time_format;
    const own = () => new Intl.DateTimeFormat(choice === "system" ? void 0 : language, { hour: "numeric" }).resolvedOptions().hour12;
    this.half = choice === "12" || choice !== "24" && own() === true;
  }
  date(time, options) {
    const all = { ...options, timeZone: this.zone.name };
    return kept(`${this.language} ${JSON.stringify(all)}`, () => new Intl.DateTimeFormat(this.language, all)).format(time);
  }
  /** "14.21" in Finnish, "2:21 PM" in English. The seconds are left out, as in Home Assistant's own times. */
  clock(time) {
    return time === void 0 ? "\u2013" : this.date(time, { hour: "numeric", minute: "2-digit", hourCycle: this.half ? "h12" : "h23" });
  }
  /** An hour on a chart's scale, "12" or "12 PM". A day's last hour is 24, or midnight again. */
  hour(hour) {
    if (!this.half) return String(hour);
    const format = kept(
      `hour ${this.language}`,
      () => new Intl.DateTimeFormat(this.language, { hour: "numeric", hourCycle: "h12", timeZone: "UTC" })
    );
    return format.format(Date.UTC(2e3, 0, 1, hour));
  }
  /** A date without its year, such as "7.1." */
  day(time) {
    return this.date(time, { day: "numeric", month: "numeric" });
  }
  weekday(time) {
    return this.date(time, { weekday: "short" });
  }
  /** The short names of the months, from January. */
  months() {
    const format = kept(`month ${this.language}`, () => new Intl.DateTimeFormat(this.language, { month: "short", timeZone: "UTC" }));
    return Array.from({ length: 12 }, (_2, month) => format.format(Date.UTC(2e3, month, 15)));
  }
  /** A whole number, such as degrees. */
  number(value) {
    const whole = Math.round(value);
    return kept(`number ${this.language}`, () => new Intl.NumberFormat(this.language)).format(whole === 0 ? 0 : whole);
  }
  /** "46 %" in Finnish, "46%" in English. */
  percent(share) {
    const options = { style: "percent", maximumFractionDigits: 0 };
    return kept(`percent ${this.language}`, () => new Intl.NumberFormat(this.language, options)).format(share);
  }
};

// src/look.ts
var lookHeader = /* @__PURE__ */ (() => i`
    .look-header {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        height: 32px;
        min-width: 0;
    }

    .look-title {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 20px;
        line-height: 24px;
        font-weight: 400;
        color: var(--primary-text-color);
    }

    /* Flex boxes without a line height: an inline icon's line box sits it below the disc's centre. */
    .look-disc {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: color-mix(in srgb, var(--look-state, var(--secondary-text-color)) 16%, transparent);
        color: var(--look-state, var(--state-icon-color, var(--secondary-text-color)));
        --mdc-icon-size: 20px;
    }

    .look-disc ha-icon {
        display: flex;
    }

    /* The title's 24 px line ends 4 px above the row's end, so this line starts 2 px under it. */
    .look-sub {
        flex: none;
        min-width: 0;
        margin-top: -2px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
    }

    /* Indented to the title: the disc and the gap. */
    .look-header:has(.look-disc) + .look-sub {
        padding-inline-start: 40px;
    }
`)();
var lookPills = /* @__PURE__ */ (() => i`
    .look-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .look-pill {
        font: inherit;
        font-size: 12px;
        line-height: 18px;
        border: 1px solid var(--divider-color);
        background: none;
        color: var(--primary-text-color);
        border-radius: 999px;
        padding: 3px 10px;
        white-space: nowrap;
        cursor: pointer;
    }

    .look-pill.on {
        border-color: var(--primary-color);
        color: var(--primary-color);
        background: color-mix(in srgb, var(--primary-color) 12%, transparent);
    }

    .look-pill:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: 1px;
    }

    @media (hover: hover) {
        .look-pill:not(.on):hover {
            border-color: var(--secondary-text-color);
        }
    }
`)();
var lookLine = /* @__PURE__ */ (() => i`
    .look-line {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 56px;
        padding: 12px;
    }

    /* A line inside a card of 56 px, rather than the card itself, has what the card's border leaves, or it runs past the
       card's inside and its content sits below the middle. A panel view and some themes set the border's width to a 0
       without a unit, which makes the sum invalid, so the least height fills the card where a line has no disc. */
    .look-line.look-line-inset {
        height: calc(56px - 2 * var(--ha-card-border-width, 1px));
        min-height: min(56px, 100%);
    }

    .look-line-main {
        flex: 0 1 auto;
        min-width: 0;
        font-size: 16px;
        line-height: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* Its basis is 0, so the main text has the first claim on the room. The words and the icons lie in one cell, the
       hidden one keeping its width, so each can be measured whichever is shown. */
    .look-line-rest {
        flex: 1 1 0;
        min-width: 0;
        display: grid;
        justify-items: end;
        font-size: 13px;
        line-height: 20px;
        color: var(--secondary-text-color);
    }

    .look-rest-long,
    .look-rest-short {
        grid-area: 1 / 1;
        max-width: 100%;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .look-rest-short {
        display: flex;
        align-items: center;
        gap: 10px;
        visibility: hidden;
    }

    .look-fit-icons .look-rest-long,
    .look-fit-none .look-rest-long {
        visibility: hidden;
    }

    .look-fit-icons .look-rest-short {
        visibility: visible;
    }

    .look-rest-item {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        --mdc-icon-size: 16px;
    }

    .look-rest-item ha-icon {
        display: flex;
    }

    /* A part that is only an icon, in the words before the rest. */
    .look-rest-icon {
        display: inline-flex;
        vertical-align: -3px;
        margin-inline-end: 6px;
        --mdc-icon-size: 16px;
    }

    .look-rest-short .look-rest-icon {
        margin-inline-end: 0;
    }

    /* Hidden but still laid out, out of the flow at the row's end, so measureLine() can read the room it needs. */
    .look-line-iconic .look-line-label {
        position: absolute;
        inset-inline-end: 0;
        visibility: hidden;
        white-space: nowrap;
        pointer-events: none;
    }
`)();
function lineRest(parts, fit) {
  const icon = (part) => {
    const title = part.title ?? part.long ?? "";
    return b2`<ha-icon
            class="look-rest-icon ${part.tone ?? ""}"
            icon=${part.icon ?? ""}
            title=${title}
            aria-label=${title}
        ></ha-icon>`;
  };
  const worded = parts.filter((part) => part.long);
  return b2`<span class="look-line-rest">
        <span class="look-rest-long" aria-hidden=${fit.rest === "words" ? "false" : "true"}
            >${parts.filter((part) => !part.long && part.icon).map(icon)}${worded.map(
    (part, index) => b2`${index ? " \xB7 " : ""}<span class=${part.tone ?? ""} title=${part.title ?? A}>${part.long}</span>`
  )}</span
        >
        <span class="look-rest-short" aria-hidden=${fit.rest === "icons" ? "false" : "true"}>
            ${parts.filter((part) => part.icon && !part.minor).map(
    (part) => part.long || part.short !== void 0 ? b2`<span
                              class="look-rest-item ${part.tone ?? ""}"
                              title=${part.title ?? part.long ?? ""}
                              aria-label=${part.title ?? part.long ?? ""}
                              ><ha-icon icon=${part.icon}></ha-icon>${part.short ?? A}</span
                          >` : icon(part)
  )}
        </span>
    </span>`;
}
var SLACK_PX = 0.01;
var LABEL_ROOM_PX = 24;
function measureLine(root, drawn) {
  const cut = (part) => !!part && part.scrollWidth > part.clientWidth + SLACK_PX;
  const empty = (part) => !part || !part.textContent?.trim() && !part.childElementCount;
  const main = root.querySelector(".look-line-main");
  const text = root.querySelector(".look-line-label");
  let label = true;
  if (text && main) {
    if (drawn.label) {
      label = !cut(main);
    } else {
      const free = root.querySelector(".look-line-rest")?.clientWidth ?? 0;
      label = !cut(main) && free >= text.offsetWidth + LABEL_ROOM_PX;
    }
  }
  const long = root.querySelector(".look-rest-long");
  const short = root.querySelector(".look-rest-short");
  const rest = empty(long) || !cut(long) ? "words" : !empty(short) && !cut(short) ? "icons" : "none";
  return { rest, label };
}
var lookPlot = /* @__PURE__ */ (() => i`
    .look-plot {
        position: relative;
        box-sizing: border-box;
        overflow: hidden;
        border: 1px solid var(--plot-border, color-mix(in srgb, var(--secondary-text-color) 22%, transparent));
        border-radius: var(--plot-radius, 7px);
        background: var(--plot-ground, color-mix(in srgb, var(--secondary-text-color) 6%, transparent));
    }

    .look-plate {
        position: absolute;
        padding: 0 3px;
        border-radius: 3px;
        font-size: 10.5px;
        line-height: 15px;
        white-space: nowrap;
        color: var(--secondary-text-color);
        background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
        pointer-events: none;
    }

    .look-plate.look-legend {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 5px;
        font-size: 11px;
        line-height: 18px;
    }

    .look-axis-in {
        position: absolute;
        inset: auto 3px 3px;
        height: 15px;
        pointer-events: none;
    }

    .look-axis-in > .look-plate {
        bottom: 0;
        transform: translateX(-50%);
    }

    .look-axis-in > .look-plate:first-child {
        transform: none;
    }

    .look-axis-in > .look-plate:last-child {
        transform: translateX(-100%);
    }
`)();
var lookTip = /* @__PURE__ */ (() => i`
    .look-tip {
        position: absolute;
        z-index: 2;
        box-sizing: border-box;
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        white-space: nowrap;
        pointer-events: none;
    }

    .look-tip[hidden] {
        display: none;
    }
`)();
var PROBLEM_ICONS = {
  /** Nothing has been chosen in the card's settings yet. */
  setup: "mdi:cog-outline",
  /** What is chosen doesn't exist, or the card can't draw it. */
  missing: "mdi:help-circle-outline",
  /** It exists, but has no data right now. */
  unavailable: "mdi:cloud-off-outline"
};
var IDS_GAP_PX = 6;
var IDS_EDGE_PX = 8;
var lookMessage = /* @__PURE__ */ (() => i`
    .look-message {
        flex: none;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        color: var(--secondary-text-color);
        --mdc-icon-size: 20px;
    }

    .look-message > ha-icon {
        flex: none;
        display: flex;
    }

    .look-message-text {
        min-width: 0;
        overflow-wrap: anywhere;
    }

    .look-header + .look-message:not(.look-middle) {
        margin-top: 8px;
    }

    .look-message.look-middle {
        flex: 1 1 auto;
        box-sizing: border-box;
        justify-content: center;
        text-align: center;
    }

    .look-message.look-middle:not(.look-beside) {
        flex-direction: column;
        gap: 6px;
        --mdc-icon-size: 24px;
    }

    .look-plot > .look-message.look-middle {
        position: absolute;
        inset: 0;
        padding: 0 12px;
    }

    /* Beside its icon the text has one line, and the button after it stays whole. */
    .look-message.look-beside .look-message-text {
        display: flex;
        align-items: center;
        gap: 4px;
    }

    .look-message.look-beside .look-message-words {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* A 24 px target that leaves the line 18 px high. */
    .look-ids-button {
        flex: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: 24px;
        height: 24px;
        margin: -3px 0;
        padding: 0;
        border: 0;
        border-radius: 50%;
        vertical-align: middle;
        line-height: 0;
        background: none;
        color: inherit;
        cursor: pointer;
        --mdc-icon-size: 16px;
    }

    .look-ids-button ha-icon {
        display: flex;
    }

    .look-ids-button.look-pinned {
        background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
    }

    .look-ids-button:focus-visible {
        outline: 2px solid var(--primary-color);
    }

    @media (hover: hover) {
        .look-ids-button:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 16%, transparent);
        }
    }

    /* The tooltip's box, in the top layer, where no card clips it. */
    .look-ids {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 6px 8px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.25));
        background: var(--card-background-color, #fff);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        color: var(--primary-text-color);
        font-size: 11px;
        line-height: 15px;
        text-align: start;
        overflow-wrap: anywhere;
        user-select: text;
    }
`)();
var shownIds;
function hideIds() {
  shownIds?.togglePopover(false);
}
function showIds(button) {
  const popup = button.nextElementSibling;
  popup.togglePopover(true);
  const at = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = popup;
  const left = Math.min(at.left + at.width / 2 - width / 2, window.innerWidth - width - IDS_EDGE_PX);
  const above = at.top - IDS_GAP_PX - height;
  popup.style.left = `${Math.max(left, IDS_EDGE_PX)}px`;
  popup.style.top = `${above >= IDS_EDGE_PX ? above : at.bottom + IDS_GAP_PX}px`;
  shownIds = popup;
  window.addEventListener("scroll", hideIds, true);
}
function enterIds(event) {
  const button = event.currentTarget;
  button.popoverTargetElement = button.nextElementSibling;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) showIds(button);
}
function leaveIds(event) {
  const button = event.currentTarget;
  if (event.pointerType === "mouse" && !button.classList.contains("look-pinned")) {
    button.nextElementSibling.togglePopover(false);
  }
}
function pinIds(event) {
  event.preventDefault();
  event.stopPropagation();
  const button = event.currentTarget;
  if (button.classList.toggle("look-pinned")) showIds(button);
  else button.nextElementSibling.togglePopover(false);
}
function closingIds(event) {
  if (event.newState !== "closed") return;
  const popup = event.currentTarget;
  popup.previousElementSibling?.classList.remove("look-pinned");
  if (shownIds === popup) {
    shownIds = void 0;
    window.removeEventListener("scroll", hideIds, true);
  }
}
function idsInfo(ids) {
  return b2`<button
            class="look-ids-button"
            type="button"
            aria-label=${ids.join(", ")}
            @pointerenter=${enterIds}
            @pointerleave=${leaveIds}
            @click=${pinIds}
        >
            <ha-icon icon="mdi:information-outline"></ha-icon>
        </button>
        <div class="look-ids" popover="auto" @beforetoggle=${closingIds} @click=${(event) => event.stopPropagation()}>
            ${ids.map((id) => b2`<div>${id}</div>`)}
        </div>`;
}
function message(classes, icon, text, ids) {
  return b2`<div class="look-message ${classes}">
        <ha-icon icon=${icon}></ha-icon>
        <div class="look-message-text">
            <span class="look-message-words" title=${classes.includes("look-beside") ? text : A}>${text}</span>
            ${ids.length ? idsInfo(ids) : A}
        </div>
    </div>`;
}
function problem(kind, text, { ids = [], beside = false } = {}) {
  return message(beside ? "look-middle look-beside" : "look-middle", PROBLEM_ICONS[kind], text, ids);
}
var DIALOG_MIN_PX = 320;
var DIALOG_EDGE_PX = 8;
var lookDialog = /* @__PURE__ */ (() => i`
    .look-dialog {
        position: fixed;
        inset: auto;
        margin: 0;
        box-sizing: border-box;
        flex-direction: column;
        /* The browser's own limit leaves a dialog narrower than its card in a narrow window. */
        max-width: none;
        max-height: min(70vh, 480px);
        border: 1px solid var(--ha-card-border-color, var(--divider-color, #e0e0e0));
        border-radius: var(--ha-card-border-radius, 12px);
        background:
            linear-gradient(
                var(--ha-card-background, var(--card-background-color, #fff)),
                var(--ha-card-background, var(--card-background-color, #fff))
            ),
            var(--primary-background-color, #fff);
        color: var(--primary-text-color);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        /* The dialog itself takes the focus after a press on nothing in it, and a key then outlines all of it. */
        outline: none;
        animation: look-dialog-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    .look-dialog[open] {
        display: flex;
    }

    .look-dialog::backdrop {
        background: rgba(0, 0, 0, 0.2);
    }

    /* A dialog over a whole card dims that card alone. The backdrop stays, clear, as it takes the clicks beside it. */
    .look-dims {
        position: relative;
    }

    .look-dims dialog::backdrop {
        background: none;
    }

    .look-dims:has(dialog:modal)::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 10;
        border-radius: inherit;
        background: rgba(0, 0, 0, 0.6);
        animation: look-dim-in var(--ha-animation-duration-normal, 250ms) ease;
    }

    @keyframes look-dim-in {
        from {
            opacity: 0;
        }
    }

    @keyframes look-dialog-in {
        from {
            opacity: 0;
            transform: scale(0.97);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .look-dialog,
        .look-dims:has(dialog:modal)::after {
            animation: none;
        }
    }
`)();
function placeDialog(dialog, line) {
  const box = line.getBoundingClientRect();
  const width = Math.min(Math.max(box.width, DIALOG_MIN_PX), window.innerWidth - 2 * DIALOG_EDGE_PX);
  dialog.style.width = `${width}px`;
  dialog.style.left = `${Math.min(Math.max(box.left, DIALOG_EDGE_PX), window.innerWidth - width - DIALOG_EDGE_PX)}px`;
  const lowest = window.innerHeight - dialog.offsetHeight - DIALOG_EDGE_PX;
  dialog.style.top = `${Math.max(Math.min(box.top, lowest), DIALOG_EDGE_PX)}px`;
}
var pressedBeside = /* @__PURE__ */ new WeakSet();
function closeBeside(event) {
  const dialog = event.currentTarget;
  const { clientX: x2, clientY: y3 } = event;
  const box = dialog.getBoundingClientRect();
  const beside = event.target === dialog && (x2 < box.left || x2 > box.right || y3 < box.top || y3 > box.bottom);
  if (event.type === "pointerdown") {
    pressedBeside[beside ? "add" : "delete"](dialog);
  } else if (beside && pressedBeside.has(dialog)) {
    dialog.close();
  }
}

// src/size.ts
var ROW = 56;
var ROW_GAP = 8;
var PART_GAP = 8;
var MOST_GAP = 12;
var ROOM = 34;
var SQUEEZE = 8;
var PLOT = { 1: 56, 2: 104, 3: 160 };
var PILLS = 26;
var AXIS = 20;
var COMPASS = 196;
var untitled = (options) => options.title !== void 0 && !String(options.title).trim();
var turnsToYear = (options) => options.show_year && has(options, "sun");
function partsOf(options) {
  const sun2 = options.show_sun && has(options, "sun");
  const moon2 = options.show_moon && has(options, "moon");
  const large = moon2 && options.moon_size === "large";
  const small = moon2 && !large;
  const parts = [];
  const add = (name, height) => parts.push({ name, height });
  if (options.show_header) add("header", untitled(options) ? 32 : 46);
  if (options.show_day && options.day_style === "chart") {
    add("chart", (turnsToYear(options) ? PILLS + PART_GAP : 0) + PLOT[options.chart_rows] + AXIS);
  }
  if (options.show_day && options.day_style === "bar") add("bars", options.bodies === "both" ? 80 : 36);
  if (options.show_compass) add("compass", COMPASS);
  else if (sun2 && small) add("tiles", 93);
  else if (sun2) add("sun", 59);
  else if (small) add("moon", 59);
  if (large) add("large_moon", 88);
  if (options.show_phases && has(options, "moon")) add("phases", 26);
  return parts;
}
function sizeOf(options) {
  const parts = partsOf(options);
  const need = ROOM + parts.reduce((sum, { height: height2 }) => sum + height2, 0) + PART_GAP * Math.max(parts.length - 1, 0);
  const rows = options.layout === "line" ? 1 : Math.max(1, Math.ceil((need - SQUEEZE + ROW_GAP) / (ROW + ROW_GAP)));
  const height = rows * (ROW + ROW_GAP) - ROW_GAP;
  const spare = Math.max(0, height - need);
  const grows = parts.some(({ name }) => name === "chart");
  return {
    parts,
    rows,
    height,
    gap: PART_GAP + (grows || parts.length < 2 ? 0 : Math.min(MOST_GAP, spare / (parts.length - 1))),
    plot: PLOT[options.chart_rows] + (grows ? spare : 0)
  };
}

// src/styles.ts
var styles = i`
    ha-card {
        box-sizing: border-box;
        /* ha-card's own transition covers every property, so the card would change size slowly. */
        transition: none;
        display: flex;
        flex-direction: column;
        /* The parts' height is known, so what is left of the card's is shared above and under them. */
        justify-content: center;
        position: relative;
        padding: 0 16px;
        font-variant-numeric: tabular-nums;
        --day: #d98a00;
        --twilight: #cf5a22;
        --night: #56698c;
        --moon: #6f7f9e;
    }

    ha-card.dark {
        --day: #ffc65c;
        --twilight: #ff9a6b;
        --night: #9fb3d4;
        --moon: #d5deef;
    }

    ha-card.narrow {
        padding: 0 12px;
    }

    ha-card > * {
        flex: none;
        min-width: 0;
    }

    /* A problem under it takes all the room there is, so it has its own above. */
    .bare {
        margin-top: 16px;
    }

    ha-icon {
        flex: none;
        display: flex;
    }

    svg {
        display: block;
        flex: none;
    }

    svg text {
        font-size: 10.5px;
    }

    .tone.day {
        --look-state: var(--day);
    }

    .tone.twilight {
        --look-state: var(--twilight);
    }

    .tone.night {
        --look-state: var(--night);
    }

    .tone.moon {
        --look-state: var(--moon);
    }

    .status {
        flex: none;
        padding: 3px 8px;
        border-radius: 999px;
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        color: var(--look-state);
        background: color-mix(in srgb, var(--look-state) 15%, transparent);
    }

    .look-sub,
    .tile p,
    .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    /* The chart and the bars. */

    .look-pills {
        margin-bottom: 8px;
    }

    .readable {
        position: relative;
        border-radius: 7px;
        touch-action: pan-y;
        /* A chart reads left to right in any language, as its time does. */
        direction: ltr;
    }

    .readable:focus {
        outline: none;
    }

    .readable:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .look-tip {
        top: 4px;
    }

    .bars .look-tip {
        top: auto;
        bottom: calc(100% + 4px);
    }

    .arc {
        fill: none;
        stroke-width: 2;
        stroke-linejoin: round;
    }

    .arc.under {
        stroke-width: 1.5;
        stroke-dasharray: 3 4;
    }

    .arc.solstice {
        stroke-width: 1;
        stroke-opacity: 0.35;
        stroke-dasharray: 2 3;
    }

    .shining {
        filter: drop-shadow(0 0 5px #ffc65c);
    }

    .axis {
        position: relative;
        height: 18px;
        font-size: 10.5px;
        line-height: 18px;
        color: var(--secondary-text-color);
        direction: ltr;
    }

    .axis span {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
    }

    .axis .first {
        transform: none;
    }

    .axis .last {
        transform: translateX(-100%);
    }

    .bars {
        display: grid;
        grid-template-columns: 20px minmax(0, 1fr);
        gap: 8px;
    }

    .bars > * {
        height: 36px;
    }

    .bars > ha-icon,
    .bars > svg {
        height: 20px;
        justify-self: center;
    }

    .bars > ha-icon {
        align-items: center;
        --mdc-icon-size: 18px;
    }

    .bars > ha-icon,
    .head ha-icon {
        color: var(--day);
    }

    .bar {
        overflow: visible;
    }

    .bar .now {
        stroke: var(--primary-text-color);
        stroke-width: 2;
    }

    .bar .time {
        fill: var(--primary-text-color);
    }

    .bar .time.minor,
    .letter {
        fill: var(--secondary-text-color);
    }

    /* The compass and the tiles. */

    .overhead {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 196px;
    }

    .overhead.alone {
        justify-content: center;
    }

    .side {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 8px;
    }

    .two {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }

    .tile {
        box-sizing: border-box;
        min-width: 0;
        padding: 8px 10px;
        border-radius: 12px;
        background: color-mix(in srgb, var(--secondary-text-color) 6%, transparent);
    }

    .tile p {
        margin: 0;
        font-size: 12px;
        line-height: 17px;
        color: var(--secondary-text-color);
    }

    .head {
        display: flex;
        align-items: center;
        gap: 6px;
        height: 24px;
        margin-bottom: 2px;
        --mdc-icon-size: 20px;
    }

    .head b {
        min-width: 0;
        font-size: 15px;
        line-height: 24px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    /* The next rising or setting is longer than a title. */
    .narrow .untitled .look-title {
        font-size: 18px;
    }

    .narrow .tile:not(.wide, .large) {
        padding-inline: 7px;
    }

    .narrow .head {
        gap: 5px;
    }

    .narrow .head b {
        font-size: 13px;
    }

    .tile.wide {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        column-gap: 12px;
    }

    .tile.wide p:nth-of-type(odd) {
        text-align: end;
    }

    .tile.wide p:nth-of-type(1) {
        line-height: 24px;
    }

    .tile.large {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    .about {
        flex: 1;
        min-width: 0;
    }

    .name {
        font-size: 18px;
        line-height: 24px;
    }

    .phases {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        height: 26px;
    }

    .phases > div {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-size: 12px;
        line-height: 16px;
        color: var(--secondary-text-color);
        white-space: nowrap;
    }

    /* The line, over a button that opens the whole card. */

    ha-card.line {
        justify-content: flex-start;
        padding: 0 12px;
    }

    .cover {
        position: absolute;
        inset: 0;
        padding: 0;
        border: 0;
        border-radius: inherit;
        background: none;
        cursor: pointer;
    }

    .cover:focus-visible {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
    }

    .line .look-disc,
    .line .look-line-main,
    .line .look-line-rest {
        pointer-events: none;
    }

    ha-card.line > .look-line-main {
        flex: 0 1 auto;
    }

    ha-card.line > .look-line-rest {
        flex: 1 1 0;
    }

    /* As tall as the window lets it be, since the whole card is what it shows. */
    .look-dialog {
        padding: 0;
        max-height: calc(100dvh - 16px);
        overflow: auto;
    }

    .look-dialog > * {
        flex: none;
        width: 100%;
    }

    :host([in-dialog]) ha-card {
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
        --ha-card-background: transparent;
    }

    @media (hover: hover) {
        .cover:hover {
            background: color-mix(in srgb, var(--secondary-text-color) 12%, transparent);
        }
    }
`;

// src/words.ts
var DIRECTIONS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];
var Words = class {
  constructor(viewer, sky, now) {
    this.viewer = viewer;
    this.sky = sky;
    this.now = now;
    /** A text of the card's own, with each `{name}` in it replaced, so a translation can put the value where it reads right. */
    this.text = (key, values = {}) => translate(this.viewer.language, key).replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
  }
  span(milliseconds) {
    const total = Math.round(milliseconds / 6e4);
    const [hours, minutes] = [Math.floor(total / 60), total % 60];
    const values = { hours: String(hours), minutes: String(minutes) };
    return this.text(hours === 0 ? "duration.minutes" : minutes === 0 ? "duration.hours" : "duration.both", values);
  }
  /** How many calendar days ahead a moment is. */
  daysTo(time) {
    return this.sky.zone.day(time) - this.sky.zone.day(this.now);
  }
  /** A coming moment in short: its time today, with its weekday within a week, and its date alone after that. */
  soon(time) {
    if (time === void 0) return "\u2013";
    const days2 = this.daysTo(time);
    if (days2 > 6) return this.viewer.day(time);
    return days2 === 0 ? this.viewer.clock(time) : `${this.viewer.weekday(time)} ${this.viewer.clock(time)}`;
  }
  /** The next rising or setting as a sentence. */
  event(body) {
    return this.sentence(body, this.next(body));
  }
  /** The same with how soon it is, which tells the day too, when that is within one. */
  countdown(body) {
    const time = this.next(body);
    if (time === void 0 || time - this.now >= 24 * HOUR2) return this.sentence(body, time);
    const minute = (moment) => Math.floor(moment / 6e4) * 6e4;
    return this.text("event.soon", { event: this.sentence(body, time, "today"), span: this.span(minute(time) - minute(this.now)) });
  }
  next(body) {
    return this.sky.next(body, !this.sky.isUp(body, this.now), this.now);
  }
  sentence(body, time, when) {
    const key = `event.${body}_${this.sky.isUp(body, this.now) ? "sets" : "rises"}`;
    if (time === void 0) return this.text(key, { when: "\u2013" });
    const days2 = this.daysTo(time);
    const values = { time: this.viewer.clock(time), day: this.viewer.weekday(time), date: this.viewer.day(time) };
    return this.text(key, { when: this.text(`when.${when ?? (days2 === 0 ? "today" : days2 > 6 ? "date" : "day")}`, values) });
  }
  /** The next rising or setting without the body's name. */
  turn(body, up) {
    return this.text(up ? "event.rises" : "event.sets", { when: this.soon(this.sky.next(body, up, this.now)) });
  }
  at({ height, direction }) {
    return this.text("place.at", {
      height: this.viewer.number(Math.max(height, 0)),
      direction: this.text(`direction.${DIRECTIONS[Math.round(direction / 45) % 8]}`)
    });
  }
  /** Where a body is at a moment, by its name. */
  where(body, time) {
    return this.sky.isUp(body, time) ? this.text(`place.${body}`, { at: this.at(this.sky.seen(body, time)) }) : this.text(`place.${body}_down`);
  }
  whereNow(body) {
    return this.sky.isUp(body, this.now) ? this.text("place.now", { at: this.at(this.sky.seen(body, this.now)) }) : this.text("place.now_down");
  }
  phase(name) {
    return this.text(`phase.${name}`);
  }
  /** How long the sun is up on a day, or why it never sets or rises. */
  dayLength(day) {
    const { length, nightless } = this.sky.sunDay(day);
    return nightless ? this.text("sun.midnight_sun") : length === 0 ? this.text("sun.polar_night") : this.span(length);
  }
  /** From sunrise to sunset. */
  daylight(day) {
    const { rise, set, length, nightless } = this.sky.sunDay(day);
    if (nightless || length === 0) return this.text(nightless ? "sun.never_sets" : "sun.never_rises");
    if (rise === void 0 || set === void 0) {
      const when = this.text("when.today", { time: this.viewer.clock(rise ?? set) });
      return this.text(set === void 0 ? "event.rises" : "event.sets", { when });
    }
    return `${this.viewer.clock(rise)}\u2013${this.viewer.clock(set)}`;
  }
  /** From dawn to dusk, or the one of them there is on the first and the last day of the nights that stay light. */
  twilight(day) {
    const { dawn, dusk, nightless, twilit } = this.sky.sunDay(day);
    if (twilit && !nightless) return this.text("sun.twilight_all_night");
    if (nightless || dawn === void 0 && dusk === void 0) return this.text("sun.no_twilight");
    const key = dusk === void 0 ? "twilight_from" : dawn === void 0 ? "twilight_to" : "twilight";
    return this.text(`sun.${key}`, { from: this.viewer.clock(dawn), to: this.viewer.clock(dusk) });
  }
  sun(around) {
    const day = this.sky.zone.day(this.now);
    const { top, length } = this.sky.sunDay(day);
    const minutes = Math.round((length - this.sky.sunDay(day - 1).length) / 6e4);
    const change = this.text(`sun.${minutes === 0 ? "same" : minutes > 0 ? "longer" : "shorter"}`, {
      minutes: String(Math.abs(minutes))
    });
    const highest = this.text("sun.highest", { height: this.viewer.number(top) });
    return {
      name: this.dayLength(day),
      lines: [around.day ? change : this.daylight(day), around.compass ? this.whereNow("sun") : highest, this.twilight(day)],
      more: around.compass ? highest : around.day ? this.daylight(day) : change
    };
  }
  lit(share) {
    return this.text("moon.lit", { percent: this.viewer.percent(share) });
  }
  moon(around) {
    const up = this.sky.isUp("moon", this.now);
    const lit = this.lit(this.sky.face(this.now).lit);
    const main = this.sky.phases(this.now).find(({ quarter }) => quarter % 2 === 0);
    const next = main ? `${this.phase(main.quarter === 0 ? "new_moon" : "full_moon")} ${this.viewer.day(main.time)}` : "";
    return {
      name: this.phase(this.sky.phase(this.now)),
      lines: [this.turn("moon", !up), this.turn("moon", up), around.compass ? this.whereNow("moon") : around.phases ? lit : next],
      more: around.compass || !around.phases ? lit : next
    };
  }
};

// src/sun-and-moon-card.ts
console.info(
  `%c  SUN-AND-MOON-CARD 
%c  ${CARD_VERSION}    `,
  "color: orange; font-weight: bold; background: black",
  "color: white; font-weight: bold; background: dimgray"
);
var registry = window;
registry.customCards = registry.customCards ?? [];
registry.customCards.push({
  type: "sun-and-moon-card",
  name: translate(browserLanguage(), "common.name"),
  description: translate(browserLanguage(), "common.description"),
  documentationURL: "https://github.com/jesmak/sun-and-moon-card",
  preview: true
});
var MIN_COLUMNS = { full: 12, line: 9 };
var NARROW_PX = 400;
var TIGHT_LINE_PX = 270;
var BAR_PICTURE_PX = 28;
var COMPASS_SHARE = { wide: 0.5, narrow: 0.46 };
var LIGHT_ICONS = { day: "mdi:weather-sunny", twilight: "mdi:weather-sunset", night: "mdi:weather-night" };
var PHASE_ICONS = {
  new_moon: "mdi:moon-new",
  waxing_crescent: "mdi:moon-waxing-crescent",
  first_quarter: "mdi:moon-first-quarter",
  waxing_gibbous: "mdi:moon-waxing-gibbous",
  full_moon: "mdi:moon-full",
  waning_gibbous: "mdi:moon-waning-gibbous",
  last_quarter: "mdi:moon-last-quarter",
  waning_crescent: "mdi:moon-waning-crescent"
};
var phaseIcon = (phase, south) => PHASE_ICONS[south ? PHASES[(PHASES.length - PHASES.indexOf(phase)) % PHASES.length] : phase];
var KEY_STEP = { day: 1 / 48, year: 1 / 52 };
var SunAndMoonCard = class extends i4 {
  constructor() {
    super(...arguments);
    this.yearly = false;
    this.width = 0;
    this.narrow = false;
    this.fit = { rest: "words", label: true };
    this.now = Date.now();
    this.resizes = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(() => this.measure());
    /** A page out of sight slows its timers down, so the card catches up when it is seen again. */
    this.tick = () => {
      if (document.visibilityState !== "hidden") this.requestUpdate();
    };
    // ---- The day and the year ----
    this.times = (body, day) => this.sky.turns(day)[body].map(({ time }) => ({ time, text: this.viewer.clock(time) }));
    this.openWhole = () => {
      const dialog = this.renderRoot.querySelector(".look-dialog");
      if (!dialog || dialog.open || !this.config) return;
      const inner = document.createElement("sun-and-moon-card");
      inner.toggleAttribute("in-dialog", true);
      inner.setConfig({ ...this.config, layout: "full" });
      inner.hass = this.hass;
      this.inner = inner;
      dialog.replaceChildren(inner);
      dialog.showModal();
      this.place();
      window.addEventListener("resize", this.place);
      window.addEventListener("scroll", this.place, true);
      void inner.updateComplete.then(this.place);
    };
    /** Over the card, where it stays through scrolls and resizes. */
    this.place = () => {
      const dialog = this.renderRoot.querySelector("dialog[open]");
      const card = this.renderRoot.querySelector("ha-card");
      if (dialog && card) placeDialog(dialog, card);
    };
    this.dialogClosed = () => {
      this.stopFollowing();
      this.renderRoot.querySelector(".look-dialog")?.replaceChildren();
      this.inner = void 0;
      this.renderRoot.querySelector(".cover")?.focus();
    };
  }
  static getConfigElement() {
    return document.createElement("sun-and-moon-card-editor");
  }
  static getStubConfig() {
    return {};
  }
  setConfig(config) {
    checkOptions(config);
    this.config = optionsOf(config);
  }
  getCardSize() {
    return this.config ? Math.ceil(sizeOf(this.config).height / 50) : 1;
  }
  /** The rows follow from the options, so the layout tab can't change them. */
  getGridOptions() {
    const config = this.config ?? optionsOf({ type: "" });
    const { rows } = sizeOf(config);
    return { columns: 12, min_columns: MIN_COLUMNS[config.layout], max_columns: 12, rows, min_rows: rows, max_rows: rows };
  }
  // ---- The card's life ----
  connectedCallback() {
    super.connectedCallback();
    this.ticker = setInterval(this.tick, TICK_MS);
    document.addEventListener("visibilitychange", this.tick);
    void document.fonts?.ready.then(() => this.requestUpdate());
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this.ticker);
    document.removeEventListener("visibilitychange", this.tick);
    this.resizes?.disconnect();
    this.observed = void 0;
    this.stopFollowing();
    this.renderRoot.querySelector("dialog[open]")?.close();
  }
  /** Home Assistant hands the card every state change in the house, and none of them moves the sun. */
  shouldUpdate(changed) {
    const previous = changed.get("hass");
    if (!previous || changed.size > 1 || !this.observed) return true;
    return ["locale", "language", "config", "themes"].some((key) => previous[key] !== this.hass?.[key]);
  }
  willUpdate(changed) {
    this.now = Date.now();
    const { hass } = this;
    if (!hass) return;
    const previous = changed.get("hass");
    if (this.viewer && (!changed.has("hass") || previous?.locale === hass.locale && previous?.config === hass.config && previous?.language === hass.language)) {
      return;
    }
    this.viewer = new Viewer(hass.locale?.language ?? hass.language ?? browserLanguage(), hass);
    const { latitude, longitude, elevation } = hass.config ?? {};
    this.sky = typeof latitude === "number" && typeof longitude === "number" ? new Sky({ latitude, longitude, elevation: elevation ?? 0 }, this.viewer.zone) : void 0;
  }
  updated(changed) {
    const card = this.renderRoot.querySelector("ha-card") ?? void 0;
    if (card !== this.observed) {
      this.resizes?.disconnect();
      if (card) this.resizes?.observe(card, { box: "border-box" });
      this.observed = card;
    }
    if (this.inner && changed.has("hass")) this.inner.hass = this.hass;
    this.measure();
  }
  /** Reads the card's room, and how much of a line's texts fits. A change draws the card again. */
  measure() {
    const card = this.observed;
    if (!card?.clientWidth) return;
    const narrow = card.offsetWidth < NARROW_PX;
    this.narrow = narrow;
    this.width = card.clientWidth - 2 * (narrow ? 12 : 16);
    if (this.config?.layout === "line") {
      const fit = measureLine(this.renderRoot, this.fit);
      if (fit.rest !== this.fit.rest) this.fit = fit;
    }
  }
  // ---- The card ----
  render() {
    const { config, hass, sky, viewer } = this;
    if (!config || !hass || !viewer) return A;
    const size = sizeOf(config);
    const line = config.layout === "line";
    const words = sky && new Words(viewer, sky, this.now);
    const message2 = !words ? problem("unavailable", translate(viewer.language, "common.no_place"), { beside: size.rows === 1 }) : !line && size.parts.length === 0 ? problem("setup", translate(viewer.language, "common.nothing_shown"), { beside: true }) : void 0;
    const classes = [
      line ? "look-line line" : "",
      this.narrow ? "narrow" : "",
      hass.themes?.darkMode ? "dark" : "",
      `look-fit-${this.fit.rest}`
    ];
    return b2`<ha-card class=${classes.filter(Boolean).join(" ")} style="height: ${size.height}px; gap: ${line ? 10 : size.gap}px">
            ${message2 && !line && config.show_header ? this.bareHeader() : A}
            ${message2 ?? (line ? this.line(words) : size.parts.map(({ name }) => this.draw(name, size, words)))}
        </ha-card>`;
  }
  draw(name, size, words) {
    const config = this.config;
    const around = { day: config.show_day, compass: config.show_compass, phases: config.show_phases };
    switch (name) {
      case "header":
        return this.header(words);
      case "chart":
        return this.chart(size, words);
      case "bars":
        return b2`<div class="bars">
                    ${has(config, "sun") ? this.bar("sun", b2`<ha-icon icon="mdi:white-balance-sunny"></ha-icon>`, words) : A}
                    ${has(config, "moon") ? this.bar("moon", moonPicture(18, this.sky.face(this.now), "bar-moon-face"), words) : A}
                </div>`;
      case "compass":
        return this.compass(words);
      case "tiles":
        return b2`<div class="two">${this.tile("sun", words.sun(around))}${this.tile("moon", words.moon(around))}</div>`;
      case "sun":
      case "moon":
        return this.wideTile(name, name === "sun" ? words.sun(around) : words.moon(around));
      case "large_moon":
        return this.largeMoon(words);
      case "phases":
        return this.phases(words);
    }
  }
  // ---- The header ----
  /** The title, or nothing on a card that has none. */
  titleText() {
    const { title, bodies } = this.config;
    return title === void 0 ? translate(this.viewer.language, `title.${bodies}`) : String(title).trim();
  }
  /** The icon and the title alone, over a problem. */
  bareHeader() {
    const [disc, title] = [this.disc(), this.titleText()];
    if (disc === A && !title) return A;
    return b2`<div class="look-header bare">
            ${disc}
            <div class="look-title" title=${title}>${title}</div>
        </div>`;
  }
  /** The body the header and the line tell of: the sun, or the moon on a card of the moon alone. */
  subject() {
    return has(this.config, "sun") ? "sun" : "moon";
  }
  /** The colour of the header's state: the day, the twilight and the night, or the moon's own. */
  tone() {
    return !this.sky ? "" : this.subject() === "moon" ? "moon" : this.sky.light(this.now);
  }
  disc() {
    const config = this.config;
    const custom = iconModeOf(config) === "custom";
    if (custom && !config.icon) return A;
    const picture = custom ? b2`<ha-icon icon=${config.icon}></ha-icon>` : this.subject() === "moon" && this.sky ? moonPicture(20, this.sky.face(this.now), "header-moon") : b2`<ha-icon icon=${LIGHT_ICONS[this.sky?.light(this.now) ?? (this.subject() === "sun" ? "day" : "night")]}></ha-icon>`;
    return b2`<span class="look-disc ${config.icon_color && this.sky ? `tone ${this.tone()}` : ""}">${picture}</span>`;
  }
  header(words) {
    const config = this.config;
    const subject = this.subject();
    const next = words.countdown(subject);
    const status = subject === "sun" ? `light.${this.sky.light(this.now)}` : `moon.${this.sky.isUp("moon", this.now) ? "up" : "down"}`;
    const alone = untitled(config);
    const main = alone ? words.event(subject) : this.titleText();
    const pill = alone && this.narrow ? A : b2`<span class="status tone ${this.tone()}">${words.text(status)}</span>`;
    return b2`<div class=${alone ? "untitled" : ""}>
            <div class="look-header">
                ${this.disc()}
                <div class="look-title" title=${main}>${main}</div>
                ${pill}
            </div>
            ${alone ? A : b2`<div class="look-sub" title=${next}>${next}</div>`}
        </div>`;
  }
  chart({ plot }, words) {
    const config = this.config;
    const [sky, viewer] = [this.sky, this.viewer];
    const turns = turnsToYear(config);
    const yearly = turns && this.yearly;
    const width = Math.max(0, this.width - 2);
    const day = sky.zone.day(this.now);
    const face = () => sky.face(this.now);
    const pointed = this.pointed?.plot === "chart" ? this.pointed.share : void 0;
    const pick = (value) => () => {
      this.yearly = value;
      this.pointed = void 0;
    };
    const pill = (value, key) => b2`<button
                type="button"
                class="look-pill ${yearly === value ? "on" : ""}"
                aria-pressed=${yearly === value ? "true" : "false"}
                @click=${pick(value)}
            >
                ${words.text(key)}
            </button>`;
    let drawing = A;
    if (width && yearly) {
      const hour = (this.now - sky.zone.at(day)) / HOUR2;
      const hours = [6, 12, 18].map((value) => viewer.hour(value));
      const at = pointed === void 0 ? void 0 : this.yearDay(pointed);
      drawing = yearChart(sky.year(sky.zone.year(this.now)), { day, hour }, hours, width, plot, at);
    } else if (width) {
      const points = sky.points(day);
      drawing = dayChart(
        {
          points,
          now: { time: this.now, sun: sky.seen("sun", this.now).height, moon: sky.seen("moon", this.now).height, face: face() },
          times: { sun: this.times("sun", day), moon: this.times("moon", day) },
          bodies: { sun: has(config, "sun"), moon: has(config, "moon") },
          pointed: pointed === void 0 ? void 0 : this.dayTime(pointed)
        },
        width,
        plot
      );
    }
    return b2`<div>
            ${turns ? b2`<div class="look-pills">${pill(false, "chart.day")}${pill(true, "chart.year")}</div>` : A}
            ${this.readable(
      "chart",
      words.text(yearly ? "chart.year_label" : "chart.day_label"),
      b2`<div class="look-plot" style="height: ${plot + 2}px">${drawing}</div>`,
      words
    )}
            <div class="axis" aria-hidden="true">${yearly ? this.monthAxis() : this.hourAxis(day)}</div>
        </div>`;
  }
  hourAxis(day) {
    const { zone } = this.sky;
    const [start, end] = [zone.at(day), zone.at(day + 1)];
    const step = this.narrow && this.viewer.half ? 6 : 4;
    return Array.from({ length: 24 / step + 1 }, (_2, index) => index * step).map((hour) => {
      const share = (zone.at(day, hour) - start) / (end - start) * 100;
      return b2`<span class=${hour === 0 ? "first" : hour === 24 ? "last" : ""} style="left: ${share}%"
                >${this.viewer.hour(hour)}</span
            >`;
    });
  }
  monthAxis() {
    return this.viewer.months().map(
      (name, month) => month % 2 === 0 ? b2`<span style="left: ${(month + 0.5) / 12 * 100}%">${name}</span>` : A
    );
  }
  bar(body, picture, words) {
    const sky = this.sky;
    const day = sky.zone.day(this.now);
    const points = sky.points(day);
    const turns = sky.turns(day);
    const [start, end] = [points[0].time, points[points.length - 1].time];
    const up = body === "moon" ? upSpans(turns.moon, sky.isUp("moon", start), start, end) : [];
    const twilight = body === "sun" ? turns.twilight.map(({ time }) => ({ time, text: this.viewer.clock(time), minor: true })) : [];
    const width = this.width - BAR_PICTURE_PX;
    const pointed = this.pointed?.plot === body ? this.dayTime(this.pointed.share) : void 0;
    return b2`${picture}${this.readable(
      body,
      words.text(`title.${body}`),
      width > 0 ? dayBar(body, points, up, [...this.times(body, day), ...twilight], this.now, width, pointed) : A,
      words
    )}`;
  }
  // ---- Reading a drawing ----
  /** A drawing whose values show in a tooltip for a pointer, a finger and the arrow keys. */
  readable(plot, name, drawing, words) {
    const share = this.pointed?.plot === plot ? this.pointed.share : void 0;
    const lines = share === void 0 ? [] : this.read(plot, share, words);
    const point = (event) => {
      const box = event.currentTarget.getBoundingClientRect();
      if (box.width) this.pointed = { plot, share: Math.min(Math.max((event.clientX - box.left) / box.width, 0), 1) };
    };
    const clear2 = () => this.pointed = void 0;
    const leave = (event) => {
      if (event.pointerType !== "touch") clear2();
    };
    const key = (event) => {
      const by = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (!by) return;
      event.preventDefault();
      const yearly = plot === "chart" && this.yearly && turnsToYear(this.config);
      const from = share ?? this.shareNow(yearly);
      this.pointed = { plot, share: Math.min(Math.max(from + by * (yearly ? KEY_STEP.year : KEY_STEP.day), 0), 1) };
    };
    return b2`<div
            class="readable ${plot}"
            tabindex="0"
            role="img"
            aria-label=${[name, ...lines].join(", ")}
            @pointerdown=${point}
            @pointermove=${point}
            @pointerleave=${leave}
            @pointercancel=${clear2}
            @blur=${clear2}
            @keydown=${key}
        >
            ${drawing}
            ${share === void 0 ? A : b2`<div class="look-tip" style="left: ${share * 100}%; transform: translateX(${-share * 100}%)">
                          ${lines.map((line, index) => index ? b2`<div>${line}</div>` : b2`<b>${line}</b>`)}
                      </div>`}
        </div>`;
  }
  shareNow(yearly) {
    const { zone } = this.sky;
    const day = zone.day(this.now);
    if (!yearly) return (this.now - zone.at(day)) / (zone.at(day + 1) - zone.at(day));
    const year = zone.year(this.now);
    return (day - dayNumber(year, 0, 1)) / this.yearDays();
  }
  /** The days the year's chart is as wide as. Its last column may reach past the year's end. */
  yearDays() {
    return this.sky.year(this.sky.zone.year(this.now)).length * YEAR_STEP;
  }
  dayTime(share) {
    const { zone } = this.sky;
    const day = zone.day(this.now);
    return zone.at(day) + share * (zone.at(day + 1) - zone.at(day));
  }
  yearDay(share) {
    const year = this.sky.zone.year(this.now);
    return Math.min(dayNumber(year, 0, 1) + Math.floor(share * this.yearDays()), dayNumber(year, 11, 31));
  }
  /** What a drawing tells at a point: its moment and where the bodies are, or a day of the year and how long it is light. */
  read(plot, share, words) {
    const config = this.config;
    if (plot === "chart" && this.yearly && turnsToYear(config)) {
      const day = this.yearDay(share);
      const [length, daylight] = [words.dayLength(day), words.daylight(day)];
      return [this.viewer.day(this.sky.zone.at(day, 12)), daylight, length];
    }
    const time = this.dayTime(share);
    const bodies = ["sun", "moon"].filter((body) => plot === "chart" ? has(config, body) : plot === body);
    return [this.viewer.clock(time), ...bodies.map((body) => words.where(body, time))];
  }
  // ---- The compass, the tiles and the moon ----
  compass(words) {
    const config = this.config;
    const sky = this.sky;
    const around = { day: config.show_day, compass: true, phases: config.show_phases };
    const bodies = { sun: has(config, "sun"), moon: has(config, "moon") };
    const tiles = [
      ...bodies.sun && config.show_sun ? ["sun"] : [],
      ...bodies.moon && config.show_moon && config.moon_size === "small" ? ["moon"] : []
    ];
    const share = this.narrow ? COMPASS_SHARE.narrow : COMPASS_SHARE.wide;
    const size = tiles.length ? Math.min(COMPASS, Math.floor(this.width * share)) : COMPASS;
    const name = [
      words.text("chart.compass_label"),
      ...["sun", "moon"].filter((body) => bodies[body]).map((body) => words.where(body, this.now))
    ];
    return b2`<div class="overhead ${tiles.length ? "" : "alone"}">
            <div role="img" aria-label=${name.join(", ")} title=${name.slice(1).join("\n")}>
                ${size > 40 ? compass(
      {
        points: sky.points(sky.zone.day(this.now)),
        solstices: bodies.sun ? sky.solstices(sky.zone.year(this.now)) : [],
        now: { sun: sky.seen("sun", this.now), moon: sky.seen("moon", this.now), face: sky.face(this.now) },
        bodies,
        letters: words.text("direction.letters").split(" ")
      },
      size
    ) : A}
            </div>
            ${tiles.length ? b2`<div class="side">
                          ${tiles.map((body) => this.tile(body, body === "sun" ? words.sun(around) : words.moon(around), tiles.length === 1))}
                      </div>` : A}
        </div>`;
  }
  tileHead(body, name) {
    return b2`<div class="head">
            ${body === "sun" ? b2`<ha-icon icon="mdi:white-balance-sunny"></ha-icon>` : moonPicture(20, this.sky.face(this.now), "tile-moon")}
            <b title=${name}>${name}</b>
        </div>`;
  }
  tile(body, { name, lines, more }, whole = false) {
    return b2`<div class="tile">${this.tileHead(body, name)}${[...lines, ...whole ? [more] : []].map(textLine)}</div>`;
  }
  wideTile(body, { name, lines }) {
    return b2`<div class="tile wide">${this.tileHead(body, name)}${lines.map(textLine)}</div>`;
  }
  largeMoon(words) {
    const sky = this.sky;
    const face = sky.face(this.now);
    const up = sky.isUp("moon", this.now);
    const name = words.phase(sky.phase(this.now));
    const lit = words.lit(face.lit);
    return b2`<div class="tile large">
            ${moonPicture(72, face, "large-moon")}
            <div class="about">
                <div class="name" title=${name}>${name}</div>
                ${textLine(up ? `${lit}, ${words.at(sky.seen("moon", this.now))}` : lit)}${textLine(words.turn("moon", !up))}
            </div>
        </div>`;
  }
  /** Whether the home is south of the equator. */
  get south() {
    return this.sky.place.latitude < 0;
  }
  phases(words) {
    return b2`<div class="phases">
            ${this.sky.phases(this.now).map(({ quarter, time }) => {
      const name = words.phase(PHASES[quarter * 2]);
      return b2`<div title=${name}>
                    ${moonPicture(26, phaseFace(quarter, this.south), `phase-${quarter}`)}
                    <span aria-label="${name} ${this.viewer.day(time)}">${this.viewer.day(time)}</span>
                </div>`;
    })}
        </div>`;
  }
  // ---- The line and the whole card it opens ----
  line(words) {
    const sky = this.sky;
    const phase = sky.phase(this.now);
    const alone = this.subject() === "moon";
    const event = alone ? words.phase(phase) : words.event("sun");
    const tight = !alone && this.width > 0 && this.width < TIGHT_LINE_PX;
    const main = tight ? words.turn("sun", !sky.isUp("sun", this.now)) : event;
    const moonUp = sky.isUp("moon", this.now);
    const rest = alone ? [{ long: words.turn("moon", !moonUp) }] : has(this.config, "moon") ? [{ icon: phaseIcon(phase, this.south), title: words.phase(phase) }, { long: words.phase(phase) }] : [{ long: words.dayLength(sky.zone.day(this.now)) }];
    return b2`<button class="cover" aria-haspopup="dialog" aria-label=${event} title=${event} @click=${this.openWhole}></button>
            ${this.disc()}
            <span class="look-line-main">${main}</span>
            ${lineRest(rest, this.fit)}
            <dialog class="look-dialog" @pointerdown=${closeBeside} @click=${closeBeside} @close=${this.dialogClosed}></dialog>`;
  }
  stopFollowing() {
    window.removeEventListener("resize", this.place);
    window.removeEventListener("scroll", this.place, true);
  }
  static get styles() {
    return [lookHeader, lookPills, lookPlot, lookTip, lookMessage, lookLine, lookDialog, styles];
  }
};
__decorateClass([
  n4({ attribute: false })
], SunAndMoonCard.prototype, "hass", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "config", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "yearly", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "pointed", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "width", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "narrow", 2);
__decorateClass([
  r5()
], SunAndMoonCard.prototype, "fit", 2);
SunAndMoonCard = __decorateClass([
  t3("sun-and-moon-card")
], SunAndMoonCard);
var textLine = (text) => b2`<p title=${text}>${text}</p>`;
export {
  SunAndMoonCard
};
