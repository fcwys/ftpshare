import { J as jt } from "./index-DzjIbObQ.js";
import { P as Wt } from "./panzoom.es-tO8-hC_9.js";
import { c as $t, ab as Qt, a as Zt, B as Kt, ac as Jt, u as er, b as tr, E as rr, C as nr, J as ur } from "./file-viewer-word-D95NKsky.js";
var ir = Object.create, Rt = Object.defineProperty, ar = Object.getOwnPropertyDescriptor, or = Object.getOwnPropertyNames, sr = Object.getPrototypeOf, lr = Object.prototype.hasOwnProperty, st = (r, o) => () => {
  try {
    return o || r((o = { exports: {} }).exports, o), o.exports;
  } catch (a) {
    throw o = 0, a;
  }
}, cr = (r, o, a, d) => {
  if (o && typeof o == "object" || typeof o == "function") for (let l of or(o)) !lr.call(r, l) && l !== a && Rt(r, l, { get: () => o[l], enumerable: !(d = ar(o, l)) || d.enumerable });
  return r;
}, dr = (r, o, a) => (a = r != null ? ir(sr(r)) : {}, cr(Rt(a, "default", { value: r, enumerable: !0 }), r)), Et = st((r) => {
  "use strict";
  function o(F, _, K) {
    if (K === void 0 && (K = Array.prototype), F && typeof K.find == "function") return K.find.call(F, _);
    for (var W = 0; W < F.length; W++) if (d(F, W)) {
      var le = F[W];
      if (_.call(void 0, le, W, F)) return le;
    }
  }
  function a(F, _) {
    return _ === void 0 && (_ = Object), _ && typeof _.getOwnPropertyDescriptors == "function" && (F = _.create(null, _.getOwnPropertyDescriptors(F))), _ && typeof _.freeze == "function" ? _.freeze(F) : F;
  }
  function d(F, _) {
    return Object.prototype.hasOwnProperty.call(F, _);
  }
  function l(F, _) {
    if (F === null || typeof F != "object") throw new TypeError("target is not an object");
    for (var K in _) d(_, K) && (F[K] = _[K]);
    return F;
  }
  var h = a({ allowfullscreen: !0, async: !0, autofocus: !0, autoplay: !0, checked: !0, controls: !0, default: !0, defer: !0, disabled: !0, formnovalidate: !0, hidden: !0, ismap: !0, itemscope: !0, loop: !0, multiple: !0, muted: !0, nomodule: !0, novalidate: !0, open: !0, playsinline: !0, readonly: !0, required: !0, reversed: !0, selected: !0 });
  function i(F) {
    return d(h, F.toLowerCase());
  }
  var b = a({ area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function I(F) {
    return d(b, F.toLowerCase());
  }
  var H = a({ script: !1, style: !1, textarea: !0, title: !0 });
  function X(F) {
    var _ = F.toLowerCase();
    return d(H, _) && !H[_];
  }
  function B(F) {
    var _ = F.toLowerCase();
    return d(H, _) && H[_];
  }
  function c(F) {
    return F === M.HTML;
  }
  function E(F) {
    return c(F) || F === M.XML_XHTML_APPLICATION;
  }
  var M = a({ HTML: "text/html", XML_APPLICATION: "application/xml", XML_TEXT: "text/xml", XML_XHTML_APPLICATION: "application/xhtml+xml", XML_SVG_IMAGE: "image/svg+xml" }), Y = Object.keys(M).map(function(F) {
    return M[F];
  });
  function j(F) {
    return Y.indexOf(F) > -1;
  }
  var z = a({ HTML: "http://www.w3.org/1999/xhtml", SVG: "http://www.w3.org/2000/svg", XML: "http://www.w3.org/XML/1998/namespace", XMLNS: "http://www.w3.org/2000/xmlns/" });
  r.assign = l, r.find = o, r.freeze = a, r.HTML_BOOLEAN_ATTRIBUTES = h, r.HTML_RAW_TEXT_ELEMENTS = H, r.HTML_VOID_ELEMENTS = b, r.hasDefaultHTMLNamespace = E, r.hasOwn = d, r.isHTMLBooleanAttribute = i, r.isHTMLRawTextElement = X, r.isHTMLEscapableRawTextElement = B, r.isHTMLMimeType = c, r.isHTMLVoidElement = I, r.isValidMimeType = j, r.MIME_TYPE = M, r.NAMESPACE = z;
}), St = st((r) => {
  "use strict";
  var o = Et();
  function a(E, M) {
    E.prototype = Object.create(Error.prototype, { constructor: { value: E }, name: { value: E.name, enumerable: !0, writable: M } });
  }
  var d = o.freeze({ Error: "Error", IndexSizeError: "IndexSizeError", DomstringSizeError: "DomstringSizeError", HierarchyRequestError: "HierarchyRequestError", WrongDocumentError: "WrongDocumentError", InvalidCharacterError: "InvalidCharacterError", NoDataAllowedError: "NoDataAllowedError", NoModificationAllowedError: "NoModificationAllowedError", NotFoundError: "NotFoundError", NotSupportedError: "NotSupportedError", InUseAttributeError: "InUseAttributeError", InvalidStateError: "InvalidStateError", SyntaxError: "SyntaxError", InvalidModificationError: "InvalidModificationError", NamespaceError: "NamespaceError", InvalidAccessError: "InvalidAccessError", ValidationError: "ValidationError", TypeMismatchError: "TypeMismatchError", SecurityError: "SecurityError", NetworkError: "NetworkError", AbortError: "AbortError", URLMismatchError: "URLMismatchError", QuotaExceededError: "QuotaExceededError", TimeoutError: "TimeoutError", InvalidNodeTypeError: "InvalidNodeTypeError", DataCloneError: "DataCloneError", EncodingError: "EncodingError", NotReadableError: "NotReadableError", UnknownError: "UnknownError", ConstraintError: "ConstraintError", DataError: "DataError", TransactionInactiveError: "TransactionInactiveError", ReadOnlyError: "ReadOnlyError", VersionError: "VersionError", OperationError: "OperationError", NotAllowedError: "NotAllowedError", OptOutError: "OptOutError" }), l = Object.keys(d);
  function h(E) {
    return typeof E == "number" && E >= 1 && E <= 25;
  }
  function i(E) {
    return typeof E == "string" && E.substring(E.length - d.Error.length) === d.Error;
  }
  function b(E, M) {
    h(E) ? (this.name = l[E], this.message = M || "") : (this.message = E, this.name = i(M) ? M : d.Error), Error.captureStackTrace && Error.captureStackTrace(this, b);
  }
  a(b, !0), Object.defineProperties(b.prototype, { code: { enumerable: !0, get: function() {
    var E = l.indexOf(this.name);
    return h(E) ? E : 0;
  } } });
  var I = { INDEX_SIZE_ERR: 1, DOMSTRING_SIZE_ERR: 2, HIERARCHY_REQUEST_ERR: 3, WRONG_DOCUMENT_ERR: 4, INVALID_CHARACTER_ERR: 5, NO_DATA_ALLOWED_ERR: 6, NO_MODIFICATION_ALLOWED_ERR: 7, NOT_FOUND_ERR: 8, NOT_SUPPORTED_ERR: 9, INUSE_ATTRIBUTE_ERR: 10, INVALID_STATE_ERR: 11, SYNTAX_ERR: 12, INVALID_MODIFICATION_ERR: 13, NAMESPACE_ERR: 14, INVALID_ACCESS_ERR: 15, VALIDATION_ERR: 16, TYPE_MISMATCH_ERR: 17, SECURITY_ERR: 18, NETWORK_ERR: 19, ABORT_ERR: 20, URL_MISMATCH_ERR: 21, QUOTA_EXCEEDED_ERR: 22, TIMEOUT_ERR: 23, INVALID_NODE_TYPE_ERR: 24, DATA_CLONE_ERR: 25 }, H = Object.entries(I);
  for (B = 0; B < H.length; B++) X = H[B][0], b[X] = H[B][1];
  var X, B;
  function c(E, M, Y) {
    this.message = E, this.locator = M, this.cause = Y, Error.captureStackTrace && Error.captureStackTrace(this, c);
  }
  a(c), r.DOMException = b, r.DOMExceptionName = d, r.ExceptionCode = I, r.ParseError = c;
}), kt = st((r) => {
  "use strict";
  function o(G) {
    try {
      typeof G != "function" && (G = RegExp);
      var $ = new G("𝌆", "u").exec("𝌆");
      return !!$ && $[0].length === 2;
    } catch {
    }
    return !1;
  }
  var a = o();
  function d(G) {
    if (G.source[0] !== "[") throw new Error(G + " can not be used with chars");
    return G.source.slice(1, G.source.lastIndexOf("]"));
  }
  function l(G, $) {
    if (G.source[0] !== "[") throw new Error("/" + G.source + "/ can not be used with chars_without");
    if (!$ || typeof $ != "string") throw new Error(JSON.stringify($) + " is not a valid search");
    if (G.source.indexOf($) === -1) throw new Error('"' + $ + '" is not is /' + G.source + "/");
    if ($ === "-" && G.source.indexOf($) !== 1) throw new Error('"' + $ + '" is not at the first postion of /' + G.source + "/");
    return new RegExp(G.source.replace($, ""), a ? "u" : "");
  }
  function h(G) {
    var $ = this;
    return new RegExp(Array.prototype.slice.call(arguments).map(function(ue) {
      var he = typeof ue == "string";
      if (he && $ === void 0 && ue === "|") throw new Error("use regg instead of reg to wrap expressions with `|`!");
      return he ? ue : ue.source;
    }).join(""), a ? "u" : "");
  }
  function i(G) {
    if (arguments.length === 0) throw new Error("no parameters provided");
    return h.apply(i, ["(?:"].concat(Array.prototype.slice.call(arguments), [")"]));
  }
  var b = "�", I = /[-\x09\x0A\x0D\x20-\x2C\x2E-\uD7FF\uE000-\uFFFD]/;
  a && (I = h("[", d(I), "\\u{10000}-\\u{10FFFF}", "]"));
  var H = new RegExp("[^" + d(I) + "]", a ? "u" : ""), X = /[\x20\x09\x0D\x0A]/, B = d(X), c = h(X, "+"), E = h(X, "*"), M = /[:_a-zA-Z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
  a && (M = h("[", d(M), "\\u{10000}-\\u{10FFFF}", "]"));
  var Y = d(M), j = h("[", Y, d(/[-.0-9\xB7]/), d(/[\u0300-\u036F\u203F-\u2040]/), "]"), z = h(M, j, "*"), F = h("^", z, "$"), _ = h(j, "+"), K = h("&", z, ";"), W = i(/&#[0-9]+;|&#x[0-9a-fA-F]+;/), le = i(K, "|", W), g = h("%", z, ";"), C = i(h('"', i(/[^%&"]/, "|", g, "|", le), "*", '"'), "|", h("'", i(/[^%&']/, "|", g, "|", le), "*", "'")), k = i('"', i(/[^<&"]/, "|", le), "*", '"', "|", "'", i(/[^<&']/, "|", le), "*", "'"), Z = l(M, ":"), oe = l(j, ":"), re = h(Z, oe, "*"), De = h("^", re, "$"), ie = h(re, i(":", re), "?"), Ne = h("^", ie, "$"), m = h("(", ie, ")"), A = i(/"[^"]*"|'[^']*'/), T = h(/^<\?/, "(", z, ")", i(c, "(?!", X, ")(", I, "*?)"), "?", /\?>/), N = /[\x20\x0D\x0Aa-zA-Z0-9-'()+,./:=?;!*#@$_%]/, f = i('"', N, '*"', "|", "'", l(N, "'"), "*'"), D = "<!--", v = "-->", V = h(D, i(l(I, "-"), "|", h("-", l(I, "-"))), "*", v), L = "#PCDATA", w = i(h(/\(/, E, L, i(E, /\|/, E, ie), "*", E, /\)\*/), "|", h(/\(/, E, L, E, /\)/)), y = /[?*+]?/, q = h(/\([^>]+\)/, y), U = i("EMPTY", "|", "ANY", "|", w, "|", q), pe = "<!ELEMENT", ve = h(pe, c, i(ie, "|", g), c, i(U, "|", g), E, ">"), Ee = h("NOTATION", c, /\(/, E, z, i(E, /\|/, E, z), "*", E, /\)/), ce = h(/\(/, E, _, i(E, /\|/, E, _), "*", E, /\)/), te = i(Ee, "|", ce), Ke = i(/CDATA|ID|IDREF|IDREFS|ENTITY|ENTITIES|NMTOKEN|NMTOKENS/, "|", te), Ge = i(/#REQUIRED|#IMPLIED/, "|", i(i("#FIXED", c), "?", k)), Se = i(c, z, c, Ke, c, Ge), P = "<!ATTLIST", ke = h(P, c, z, Se, "*", E, ">"), xe = "about:legacy-compat", se = i('"' + xe + '"', "|", "'" + xe + "'"), de = "SYSTEM", Le = "PUBLIC", we = i(i(de, c, A), "|", i(Le, c, f, c, A)), Pe = h("^", i(i(de, c, "(?<SystemLiteralOnly>", A, ")"), "|", i(Le, c, "(?<PubidLiteral>", f, ")", c, "(?<SystemLiteral>", A, ")"))), Ye = h("^", f, "$"), me = h("^", A, "$"), Je = i(c, "NDATA", c, z), ne = i(C, "|", i(we, Je, "?")), fe = "<!ENTITY", it = h(fe, c, z, c, ne, E, ">"), qe = i(C, "|", we), Xe = h(fe, c, "%", c, z, c, qe, E, ">"), Q = i(it, "|", Xe), ge = h(Le, c, f), Me = h("<!NOTATION", c, z, c, i(we, "|", ge), E, ">"), ye = h(E, "=", E), be = /1[.]\d+/, Fe = h(c, "version", ye, i("'", be, "'", "|", '"', be, '"')), Ie = /[A-Za-z][-A-Za-z0-9._]*/, je = i(c, "encoding", ye, i('"', Ie, '"', "|", "'", Ie, "'")), et = i(c, "standalone", ye, i("'", i("yes", "|", "no"), "'", "|", '"', i("yes", "|", "no"), '"')), We = h(/^<\?xml/, Fe, je, "?", et, "?", E, /\?>/), tt = "<!DOCTYPE", lt = "<![CDATA[", rt = "]]>", Oe = /<!\[CDATA\[/, s = /\]\]>/, S = h(I, "*?", s), J = h(Oe, S);
  r.chars = d, r.chars_without = l, r.detectUnicodeSupport = o, r.reg = h, r.regg = i, r.ABOUT_LEGACY_COMPAT = xe, r.ABOUT_LEGACY_COMPAT_SystemLiteral = se, r.AttlistDecl = ke, r.CDATA_START = lt, r.CDATA_END = rt, r.CDSect = J, r.Char = I, r.Comment = V, r.COMMENT_START = D, r.COMMENT_END = v, r.DOCTYPE_DECL_START = tt, r.elementdecl = ve, r.EntityDecl = Q, r.EntityValue = C, r.ExternalID = we, r.ExternalID_match = Pe, r.Name = z, r.Name_exact = F, r.NCName_exact = De, r.NotationDecl = Me, r.Reference = le, r.PEReference = g, r.PI = T, r.PUBLIC = Le, r.PubidLiteral = f, r.PubidLiteral_match = Ye, r.QName = ie, r.QName_exact = Ne, r.QName_group = m, r.S = c, r.SChar_s = B, r.S_OPT = E, r.SYSTEM = de, r.SystemLiteral = A, r.SystemLiteral_match = me, r.InvalidChar = H, r.UNICODE_REPLACEMENT_CHARACTER = b, r.UNICODE_SUPPORT = a, r.XMLDecl = We;
}), Pt = st((r) => {
  "use strict";
  var o = Et(), a = o.find, d = o.hasDefaultHTMLNamespace, l = o.hasOwn, h = o.isHTMLMimeType, i = o.isHTMLRawTextElement, b = o.isHTMLVoidElement, I = o.MIME_TYPE, H = o.NAMESPACE, X = /* @__PURE__ */ Symbol(), B = St(), c = B.DOMException, E = B.DOMExceptionName, M = kt();
  function Y(e) {
    if (e !== X) throw new TypeError("Illegal constructor");
  }
  function j(e) {
    return e !== "";
  }
  function z(e) {
    return e ? e.split(/[\t\n\f\r ]+/).filter(j) : [];
  }
  function F(e, t) {
    return l(e, t) || (e[t] = !0), e;
  }
  function _(e) {
    if (!e) return [];
    var t = z(e);
    return Object.keys(t.reduce(F, {}));
  }
  function K(e) {
    return function(t) {
      return e && e.indexOf(t) !== -1;
    };
  }
  function W(e) {
    if (!M.QName_exact.test(e)) throw new c(c.INVALID_CHARACTER_ERR, 'invalid character in qualified name "' + e + '"');
  }
  function le(e, t) {
    W(t), e = e || null;
    var n = null, u = t;
    if (t.indexOf(":") >= 0) {
      var p = t.split(":");
      n = p[0], u = p[1];
    }
    if (n !== null && e === null) throw new c(c.NAMESPACE_ERR, "prefix is non-null and namespace is null");
    if (n === "xml" && e !== o.NAMESPACE.XML) throw new c(c.NAMESPACE_ERR, 'prefix is "xml" and namespace is not the XML namespace');
    if ((n === "xmlns" || t === "xmlns") && e !== o.NAMESPACE.XMLNS) throw new c(c.NAMESPACE_ERR, 'either qualifiedName or prefix is "xmlns" and namespace is not the XMLNS namespace');
    if (e === o.NAMESPACE.XMLNS && n !== "xmlns" && t !== "xmlns") throw new c(c.NAMESPACE_ERR, 'namespace is the XMLNS namespace and neither qualifiedName nor prefix is "xmlns"');
    return [e, n, u];
  }
  function g(e, t) {
    for (var n in e) l(e, n) && (t[n] = e[n]);
  }
  function C(e, t) {
    var n = e.prototype;
    if (!(n instanceof t)) {
      let u = function() {
      };
      u.prototype = t.prototype, u = new u(), g(n, u), e.prototype = n = u;
    }
    n.constructor != e && (typeof e != "function" && console.error("unknown Class:" + e), n.constructor = e);
  }
  var k = {}, Z = k.ELEMENT_NODE = 1, oe = k.ATTRIBUTE_NODE = 2, re = k.TEXT_NODE = 3, De = k.CDATA_SECTION_NODE = 4, ie = k.ENTITY_REFERENCE_NODE = 5, Ne = k.ENTITY_NODE = 6, m = k.PROCESSING_INSTRUCTION_NODE = 7, A = k.COMMENT_NODE = 8, T = k.DOCUMENT_NODE = 9, N = k.DOCUMENT_TYPE_NODE = 10, f = k.DOCUMENT_FRAGMENT_NODE = 11, D = k.NOTATION_NODE = 12, v = o.freeze({ DOCUMENT_POSITION_DISCONNECTED: 1, DOCUMENT_POSITION_PRECEDING: 2, DOCUMENT_POSITION_FOLLOWING: 4, DOCUMENT_POSITION_CONTAINS: 8, DOCUMENT_POSITION_CONTAINED_BY: 16, DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: 32 });
  function V(e, t) {
    if (t.length < e.length) return V(t, e);
    var n = null;
    for (var u in e) {
      if (e[u] !== t[u]) return n;
      n = e[u];
    }
    return n;
  }
  function L(e) {
    return e.guid || (e.guid = Math.random()), e.guid;
  }
  function w() {
  }
  w.prototype = { length: 0, item: function(e) {
    return e >= 0 && e < this.length ? this[e] : null;
  }, toString: function(e) {
    var t;
    typeof e == "function" ? t = { requireWellFormed: !1, splitCDATASections: !0, nodeFilter: e } : e ? t = { requireWellFormed: !!e.requireWellFormed, splitCDATASections: e.splitCDATASections !== !1, nodeFilter: e.nodeFilter || null } : t = { requireWellFormed: !1, splitCDATASections: !0, nodeFilter: null };
    for (var n = [], u = 0; u < this.length; u++) he(this[u], n, null, t);
    return n.join("");
  }, filter: function(e) {
    return Array.prototype.filter.call(this, e);
  }, indexOf: function(e) {
    return Array.prototype.indexOf.call(this, e);
  } }, w.prototype[Symbol.iterator] = function() {
    var e = this, t = 0;
    return { next: function() {
      return t < e.length ? { value: e[t++], done: !1 } : { done: !0 };
    }, return: function() {
      return { done: !0 };
    } };
  };
  function y(e, t) {
    this._node = e, this._refresh = t, q(this);
  }
  function q(e) {
    var t = e._node._inc || e._node.ownerDocument._inc;
    if (e._inc !== t) {
      var n = e._refresh(e._node);
      if (Ue(e, "length", n.length), !e.$$length || n.length < e.$$length) for (var u = n.length; u in e; u++) l(e, u) && delete e[u];
      g(n, e), e._inc = t;
    }
  }
  y.prototype.item = function(e) {
    return q(this), this[e] || null;
  }, C(y, w);
  function U() {
    this._nsIndex = /* @__PURE__ */ Object.create(null), this._noNsIndex = /* @__PURE__ */ Object.create(null);
  }
  function pe(e, t) {
    for (var n = 0; n < e.length; ) {
      if (e[n] === t) return n;
      n++;
    }
  }
  function ve(e, t, n) {
    if (!t) return e._noNsIndex;
    var u = e._nsIndex[t];
    return !u && n && (u = e._nsIndex[t] = /* @__PURE__ */ Object.create(null)), u;
  }
  function Ee(e, t, n) {
    var u = ve(e, t, !1), p = u && u[n];
    return p || null;
  }
  function ce(e, t) {
    ve(e, t.namespaceURI, !0)[t.localName] = t;
  }
  function te(e, t) {
    var n = ve(e, t.namespaceURI, !1);
    n && delete n[t.localName];
  }
  function Ke(e, t, n, u) {
    if (u ? t[pe(t, u)] = n : (t[t.length] = n, t.length++), ce(t, n), e) {
      n.ownerElement = e;
      var p = e.ownerDocument;
      p && (u && we(p, e, u), Le(p, e, n));
    }
  }
  function Ge(e, t, n) {
    var u = pe(t, n);
    if (u >= 0) {
      for (var p = t.length - 1; u <= p; ) t[u] = t[++u];
      if (t.length = p, te(t, n), e) {
        var x = e.ownerDocument;
        x && we(x, e, n), n.ownerElement = null;
      }
    }
  }
  U.prototype = { length: 0, item: w.prototype.item, getNamedItem: function(e) {
    this._ownerElement && this._ownerElement._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
    for (var t = 0; t < this.length; ) {
      var n = this[t];
      if (n.nodeName === e) return n;
      t++;
    }
    return null;
  }, setNamedItem: function(e) {
    var t = e.ownerElement;
    if (t && t !== this._ownerElement) throw new c(c.INUSE_ATTRIBUTE_ERR);
    var n = Ee(this, e.namespaceURI, e.localName);
    return n === e ? e : (Ke(this._ownerElement, this, e, n), n);
  }, setNamedItemNS: function(e) {
    return this.setNamedItem(e);
  }, removeNamedItem: function(e) {
    var t = this.getNamedItem(e);
    if (!t) throw new c(c.NOT_FOUND_ERR, e);
    return Ge(this._ownerElement, this, t), t;
  }, removeNamedItemNS: function(e, t) {
    var n = this.getNamedItemNS(e, t);
    if (!n) throw new c(c.NOT_FOUND_ERR, e ? e + " : " + t : t);
    return Ge(this._ownerElement, this, n), n;
  }, getNamedItemNS: function(e, t) {
    e || (e = null);
    for (var n = 0; n < this.length; ) {
      var u = this[n];
      if (u.localName === t && u.namespaceURI === e) return u;
      n++;
    }
    return null;
  } }, U.prototype[Symbol.iterator] = function() {
    var e = this, t = 0;
    return { next: function() {
      return t < e.length ? { value: e[t++], done: !1 } : { done: !0 };
    }, return: function() {
      return { done: !0 };
    } };
  };
  function Se() {
  }
  Se.prototype = { hasFeature: function(e, t) {
    return !0;
  }, createDocument: function(e, t, n) {
    var u = I.XML_APPLICATION;
    e === H.HTML ? u = I.XML_XHTML_APPLICATION : e === H.SVG && (u = I.XML_SVG_IMAGE);
    var p = new de(X, { contentType: u });
    if (p.implementation = this, p.childNodes = new w(), p.doctype = n || null, n && p.appendChild(n), t) {
      var x = p.createElementNS(e, t);
      p.appendChild(x);
    }
    return p;
  }, createDocumentType: function(e, t, n, u) {
    W(e);
    var p = new tt(X);
    return p.name = e, p.nodeName = e, p.publicId = t || "", p.systemId = n || "", p.internalSubset = u || "", p.childNodes = new w(), p;
  }, createHTMLDocument: function(e) {
    var t = new de(X, { contentType: I.HTML });
    if (t.implementation = this, t.childNodes = new w(), e !== !1) {
      t.doctype = this.createDocumentType("html"), t.doctype.ownerDocument = t, t.appendChild(t.doctype);
      var n = t.createElement("html");
      t.appendChild(n);
      var u = t.createElement("head");
      if (n.appendChild(u), typeof e == "string") {
        var p = t.createElement("title");
        p.appendChild(t.createTextNode(e)), u.appendChild(p);
      }
      n.appendChild(t.createElement("body"));
    }
    return t;
  } };
  function P(e) {
    Y(e);
  }
  P.prototype = { firstChild: null, lastChild: null, previousSibling: null, nextSibling: null, parentNode: null, get parentElement() {
    return this.parentNode && this.parentNode.nodeType === this.ELEMENT_NODE ? this.parentNode : null;
  }, childNodes: null, ownerDocument: null, nodeValue: null, namespaceURI: null, prefix: null, localName: null, baseURI: "about:blank", get isConnected() {
    var e = this.getRootNode();
    return e && e.nodeType === e.DOCUMENT_NODE;
  }, contains: function(e) {
    if (!e) return !1;
    var t = e;
    do {
      if (this === t) return !0;
      t = t.parentNode;
    } while (t);
    return !1;
  }, getRootNode: function(e) {
    var t = this;
    do {
      if (!t.parentNode) return t;
      t = t.parentNode;
    } while (t);
  }, isEqualNode: function(e) {
    if (!e) return !1;
    for (var t = [{ node: this, other: e }]; t.length > 0; ) {
      var n = t.pop(), u = n.node, p = n.other;
      if (u.nodeType !== p.nodeType) return !1;
      switch (u.nodeType) {
        case u.DOCUMENT_TYPE_NODE:
          if (u.name !== p.name || u.publicId !== p.publicId || u.systemId !== p.systemId) return !1;
          break;
        case u.ELEMENT_NODE:
          if (u.namespaceURI !== p.namespaceURI || u.prefix !== p.prefix || u.localName !== p.localName || u.attributes.length !== p.attributes.length) return !1;
          for (var x = 0; x < u.attributes.length; x++) {
            var R = u.attributes.item(x), ae = p.getAttributeNodeNS(R.namespaceURI, R.localName);
            if (!ae) return !1;
            t.push({ node: R, other: ae });
          }
          break;
        case u.ATTRIBUTE_NODE:
          if (u.namespaceURI !== p.namespaceURI || u.localName !== p.localName || u.value !== p.value) return !1;
          break;
        case u.PROCESSING_INSTRUCTION_NODE:
          if (u.target !== p.target || u.data !== p.data) return !1;
          break;
        case u.TEXT_NODE:
        case u.CDATA_SECTION_NODE:
        case u.COMMENT_NODE:
          if (u.data !== p.data) return !1;
          break;
      }
      if (u.childNodes.length !== p.childNodes.length) return !1;
      for (var x = u.childNodes.length - 1; x >= 0; x--) t.push({ node: u.childNodes[x], other: p.childNodes[x] });
    }
    return !0;
  }, isSameNode: function(e) {
    return this === e;
  }, insertBefore: function(e, t) {
    return ye(this, e, t);
  }, replaceChild: function(e, t) {
    ye(this, e, t, Me), t && this.removeChild(t);
  }, removeChild: function(e) {
    return Ye(this, e);
  }, appendChild: function(e) {
    return this.insertBefore(e, null);
  }, hasChildNodes: function() {
    return this.firstChild != null;
  }, cloneNode: function(e) {
    return Ce(this.ownerDocument || this, this, e);
  }, normalize: function() {
    se(this, null, { enter: function(e) {
      for (var t = e.firstChild; t; ) {
        var n = t.nextSibling;
        if (n !== null && n.nodeType === re && t.nodeType === re) {
          for (var u = [], p = n; p !== null && p.nodeType === re; ) u.push(p.data), p = p.nextSibling;
          for (var x = t.nextSibling; x !== p; ) {
            var R = x.nextSibling;
            x.parentNode = null, x.previousSibling = null, x.nextSibling = null, x = R;
          }
          t.nextSibling = p, p !== null ? p.previousSibling = t : e.lastChild = t, t.appendData(u.join("")), Pe(e.ownerDocument, e), t = p;
        } else t = n;
      }
      return !0;
    } });
  }, isSupported: function(e, t) {
    return this.ownerDocument.implementation.hasFeature(e, t);
  }, lookupPrefix: function(e) {
    for (var t = this; t; ) {
      var n = t._nsMap;
      if (n) {
        for (var u in n) if (l(n, u) && n[u] === e) return u;
      }
      t = t.nodeType == oe ? t.ownerDocument : t.parentNode;
    }
    return null;
  }, lookupNamespaceURI: function(e) {
    for (var t = this; t; ) {
      var n = t._nsMap;
      if (n && l(n, e)) return n[e];
      t = t.nodeType == oe ? t.ownerDocument : t.parentNode;
    }
    return null;
  }, isDefaultNamespace: function(e) {
    var t = this.lookupPrefix(e);
    return t == null;
  }, compareDocumentPosition: function(e) {
    if (this === e) return 0;
    var t = e, n = this, u = null, p = null;
    if (t instanceof Fe && (u = t, t = u.ownerElement), n instanceof Fe && (p = n, n = p.ownerElement, u && t && n === t)) for (var x = 0, R; R = n.attributes[x]; x++) {
      if (R === u) return v.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + v.DOCUMENT_POSITION_PRECEDING;
      if (R === p) return v.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + v.DOCUMENT_POSITION_FOLLOWING;
    }
    if (!t || !n || n.ownerDocument !== t.ownerDocument) return v.DOCUMENT_POSITION_DISCONNECTED + v.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + (L(n.ownerDocument) > L(t.ownerDocument) ? v.DOCUMENT_POSITION_FOLLOWING : v.DOCUMENT_POSITION_PRECEDING);
    if (p && t === n) return v.DOCUMENT_POSITION_CONTAINS + v.DOCUMENT_POSITION_PRECEDING;
    if (u && t === n) return v.DOCUMENT_POSITION_CONTAINED_BY + v.DOCUMENT_POSITION_FOLLOWING;
    for (var ae = [], Te = t.parentNode; Te; ) {
      if (!p && Te === n) return v.DOCUMENT_POSITION_CONTAINED_BY + v.DOCUMENT_POSITION_FOLLOWING;
      ae.push(Te), Te = Te.parentNode;
    }
    ae.reverse();
    for (var O = [], _e = n.parentNode; _e; ) {
      if (!u && _e === t) return v.DOCUMENT_POSITION_CONTAINS + v.DOCUMENT_POSITION_PRECEDING;
      O.push(_e), _e = _e.parentNode;
    }
    O.reverse();
    var He = V(ae, O);
    for (var $e in He.childNodes) {
      var ze = He.childNodes[$e];
      if (ze === n) return v.DOCUMENT_POSITION_FOLLOWING;
      if (ze === t) return v.DOCUMENT_POSITION_PRECEDING;
      if (O.indexOf(ze) >= 0) return v.DOCUMENT_POSITION_FOLLOWING;
      if (ae.indexOf(ze) >= 0) return v.DOCUMENT_POSITION_PRECEDING;
    }
    return 0;
  } };
  function ke(e) {
    return e == "<" && "&lt;" || e == ">" && "&gt;" || e == "&" && "&amp;" || e == '"' && "&quot;" || "&#" + e.charCodeAt() + ";";
  }
  g(k, P), g(k, P.prototype), g(v, P), g(v, P.prototype);
  function xe(e, t) {
    se(e, null, { enter: function(n) {
      return t(n) ? se.STOP : !0;
    } });
  }
  function se(e, t, n) {
    for (var u = [{ node: e, context: t, phase: se.ENTER }]; u.length > 0; ) {
      var p = u.pop();
      if (p.phase === se.ENTER) {
        var x = n.enter(p.node, p.context);
        if (x === se.STOP) return se.STOP;
        if (u.push({ node: p.node, context: x, phase: se.EXIT }), x == null) continue;
        for (var R = p.node.lastChild; R; ) u.push({ node: R, context: x, phase: se.ENTER }), R = R.previousSibling;
      } else n.exit && n.exit(p.node, p.context);
    }
  }
  se.STOP = /* @__PURE__ */ Symbol("walkDOM.STOP"), se.ENTER = 0, se.EXIT = 1;
  function de(e, t) {
    Y(e);
    var n = t || {};
    this.ownerDocument = this, this.contentType = n.contentType || I.XML_APPLICATION, this.type = h(this.contentType) ? "html" : "xml";
  }
  function Le(e, t, n) {
    e && e._inc++;
    var u = n.namespaceURI;
    u === H.XMLNS && (t._nsMap[n.prefix ? n.localName : ""] = n.value);
  }
  function we(e, t, n, u) {
    e && e._inc++;
    var p = n.namespaceURI;
    p === H.XMLNS && delete t._nsMap[n.prefix ? n.localName : ""];
  }
  function Pe(e, t, n) {
    if (e && e._inc) {
      e._inc++;
      var u = t.childNodes;
      if (n && !n.nextSibling) u[u.length++] = n;
      else {
        for (var p = t.firstChild, x = 0; p; ) u[x++] = p, p = p.nextSibling;
        u.length = x, delete u[u.length];
      }
    }
  }
  function Ye(e, t) {
    if (e !== t.parentNode) throw new c(c.NOT_FOUND_ERR, "child's parent is not parent");
    var n = t.previousSibling, u = t.nextSibling;
    return n ? n.nextSibling = u : e.firstChild = u, u ? u.previousSibling = n : e.lastChild = n, Pe(e.ownerDocument, e), t.parentNode = null, t.previousSibling = null, t.nextSibling = null, t;
  }
  function me(e) {
    return e && (e.nodeType === P.DOCUMENT_NODE || e.nodeType === P.DOCUMENT_FRAGMENT_NODE || e.nodeType === P.ELEMENT_NODE);
  }
  function Je(e) {
    return e && (e.nodeType === P.CDATA_SECTION_NODE || e.nodeType === P.COMMENT_NODE || e.nodeType === P.DOCUMENT_FRAGMENT_NODE || e.nodeType === P.DOCUMENT_TYPE_NODE || e.nodeType === P.ELEMENT_NODE || e.nodeType === P.PROCESSING_INSTRUCTION_NODE || e.nodeType === P.TEXT_NODE);
  }
  function ne(e) {
    return e && e.nodeType === P.DOCUMENT_TYPE_NODE;
  }
  function fe(e) {
    return e && e.nodeType === P.ELEMENT_NODE;
  }
  function it(e) {
    return e && e.nodeType === P.TEXT_NODE;
  }
  function qe(e, t) {
    var n = e.childNodes || [];
    if (a(n, fe) || ne(t)) return !1;
    var u = a(n, ne);
    return !(t && u && n.indexOf(u) > n.indexOf(t));
  }
  function Xe(e, t) {
    var n = e.childNodes || [];
    function u(x) {
      return fe(x) && x !== t;
    }
    if (a(n, u)) return !1;
    var p = a(n, ne);
    return !(t && p && n.indexOf(p) > n.indexOf(t));
  }
  function Q(e, t, n) {
    if (!me(e)) throw new c(c.HIERARCHY_REQUEST_ERR, "Unexpected parent node type " + e.nodeType);
    if (n && n.parentNode !== e) throw new c(c.NOT_FOUND_ERR, "child not in parent");
    if (!Je(t) || ne(t) && e.nodeType !== P.DOCUMENT_NODE) throw new c(c.HIERARCHY_REQUEST_ERR, "Unexpected node type " + t.nodeType + " for parent node type " + e.nodeType);
  }
  function ge(e, t, n) {
    var u = e.childNodes || [], p = t.childNodes || [];
    if (t.nodeType === P.DOCUMENT_FRAGMENT_NODE) {
      var x = p.filter(fe);
      if (x.length > 1 || a(p, it)) throw new c(c.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
      if (x.length === 1 && !qe(e, n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
    }
    if (fe(t) && !qe(e, n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
    if (ne(t)) {
      if (a(u, ne)) throw new c(c.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
      var R = a(u, fe);
      if (n && u.indexOf(R) < u.indexOf(n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
      if (!n && R) throw new c(c.HIERARCHY_REQUEST_ERR, "Doctype can not be appended since element is present");
    }
  }
  function Me(e, t, n) {
    var u = e.childNodes || [], p = t.childNodes || [];
    if (t.nodeType === P.DOCUMENT_FRAGMENT_NODE) {
      var x = p.filter(fe);
      if (x.length > 1 || a(p, it)) throw new c(c.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
      if (x.length === 1 && !Xe(e, n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
    }
    if (fe(t) && !Xe(e, n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
    if (ne(t)) {
      if (a(u, function(ae) {
        return ne(ae) && ae !== n;
      })) throw new c(c.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
      var R = a(u, fe);
      if (n && u.indexOf(R) < u.indexOf(n)) throw new c(c.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
    }
  }
  function ye(e, t, n, u) {
    Q(e, t, n), e.nodeType === P.DOCUMENT_NODE && (u || ge)(e, t, n);
    var p = t.parentNode;
    if (p && p.removeChild(t), t.nodeType === f) {
      var x = t.firstChild;
      if (x == null) return t;
      var R = t.lastChild;
    } else x = R = t;
    var ae = n ? n.previousSibling : e.lastChild;
    x.previousSibling = ae, R.nextSibling = n, ae ? ae.nextSibling = x : e.firstChild = x, n == null ? e.lastChild = R : n.previousSibling = R;
    do
      x.parentNode = e;
    while (x !== R && (x = x.nextSibling));
    return Pe(e.ownerDocument || e, e, t), t.nodeType == f && (t.firstChild = t.lastChild = null), t;
  }
  de.prototype = { implementation: null, nodeName: "#document", nodeType: T, doctype: null, documentElement: null, _inc: 1, insertBefore: function(e, t) {
    if (e.nodeType === f) {
      for (var n = e.firstChild; n; ) {
        var u = n.nextSibling;
        this.insertBefore(n, t), n = u;
      }
      return e;
    }
    return ye(this, e, t), e.ownerDocument = this, this.documentElement === null && e.nodeType === Z && (this.documentElement = e), e;
  }, removeChild: function(e) {
    var t = Ye(this, e);
    return t === this.documentElement && (this.documentElement = null), t;
  }, replaceChild: function(e, t) {
    ye(this, e, t, Me), e.ownerDocument = this, t && this.removeChild(t), fe(e) && (this.documentElement = e);
  }, importNode: function(e, t) {
    return Re(this, e, t);
  }, getElementById: function(e) {
    var t = null;
    return xe(this.documentElement, function(n) {
      if (n.nodeType == Z && n.getAttribute("id") == e) return t = n, !0;
    }), t;
  }, createElement: function(e) {
    var t = new be(X);
    t.ownerDocument = this, this.type === "html" && (e = e.toLowerCase()), d(this.contentType) && (t.namespaceURI = H.HTML), t.nodeName = e, t.tagName = e, t.localName = e, t.childNodes = new w();
    var n = t.attributes = new U();
    return n._ownerElement = t, t;
  }, createDocumentFragment: function() {
    var e = new s(X);
    return e.ownerDocument = this, e.childNodes = new w(), e;
  }, createTextNode: function(e) {
    var t = new je(X);
    return t.ownerDocument = this, t.childNodes = new w(), t.appendData(e), t;
  }, createComment: function(e) {
    var t = new et(X);
    return t.ownerDocument = this, t.childNodes = new w(), t.appendData(e), t;
  }, createCDATASection: function(e) {
    if (e.indexOf("]]>") !== -1) throw new c(c.INVALID_CHARACTER_ERR, 'data contains "]]>"');
    var t = new We(X);
    return t.ownerDocument = this, t.childNodes = new w(), t.appendData(e), t;
  }, createProcessingInstruction: function(e, t) {
    var n = new S(X);
    return n.ownerDocument = this, n.childNodes = new w(), n.nodeName = n.target = e, n.nodeValue = n.data = t, n;
  }, createAttribute: function(e) {
    if (!M.QName_exact.test(e)) throw new c(c.INVALID_CHARACTER_ERR, 'invalid character in name "' + e + '"');
    return this.type === "html" && (e = e.toLowerCase()), this._createAttribute(e);
  }, _createAttribute: function(e) {
    var t = new Fe(X);
    return t.ownerDocument = this, t.childNodes = new w(), t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
  }, createEntityReference: function(e) {
    if (!M.Name_exact.test(e)) throw new c(c.INVALID_CHARACTER_ERR, 'not a valid xml name "' + e + '"');
    if (this.type === "html") throw new c("document is an html document", E.NotSupportedError);
    var t = new Oe(X);
    return t.ownerDocument = this, t.childNodes = new w(), t.nodeName = e, t;
  }, createElementNS: function(e, t) {
    var n = le(e, t), u = new be(X), p = u.attributes = new U();
    return u.childNodes = new w(), u.ownerDocument = this, u.nodeName = t, u.tagName = t, u.namespaceURI = n[0], u.prefix = n[1], u.localName = n[2], p._ownerElement = u, u;
  }, createAttributeNS: function(e, t) {
    var n = le(e, t), u = new Fe(X);
    return u.ownerDocument = this, u.childNodes = new w(), u.nodeName = t, u.name = t, u.specified = !0, u.namespaceURI = n[0], u.prefix = n[1], u.localName = n[2], u;
  } }, C(de, P);
  function be(e) {
    Y(e), this._nsMap = /* @__PURE__ */ Object.create(null);
  }
  be.prototype = { nodeType: Z, attributes: null, getQualifiedName: function() {
    return this.prefix ? this.prefix + ":" + this.localName : this.localName;
  }, _isInHTMLDocumentAndNamespace: function() {
    return this.ownerDocument.type === "html" && this.namespaceURI === H.HTML;
  }, hasAttributes: function() {
    return !!(this.attributes && this.attributes.length);
  }, hasAttribute: function(e) {
    return !!this.getAttributeNode(e);
  }, getAttribute: function(e) {
    var t = this.getAttributeNode(e);
    return t ? t.value : null;
  }, getAttributeNode: function(e) {
    return this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase()), this.attributes.getNamedItem(e);
  }, setAttribute: function(e, t) {
    this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
    var n = this.getAttributeNode(e);
    n ? n.value = n.nodeValue = "" + t : (n = this.ownerDocument._createAttribute(e), n.value = n.nodeValue = "" + t, this.setAttributeNode(n));
  }, removeAttribute: function(e) {
    var t = this.getAttributeNode(e);
    t && this.removeAttributeNode(t);
  }, setAttributeNode: function(e) {
    return this.attributes.setNamedItem(e);
  }, setAttributeNodeNS: function(e) {
    return this.attributes.setNamedItemNS(e);
  }, removeAttributeNode: function(e) {
    return this.attributes.removeNamedItem(e.nodeName);
  }, removeAttributeNS: function(e, t) {
    var n = this.getAttributeNodeNS(e, t);
    n && this.removeAttributeNode(n);
  }, hasAttributeNS: function(e, t) {
    return this.getAttributeNodeNS(e, t) != null;
  }, getAttributeNS: function(e, t) {
    var n = this.getAttributeNodeNS(e, t);
    return n ? n.value : null;
  }, setAttributeNS: function(e, t, n) {
    var u = le(e, t), p = u[2], x = this.getAttributeNodeNS(e, p);
    x ? x.value = x.nodeValue = "" + n : (x = this.ownerDocument.createAttributeNS(e, t), x.value = x.nodeValue = "" + n, this.setAttributeNode(x));
  }, getAttributeNodeNS: function(e, t) {
    return this.attributes.getNamedItemNS(e, t);
  }, getElementsByClassName: function(e) {
    var t = _(e);
    return new y(this, function(n) {
      var u = [];
      return t.length > 0 && xe(n, function(p) {
        if (p !== n && p.nodeType === Z) {
          var x = p.getAttribute("class");
          if (x) {
            var R = e === x;
            if (!R) {
              var ae = _(x);
              R = t.every(K(ae));
            }
            R && u.push(p);
          }
        }
      }), u;
    });
  }, getElementsByTagName: function(e) {
    var t = (this.nodeType === T ? this : this.ownerDocument).type === "html", n = e.toLowerCase();
    return new y(this, function(u) {
      var p = [];
      return xe(u, function(x) {
        if (!(x === u || x.nodeType !== Z)) if (e === "*") p.push(x);
        else {
          var R = x.getQualifiedName(), ae = t && x.namespaceURI === H.HTML ? n : e;
          R === ae && p.push(x);
        }
      }), p;
    });
  }, getElementsByTagNameNS: function(e, t) {
    return new y(this, function(n) {
      var u = [];
      return xe(n, function(p) {
        p !== n && p.nodeType === Z && (e === "*" || p.namespaceURI === e) && (t === "*" || p.localName == t) && u.push(p);
      }), u;
    });
  } }, de.prototype.getElementsByClassName = be.prototype.getElementsByClassName, de.prototype.getElementsByTagName = be.prototype.getElementsByTagName, de.prototype.getElementsByTagNameNS = be.prototype.getElementsByTagNameNS, C(be, P);
  function Fe(e) {
    Y(e), this.namespaceURI = null, this.prefix = null, this.ownerElement = null;
  }
  Fe.prototype.nodeType = oe, C(Fe, P);
  function Ie(e) {
    Y(e);
  }
  Ie.prototype = { data: "", substringData: function(e, t) {
    return this.data.substring(e, e + t);
  }, appendData: function(e) {
    e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
  }, insertData: function(e, t) {
    this.replaceData(e, 0, t);
  }, deleteData: function(e, t) {
    this.replaceData(e, t, "");
  }, replaceData: function(e, t, n) {
    var u = this.data.substring(0, e), p = this.data.substring(e + t);
    n = u + n + p, this.nodeValue = this.data = n, this.length = n.length;
  } }, C(Ie, P);
  function je(e) {
    Y(e);
  }
  je.prototype = { nodeName: "#text", nodeType: re, splitText: function(e) {
    var t = this.data, n = t.substring(e);
    t = t.substring(0, e), this.data = this.nodeValue = t, this.length = t.length;
    var u = this.ownerDocument.createTextNode(n);
    return this.parentNode && this.parentNode.insertBefore(u, this.nextSibling), u;
  } }, C(je, Ie);
  function et(e) {
    Y(e);
  }
  et.prototype = { nodeName: "#comment", nodeType: A }, C(et, Ie);
  function We(e) {
    Y(e);
  }
  We.prototype = { nodeName: "#cdata-section", nodeType: De }, C(We, je);
  function tt(e) {
    Y(e);
  }
  tt.prototype.nodeType = N, C(tt, P);
  function lt(e) {
    Y(e);
  }
  lt.prototype.nodeType = D, C(lt, P);
  function rt(e) {
    Y(e);
  }
  rt.prototype.nodeType = Ne, C(rt, P);
  function Oe(e) {
    Y(e);
  }
  Oe.prototype.nodeType = ie, C(Oe, P);
  function s(e) {
    Y(e);
  }
  s.prototype.nodeName = "#document-fragment", s.prototype.nodeType = f, C(s, P);
  function S(e) {
    Y(e);
  }
  S.prototype.nodeType = m, C(S, Ie);
  function J() {
  }
  J.prototype.serializeToString = function(e, t) {
    return G.call(e, t);
  }, P.prototype.toString = G;
  function G(e) {
    var t;
    typeof e == "function" ? t = { requireWellFormed: !1, splitCDATASections: !0, nodeFilter: e } : e != null ? t = { requireWellFormed: !!e.requireWellFormed, splitCDATASections: e.splitCDATASections !== !1, nodeFilter: e.nodeFilter || null } : t = { requireWellFormed: !1, splitCDATASections: !0, nodeFilter: null };
    var n = [], u = this.nodeType === T && this.documentElement || this, p = u.prefix, x = u.namespaceURI;
    if (x && p == null) {
      var p = u.lookupPrefix(x);
      if (p == null) var R = [{ namespace: x, prefix: null }];
    }
    return he(this, n, R, t), n.join("");
  }
  function $(e, t, n) {
    var u = e.prefix || "", p = e.namespaceURI;
    if (!p || u === "xml" && p === H.XML || p === H.XMLNS) return !1;
    for (var x = n.length; x--; ) {
      var R = n[x];
      if (R.prefix === u) return R.namespace !== p;
    }
    return !0;
  }
  function ue(e, t, n, u) {
    if (u && !M.QName_exact.test(t)) throw new c('The attribute name "' + t + '" is not a valid XML QName', E.InvalidStateError);
    e.push(" ", t, '="', n.replace(/[<>&"\t\n\r]/g, ke), '"');
  }
  function he(e, t, n, u) {
    n || (n = []);
    var p = u.nodeFilter, x = u.requireWellFormed, R = u.splitCDATASections, ae = e.nodeType === T ? e : e.ownerDocument, Te = ae.type === "html";
    se(e, { ns: n }, { enter: function(O, _e) {
      var He = _e.ns;
      if (p) if (O = p(O), O) {
        if (typeof O == "string") return t.push(O), null;
      } else return null;
      switch (O.nodeType) {
        case Z:
          var $e = O.attributes, ze = $e.length, xt = O.tagName, ct = xt;
          if (!Te && !O.prefix && O.namespaceURI) {
            for (var wt, yt = 0; yt < $e.length; yt++) if ($e.item(yt).name === "xmlns") {
              wt = $e.item(yt).value;
              break;
            }
            if (!wt) for (var dt = He.length - 1; dt >= 0; dt--) {
              var pt = He[dt];
              if (pt.prefix === "" && pt.namespace === O.namespaceURI) {
                wt = pt.namespace;
                break;
              }
            }
            if (wt !== O.namespaceURI) for (var dt = He.length - 1; dt >= 0; dt--) {
              var pt = He[dt];
              if (pt.namespace === O.namespaceURI) {
                pt.prefix && (ct = pt.prefix + ":" + xt);
                break;
              }
            }
          }
          if (x && !M.QName_exact.test(ct)) throw new c('The element name "' + ct + '" is not a valid XML QName', E.InvalidStateError);
          t.push("<", ct);
          for (var at = He.slice(), mt = 0; mt < ze; mt++) {
            var Ve = $e.item(mt);
            Ve.prefix == "xmlns" ? at.push({ prefix: Ve.localName, namespace: Ve.value }) : Ve.nodeName == "xmlns" && at.push({ prefix: "", namespace: Ve.value });
          }
          for (var mt = 0; mt < ze; mt++) {
            var Ve = $e.item(mt);
            if ($(Ve, Te, at)) {
              var It = Ve.prefix || "", bt = Ve.namespaceURI;
              ue(t, It ? "xmlns:" + It : "xmlns", bt, x), at.push({ prefix: It, namespace: bt });
            }
            var At = p ? p(Ve) : Ve;
            At && (typeof At == "string" ? t.push(At) : ue(t, At.name, At.value, x));
          }
          if (xt === ct && $(O, Te, at)) {
            var Bt = O.prefix || "", bt = O.namespaceURI;
            ue(t, Bt ? "xmlns:" + Bt : "xmlns", bt, x), at.push({ prefix: Bt, namespace: bt });
          }
          var _t = !O.firstChild;
          if (_t && (Te || O.namespaceURI === H.HTML) && (_t = b(xt)), _t) return t.push("/>"), null;
          if (t.push(">"), Te && i(xt)) {
            for (var ht = O.firstChild; ht; ) ht.data ? t.push(ht.data) : he(ht, t, at.slice(), u), ht = ht.nextSibling;
            return t.push("</", ct, ">"), null;
          }
          return { ns: at, tag: ct };
        case T:
        case f:
          if (x && O.nodeType === T && O.documentElement == null) throw new c("The Document has no documentElement", E.InvalidStateError);
          return { ns: He };
        case oe:
          return ue(t, O.name, O.value, x), null;
        case re:
          if (x && M.InvalidChar.test(O.data)) throw new c("The Text node data contains characters outside the XML Char production", E.InvalidStateError);
          return t.push(O.data.replace(/[<&>]/g, ke)), null;
        case De:
          if (x && O.data.indexOf("]]>") !== -1) throw new c('The CDATASection data contains "]]>"', E.InvalidStateError);
          return R ? t.push(M.CDATA_START, O.data.replace(/]]>/g, "]]]]><![CDATA[>"), M.CDATA_END) : t.push(M.CDATA_START, O.data, M.CDATA_END), null;
        case A:
          if (x) {
            if (M.InvalidChar.test(O.data)) throw new c("The comment node data contains characters outside the XML Char production", E.InvalidStateError);
            if (O.data.indexOf("--") !== -1 || O.data[O.data.length - 1] === "-") throw new c('The comment node data contains "--" or ends with "-"', E.InvalidStateError);
          }
          return t.push(M.COMMENT_START, O.data, M.COMMENT_END), null;
        case N:
          var Nt = O.publicId, nt = O.systemId;
          if (x) {
            if (!M.Name_exact.test(O.name)) throw new c('The doctype name "' + O.name + '" is not a valid XML Name', E.InvalidStateError);
            if (Nt && !M.PubidLiteral_match.test(Nt)) throw new c("DocumentType publicId is not a valid PubidLiteral", E.InvalidStateError);
            if (nt && nt !== "." && !M.SystemLiteral_match.test(nt)) throw new c("DocumentType systemId is not a valid SystemLiteral", E.InvalidStateError);
            if (O.internalSubset && O.internalSubset.indexOf("]>") !== -1) throw new c('DocumentType internalSubset contains "]>"', E.InvalidStateError);
          }
          return t.push(M.DOCTYPE_DECL_START, " ", O.name), Nt ? (t.push(" ", M.PUBLIC, " ", Nt), nt && nt !== "." && t.push(" ", nt)) : nt && nt !== "." && t.push(" ", M.SYSTEM, " ", nt), O.internalSubset && t.push(" [", O.internalSubset, "]"), t.push(">"), null;
        case m:
          if (x) {
            if (!M.NCName_exact.test(O.target) || O.target.toLowerCase() === "xml") throw new c('The processing instruction target "' + O.target + '" is not a valid XML NCName or is reserved', E.InvalidStateError);
            if (M.InvalidChar.test(O.data)) throw new c("The ProcessingInstruction data contains characters outside the XML Char production", E.InvalidStateError);
            if (O.data.indexOf("?>") !== -1) throw new c('The ProcessingInstruction data contains "?>"', E.InvalidStateError);
          }
          return t.push("<?", O.target, " ", O.data, "?>"), null;
        case ie:
          if (x && !M.Name_exact.test(O.nodeName)) throw new c('The entity reference name "' + O.nodeName + '" is not a valid XML Name', E.InvalidStateError);
          return t.push("&", O.nodeName, ";"), null;
        default:
          return t.push("??", O.nodeName), null;
      }
    }, exit: function(O, _e) {
      _e && _e.tag && t.push("</", _e.tag, ">");
    } });
  }
  function Re(e, t, n) {
    var u;
    return se(t, null, { enter: function(p, x) {
      var R = p.cloneNode(!1);
      R.ownerDocument = e, R.parentNode = null, x === null ? u = R : x.appendChild(R);
      var ae = p.nodeType === oe || n;
      return ae ? R : null;
    } }), u;
  }
  function Ce(e, t, n) {
    var u;
    return se(t, null, { enter: function(p, x) {
      var R = new p.constructor(X);
      for (var ae in p) if (l(p, ae)) {
        var Te = p[ae];
        typeof Te != "object" && Te != R[ae] && (R[ae] = Te);
      }
      p.childNodes && (R.childNodes = new w()), R.ownerDocument = e;
      var O = n;
      switch (R.nodeType) {
        case Z:
          var _e = p.attributes, He = R.attributes = new U(), $e = _e.length;
          He._ownerElement = R;
          for (var ze = 0; ze < $e; ze++) R.setAttributeNode(Ce(e, _e.item(ze), !0));
          break;
        case oe:
          O = !0;
      }
      return x !== null ? x.appendChild(R) : u = R, O ? R : null;
    } }), u;
  }
  function Ue(e, t, n) {
    e[t] = n;
  }
  function Be(e) {
    for (var t = [], n = e.firstChild; n; ) n.nodeType === Z && t.push(n), n = n.nextSibling;
    return t;
  }
  try {
    Object.defineProperty && (Object.defineProperty(y.prototype, "length", { get: function() {
      return q(this), this.$$length;
    } }), Object.defineProperty(P.prototype, "textContent", { get: function() {
      if (this.nodeType === Z || this.nodeType === f) {
        var e = [];
        return se(this, null, { enter: function(t) {
          if (t.nodeType === Z || t.nodeType === f) return !0;
          if (t.nodeType === m || t.nodeType === A) return null;
          e.push(t.nodeValue);
        } }), e.join("");
      }
      return this.nodeValue;
    }, set: function(e) {
      switch (this.nodeType) {
        case Z:
        case f:
          for (; this.firstChild; ) this.removeChild(this.firstChild);
          (e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
          break;
        default:
          this.data = e, this.value = e, this.nodeValue = e;
      }
    } }), Object.defineProperty(Ie.prototype, "data", { get: function() {
      return this._data != null ? this._data : "";
    }, set: function(e) {
      this._data = e, this.length = typeof e == "string" ? e.length : 0;
    } }), Object.defineProperty(Ie.prototype, "nodeValue", { get: function() {
      return this.data;
    }, set: function(e) {
      this.data = e;
    }, enumerable: !0, configurable: !0 }), Object.defineProperty(be.prototype, "children", { get: function() {
      return new y(this, Be);
    } }), Object.defineProperty(de.prototype, "children", { get: function() {
      return new y(this, Be);
    } }), Object.defineProperty(s.prototype, "children", { get: function() {
      return new y(this, Be);
    } }), Ue = function(e, t, n) {
      e["$$" + t] = n;
    });
  } catch {
  }
  r._updateLiveList = q, r.Attr = Fe, r.CDATASection = We, r.CharacterData = Ie, r.Comment = et, r.Document = de, r.DocumentFragment = s, r.DocumentType = tt, r.DOMImplementation = Se, r.Element = be, r.Entity = rt, r.EntityReference = Oe, r.LiveNodeList = y, r.NamedNodeMap = U, r.Node = P, r.NodeList = w, r.Notation = lt, r.Text = je, r.ProcessingInstruction = S, r.walkDOM = se, r.XMLSerializer = J;
}), pr = st((r) => {
  "use strict";
  var o = Et().freeze;
  r.XML_ENTITIES = o({ amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' }), r.HTML_ENTITIES = o({ Aacute: "Á", aacute: "á", Abreve: "Ă", abreve: "ă", ac: "∾", acd: "∿", acE: "∾̳", Acirc: "Â", acirc: "â", acute: "´", Acy: "А", acy: "а", AElig: "Æ", aelig: "æ", af: "⁡", Afr: "𝔄", afr: "𝔞", Agrave: "À", agrave: "à", alefsym: "ℵ", aleph: "ℵ", Alpha: "Α", alpha: "α", Amacr: "Ā", amacr: "ā", amalg: "⨿", AMP: "&", amp: "&", And: "⩓", and: "∧", andand: "⩕", andd: "⩜", andslope: "⩘", andv: "⩚", ang: "∠", ange: "⦤", angle: "∠", angmsd: "∡", angmsdaa: "⦨", angmsdab: "⦩", angmsdac: "⦪", angmsdad: "⦫", angmsdae: "⦬", angmsdaf: "⦭", angmsdag: "⦮", angmsdah: "⦯", angrt: "∟", angrtvb: "⊾", angrtvbd: "⦝", angsph: "∢", angst: "Å", angzarr: "⍼", Aogon: "Ą", aogon: "ą", Aopf: "𝔸", aopf: "𝕒", ap: "≈", apacir: "⩯", apE: "⩰", ape: "≊", apid: "≋", apos: "'", ApplyFunction: "⁡", approx: "≈", approxeq: "≊", Aring: "Å", aring: "å", Ascr: "𝒜", ascr: "𝒶", Assign: "≔", ast: "*", asymp: "≈", asympeq: "≍", Atilde: "Ã", atilde: "ã", Auml: "Ä", auml: "ä", awconint: "∳", awint: "⨑", backcong: "≌", backepsilon: "϶", backprime: "‵", backsim: "∽", backsimeq: "⋍", Backslash: "∖", Barv: "⫧", barvee: "⊽", Barwed: "⌆", barwed: "⌅", barwedge: "⌅", bbrk: "⎵", bbrktbrk: "⎶", bcong: "≌", Bcy: "Б", bcy: "б", bdquo: "„", becaus: "∵", Because: "∵", because: "∵", bemptyv: "⦰", bepsi: "϶", bernou: "ℬ", Bernoullis: "ℬ", Beta: "Β", beta: "β", beth: "ℶ", between: "≬", Bfr: "𝔅", bfr: "𝔟", bigcap: "⋂", bigcirc: "◯", bigcup: "⋃", bigodot: "⨀", bigoplus: "⨁", bigotimes: "⨂", bigsqcup: "⨆", bigstar: "★", bigtriangledown: "▽", bigtriangleup: "△", biguplus: "⨄", bigvee: "⋁", bigwedge: "⋀", bkarow: "⤍", blacklozenge: "⧫", blacksquare: "▪", blacktriangle: "▴", blacktriangledown: "▾", blacktriangleleft: "◂", blacktriangleright: "▸", blank: "␣", blk12: "▒", blk14: "░", blk34: "▓", block: "█", bne: "=⃥", bnequiv: "≡⃥", bNot: "⫭", bnot: "⌐", Bopf: "𝔹", bopf: "𝕓", bot: "⊥", bottom: "⊥", bowtie: "⋈", boxbox: "⧉", boxDL: "╗", boxDl: "╖", boxdL: "╕", boxdl: "┐", boxDR: "╔", boxDr: "╓", boxdR: "╒", boxdr: "┌", boxH: "═", boxh: "─", boxHD: "╦", boxHd: "╤", boxhD: "╥", boxhd: "┬", boxHU: "╩", boxHu: "╧", boxhU: "╨", boxhu: "┴", boxminus: "⊟", boxplus: "⊞", boxtimes: "⊠", boxUL: "╝", boxUl: "╜", boxuL: "╛", boxul: "┘", boxUR: "╚", boxUr: "╙", boxuR: "╘", boxur: "└", boxV: "║", boxv: "│", boxVH: "╬", boxVh: "╫", boxvH: "╪", boxvh: "┼", boxVL: "╣", boxVl: "╢", boxvL: "╡", boxvl: "┤", boxVR: "╠", boxVr: "╟", boxvR: "╞", boxvr: "├", bprime: "‵", Breve: "˘", breve: "˘", brvbar: "¦", Bscr: "ℬ", bscr: "𝒷", bsemi: "⁏", bsim: "∽", bsime: "⋍", bsol: "\\", bsolb: "⧅", bsolhsub: "⟈", bull: "•", bullet: "•", bump: "≎", bumpE: "⪮", bumpe: "≏", Bumpeq: "≎", bumpeq: "≏", Cacute: "Ć", cacute: "ć", Cap: "⋒", cap: "∩", capand: "⩄", capbrcup: "⩉", capcap: "⩋", capcup: "⩇", capdot: "⩀", CapitalDifferentialD: "ⅅ", caps: "∩︀", caret: "⁁", caron: "ˇ", Cayleys: "ℭ", ccaps: "⩍", Ccaron: "Č", ccaron: "č", Ccedil: "Ç", ccedil: "ç", Ccirc: "Ĉ", ccirc: "ĉ", Cconint: "∰", ccups: "⩌", ccupssm: "⩐", Cdot: "Ċ", cdot: "ċ", cedil: "¸", Cedilla: "¸", cemptyv: "⦲", cent: "¢", CenterDot: "·", centerdot: "·", Cfr: "ℭ", cfr: "𝔠", CHcy: "Ч", chcy: "ч", check: "✓", checkmark: "✓", Chi: "Χ", chi: "χ", cir: "○", circ: "ˆ", circeq: "≗", circlearrowleft: "↺", circlearrowright: "↻", circledast: "⊛", circledcirc: "⊚", circleddash: "⊝", CircleDot: "⊙", circledR: "®", circledS: "Ⓢ", CircleMinus: "⊖", CirclePlus: "⊕", CircleTimes: "⊗", cirE: "⧃", cire: "≗", cirfnint: "⨐", cirmid: "⫯", cirscir: "⧂", ClockwiseContourIntegral: "∲", CloseCurlyDoubleQuote: "”", CloseCurlyQuote: "’", clubs: "♣", clubsuit: "♣", Colon: "∷", colon: ":", Colone: "⩴", colone: "≔", coloneq: "≔", comma: ",", commat: "@", comp: "∁", compfn: "∘", complement: "∁", complexes: "ℂ", cong: "≅", congdot: "⩭", Congruent: "≡", Conint: "∯", conint: "∮", ContourIntegral: "∮", Copf: "ℂ", copf: "𝕔", coprod: "∐", Coproduct: "∐", COPY: "©", copy: "©", copysr: "℗", CounterClockwiseContourIntegral: "∳", crarr: "↵", Cross: "⨯", cross: "✗", Cscr: "𝒞", cscr: "𝒸", csub: "⫏", csube: "⫑", csup: "⫐", csupe: "⫒", ctdot: "⋯", cudarrl: "⤸", cudarrr: "⤵", cuepr: "⋞", cuesc: "⋟", cularr: "↶", cularrp: "⤽", Cup: "⋓", cup: "∪", cupbrcap: "⩈", CupCap: "≍", cupcap: "⩆", cupcup: "⩊", cupdot: "⊍", cupor: "⩅", cups: "∪︀", curarr: "↷", curarrm: "⤼", curlyeqprec: "⋞", curlyeqsucc: "⋟", curlyvee: "⋎", curlywedge: "⋏", curren: "¤", curvearrowleft: "↶", curvearrowright: "↷", cuvee: "⋎", cuwed: "⋏", cwconint: "∲", cwint: "∱", cylcty: "⌭", Dagger: "‡", dagger: "†", daleth: "ℸ", Darr: "↡", dArr: "⇓", darr: "↓", dash: "‐", Dashv: "⫤", dashv: "⊣", dbkarow: "⤏", dblac: "˝", Dcaron: "Ď", dcaron: "ď", Dcy: "Д", dcy: "д", DD: "ⅅ", dd: "ⅆ", ddagger: "‡", ddarr: "⇊", DDotrahd: "⤑", ddotseq: "⩷", deg: "°", Del: "∇", Delta: "Δ", delta: "δ", demptyv: "⦱", dfisht: "⥿", Dfr: "𝔇", dfr: "𝔡", dHar: "⥥", dharl: "⇃", dharr: "⇂", DiacriticalAcute: "´", DiacriticalDot: "˙", DiacriticalDoubleAcute: "˝", DiacriticalGrave: "`", DiacriticalTilde: "˜", diam: "⋄", Diamond: "⋄", diamond: "⋄", diamondsuit: "♦", diams: "♦", die: "¨", DifferentialD: "ⅆ", digamma: "ϝ", disin: "⋲", div: "÷", divide: "÷", divideontimes: "⋇", divonx: "⋇", DJcy: "Ђ", djcy: "ђ", dlcorn: "⌞", dlcrop: "⌍", dollar: "$", Dopf: "𝔻", dopf: "𝕕", Dot: "¨", dot: "˙", DotDot: "⃜", doteq: "≐", doteqdot: "≑", DotEqual: "≐", dotminus: "∸", dotplus: "∔", dotsquare: "⊡", doublebarwedge: "⌆", DoubleContourIntegral: "∯", DoubleDot: "¨", DoubleDownArrow: "⇓", DoubleLeftArrow: "⇐", DoubleLeftRightArrow: "⇔", DoubleLeftTee: "⫤", DoubleLongLeftArrow: "⟸", DoubleLongLeftRightArrow: "⟺", DoubleLongRightArrow: "⟹", DoubleRightArrow: "⇒", DoubleRightTee: "⊨", DoubleUpArrow: "⇑", DoubleUpDownArrow: "⇕", DoubleVerticalBar: "∥", DownArrow: "↓", Downarrow: "⇓", downarrow: "↓", DownArrowBar: "⤓", DownArrowUpArrow: "⇵", DownBreve: "̑", downdownarrows: "⇊", downharpoonleft: "⇃", downharpoonright: "⇂", DownLeftRightVector: "⥐", DownLeftTeeVector: "⥞", DownLeftVector: "↽", DownLeftVectorBar: "⥖", DownRightTeeVector: "⥟", DownRightVector: "⇁", DownRightVectorBar: "⥗", DownTee: "⊤", DownTeeArrow: "↧", drbkarow: "⤐", drcorn: "⌟", drcrop: "⌌", Dscr: "𝒟", dscr: "𝒹", DScy: "Ѕ", dscy: "ѕ", dsol: "⧶", Dstrok: "Đ", dstrok: "đ", dtdot: "⋱", dtri: "▿", dtrif: "▾", duarr: "⇵", duhar: "⥯", dwangle: "⦦", DZcy: "Џ", dzcy: "џ", dzigrarr: "⟿", Eacute: "É", eacute: "é", easter: "⩮", Ecaron: "Ě", ecaron: "ě", ecir: "≖", Ecirc: "Ê", ecirc: "ê", ecolon: "≕", Ecy: "Э", ecy: "э", eDDot: "⩷", Edot: "Ė", eDot: "≑", edot: "ė", ee: "ⅇ", efDot: "≒", Efr: "𝔈", efr: "𝔢", eg: "⪚", Egrave: "È", egrave: "è", egs: "⪖", egsdot: "⪘", el: "⪙", Element: "∈", elinters: "⏧", ell: "ℓ", els: "⪕", elsdot: "⪗", Emacr: "Ē", emacr: "ē", empty: "∅", emptyset: "∅", EmptySmallSquare: "◻", emptyv: "∅", EmptyVerySmallSquare: "▫", emsp: " ", emsp13: " ", emsp14: " ", ENG: "Ŋ", eng: "ŋ", ensp: " ", Eogon: "Ę", eogon: "ę", Eopf: "𝔼", eopf: "𝕖", epar: "⋕", eparsl: "⧣", eplus: "⩱", epsi: "ε", Epsilon: "Ε", epsilon: "ε", epsiv: "ϵ", eqcirc: "≖", eqcolon: "≕", eqsim: "≂", eqslantgtr: "⪖", eqslantless: "⪕", Equal: "⩵", equals: "=", EqualTilde: "≂", equest: "≟", Equilibrium: "⇌", equiv: "≡", equivDD: "⩸", eqvparsl: "⧥", erarr: "⥱", erDot: "≓", Escr: "ℰ", escr: "ℯ", esdot: "≐", Esim: "⩳", esim: "≂", Eta: "Η", eta: "η", ETH: "Ð", eth: "ð", Euml: "Ë", euml: "ë", euro: "€", excl: "!", exist: "∃", Exists: "∃", expectation: "ℰ", ExponentialE: "ⅇ", exponentiale: "ⅇ", fallingdotseq: "≒", Fcy: "Ф", fcy: "ф", female: "♀", ffilig: "ﬃ", fflig: "ﬀ", ffllig: "ﬄ", Ffr: "𝔉", ffr: "𝔣", filig: "ﬁ", FilledSmallSquare: "◼", FilledVerySmallSquare: "▪", fjlig: "fj", flat: "♭", fllig: "ﬂ", fltns: "▱", fnof: "ƒ", Fopf: "𝔽", fopf: "𝕗", ForAll: "∀", forall: "∀", fork: "⋔", forkv: "⫙", Fouriertrf: "ℱ", fpartint: "⨍", frac12: "½", frac13: "⅓", frac14: "¼", frac15: "⅕", frac16: "⅙", frac18: "⅛", frac23: "⅔", frac25: "⅖", frac34: "¾", frac35: "⅗", frac38: "⅜", frac45: "⅘", frac56: "⅚", frac58: "⅝", frac78: "⅞", frasl: "⁄", frown: "⌢", Fscr: "ℱ", fscr: "𝒻", gacute: "ǵ", Gamma: "Γ", gamma: "γ", Gammad: "Ϝ", gammad: "ϝ", gap: "⪆", Gbreve: "Ğ", gbreve: "ğ", Gcedil: "Ģ", Gcirc: "Ĝ", gcirc: "ĝ", Gcy: "Г", gcy: "г", Gdot: "Ġ", gdot: "ġ", gE: "≧", ge: "≥", gEl: "⪌", gel: "⋛", geq: "≥", geqq: "≧", geqslant: "⩾", ges: "⩾", gescc: "⪩", gesdot: "⪀", gesdoto: "⪂", gesdotol: "⪄", gesl: "⋛︀", gesles: "⪔", Gfr: "𝔊", gfr: "𝔤", Gg: "⋙", gg: "≫", ggg: "⋙", gimel: "ℷ", GJcy: "Ѓ", gjcy: "ѓ", gl: "≷", gla: "⪥", glE: "⪒", glj: "⪤", gnap: "⪊", gnapprox: "⪊", gnE: "≩", gne: "⪈", gneq: "⪈", gneqq: "≩", gnsim: "⋧", Gopf: "𝔾", gopf: "𝕘", grave: "`", GreaterEqual: "≥", GreaterEqualLess: "⋛", GreaterFullEqual: "≧", GreaterGreater: "⪢", GreaterLess: "≷", GreaterSlantEqual: "⩾", GreaterTilde: "≳", Gscr: "𝒢", gscr: "ℊ", gsim: "≳", gsime: "⪎", gsiml: "⪐", Gt: "≫", GT: ">", gt: ">", gtcc: "⪧", gtcir: "⩺", gtdot: "⋗", gtlPar: "⦕", gtquest: "⩼", gtrapprox: "⪆", gtrarr: "⥸", gtrdot: "⋗", gtreqless: "⋛", gtreqqless: "⪌", gtrless: "≷", gtrsim: "≳", gvertneqq: "≩︀", gvnE: "≩︀", Hacek: "ˇ", hairsp: " ", half: "½", hamilt: "ℋ", HARDcy: "Ъ", hardcy: "ъ", hArr: "⇔", harr: "↔", harrcir: "⥈", harrw: "↭", Hat: "^", hbar: "ℏ", Hcirc: "Ĥ", hcirc: "ĥ", hearts: "♥", heartsuit: "♥", hellip: "…", hercon: "⊹", Hfr: "ℌ", hfr: "𝔥", HilbertSpace: "ℋ", hksearow: "⤥", hkswarow: "⤦", hoarr: "⇿", homtht: "∻", hookleftarrow: "↩", hookrightarrow: "↪", Hopf: "ℍ", hopf: "𝕙", horbar: "―", HorizontalLine: "─", Hscr: "ℋ", hscr: "𝒽", hslash: "ℏ", Hstrok: "Ħ", hstrok: "ħ", HumpDownHump: "≎", HumpEqual: "≏", hybull: "⁃", hyphen: "‐", Iacute: "Í", iacute: "í", ic: "⁣", Icirc: "Î", icirc: "î", Icy: "И", icy: "и", Idot: "İ", IEcy: "Е", iecy: "е", iexcl: "¡", iff: "⇔", Ifr: "ℑ", ifr: "𝔦", Igrave: "Ì", igrave: "ì", ii: "ⅈ", iiiint: "⨌", iiint: "∭", iinfin: "⧜", iiota: "℩", IJlig: "Ĳ", ijlig: "ĳ", Im: "ℑ", Imacr: "Ī", imacr: "ī", image: "ℑ", ImaginaryI: "ⅈ", imagline: "ℐ", imagpart: "ℑ", imath: "ı", imof: "⊷", imped: "Ƶ", Implies: "⇒", in: "∈", incare: "℅", infin: "∞", infintie: "⧝", inodot: "ı", Int: "∬", int: "∫", intcal: "⊺", integers: "ℤ", Integral: "∫", intercal: "⊺", Intersection: "⋂", intlarhk: "⨗", intprod: "⨼", InvisibleComma: "⁣", InvisibleTimes: "⁢", IOcy: "Ё", iocy: "ё", Iogon: "Į", iogon: "į", Iopf: "𝕀", iopf: "𝕚", Iota: "Ι", iota: "ι", iprod: "⨼", iquest: "¿", Iscr: "ℐ", iscr: "𝒾", isin: "∈", isindot: "⋵", isinE: "⋹", isins: "⋴", isinsv: "⋳", isinv: "∈", it: "⁢", Itilde: "Ĩ", itilde: "ĩ", Iukcy: "І", iukcy: "і", Iuml: "Ï", iuml: "ï", Jcirc: "Ĵ", jcirc: "ĵ", Jcy: "Й", jcy: "й", Jfr: "𝔍", jfr: "𝔧", jmath: "ȷ", Jopf: "𝕁", jopf: "𝕛", Jscr: "𝒥", jscr: "𝒿", Jsercy: "Ј", jsercy: "ј", Jukcy: "Є", jukcy: "є", Kappa: "Κ", kappa: "κ", kappav: "ϰ", Kcedil: "Ķ", kcedil: "ķ", Kcy: "К", kcy: "к", Kfr: "𝔎", kfr: "𝔨", kgreen: "ĸ", KHcy: "Х", khcy: "х", KJcy: "Ќ", kjcy: "ќ", Kopf: "𝕂", kopf: "𝕜", Kscr: "𝒦", kscr: "𝓀", lAarr: "⇚", Lacute: "Ĺ", lacute: "ĺ", laemptyv: "⦴", lagran: "ℒ", Lambda: "Λ", lambda: "λ", Lang: "⟪", lang: "⟨", langd: "⦑", langle: "⟨", lap: "⪅", Laplacetrf: "ℒ", laquo: "«", Larr: "↞", lArr: "⇐", larr: "←", larrb: "⇤", larrbfs: "⤟", larrfs: "⤝", larrhk: "↩", larrlp: "↫", larrpl: "⤹", larrsim: "⥳", larrtl: "↢", lat: "⪫", lAtail: "⤛", latail: "⤙", late: "⪭", lates: "⪭︀", lBarr: "⤎", lbarr: "⤌", lbbrk: "❲", lbrace: "{", lbrack: "[", lbrke: "⦋", lbrksld: "⦏", lbrkslu: "⦍", Lcaron: "Ľ", lcaron: "ľ", Lcedil: "Ļ", lcedil: "ļ", lceil: "⌈", lcub: "{", Lcy: "Л", lcy: "л", ldca: "⤶", ldquo: "“", ldquor: "„", ldrdhar: "⥧", ldrushar: "⥋", ldsh: "↲", lE: "≦", le: "≤", LeftAngleBracket: "⟨", LeftArrow: "←", Leftarrow: "⇐", leftarrow: "←", LeftArrowBar: "⇤", LeftArrowRightArrow: "⇆", leftarrowtail: "↢", LeftCeiling: "⌈", LeftDoubleBracket: "⟦", LeftDownTeeVector: "⥡", LeftDownVector: "⇃", LeftDownVectorBar: "⥙", LeftFloor: "⌊", leftharpoondown: "↽", leftharpoonup: "↼", leftleftarrows: "⇇", LeftRightArrow: "↔", Leftrightarrow: "⇔", leftrightarrow: "↔", leftrightarrows: "⇆", leftrightharpoons: "⇋", leftrightsquigarrow: "↭", LeftRightVector: "⥎", LeftTee: "⊣", LeftTeeArrow: "↤", LeftTeeVector: "⥚", leftthreetimes: "⋋", LeftTriangle: "⊲", LeftTriangleBar: "⧏", LeftTriangleEqual: "⊴", LeftUpDownVector: "⥑", LeftUpTeeVector: "⥠", LeftUpVector: "↿", LeftUpVectorBar: "⥘", LeftVector: "↼", LeftVectorBar: "⥒", lEg: "⪋", leg: "⋚", leq: "≤", leqq: "≦", leqslant: "⩽", les: "⩽", lescc: "⪨", lesdot: "⩿", lesdoto: "⪁", lesdotor: "⪃", lesg: "⋚︀", lesges: "⪓", lessapprox: "⪅", lessdot: "⋖", lesseqgtr: "⋚", lesseqqgtr: "⪋", LessEqualGreater: "⋚", LessFullEqual: "≦", LessGreater: "≶", lessgtr: "≶", LessLess: "⪡", lesssim: "≲", LessSlantEqual: "⩽", LessTilde: "≲", lfisht: "⥼", lfloor: "⌊", Lfr: "𝔏", lfr: "𝔩", lg: "≶", lgE: "⪑", lHar: "⥢", lhard: "↽", lharu: "↼", lharul: "⥪", lhblk: "▄", LJcy: "Љ", ljcy: "љ", Ll: "⋘", ll: "≪", llarr: "⇇", llcorner: "⌞", Lleftarrow: "⇚", llhard: "⥫", lltri: "◺", Lmidot: "Ŀ", lmidot: "ŀ", lmoust: "⎰", lmoustache: "⎰", lnap: "⪉", lnapprox: "⪉", lnE: "≨", lne: "⪇", lneq: "⪇", lneqq: "≨", lnsim: "⋦", loang: "⟬", loarr: "⇽", lobrk: "⟦", LongLeftArrow: "⟵", Longleftarrow: "⟸", longleftarrow: "⟵", LongLeftRightArrow: "⟷", Longleftrightarrow: "⟺", longleftrightarrow: "⟷", longmapsto: "⟼", LongRightArrow: "⟶", Longrightarrow: "⟹", longrightarrow: "⟶", looparrowleft: "↫", looparrowright: "↬", lopar: "⦅", Lopf: "𝕃", lopf: "𝕝", loplus: "⨭", lotimes: "⨴", lowast: "∗", lowbar: "_", LowerLeftArrow: "↙", LowerRightArrow: "↘", loz: "◊", lozenge: "◊", lozf: "⧫", lpar: "(", lparlt: "⦓", lrarr: "⇆", lrcorner: "⌟", lrhar: "⇋", lrhard: "⥭", lrm: "‎", lrtri: "⊿", lsaquo: "‹", Lscr: "ℒ", lscr: "𝓁", Lsh: "↰", lsh: "↰", lsim: "≲", lsime: "⪍", lsimg: "⪏", lsqb: "[", lsquo: "‘", lsquor: "‚", Lstrok: "Ł", lstrok: "ł", Lt: "≪", LT: "<", lt: "<", ltcc: "⪦", ltcir: "⩹", ltdot: "⋖", lthree: "⋋", ltimes: "⋉", ltlarr: "⥶", ltquest: "⩻", ltri: "◃", ltrie: "⊴", ltrif: "◂", ltrPar: "⦖", lurdshar: "⥊", luruhar: "⥦", lvertneqq: "≨︀", lvnE: "≨︀", macr: "¯", male: "♂", malt: "✠", maltese: "✠", Map: "⤅", map: "↦", mapsto: "↦", mapstodown: "↧", mapstoleft: "↤", mapstoup: "↥", marker: "▮", mcomma: "⨩", Mcy: "М", mcy: "м", mdash: "—", mDDot: "∺", measuredangle: "∡", MediumSpace: " ", Mellintrf: "ℳ", Mfr: "𝔐", mfr: "𝔪", mho: "℧", micro: "µ", mid: "∣", midast: "*", midcir: "⫰", middot: "·", minus: "−", minusb: "⊟", minusd: "∸", minusdu: "⨪", MinusPlus: "∓", mlcp: "⫛", mldr: "…", mnplus: "∓", models: "⊧", Mopf: "𝕄", mopf: "𝕞", mp: "∓", Mscr: "ℳ", mscr: "𝓂", mstpos: "∾", Mu: "Μ", mu: "μ", multimap: "⊸", mumap: "⊸", nabla: "∇", Nacute: "Ń", nacute: "ń", nang: "∠⃒", nap: "≉", napE: "⩰̸", napid: "≋̸", napos: "ŉ", napprox: "≉", natur: "♮", natural: "♮", naturals: "ℕ", nbsp: " ", nbump: "≎̸", nbumpe: "≏̸", ncap: "⩃", Ncaron: "Ň", ncaron: "ň", Ncedil: "Ņ", ncedil: "ņ", ncong: "≇", ncongdot: "⩭̸", ncup: "⩂", Ncy: "Н", ncy: "н", ndash: "–", ne: "≠", nearhk: "⤤", neArr: "⇗", nearr: "↗", nearrow: "↗", nedot: "≐̸", NegativeMediumSpace: "​", NegativeThickSpace: "​", NegativeThinSpace: "​", NegativeVeryThinSpace: "​", nequiv: "≢", nesear: "⤨", nesim: "≂̸", NestedGreaterGreater: "≫", NestedLessLess: "≪", NewLine: `
`, nexist: "∄", nexists: "∄", Nfr: "𝔑", nfr: "𝔫", ngE: "≧̸", nge: "≱", ngeq: "≱", ngeqq: "≧̸", ngeqslant: "⩾̸", nges: "⩾̸", nGg: "⋙̸", ngsim: "≵", nGt: "≫⃒", ngt: "≯", ngtr: "≯", nGtv: "≫̸", nhArr: "⇎", nharr: "↮", nhpar: "⫲", ni: "∋", nis: "⋼", nisd: "⋺", niv: "∋", NJcy: "Њ", njcy: "њ", nlArr: "⇍", nlarr: "↚", nldr: "‥", nlE: "≦̸", nle: "≰", nLeftarrow: "⇍", nleftarrow: "↚", nLeftrightarrow: "⇎", nleftrightarrow: "↮", nleq: "≰", nleqq: "≦̸", nleqslant: "⩽̸", nles: "⩽̸", nless: "≮", nLl: "⋘̸", nlsim: "≴", nLt: "≪⃒", nlt: "≮", nltri: "⋪", nltrie: "⋬", nLtv: "≪̸", nmid: "∤", NoBreak: "⁠", NonBreakingSpace: " ", Nopf: "ℕ", nopf: "𝕟", Not: "⫬", not: "¬", NotCongruent: "≢", NotCupCap: "≭", NotDoubleVerticalBar: "∦", NotElement: "∉", NotEqual: "≠", NotEqualTilde: "≂̸", NotExists: "∄", NotGreater: "≯", NotGreaterEqual: "≱", NotGreaterFullEqual: "≧̸", NotGreaterGreater: "≫̸", NotGreaterLess: "≹", NotGreaterSlantEqual: "⩾̸", NotGreaterTilde: "≵", NotHumpDownHump: "≎̸", NotHumpEqual: "≏̸", notin: "∉", notindot: "⋵̸", notinE: "⋹̸", notinva: "∉", notinvb: "⋷", notinvc: "⋶", NotLeftTriangle: "⋪", NotLeftTriangleBar: "⧏̸", NotLeftTriangleEqual: "⋬", NotLess: "≮", NotLessEqual: "≰", NotLessGreater: "≸", NotLessLess: "≪̸", NotLessSlantEqual: "⩽̸", NotLessTilde: "≴", NotNestedGreaterGreater: "⪢̸", NotNestedLessLess: "⪡̸", notni: "∌", notniva: "∌", notnivb: "⋾", notnivc: "⋽", NotPrecedes: "⊀", NotPrecedesEqual: "⪯̸", NotPrecedesSlantEqual: "⋠", NotReverseElement: "∌", NotRightTriangle: "⋫", NotRightTriangleBar: "⧐̸", NotRightTriangleEqual: "⋭", NotSquareSubset: "⊏̸", NotSquareSubsetEqual: "⋢", NotSquareSuperset: "⊐̸", NotSquareSupersetEqual: "⋣", NotSubset: "⊂⃒", NotSubsetEqual: "⊈", NotSucceeds: "⊁", NotSucceedsEqual: "⪰̸", NotSucceedsSlantEqual: "⋡", NotSucceedsTilde: "≿̸", NotSuperset: "⊃⃒", NotSupersetEqual: "⊉", NotTilde: "≁", NotTildeEqual: "≄", NotTildeFullEqual: "≇", NotTildeTilde: "≉", NotVerticalBar: "∤", npar: "∦", nparallel: "∦", nparsl: "⫽⃥", npart: "∂̸", npolint: "⨔", npr: "⊀", nprcue: "⋠", npre: "⪯̸", nprec: "⊀", npreceq: "⪯̸", nrArr: "⇏", nrarr: "↛", nrarrc: "⤳̸", nrarrw: "↝̸", nRightarrow: "⇏", nrightarrow: "↛", nrtri: "⋫", nrtrie: "⋭", nsc: "⊁", nsccue: "⋡", nsce: "⪰̸", Nscr: "𝒩", nscr: "𝓃", nshortmid: "∤", nshortparallel: "∦", nsim: "≁", nsime: "≄", nsimeq: "≄", nsmid: "∤", nspar: "∦", nsqsube: "⋢", nsqsupe: "⋣", nsub: "⊄", nsubE: "⫅̸", nsube: "⊈", nsubset: "⊂⃒", nsubseteq: "⊈", nsubseteqq: "⫅̸", nsucc: "⊁", nsucceq: "⪰̸", nsup: "⊅", nsupE: "⫆̸", nsupe: "⊉", nsupset: "⊃⃒", nsupseteq: "⊉", nsupseteqq: "⫆̸", ntgl: "≹", Ntilde: "Ñ", ntilde: "ñ", ntlg: "≸", ntriangleleft: "⋪", ntrianglelefteq: "⋬", ntriangleright: "⋫", ntrianglerighteq: "⋭", Nu: "Ν", nu: "ν", num: "#", numero: "№", numsp: " ", nvap: "≍⃒", nVDash: "⊯", nVdash: "⊮", nvDash: "⊭", nvdash: "⊬", nvge: "≥⃒", nvgt: ">⃒", nvHarr: "⤄", nvinfin: "⧞", nvlArr: "⤂", nvle: "≤⃒", nvlt: "<⃒", nvltrie: "⊴⃒", nvrArr: "⤃", nvrtrie: "⊵⃒", nvsim: "∼⃒", nwarhk: "⤣", nwArr: "⇖", nwarr: "↖", nwarrow: "↖", nwnear: "⤧", Oacute: "Ó", oacute: "ó", oast: "⊛", ocir: "⊚", Ocirc: "Ô", ocirc: "ô", Ocy: "О", ocy: "о", odash: "⊝", Odblac: "Ő", odblac: "ő", odiv: "⨸", odot: "⊙", odsold: "⦼", OElig: "Œ", oelig: "œ", ofcir: "⦿", Ofr: "𝔒", ofr: "𝔬", ogon: "˛", Ograve: "Ò", ograve: "ò", ogt: "⧁", ohbar: "⦵", ohm: "Ω", oint: "∮", olarr: "↺", olcir: "⦾", olcross: "⦻", oline: "‾", olt: "⧀", Omacr: "Ō", omacr: "ō", Omega: "Ω", omega: "ω", Omicron: "Ο", omicron: "ο", omid: "⦶", ominus: "⊖", Oopf: "𝕆", oopf: "𝕠", opar: "⦷", OpenCurlyDoubleQuote: "“", OpenCurlyQuote: "‘", operp: "⦹", oplus: "⊕", Or: "⩔", or: "∨", orarr: "↻", ord: "⩝", order: "ℴ", orderof: "ℴ", ordf: "ª", ordm: "º", origof: "⊶", oror: "⩖", orslope: "⩗", orv: "⩛", oS: "Ⓢ", Oscr: "𝒪", oscr: "ℴ", Oslash: "Ø", oslash: "ø", osol: "⊘", Otilde: "Õ", otilde: "õ", Otimes: "⨷", otimes: "⊗", otimesas: "⨶", Ouml: "Ö", ouml: "ö", ovbar: "⌽", OverBar: "‾", OverBrace: "⏞", OverBracket: "⎴", OverParenthesis: "⏜", par: "∥", para: "¶", parallel: "∥", parsim: "⫳", parsl: "⫽", part: "∂", PartialD: "∂", Pcy: "П", pcy: "п", percnt: "%", period: ".", permil: "‰", perp: "⊥", pertenk: "‱", Pfr: "𝔓", pfr: "𝔭", Phi: "Φ", phi: "φ", phiv: "ϕ", phmmat: "ℳ", phone: "☎", Pi: "Π", pi: "π", pitchfork: "⋔", piv: "ϖ", planck: "ℏ", planckh: "ℎ", plankv: "ℏ", plus: "+", plusacir: "⨣", plusb: "⊞", pluscir: "⨢", plusdo: "∔", plusdu: "⨥", pluse: "⩲", PlusMinus: "±", plusmn: "±", plussim: "⨦", plustwo: "⨧", pm: "±", Poincareplane: "ℌ", pointint: "⨕", Popf: "ℙ", popf: "𝕡", pound: "£", Pr: "⪻", pr: "≺", prap: "⪷", prcue: "≼", prE: "⪳", pre: "⪯", prec: "≺", precapprox: "⪷", preccurlyeq: "≼", Precedes: "≺", PrecedesEqual: "⪯", PrecedesSlantEqual: "≼", PrecedesTilde: "≾", preceq: "⪯", precnapprox: "⪹", precneqq: "⪵", precnsim: "⋨", precsim: "≾", Prime: "″", prime: "′", primes: "ℙ", prnap: "⪹", prnE: "⪵", prnsim: "⋨", prod: "∏", Product: "∏", profalar: "⌮", profline: "⌒", profsurf: "⌓", prop: "∝", Proportion: "∷", Proportional: "∝", propto: "∝", prsim: "≾", prurel: "⊰", Pscr: "𝒫", pscr: "𝓅", Psi: "Ψ", psi: "ψ", puncsp: " ", Qfr: "𝔔", qfr: "𝔮", qint: "⨌", Qopf: "ℚ", qopf: "𝕢", qprime: "⁗", Qscr: "𝒬", qscr: "𝓆", quaternions: "ℍ", quatint: "⨖", quest: "?", questeq: "≟", QUOT: '"', quot: '"', rAarr: "⇛", race: "∽̱", Racute: "Ŕ", racute: "ŕ", radic: "√", raemptyv: "⦳", Rang: "⟫", rang: "⟩", rangd: "⦒", range: "⦥", rangle: "⟩", raquo: "»", Rarr: "↠", rArr: "⇒", rarr: "→", rarrap: "⥵", rarrb: "⇥", rarrbfs: "⤠", rarrc: "⤳", rarrfs: "⤞", rarrhk: "↪", rarrlp: "↬", rarrpl: "⥅", rarrsim: "⥴", Rarrtl: "⤖", rarrtl: "↣", rarrw: "↝", rAtail: "⤜", ratail: "⤚", ratio: "∶", rationals: "ℚ", RBarr: "⤐", rBarr: "⤏", rbarr: "⤍", rbbrk: "❳", rbrace: "}", rbrack: "]", rbrke: "⦌", rbrksld: "⦎", rbrkslu: "⦐", Rcaron: "Ř", rcaron: "ř", Rcedil: "Ŗ", rcedil: "ŗ", rceil: "⌉", rcub: "}", Rcy: "Р", rcy: "р", rdca: "⤷", rdldhar: "⥩", rdquo: "”", rdquor: "”", rdsh: "↳", Re: "ℜ", real: "ℜ", realine: "ℛ", realpart: "ℜ", reals: "ℝ", rect: "▭", REG: "®", reg: "®", ReverseElement: "∋", ReverseEquilibrium: "⇋", ReverseUpEquilibrium: "⥯", rfisht: "⥽", rfloor: "⌋", Rfr: "ℜ", rfr: "𝔯", rHar: "⥤", rhard: "⇁", rharu: "⇀", rharul: "⥬", Rho: "Ρ", rho: "ρ", rhov: "ϱ", RightAngleBracket: "⟩", RightArrow: "→", Rightarrow: "⇒", rightarrow: "→", RightArrowBar: "⇥", RightArrowLeftArrow: "⇄", rightarrowtail: "↣", RightCeiling: "⌉", RightDoubleBracket: "⟧", RightDownTeeVector: "⥝", RightDownVector: "⇂", RightDownVectorBar: "⥕", RightFloor: "⌋", rightharpoondown: "⇁", rightharpoonup: "⇀", rightleftarrows: "⇄", rightleftharpoons: "⇌", rightrightarrows: "⇉", rightsquigarrow: "↝", RightTee: "⊢", RightTeeArrow: "↦", RightTeeVector: "⥛", rightthreetimes: "⋌", RightTriangle: "⊳", RightTriangleBar: "⧐", RightTriangleEqual: "⊵", RightUpDownVector: "⥏", RightUpTeeVector: "⥜", RightUpVector: "↾", RightUpVectorBar: "⥔", RightVector: "⇀", RightVectorBar: "⥓", ring: "˚", risingdotseq: "≓", rlarr: "⇄", rlhar: "⇌", rlm: "‏", rmoust: "⎱", rmoustache: "⎱", rnmid: "⫮", roang: "⟭", roarr: "⇾", robrk: "⟧", ropar: "⦆", Ropf: "ℝ", ropf: "𝕣", roplus: "⨮", rotimes: "⨵", RoundImplies: "⥰", rpar: ")", rpargt: "⦔", rppolint: "⨒", rrarr: "⇉", Rrightarrow: "⇛", rsaquo: "›", Rscr: "ℛ", rscr: "𝓇", Rsh: "↱", rsh: "↱", rsqb: "]", rsquo: "’", rsquor: "’", rthree: "⋌", rtimes: "⋊", rtri: "▹", rtrie: "⊵", rtrif: "▸", rtriltri: "⧎", RuleDelayed: "⧴", ruluhar: "⥨", rx: "℞", Sacute: "Ś", sacute: "ś", sbquo: "‚", Sc: "⪼", sc: "≻", scap: "⪸", Scaron: "Š", scaron: "š", sccue: "≽", scE: "⪴", sce: "⪰", Scedil: "Ş", scedil: "ş", Scirc: "Ŝ", scirc: "ŝ", scnap: "⪺", scnE: "⪶", scnsim: "⋩", scpolint: "⨓", scsim: "≿", Scy: "С", scy: "с", sdot: "⋅", sdotb: "⊡", sdote: "⩦", searhk: "⤥", seArr: "⇘", searr: "↘", searrow: "↘", sect: "§", semi: ";", seswar: "⤩", setminus: "∖", setmn: "∖", sext: "✶", Sfr: "𝔖", sfr: "𝔰", sfrown: "⌢", sharp: "♯", SHCHcy: "Щ", shchcy: "щ", SHcy: "Ш", shcy: "ш", ShortDownArrow: "↓", ShortLeftArrow: "←", shortmid: "∣", shortparallel: "∥", ShortRightArrow: "→", ShortUpArrow: "↑", shy: "­", Sigma: "Σ", sigma: "σ", sigmaf: "ς", sigmav: "ς", sim: "∼", simdot: "⩪", sime: "≃", simeq: "≃", simg: "⪞", simgE: "⪠", siml: "⪝", simlE: "⪟", simne: "≆", simplus: "⨤", simrarr: "⥲", slarr: "←", SmallCircle: "∘", smallsetminus: "∖", smashp: "⨳", smeparsl: "⧤", smid: "∣", smile: "⌣", smt: "⪪", smte: "⪬", smtes: "⪬︀", SOFTcy: "Ь", softcy: "ь", sol: "/", solb: "⧄", solbar: "⌿", Sopf: "𝕊", sopf: "𝕤", spades: "♠", spadesuit: "♠", spar: "∥", sqcap: "⊓", sqcaps: "⊓︀", sqcup: "⊔", sqcups: "⊔︀", Sqrt: "√", sqsub: "⊏", sqsube: "⊑", sqsubset: "⊏", sqsubseteq: "⊑", sqsup: "⊐", sqsupe: "⊒", sqsupset: "⊐", sqsupseteq: "⊒", squ: "□", Square: "□", square: "□", SquareIntersection: "⊓", SquareSubset: "⊏", SquareSubsetEqual: "⊑", SquareSuperset: "⊐", SquareSupersetEqual: "⊒", SquareUnion: "⊔", squarf: "▪", squf: "▪", srarr: "→", Sscr: "𝒮", sscr: "𝓈", ssetmn: "∖", ssmile: "⌣", sstarf: "⋆", Star: "⋆", star: "☆", starf: "★", straightepsilon: "ϵ", straightphi: "ϕ", strns: "¯", Sub: "⋐", sub: "⊂", subdot: "⪽", subE: "⫅", sube: "⊆", subedot: "⫃", submult: "⫁", subnE: "⫋", subne: "⊊", subplus: "⪿", subrarr: "⥹", Subset: "⋐", subset: "⊂", subseteq: "⊆", subseteqq: "⫅", SubsetEqual: "⊆", subsetneq: "⊊", subsetneqq: "⫋", subsim: "⫇", subsub: "⫕", subsup: "⫓", succ: "≻", succapprox: "⪸", succcurlyeq: "≽", Succeeds: "≻", SucceedsEqual: "⪰", SucceedsSlantEqual: "≽", SucceedsTilde: "≿", succeq: "⪰", succnapprox: "⪺", succneqq: "⪶", succnsim: "⋩", succsim: "≿", SuchThat: "∋", Sum: "∑", sum: "∑", sung: "♪", Sup: "⋑", sup: "⊃", sup1: "¹", sup2: "²", sup3: "³", supdot: "⪾", supdsub: "⫘", supE: "⫆", supe: "⊇", supedot: "⫄", Superset: "⊃", SupersetEqual: "⊇", suphsol: "⟉", suphsub: "⫗", suplarr: "⥻", supmult: "⫂", supnE: "⫌", supne: "⊋", supplus: "⫀", Supset: "⋑", supset: "⊃", supseteq: "⊇", supseteqq: "⫆", supsetneq: "⊋", supsetneqq: "⫌", supsim: "⫈", supsub: "⫔", supsup: "⫖", swarhk: "⤦", swArr: "⇙", swarr: "↙", swarrow: "↙", swnwar: "⤪", szlig: "ß", Tab: "	", target: "⌖", Tau: "Τ", tau: "τ", tbrk: "⎴", Tcaron: "Ť", tcaron: "ť", Tcedil: "Ţ", tcedil: "ţ", Tcy: "Т", tcy: "т", tdot: "⃛", telrec: "⌕", Tfr: "𝔗", tfr: "𝔱", there4: "∴", Therefore: "∴", therefore: "∴", Theta: "Θ", theta: "θ", thetasym: "ϑ", thetav: "ϑ", thickapprox: "≈", thicksim: "∼", ThickSpace: "  ", thinsp: " ", ThinSpace: " ", thkap: "≈", thksim: "∼", THORN: "Þ", thorn: "þ", Tilde: "∼", tilde: "˜", TildeEqual: "≃", TildeFullEqual: "≅", TildeTilde: "≈", times: "×", timesb: "⊠", timesbar: "⨱", timesd: "⨰", tint: "∭", toea: "⤨", top: "⊤", topbot: "⌶", topcir: "⫱", Topf: "𝕋", topf: "𝕥", topfork: "⫚", tosa: "⤩", tprime: "‴", TRADE: "™", trade: "™", triangle: "▵", triangledown: "▿", triangleleft: "◃", trianglelefteq: "⊴", triangleq: "≜", triangleright: "▹", trianglerighteq: "⊵", tridot: "◬", trie: "≜", triminus: "⨺", TripleDot: "⃛", triplus: "⨹", trisb: "⧍", tritime: "⨻", trpezium: "⏢", Tscr: "𝒯", tscr: "𝓉", TScy: "Ц", tscy: "ц", TSHcy: "Ћ", tshcy: "ћ", Tstrok: "Ŧ", tstrok: "ŧ", twixt: "≬", twoheadleftarrow: "↞", twoheadrightarrow: "↠", Uacute: "Ú", uacute: "ú", Uarr: "↟", uArr: "⇑", uarr: "↑", Uarrocir: "⥉", Ubrcy: "Ў", ubrcy: "ў", Ubreve: "Ŭ", ubreve: "ŭ", Ucirc: "Û", ucirc: "û", Ucy: "У", ucy: "у", udarr: "⇅", Udblac: "Ű", udblac: "ű", udhar: "⥮", ufisht: "⥾", Ufr: "𝔘", ufr: "𝔲", Ugrave: "Ù", ugrave: "ù", uHar: "⥣", uharl: "↿", uharr: "↾", uhblk: "▀", ulcorn: "⌜", ulcorner: "⌜", ulcrop: "⌏", ultri: "◸", Umacr: "Ū", umacr: "ū", uml: "¨", UnderBar: "_", UnderBrace: "⏟", UnderBracket: "⎵", UnderParenthesis: "⏝", Union: "⋃", UnionPlus: "⊎", Uogon: "Ų", uogon: "ų", Uopf: "𝕌", uopf: "𝕦", UpArrow: "↑", Uparrow: "⇑", uparrow: "↑", UpArrowBar: "⤒", UpArrowDownArrow: "⇅", UpDownArrow: "↕", Updownarrow: "⇕", updownarrow: "↕", UpEquilibrium: "⥮", upharpoonleft: "↿", upharpoonright: "↾", uplus: "⊎", UpperLeftArrow: "↖", UpperRightArrow: "↗", Upsi: "ϒ", upsi: "υ", upsih: "ϒ", Upsilon: "Υ", upsilon: "υ", UpTee: "⊥", UpTeeArrow: "↥", upuparrows: "⇈", urcorn: "⌝", urcorner: "⌝", urcrop: "⌎", Uring: "Ů", uring: "ů", urtri: "◹", Uscr: "𝒰", uscr: "𝓊", utdot: "⋰", Utilde: "Ũ", utilde: "ũ", utri: "▵", utrif: "▴", uuarr: "⇈", Uuml: "Ü", uuml: "ü", uwangle: "⦧", vangrt: "⦜", varepsilon: "ϵ", varkappa: "ϰ", varnothing: "∅", varphi: "ϕ", varpi: "ϖ", varpropto: "∝", vArr: "⇕", varr: "↕", varrho: "ϱ", varsigma: "ς", varsubsetneq: "⊊︀", varsubsetneqq: "⫋︀", varsupsetneq: "⊋︀", varsupsetneqq: "⫌︀", vartheta: "ϑ", vartriangleleft: "⊲", vartriangleright: "⊳", Vbar: "⫫", vBar: "⫨", vBarv: "⫩", Vcy: "В", vcy: "в", VDash: "⊫", Vdash: "⊩", vDash: "⊨", vdash: "⊢", Vdashl: "⫦", Vee: "⋁", vee: "∨", veebar: "⊻", veeeq: "≚", vellip: "⋮", Verbar: "‖", verbar: "|", Vert: "‖", vert: "|", VerticalBar: "∣", VerticalLine: "|", VerticalSeparator: "❘", VerticalTilde: "≀", VeryThinSpace: " ", Vfr: "𝔙", vfr: "𝔳", vltri: "⊲", vnsub: "⊂⃒", vnsup: "⊃⃒", Vopf: "𝕍", vopf: "𝕧", vprop: "∝", vrtri: "⊳", Vscr: "𝒱", vscr: "𝓋", vsubnE: "⫋︀", vsubne: "⊊︀", vsupnE: "⫌︀", vsupne: "⊋︀", Vvdash: "⊪", vzigzag: "⦚", Wcirc: "Ŵ", wcirc: "ŵ", wedbar: "⩟", Wedge: "⋀", wedge: "∧", wedgeq: "≙", weierp: "℘", Wfr: "𝔚", wfr: "𝔴", Wopf: "𝕎", wopf: "𝕨", wp: "℘", wr: "≀", wreath: "≀", Wscr: "𝒲", wscr: "𝓌", xcap: "⋂", xcirc: "◯", xcup: "⋃", xdtri: "▽", Xfr: "𝔛", xfr: "𝔵", xhArr: "⟺", xharr: "⟷", Xi: "Ξ", xi: "ξ", xlArr: "⟸", xlarr: "⟵", xmap: "⟼", xnis: "⋻", xodot: "⨀", Xopf: "𝕏", xopf: "𝕩", xoplus: "⨁", xotime: "⨂", xrArr: "⟹", xrarr: "⟶", Xscr: "𝒳", xscr: "𝓍", xsqcup: "⨆", xuplus: "⨄", xutri: "△", xvee: "⋁", xwedge: "⋀", Yacute: "Ý", yacute: "ý", YAcy: "Я", yacy: "я", Ycirc: "Ŷ", ycirc: "ŷ", Ycy: "Ы", ycy: "ы", yen: "¥", Yfr: "𝔜", yfr: "𝔶", YIcy: "Ї", yicy: "ї", Yopf: "𝕐", yopf: "𝕪", Yscr: "𝒴", yscr: "𝓎", YUcy: "Ю", yucy: "ю", Yuml: "Ÿ", yuml: "ÿ", Zacute: "Ź", zacute: "ź", Zcaron: "Ž", zcaron: "ž", Zcy: "З", zcy: "з", Zdot: "Ż", zdot: "ż", zeetrf: "ℨ", ZeroWidthSpace: "​", Zeta: "Ζ", zeta: "ζ", Zfr: "ℨ", zfr: "𝔷", ZHcy: "Ж", zhcy: "ж", zigrarr: "⇝", Zopf: "ℤ", zopf: "𝕫", Zscr: "𝒵", zscr: "𝓏", zwj: "‍", zwnj: "‌" }), r.entityMap = r.HTML_ENTITIES;
}), mr = st((r) => {
  "use strict";
  var o = Et(), a = kt(), d = St(), l = o.isHTMLEscapableRawTextElement, h = o.isHTMLMimeType, i = o.isHTMLRawTextElement, b = o.hasOwn, I = o.NAMESPACE, H = d.ParseError, X = d.DOMException, B = 0, c = 1, E = 2, M = 3, Y = 4, j = 5, z = 6, F = 7;
  function _() {
  }
  _.prototype = { parse: function(m, A, T) {
    var N = this.domBuilder;
    N.startDocument(), Z(A, A = /* @__PURE__ */ Object.create(null)), W(m, A, T, N, this.errorHandler), N.endDocument();
  } };
  var K = /&#?\w+;?/g;
  function W(m, A, T, N, f) {
    var D = h(N.mimeType);
    m.indexOf(a.UNICODE_REPLACEMENT_CHARACTER) >= 0 && f.warning("Unicode replacement character detected, source encoding issues?");
    function v(Q) {
      if (Q > 65535) {
        Q -= 65536;
        var ge = 55296 + (Q >> 10), Me = 56320 + (Q & 1023);
        return String.fromCharCode(ge, Me);
      } else return String.fromCharCode(Q);
    }
    function V(Q) {
      var ge = Q[Q.length - 1] === ";" ? Q : Q + ";";
      if (!D && ge !== Q) return f.error("EntityRef: expecting ;"), Q;
      var Me = a.Reference.exec(ge);
      if (!Me || Me[0].length !== ge.length) return f.error("entity not matching Reference production: " + Q), Q;
      var ye = ge.slice(1, -1);
      return b(T, ye) ? T[ye] : ye.charAt(0) === "#" ? v(parseInt(ye.substring(1).replace("x", "0x"))) : (f.error("entity not found:" + Q), Q);
    }
    function L(Q) {
      if (Q > ce) {
        var ge = m.substring(ce, Q).replace(K, V);
        U && pe(ce), N.characters(ge, 0, Q - ce), ce = Q;
      }
    }
    var w = 0, y = 0, q = /\r\n?|\n|$/g, U = N.locator;
    function pe(Q, ge) {
      for (; Q >= y && (ge = q.exec(m)); ) w = y, y = ge.index + ge[0].length, U.lineNumber++;
      U.columnNumber = Q - w + 1;
    }
    for (var ve = [{ currentNSMap: A }], Ee = [], ce = 0; ; ) {
      try {
        var te = m.indexOf("<", ce);
        if (te < 0) {
          if (!D && Ee.length > 0) return f.fatalError("unclosed xml tag(s): " + Ee.join(", "));
          if (!m.substring(ce).match(/^\s*$/)) {
            var Ke = N.doc, Ge = Ke.createTextNode(m.substring(ce));
            if (Ke.documentElement) return f.error("Extra content at the end of the document");
            Ke.appendChild(Ge), N.currentElement = Ge;
          }
          return;
        }
        if (te > ce) {
          var Se = m.substring(ce, te);
          !D && Ee.length === 0 && (Se = Se.replace(new RegExp(a.S_OPT.source, "g"), ""), Se && f.error("Unexpected content outside root element: '" + Se + "'")), L(te);
        }
        switch (m.charAt(te + 1)) {
          case "/":
            var ne = m.indexOf(">", te + 2), P = m.substring(te + 2, ne > 0 ? ne : void 0);
            if (!P) return f.fatalError("end tag name missing");
            var ke = a.reg("^", a.QName_group, a.S_OPT, "$"), xe = ne > 0 && ke.exec(P);
            if (!xe) {
              var se = ne > 0 && a.reg("^", a.QName_group).exec(P);
              if (D && se) f.warning('end tag name contains invalid trailing characters: "' + P + '"'), xe = se;
              else if (se && new RegExp(ke.source, ke.flags + "m").test(P)) f.error('end tag name is followed by a line break and trailing content: "' + P + '"'), xe = se;
              else return f.fatalError('end tag name contains invalid characters: "' + P + '"');
            }
            if (!N.currentElement && !N.doc.documentElement) return;
            var de = Ee[Ee.length - 1] || N.currentElement.tagName || N.doc.documentElement.tagName || "";
            if (de !== xe[1]) {
              var Le = xe[1].toLowerCase();
              if (!D || de.toLowerCase() !== Le) return f.fatalError('Opening and ending tag mismatch: "' + de + '" != "' + P + '"');
            }
            var we = ve.pop();
            Ee.pop();
            var Pe = we.localNSMap;
            if (N.endElement(we.uri, we.localName, de), Pe) for (var Ye in Pe) b(Pe, Ye) && N.endPrefixMapping(Ye);
            ne++;
            break;
          case "?":
            U && pe(te), ne = ie(m, te, N, f);
            break;
          case "!":
            U && pe(te), ne = De(m, te, N, f, D);
            break;
          default:
            U && pe(te);
            var me = new Ne(), Je = ve[ve.length - 1].currentNSMap, ne = g(m, te, me, Je, V, f, D), fe = me.length;
            if (me.closed || (D && o.isHTMLVoidElement(me.tagName) ? me.closed = !0 : Ee.push(me.tagName)), U && fe) {
              for (var it = le(U, {}), qe = 0; qe < fe; qe++) {
                var Xe = me[qe];
                pe(Xe.offset), Xe.locator = le(U, {});
              }
              N.locator = it, C(me, N, Je) && ve.push(me), N.locator = U;
            } else C(me, N, Je) && ve.push(me);
            D && !me.closed ? ne = k(m, ne, me.tagName, V, N) : ne++;
        }
      } catch (Q) {
        if (Q instanceof H) throw Q;
        if (Q instanceof X) return f.fatalError("Error constructing the DOM: " + Q.name + ": " + Q.message, Q);
        f.error("element parse error: " + Q), ne = -1;
      }
      ne > ce ? ce = ne : L(Math.max(te, ce) + 1);
    }
  }
  function le(m, A) {
    return A.lineNumber = m.lineNumber, A.columnNumber = m.columnNumber, A;
  }
  function g(m, A, T, N, f, D, v) {
    function V(pe, ve, Ee) {
      if (b(T.attributeNames, pe)) return D.fatalError("Attribute " + pe + " redefined");
      if (!v && ve.indexOf("<") >= 0) return D.fatalError("Unescaped '<' not allowed in attributes values");
      T.addValue(pe, ve.replace(/[\t\n\r]/g, " ").replace(K, f), Ee);
    }
    for (var L, w, y = ++A, q = B; ; ) {
      var U = m.charAt(y);
      if (q === B && U === "<") throw new Error("unexpected < in tag name: " + m.slice(A, y));
      switch (U) {
        case "=":
          if (q === c) L = m.slice(A, y), q = M;
          else if (q === E) q = M;
          else throw new Error("attribute equal must after attrName");
          break;
        case "'":
        case '"':
          if (q === M || q === c) if (q === c && (D.warning('attribute value must after "="'), L = m.slice(A, y)), A = y + 1, y = m.indexOf(U, A), y > 0) w = m.slice(A, y), V(L, w, A - 1), q = j;
          else throw new Error("attribute value no end '" + U + "' match");
          else if (q == Y) w = m.slice(A, y), V(L, w, A), D.warning('attribute "' + L + '" missed start quot(' + U + ")!!"), A = y + 1, q = j;
          else throw new Error('attribute value must after "="');
          break;
        case "/":
          switch (q) {
            case B:
              T.setTagName(m.slice(A, y));
            case j:
            case z:
            case F:
              q = F, T.closed = !0;
            case Y:
            case c:
              break;
            case E:
              T.closed = !0;
              break;
            default:
              throw new Error("attribute invalid close char('/')");
          }
          break;
        case "":
          return D.error("unexpected end of input"), q == B && T.setTagName(m.slice(A, y)), y;
        case ">":
          switch (q) {
            case B:
              T.setTagName(m.slice(A, y));
            case j:
            case z:
            case F:
              break;
            case Y:
            case c:
              w = m.slice(A, y), w.slice(-1) === "/" && (T.closed = !0, w = w.slice(0, -1));
            case E:
              q === E && (w = L), q == Y ? (D.warning('attribute "' + w + '" missed quot(")!'), V(L, w, A)) : (v || D.warning('attribute "' + w + '" missed value!! "' + w + '" instead!!'), V(w, w, A));
              break;
            case M:
              if (!v) return D.fatalError(`AttValue: ' or " expected`);
          }
          return y;
        case "":
          U = " ";
        default:
          if (U <= " ") switch (q) {
            case B:
              T.setTagName(m.slice(A, y)), q = z;
              break;
            case c:
              L = m.slice(A, y), q = E;
              break;
            case Y:
              var w = m.slice(A, y);
              D.warning('attribute "' + w + '" missed quot(")!!'), V(L, w, A);
            case j:
              q = z;
              break;
          }
          else switch (q) {
            case E:
              v || D.warning('attribute "' + L + '" missed value!! "' + L + '" instead2!!'), V(L, L, A), A = y, q = c;
              break;
            case j:
              D.warning('attribute space is required"' + L + '"!!');
            case z:
              q = c, A = y;
              break;
            case M:
              q = Y, A = y;
              break;
            case F:
              throw new Error("elements closed character '/' and '>' must be connected to");
          }
      }
      y++;
    }
  }
  function C(m, A, T) {
    for (var N = m.tagName, f = null, D = m.length; D--; ) {
      var v = m[D], V = v.qName, L = v.value, U = V.indexOf(":");
      if (U > 0) var w = v.prefix = V.slice(0, U), y = V.slice(U + 1), q = w === "xmlns" && y;
      else y = V, w = null, q = V === "xmlns" && "";
      v.localName = y, q !== !1 && (f == null && (f = /* @__PURE__ */ Object.create(null), T = Object.create(T)), T[q] = f[q] = L, v.uri = I.XMLNS, A.startPrefixMapping(q, L));
    }
    for (var D = m.length; D--; ) v = m[D], v.prefix && (v.prefix === "xml" && (v.uri = I.XML), v.prefix !== "xmlns" && (v.uri = T[v.prefix]));
    var U = N.indexOf(":");
    U > 0 ? (w = m.prefix = N.slice(0, U), y = m.localName = N.slice(U + 1)) : (w = null, y = m.localName = N);
    var pe = m.uri = T[w || ""];
    if (A.startElement(pe, y, N, m), m.closed) {
      if (A.endElement(pe, y, N), f) for (w in f) b(f, w) && A.endPrefixMapping(w);
    } else return m.currentNSMap = T, m.localNSMap = f, !0;
  }
  function k(m, A, T, N, f) {
    var D = l(T);
    if (D || i(T)) {
      var v = new RegExp("</" + T.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ">", "ig");
      v.lastIndex = A;
      var V = v.exec(m), L = V ? V.index : -1;
      if (L < 0) return A + 1;
      var w = m.substring(A + 1, L);
      return D && (w = w.replace(K, N)), f.characters(w, 0, w.length), L;
    }
    return A + 1;
  }
  function Z(m, A) {
    for (var T in m) b(m, T) && (A[T] = m[T]);
  }
  function oe(m, A) {
    var T = A;
    function N(y) {
      return y = y || 0, m.charAt(T + y);
    }
    function f(y) {
      y = y || 1, T += y;
    }
    function D() {
      for (var y = 0; T < m.length; ) {
        var q = N();
        if (q !== " " && q !== `
` && q !== "	" && q !== "\r") return y;
        y++, f();
      }
      return -1;
    }
    function v() {
      return m.substring(T);
    }
    function V(y) {
      return m.substring(T, T + y.length) === y;
    }
    function L(y) {
      return m.substring(T, T + y.length).toUpperCase() === y.toUpperCase();
    }
    function w(y) {
      var q = a.reg("^", y), U = q.exec(v());
      return U ? (f(U[0].length), U[0]) : null;
    }
    return { char: N, getIndex: function() {
      return T;
    }, getMatch: w, getSource: function() {
      return m;
    }, skip: f, skipBlanks: D, substringFromIndex: v, substringStartsWith: V, substringStartsWithCaseInsensitive: L };
  }
  function re(m, A) {
    function T(V, L) {
      var w = a.PI.exec(V.substringFromIndex());
      return w ? w[1].toLowerCase() === "xml" ? L.fatalError("xml declaration is only allowed at the start of the document, but found at position " + V.getIndex()) : (V.skip(w[0].length), w[0]) : L.fatalError("processing instruction is not well-formed at position " + V.getIndex());
    }
    var N = m.getSource();
    if (m.char() === "[") {
      m.skip(1);
      for (var f = m.getIndex(); m.getIndex() < N.length; ) {
        if (m.skipBlanks(), m.char() === "]") {
          var D = N.substring(f, m.getIndex());
          return m.skip(1), D;
        }
        var v = null;
        if (m.char() === "<" && m.char(1) === "!") switch (m.char(2)) {
          case "E":
            m.char(3) === "L" ? v = m.getMatch(a.elementdecl) : m.char(3) === "N" && (v = m.getMatch(a.EntityDecl));
            break;
          case "A":
            v = m.getMatch(a.AttlistDecl);
            break;
          case "N":
            v = m.getMatch(a.NotationDecl);
            break;
          case "-":
            v = m.getMatch(a.Comment);
            break;
        }
        else if (m.char() === "<" && m.char(1) === "?") v = T(m, A);
        else if (m.char() === "%") v = m.getMatch(a.PEReference);
        else return A.fatalError("Error detected in Markup declaration");
        if (!v) return A.fatalError("Error in internal subset at position " + m.getIndex());
      }
      return A.fatalError("doctype internal subset is not well-formed, missing ]");
    }
  }
  function De(m, A, T, N, f) {
    var D = oe(m, A);
    switch (f ? D.char(2).toUpperCase() : D.char(2)) {
      case "-":
        var v = D.getMatch(a.Comment);
        return v ? (T.comment(v, a.COMMENT_START.length, v.length - a.COMMENT_START.length - a.COMMENT_END.length), D.getIndex()) : N.fatalError("comment is not well-formed at position " + D.getIndex());
      case "[":
        var V = D.getMatch(a.CDSect);
        return V ? !f && !T.currentElement ? N.fatalError("CDATA outside of element") : (T.startCDATA(), T.characters(V, a.CDATA_START.length, V.length - a.CDATA_START.length - a.CDATA_END.length), T.endCDATA(), D.getIndex()) : N.fatalError("Invalid CDATA starting at position " + A);
      case "D": {
        if (T.doc && T.doc.documentElement) return N.fatalError("Doctype not allowed inside or after documentElement at position " + D.getIndex());
        if (f ? !D.substringStartsWithCaseInsensitive(a.DOCTYPE_DECL_START) : !D.substringStartsWith(a.DOCTYPE_DECL_START)) return N.fatalError("Expected " + a.DOCTYPE_DECL_START + " at position " + D.getIndex());
        if (D.skip(a.DOCTYPE_DECL_START.length), D.skipBlanks() < 1) return N.fatalError("Expected whitespace after " + a.DOCTYPE_DECL_START + " at position " + D.getIndex());
        var L = { name: void 0, publicId: void 0, systemId: void 0, internalSubset: void 0 };
        if (L.name = D.getMatch(a.Name), !L.name) return N.fatalError("doctype name missing or contains unexpected characters at position " + D.getIndex());
        if (f && L.name.toLowerCase() !== "html" && N.warning("Unexpected DOCTYPE in HTML document at position " + D.getIndex()), D.skipBlanks(), D.substringStartsWith(a.PUBLIC) || D.substringStartsWith(a.SYSTEM)) {
          var w = a.ExternalID_match.exec(D.substringFromIndex());
          if (!w) return N.fatalError("doctype external id is not well-formed at position " + D.getIndex());
          w.groups.SystemLiteralOnly !== void 0 ? L.systemId = w.groups.SystemLiteralOnly : (L.systemId = w.groups.SystemLiteral, L.publicId = w.groups.PubidLiteral), D.skip(w[0].length);
        } else if (f && D.substringStartsWithCaseInsensitive(a.SYSTEM)) {
          if (D.skip(a.SYSTEM.length), D.skipBlanks() < 1) return N.fatalError("Expected whitespace after " + a.SYSTEM + " at position " + D.getIndex());
          if (L.systemId = D.getMatch(a.ABOUT_LEGACY_COMPAT_SystemLiteral), !L.systemId) return N.fatalError("Expected " + a.ABOUT_LEGACY_COMPAT + " in single or double quotes after " + a.SYSTEM + " at position " + D.getIndex());
        }
        return f && L.systemId && !a.ABOUT_LEGACY_COMPAT_SystemLiteral.test(L.systemId) && N.warning("Unexpected doctype.systemId in HTML document at position " + D.getIndex()), f || (D.skipBlanks(), L.internalSubset = re(D, N)), D.skipBlanks(), D.char() !== ">" ? N.fatalError("doctype not terminated with > at position " + D.getIndex()) : (D.skip(1), T.startDTD(L.name, L.publicId, L.systemId, L.internalSubset), T.endDTD(), D.getIndex());
      }
      default:
        return N.fatalError('Not well-formed XML starting with "<!" at position ' + A);
    }
  }
  function ie(m, A, T, N) {
    var f = m.substring(A).match(a.PI);
    if (!f) return N.fatalError("Invalid processing instruction starting at position " + A);
    if (f[1].toLowerCase() === "xml") {
      if (A > 0) return N.fatalError("processing instruction at position " + A + " is an xml declaration which is only at the start of the document");
      if (!a.XMLDecl.test(m.substring(A))) return N.fatalError("xml declaration is not well-formed");
    }
    return T.processingInstruction(f[1], f[2]), A + f[0].length;
  }
  function Ne() {
    this.attributeNames = /* @__PURE__ */ Object.create(null);
  }
  Ne.prototype = { setTagName: function(m) {
    if (!a.QName_exact.test(m)) throw new Error("invalid tagName:" + m);
    this.tagName = m;
  }, addValue: function(m, A, T) {
    if (!a.QName_exact.test(m)) throw new Error("invalid attribute:" + m);
    this.attributeNames[m] = this.length, this[this.length++] = { qName: m, value: A, offset: T };
  }, length: 0, getLocalName: function(m) {
    return this[m].localName;
  }, getLocator: function(m) {
    return this[m].locator;
  }, getQName: function(m) {
    return this[m].qName;
  }, getURI: function(m) {
    return this[m].uri;
  }, getValue: function(m) {
    return this[m].value;
  } }, r.XMLReader = _, r.parseUtils = oe, r.parseDoctypeCommentOrCData = De;
}), hr = st((r) => {
  "use strict";
  var o = Et(), a = Pt(), d = St(), l = pr(), h = mr(), i = a.DOMImplementation, b = o.hasDefaultHTMLNamespace, I = o.isHTMLMimeType, H = o.isValidMimeType, X = o.MIME_TYPE, B = o.NAMESPACE, c = d.ParseError, E = h.XMLReader;
  function M(g) {
    return g.replace(/\r[\n\u0085]/g, `
`).replace(/[\r\u0085\u2028\u2029]/g, `
`);
  }
  function Y(g) {
    if (g = g || {}, g.locator === void 0 && (g.locator = !0), this.assign = g.assign || o.assign, this.domHandler = g.domHandler || j, this.onError = g.onError || g.errorHandler, g.errorHandler && typeof g.errorHandler != "function") throw new TypeError("errorHandler object is no longer supported, switch to onError!");
    g.errorHandler && g.errorHandler("warning", "The `errorHandler` option has been deprecated, use `onError` instead!", this), this.normalizeLineEndings = g.normalizeLineEndings || M, this.locator = !!g.locator, this.xmlns = this.assign(/* @__PURE__ */ Object.create(null), g.xmlns);
  }
  Y.prototype.parseFromString = function(g, C) {
    if (!H(C)) throw new TypeError('DOMParser.parseFromString: the provided mimeType "' + C + '" is not valid.');
    var k = this.assign(/* @__PURE__ */ Object.create(null), this.xmlns), Z = l.XML_ENTITIES, oe = k[""] || null;
    b(C) ? (Z = l.HTML_ENTITIES, oe = B.HTML) : C === X.XML_SVG_IMAGE && (oe = B.SVG), k[""] = oe, k.xml = k.xml || B.XML;
    var re = new this.domHandler({ mimeType: C, defaultNamespace: oe, onError: this.onError }), De = this.locator ? {} : void 0;
    this.locator && re.setDocumentLocator(De);
    var ie = new E();
    ie.errorHandler = re, ie.domBuilder = re;
    var Ne = !o.isHTMLMimeType(C);
    return Ne && typeof g != "string" && ie.errorHandler.fatalError("source is not a string"), ie.parse(this.normalizeLineEndings(String(g)), k, Z), re.doc.documentElement || ie.errorHandler.fatalError("missing root element"), re.doc;
  };
  function j(g) {
    var C = g || {};
    this.mimeType = C.mimeType || X.XML_APPLICATION, this.defaultNamespace = C.defaultNamespace || null, this.cdata = !1, this.currentElement = void 0, this.doc = void 0, this.locator = void 0, this.onError = C.onError;
  }
  function z(g, C) {
    C.lineNumber = g.lineNumber, C.columnNumber = g.columnNumber;
  }
  j.prototype = { startDocument: function() {
    var g = new i();
    this.doc = I(this.mimeType) ? g.createHTMLDocument(!1) : g.createDocument(this.defaultNamespace, "");
  }, startElement: function(g, C, k, Z) {
    var oe = this.doc, re = oe.createElementNS(g, k || C), De = Z.length;
    K(this, re), this.currentElement = re, this.locator && z(this.locator, re);
    for (var ie = 0; ie < De; ie++) {
      var g = Z.getURI(ie), Ne = Z.getValue(ie), k = Z.getQName(ie), m = oe.createAttributeNS(g, k);
      this.locator && z(Z.getLocator(ie), m), m.value = m.nodeValue = Ne, re.setAttributeNode(m);
    }
  }, endElement: function(g, C, k) {
    this.currentElement = this.currentElement.parentNode;
  }, startPrefixMapping: function(g, C) {
  }, endPrefixMapping: function(g) {
  }, processingInstruction: function(g, C) {
    var k = this.doc.createProcessingInstruction(g, C);
    this.locator && z(this.locator, k), K(this, k);
  }, ignorableWhitespace: function(g, C, k) {
  }, characters: function(g, C, k) {
    if (g = _.apply(this, arguments), g) {
      if (this.cdata) var Z = this.doc.createCDATASection(g);
      else var Z = this.doc.createTextNode(g);
      this.currentElement ? this.currentElement.appendChild(Z) : /^\s*$/.test(g) && this.doc.appendChild(Z), this.locator && z(this.locator, Z);
    }
  }, skippedEntity: function(g) {
  }, endDocument: function() {
    this.doc.normalize();
  }, setDocumentLocator: function(g) {
    g && (g.lineNumber = 0), this.locator = g;
  }, comment: function(g, C, k) {
    g = _.apply(this, arguments);
    var Z = this.doc.createComment(g);
    this.locator && z(this.locator, Z), K(this, Z);
  }, startCDATA: function() {
    this.cdata = !0;
  }, endCDATA: function() {
    this.cdata = !1;
  }, startDTD: function(g, C, k, Z) {
    var oe = this.doc.implementation;
    if (oe && oe.createDocumentType) {
      var re = oe.createDocumentType(g, C, k, Z);
      this.locator && z(this.locator, re), K(this, re), this.doc.doctype = re;
    }
  }, reportError: function(g, C) {
    if (typeof this.onError == "function") try {
      this.onError(g, C, this);
    } catch (k) {
      throw new c("Reporting " + g + ' "' + C + '" caused ' + k, this.locator);
    }
    else console.error("[xmldom " + g + "]	" + C, F(this.locator));
  }, warning: function(g) {
    this.reportError("warning", g);
  }, error: function(g) {
    this.reportError("error", g);
  }, fatalError: function(g, C) {
    throw this.reportError("fatalError", g), new c(g, this.locator, C);
  } };
  function F(g) {
    if (g) return `
@#[line:` + g.lineNumber + ",col:" + g.columnNumber + "]";
  }
  function _(g, C, k) {
    return typeof g == "string" ? g.substr(C, k) : g.length >= C + k || C ? new java.lang.String(g, C, k) + "" : g;
  }
  "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(g) {
    j.prototype[g] = function() {
      return null;
    };
  });
  function K(g, C) {
    g.currentElement ? g.currentElement.appendChild(C) : g.doc.appendChild(C);
  }
  function W(g) {
    if (g === "error") throw "onErrorStopParsing";
  }
  function le() {
    throw "onWarningStopParsing";
  }
  r.__DOMHandler = j, r.DOMParser = Y, r.normalizeLineEndings = M, r.onErrorStopParsing = W, r.onWarningStopParsing = le;
}), fr = st((r) => {
  "use strict";
  var o = Et();
  r.assign = o.assign, r.hasDefaultHTMLNamespace = o.hasDefaultHTMLNamespace, r.isHTMLMimeType = o.isHTMLMimeType, r.isValidMimeType = o.isValidMimeType, r.MIME_TYPE = o.MIME_TYPE, r.NAMESPACE = o.NAMESPACE;
  var a = St();
  r.DOMException = a.DOMException, r.DOMExceptionName = a.DOMExceptionName, r.ExceptionCode = a.ExceptionCode, r.ParseError = a.ParseError;
  var d = Pt();
  r.Attr = d.Attr, r.CDATASection = d.CDATASection, r.CharacterData = d.CharacterData, r.Comment = d.Comment, r.Document = d.Document, r.DocumentFragment = d.DocumentFragment, r.DocumentType = d.DocumentType, r.DOMImplementation = d.DOMImplementation, r.Element = d.Element, r.Entity = d.Entity, r.EntityReference = d.EntityReference, r.LiveNodeList = d.LiveNodeList, r.NamedNodeMap = d.NamedNodeMap, r.Node = d.Node, r.NodeList = d.NodeList, r.Notation = d.Notation, r.ProcessingInstruction = d.ProcessingInstruction, r.Text = d.Text, r.XMLSerializer = d.XMLSerializer;
  var l = hr();
  r.DOMParser = l.DOMParser, r.normalizeLineEndings = l.normalizeLineEndings, r.onErrorStopParsing = l.onErrorStopParsing, r.onWarningStopParsing = l.onWarningStopParsing;
});
function gr(r) {
  return r.replace(/\bxlink:href=/g, "href=").replace(/\bxhtml:src=/g, "src=").replace(/\bsvg:width=/g, "width=").replace(/\bsvg:height=/g, "height=").replace(/<xhtml:img\b/g, "<img").replace(/<\/xhtml:img>/g, "</img>");
}
async function qt(r) {
  if (typeof DOMParser < "u") return new DOMParser().parseFromString(r, "text/xml");
  try {
    let { DOMParser: o } = await Promise.resolve().then(() => dr(fr(), 1));
    return new o().parseFromString(r, "text/xml");
  } catch {
    throw new Error("XML parsing requires @xmldom/xmldom in Node.js. Install it with: npm install @xmldom/xmldom");
  }
}
function gt(r) {
  return r ? (r.textContent || r.nodeValue || "").trim() : "";
}
function Ae(r, o, a) {
  return r ? a ? r.getAttributeNS(a, o) || r.getAttribute(o) || null : r.getAttribute(o) || null : null;
}
function Ze(r, o) {
  if (!r || !r.childNodes) return [];
  let a = [];
  for (let d = 0; d < r.childNodes.length; d++) {
    let l = r.childNodes[d];
    if (l.nodeType === 1) {
      let h = l.localName || l.nodeName.replace(/^.*:/, "");
      (!o || h === o) && a.push(l);
    }
  }
  return a;
}
function Qe(r, o) {
  return Ze(r, o)[0] || null;
}
var Dt = { "priority-1": 1, "priority-2": 2, "priority-3": 3, "priority-4": 4, "priority-5": 5, "priority-6": 6, "priority-7": 7, "priority-8": 8, "priority-9": 9 }, vt = { "task-start": 1, "task-oct": 2, "task-quarter": 3, "task-3oct": 4, "task-half": 5, "task-5oct": 6, "task-3quar": 7, "task-7oct": 8, "task-done": 9, "task-pause": 10 };
Object.fromEntries(Object.entries(Dt).map(([r, o]) => [o, r]));
Object.fromEntries(Object.entries(vt).map(([r, o]) => [o, r]));
var Ut = () => ({ root: { data: { text: "" }, children: [] }, template: "default", theme: "fresh-blue", version: "1.4.43" });
async function Er(r, o = {}) {
  let a = o.hideEmptyValue !== !1, d = gr(r), l = (await qt(d)).documentElement, h = Ze(l, "sheet");
  if (h.length === 0) throw new Error("XMind 8: No sheets found in content.xml");
  let i = null;
  o.commentsXml && (i = await Dr(o.commentsXml));
  let b = o.resources || null, I = [];
  for (let H of h) {
    let X = Ut();
    X.title = Ae(H, "name") || gt(Qe(H, "title")) || "Sheet";
    let B = Qe(H, "topic");
    if (B && (X.root = Lt(B, i, a, b)), I.push(X), o.firstSheetOnly) break;
  }
  return I;
}
function xr(r, o) {
  if (!o || !r) return r;
  let a = r.replace(/^xap:/, ""), d = o[a];
  if (!d) return r;
  let l = a.split(".").pop().toLowerCase(), h = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", bmp: "image/bmp" }[l] || "image/png", i = "";
  for (let b = 0; b < d.length; b++) i += String.fromCharCode(d[b]);
  return `data:${h};base64,${btoa(i)}`;
}
function Lt(r, o, a, d = null) {
  let l = { data: {}, children: [] }, h = l.data, i = Ae(r, "id"), b = Qe(r, "title");
  h.text = gt(b) || "";
  let I = Ae(r, "href");
  I && (I.startsWith("xap:attachments") || I.startsWith("xap:resources") ? (h.hyperlink = I, h.attachment = !0) : I.startsWith("xmind:") || I.startsWith("#") ? (h.hyperlink = I, h.internalLink = !0) : h.hyperlink = I);
  let H = Qe(r, "notes");
  if (H) {
    let j = Qe(H, "plain");
    j ? h.note = gt(j) : h.note = br(H);
  }
  let X = Qe(r, "labels");
  if (X) {
    let j = Ze(X, "label");
    j.length > 0 && (h.label = j.map((z) => gt(z)).filter(Boolean));
  }
  let B = Qe(r, "marker-refs");
  if (B) {
    let j = Ze(B, "marker-ref"), z = [];
    for (let F of j) {
      let _ = Ae(F, "marker-id");
      _ && (Dt[_] !== void 0 ? h.priority = Dt[_] : vt[_] !== void 0 ? h.progress = vt[_] : z.push(_));
    }
    z.length > 0 && (h.markers = z);
  }
  let c = Ar(r);
  c && (h.image = xr(c.src, d), (c.width || c.height) && (h.imageSize = {}, c.width && (h.imageSize.width = c.width), c.height && (h.imageSize.height = c.height)));
  let E = Ae(r, "style-id");
  E && (h.style = { "xmind-style-id": E }), Ae(r, "branch") === "folded" && (h.expandState = "collapse");
  let M = Ae(r, "structure-class");
  M && (h["xmind-structure"] = M), o && i && o[i] && (h.comment = o[i]);
  let Y = Qe(r, "children");
  if (Y) {
    let j = Ze(Y, "topics");
    for (let z of j) {
      let F = Ae(z, "type");
      if (F === "attached" || F === null) for (let _ of Ze(z, "topic")) l.children.push(Lt(_, o, a, d));
      else if (F === "detached") for (let _ of Ze(z, "topic")) {
        let K = Lt(_, o, a, d);
        K.data["xmind-detached"] = !0, l.children.push(K);
      }
      else if (F === "callout") {
        let _ = Ze(z, "topic").map((K) => gt(Qe(K, "title"))).filter(Boolean);
        if (_.length > 0) {
          let K = h.note ? h.note + `

` : "";
          h.note = K + _.join(`
`);
        }
      }
    }
  }
  if (a) for (let j of Object.keys(h)) {
    if (j === "text") continue;
    let z = h[j];
    (z == null || z === "" || Array.isArray(z) && z.length === 0) && delete h[j];
  }
  return l;
}
function br(r) {
  let o = [];
  function a(d) {
    if (d) {
      if (d.nodeType === 3) {
        let l = (d.nodeValue || "").trim();
        l && o.push(l);
      }
      if (d.childNodes) for (let l = 0; l < d.childNodes.length; l++) a(d.childNodes[l]);
    }
  }
  return a(r), o.join(`
`).trim();
}
function Ar(r) {
  for (let o of Ze(r)) {
    let a = (o.localName || o.nodeName || "").replace(/^.*:/, "");
    if (a === "image") {
      let d = Ae(o, "href") || Ae(o, "src");
      if (!d) continue;
      let l = parseInt(Ae(o, "width") || "", 10) || void 0, h = parseInt(Ae(o, "height") || "", 10) || void 0;
      return { src: d, width: l, height: h };
    }
    if (a === "img") {
      let d = Ae(o, "src");
      if (!d) continue;
      let l = parseInt(Ae(o, "width") || "", 10) || void 0, h = parseInt(Ae(o, "height") || "", 10) || void 0;
      return { src: d, width: l, height: h };
    }
  }
  return null;
}
async function Dr(r) {
  if (!r || !r.trim()) return null;
  try {
    let o = (await qt(r)).documentElement, a = Ze(o, "comment"), d = {};
    for (let l of a) {
      let h = Ae(l, "object-id");
      if (!h) continue;
      let i = Ae(l, "author") || "", b = Qe(l, "content"), I = gt(b);
      d[h] || (d[h] = []), d[h].push({ author: i, content: I });
    }
    return d;
  } catch {
    return null;
  }
}
function vr(r, o = {}) {
  let a = typeof r == "string" ? JSON.parse(r) : r;
  if (!Array.isArray(a)) throw new Error("XMind 2020: content.json must be an array of sheets");
  let d = o.hideEmptyValue !== !1, l = o.resources || null, h = [];
  for (let i of a) {
    let b = Ut();
    b.title = i.title || "Sheet";
    let I = i.rootTopic;
    if (I && (b.root = Ct(I, d, l)), h.push(b), o.firstSheetOnly) break;
  }
  return h;
}
function wr(r, o) {
  if (!o || !r) return r;
  let a = r.replace(/^xap:/, ""), d = o[a];
  if (!d) return r;
  let l = a.split(".").pop().toLowerCase(), h = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", bmp: "image/bmp" }[l] || "image/png", i = "";
  for (let I = 0; I < d.length; I++) i += String.fromCharCode(d[I]);
  let b = btoa(i);
  return `data:${h};base64,${b}`;
}
function Ct(r, o = !0, a = null) {
  let d = { data: {}, children: [] }, l = d.data;
  if (l.text = r.title || "", r.href && (l.hyperlink = r.href), r.notes && (r.notes.plain && r.notes.plain.content ? l.note = r.notes.plain.content : r.notes.realHTML && r.notes.realHTML.content && (l.note = yr(r.notes.realHTML.content))), Array.isArray(r.labels) && r.labels.length > 0 && (l.label = r.labels.filter(Boolean)), Array.isArray(r.markers) && r.markers.length > 0) {
    let i = [];
    for (let b of r.markers) {
      let I = b.markerId || b.id || "";
      I && (Dt[I] !== void 0 ? l.priority = Dt[I] : vt[I] !== void 0 ? l.progress = vt[I] : i.push(I));
    }
    i.length > 0 && (l.markers = i);
  }
  if (r.image) {
    let i = r.image.src || r.image.url || "";
    if (i) {
      l.image = wr(i, a);
      let b = r.image.width, I = r.image.height;
      l.imageSize = { width: b || 200, height: I || 200 };
    }
  }
  let h = r.styleId || r.style && r.style.id;
  if (h && (l.style = { "xmind-style-id": h }), r.style && r.style.properties) {
    l.style || (l.style = {});
    let i = r.style.properties;
    i["fo:color"] && (l.style.color = i["fo:color"]), i["fo:background-color"] && (l.style.background = i["fo:background-color"]), i["fo:font-size"] && (l.style.fontSize = i["fo:font-size"]), i["fo:font-weight"] && (l.style.fontWeight = i["fo:font-weight"]), i["fo:font-style"] && (l.style.fontStyle = i["fo:font-style"]), i["line-color"] && (l.style.lineColor = i["line-color"]), i["line-width"] && (l.style.lineWidth = i["line-width"]), i["shape-class"] && (l.style.shapeClass = i["shape-class"]);
  }
  if (r.branch === "folded" && (l.expandState = "collapse"), r.structureClass && (l["xmind-structure"] = r.structureClass), r.children) {
    if (Array.isArray(r.children.attached)) for (let i of r.children.attached) d.children.push(Ct(i, o, a));
    if (Array.isArray(r.children.detached)) for (let i of r.children.detached) {
      let b = Ct(i, o, a);
      b.data["xmind-detached"] = !0, d.children.push(b);
    }
    if (Array.isArray(r.children.summary)) for (let i of r.children.summary) {
      let b = Ct(i, o, a);
      b.data["xmind-summary"] = !0, d.children.push(b);
    }
    if (Array.isArray(r.children.callout) && r.children.callout.length > 0) {
      let i = r.children.callout.map((b) => (b.title || "").trim()).filter(Boolean);
      if (i.length > 0) {
        let b = l.note ? l.note + `

` : "";
        l.note = b + i.join(`
`);
      }
    }
  }
  if (o) for (let i of Object.keys(l)) {
    if (i === "text") continue;
    let b = l[i];
    (b == null || b === "" || Array.isArray(b) && b.length === 0) && delete l[i];
  }
  return d;
}
function yr(r) {
  return r ? r.replace(/<br\s*\/?>/gi, `
`).replace(/<\/p>/gi, `
`).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ").trim() : "";
}
const Ht = 236, Nr = 260, Cr = 112, Mt = 24, ot = 44, Tr = 1800, Sr = 5, Ir = 180, Br = 0.08, Ft = 56, _r = 0.12, Or = 42, Lr = 96, Mr = 120, zt = "xmind-pan-exclude", Fr = `
.xmind-viewer{height:100%;min-height:0;display:flex;flex-direction:column;--xmind-sidebar-width:252px;--xmind-sidebar-padding:10px;--xmind-stats-gap:6px;--xmind-stats-margin:8px;--xmind-stats-padding:7px 8px;--xmind-stats-radius:9px;--xmind-stats-label-size:10px;--xmind-stats-value-size:14px;--xmind-outline-gap:2px;--xmind-outline-row-height:28px;--xmind-outline-font-size:13px;--xmind-outline-radius:7px;--xmind-outline-text:#334155;--xmind-outline-hover-bg:rgba(33,163,102,.1);--xmind-outline-hover-text:#0f766e;--xmind-outline-active-bg:rgba(33,163,102,.15);--xmind-outline-active-text:#0b7658;background:#eef3f7;color:#172033}
.xmind-viewer[data-viewer-density='compact']{--xmind-sidebar-width:232px;--xmind-sidebar-padding:7px;--xmind-stats-gap:4px;--xmind-stats-margin:6px;--xmind-stats-padding:5px 6px;--xmind-stats-radius:7px;--xmind-stats-label-size:9px;--xmind-stats-value-size:12px;--xmind-outline-gap:1px;--xmind-outline-row-height:26px;--xmind-outline-font-size:12px;--xmind-outline-radius:6px}
.xmind-viewer *{box-sizing:border-box}
.xmind-toolbar{min-height:62px;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 16px;border-bottom:1px solid rgba(23,32,51,.08);background:#fff}
.xmind-title{min-width:0}.xmind-title span{color:#159365;font-size:12px;font-weight:900}.xmind-title strong{display:block;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:18px}
.xmind-actions{display:flex;align-items:center;gap:8px}.xmind-actions button{min-width:34px;min-height:30px;border:0;border-radius:8px;background:rgba(15,23,42,.06);color:#26364d;cursor:pointer;font-size:12px;font-weight:900}.xmind-actions button:hover{background:rgba(33,163,102,.14);color:#0f8f62}.xmind-actions span{min-width:48px;color:#64748b;text-align:center;font-size:12px;font-weight:900}
.xmind-tabs{display:flex;min-height:46px;gap:8px;align-items:center;overflow:auto;padding:8px 12px;border-bottom:1px solid rgba(23,32,51,.08);background:#f8fafc}
.xmind-tabs button{min-height:30px;max-width:220px;flex:0 0 auto;border:1px solid rgba(148,163,184,.28);border-radius:999px;padding:0 12px;background:#fff;color:#475569;cursor:pointer;font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.xmind-tabs button.active{border-color:rgba(33,163,102,.35);background:rgba(33,163,102,.12);color:#0f8f62}
.xmind-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(210px,var(--xmind-sidebar-width)) minmax(0,1fr)}
.xmind-sidebar{min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-gutter:stable;border-right:1px solid rgba(23,32,51,.08);background:rgba(255,255,255,.72);padding:var(--xmind-sidebar-padding)}
.xmind-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--xmind-stats-gap);margin-bottom:var(--xmind-stats-margin)}.xmind-stats div{min-width:0;border-radius:var(--xmind-stats-radius);background:#fff;padding:var(--xmind-stats-padding);box-shadow:inset 0 0 0 1px rgba(23,32,51,.06)}.xmind-stats span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#718096;font-size:var(--xmind-stats-label-size);font-weight:650;line-height:1.3}.xmind-stats strong{display:block;margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--xmind-stats-value-size);line-height:1.25;color:#172033}
.xmind-outline{display:flex;flex-direction:column;gap:var(--xmind-outline-gap)}.xmind-outline button{display:block;appearance:none;width:100%;min-height:var(--xmind-outline-row-height);border:0;border-radius:var(--xmind-outline-radius);padding:0 8px;background:transparent;color:var(--xmind-outline-text);cursor:pointer;font-family:inherit;font-size:var(--xmind-outline-font-size);font-weight:600;line-height:1.25;letter-spacing:-.01em;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.xmind-outline button:hover{background:var(--xmind-outline-hover-bg);color:var(--xmind-outline-hover-text)}.xmind-outline button.active{background:var(--xmind-outline-active-bg);color:var(--xmind-outline-active-text)}.xmind-outline button:focus-visible{outline:2px solid rgba(20,148,105,.42);outline-offset:-2px}
.xmind-stage{position:relative;min-width:0;min-height:0;overflow:hidden;cursor:grab;touch-action:none;overscroll-behavior:contain;user-select:none;-webkit-user-select:none;-webkit-user-drag:none;-webkit-tap-highlight-color:transparent;contain:layout paint;background:linear-gradient(90deg,rgba(15,23,42,.04) 1px,transparent 1px),linear-gradient(180deg,rgba(15,23,42,.04) 1px,transparent 1px),#f3f7fb;background-size:32px 32px;outline:none}
.xmind-stage *{touch-action:none;-webkit-user-drag:none}
.xmind-stage:focus-visible{box-shadow:inset 0 0 0 2px rgba(59,130,246,.42)}
.xmind-stage:active{cursor:grabbing}
.xmind-stage.is-panning,.xmind-stage.is-space-panning,.xmind-stage.is-panning *,.xmind-stage.is-space-panning *{cursor:grabbing!important;user-select:none}
.xmind-zoom-box{position:absolute;inset:0;transform-origin:top left;will-change:transform;cursor:inherit}.xmind-surface{position:absolute;left:0;top:0;transform-origin:top left;will-change:transform;cursor:inherit}.xmind-edges{position:absolute;inset:0;overflow:visible;pointer-events:none}.xmind-edges path{fill:none;stroke:#9db2c7;stroke-width:2.2;stroke-linecap:round}
.xmind-node{position:absolute;width:236px;min-height:58px;border:1px solid rgba(15,23,42,.1);border-radius:14px;padding:12px 12px 10px;background:#fff;box-shadow:0 12px 28px rgba(23,32,51,.11);color:#172033;cursor:grab;user-select:none;-webkit-user-select:none}
.xmind-node:active,.xmind-stage.is-panning .xmind-node{cursor:grabbing}
.xmind-node.root{width:260px;border-color:rgba(33,163,102,.28);background:linear-gradient(135deg,#effdf5,#fff);box-shadow:0 18px 38px rgba(33,163,102,.16)}
.xmind-node.detached{border-style:dashed}.xmind-node.summary{background:#fff8e7}.xmind-node.callout{background:#eef6ff}
.xmind-node h3{margin:0;color:#172033;font-size:14px;line-height:1.35;word-break:break-word}.xmind-node.root h3{font-size:16px}
.xmind-badges,.xmind-labels{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.xmind-badges span,.xmind-labels span{max-width:100%;border-radius:999px;padding:3px 7px;font-size:11px;font-weight:800;line-height:1.3}.xmind-badges span{background:#eef6f7;color:#0b7480}.xmind-labels span{background:#edf2ff;color:#3557a5}
.xmind-note{margin:8px 0 0;color:#64748b;font-size:12px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.xmind-link{display:block;margin-top:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#0f766e;font-size:12px;font-weight:800;text-decoration:none;cursor:pointer}.xmind-image{display:block;max-width:100%;max-height:96px;margin-top:8px;border-radius:8px;object-fit:contain;background:#f8fafc}
.xmind-stage.is-panning .xmind-link{pointer-events:none}
.xmind-state{position:absolute;inset:0;z-index:4;display:flex;align-items:center;justify-content:center;padding:24px;color:#64748b;font-weight:800;text-align:center;background:rgba(238,243,247,.88)}.xmind-state[hidden]{display:none!important}.xmind-state.error{color:#b42318}
[data-viewer-theme='dark'] .xmind-viewer{--xmind-outline-text:#cbd5e1;--xmind-outline-hover-bg:rgba(52,211,153,.11);--xmind-outline-hover-text:#a7f3d0;--xmind-outline-active-bg:rgba(52,211,153,.17);--xmind-outline-active-text:#d1fae5;background:#111827;color:#e5eef8}
[data-viewer-theme='dark'] .xmind-toolbar,[data-viewer-theme='dark'] .xmind-tabs,[data-viewer-theme='dark'] .xmind-sidebar{border-color:rgba(139,148,158,.2);background:#111827;color:#e5eef8}
[data-viewer-theme='dark'] .xmind-actions button,[data-viewer-theme='dark'] .xmind-tabs button,[data-viewer-theme='dark'] .xmind-stats div{border-color:rgba(139,148,158,.24);background:#1f2937;color:#cbd5e1;box-shadow:none}
[data-viewer-theme='dark'] .xmind-title strong,[data-viewer-theme='dark'] .xmind-stats strong{color:#e5eef8}
[data-viewer-theme='dark'] .xmind-actions span,[data-viewer-theme='dark'] .xmind-stats span{color:#94a3b8}
[data-viewer-theme='dark'] .xmind-stage{background:linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(180deg,rgba(148,163,184,.08) 1px,transparent 1px),#0d1117;background-size:32px 32px}
[data-viewer-theme='dark'] .xmind-edges path{stroke:#50647a}
[data-viewer-theme='dark'] .xmind-node{border-color:rgba(139,148,158,.26);background:#161b22;color:#e6edf3;box-shadow:0 14px 32px rgba(0,0,0,.36)}
[data-viewer-theme='dark'] .xmind-node.root{border-color:rgba(52,211,153,.35);background:linear-gradient(135deg,#123128,#161b22)}
[data-viewer-theme='dark'] .xmind-node.summary{background:#2a2416}[data-viewer-theme='dark'] .xmind-node.callout{background:#14283d}
[data-viewer-theme='dark'] .xmind-node h3{color:#f0f6fc}[data-viewer-theme='dark'] .xmind-note{color:#9aa7b8}[data-viewer-theme='dark'] .xmind-image{background:#21262d}
[data-viewer-theme='dark'] .xmind-state{background:rgba(13,17,23,.9);color:#cbd5e1}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .xmind-viewer{--xmind-outline-text:#cbd5e1;--xmind-outline-hover-bg:rgba(52,211,153,.11);--xmind-outline-hover-text:#a7f3d0;--xmind-outline-active-bg:rgba(52,211,153,.17);--xmind-outline-active-text:#d1fae5;background:#111827;color:#e5eef8}[data-viewer-theme='system'] .xmind-toolbar,[data-viewer-theme='system'] .xmind-tabs,[data-viewer-theme='system'] .xmind-sidebar{border-color:rgba(139,148,158,.2);background:#111827;color:#e5eef8}[data-viewer-theme='system'] .xmind-actions button,[data-viewer-theme='system'] .xmind-tabs button,[data-viewer-theme='system'] .xmind-stats div{border-color:rgba(139,148,158,.24);background:#1f2937;color:#cbd5e1;box-shadow:none}[data-viewer-theme='system'] .xmind-title strong,[data-viewer-theme='system'] .xmind-stats strong{color:#e5eef8}[data-viewer-theme='system'] .xmind-actions span,[data-viewer-theme='system'] .xmind-stats span{color:#94a3b8}[data-viewer-theme='system'] .xmind-stage{background:linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(180deg,rgba(148,163,184,.08) 1px,transparent 1px),#0d1117;background-size:32px 32px}[data-viewer-theme='system'] .xmind-edges path{stroke:#50647a}[data-viewer-theme='system'] .xmind-node{border-color:rgba(139,148,158,.26);background:#161b22;color:#e6edf3;box-shadow:0 14px 32px rgba(0,0,0,.36)}[data-viewer-theme='system'] .xmind-node.root{border-color:rgba(52,211,153,.35);background:linear-gradient(135deg,#123128,#161b22)}[data-viewer-theme='system'] .xmind-node.summary{background:#2a2416}[data-viewer-theme='system'] .xmind-node.callout{background:#14283d}[data-viewer-theme='system'] .xmind-node h3{color:#f0f6fc}[data-viewer-theme='system'] .xmind-note{color:#9aa7b8}[data-viewer-theme='system'] .xmind-image{background:#21262d}[data-viewer-theme='system'] .xmind-state{background:rgba(13,17,23,.9);color:#cbd5e1}}
@media (pointer:coarse){.xmind-viewer{--xmind-outline-row-height:36px;--xmind-outline-font-size:13px}}
@media (max-width:860px){.xmind-body{grid-template-columns:1fr}.xmind-sidebar{display:none}.xmind-toolbar{align-items:flex-start;flex-direction:column}.xmind-actions{width:100%;justify-content:flex-end}}
`, Rr = () => {
  const r = document.createElement("style");
  return r.textContent = Fr, r;
}, ee = (r, o, a) => {
  const d = document.createElement(r);
  return o && (d.className = o), a !== void 0 && (d.textContent = a), d;
}, ft = (r) => Math.min(2.5, Math.max(0.25, Number(r.toFixed(2)))), Ot = (r) => Array.isArray(r) ? r : [], ut = (r, o = "") => typeof r == "string" && r.trim() ? r.trim() : o, kr = (r, o = 220) => r.length > o ? `${r.slice(0, o - 1)}...` : r, Pr = (r) => {
  let a = 34 + Math.max(1, Math.ceil(r.title.length / 22)) * 18;
  return (r.labels.length || r.markers.length || r.priority || r.progress || r.collapsed || r.detached || r.summary || r.callout) && (a += 28), r.note && (a += Math.min(60, 18 + Math.ceil(r.note.length / 34) * 16)), r.hyperlink && (a += 24), r.image && (a += 96), Math.max(58, a);
}, Vt = (r, o, a, d) => {
  d.value += 1;
  const l = r.data || {}, h = d.value >= Tr ? [] : Ot(r.children).map((b, I) => Vt(b, o + 1, `${a}.${I + 1}`, d)), i = {
    id: `xmind-node-${a.replace(/[^a-z0-9]+/gi, "-")}`,
    title: ut(l.text, o === 0 ? "Central Topic" : "Untitled Topic"),
    labels: Ot(l.label).map((b) => String(b)).filter(Boolean),
    markers: Ot(l.markers).map((b) => String(b)).filter(Boolean),
    note: ut(l.note),
    hyperlink: ut(l.hyperlink),
    image: ut(l.image),
    priority: typeof l.priority == "number" ? l.priority : void 0,
    progress: typeof l.progress == "number" ? l.progress : void 0,
    structure: ut(l["xmind-structure"]),
    collapsed: l.expandState === "collapse",
    detached: l["xmind-detached"] === !0,
    summary: l["xmind-summary"] === !0,
    callout: l["xmind-callout"] === !0,
    depth: o,
    children: h,
    x: 0,
    y: 0,
    width: o === 0 ? Nr : Ht,
    height: 0,
    subtreeHeight: 0
  };
  return i.height = Pr(i), i;
}, Tt = (r, o) => {
  o(r), r.children.forEach((a) => Tt(a, o));
}, Gt = (r) => {
  if (!r.children.length)
    return r.subtreeHeight = r.height, r.subtreeHeight;
  const o = r.children.reduce((a, d, l) => a + Gt(d) + (l > 0 ? Mt : 0), 0);
  return r.subtreeHeight = Math.max(r.height, o), r.subtreeHeight;
}, Yt = (r, o) => {
  if (r.x = ot + r.depth * (Ht + Cr), r.y = o + (r.subtreeHeight - r.height) / 2, !r.children.length)
    return;
  const a = r.children.reduce((l, h, i) => l + h.subtreeHeight + (i > 0 ? Mt : 0), 0);
  let d = o + (r.subtreeHeight - a) / 2;
  r.children.forEach((l) => {
    Yt(l, d), d += l.subtreeHeight + Mt;
  });
}, qr = (r, o) => {
  const a = { value: 0 }, d = Vt(r.root || { data: { text: r.title || `Sheet ${o + 1}` } }, 0, String(o + 1), a);
  Gt(d), Yt(d, ot);
  let l = 0, h = 0, i = 0;
  return Tt(d, (b) => {
    l = Math.max(l, b.depth), h = Math.max(h, b.x + b.width), i = Math.max(i, b.y + b.height);
  }), {
    title: ut(r.title, `Sheet ${o + 1}`),
    theme: ut(r.theme, "-"),
    template: ut(r.template, "-"),
    version: ut(r.version, "-"),
    root: d,
    nodeCount: a.value,
    maxDepth: l,
    width: Math.max(840, h + ot),
    height: Math.max(520, i + ot)
  };
}, Ur = async (r, o) => {
  const a = await jt.loadAsync(r), d = {}, l = [];
  a.forEach((I, H) => {
    H.dir || !I.startsWith("resources/") && !I.startsWith("attachments/") || l.push(H.async("uint8array").then((X) => {
      d[I] = X;
    }));
  }), await Promise.all(l);
  const h = {
    resources: Object.keys(d).length ? d : null
  }, i = a.file(/(^|\/)content\.json$/i)[0];
  if (i)
    return await vr(await i.async("text"), h);
  const b = a.file(/(^|\/)content\.xml$/i)[0];
  if (b) {
    const I = a.file(/(^|\/)comments\.xml$/i)[0];
    return await Er(await b.async("text"), {
      ...h,
      commentsXml: I ? await I.async("text") : void 0
    });
  }
  throw new Error(o);
}, Hr = (r, o) => {
  const a = [];
  return r.priority && a.push(`P${r.priority}`), r.progress && a.push(r.progress === 10 ? o("xmind.badge.paused") : `${Math.min(100, Math.round(r.progress / 9 * 100))}%`), r.collapsed && a.push(o("xmind.badge.collapsed")), r.detached && a.push(o("xmind.badge.floating")), r.summary && a.push(o("xmind.badge.summary")), r.callout && a.push(o("xmind.badge.callout")), r.markers.slice(0, 4).forEach((d) => a.push(d)), a;
}, zr = (r, o) => {
  const a = r.x + r.width, d = r.y + r.height / 2, l = o.x, h = o.y + o.height / 2, i = Math.max(48, (l - a) * 0.48);
  return `M${a} ${d} C${a + i} ${d}, ${l - i} ${h}, ${l} ${h}`;
}, Xt = (r, o) => {
  o.children.forEach((a) => {
    const d = document.createElementNS("http://www.w3.org/2000/svg", "path");
    d.setAttribute("d", zr(o, a)), r.append(d), Xt(r, a);
  });
}, Vr = (r, o, a, d) => {
  const l = ee("article", [
    "xmind-node",
    r.depth === 0 ? "root" : "",
    r.detached ? "detached" : "",
    r.summary ? "summary" : "",
    r.callout ? "callout" : ""
  ].filter(Boolean).join(" "));
  l.id = r.id, l.style.left = `${r.x}px`, l.style.top = `${r.y}px`, l.style.width = `${r.width}px`, l.style.minHeight = `${r.height}px`, l.append(ee("h3", void 0, r.title));
  const h = Hr(r, d);
  if (h.length) {
    const i = ee("div", "xmind-badges");
    h.forEach((b) => i.append(ee("span", void 0, b))), l.append(i);
  }
  if (r.labels.length) {
    const i = ee("div", "xmind-labels");
    r.labels.slice(0, 8).forEach((b) => i.append(ee("span", void 0, b))), l.append(i);
  }
  if (r.note && l.append(ee("p", "xmind-note", kr(r.note))), r.image)
    if (/^data:image\//i.test(r.image) || /^https?:\/\//i.test(r.image)) {
      const i = document.createElement("img");
      i.className = "xmind-image", i.alt = r.title, i.src = r.image, i.draggable = !1, l.append(i);
    } else
      l.append(d.text(ee("p", "xmind-note"), "xmind.imageResource", { name: r.image }));
  if (r.hyperlink) {
    const i = document.createElement("a");
    i.className = `xmind-link ${zt}`, i.textContent = r.hyperlink, i.href = r.hyperlink.startsWith("http") ? r.hyperlink : "#", i.target = "_blank", i.rel = "noreferrer", i.draggable = !1, l.append(i);
  }
  return l.addEventListener("click", (i) => {
    if (a()) {
      i.preventDefault(), i.stopPropagation();
      return;
    }
    o(r);
  }), l;
};
async function jr(r, o, a = "xmind", d) {
  var l, h;
  const i = $t(d?.i18n || d?.options), b = tr(), I = rr();
  let H = "loading", X = () => "", B = 1, c = 0, E = 0, M = !1, Y = 0, j = [], z = !1, F = !1, _ = !1, K, W = null, le = !1, g = !1, C = null;
  const k = ee("section", "xmind-viewer");
  k.dataset.viewerDensity = Qt((h = (l = d?.options) === null || l === void 0 ? void 0 : l.ui) === null || h === void 0 ? void 0 : h.density), k.dataset.viewerZoomProvider = "xmind";
  const Z = ee("header", "xmind-toolbar"), oe = ee("div", "xmind-title");
  oe.append(ee("span", void 0, "XMIND MIND MAP"), ee("strong", void 0, d?.filename || "XMind"));
  const re = ee("div", "xmind-actions"), De = ee("button", void 0, "-"), ie = ee("span", void 0, "100%"), Ne = ee("button", void 0, "+"), m = i.text(ee("button", void 0), "xmind.toolbar.fit");
  [De, Ne, m].forEach((s) => {
    s.type = "button";
  }), i.attr(De, "title", "xmind.toolbar.zoomOut"), i.attr(Ne, "title", "xmind.toolbar.zoomIn"), i.attr(m, "title", "xmind.toolbar.fitTitle"), re.append(De, ie, Ne, m), Z.append(oe, re);
  const A = ee("nav", "xmind-tabs"), T = ee("div", "xmind-body"), N = ee("aside", "xmind-sidebar"), f = ee("main", "xmind-stage"), D = o.ownerDocument || document, v = D.defaultView || window;
  f.tabIndex = 0, f.setAttribute("role", "application"), i.bind(f, (s) => s.setAttribute("aria-label", i("ui.mindmap.ui.xmind.canvas.drag.to.pan.pinch.cd3061")), "aria-label"), f.setAttribute("aria-keyshortcuts", "Space ArrowLeft ArrowRight ArrowUp ArrowDown Control+0 Meta+0");
  const V = ee("div", "xmind-zoom-box"), L = ee("div", "xmind-surface"), w = i.text(ee("div", "xmind-state"), "xmind.state.loading");
  V.append(L), f.append(V, w), T.append(N, f), k.append(Z, A, T), o.replaceChildren(Rr(), k);
  const y = () => ({
    scale: B,
    label: `${Math.round(B * 100)}%`,
    canZoomIn: B < 2.5,
    canZoomOut: B > 0.25,
    canReset: B !== 1 || c !== 0 || E !== 0,
    minScale: 0.25,
    maxScale: 2.5
  }), q = () => {
    const s = j[Y];
    return {
      renderer: "mindmap",
      scale: B,
      zoom: y(),
      navigation: {
        mode: "sheet"
      },
      extra: {
        status: H,
        sheetIndex: Y,
        sheetTitle: s?.title,
        panX: c,
        panY: E,
        width: s?.width,
        height: s?.height
      }
    };
  }, U = (s, S = "viewer") => {
    const J = q();
    return !M && !g && I.emit(nr(J, { action: s, source: S })), J;
  }, pe = () => new Promise((s) => {
    v.requestAnimationFrame(() => s());
  }), ve = () => {
    const s = j[Y];
    if (!s)
      return;
    const S = Math.max(1, f.clientWidth), J = Math.max(1, f.clientHeight), G = s.width * B, $ = s.height * B, ue = (Ce, Ue) => {
      if (Ue <= Ce) {
        const e = (Ce - Ue) / 2, t = Math.max(Ir, Ce * 0.45);
        return {
          min: e - t,
          max: e + t
        };
      }
      const Be = Math.min(Math.max(Ft, Ce * Br), Math.max(Ft, Ue * 0.35));
      return {
        min: Be - Ue,
        max: Ce - Be
      };
    }, he = ue(S, G), Re = ue(J, $);
    c = Math.min(he.max, Math.max(he.min, c)), E = Math.min(Re.max, Math.max(Re.min, E));
  }, Ee = (s) => {
    if (!W)
      return;
    const S = W.getPan();
    c = Number.isFinite(S.x) ? S.x : c, E = Number.isFinite(S.y) ? S.y : E, B = ft(W.getScale()), ie.textContent = `${Math.round(B * 100)}%`, s && (_ = !0), b.emit(), s && U("pan", "user");
  }, ce = (s) => {
    le = !0;
    try {
      s();
    } finally {
      le = !1;
    }
    Ee(!1);
  }, te = () => {
    const s = j[Y];
    s && (V.style.width = `${s.width}px`, V.style.height = `${s.height}px`, L.style.width = `${s.width}px`, L.style.height = `${s.height}px`), ve(), L.style.transform = "", W ? ce(() => {
      W?.zoom(B, { animate: !1, force: !0 }), W?.pan(c, E, { animate: !1, force: !0 });
    }) : V.style.transform = `translate3d(${c}px, ${E}px, 0) scale(${B})`, ie.textContent = `${Math.round(B * 100)}%`;
  }, Ke = (s) => (_ = !0, B = ft(s), te(), b.emit(), U("zoom-change", "user"), y()), Ge = (s, S, J) => {
    const G = ft(s);
    if (G === B)
      return y();
    if (_ = !0, W)
      ce(() => {
        W?.zoomToPoint(G, { clientX: S, clientY: J }, { animate: !1, force: !0 });
      });
    else {
      const $ = f.getBoundingClientRect(), ue = S - $.left, he = J - $.top, Re = (ue - c) / B, Ce = (he - E) / B;
      B = G, c = ue - Re * B, E = he - Ce * B, te(), b.emit();
    }
    return U("zoom-change", "user"), y();
  }, Se = (s) => {
    const S = f.getBoundingClientRect();
    return Ge(s, S.left + S.width / 2, S.top + S.height / 2);
  }, P = (s = !1) => {
    const S = j[Y];
    if (!S)
      return y();
    _ = s ? !1 : _;
    const J = Math.max(1, f.clientWidth - ot), G = Math.max(1, f.clientHeight - ot), $ = Math.min(1, J / S.width, G / S.height);
    return B = ft($), c = (f.clientWidth - S.width * B) / 2, E = (f.clientHeight - S.height * B) / 2, te(), b.emit(), s && U("zoom-reset", "user"), y();
  }, ke = (s) => {
    var S, J;
    const G = j[Y];
    if (!G)
      return {
        applied: !1,
        mode: s.mode,
        resize: s.resize,
        source: s.source,
        reason: "not-ready",
        provider: "view-state"
      };
    const $ = Math.max(1, (s.viewportWidth || f.clientWidth) - ot), ue = Math.max(1, (s.viewportHeight || f.clientHeight) - ot), he = $ / G.width, Re = ue / G.height, Ce = Math.min(he, Re), Ue = (() => {
      switch (s.mode) {
        case "cover":
          return Math.max(he, Re);
        case "width":
          return he;
        case "height":
          return Re;
        case "actual":
          return 1;
        case "scale-down":
          return Math.min(1, Ce);
        default:
          return Ce;
      }
    })();
    B = ft(Math.min((S = s.maxScale) !== null && S !== void 0 ? S : 2.5, Math.max((J = s.minScale) !== null && J !== void 0 ? J : 0.25, Ue))), c = (f.clientWidth - G.width * B) / 2, E = (f.clientHeight - G.height * B) / 2, te(), b.emit();
    const Be = U("fit", s.source);
    return {
      applied: !0,
      mode: s.mode,
      resize: s.resize,
      scale: Be.scale,
      source: s.source,
      provider: "view-state",
      state: Be
    };
  }, xe = (s) => {
    _ = !0, c = f.clientWidth / 2 - (s.x + s.width / 2) * B, E = f.clientHeight / 2 - (s.y + s.height / 2) * B, te(), b.emit(), U("node-click", "user");
  }, se = (s) => {
    N.replaceChildren();
    const S = ee("div", "xmind-stats");
    [
      [i("xmind.stats.nodes"), s.nodeCount],
      [i("xmind.stats.depth"), s.maxDepth + 1],
      [i("xmind.stats.theme"), s.theme],
      [i("xmind.stats.template"), s.template]
    ].forEach(([G, $]) => {
      const ue = document.createElement("div");
      ue.append(ee("span", void 0, String(G)), ee("strong", void 0, String($))), S.append(ue);
    }), N.append(S);
    const J = ee("div", "xmind-outline");
    Tt(s.root, (G) => {
      const $ = ee("button", void 0, G.title);
      $.type = "button", $.style.paddingInlineStart = `${8 + Math.min(G.depth, 4) * 12}px`, $.title = G.title, $.setAttribute("aria-label", G.title), $.addEventListener("click", () => {
        J.querySelectorAll('button[aria-current="true"]').forEach((ue) => {
          ue.classList.remove("active"), ue.removeAttribute("aria-current");
        }), $.classList.add("active"), $.setAttribute("aria-current", "true"), xe(G);
      }), J.append($);
    }), N.append(J);
  }, de = () => {
    const s = j[Y];
    if (!s)
      return;
    L.replaceChildren(), _ = !1, L.style.width = `${s.width}px`, L.style.height = `${s.height}px`;
    const S = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    S.classList.add("xmind-edges"), S.setAttribute("width", String(s.width)), S.setAttribute("height", String(s.height)), S.setAttribute("viewBox", `0 0 ${s.width} ${s.height}`), Xt(S, s.root), L.append(S), Tt(s.root, (J) => {
      L.append(Vr(J, xe, () => z, i));
    }), se(s), te(), requestAnimationFrame(() => P());
  }, Le = () => {
    A.replaceChildren(), j.forEach((s, S) => {
      const J = ee("button", S === Y ? "active" : "", s.title);
      J.type = "button", J.title = s.title, J.addEventListener("click", () => {
        Y = S, Le(), de(), U("sheet-change", "user");
      }), A.append(J);
    });
  }, we = () => {
    w.hidden = H === "ready", w.classList.toggle("error", H === "error"), i.bind(w, (s) => {
      s.textContent = H === "error" ? X() : i("xmind.state.loading");
    }, "textContent");
  }, Pe = async () => {
    H = "loading", X = () => "", we();
    try {
      const s = await Ur(r, i("xmind.error.unrecognized"));
      if (M)
        return;
      if (!Array.isArray(s) || !s.length)
        throw i.error("xmind.error.noCanvas");
      j = s.map(qr), Y = 0, Le(), de(), H = "ready", we(), v.requestAnimationFrame(() => U("init", "viewer"));
    } catch (s) {
      if (M)
        return;
      console.error(s), X = () => ur(s, d?.options), H = "error", we();
    }
  };
  Zt(k, {
    zoomIn: () => Se(B + 0.15),
    zoomOut: () => Se(B - 0.15),
    resetZoom: () => P(!0),
    setZoom: Ke,
    fit: ke,
    getState: y,
    subscribe: b.subscribe
  }), Kt(k, {
    getState: q,
    async applyState(s, S = {}) {
      var J, G, $, ue, he;
      const Re = S.source || "api", Ce = S.action || "restore", Ue = S.notify !== !1, Be = Number((J = s.extra) === null || J === void 0 ? void 0 : J.sheetIndex), e = Number((G = s.scale) !== null && G !== void 0 ? G : ($ = s.zoom) === null || $ === void 0 ? void 0 : $.scale), t = Number((ue = s.extra) === null || ue === void 0 ? void 0 : ue.panX), n = Number((he = s.extra) === null || he === void 0 ? void 0 : he.panY);
      g = !0;
      try {
        Number.isInteger(Be) && j[Be] && Be !== Y && (Y = Be, Le(), de(), await pe(), await pe()), Number.isFinite(e) && (B = ft(e)), Number.isFinite(t) && (c = t), Number.isFinite(n) && (E = n), _ = !0, te();
      } finally {
        g = !1;
      }
      return Ue ? U(Ce, Re) : q();
    },
    fit: ke,
    subscribe: I.subscribe
  });
  const Ye = (s) => {
    const S = v.Element || Element;
    return s instanceof S ? s : null;
  }, me = (s) => {
    const S = Ye(s);
    if (!S)
      return !1;
    if (S.closest(".xmind-toolbar,.xmind-tabs,.xmind-sidebar"))
      return !0;
    const J = S.closest('a,button,input,textarea,select,[contenteditable="true"]');
    return !!(J && !J.closest(".xmind-node"));
  }, Je = (s) => {
    const S = Ye(s);
    return !S?.closest('a[href],button,input,textarea,select,[contenteditable="true"]');
  }, ne = (s) => {
    F = s, f.classList.toggle("is-space-panning", s);
  }, fe = () => {
    try {
      f.focus({ preventScroll: !0 });
    } catch {
      try {
        f.focus();
      } catch {
      }
    }
  }, it = () => {
    z = !0, v.setTimeout(() => {
      z = !1;
    }, Mr);
  }, qe = () => {
    fe(), C = { x: c, y: E, scale: B }, f.classList.add("is-panning");
  }, Xe = () => {
    Ee(!le);
  }, Q = () => {
    Ee(!le), f.classList.remove("is-panning"), C && Math.abs(c - C.x) + Math.abs(E - C.y) + Math.abs(B - C.scale) * 100 > Sr && it(), C = null;
  }, ge = () => {
    W = Wt(V, {
      canvas: !0,
      cursor: "grab",
      minScale: 0.25,
      maxScale: 2.5,
      step: 0.15,
      animate: !1,
      origin: "0 0",
      touchAction: "none",
      excludeClass: zt,
      handleStartEvent: (s) => {
        if (H !== "ready" || !F && me(s.target)) {
          s.preventDefault(), s.stopPropagation();
          return;
        }
        Je(s.target) && s.preventDefault(), s.stopPropagation(), fe();
      }
    }), V.addEventListener("panzoomstart", qe), V.addEventListener("panzoomchange", Xe), V.addEventListener("panzoomend", Q), te();
  }, Me = (s) => {
    if (H !== "ready")
      return;
    if (s.preventDefault(), !s.ctrlKey && !s.metaKey) {
      _ = !0, W ? ce(() => {
        W?.pan(-s.deltaX, -s.deltaY, {
          animate: !1,
          force: !0,
          relative: !0
        });
      }) : (c -= s.deltaX, E -= s.deltaY, te(), b.emit()), U("pan", "user");
      return;
    }
    const S = s.deltaY > 0 ? -1 : 1;
    Ge(B + S * _r, s.clientX, s.clientY);
  }, ye = (s) => {
    if (H !== "ready")
      return;
    const S = s.shiftKey ? Lr : Or;
    if (s.key === " ") {
      ne(!0), s.preventDefault();
      return;
    }
    if (s.key === "ArrowLeft")
      _ = !0, c += S;
    else if (s.key === "ArrowRight")
      _ = !0, c -= S;
    else if (s.key === "ArrowUp")
      _ = !0, E += S;
    else if (s.key === "ArrowDown")
      _ = !0, E -= S;
    else if ((s.key === "0" || s.key === "Home") && (s.ctrlKey || s.metaKey)) {
      P(!0), s.preventDefault();
      return;
    } else
      return;
    W ? ce(() => {
      W?.pan(c, E, { animate: !1, force: !0 });
    }) : (te(), b.emit()), U("pan", "user"), s.preventDefault();
  }, be = (s) => {
    s.key === " " && (ne(!1), s.preventDefault());
  }, Fe = (s) => {
    H !== "ready" || me(s.target) || (P(!0), s.preventDefault());
  }, Ie = (s) => {
    s.preventDefault();
  }, je = (s) => {
    f.classList.contains("is-panning") && (s.preventDefault(), s.stopPropagation());
  }, et = (s) => {
    f.classList.contains("is-panning") && s.preventDefault();
  }, We = () => {
    C = null, f.classList.remove("is-panning"), ne(!1);
  }, tt = () => {
    D.visibilityState === "hidden" && We();
  }, lt = () => {
    if (!(M || H !== "ready")) {
      if (_) {
        te(), b.emit();
        return;
      }
      P();
    }
  }, rt = () => {
    K !== void 0 && v.cancelAnimationFrame(K), K = v.requestAnimationFrame(() => {
      K = void 0, lt();
    });
  }, Oe = typeof v.ResizeObserver == "function" ? new v.ResizeObserver(rt) : null;
  return Oe?.observe(f), v.addEventListener("resize", rt), ge(), f.addEventListener("wheel", Me, { passive: !1 }), f.addEventListener("keydown", ye), f.addEventListener("keyup", be), f.addEventListener("dblclick", Fe), f.addEventListener("dragstart", Ie), f.addEventListener("contextmenu", je), f.addEventListener("selectstart", et), v.addEventListener("keyup", be), v.addEventListener("blur", We), D.addEventListener("visibilitychange", tt), De.addEventListener("click", () => Se(B - 0.15)), Ne.addEventListener("click", () => Se(B + 0.15)), m.addEventListener("click", () => P(!0)), we(), Pe(), {
    $el: k,
    unmount() {
      M = !0, K !== void 0 && (v.cancelAnimationFrame(K), K = void 0), Oe?.disconnect(), Jt(k), er(k), V.removeEventListener("panzoomstart", qe), V.removeEventListener("panzoomchange", Xe), V.removeEventListener("panzoomend", Q), W?.destroy(), W = null, f.removeEventListener("wheel", Me), f.removeEventListener("keydown", ye), f.removeEventListener("keyup", be), f.removeEventListener("dblclick", Fe), f.removeEventListener("dragstart", Ie), f.removeEventListener("contextmenu", je), f.removeEventListener("selectstart", et), v.removeEventListener("keyup", be), v.removeEventListener("resize", rt), v.removeEventListener("blur", We), D.removeEventListener("visibilitychange", tt), o.replaceChildren();
    }
  };
}
export {
  jr as default
};
