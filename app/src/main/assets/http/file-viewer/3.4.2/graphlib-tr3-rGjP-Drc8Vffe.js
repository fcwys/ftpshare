var He = typeof global == "object" && global && global.Object === Object && global, pr = typeof self == "object" && self && self.Object === Object && self, w = He || pr || Function("return this")(), y = w.Symbol, Qe = Object.prototype, vr = Qe.hasOwnProperty, _r = Qe.toString, $ = y ? y.toStringTag : void 0;
function gr(e) {
  var r = vr.call(e, $), t = e[$];
  try {
    e[$] = void 0;
    var n = !0;
  } catch {
  }
  var i = _r.call(e);
  return n && (r ? e[$] = t : delete e[$]), i;
}
var br = Object.prototype.toString;
function yr(e) {
  return br.call(e);
}
var jr = "[object Null]", mr = "[object Undefined]", ye = y ? y.toStringTag : void 0;
function M(e) {
  return e == null ? e === void 0 ? mr : jr : ye && ye in Object(e) ? gr(e) : yr(e);
}
function L(e) {
  return e != null && typeof e == "object";
}
var wr = "[object Symbol]";
function fe(e) {
  return typeof e == "symbol" || L(e) && M(e) == wr;
}
function Xe(e, r) {
  for (var t = -1, n = e == null ? 0 : e.length, i = Array(n); ++t < n; ) i[t] = r(e[t], t, e);
  return i;
}
var p = Array.isArray, je = y ? y.prototype : void 0, me = je ? je.toString : void 0;
function Je(e) {
  if (typeof e == "string") return e;
  if (p(e)) return Xe(e, Je) + "";
  if (fe(e)) return me ? me.call(e) : "";
  var r = e + "";
  return r == "0" && 1 / e == -1 / 0 ? "-0" : r;
}
function le(e) {
  var r = typeof e;
  return e != null && (r == "object" || r == "function");
}
function X(e) {
  return e;
}
var Or = "[object AsyncFunction]", Cr = "[object Function]", Pr = "[object GeneratorFunction]", Ar = "[object Proxy]";
function H(e) {
  if (!le(e)) return !1;
  var r = M(e);
  return r == Cr || r == Pr || r == Or || r == Ar;
}
var re = w["__core-js_shared__"], we = (function() {
  var e = /[^.]+$/.exec(re && re.keys && re.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
})();
function zr(e) {
  return !!we && we in e;
}
var Er = Function.prototype.toString;
function S(e) {
  if (e != null) {
    try {
      return Er.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var Lr = /[\\^$.*+?()[\]{}|]/g, Nr = /^\[object .+?Constructor\]$/, Sr = Function.prototype, Dr = Object.prototype, Fr = Sr.toString, xr = Dr.hasOwnProperty, Mr = RegExp("^" + Fr.call(xr).replace(Lr, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
function kr(e) {
  return !le(e) || zr(e) ? !1 : (H(e) ? Mr : Nr).test(S(e));
}
function $r(e, r) {
  return e?.[r];
}
function D(e, r) {
  var t = $r(e, r);
  return kr(t) ? t : void 0;
}
var ue = D(w, "WeakMap");
function Ir(e, r, t) {
  switch (t.length) {
    case 0:
      return e.call(r);
    case 1:
      return e.call(r, t[0]);
    case 2:
      return e.call(r, t[0], t[1]);
    case 3:
      return e.call(r, t[0], t[1], t[2]);
  }
  return e.apply(r, t);
}
function Tr() {
}
var Br = 800, Ur = 16, Rr = Date.now;
function Gr(e) {
  var r = 0, t = 0;
  return function() {
    var n = Rr(), i = Ur - (n - t);
    if (t = n, i > 0) {
      if (++r >= Br) return arguments[0];
    } else r = 0;
    return e.apply(void 0, arguments);
  };
}
function I(e) {
  return function() {
    return e;
  };
}
var Oe = (function() {
  try {
    var e = D(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
})(), Vr = Oe ? function(e, r) {
  return Oe(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: I(r),
    writable: !0
  });
} : X, Wr = Gr(Vr);
function qr(e, r) {
  for (var t = -1, n = e == null ? 0 : e.length; ++t < n && r(e[t], t, e) !== !1; ) ;
  return e;
}
function Hr(e, r, t, n) {
  for (var i = e.length, o = t + -1; ++o < i; ) if (r(e[o], o, e)) return o;
  return -1;
}
function Qr(e) {
  return e !== e;
}
function Xr(e, r, t) {
  for (var n = t - 1, i = e.length; ++n < i; ) if (e[n] === r) return n;
  return -1;
}
function Jr(e, r, t) {
  return r === r ? Xr(e, r, t) : Hr(e, Qr, t);
}
function Yr(e, r) {
  return !!(e != null && e.length) && Jr(e, r, 0) > -1;
}
var Zr = 9007199254740991, Kr = /^(?:0|[1-9]\d*)$/;
function Ye(e, r) {
  var t = typeof e;
  return r = r ?? Zr, !!r && (t == "number" || t != "symbol" && Kr.test(e)) && e > -1 && e % 1 == 0 && e < r;
}
function Ze(e, r) {
  return e === r || e !== e && r !== r;
}
var Ce = Math.max;
function et(e, r, t) {
  return r = Ce(r === void 0 ? e.length - 1 : r, 0), function() {
    for (var n = arguments, i = -1, o = Ce(n.length - r, 0), u = Array(o); ++i < o; ) u[i] = n[r + i];
    i = -1;
    for (var a = Array(r + 1); ++i < r; ) a[i] = n[i];
    return a[r] = t(u), Ir(e, this, a);
  };
}
function rt(e, r) {
  return Wr(et(e, r, X), e + "");
}
var tt = 9007199254740991;
function he(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= tt;
}
function J(e) {
  return e != null && he(e.length) && !H(e);
}
var nt = Object.prototype;
function Ke(e) {
  var r = e && e.constructor;
  return e === (typeof r == "function" && r.prototype || nt);
}
function it(e, r) {
  for (var t = -1, n = Array(e); ++t < e; ) n[t] = r(t);
  return n;
}
var ot = "[object Arguments]";
function Pe(e) {
  return L(e) && M(e) == ot;
}
var er = Object.prototype, ut = er.hasOwnProperty, at = er.propertyIsEnumerable, Y = Pe(/* @__PURE__ */ (function() {
  return arguments;
})()) ? Pe : function(e) {
  return L(e) && ut.call(e, "callee") && !at.call(e, "callee");
};
function st() {
  return !1;
}
var rr = typeof exports == "object" && exports && !exports.nodeType && exports, Ae = rr && typeof module == "object" && module && !module.nodeType && module, ze = Ae && Ae.exports === rr ? w.Buffer : void 0, Q = (ze ? ze.isBuffer : void 0) || st, ct = "[object Arguments]", ft = "[object Array]", lt = "[object Boolean]", ht = "[object Date]", dt = "[object Error]", pt = "[object Function]", vt = "[object Map]", _t = "[object Number]", gt = "[object Object]", bt = "[object RegExp]", yt = "[object Set]", jt = "[object String]", mt = "[object WeakMap]", wt = "[object ArrayBuffer]", Ot = "[object DataView]", Ct = "[object Float32Array]", Pt = "[object Float64Array]", At = "[object Int8Array]", zt = "[object Int16Array]", Et = "[object Int32Array]", Lt = "[object Uint8Array]", Nt = "[object Uint8ClampedArray]", St = "[object Uint16Array]", Dt = "[object Uint32Array]", l = {};
l[Ct] = l[Pt] = l[At] = l[zt] = l[Et] = l[Lt] = l[Nt] = l[St] = l[Dt] = !0;
l[ct] = l[ft] = l[wt] = l[lt] = l[Ot] = l[ht] = l[dt] = l[pt] = l[vt] = l[_t] = l[gt] = l[bt] = l[yt] = l[jt] = l[mt] = !1;
function Ft(e) {
  return L(e) && he(e.length) && !!l[M(e)];
}
function xt(e) {
  return function(r) {
    return e(r);
  };
}
var tr = typeof exports == "object" && exports && !exports.nodeType && exports, B = tr && typeof module == "object" && module && !module.nodeType && module, te = B && B.exports === tr && He.process, Ee = (function() {
  try {
    var e = B && B.require && B.require("util").types;
    return e || te && te.binding && te.binding("util");
  } catch {
  }
})(), Le = Ee && Ee.isTypedArray, de = Le ? xt(Le) : Ft, Mt = Object.prototype.hasOwnProperty;
function kt(e, r) {
  var t = p(e), n = !t && Y(e), i = !t && !n && Q(e), o = !t && !n && !i && de(e), u = t || n || i || o, a = u ? it(e.length, String) : [], s = a.length;
  for (var c in e) (r || Mt.call(e, c)) && !(u && (c == "length" || i && (c == "offset" || c == "parent") || o && (c == "buffer" || c == "byteLength" || c == "byteOffset") || Ye(c, s))) && a.push(c);
  return a;
}
function $t(e, r) {
  return function(t) {
    return e(r(t));
  };
}
var It = $t(Object.keys, Object), Tt = Object.prototype.hasOwnProperty;
function nr(e) {
  if (!Ke(e)) return It(e);
  var r = [];
  for (var t in Object(e)) Tt.call(e, t) && t != "constructor" && r.push(t);
  return r;
}
function b(e) {
  return J(e) ? kt(e) : nr(e);
}
var Bt = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, Ut = /^\w*$/;
function pe(e, r) {
  if (p(e)) return !1;
  var t = typeof e;
  return t == "number" || t == "symbol" || t == "boolean" || e == null || fe(e) ? !0 : Ut.test(e) || !Bt.test(e) || r != null && e in Object(r);
}
var U = D(Object, "create");
function Rt() {
  this.__data__ = U ? U(null) : {}, this.size = 0;
}
function Gt(e) {
  var r = this.has(e) && delete this.__data__[e];
  return this.size -= r ? 1 : 0, r;
}
var Vt = "__lodash_hash_undefined__", Wt = Object.prototype.hasOwnProperty;
function qt(e) {
  var r = this.__data__;
  if (U) {
    var t = r[e];
    return t === Vt ? void 0 : t;
  }
  return Wt.call(r, e) ? r[e] : void 0;
}
var Ht = Object.prototype.hasOwnProperty;
function Qt(e) {
  var r = this.__data__;
  return U ? r[e] !== void 0 : Ht.call(r, e);
}
var Xt = "__lodash_hash_undefined__";
function Jt(e, r) {
  var t = this.__data__;
  return this.size += this.has(e) ? 0 : 1, t[e] = U && r === void 0 ? Xt : r, this;
}
function N(e) {
  var r = -1, t = e == null ? 0 : e.length;
  for (this.clear(); ++r < t; ) {
    var n = e[r];
    this.set(n[0], n[1]);
  }
}
N.prototype.clear = Rt;
N.prototype.delete = Gt;
N.prototype.get = qt;
N.prototype.has = Qt;
N.prototype.set = Jt;
function Yt() {
  this.__data__ = [], this.size = 0;
}
function Z(e, r) {
  for (var t = e.length; t--; ) if (Ze(e[t][0], r)) return t;
  return -1;
}
var Zt = Array.prototype.splice;
function Kt(e) {
  var r = this.__data__, t = Z(r, e);
  return t < 0 ? !1 : (t == r.length - 1 ? r.pop() : Zt.call(r, t, 1), --this.size, !0);
}
function en(e) {
  var r = this.__data__, t = Z(r, e);
  return t < 0 ? void 0 : r[t][1];
}
function rn(e) {
  return Z(this.__data__, e) > -1;
}
function tn(e, r) {
  var t = this.__data__, n = Z(t, e);
  return n < 0 ? (++this.size, t.push([e, r])) : t[n][1] = r, this;
}
function O(e) {
  var r = -1, t = e == null ? 0 : e.length;
  for (this.clear(); ++r < t; ) {
    var n = e[r];
    this.set(n[0], n[1]);
  }
}
O.prototype.clear = Yt;
O.prototype.delete = Kt;
O.prototype.get = en;
O.prototype.has = rn;
O.prototype.set = tn;
var R = D(w, "Map");
function nn() {
  this.size = 0, this.__data__ = {
    hash: new N(),
    map: new (R || O)(),
    string: new N()
  };
}
function on(e) {
  var r = typeof e;
  return r == "string" || r == "number" || r == "symbol" || r == "boolean" ? e !== "__proto__" : e === null;
}
function K(e, r) {
  var t = e.__data__;
  return on(r) ? t[typeof r == "string" ? "string" : "hash"] : t.map;
}
function un(e) {
  var r = K(this, e).delete(e);
  return this.size -= r ? 1 : 0, r;
}
function an(e) {
  return K(this, e).get(e);
}
function sn(e) {
  return K(this, e).has(e);
}
function cn(e, r) {
  var t = K(this, e), n = t.size;
  return t.set(e, r), this.size += t.size == n ? 0 : 1, this;
}
function C(e) {
  var r = -1, t = e == null ? 0 : e.length;
  for (this.clear(); ++r < t; ) {
    var n = e[r];
    this.set(n[0], n[1]);
  }
}
C.prototype.clear = nn;
C.prototype.delete = un;
C.prototype.get = an;
C.prototype.has = sn;
C.prototype.set = cn;
var fn = "Expected a function";
function ve(e, r) {
  if (typeof e != "function" || r != null && typeof r != "function") throw new TypeError(fn);
  var t = function() {
    var n = arguments, i = r ? r.apply(this, n) : n[0], o = t.cache;
    if (o.has(i)) return o.get(i);
    var u = e.apply(this, n);
    return t.cache = o.set(i, u) || o, u;
  };
  return t.cache = new (ve.Cache || C)(), t;
}
ve.Cache = C;
var ln = 500;
function hn(e) {
  var r = ve(e, function(n) {
    return t.size === ln && t.clear(), n;
  }), t = r.cache;
  return r;
}
var dn = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, pn = /\\(\\)?/g, vn = hn(function(e) {
  var r = [];
  return e.charCodeAt(0) === 46 && r.push(""), e.replace(dn, function(t, n, i, o) {
    r.push(i ? o.replace(pn, "$1") : n || t);
  }), r;
});
function _n(e) {
  return e == null ? "" : Je(e);
}
function ir(e, r) {
  return p(e) ? e : pe(e, r) ? [e] : vn(_n(e));
}
function ee(e) {
  if (typeof e == "string" || fe(e)) return e;
  var r = e + "";
  return r == "0" && 1 / e == -1 / 0 ? "-0" : r;
}
function or(e, r) {
  r = ir(r, e);
  for (var t = 0, n = r.length; e != null && t < n; ) e = e[ee(r[t++])];
  return t && t == n ? e : void 0;
}
function gn(e, r, t) {
  var n = e == null ? void 0 : or(e, r);
  return n === void 0 ? t : n;
}
function ur(e, r) {
  for (var t = -1, n = r.length, i = e.length; ++t < n; ) e[i + t] = r[t];
  return e;
}
var Ne = y ? y.isConcatSpreadable : void 0;
function bn(e) {
  return p(e) || Y(e) || !!(Ne && e && e[Ne]);
}
function yn(e, r, t, n, i) {
  var o = -1, u = e.length;
  for (t || (t = bn), i || (i = []); ++o < u; ) {
    var a = e[o];
    t(a) ? ur(i, a) : n || (i[i.length] = a);
  }
  return i;
}
function jn(e, r, t, n) {
  var i = -1, o = e == null ? 0 : e.length;
  for (n && o && (t = e[++i]); ++i < o; ) t = r(t, e[i], i, e);
  return t;
}
function mn() {
  this.__data__ = new O(), this.size = 0;
}
function wn(e) {
  var r = this.__data__, t = r.delete(e);
  return this.size = r.size, t;
}
function On(e) {
  return this.__data__.get(e);
}
function Cn(e) {
  return this.__data__.has(e);
}
var Pn = 200;
function An(e, r) {
  var t = this.__data__;
  if (t instanceof O) {
    var n = t.__data__;
    if (!R || n.length < Pn - 1)
      return n.push([e, r]), this.size = ++t.size, this;
    t = this.__data__ = new C(n);
  }
  return t.set(e, r), this.size = t.size, this;
}
function m(e) {
  var r = this.__data__ = new O(e);
  this.size = r.size;
}
m.prototype.clear = mn;
m.prototype.delete = wn;
m.prototype.get = On;
m.prototype.has = Cn;
m.prototype.set = An;
function ar(e, r) {
  for (var t = -1, n = e == null ? 0 : e.length, i = 0, o = []; ++t < n; ) {
    var u = e[t];
    r(u, t, e) && (o[i++] = u);
  }
  return o;
}
function zn() {
  return [];
}
var En = Object.prototype.propertyIsEnumerable, Se = Object.getOwnPropertySymbols, Ln = Se ? function(e) {
  return e == null ? [] : (e = Object(e), ar(Se(e), function(r) {
    return En.call(e, r);
  }));
} : zn;
function Nn(e, r, t) {
  var n = r(e);
  return p(e) ? n : ur(n, t(e));
}
function De(e) {
  return Nn(e, b, Ln);
}
var ae = D(w, "DataView"), se = D(w, "Promise"), x = D(w, "Set"), Fe = "[object Map]", Sn = "[object Object]", xe = "[object Promise]", Me = "[object Set]", ke = "[object WeakMap]", $e = "[object DataView]", Dn = S(ae), Fn = S(R), xn = S(se), Mn = S(x), kn = S(ue), E = M;
(ae && E(new ae(/* @__PURE__ */ new ArrayBuffer(1))) != $e || R && E(new R()) != Fe || se && E(se.resolve()) != xe || x && E(new x()) != Me || ue && E(new ue()) != ke) && (E = function(e) {
  var r = M(e), t = r == Sn ? e.constructor : void 0, n = t ? S(t) : "";
  if (n) switch (n) {
    case Dn:
      return $e;
    case Fn:
      return Fe;
    case xn:
      return xe;
    case Mn:
      return Me;
    case kn:
      return ke;
  }
  return r;
});
var ce = E, Ie = w.Uint8Array, $n = "__lodash_hash_undefined__";
function In(e) {
  return this.__data__.set(e, $n), this;
}
function Tn(e) {
  return this.__data__.has(e);
}
function G(e) {
  var r = -1, t = e == null ? 0 : e.length;
  for (this.__data__ = new C(); ++r < t; ) this.add(e[r]);
}
G.prototype.add = G.prototype.push = In;
G.prototype.has = Tn;
function Bn(e, r) {
  for (var t = -1, n = e == null ? 0 : e.length; ++t < n; ) if (r(e[t], t, e)) return !0;
  return !1;
}
function sr(e, r) {
  return e.has(r);
}
var Un = 1, Rn = 2;
function cr(e, r, t, n, i, o) {
  var u = t & Un, a = e.length, s = r.length;
  if (a != s && !(u && s > a)) return !1;
  var c = o.get(e), f = o.get(r);
  if (c && f) return c == r && f == e;
  var h = -1, d = !0, _ = t & Rn ? new G() : void 0;
  for (o.set(e, r), o.set(r, e); ++h < a; ) {
    var v = e[h], g = r[h];
    if (n) var j = u ? n(g, v, h, r, e, o) : n(v, g, h, e, r, o);
    if (j !== void 0) {
      if (j) continue;
      d = !1;
      break;
    }
    if (_) {
      if (!Bn(r, function(k, P) {
        if (!sr(_, P) && (v === k || i(v, k, t, n, o))) return _.push(P);
      })) {
        d = !1;
        break;
      }
    } else if (!(v === g || i(v, g, t, n, o))) {
      d = !1;
      break;
    }
  }
  return o.delete(e), o.delete(r), d;
}
function Gn(e) {
  var r = -1, t = Array(e.size);
  return e.forEach(function(n, i) {
    t[++r] = [i, n];
  }), t;
}
function _e(e) {
  var r = -1, t = Array(e.size);
  return e.forEach(function(n) {
    t[++r] = n;
  }), t;
}
var Vn = 1, Wn = 2, qn = "[object Boolean]", Hn = "[object Date]", Qn = "[object Error]", Xn = "[object Map]", Jn = "[object Number]", Yn = "[object RegExp]", Zn = "[object Set]", Kn = "[object String]", ei = "[object Symbol]", ri = "[object ArrayBuffer]", ti = "[object DataView]", Te = y ? y.prototype : void 0, ne = Te ? Te.valueOf : void 0;
function ni(e, r, t, n, i, o, u) {
  switch (t) {
    case ti:
      if (e.byteLength != r.byteLength || e.byteOffset != r.byteOffset) return !1;
      e = e.buffer, r = r.buffer;
    case ri:
      return !(e.byteLength != r.byteLength || !o(new Ie(e), new Ie(r)));
    case qn:
    case Hn:
    case Jn:
      return Ze(+e, +r);
    case Qn:
      return e.name == r.name && e.message == r.message;
    case Yn:
    case Kn:
      return e == r + "";
    case Xn:
      var a = Gn;
    case Zn:
      var s = n & Vn;
      if (a || (a = _e), e.size != r.size && !s) return !1;
      var c = u.get(e);
      if (c) return c == r;
      n |= Wn, u.set(e, r);
      var f = cr(a(e), a(r), n, i, o, u);
      return u.delete(e), f;
    case ei:
      if (ne) return ne.call(e) == ne.call(r);
  }
  return !1;
}
var ii = 1, oi = Object.prototype.hasOwnProperty;
function ui(e, r, t, n, i, o) {
  var u = t & ii, a = De(e), s = a.length;
  if (s != De(r).length && !u) return !1;
  for (var c = s; c--; ) {
    var f = a[c];
    if (!(u ? f in r : oi.call(r, f))) return !1;
  }
  var h = o.get(e), d = o.get(r);
  if (h && d) return h == r && d == e;
  var _ = !0;
  o.set(e, r), o.set(r, e);
  for (var v = u; ++c < s; ) {
    f = a[c];
    var g = e[f], j = r[f];
    if (n) var k = u ? n(j, g, f, r, e, o) : n(g, j, f, e, r, o);
    if (!(k === void 0 ? g === j || i(g, j, t, n, o) : k)) {
      _ = !1;
      break;
    }
    v || (v = f == "constructor");
  }
  if (_ && !v) {
    var P = e.constructor, V = r.constructor;
    P != V && "constructor" in e && "constructor" in r && !(typeof P == "function" && P instanceof P && typeof V == "function" && V instanceof V) && (_ = !1);
  }
  return o.delete(e), o.delete(r), _;
}
var ai = 1, Be = "[object Arguments]", Ue = "[object Array]", W = "[object Object]", Re = Object.prototype.hasOwnProperty;
function si(e, r, t, n, i, o) {
  var u = p(e), a = p(r), s = u ? Ue : ce(e), c = a ? Ue : ce(r);
  s = s == Be ? W : s, c = c == Be ? W : c;
  var f = s == W, h = c == W, d = s == c;
  if (d && Q(e)) {
    if (!Q(r)) return !1;
    u = !0, f = !1;
  }
  if (d && !f)
    return o || (o = new m()), u || de(e) ? cr(e, r, t, n, i, o) : ni(e, r, s, t, n, i, o);
  if (!(t & ai)) {
    var _ = f && Re.call(e, "__wrapped__"), v = h && Re.call(r, "__wrapped__");
    if (_ || v) {
      var g = _ ? e.value() : e, j = v ? r.value() : r;
      return o || (o = new m()), i(g, j, t, n, o);
    }
  }
  return d ? (o || (o = new m()), ui(e, r, t, n, i, o)) : !1;
}
function ge(e, r, t, n, i) {
  return e === r ? !0 : e == null || r == null || !L(e) && !L(r) ? e !== e && r !== r : si(e, r, t, n, ge, i);
}
var ci = 1, fi = 2;
function li(e, r, t, n) {
  var i = t.length, o = i;
  if (e == null) return !o;
  for (e = Object(e); i--; ) {
    var u = t[i];
    if (u[2] ? u[1] !== e[u[0]] : !(u[0] in e)) return !1;
  }
  for (; ++i < o; ) {
    u = t[i];
    var a = u[0], s = e[a], c = u[1];
    if (u[2]) {
      if (s === void 0 && !(a in e)) return !1;
    } else {
      var f = new m(), h;
      if (!(h === void 0 ? ge(c, s, ci | fi, n, f) : h)) return !1;
    }
  }
  return !0;
}
function fr(e) {
  return e === e && !le(e);
}
function hi(e) {
  for (var r = b(e), t = r.length; t--; ) {
    var n = r[t], i = e[n];
    r[t] = [
      n,
      i,
      fr(i)
    ];
  }
  return r;
}
function lr(e, r) {
  return function(t) {
    return t == null ? !1 : t[e] === r && (r !== void 0 || e in Object(t));
  };
}
function di(e) {
  var r = hi(e);
  return r.length == 1 && r[0][2] ? lr(r[0][0], r[0][1]) : function(t) {
    return t === e || li(t, e, r);
  };
}
function pi(e, r) {
  return e != null && r in Object(e);
}
function vi(e, r, t) {
  r = ir(r, e);
  for (var n = -1, i = r.length, o = !1; ++n < i; ) {
    var u = ee(r[n]);
    if (!(o = e != null && t(e, u))) break;
    e = e[u];
  }
  return o || ++n != i ? o : (i = e == null ? 0 : e.length, !!i && he(i) && Ye(u, i) && (p(e) || Y(e)));
}
function _i(e, r) {
  return e != null && vi(e, r, pi);
}
var gi = 1, bi = 2;
function yi(e, r) {
  return pe(e) && fr(r) ? lr(ee(e), r) : function(t) {
    var n = gn(t, e);
    return n === void 0 && n === r ? _i(t, e) : ge(r, n, gi | bi);
  };
}
function ji(e) {
  return function(r) {
    return r?.[e];
  };
}
function mi(e) {
  return function(r) {
    return or(r, e);
  };
}
function wi(e) {
  return pe(e) ? ji(ee(e)) : mi(e);
}
function hr(e) {
  return typeof e == "function" ? e : e == null ? X : typeof e == "object" ? p(e) ? yi(e[0], e[1]) : di(e) : wi(e);
}
function Oi(e) {
  return function(r, t, n) {
    for (var i = -1, o = Object(r), u = n(r), a = u.length; a--; ) {
      var s = u[++i];
      if (t(o[s], s, o) === !1) break;
    }
    return r;
  };
}
var Ci = Oi();
function Pi(e, r) {
  return e && Ci(e, r, b);
}
function Ai(e, r) {
  return function(t, n) {
    if (t == null) return t;
    if (!J(t)) return e(t, n);
    for (var i = t.length, o = -1, u = Object(t); ++o < i && n(u[o], o, u) !== !1; ) ;
    return t;
  };
}
var be = Ai(Pi);
function zi(e) {
  return L(e) && J(e);
}
function Ei(e) {
  return typeof e == "function" ? e : X;
}
function A(e, r) {
  return (p(e) ? qr : be)(e, Ei(r));
}
function Li(e, r) {
  var t = [];
  return be(e, function(n, i, o) {
    r(n, i, o) && t.push(n);
  }), t;
}
function q(e, r) {
  return (p(e) ? ar : Li)(e, hr(r));
}
function Ni(e, r) {
  return Xe(r, function(t) {
    return e[t];
  });
}
function ie(e) {
  return e == null ? [] : Ni(e, b(e));
}
var Si = "[object Map]", Di = "[object Set]", Fi = Object.prototype.hasOwnProperty;
function Ge(e) {
  if (e == null) return !0;
  if (J(e) && (p(e) || typeof e == "string" || typeof e.splice == "function" || Q(e) || de(e) || Y(e))) return !e.length;
  var r = ce(e);
  if (r == Si || r == Di) return !e.size;
  if (Ke(e)) return !nr(e).length;
  for (var t in e) if (Fi.call(e, t)) return !1;
  return !0;
}
function F(e) {
  return e === void 0;
}
function xi(e, r, t, n, i) {
  return i(e, function(o, u, a) {
    t = n ? (n = !1, o) : r(t, o, u, a);
  }), t;
}
function Mi(e, r, t) {
  var n = p(e) ? jn : xi, i = arguments.length < 3;
  return n(e, hr(r), t, i, be);
}
var ki = x && 1 / _e(new x([, -0]))[1] == 1 / 0 ? function(e) {
  return new x(e);
} : Tr, $i = 200;
function Ii(e, r, t) {
  var n = -1, i = Yr, o = e.length, u = !0, a = [], s = a;
  if (o >= $i) {
    var c = ki(e);
    if (c) return _e(c);
    u = !1, i = sr, s = new G();
  } else s = a;
  e: for (; ++n < o; ) {
    var f = e[n], h = f;
    if (f = f !== 0 ? f : 0, u && h === h) {
      for (var d = s.length; d--; ) if (s[d] === h) continue e;
      a.push(f);
    } else i(s, h, t) || (s !== a && s.push(h), a.push(f));
  }
  return a;
}
var Ti = rt(function(e) {
  return Ii(yn(e, 1, zi, !0));
}), Bi = "\0", z = "\0", Ve = "", dr = class {
  constructor(e = {}) {
    this._isDirected = Object.prototype.hasOwnProperty.call(e, "directed") ? e.directed : !0, this._isMultigraph = Object.prototype.hasOwnProperty.call(e, "multigraph") ? e.multigraph : !1, this._isCompound = Object.prototype.hasOwnProperty.call(e, "compound") ? e.compound : !1, this._label = void 0, this._defaultNodeLabelFn = I(void 0), this._defaultEdgeLabelFn = I(void 0), this._nodes = {}, this._isCompound && (this._parent = {}, this._children = {}, this._children[z] = {}), this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {};
  }
  isDirected() {
    return this._isDirected;
  }
  isMultigraph() {
    return this._isMultigraph;
  }
  isCompound() {
    return this._isCompound;
  }
  setGraph(e) {
    return this._label = e, this;
  }
  graph() {
    return this._label;
  }
  setDefaultNodeLabel(e) {
    return H(e) || (e = I(e)), this._defaultNodeLabelFn = e, this;
  }
  nodeCount() {
    return this._nodeCount;
  }
  nodes() {
    return b(this._nodes);
  }
  sources() {
    var e = this;
    return q(this.nodes(), function(r) {
      return Ge(e._in[r]);
    });
  }
  sinks() {
    var e = this;
    return q(this.nodes(), function(r) {
      return Ge(e._out[r]);
    });
  }
  setNodes(e, r) {
    var t = arguments, n = this;
    return A(e, function(i) {
      t.length > 1 ? n.setNode(i, r) : n.setNode(i);
    }), this;
  }
  setNode(e, r) {
    return Object.prototype.hasOwnProperty.call(this._nodes, e) ? (arguments.length > 1 && (this._nodes[e] = r), this) : (this._nodes[e] = arguments.length > 1 ? r : this._defaultNodeLabelFn(e), this._isCompound && (this._parent[e] = z, this._children[e] = {}, this._children[z][e] = !0), this._in[e] = {}, this._preds[e] = {}, this._out[e] = {}, this._sucs[e] = {}, ++this._nodeCount, this);
  }
  node(e) {
    return this._nodes[e];
  }
  hasNode(e) {
    return Object.prototype.hasOwnProperty.call(this._nodes, e);
  }
  removeNode(e) {
    if (Object.prototype.hasOwnProperty.call(this._nodes, e)) {
      var r = (t) => this.removeEdge(this._edgeObjs[t]);
      delete this._nodes[e], this._isCompound && (this._removeFromParentsChildList(e), delete this._parent[e], A(this.children(e), (t) => {
        this.setParent(t);
      }), delete this._children[e]), A(b(this._in[e]), r), delete this._in[e], delete this._preds[e], A(b(this._out[e]), r), delete this._out[e], delete this._sucs[e], --this._nodeCount;
    }
    return this;
  }
  setParent(e, r) {
    if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
    if (F(r)) r = z;
    else {
      r += "";
      for (var t = r; !F(t); t = this.parent(t)) if (t === e) throw new Error("Setting " + r + " as parent of " + e + " would create a cycle");
      this.setNode(r);
    }
    return this.setNode(e), this._removeFromParentsChildList(e), this._parent[e] = r, this._children[r][e] = !0, this;
  }
  _removeFromParentsChildList(e) {
    delete this._children[this._parent[e]][e];
  }
  parent(e) {
    if (this._isCompound) {
      var r = this._parent[e];
      if (r !== z) return r;
    }
  }
  children(e) {
    if (F(e) && (e = z), this._isCompound) {
      var r = this._children[e];
      if (r) return b(r);
    } else {
      if (e === z) return this.nodes();
      if (this.hasNode(e)) return [];
    }
  }
  predecessors(e) {
    var r = this._preds[e];
    if (r) return b(r);
  }
  successors(e) {
    var r = this._sucs[e];
    if (r) return b(r);
  }
  neighbors(e) {
    var r = this.predecessors(e);
    if (r) return Ti(r, this.successors(e));
  }
  isLeaf(e) {
    var r;
    return this.isDirected() ? r = this.successors(e) : r = this.neighbors(e), r.length === 0;
  }
  filterNodes(e) {
    var r = new this.constructor({
      directed: this._isDirected,
      multigraph: this._isMultigraph,
      compound: this._isCompound
    });
    r.setGraph(this.graph());
    var t = this;
    A(this._nodes, function(o, u) {
      e(u) && r.setNode(u, o);
    }), A(this._edgeObjs, function(o) {
      r.hasNode(o.v) && r.hasNode(o.w) && r.setEdge(o, t.edge(o));
    });
    var n = {};
    function i(o) {
      var u = t.parent(o);
      return u === void 0 || r.hasNode(u) ? (n[o] = u, u) : u in n ? n[u] : i(u);
    }
    return this._isCompound && A(r.nodes(), function(o) {
      r.setParent(o, i(o));
    }), r;
  }
  setDefaultEdgeLabel(e) {
    return H(e) || (e = I(e)), this._defaultEdgeLabelFn = e, this;
  }
  edgeCount() {
    return this._edgeCount;
  }
  edges() {
    return ie(this._edgeObjs);
  }
  setPath(e, r) {
    var t = this, n = arguments;
    return Mi(e, function(i, o) {
      return n.length > 1 ? t.setEdge(i, o, r) : t.setEdge(i, o), o;
    }), this;
  }
  setEdge() {
    var e, r, t, n, i = !1, o = arguments[0];
    typeof o == "object" && o !== null && "v" in o ? (e = o.v, r = o.w, t = o.name, arguments.length === 2 && (n = arguments[1], i = !0)) : (e = o, r = arguments[1], t = arguments[3], arguments.length > 2 && (n = arguments[2], i = !0)), e = "" + e, r = "" + r, F(t) || (t = "" + t);
    var u = T(this._isDirected, e, r, t);
    if (Object.prototype.hasOwnProperty.call(this._edgeLabels, u))
      return i && (this._edgeLabels[u] = n), this;
    if (!F(t) && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
    this.setNode(e), this.setNode(r), this._edgeLabels[u] = i ? n : this._defaultEdgeLabelFn(e, r, t);
    var a = Ui(this._isDirected, e, r, t);
    return e = a.v, r = a.w, Object.freeze(a), this._edgeObjs[u] = a, We(this._preds[r], e), We(this._sucs[e], r), this._in[r][u] = a, this._out[e][u] = a, this._edgeCount++, this;
  }
  edge(e, r, t) {
    var n = arguments.length === 1 ? oe(this._isDirected, arguments[0]) : T(this._isDirected, e, r, t);
    return this._edgeLabels[n];
  }
  hasEdge(e, r, t) {
    var n = arguments.length === 1 ? oe(this._isDirected, arguments[0]) : T(this._isDirected, e, r, t);
    return Object.prototype.hasOwnProperty.call(this._edgeLabels, n);
  }
  removeEdge(e, r, t) {
    var n = arguments.length === 1 ? oe(this._isDirected, arguments[0]) : T(this._isDirected, e, r, t), i = this._edgeObjs[n];
    return i && (e = i.v, r = i.w, delete this._edgeLabels[n], delete this._edgeObjs[n], qe(this._preds[r], e), qe(this._sucs[e], r), delete this._in[r][n], delete this._out[e][n], this._edgeCount--), this;
  }
  inEdges(e, r) {
    var t = this._in[e];
    if (t) {
      var n = ie(t);
      return r ? q(n, function(i) {
        return i.v === r;
      }) : n;
    }
  }
  outEdges(e, r) {
    var t = this._out[e];
    if (t) {
      var n = ie(t);
      return r ? q(n, function(i) {
        return i.w === r;
      }) : n;
    }
  }
  nodeEdges(e, r) {
    var t = this.inEdges(e, r);
    if (t) return t.concat(this.outEdges(e, r));
  }
};
dr.prototype._nodeCount = 0;
dr.prototype._edgeCount = 0;
function We(e, r) {
  e[r] ? e[r]++ : e[r] = 1;
}
function qe(e, r) {
  --e[r] || delete e[r];
}
function T(e, r, t, n) {
  var i = "" + r, o = "" + t;
  if (!e && i > o) {
    var u = i;
    i = o, o = u;
  }
  return i + Ve + o + Ve + (F(n) ? Bi : n);
}
function Ui(e, r, t, n) {
  var i = "" + r, o = "" + t;
  if (!e && i > o) {
    var u = i;
    i = o, o = u;
  }
  var a = {
    v: i,
    w: o
  };
  return n && (a.name = n), a;
}
function oe(e, r) {
  return T(e, r.v, r.w, r.name);
}
export {
  zi as $,
  L as A,
  Oe as B,
  Pi as C,
  xt as D,
  ee as E,
  kt as F,
  $t as G,
  Ie as H,
  b as I,
  J,
  Ei as K,
  De as L,
  M,
  _i as N,
  Hr as O,
  A as P,
  Ye as Q,
  vi as R,
  Ee as S,
  w as T,
  I as U,
  Ze as V,
  Xe as W,
  Wr as X,
  Q as Z,
  p as a,
  y as b,
  X as c,
  hr as d,
  Mi as e,
  Ci as f,
  dr as g,
  _n as h,
  ie as i,
  F as j,
  Ke as k,
  le as l,
  fe as m,
  rt as n,
  yn as o,
  ce as p,
  q,
  et as r,
  or as s,
  qr as t,
  de as u,
  Y as v,
  m as w,
  H as x,
  be as y,
  ir as z
};
