import { k as ft, S as Ye, w as qe, T as Je, E as Ot, c as O, B as Ue } from "./chunk-EBZ3SEQC-Cmr_tn2G-CtEMz3uZ.js";
import { n as m, u as ze, R as b, bB as We, bC as Qe, aK as Nt, bx as He, aG as It, aE as Ke, aJ as Ze, aL as tr } from "./engine-Cqwba5Lg.js";
import { g as k, T as er, b as St, S as Y, n as gt, V as z, o as re, P as g, l as j, J as W, Q as ne, F as rr, X as nr, r as or, W as $, a as S, s as oe, c as lt, D as ht, d as C, i as P, C as ae, k as ie, y as ar, e as Q, j as L, q as A, f as ue, w as de, h as ir, m as q, p as pt, Z as se, L as ur, t as dr, u as sr, $ as cr, v as Pt, x as fr, z as ce, A as vt, M as gr, B as Tt, E as lr, G as hr, H as Ct, I as pr, K as fe, N as vr, O as yr, R as br, U as wr } from "./graphlib-tr3-rGjP-Drc8Vffe.js";
var mr = /\s/;
function xr(t) {
  for (var e = t.length; e-- && mr.test(t.charAt(e)); ) ;
  return e;
}
var Er = /^\s+/;
function Lr(t) {
  return t && t.slice(0, xr(t) + 1).replace(Er, "");
}
var Mt = NaN, jr = /^[-+]0x[0-9a-f]+$/i, kr = /^0b[01]+$/i, Or = /^0o[0-7]+$/i, Nr = parseInt;
function Ir(t) {
  if (typeof t == "number") return t;
  if (q(t)) return Mt;
  if (j(t)) {
    var e = typeof t.valueOf == "function" ? t.valueOf() : t;
    t = j(e) ? e + "" : e;
  }
  if (typeof t != "string") return t === 0 ? t : +t;
  t = Lr(t);
  var r = kr.test(t);
  return r || Or.test(t) ? Nr(t.slice(2), r ? 2 : 8) : jr.test(t) ? Mt : +t;
}
var Rt = 1 / 0, Sr = 17976931348623157e292;
function F(t) {
  return t ? (t = Ir(t), t === Rt || t === -Rt ? (t < 0 ? -1 : 1) * Sr : t === t ? t : 0) : t === 0 ? t : 0;
}
function Pr(t) {
  var e = F(t), r = e % 1;
  return e === e ? r ? e - r : e : 0;
}
var _t = Object.create, Tr = /* @__PURE__ */ (function() {
  function t() {
  }
  return function(e) {
    if (!j(e)) return {};
    if (_t) return _t(e);
    t.prototype = e;
    var r = new t();
    return t.prototype = void 0, r;
  };
})();
function Cr(t, e) {
  var r = -1, n = t.length;
  for (e || (e = Array(n)); ++r < n; ) e[r] = t[r];
  return e;
}
function H(t, e, r) {
  e == "__proto__" && Tt ? Tt(t, e, {
    configurable: !0,
    enumerable: !0,
    value: r,
    writable: !0
  }) : t[e] = r;
}
var Mr = Object.prototype.hasOwnProperty;
function K(t, e, r) {
  var n = t[e];
  (!(Mr.call(t, e) && z(n, r)) || r === void 0 && !(e in t)) && H(t, e, r);
}
function Rr(t, e, r, n) {
  var o = !r;
  r || (r = {});
  for (var a = -1, i = e.length; ++a < i; ) {
    var u = e[a], d = void 0;
    d === void 0 && (d = t[u]), o ? H(r, u, d) : K(r, u, d);
  }
  return r;
}
function _(t, e, r) {
  if (!j(r)) return !1;
  var n = typeof e;
  return (n == "number" ? W(r) && ne(e, r.length) : n == "string" && e in r) ? z(r[e], t) : !1;
}
function _r(t) {
  return gt(function(e, r) {
    var n = -1, o = r.length, a = o > 1 ? r[o - 1] : void 0, i = o > 2 ? r[2] : void 0;
    for (a = t.length > 3 && typeof a == "function" ? (o--, a) : void 0, i && _(r[0], r[1], i) && (a = o < 3 ? void 0 : a, o = 1), e = Object(e); ++n < o; ) {
      var u = r[n];
      u && t(e, u, n, a);
    }
    return e;
  });
}
function Xr(t) {
  var e = [];
  if (t != null) for (var r in Object(t)) e.push(r);
  return e;
}
var Dr = Object.prototype.hasOwnProperty;
function Ar(t) {
  if (!j(t)) return Xr(t);
  var e = ie(t), r = [];
  for (var n in t) n == "constructor" && (e || !Dr.call(t, n)) || r.push(n);
  return r;
}
function Z(t) {
  return W(t) ? rr(t, !0) : Ar(t);
}
function M(t) {
  return t != null && t.length ? re(t) : [];
}
function Gr(t) {
  return nr(or(t, void 0, M), t + "");
}
var ge = hr(Object.getPrototypeOf, Object), Br = "[object Object]", $r = Function.prototype, Fr = Object.prototype, le = $r.toString, Vr = Fr.hasOwnProperty, Yr = le.call(Object);
function qr(t) {
  if (!vt(t) || gr(t) != Br) return !1;
  var e = ge(t);
  if (e === null) return !0;
  var r = Vr.call(e, "constructor") && e.constructor;
  return typeof r == "function" && r instanceof r && le.call(r) == Yr;
}
var he = typeof exports == "object" && exports && !exports.nodeType && exports, Xt = he && typeof module == "object" && module && !module.nodeType && module, Dt = Xt && Xt.exports === he ? er.Buffer : void 0, At = Dt ? Dt.allocUnsafe : void 0;
function pe(t, e) {
  if (e) return t.slice();
  var r = t.length, n = At ? At(r) : new t.constructor(r);
  return t.copy(n), n;
}
var Jr = Object.prototype.hasOwnProperty;
function Ur(t) {
  var e = t.length, r = new t.constructor(e);
  return e && typeof t[0] == "string" && Jr.call(t, "index") && (r.index = t.index, r.input = t.input), r;
}
function yt(t) {
  var e = new t.constructor(t.byteLength);
  return new Ct(e).set(new Ct(t)), e;
}
function zr(t, e) {
  var r = yt(t.buffer);
  return new t.constructor(r, t.byteOffset, t.byteLength);
}
var Wr = /\w*$/;
function Qr(t) {
  var e = new t.constructor(t.source, Wr.exec(t));
  return e.lastIndex = t.lastIndex, e;
}
var Gt = St ? St.prototype : void 0, Bt = Gt ? Gt.valueOf : void 0;
function Hr(t) {
  return Bt ? Object(Bt.call(t)) : {};
}
function ve(t, e) {
  var r = e ? yt(t.buffer) : t.buffer;
  return new t.constructor(r, t.byteOffset, t.length);
}
var Kr = "[object Boolean]", Zr = "[object Date]", tn = "[object Map]", en = "[object Number]", rn = "[object RegExp]", nn = "[object Set]", on = "[object String]", an = "[object Symbol]", un = "[object ArrayBuffer]", dn = "[object DataView]", sn = "[object Float32Array]", cn = "[object Float64Array]", fn = "[object Int8Array]", gn = "[object Int16Array]", ln = "[object Int32Array]", hn = "[object Uint8Array]", pn = "[object Uint8ClampedArray]", vn = "[object Uint16Array]", yn = "[object Uint32Array]";
function bn(t, e, r) {
  var n = t.constructor;
  switch (e) {
    case un:
      return yt(t);
    case Kr:
    case Zr:
      return new n(+t);
    case dn:
      return zr(t);
    case sn:
    case cn:
    case fn:
    case gn:
    case ln:
    case hn:
    case pn:
    case vn:
    case yn:
      return ve(t, r);
    case tn:
      return new n();
    case en:
    case on:
      return new n(t);
    case rn:
      return Qr(t);
    case nn:
      return new n();
    case an:
      return Hr(t);
  }
}
function ye(t) {
  return typeof t.constructor == "function" && !ie(t) ? Tr(ge(t)) : {};
}
var wn = "[object Map]";
function mn(t) {
  return vt(t) && pt(t) == wn;
}
var $t = Y && Y.isMap, xn = $t ? ht($t) : mn, En = "[object Set]";
function Ln(t) {
  return vt(t) && pt(t) == En;
}
var Ft = Y && Y.isSet, jn = Ft ? ht(Ft) : Ln, kn = 1, be = "[object Arguments]", On = "[object Array]", Nn = "[object Boolean]", In = "[object Date]", Sn = "[object Error]", we = "[object Function]", Pn = "[object GeneratorFunction]", Tn = "[object Map]", Cn = "[object Number]", me = "[object Object]", Mn = "[object RegExp]", Rn = "[object Set]", _n = "[object String]", Xn = "[object Symbol]", Dn = "[object WeakMap]", An = "[object ArrayBuffer]", Gn = "[object DataView]", Bn = "[object Float32Array]", $n = "[object Float64Array]", Fn = "[object Int8Array]", Vn = "[object Int16Array]", Yn = "[object Int32Array]", qn = "[object Uint8Array]", Jn = "[object Uint8ClampedArray]", Un = "[object Uint16Array]", zn = "[object Uint32Array]", w = {};
w[be] = w[On] = w[An] = w[Gn] = w[Nn] = w[In] = w[Bn] = w[$n] = w[Fn] = w[Vn] = w[Yn] = w[Tn] = w[Cn] = w[me] = w[Mn] = w[Rn] = w[_n] = w[Xn] = w[qn] = w[Jn] = w[Un] = w[zn] = !0;
w[Sn] = w[we] = w[Dn] = !1;
function V(t, e, r, n, o, a) {
  var i, u = e & kn;
  if (i !== void 0) return i;
  if (!j(t)) return t;
  var d = S(t);
  if (d)
    i = Ur(t);
  else {
    var s = pt(t), c = s == we || s == Pn;
    if (se(t)) return pe(t, u);
    if (s == me || s == be || c && !o)
      i = c ? {} : ye(t);
    else {
      if (!w[s]) return o ? t : {};
      i = bn(t, s, u);
    }
  }
  a || (a = new de());
  var f = a.get(t);
  if (f) return f;
  a.set(t, i), jn(t) ? t.forEach(function(v) {
    i.add(V(v, e, r, v, t, a));
  }) : xn(t) && t.forEach(function(v, l) {
    i.set(l, V(v, e, r, l, t, a));
  });
  var h = d ? void 0 : ur(t);
  return dr(h || t, function(v, l) {
    h && (l = v, v = t[l]), K(i, l, V(v, e, r, l, t, a));
  }), i;
}
var Wn = 1, Qn = 4;
function Hn(t) {
  return V(t, Wn | Qn);
}
var xe = Object.prototype, Kn = xe.hasOwnProperty, Zn = gt(function(t, e) {
  t = Object(t);
  var r = -1, n = e.length, o = n > 2 ? e[2] : void 0;
  for (o && _(e[0], e[1], o) && (n = 1); ++r < n; )
    for (var a = e[r], i = Z(a), u = -1, d = i.length; ++u < d; ) {
      var s = i[u], c = t[s];
      (c === void 0 || z(c, xe[s]) && !Kn.call(t, s)) && (t[s] = a[s]);
    }
  return t;
});
function ut(t, e, r) {
  (r !== void 0 && !z(t[e], r) || r === void 0 && !(e in t)) && H(t, e, r);
}
function dt(t, e) {
  if (!(e === "constructor" && typeof t[e] == "function") && e != "__proto__")
    return t[e];
}
function to(t) {
  return Rr(t, Z(t));
}
function eo(t, e, r, n, o, a, i) {
  var u = dt(t, r), d = dt(e, r), s = i.get(d);
  if (s) {
    ut(t, r, s);
    return;
  }
  var c = a ? a(u, d, r + "", t, e, i) : void 0, f = c === void 0;
  if (f) {
    var h = S(d), v = !h && se(d), l = !h && !v && sr(d);
    c = d, h || v || l ? S(u) ? c = u : cr(u) ? c = Cr(u) : v ? (f = !1, c = pe(d, !0)) : l ? (f = !1, c = ve(d, !0)) : c = [] : qr(d) || Pt(d) ? (c = u, Pt(u) ? c = to(u) : (!j(u) || fr(u)) && (c = ye(d))) : f = !1;
  }
  f && (i.set(d, c), o(c, d, n, a, i), i.delete(d)), ut(t, r, c);
}
function Ee(t, e, r, n, o) {
  t !== e && ue(e, function(a, i) {
    if (o || (o = new de()), j(a)) eo(t, e, i, r, Ee, n, o);
    else {
      var u = n ? n(dt(t, i), a, i + "", t, e, o) : void 0;
      u === void 0 && (u = a), ut(t, i, u);
    }
  }, Z);
}
function J(t) {
  var e = t == null ? 0 : t.length;
  return e ? t[e - 1] : void 0;
}
function ro(t) {
  return function(e, r, n) {
    var o = Object(e);
    if (!W(e)) {
      var a = C(r);
      e = pr(e), r = function(u) {
        return a(o[u], u, o);
      };
    }
    var i = t(e, r, n);
    return i > -1 ? o[a ? e[i] : i] : void 0;
  };
}
var no = Math.max;
function oo(t, e, r) {
  var n = t == null ? 0 : t.length;
  if (!n) return -1;
  var o = r == null ? 0 : Pr(r);
  return o < 0 && (o = no(n + o, 0)), yr(t, C(e), o);
}
var bt = ro(oo);
function Le(t, e) {
  var r = -1, n = W(t) ? Array(t.length) : [];
  return ar(t, function(o, a, i) {
    n[++r] = e(o, a, i);
  }), n;
}
function x(t, e) {
  return (S(t) ? $ : Le)(t, C(e));
}
function ao(t, e) {
  return t == null ? t : ue(t, fe(e), Z);
}
function io(t, e) {
  return t && ae(t, fe(e));
}
function uo(t, e) {
  return t > e;
}
var so = Object.prototype.hasOwnProperty;
function co(t, e) {
  return t != null && so.call(t, e);
}
function je(t, e) {
  return t != null && br(t, e, co);
}
function ke(t, e) {
  return t < e;
}
function tt(t, e) {
  var r = {};
  return e = C(e), ae(t, function(n, o, a) {
    H(r, o, e(n, o, a));
  }), r;
}
function wt(t, e, r) {
  for (var n = -1, o = t.length; ++n < o; ) {
    var a = t[n], i = e(a);
    if (i != null && (u === void 0 ? i === i && !q(i) : r(i, u))) var u = i, d = a;
  }
  return d;
}
function N(t) {
  return t && t.length ? wt(t, lt, uo) : void 0;
}
var st = _r(function(t, e, r) {
  Ee(t, e, r);
});
function X(t) {
  return t && t.length ? wt(t, lt, ke) : void 0;
}
function mt(t, e) {
  return t && t.length ? wt(t, C(e), ke) : void 0;
}
function fo(t, e, r, n) {
  if (!j(t)) return t;
  e = ce(e, t);
  for (var o = -1, a = e.length, i = a - 1, u = t; u != null && ++o < a; ) {
    var d = lr(e[o]), s = r;
    if (d === "__proto__" || d === "constructor" || d === "prototype") return t;
    if (o != i) {
      var c = u[d];
      s = void 0, s === void 0 && (s = j(c) ? c : ne(e[o + 1]) ? [] : {});
    }
    K(u, d, s), u = u[d];
  }
  return t;
}
function go(t, e, r) {
  for (var n = -1, o = e.length, a = {}; ++n < o; ) {
    var i = e[n], u = oe(t, i);
    r(u, i) && fo(a, ce(i, t), u);
  }
  return a;
}
function lo(t, e) {
  var r = t.length;
  for (t.sort(e); r--; ) t[r] = t[r].value;
  return t;
}
function ho(t, e) {
  if (t !== e) {
    var r = t !== void 0, n = t === null, o = t === t, a = q(t), i = e !== void 0, u = e === null, d = e === e, s = q(e);
    if (!u && !s && !a && t > e || a && i && d && !u && !s || n && i && d || !r && d || !o) return 1;
    if (!n && !a && !s && t < e || s && r && o && !n && !a || u && r && o || !i && o || !d) return -1;
  }
  return 0;
}
function po(t, e, r) {
  for (var n = -1, o = t.criteria, a = e.criteria, i = o.length, u = r.length; ++n < i; ) {
    var d = ho(o[n], a[n]);
    if (d)
      return n >= u ? d : d * (r[n] == "desc" ? -1 : 1);
  }
  return t.index - e.index;
}
function vo(t, e, r) {
  e.length ? e = $(e, function(a) {
    return S(a) ? function(i) {
      return oe(i, a.length === 1 ? a[0] : a);
    } : a;
  }) : e = [lt];
  var n = -1;
  e = $(e, ht(C));
  var o = Le(t, function(a, i, u) {
    return {
      criteria: $(e, function(d) {
        return d(a);
      }),
      index: ++n,
      value: a
    };
  });
  return lo(o, function(a, i) {
    return po(a, i, r);
  });
}
function yo(t, e) {
  return go(t, e, function(r, n) {
    return vr(t, n);
  });
}
var U = Gr(function(t, e) {
  return t == null ? {} : yo(t, e);
}), bo = Math.ceil, wo = Math.max;
function mo(t, e, r, n) {
  for (var o = -1, a = wo(bo((e - t) / (r || 1)), 0), i = Array(a); a--; )
    i[++o] = t, t += r;
  return i;
}
function xo(t) {
  return function(e, r, n) {
    return n && typeof n != "number" && _(e, r, n) && (r = n = void 0), e = F(e), r === void 0 ? (r = e, e = 0) : r = F(r), n = n === void 0 ? e < r ? 1 : -1 : F(n), mo(e, r, n);
  };
}
var T = xo(), G = gt(function(t, e) {
  if (t == null) return [];
  var r = e.length;
  return r > 1 && _(t, e[0], e[1]) ? e = [] : r > 2 && _(e[0], e[1], e[2]) && (e = [e[0]]), vo(t, re(e), []);
}), Eo = 0;
function xt(t) {
  var e = ++Eo;
  return ir(t) + e;
}
function Lo(t, e, r) {
  for (var n = -1, o = t.length, a = e.length, i = {}; ++n < o; ) {
    var u = n < a ? e[n] : void 0;
    r(i, t[n], u);
  }
  return i;
}
function jo(t, e) {
  return Lo(t || [], e || [], K);
}
var ko = class {
  constructor() {
    var t = {};
    t._next = t._prev = t, this._sentinel = t;
  }
  dequeue() {
    var t = this._sentinel, e = t._prev;
    if (e !== t)
      return Vt(e), e;
  }
  enqueue(t) {
    var e = this._sentinel;
    t._prev && t._next && Vt(t), t._next = e._next, e._next._prev = t, e._next = t, t._prev = e;
  }
  toString() {
    for (var t = [], e = this._sentinel, r = e._prev; r !== e; )
      t.push(JSON.stringify(r, Oo)), r = r._prev;
    return "[" + t.join(", ") + "]";
  }
};
function Vt(t) {
  t._prev._next = t._next, t._next._prev = t._prev, delete t._next, delete t._prev;
}
function Oo(t, e) {
  if (t !== "_next" && t !== "_prev") return e;
}
var No = wr(1);
function Io(t, e) {
  if (t.nodeCount() <= 1) return [];
  var r = Po(t, e || No), n = So(r.graph, r.buckets, r.zeroIdx);
  return M(x(n, function(o) {
    return t.outEdges(o.v, o.w);
  }));
}
function So(t, e, r) {
  for (var n = [], o = e[e.length - 1], a = e[0], i; t.nodeCount(); ) {
    for (; i = a.dequeue(); ) rt(t, e, r, i);
    for (; i = o.dequeue(); ) rt(t, e, r, i);
    if (t.nodeCount()) {
      for (var u = e.length - 2; u > 0; --u)
        if (i = e[u].dequeue(), i) {
          n = n.concat(rt(t, e, r, i, !0));
          break;
        }
    }
  }
  return n;
}
function rt(t, e, r, n, o) {
  var a = o ? [] : void 0;
  return g(t.inEdges(n.v), function(i) {
    var u = t.edge(i), d = t.node(i.v);
    o && a.push({
      v: i.v,
      w: i.w
    }), d.out -= u, ct(e, r, d);
  }), g(t.outEdges(n.v), function(i) {
    var u = t.edge(i), d = i.w, s = t.node(d);
    s.in -= u, ct(e, r, s);
  }), t.removeNode(n.v), a;
}
function Po(t, e) {
  var r = new k(), n = 0, o = 0;
  g(t.nodes(), function(u) {
    r.setNode(u, {
      v: u,
      in: 0,
      out: 0
    });
  }), g(t.edges(), function(u) {
    var d = r.edge(u.v, u.w) || 0, s = e(u), c = d + s;
    r.setEdge(u.v, u.w, c), o = Math.max(o, r.node(u.v).out += s), n = Math.max(n, r.node(u.w).in += s);
  });
  var a = T(o + n + 3).map(function() {
    return new ko();
  }), i = n + 1;
  return g(r.nodes(), function(u) {
    ct(a, i, r.node(u));
  }), {
    graph: r,
    buckets: a,
    zeroIdx: i
  };
}
function ct(t, e, r) {
  r.out ? r.in ? t[r.out - r.in + e].enqueue(r) : t[t.length - 1].enqueue(r) : t[0].enqueue(r);
}
function To(t) {
  var e = t.graph().acyclicer === "greedy" ? Io(t, r(t)) : Co(t);
  g(e, function(n) {
    var o = t.edge(n);
    t.removeEdge(n), o.forwardName = n.name, o.reversed = !0, t.setEdge(n.w, n.v, o, xt("rev"));
  });
  function r(n) {
    return function(o) {
      return n.edge(o).weight;
    };
  }
}
function Co(t) {
  var e = [], r = {}, n = {};
  function o(a) {
    Object.prototype.hasOwnProperty.call(n, a) || (n[a] = !0, r[a] = !0, g(t.outEdges(a), function(i) {
      Object.prototype.hasOwnProperty.call(r, i.w) ? e.push(i) : o(i.w);
    }), delete r[a]);
  }
  return g(t.nodes(), o), e;
}
function Mo(t) {
  g(t.edges(), function(e) {
    var r = t.edge(e);
    if (r.reversed) {
      t.removeEdge(e);
      var n = r.forwardName;
      delete r.reversed, delete r.forwardName, t.setEdge(e.w, e.v, r, n);
    }
  });
}
function R(t, e, r, n) {
  var o;
  do
    o = xt(n);
  while (t.hasNode(o));
  return r.dummy = e, t.setNode(o, r), o;
}
function Ro(t) {
  var e = new k().setGraph(t.graph());
  return g(t.nodes(), function(r) {
    e.setNode(r, t.node(r));
  }), g(t.edges(), function(r) {
    var n = e.edge(r.v, r.w) || {
      weight: 0,
      minlen: 1
    }, o = t.edge(r);
    e.setEdge(r.v, r.w, {
      weight: n.weight + o.weight,
      minlen: Math.max(n.minlen, o.minlen)
    });
  }), e;
}
function Oe(t) {
  var e = new k({ multigraph: t.isMultigraph() }).setGraph(t.graph());
  return g(t.nodes(), function(r) {
    t.children(r).length || e.setNode(r, t.node(r));
  }), g(t.edges(), function(r) {
    e.setEdge(r, t.edge(r));
  }), e;
}
function Yt(t, e) {
  var r = t.x, n = t.y, o = e.x - r, a = e.y - n, i = t.width / 2, u = t.height / 2;
  if (!o && !a) throw new Error("Not possible to find intersection inside of the rectangle");
  var d, s;
  return Math.abs(a) * i > Math.abs(o) * u ? (a < 0 && (u = -u), d = u * o / a, s = u) : (o < 0 && (i = -i), d = i, s = i * a / o), {
    x: r + d,
    y: n + s
  };
}
function et(t) {
  var e = x(T(Ne(t) + 1), function() {
    return [];
  });
  return g(t.nodes(), function(r) {
    var n = t.node(r), o = n.rank;
    L(o) || (e[o][n.order] = r);
  }), e;
}
function _o(t) {
  var e = X(x(t.nodes(), function(r) {
    return t.node(r).rank;
  }));
  g(t.nodes(), function(r) {
    var n = t.node(r);
    je(n, "rank") && (n.rank -= e);
  });
}
function Xo(t) {
  var e = X(x(t.nodes(), function(a) {
    return t.node(a).rank;
  })), r = [];
  g(t.nodes(), function(a) {
    var i = t.node(a).rank - e;
    r[i] || (r[i] = []), r[i].push(a);
  });
  var n = 0, o = t.graph().nodeRankFactor;
  g(r, function(a, i) {
    L(a) && i % o !== 0 ? --n : n && g(a, function(u) {
      t.node(u).rank += n;
    });
  });
}
function qt(t, e, r, n) {
  var o = {
    width: 0,
    height: 0
  };
  return arguments.length >= 4 && (o.rank = r, o.order = n), R(t, "border", o, e);
}
function Ne(t) {
  return N(x(t.nodes(), function(e) {
    var r = t.node(e).rank;
    if (!L(r)) return r;
  }));
}
function Do(t, e) {
  var r = {
    lhs: [],
    rhs: []
  };
  return g(t, function(n) {
    e(n) ? r.lhs.push(n) : r.rhs.push(n);
  }), r;
}
function Ao(t, e) {
  return e();
}
function Go(t) {
  function e(r) {
    var n = t.children(r), o = t.node(r);
    if (n.length && g(n, e), Object.prototype.hasOwnProperty.call(o, "minRank")) {
      o.borderLeft = [], o.borderRight = [];
      for (var a = o.minRank, i = o.maxRank + 1; a < i; ++a)
        Jt(t, "borderLeft", "_bl", r, o, a), Jt(t, "borderRight", "_br", r, o, a);
    }
  }
  g(t.children(), e);
}
function Jt(t, e, r, n, o, a) {
  var i = {
    width: 0,
    height: 0,
    rank: a,
    borderType: e
  }, u = o[e][a - 1], d = R(t, "border", i, r);
  o[e][a] = d, t.setParent(d, n), u && t.setEdge(u, d, { weight: 1 });
}
function Bo(t) {
  var e = t.graph().rankdir.toLowerCase();
  (e === "lr" || e === "rl") && Ie(t);
}
function $o(t) {
  var e = t.graph().rankdir.toLowerCase();
  (e === "bt" || e === "rl") && Fo(t), (e === "lr" || e === "rl") && (Vo(t), Ie(t));
}
function Ie(t) {
  g(t.nodes(), function(e) {
    Ut(t.node(e));
  }), g(t.edges(), function(e) {
    Ut(t.edge(e));
  });
}
function Ut(t) {
  var e = t.width;
  t.width = t.height, t.height = e;
}
function Fo(t) {
  g(t.nodes(), function(e) {
    nt(t.node(e));
  }), g(t.edges(), function(e) {
    var r = t.edge(e);
    g(r.points, nt), Object.prototype.hasOwnProperty.call(r, "y") && nt(r);
  });
}
function nt(t) {
  t.y = -t.y;
}
function Vo(t) {
  g(t.nodes(), function(e) {
    ot(t.node(e));
  }), g(t.edges(), function(e) {
    var r = t.edge(e);
    g(r.points, ot), Object.prototype.hasOwnProperty.call(r, "x") && ot(r);
  });
}
function ot(t) {
  var e = t.x;
  t.x = t.y, t.y = e;
}
function Yo(t) {
  t.graph().dummyChains = [], g(t.edges(), function(e) {
    qo(t, e);
  });
}
function qo(t, e) {
  var r = e.v, n = t.node(r).rank, o = e.w, a = t.node(o).rank, i = e.name, u = t.edge(e), d = u.labelRank;
  if (a !== n + 1) {
    t.removeEdge(e);
    var s = void 0, c, f = 0;
    for (++n; n < a; ++f, ++n)
      u.points = [], s = {
        width: 0,
        height: 0,
        edgeLabel: u,
        edgeObj: e,
        rank: n
      }, c = R(t, "edge", s, "_d"), n === d && (s.width = u.width, s.height = u.height, s.dummy = "edge-label", s.labelpos = u.labelpos), t.setEdge(r, c, { weight: u.weight }, i), f === 0 && t.graph().dummyChains.push(c), r = c;
    t.setEdge(r, o, { weight: u.weight }, i);
  }
}
function Jo(t) {
  g(t.graph().dummyChains, function(e) {
    var r = t.node(e), n = r.edgeLabel, o;
    for (t.setEdge(r.edgeObj, n); r.dummy; )
      o = t.successors(e)[0], t.removeNode(e), n.points.push({
        x: r.x,
        y: r.y
      }), r.dummy === "edge-label" && (n.x = r.x, n.y = r.y, n.width = r.width, n.height = r.height), e = o, r = t.node(e);
  });
}
function Et(t) {
  var e = {};
  function r(n) {
    var o = t.node(n);
    if (Object.prototype.hasOwnProperty.call(e, n)) return o.rank;
    e[n] = !0;
    var a = X(x(t.outEdges(n), function(i) {
      return r(i.w) - t.edge(i).minlen;
    }));
    return (a === Number.POSITIVE_INFINITY || a === void 0 || a === null) && (a = 0), o.rank = a;
  }
  g(t.sources(), r);
}
function D(t, e) {
  return t.node(e.w).rank - t.node(e.v).rank - t.edge(e).minlen;
}
function Se(t) {
  var e = new k({ directed: !1 }), r = t.nodes()[0], n = t.nodeCount();
  e.setNode(r, {});
  for (var o, a; Uo(e, t) < n; )
    o = zo(e, t), a = e.hasNode(o.v) ? D(t, o) : -D(t, o), Wo(e, t, a);
  return e;
}
function Uo(t, e) {
  function r(n) {
    g(e.nodeEdges(n), function(o) {
      var a = o.v, i = n === a ? o.w : a;
      !t.hasNode(i) && !D(e, o) && (t.setNode(i, {}), t.setEdge(n, i, {}), r(i));
    });
  }
  return g(t.nodes(), r), t.nodeCount();
}
function zo(t, e) {
  return mt(e.edges(), function(r) {
    if (t.hasNode(r.v) !== t.hasNode(r.w)) return D(e, r);
  });
}
function Wo(t, e, r) {
  g(t.nodes(), function(n) {
    e.node(n).rank += r;
  });
}
function Qo() {
}
Qo.prototype = /* @__PURE__ */ new Error();
function Pe(t, e, r) {
  S(e) || (e = [e]);
  var n = (t.isDirected() ? t.successors : t.neighbors).bind(t), o = [], a = {};
  return g(e, function(i) {
    if (!t.hasNode(i)) throw new Error("Graph does not have node: " + i);
    Te(t, i, r === "post", a, n, o);
  }), o;
}
function Te(t, e, r, n, o, a) {
  Object.prototype.hasOwnProperty.call(n, e) || (n[e] = !0, r || a.push(e), g(o(e), function(i) {
    Te(t, i, r, n, o, a);
  }), r && a.push(e));
}
function Ho(t, e) {
  return Pe(t, e, "post");
}
function Ko(t, e) {
  return Pe(t, e, "pre");
}
I.initLowLimValues = jt;
I.initCutValues = Lt;
I.calcCutValue = Ce;
I.leaveEdge = Re;
I.enterEdge = _e;
I.exchangeEdges = Xe;
function I(t) {
  t = Ro(t), Et(t);
  var e = Se(t);
  jt(e), Lt(e, t);
  for (var r, n; r = Re(e); )
    n = _e(e, t, r), Xe(e, t, r, n);
}
function Lt(t, e) {
  var r = Ho(t, t.nodes());
  r = r.slice(0, r.length - 1), g(r, function(n) {
    Zo(t, e, n);
  });
}
function Zo(t, e, r) {
  var n = t.node(r).parent;
  t.edge(r, n).cutvalue = Ce(t, e, r);
}
function Ce(t, e, r) {
  var n = t.node(r).parent, o = !0, a = e.edge(r, n), i = 0;
  return a || (o = !1, a = e.edge(n, r)), i = a.weight, g(e.nodeEdges(r), function(u) {
    var d = u.v === r, s = d ? u.w : u.v;
    if (s !== n) {
      var c = d === o, f = e.edge(u).weight;
      if (i += c ? f : -f, ea(t, r, s)) {
        var h = t.edge(r, s).cutvalue;
        i += c ? -h : h;
      }
    }
  }), i;
}
function jt(t, e) {
  arguments.length < 2 && (e = t.nodes()[0]), Me(t, {}, 1, e);
}
function Me(t, e, r, n, o) {
  var a = r, i = t.node(n);
  return e[n] = !0, g(t.neighbors(n), function(u) {
    Object.prototype.hasOwnProperty.call(e, u) || (r = Me(t, e, r, u, n));
  }), i.low = a, i.lim = r++, o ? i.parent = o : delete i.parent, r;
}
function Re(t) {
  return bt(t.edges(), function(e) {
    return t.edge(e).cutvalue < 0;
  });
}
function _e(t, e, r) {
  var n = r.v, o = r.w;
  e.hasEdge(n, o) || (n = r.w, o = r.v);
  var a = t.node(n), i = t.node(o), u = a, d = !1;
  a.lim > i.lim && (u = i, d = !0);
  var s = A(e.edges(), function(c) {
    return d === zt(t, t.node(c.v), u) && d !== zt(t, t.node(c.w), u);
  });
  return mt(s, function(c) {
    return D(e, c);
  });
}
function Xe(t, e, r, n) {
  var o = r.v, a = r.w;
  t.removeEdge(o, a), t.setEdge(n.v, n.w, {}), jt(t), Lt(t, e), ta(t, e);
}
function ta(t, e) {
  var r = bt(t.nodes(), function(o) {
    return !e.node(o).parent;
  }), n = Ko(t, r);
  n = n.slice(1), g(n, function(o) {
    var a = t.node(o).parent, i = e.edge(o, a), u = !1;
    i || (i = e.edge(a, o), u = !0), e.node(o).rank = e.node(a).rank + (u ? i.minlen : -i.minlen);
  });
}
function ea(t, e, r) {
  return t.hasEdge(e, r);
}
function zt(t, e, r) {
  return r.low <= e.lim && e.lim <= r.lim;
}
function ra(t) {
  switch (t.graph().ranker) {
    case "network-simplex":
      Wt(t);
      break;
    case "tight-tree":
      oa(t);
      break;
    case "longest-path":
      na(t);
      break;
    default:
      Wt(t);
  }
}
var na = Et;
function oa(t) {
  Et(t), Se(t);
}
function Wt(t) {
  I(t);
}
function aa(t) {
  var e = R(t, "root", {}, "_root"), r = ia(t), n = N(P(r)) - 1, o = 2 * n + 1;
  t.graph().nestingRoot = e, g(t.edges(), function(i) {
    t.edge(i).minlen *= o;
  });
  var a = ua(t) + 1;
  g(t.children(), function(i) {
    De(t, e, o, a, n, r, i);
  }), t.graph().nodeRankFactor = o;
}
function De(t, e, r, n, o, a, i) {
  var u = t.children(i);
  if (!u.length) {
    i !== e && t.setEdge(e, i, {
      weight: 0,
      minlen: r
    });
    return;
  }
  var d = qt(t, "_bt"), s = qt(t, "_bb"), c = t.node(i);
  t.setParent(d, i), c.borderTop = d, t.setParent(s, i), c.borderBottom = s, g(u, function(f) {
    De(t, e, r, n, o, a, f);
    var h = t.node(f), v = h.borderTop ? h.borderTop : f, l = h.borderBottom ? h.borderBottom : f, p = h.borderTop ? n : 2 * n, y = v !== l ? 1 : o - a[i] + 1;
    t.setEdge(d, v, {
      weight: p,
      minlen: y,
      nestingEdge: !0
    }), t.setEdge(l, s, {
      weight: p,
      minlen: y,
      nestingEdge: !0
    });
  }), t.parent(i) || t.setEdge(e, d, {
    weight: 0,
    minlen: o + a[i]
  });
}
function ia(t) {
  var e = {};
  function r(n, o) {
    var a = t.children(n);
    a && a.length && g(a, function(i) {
      r(i, o + 1);
    }), e[n] = o;
  }
  return g(t.children(), function(n) {
    r(n, 1);
  }), e;
}
function ua(t) {
  return Q(t.edges(), function(e, r) {
    return e + t.edge(r).weight;
  }, 0);
}
function da(t) {
  var e = t.graph();
  t.removeNode(e.nestingRoot), delete e.nestingRoot, g(t.edges(), function(r) {
    t.edge(r).nestingEdge && t.removeEdge(r);
  });
}
function sa(t, e, r) {
  var n = {}, o;
  g(r, function(a) {
    for (var i = t.parent(a), u, d; i; ) {
      if (u = t.parent(i), u ? (d = n[u], n[u] = i) : (d = o, o = i), d && d !== i) {
        e.setEdge(d, i);
        return;
      }
      i = u;
    }
  });
}
function ca(t, e, r) {
  var n = fa(t), o = new k({ compound: !0 }).setGraph({ root: n }).setDefaultNodeLabel(function(a) {
    return t.node(a);
  });
  return g(t.nodes(), function(a) {
    var i = t.node(a), u = t.parent(a);
    (i.rank === e || i.minRank <= e && e <= i.maxRank) && (o.setNode(a), o.setParent(a, u || n), g(t[r](a), function(d) {
      var s = d.v === a ? d.w : d.v, c = o.edge(s, a), f = L(c) ? 0 : c.weight;
      o.setEdge(s, a, { weight: t.edge(d).weight + f });
    }), Object.prototype.hasOwnProperty.call(i, "minRank") && o.setNode(a, {
      borderLeft: i.borderLeft[e],
      borderRight: i.borderRight[e]
    }));
  }), o;
}
function fa(t) {
  for (var e; t.hasNode(e = xt("_root")); ) ;
  return e;
}
function ga(t, e) {
  for (var r = 0, n = 1; n < e.length; ++n) r += la(t, e[n - 1], e[n]);
  return r;
}
function la(t, e, r) {
  for (var n = jo(r, x(r, function(s, c) {
    return c;
  })), o = M(x(e, function(s) {
    return G(x(t.outEdges(s), function(c) {
      return {
        pos: n[c.w],
        weight: t.edge(c).weight
      };
    }), "pos");
  })), a = 1; a < r.length; ) a <<= 1;
  var i = 2 * a - 1;
  a -= 1;
  var u = x(new Array(i), function() {
    return 0;
  }), d = 0;
  return g(o.forEach(function(s) {
    var c = s.pos + a;
    u[c] += s.weight;
    for (var f = 0; c > 0; )
      c % 2 && (f += u[c + 1]), c = c - 1 >> 1, u[c] += s.weight;
    d += s.weight * f;
  })), d;
}
function ha(t) {
  var e = {}, r = A(t.nodes(), function(u) {
    return !t.children(u).length;
  }), n = N(x(r, function(u) {
    return t.node(u).rank;
  })), o = x(T(n + 1), function() {
    return [];
  });
  function a(u) {
    je(e, u) || (e[u] = !0, o[t.node(u).rank].push(u), g(t.successors(u), a));
  }
  var i = G(r, function(u) {
    return t.node(u).rank;
  });
  return g(i, a), o;
}
function pa(t, e) {
  return x(e, function(r) {
    var n = t.inEdges(r);
    if (n.length) {
      var o = Q(n, function(a, i) {
        var u = t.edge(i), d = t.node(i.v);
        return {
          sum: a.sum + u.weight * d.order,
          weight: a.weight + u.weight
        };
      }, {
        sum: 0,
        weight: 0
      });
      return {
        v: r,
        barycenter: o.sum / o.weight,
        weight: o.weight
      };
    } else
      return { v: r };
  });
}
function va(t, e) {
  var r = {};
  return g(t, function(n, o) {
    var a = r[n.v] = {
      indegree: 0,
      in: [],
      out: [],
      vs: [n.v],
      i: o
    };
    L(n.barycenter) || (a.barycenter = n.barycenter, a.weight = n.weight);
  }), g(e.edges(), function(n) {
    var o = r[n.v], a = r[n.w];
    !L(o) && !L(a) && (a.indegree++, o.out.push(r[n.w]));
  }), ya(A(r, function(n) {
    return !n.indegree;
  }));
}
function ya(t) {
  var e = [];
  function r(a) {
    return function(i) {
      i.merged || (L(i.barycenter) || L(a.barycenter) || i.barycenter >= a.barycenter) && ba(a, i);
    };
  }
  function n(a) {
    return function(i) {
      i.in.push(a), --i.indegree === 0 && t.push(i);
    };
  }
  for (; t.length; ) {
    var o = t.pop();
    e.push(o), g(o.in.reverse(), r(o)), g(o.out, n(o));
  }
  return x(A(e, function(a) {
    return !a.merged;
  }), function(a) {
    return U(a, [
      "vs",
      "i",
      "barycenter",
      "weight"
    ]);
  });
}
function ba(t, e) {
  var r = 0, n = 0;
  t.weight && (r += t.barycenter * t.weight, n += t.weight), e.weight && (r += e.barycenter * e.weight, n += e.weight), t.vs = e.vs.concat(t.vs), t.barycenter = r / n, t.weight = n, t.i = Math.min(e.i, t.i), e.merged = !0;
}
function wa(t, e) {
  var r = Do(t, function(c) {
    return Object.prototype.hasOwnProperty.call(c, "barycenter");
  }), n = r.lhs, o = G(r.rhs, function(c) {
    return -c.i;
  }), a = [], i = 0, u = 0, d = 0;
  n.sort(ma(!!e)), d = Qt(a, o, d), g(n, function(c) {
    d += c.vs.length, a.push(c.vs), i += c.barycenter * c.weight, u += c.weight, d = Qt(a, o, d);
  });
  var s = { vs: M(a) };
  return u && (s.barycenter = i / u, s.weight = u), s;
}
function Qt(t, e, r) {
  for (var n; e.length && (n = J(e)).i <= r; )
    e.pop(), t.push(n.vs), r++;
  return r;
}
function ma(t) {
  return function(e, r) {
    return e.barycenter < r.barycenter ? -1 : e.barycenter > r.barycenter ? 1 : t ? r.i - e.i : e.i - r.i;
  };
}
function Ae(t, e, r, n) {
  var o = t.children(e), a = t.node(e), i = a ? a.borderLeft : void 0, u = a ? a.borderRight : void 0, d = {};
  i && (o = A(o, function(l) {
    return l !== i && l !== u;
  }));
  var s = pa(t, o);
  g(s, function(l) {
    if (t.children(l.v).length) {
      var p = Ae(t, l.v, r, n);
      d[l.v] = p, Object.prototype.hasOwnProperty.call(p, "barycenter") && Ea(l, p);
    }
  });
  var c = va(s, r);
  xa(c, d);
  var f = wa(c, n);
  if (i && (f.vs = M([
    i,
    f.vs,
    u
  ]), t.predecessors(i).length)) {
    var h = t.node(t.predecessors(i)[0]), v = t.node(t.predecessors(u)[0]);
    Object.prototype.hasOwnProperty.call(f, "barycenter") || (f.barycenter = 0, f.weight = 0), f.barycenter = (f.barycenter * f.weight + h.order + v.order) / (f.weight + 2), f.weight += 2;
  }
  return f;
}
function xa(t, e) {
  g(t, function(r) {
    r.vs = M(r.vs.map(function(n) {
      return e[n] ? e[n].vs : n;
    }));
  });
}
function Ea(t, e) {
  L(t.barycenter) ? (t.barycenter = e.barycenter, t.weight = e.weight) : (t.barycenter = (t.barycenter * t.weight + e.barycenter * e.weight) / (t.weight + e.weight), t.weight += e.weight);
}
function La(t) {
  var e = Ne(t), r = Ht(t, T(1, e + 1), "inEdges"), n = Ht(t, T(e - 1, -1, -1), "outEdges"), o = ha(t);
  Kt(t, o);
  for (var a = Number.POSITIVE_INFINITY, i, u = 0, d = 0; d < 4; ++u, ++d) {
    ja(u % 2 ? r : n, u % 4 >= 2), o = et(t);
    var s = ga(t, o);
    s < a && (d = 0, i = Hn(o), a = s);
  }
  Kt(t, i);
}
function Ht(t, e, r) {
  return x(e, function(n) {
    return ca(t, n, r);
  });
}
function ja(t, e) {
  var r = new k();
  g(t, function(n) {
    var o = n.graph().root, a = Ae(n, o, r, e);
    g(a.vs, function(i, u) {
      n.node(i).order = u;
    }), sa(n, r, a.vs);
  });
}
function Kt(t, e) {
  g(e, function(r) {
    g(r, function(n, o) {
      t.node(n).order = o;
    });
  });
}
function ka(t) {
  var e = Na(t);
  g(t.graph().dummyChains, function(r) {
    for (var n = t.node(r), o = n.edgeObj, a = Oa(t, e, o.v, o.w), i = a.path, u = a.lca, d = 0, s = i[d], c = !0; r !== o.w; ) {
      if (n = t.node(r), c) {
        for (; (s = i[d]) !== u && t.node(s).maxRank < n.rank; ) d++;
        s === u && (c = !1);
      }
      if (!c) {
        for (; d < i.length - 1 && t.node(s = i[d + 1]).minRank <= n.rank; ) d++;
        s = i[d];
      }
      t.setParent(r, s), r = t.successors(r)[0];
    }
  });
}
function Oa(t, e, r, n) {
  var o = [], a = [], i = Math.min(e[r].low, e[n].low), u = Math.max(e[r].lim, e[n].lim), d, s;
  d = r;
  do
    d = t.parent(d), o.push(d);
  while (d && (e[d].low > i || u > e[d].lim));
  for (s = d, d = n; (d = t.parent(d)) !== s; ) a.push(d);
  return {
    path: o.concat(a.reverse()),
    lca: s
  };
}
function Na(t) {
  var e = {}, r = 0;
  function n(o) {
    var a = r;
    g(t.children(o), n), e[o] = {
      low: a,
      lim: r++
    };
  }
  return g(t.children(), n), e;
}
function Ia(t, e) {
  var r = {};
  function n(o, a) {
    var i = 0, u = 0, d = o.length, s = J(a);
    return g(a, function(c, f) {
      var h = Pa(t, c), v = h ? t.node(h).order : d;
      (h || c === s) && (g(a.slice(u, f + 1), function(l) {
        g(t.predecessors(l), function(p) {
          var y = t.node(p), E = y.order;
          (E < i || v < E) && !(y.dummy && t.node(l).dummy) && Ge(r, p, l);
        });
      }), u = f + 1, i = v);
    }), a;
  }
  return Q(e, n), r;
}
function Sa(t, e) {
  var r = {};
  function n(a, i, u, d, s) {
    var c;
    g(T(i, u), function(f) {
      c = a[f], t.node(c).dummy && g(t.predecessors(c), function(h) {
        var v = t.node(h);
        v.dummy && (v.order < d || v.order > s) && Ge(r, h, c);
      });
    });
  }
  function o(a, i) {
    var u = -1, d, s = 0;
    return g(i, function(c, f) {
      if (t.node(c).dummy === "border") {
        var h = t.predecessors(c);
        h.length && (d = t.node(h[0]).order, n(i, s, f, u, d), s = f, u = d);
      }
      n(i, s, i.length, d, a.length);
    }), i;
  }
  return Q(e, o), r;
}
function Pa(t, e) {
  if (t.node(e).dummy) return bt(t.predecessors(e), function(r) {
    return t.node(r).dummy;
  });
}
function Ge(t, e, r) {
  if (e > r) {
    var n = e;
    e = r, r = n;
  }
  Object.prototype.hasOwnProperty.call(t, e) || Object.defineProperty(t, e, {
    enumerable: !0,
    configurable: !0,
    value: {},
    writable: !0
  });
  var o = t[e];
  Object.defineProperty(o, r, {
    enumerable: !0,
    configurable: !0,
    value: !0,
    writable: !0
  });
}
function Ta(t, e, r) {
  if (e > r) {
    var n = e;
    e = r, r = n;
  }
  return !!t[e] && Object.prototype.hasOwnProperty.call(t[e], r);
}
function Ca(t, e, r, n) {
  var o = {}, a = {}, i = {};
  return g(e, function(u) {
    g(u, function(d, s) {
      o[d] = d, a[d] = d, i[d] = s;
    });
  }), g(e, function(u) {
    var d = -1;
    g(u, function(s) {
      var c = n(s);
      if (c.length) {
        c = G(c, function(p) {
          return i[p];
        });
        for (var f = (c.length - 1) / 2, h = Math.floor(f), v = Math.ceil(f); h <= v; ++h) {
          var l = c[h];
          a[s] === s && d < i[l] && !Ta(r, s, l) && (a[l] = s, a[s] = o[s] = o[l], d = i[l]);
        }
      }
    });
  }), {
    root: o,
    align: a
  };
}
function Ma(t, e, r, n, o) {
  var a = {}, i = Ra(t, e, r, o), u = o ? "borderLeft" : "borderRight";
  function d(f, h) {
    for (var v = i.nodes(), l = v.pop(), p = {}; l; )
      p[l] ? f(l) : (p[l] = !0, v.push(l), v = v.concat(h(l))), l = v.pop();
  }
  function s(f) {
    a[f] = i.inEdges(f).reduce(function(h, v) {
      return Math.max(h, a[v.v] + i.edge(v));
    }, 0);
  }
  function c(f) {
    var h = i.outEdges(f).reduce(function(l, p) {
      return Math.min(l, a[p.w] - i.edge(p));
    }, Number.POSITIVE_INFINITY), v = t.node(f);
    h !== Number.POSITIVE_INFINITY && v.borderType !== u && (a[f] = Math.max(a[f], h));
  }
  return d(s, i.predecessors.bind(i)), d(c, i.successors.bind(i)), g(n, function(f) {
    a[f] = a[r[f]];
  }), a;
}
function Ra(t, e, r, n) {
  var o = new k(), a = t.graph(), i = Ga(a.nodesep, a.edgesep, n);
  return g(e, function(u) {
    var d;
    g(u, function(s) {
      var c = r[s];
      if (o.setNode(c), d) {
        var f = r[d], h = o.edge(f, c);
        o.setEdge(f, c, Math.max(i(t, s, d), h || 0));
      }
      d = s;
    });
  }), o;
}
function _a(t, e) {
  return mt(P(e), function(r) {
    var n = Number.NEGATIVE_INFINITY, o = Number.POSITIVE_INFINITY;
    return ao(r, function(a, i) {
      var u = Ba(t, i) / 2;
      n = Math.max(a + u, n), o = Math.min(a - u, o);
    }), n - o;
  });
}
function Xa(t, e) {
  var r = P(e), n = X(r), o = N(r);
  g(["u", "d"], function(a) {
    g(["l", "r"], function(i) {
      var u = a + i, d = t[u], s;
      if (d !== e) {
        var c = P(d);
        s = i === "l" ? n - X(c) : o - N(c), s && (t[u] = tt(d, function(f) {
          return f + s;
        }));
      }
    });
  });
}
function Da(t, e) {
  return tt(t.ul, function(r, n) {
    if (e) return t[e.toLowerCase()][n];
    var o = G(x(t, n));
    return (o[1] + o[2]) / 2;
  });
}
function Aa(t) {
  var e = et(t), r = st(Ia(t, e), Sa(t, e)), n = {}, o;
  return g(["u", "d"], function(a) {
    o = a === "u" ? e : P(e).reverse(), g(["l", "r"], function(i) {
      i === "r" && (o = x(o, function(c) {
        return P(c).reverse();
      }));
      var u = (a === "u" ? t.predecessors : t.successors).bind(t), d = Ca(t, o, r, u), s = Ma(t, o, d.root, d.align, i === "r");
      i === "r" && (s = tt(s, function(c) {
        return -c;
      })), n[a + i] = s;
    });
  }), Xa(n, _a(t, n)), Da(n, t.graph().align);
}
function Ga(t, e, r) {
  return function(n, o, a) {
    var i = n.node(o), u = n.node(a), d = 0, s;
    if (d += i.width / 2, Object.prototype.hasOwnProperty.call(i, "labelpos")) switch (i.labelpos.toLowerCase()) {
      case "l":
        s = -i.width / 2;
        break;
      case "r":
        s = i.width / 2;
    }
    if (s && (d += r ? s : -s), s = 0, d += (i.dummy ? e : t) / 2, d += (u.dummy ? e : t) / 2, d += u.width / 2, Object.prototype.hasOwnProperty.call(u, "labelpos")) switch (u.labelpos.toLowerCase()) {
      case "l":
        s = u.width / 2;
        break;
      case "r":
        s = -u.width / 2;
    }
    return s && (d += r ? s : -s), s = 0, d;
  };
}
function Ba(t, e) {
  return t.node(e).width;
}
function $a(t) {
  t = Oe(t), Fa(t), io(Aa(t), function(e, r) {
    t.node(r).x = e;
  });
}
function Fa(t) {
  var e = et(t), r = t.graph().ranksep, n = 0;
  g(e, function(o) {
    var a = N(x(o, function(i) {
      return t.node(i).height;
    }));
    g(o, function(i) {
      t.node(i).y = n + a / 2;
    }), n += a + r;
  });
}
function Va(t, e) {
  var r = Ao;
  r("layout", () => {
    var n = r("  buildLayoutGraph", () => ti(t));
    r("  runLayout", () => Ya(n, r)), r("  updateInputGraph", () => qa(t, n));
  });
}
function Ya(t, e) {
  e("    makeSpaceForEdgeLabels", () => ei(t)), e("    removeSelfEdges", () => ci(t)), e("    acyclic", () => To(t)), e("    nestingGraph.run", () => aa(t)), e("    rank", () => ra(Oe(t))), e("    injectEdgeLabelProxies", () => ri(t)), e("    removeEmptyRanks", () => Xo(t)), e("    nestingGraph.cleanup", () => da(t)), e("    normalizeRanks", () => _o(t)), e("    assignRankMinMax", () => ni(t)), e("    removeEdgeLabelProxies", () => oi(t)), e("    normalize.run", () => Yo(t)), e("    parentDummyChains", () => ka(t)), e("    addBorderSegments", () => Go(t)), e("    order", () => La(t)), e("    insertSelfEdges", () => fi(t)), e("    adjustCoordinateSystem", () => Bo(t)), e("    position", () => $a(t)), e("    positionSelfEdges", () => gi(t)), e("    removeBorderNodes", () => si(t)), e("    normalize.undo", () => Jo(t)), e("    fixupEdgeLabelCoords", () => ui(t)), e("    undoCoordinateSystem", () => $o(t)), e("    translateGraph", () => ai(t)), e("    assignNodeIntersects", () => ii(t)), e("    reversePoints", () => di(t)), e("    acyclic.undo", () => Mo(t));
}
function qa(t, e) {
  g(t.nodes(), function(r) {
    var n = t.node(r), o = e.node(r);
    n && (n.x = o.x, n.y = o.y, e.children(r).length && (n.width = o.width, n.height = o.height));
  }), g(t.edges(), function(r) {
    var n = t.edge(r), o = e.edge(r);
    n.points = o.points, Object.prototype.hasOwnProperty.call(o, "x") && (n.x = o.x, n.y = o.y);
  }), t.graph().width = e.graph().width, t.graph().height = e.graph().height;
}
var Ja = [
  "nodesep",
  "edgesep",
  "ranksep",
  "marginx",
  "marginy"
], Ua = {
  ranksep: 50,
  edgesep: 20,
  nodesep: 50,
  rankdir: "tb"
}, za = [
  "acyclicer",
  "ranker",
  "rankdir",
  "align"
], Wa = ["width", "height"], Qa = {
  width: 0,
  height: 0
}, Ha = [
  "minlen",
  "weight",
  "width",
  "height",
  "labeloffset"
], Ka = {
  minlen: 1,
  weight: 1,
  width: 0,
  height: 0,
  labeloffset: 10,
  labelpos: "r"
}, Za = ["labelpos"];
function ti(t) {
  var e = new k({
    multigraph: !0,
    compound: !0
  }), r = it(t.graph());
  return e.setGraph(st({}, Ua, at(r, Ja), U(r, za))), g(t.nodes(), function(n) {
    var o = it(t.node(n));
    e.setNode(n, Zn(at(o, Wa), Qa)), e.setParent(n, t.parent(n));
  }), g(t.edges(), function(n) {
    var o = it(t.edge(n));
    e.setEdge(n, st({}, Ka, at(o, Ha), U(o, Za)));
  }), e;
}
function ei(t) {
  var e = t.graph();
  e.ranksep /= 2, g(t.edges(), function(r) {
    var n = t.edge(r);
    n.minlen *= 2, n.labelpos.toLowerCase() !== "c" && (e.rankdir === "TB" || e.rankdir === "BT" ? n.width += n.labeloffset : n.height += n.labeloffset);
  });
}
function ri(t) {
  g(t.edges(), function(e) {
    var r = t.edge(e);
    if (r.width && r.height) {
      var n = t.node(e.v), o = {
        rank: (t.node(e.w).rank - n.rank) / 2 + n.rank,
        e
      };
      R(t, "edge-proxy", o, "_ep");
    }
  });
}
function ni(t) {
  var e = 0;
  g(t.nodes(), function(r) {
    var n = t.node(r);
    n.borderTop && (n.minRank = t.node(n.borderTop).rank, n.maxRank = t.node(n.borderBottom).rank, e = N(e, n.maxRank));
  }), t.graph().maxRank = e;
}
function oi(t) {
  g(t.nodes(), function(e) {
    var r = t.node(e);
    r.dummy === "edge-proxy" && (t.edge(r.e).labelRank = r.rank, t.removeNode(e));
  });
}
function ai(t) {
  var e = Number.POSITIVE_INFINITY, r = 0, n = Number.POSITIVE_INFINITY, o = 0, a = t.graph(), i = a.marginx || 0, u = a.marginy || 0;
  function d(s) {
    var c = s.x, f = s.y, h = s.width, v = s.height;
    e = Math.min(e, c - h / 2), r = Math.max(r, c + h / 2), n = Math.min(n, f - v / 2), o = Math.max(o, f + v / 2);
  }
  g(t.nodes(), function(s) {
    d(t.node(s));
  }), g(t.edges(), function(s) {
    var c = t.edge(s);
    Object.prototype.hasOwnProperty.call(c, "x") && d(c);
  }), e -= i, n -= u, g(t.nodes(), function(s) {
    var c = t.node(s);
    c.x -= e, c.y -= n;
  }), g(t.edges(), function(s) {
    var c = t.edge(s);
    g(c.points, function(f) {
      f.x -= e, f.y -= n;
    }), Object.prototype.hasOwnProperty.call(c, "x") && (c.x -= e), Object.prototype.hasOwnProperty.call(c, "y") && (c.y -= n);
  }), a.width = r - e + i, a.height = o - n + u;
}
function ii(t) {
  g(t.edges(), function(e) {
    var r = t.edge(e), n = t.node(e.v), o = t.node(e.w), a, i;
    r.points ? (a = r.points[0], i = r.points[r.points.length - 1]) : (r.points = [], a = o, i = n), r.points.unshift(Yt(n, a)), r.points.push(Yt(o, i));
  });
}
function ui(t) {
  g(t.edges(), function(e) {
    var r = t.edge(e);
    if (Object.prototype.hasOwnProperty.call(r, "x"))
      switch ((r.labelpos === "l" || r.labelpos === "r") && (r.width -= r.labeloffset), r.labelpos) {
        case "l":
          r.x -= r.width / 2 + r.labeloffset;
          break;
        case "r":
          r.x += r.width / 2 + r.labeloffset;
      }
  });
}
function di(t) {
  g(t.edges(), function(e) {
    var r = t.edge(e);
    r.reversed && r.points.reverse();
  });
}
function si(t) {
  g(t.nodes(), function(e) {
    if (t.children(e).length) {
      var r = t.node(e), n = t.node(r.borderTop), o = t.node(r.borderBottom), a = t.node(J(r.borderLeft)), i = t.node(J(r.borderRight));
      r.width = Math.abs(i.x - a.x), r.height = Math.abs(o.y - n.y), r.x = a.x + r.width / 2, r.y = n.y + r.height / 2;
    }
  }), g(t.nodes(), function(e) {
    t.node(e).dummy === "border" && t.removeNode(e);
  });
}
function ci(t) {
  g(t.edges(), function(e) {
    if (e.v === e.w) {
      var r = t.node(e.v);
      r.selfEdges || (r.selfEdges = []), r.selfEdges.push({
        e,
        label: t.edge(e)
      }), t.removeEdge(e);
    }
  });
}
function fi(t) {
  var e = et(t);
  g(e, function(r) {
    var n = 0;
    g(r, function(o, a) {
      var i = t.node(o);
      i.order = a + n, g(i.selfEdges, function(u) {
        R(t, "selfedge", {
          width: u.label.width,
          height: u.label.height,
          rank: i.rank,
          order: a + ++n,
          e: u.e,
          label: u.label
        }, "_se");
      }), delete i.selfEdges;
    });
  });
}
function gi(t) {
  g(t.nodes(), function(e) {
    var r = t.node(e);
    if (r.dummy === "selfedge") {
      var n = t.node(r.e.v), o = n.x + n.width / 2, a = n.y, i = r.x - o, u = n.height / 2;
      t.setEdge(r.e, r.label), t.removeNode(e), r.label.points = [
        {
          x: o + 2 * i / 3,
          y: a - u
        },
        {
          x: o + 5 * i / 6,
          y: a - u
        },
        {
          x: o + i,
          y: a
        },
        {
          x: o + 5 * i / 6,
          y: a + u
        },
        {
          x: o + 2 * i / 3,
          y: a + u
        }
      ], r.label.x = r.x, r.label.y = r.y;
    }
  });
}
function at(t, e) {
  return tt(U(t, e), Number);
}
function it(t) {
  var e = {};
  return g(t, function(r, n) {
    e[n.toLowerCase()] = r;
  }), e;
}
var Zt = /* @__PURE__ */ m((t, e, r) => Math.max(e, Math.min(r, t)), "clamp"), te = /* @__PURE__ */ m((t = "TB") => {
  switch (t) {
    case "BT":
      return "bottom";
    case "LR":
      return "right";
    case "RL":
      return "left";
    default:
      return "top";
  }
}, "getDefaultSelfLoopSide"), li = /* @__PURE__ */ m((t) => t === "flowchart" || t === "flowchart-v2" || t === "stateDiagram" || t === "er" || t === "classDiagram", "shouldMergeSelfLoopSegments"), hi = [
  "x",
  "y",
  "width",
  "height",
  "labelBBox",
  "intersect",
  "calcIntersect",
  "diff",
  "clusterNode"
], pi = /* @__PURE__ */ m((t, e, r, n, o) => {
  const a = [], i = /* @__PURE__ */ new Set();
  if (r.forEach(({ start: c, end: f }) => {
    c !== n && i.add(c), f !== n && i.add(f);
  }), i.forEach((c) => {
    const f = t.node(c);
    typeof f?.x == "number" && typeof f?.y == "number" && a.push(f);
  }), a.length === 0 && r.forEach(({ edge: c }) => {
    (c.points ?? []).forEach((f) => {
      typeof f?.x == "number" && typeof f?.y == "number" && a.push(f);
    });
  }), a.length === 0) return te(o);
  const u = a.reduce((c, f) => ({
    x: c.x + f.x / a.length,
    y: c.y + f.y / a.length
  }), {
    x: 0,
    y: 0
  }), d = u.x - e.x, s = u.y - e.y;
  return Math.abs(d) > Math.abs(s) ? d > 0 ? "right" : "left" : Math.abs(s) > 0 ? s > 0 ? "bottom" : "top" : te(o);
}, "getSelfLoopSide"), vi = /* @__PURE__ */ m((t, e = "top", r = 0, n = 0) => {
  const o = t.x, a = t.y - r, i = t.width / 2, u = t.height / 2, d = Math.max(36, Math.min(100, t.width * 0.8)), s = Zt(Math.max(n, t.width * 0.35), 36, d), c = Zt(Math.min(t.width, t.height) * 0.45, 24, 48);
  switch (e) {
    case "bottom": {
      const f = a + u;
      return [
        {
          x: o - s / 2,
          y: f
        },
        {
          x: o - s / 2,
          y: f + c
        },
        {
          x: o + s / 2,
          y: f + c
        },
        {
          x: o + s / 2,
          y: f
        }
      ];
    }
    case "right": {
      const f = o + i;
      return [
        {
          x: f,
          y: a - s / 2
        },
        {
          x: f + c,
          y: a - s / 2
        },
        {
          x: f + c,
          y: a + s / 2
        },
        {
          x: f,
          y: a + s / 2
        }
      ];
    }
    case "left": {
      const f = o - i;
      return [
        {
          x: f,
          y: a - s / 2
        },
        {
          x: f - c,
          y: a - s / 2
        },
        {
          x: f - c,
          y: a + s / 2
        },
        {
          x: f,
          y: a + s / 2
        }
      ];
    }
    default: {
      const f = a - u;
      return [
        {
          x: o - s / 2,
          y: f
        },
        {
          x: o - s / 2,
          y: f - c
        },
        {
          x: o + s / 2,
          y: f - c
        },
        {
          x: o + s / 2,
          y: f
        }
      ];
    }
  }
}, "getSelfLoopPoints"), yi = /* @__PURE__ */ m((t, e, r = "top", n = 0, o = {}) => {
  const a = t.x, i = t.y - n, u = o.width ?? 0, d = o.height ?? 0;
  switch (r) {
    case "bottom":
      return {
        x: a,
        y: Math.max(...e.map((s) => s.y)) + d / 2 + 4
      };
    case "right":
      return {
        x: Math.max(...e.map((s) => s.x)) + u / 2 + 4,
        y: i
      };
    case "left":
      return {
        x: Math.min(...e.map((s) => s.x)) - u / 2 - 4,
        y: i
      };
    default:
      return {
        x: a,
        y: Math.min(...e.map((s) => s.y)) - d / 2 - 4
      };
  }
}, "getSelfLoopLabelPosition"), Be = /* @__PURE__ */ m((t, e = 0, { mergeSelfLoops: r = !0 } = {}) => {
  const n = /* @__PURE__ */ new Map(), o = [], a = t.graph()?.rankdir;
  return t.edges().forEach((i) => {
    const u = t.edge(i);
    if (r && u.selfLoop) {
      const d = u.selfLoop.id;
      n.has(d) || n.set(d, []), n.get(d).push({
        edge: u,
        start: i.v,
        end: i.w
      });
    } else o.push({
      edge: u,
      start: i.v,
      end: i.w
    });
  }), n.forEach((i) => {
    if (i.length !== 3) {
      i.forEach((E) => o.push(E));
      return;
    }
    i.sort((E, B) => E.edge.selfLoop.order - B.edge.selfLoop.order);
    const [u, d, s] = i, c = u.edge.originalEdge ?? d.edge.originalEdge ?? s.edge.originalEdge ?? d.edge, f = t.node(c.start);
    if (!f) {
      i.forEach((E) => o.push(E));
      return;
    }
    const h = {
      width: d.edge.width,
      height: d.edge.height
    }, v = pi(t, f, i, c.start, a), l = vi(f, v, e, h.width ?? 0), p = yi(f, l, v, e, h), y = {
      ...d.edge,
      ...c,
      id: c.id,
      points: l,
      start: c.start,
      end: c.end,
      x: p.x,
      y: p.y,
      width: h.width,
      height: h.height,
      labelStyle: d.edge.labelStyle,
      fromCluster: u.edge.fromCluster ?? d.edge.fromCluster ?? s.edge.fromCluster,
      toCluster: u.edge.toCluster ?? d.edge.toCluster ?? s.edge.toCluster
    };
    delete y.selfLoop, delete y.originalEdge, o.push({
      edge: y,
      start: y.start,
      end: y.end
    });
  }), o;
}, "getEdgesToRender"), $e = /* @__PURE__ */ m(async ({ element: t, graph: e, diagramType: r, id: n, parentCluster: o, siteConfig: a }) => {
  const i = e.graph().rankdir;
  b.trace("Dir in recursive render - dir:", i);
  const { clusters: u, edgePaths: d, edgeLabels: s, nodes: c, rootGroups: f } = Je(t, { edgePathsClass: "edgePaths" });
  e.nodes() ? b.info("Recursive render XXX", e.nodes()) : b.info("No nodes found for", e), e.edges().length > 0 && b.info("Recursive edges", e.edge(e.edges()[0]));
  const h = li(r);
  await Promise.all(e.nodes().map(async function(l) {
    const p = e.node(l);
    if (o !== void 0) {
      const y = JSON.parse(JSON.stringify(o.clusterData));
      b.trace(`Setting data for parent cluster XXX
 Node.id = `, l, `
 data=`, y.height, `
Parent cluster`, o.height), e.setNode(o.id, y), e.parent(l) || (b.trace("Setting parent", l, o.id), e.setParent(l, o.id, y));
    }
    if (b.info("(Insert) Node XXX" + l + ": " + JSON.stringify(e.node(l))), p?.clusterNode) {
      b.info("Cluster identified XBX", l, p.width, e.node(l));
      const { ranksep: y, nodesep: E } = e.graph();
      p.graph.setGraph({
        ...p.graph.graph(),
        ranksep: y + 25,
        nodesep: E
      });
      const B = await Ei({
        element: c,
        graph: p.graph,
        diagramType: r,
        id: n,
        parentCluster: e.node(l),
        siteConfig: a
      }), kt = B.elem;
      We(p, kt), p.diff = B.diff || 0, b.info("New compound node after recursive render XAX", l, "width", p.width, "height", p.height), Qe(kt, p);
    } else e.children(l).length > 0 ? (b.trace("Cluster - the non recursive path XBX", l, p.id, p, p.width, "Graph:", e), b.trace(Ot(p.id, e)), O.set(p.id, {
      id: Ot(p.id, e),
      node: p
    })) : (b.trace("Node - the non recursive path XAX", l, c, e.node(l), i), await Ue(c, e.node(l), {
      config: a,
      dir: i
    }));
  })), await (/* @__PURE__ */ m(async () => {
    const l = e.edges().map(async function(p) {
      const y = e.edge(p.v, p.w, p.name);
      if (b.info("Edge " + p.v + " -> " + p.w + ": " + JSON.stringify(p)), b.info("Edge " + p.v + " -> " + p.w + ": ", p, " ", JSON.stringify(e.edge(p))), b.info("Fix", O, "ids:", p.v, p.w, "Translating: ", O.get(p.v), O.get(p.w)), h && y.selfLoop) {
        if (y.selfLoop.order !== 1) return;
        const E = {
          ...y.originalEdge,
          ...y,
          id: y.selfLoop.id,
          startLabelLeft: y.originalEdge?.startLabelLeft ?? y.startLabelLeft,
          startLabelRight: y.originalEdge?.startLabelRight ?? y.startLabelRight,
          endLabelLeft: y.originalEdge?.endLabelLeft ?? y.endLabelLeft,
          endLabelRight: y.originalEdge?.endLabelRight ?? y.endLabelRight
        };
        await Nt(s, E), y.width = E.width, y.height = E.height, y.labelStyle = E.labelStyle;
        return;
      }
      await Nt(s, y);
    });
    await Promise.all(l);
  }, "processEdges"))();
  const { subGraphTitleTotalMargin: v } = He(a);
  return {
    elem: f,
    graph: e,
    groups: {
      clusters: u,
      edgePaths: d,
      edgeLabels: s,
      nodes: c,
      rootGroups: f
    },
    diagramType: r,
    id: n,
    mergeSelfLoops: h,
    subGraphTitleTotalMargin: v
  };
}, "measureDagreGraph"), Fe = /* @__PURE__ */ m((t) => {
  b.info("############################################# XXX"), b.info("###                Layout                 ### XXX"), b.info("############################################# XXX"), Va(t);
}, "runDagreGraphLayout"), bi = /* @__PURE__ */ m((t, e, r) => {
  const n = t.node(e);
  if (!n) return;
  const o = { ...n };
  return n?.clusterNode ? o.y = (n.y ?? 0) + r : t.children(e).length > 0 ? o.height = (n.height ?? 0) + r : o.y = (n.y ?? 0) + r / 2, o;
}, "normalizeDagreNode"), ee = /* @__PURE__ */ m((t, e) => {
  hi.forEach((r) => {
    e[r] !== void 0 && (t[r] = e[r]);
  });
}, "applyDagreNodeLayout"), wi = /* @__PURE__ */ m((t, e, r, n) => ({
  ...t,
  start: t.start ?? e,
  end: t.end ?? r,
  points: (t.points ?? []).map((o) => ({
    ...o,
    y: typeof o.y == "number" ? o.y + n : o.y
  }))
}), "normalizeDagreEdge"), mi = /* @__PURE__ */ m((t, e) => {
  const { graph: r, mergeSelfLoops: n, subGraphTitleTotalMargin: o = 0 } = e, a = new Map(t.nodes.map((u) => [u.id, u]));
  ft(r).forEach((u) => {
    const d = bi(r, u, o);
    if (!d) return;
    ee(r.node(u), d);
    const s = a.get(u);
    s && ee(s, d);
  });
  const i = o / 2;
  return t.edges = Be(r, i, { mergeSelfLoops: n }).map(({ edge: u, start: d, end: s }) => wi(u, d, s, i)), t;
}, "applyDagreLayoutResult"), xi = /* @__PURE__ */ m(async ({ elem: t, graph: e, groups: { clusters: r, edgePaths: n }, diagramType: o, id: a, mergeSelfLoops: i, subGraphTitleTotalMargin: u }) => {
  let d = 0;
  await Promise.all(ft(e).map(async function(c) {
    const f = e.node(c);
    if (b.info("Position XBX => " + c + ": (" + f.x, "," + f.y, ") width: ", f.width, " height: ", f.height), f?.clusterNode)
      f.y += u, b.info("A tainted cluster node XBX1", c, f.id, f.width, f.height, f.x, f.y, e.parent(c)), O.get(f.id).node = f, It(f);
    else if (e.children(c).length > 0) {
      b.info("A pure cluster node XBX1", c, f.id, f.x, f.y, f.width, f.height, e.parent(c)), f.height += u, e.node(f.parentId);
      const h = f?.padding / 2 || 0, v = f?.labelBBox?.height || 0, l = v - h || 0;
      b.debug("OffsetY", l, "labelHeight", v, "halfPadding", h), await Ke(r, f), O.get(f.id).node = f;
    } else {
      const h = e.node(f.parentId);
      f.y += u / 2, b.info("A regular node XBX1 - using the padding", f.id, "parent", f.parentId, f.width, f.height, f.x, f.y, "offsetY", f.offsetY, "parent", h, h?.offsetY, f), It(f);
    }
  }));
  const s = u / 2;
  return Be(e, s, { mergeSelfLoops: i }).forEach(function({ edge: c, start: f, end: h }) {
    b.info("Edge " + f + " -> " + h + ": " + JSON.stringify(c), c), c.points.forEach((y) => y.y += s);
    const v = e.node(f), l = e.node(h), p = Ze(n, c, O, o, v, l, a);
    tr(c, p);
  }), e.nodes().forEach(function(c) {
    const f = e.node(c);
    b.info(c, f.type, f.diff), f.isGroup && (d = f.diff);
  }), b.warn("Returning from recursive render XAX", t, d), {
    elem: t,
    diff: d
  };
}, "paintDagreLayoutCore"), Ei = /* @__PURE__ */ m(async (t) => {
  const e = await $e(t);
  return Fe(e.graph), await xi(e);
}, "renderDagreSubgraph"), Ve = /* @__PURE__ */ m((t) => {
  const e = new k({
    multigraph: !0,
    compound: !0
  }).setGraph({
    rankdir: t.direction,
    nodesep: t.config?.nodeSpacing || t.nodeSpacing || t.config?.flowchart?.nodeSpacing,
    ranksep: t.config?.rankSpacing || t.rankSpacing || t.config?.flowchart?.rankSpacing,
    marginx: 8,
    marginy: 8
  }).setDefaultEdgeLabel(function() {
    return {};
  });
  return t.nodes.forEach((r) => {
    e.setNode(r.id, { ...r }), r.parentId && e.setParent(r.id, r.parentId);
  }), b.debug("Edges:", t.edges), t.edges.forEach((r) => {
    if (r.start === r.end) {
      const n = r.start, o = n + "---" + n + "---1", a = n + "---" + n + "---2", i = e.node(n);
      e.setNode(o, {
        domId: o,
        id: o,
        parentId: i.parentId,
        labelStyle: "",
        label: "",
        padding: 0,
        shape: "labelRect",
        style: "",
        width: 10,
        height: 10
      }), e.setParent(o, i.parentId), e.setNode(a, {
        domId: a,
        id: a,
        parentId: i.parentId,
        labelStyle: "",
        padding: 0,
        shape: "labelRect",
        label: "",
        style: "",
        width: 10,
        height: 10
      }), e.setParent(a, i.parentId);
      const u = structuredClone(r), d = structuredClone(r), s = structuredClone(r), c = structuredClone(r);
      d.originalEdge = u, d.selfLoop = {
        id: u.id,
        order: 0
      }, s.originalEdge = u, s.selfLoop = {
        id: u.id,
        order: 1
      }, c.originalEdge = u, c.selfLoop = {
        id: u.id,
        order: 2
      }, d.label = "", d.arrowTypeEnd = "none", d.endLabelLeft = "", d.endLabelRight = "", d.startLabelLeft = "", d.id = n + "-cyclic-special-1", s.startLabelRight = "", s.startLabelLeft = "", s.endLabelLeft = "", s.endLabelRight = "", s.arrowTypeStart = "none", s.arrowTypeEnd = "none", s.id = n + "-cyclic-special-mid", c.label = "", c.startLabelRight = "", c.startLabelLeft = "", c.arrowTypeStart = "none", i.isGroup && (d.fromCluster = n, c.toCluster = n), c.id = n + "-cyclic-special-2", c.arrowTypeStart = "none", e.setEdge(n, o, d, n + "-cyclic-special-0"), e.setEdge(o, a, s, n + "-cyclic-special-1"), e.setEdge(a, n, c, n + "-cyclic-special-2");
    } else e.setEdge(r.start, r.end, { ...r }, r.id);
  }), Ye(e), { graph: e };
}, "prepareLayoutForDagre"), Li = /* @__PURE__ */ m(async (t, { element: e, preparedLayout: r }) => {
  const n = r ?? Ve(t), o = ze(), a = await $e({
    element: e,
    graph: n.graph,
    diagramType: t.type,
    id: t.diagramId,
    parentCluster: void 0,
    siteConfig: o
  });
  return n.measuredLayout = a, a;
}, "measureDagreLayout"), ji = /* @__PURE__ */ m((t, e) => {
  const r = e.preparedLayout?.measuredLayout;
  if (!r) throw new Error("runDagreLayoutCore requires measureDagreLayout to run first");
  return Fe(r.graph), mi(t, r), r;
}, "runDagreLayoutCore"), Ii = qe({
  prepareLayout: Ve,
  measureLayout: Li,
  runLayoutCore: ji,
  paintOptions: {
    clusterDb: O,
    getNodes: /* @__PURE__ */ m((t, { measure: e }) => ft(e.graph).map((r) => e.graph.node(r)).filter(Boolean), "getDagrePaintNodes"),
    getEdgeNode: /* @__PURE__ */ m((t, e, { measure: r }) => t ? r.graph.node(t) : void 0, "getDagreEdgeNode"),
    skipNode: /* @__PURE__ */ m((t, { measure: e }) => !e.graph.hasNode(t.id), "skipNode"),
    isCluster: /* @__PURE__ */ m((t, { measure: e }) => e.graph.hasNode(t.id) && (e.graph.children(t.id) ?? []).length > 0, "isCluster")
  }
});
export {
  mi as applyDagreLayoutResult,
  Be as getEdgesToRender,
  Li as measureDagreLayout,
  Ve as prepareLayoutForDagre,
  Ii as render,
  ji as runDagreLayoutCore,
  li as shouldMergeSelfLoopSegments
};
